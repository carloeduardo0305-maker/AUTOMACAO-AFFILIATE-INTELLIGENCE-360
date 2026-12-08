import { setTimeout as wait } from "node:timers/promises";
import {
  executionContextSchema,
  taskSchema,
  type TaskClaim,
  type TaskCompletion,
  type TaskQueue,
} from "@ai360/contracts";
import {
  checkOperation,
  classifyFailure,
  OperationError,
  type OperationalPolicy,
} from "@ai360/core";
import type { createLogger } from "@ai360/observability";
import { technicalProbeType } from "./local-test.ts";
import type { TaskRegistry } from "./registry.ts";

type RunnerOptions = {
  queue: TaskQueue;
  registry: TaskRegistry;
  policy: OperationalPolicy;
  concurrency: number;
  pollIntervalMs: number;
  log: ReturnType<typeof createLogger>;
};

export class WorkerRunner {
  readonly #stop = new AbortController();
  #queueReady = false;
  #active = 0;

  readonly options: RunnerOptions;

  constructor(options: RunnerOptions) {
    this.options = options;
  }

  get ready() {
    return this.#queueReady && !this.#stop.signal.aborted;
  }

  get activeTasks() {
    return this.#active;
  }

  stop() {
    this.#stop.abort(
      new OperationError({ code: "CANCELLED", kind: "cancelled" }),
    );
  }

  async run(): Promise<void> {
    const { queue, concurrency, pollIntervalMs, log } = this.options;
    const signal = this.#stop.signal;
    while (!signal.aborted) {
      try {
        const claims = await queue.claim(concurrency, signal);
        this.#queueReady = true;
        if (claims.length > concurrency)
          throw new Error("Queue exceeded claim limit");

        const completed = await Promise.allSettled(
          claims.map((claim) => this.#execute(claim)),
        );
        if (completed.some(({ status }) => status === "rejected")) {
          throw new Error("Queue failed to persist a result");
        }
      } catch {
        this.#queueReady = false;
        if (!signal.aborted)
          log("ERROR", "Falha ao consumir ou confirmar tarefa.");
      }
      try {
        await wait(pollIntervalMs, undefined, { signal });
      } catch (error) {
        if (!signal.aborted) throw error;
      }
    }
  }

  async #execute(claim: TaskClaim): Promise<void> {
    const { options } = this;
    const task = taskSchema.safeParse(claim.task);
    if (!task.success) {
      const error = { code: "INVALID_TASK", kind: "permanent" } as const;
      await options.queue.finish(claim, { state: "FAILED", error });
      options.log("ERROR", "Contrato de tarefa inválido.", {
        errorCode: error.code,
      });
      return;
    }

    const execution = executionContextSchema.parse({
      ...task.data.context,
      executionId: claim.executionId,
      taskId: task.data.id,
      startedAt: new Date().toISOString(),
    });
    const taskTimeout = new AbortController();
    const timeout = setTimeout(() => {
      taskTimeout.abort(
        new OperationError({ code: "TIMEOUT", kind: "temporary" }),
      );
    }, task.data.timeoutMs);
    const signal = AbortSignal.any([this.#stop.signal, taskTimeout.signal]);

    this.#active++;
    options.log("INFO", "Execução técnica iniciada.", {
      ...execution,
      activeTasks: this.#active,
    });
    // The foundation has a single explicitly allowlisted task. A future adapter must
    // resolve its operational kind from the registry, never from an incoming payload.
    const operation = Promise.resolve().then(() => {
      signal.throwIfAborted();
      if (task.data.type !== technicalProbeType) {
        throw new OperationError({
          code: "HANDLER_NOT_FOUND",
          kind: "permanent",
        });
      }
      const permission = checkOperation(options.policy, { kind: "technical" });
      if (!permission.ok) throw new OperationError(permission.error);
      return options.registry.execute(task.data, { execution, signal });
    });

    let rejectCancellation: (() => void) | undefined;
    try {
      const cancelled = new Promise<never>((_, reject) => {
        rejectCancellation = () => reject(signal.reason);
        if (signal.aborted) rejectCancellation();
        else
          signal.addEventListener("abort", rejectCancellation, { once: true });
      });

      let completion: TaskCompletion;
      try {
        await Promise.race([operation, cancelled]);
        completion = { state: "SUCCEEDED" };
      } catch (error) {
        const failure = classifyFailure(signal.aborted ? signal.reason : error);
        const state =
          failure.kind === "cancelled"
            ? "CANCELLED"
            : failure.kind === "blocked"
              ? "BLOCKED"
              : "FAILED";
        completion = { state, error: failure };
      }
      clearTimeout(timeout);
      await options.queue.finish(claim, completion);
      if (completion.state === "SUCCEEDED") {
        options.log(
          "INFO",
          "Tarefa técnica de infraestrutura concluída.",
          execution,
        );
      } else {
        options.log("WARN", "Execução técnica interrompida ou com falha.", {
          ...execution,
          errorCode: completion.error.code,
        });
      }
    } finally {
      clearTimeout(timeout);
      if (rejectCancellation)
        signal.removeEventListener("abort", rejectCancellation);
      // Even a handler that overlooks its signal retains its slot until it settles.
      await Promise.allSettled([operation]);
      this.#active--;
    }
  }
}
