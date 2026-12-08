import { z } from "zod";

export const brandIdSchema = z.uuid().brand<"BrandId">();
export const organizationIdSchema = z.uuid().brand<"OrganizationId">();
export const taskIdSchema = z.uuid().brand<"TaskId">();
export const executionIdSchema = z.uuid().brand<"ExecutionId">();
export const campaignIdSchema = z.uuid().brand<"CampaignId">();
export const correlationIdSchema = z.uuid().brand<"CorrelationId">();

export const executionStateSchema = z.enum([
  "PENDING",
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "RETRYING",
  "BLOCKED",
  "CANCELLED",
]);

const utcTime = z.iso.datetime();
export const auditSchema = z.strictObject({
  createdAt: utcTime,
  source: z.enum(["system", "operator", "integration", "infrastructure-test"]),
  actorId: z.uuid().optional(),
});

export const contextSchema = z.strictObject({
  organizationId: organizationIdSchema,
  brandId: brandIdSchema,
  campaignId: campaignIdSchema.optional(),
  correlationId: correlationIdSchema,
});

export const executionContextSchema = contextSchema.extend({
  taskId: taskIdSchema,
  executionId: executionIdSchema,
  startedAt: utcTime,
});

export const taskSchema = z.strictObject({
  id: taskIdSchema,
  type: z.string().regex(/^[a-z][a-z0-9.-]{0,80}$/),
  version: z.literal(1),
  context: contextSchema,
  priority: z.number().int().min(0).max(100),
  input: z.json(),
  idempotencyKey: z.string().min(1).max(128),
  maxAttempts: z.number().int().min(1).max(10),
  timeoutMs: z.number().int().min(1).max(3_600_000),
  scheduledAt: utcTime,
  state: executionStateSchema,
  audit: auditSchema,
});

export const domainEventSchema = z.strictObject({
  id: z.uuid(),
  name: z.string().regex(/^[a-z][a-z0-9.-]{0,80}$/),
  version: z.literal(1),
  context: contextSchema,
  occurredAt: utcTime,
  data: z.json(),
});

export const failureCodeSchema = z.enum([
  "INVALID_TASK",
  "HANDLER_NOT_FOUND",
  "POLICY_BLOCKED",
  "TASK_FAILED",
  "TIMEOUT",
  "CANCELLED",
]);

export const operationFailureSchema = z.strictObject({
  code: failureCodeSchema,
  kind: z.enum(["temporary", "permanent", "blocked", "cancelled"]),
});

export type OperationalContext = z.infer<typeof contextSchema>;
export type ExecutionContext = z.infer<typeof executionContextSchema>;
export type Task = z.infer<typeof taskSchema>;
export type ExecutionState = z.infer<typeof executionStateSchema>;
export type DomainEvent = z.infer<typeof domainEventSchema>;
export type OperationFailure = z.infer<typeof operationFailureSchema>;
export type OperationResult<T> =
  { ok: true; value: T } | { ok: false; error: OperationFailure };

type TaskCompletion =
  | { state: "SUCCEEDED" }
  | { state: "FAILED" | "BLOCKED" | "CANCELLED"; error: OperationFailure };

export interface TaskClaim {
  task: Task;
  executionId: ExecutionContext["executionId"];
  leaseToken: string;
  attempt: number;
}

/** A persistent adapter must atomically claim eligible tasks and reject obsolete leases. */
export interface TaskQueue {
  claim(limit: number, signal: AbortSignal): Promise<readonly TaskClaim[]>;
  finish(claim: TaskClaim, completion: TaskCompletion): Promise<void>;
}

export type { TaskCompletion };
