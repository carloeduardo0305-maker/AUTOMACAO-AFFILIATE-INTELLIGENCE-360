import { randomUUID } from "node:crypto";
import { setTimeout } from "node:timers/promises";
import {
  executionIdSchema,
  taskSchema,
  type TaskClaim,
  type TaskCompletion,
  type TaskQueue,
} from "@ai360/contracts";
import { canTransition } from "@ai360/core";
import { assertLocalTestAllowed } from "@ai360/config/server";
import { z } from "zod";
import type { TaskRegistry } from "./registry.ts";

export const technicalProbeType = "infrastructure.health-probe";
const inputSchema = z.strictObject({
  durationMs: z.number().int().min(1).max(100),
});

export function registerTechnicalProbe(registry: TaskRegistry) {
  registry.register(
    technicalProbeType,
    inputSchema,
    async ({ durationMs }, { signal }) => {
      await setTimeout(durationMs, undefined, { signal });
    },
  );
}

/** In-memory infrastructure fixture. There are no exports of task results or external effects. */
export function createLocalTestQueue(
  env: Readonly<Record<string, string | undefined>>,
  now = new Date(),
): TaskQueue {
  assertLocalTestAllowed(env);
  const task = taskSchema.parse({
    id: randomUUID(),
    type: technicalProbeType,
    version: 1,
    context: {
      organizationId: randomUUID(),
      brandId: randomUUID(),
      correlationId: randomUUID(),
    },
    priority: 0,
    input: { durationMs: 30 },
    idempotencyKey: randomUUID(),
    maxAttempts: 1,
    timeoutMs: 500,
    scheduledAt: now.toISOString(),
    state: "PENDING",
    audit: { createdAt: now.toISOString(), source: "infrastructure-test" },
  });

  let active: TaskClaim | undefined;

  return {
    async claim(limit, signal) {
      signal.throwIfAborted();
      if (
        !limit ||
        task.state !== "PENDING" ||
        Date.parse(task.scheduledAt) > Date.now()
      )
        return [];
      task.state = "RUNNING";
      active = {
        task,
        executionId: executionIdSchema.parse(randomUUID()),
        leaseToken: randomUUID(),
        attempt: 1,
      };
      return [active];
    },
    async finish(claim, completion: TaskCompletion) {
      if (
        claim.leaseToken !== active?.leaseToken ||
        !canTransition(task.state, completion.state)
      ) {
        throw new Error("Invalid local task transition");
      }
      task.state = completion.state;
      active = undefined;
    },
  };
}
