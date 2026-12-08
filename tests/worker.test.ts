import { describe, expect, it, vi } from "vitest";
import { setTimeout as wait } from "node:timers/promises";
import { z } from "zod";
import type { TaskClaim, TaskCompletion, TaskQueue } from "@ai360/contracts";
import { readOperationalPolicy } from "@ai360/config/server";
import { classifyFailure } from "@ai360/core";
import {
  createLocalTestQueue,
  registerTechnicalProbe,
} from "../apps/worker/src/local-test.ts";
import { TaskRegistry } from "../apps/worker/src/registry.ts";
import { WorkerRunner } from "../apps/worker/src/runner.ts";

const env = { NODE_ENV: "test" };
const type = "infrastructure.health-probe";

function runner(queue: TaskQueue, registry: TaskRegistry, concurrency = 2) {
  return new WorkerRunner({
    queue,
    registry,
    concurrency,
    pollIntervalMs: 100,
    policy: readOperationalPolicy(env),
    log: vi.fn(),
  });
}

async function sample(): Promise<TaskClaim> {
  const [claim] = await createLocalTestQueue(env).claim(
    1,
    new AbortController().signal,
  );
  if (!claim) throw new Error("Technical fixture missing");
  return claim;
}

describe("Worker independente", () => {
  it("bloqueia adaptador local em homologação e produção", () => {
    expect(() => createLocalTestQueue({ APP_ENV: "staging" })).toThrow();
    expect(() =>
      createLocalTestQueue({ APP_ENV: "development", NODE_ENV: "production" }),
    ).toThrow();
  });

  it("registra handlers, rejeita duplicatas e valida payload", async () => {
    const registry = new TaskRegistry();
    registerTechnicalProbe(registry);
    expect(() => registerTechnicalProbe(registry)).toThrow("Duplicate");
    const claim = await sample();
    const execution = {
      ...claim.task.context,
      taskId: claim.task.id,
      executionId: claim.executionId,
      startedAt: new Date().toISOString(),
    };
    await expect(
      registry.execute(
        { ...claim.task, input: {} },
        { execution, signal: new AbortController().signal },
      ),
    ).rejects.toMatchObject({ failure: { code: "INVALID_TASK" } });
  });

  it("processa a única tarefa de infraestrutura e encerra sob cancelamento", async () => {
    const queue = createLocalTestQueue(env);
    const finish = vi.spyOn(queue, "finish");
    const registry = new TaskRegistry();
    registerTechnicalProbe(registry);
    const worker = runner(queue, registry);
    const running = worker.run();
    try {
      await vi.waitFor(() =>
        expect(finish).toHaveBeenCalledWith(expect.anything(), {
          state: "SUCCEEDED",
        }),
      );
      expect(worker.ready).toBe(true);
      const otherClaims = await queue.claim(2, new AbortController().signal);
      expect(otherClaims).toHaveLength(0);
    } finally {
      worker.stop();
      await running;
    }
    expect(worker.ready).toBe(false);
  });

  it.each(["failure", "timeout", "cancelled"] as const)(
    "gerencia %s",
    async (mode) => {
      const claim = await sample();
      claim.task.timeoutMs = mode === "timeout" ? 30 : 500;
      const queue = {
        claim: vi
          .fn<TaskQueue["claim"]>()
          .mockResolvedValueOnce([claim])
          .mockResolvedValue([]),
        finish: vi.fn<TaskQueue["finish"]>().mockResolvedValue(undefined),
      };
      const registry = new TaskRegistry();
      const seen = vi.fn();
      registry.register(type, z.json(), async (_, { signal }) => {
        seen();
        if (mode === "failure") throw new Error("detalhe interno");
        await wait(1000, undefined, { signal });
      });
      const worker = runner(queue, registry);
      const running = worker.run();
      try {
        if (mode === "cancelled") {
          await vi.waitFor(() => expect(seen).toHaveBeenCalled());
          worker.stop();
        }
        const expected: TaskCompletion =
          mode === "cancelled"
            ? {
                state: "CANCELLED",
                error: { code: "CANCELLED", kind: "cancelled" },
              }
            : {
                state: "FAILED",
                error:
                  mode === "timeout"
                    ? { code: "TIMEOUT", kind: "temporary" }
                    : classifyFailure(null),
              };
        await vi.waitFor(() =>
          expect(queue.finish).toHaveBeenCalledWith(claim, expected),
        );
      } finally {
        worker.stop();
        await running;
      }
    },
  );

  it("envia o limite à fila e aguarda o lote antes de pedir mais trabalho", async () => {
    const jobs = [await sample(), await sample()];
    const queue = {
      claim: vi
        .fn<TaskQueue["claim"]>()
        .mockResolvedValueOnce(jobs)
        .mockResolvedValue([]),
      finish: vi.fn<TaskQueue["finish"]>().mockResolvedValue(undefined),
    };
    const registry = new TaskRegistry();
    let release!: () => void;
    const pending = new Promise<void>((resolve) => {
      release = resolve;
    });
    registry.register(type, z.json(), async () => pending);
    const worker = runner(queue, registry);
    const running = worker.run();
    try {
      await vi.waitFor(() => expect(worker.activeTasks).toBe(2));
      expect(queue.claim).toHaveBeenCalledExactlyOnceWith(
        2,
        expect.any(AbortSignal),
      );
      expect(queue.finish).not.toHaveBeenCalled();
    } finally {
      release();
      worker.stop();
      await running;
    }
    expect(queue.finish).toHaveBeenCalledTimes(2);
  });
});
