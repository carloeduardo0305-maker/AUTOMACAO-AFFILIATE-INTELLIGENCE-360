import type { AutonomyLevel, OperationalPolicy } from "@ai360/core";
import { z } from "zod";
import { readPublicConfig } from "./public.ts";

if (Reflect.has(globalThis, "window")) {
  throw new Error("Server configuration cannot be used in the browser.");
}

const boolean = z
  .enum(["true", "false"])
  .transform((value) => value === "true");
const boundedInteger = (min: number, max: number) =>
  z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(min).max(max));

export const severitySchema = z.enum([
  "DEBUG",
  "INFO",
  "WARN",
  "ERROR",
  "FATAL",
]);
const workerSchema = z.object({
  LOG_LEVEL: severitySchema.prefault("INFO"),
  WORKER_HEALTH_HOST: z
    .enum(["127.0.0.1", "0.0.0.0", "::", "::1"])
    .prefault("127.0.0.1"),
  WORKER_HEALTH_PORT: boundedInteger(1, 65535).prefault("3001"),
  WORKER_CONCURRENCY: boundedInteger(1, 16).prefault("2"),
  WORKER_POLL_INTERVAL_MS: boundedInteger(100, 60_000).prefault("1000"),
  WORKER_SHUTDOWN_GRACE_MS: boundedInteger(100, 60_000).prefault("10000"),
});

const policySchema = z.object({
  AUTONOMY_LEVEL: z
    .enum(["0", "1", "2", "3"])
    .transform((value) => Number(value) as AutonomyLevel)
    .prefault("0"),
  GLOBAL_KILL_SWITCH: boolean.prefault("true"),
  EXTERNAL_ACTIONS_ENABLED: boolean.prefault("false"),
  PAID_ACTIONS_ENABLED: boolean.prefault("false"),
});

type Environment = Readonly<Record<string, string | undefined>>;

export function readOperationalPolicy(env: Environment): OperationalPolicy {
  const config = policySchema.parse(env);
  return {
    autonomy: config.AUTONOMY_LEVEL,
    killSwitch: config.GLOBAL_KILL_SWITCH,
    externalEnabled: config.EXTERNAL_ACTIONS_ENABLED,
    paidEnabled: config.PAID_ACTIONS_ENABLED,
  };
}

export function readWorkerConfig(env: Environment) {
  const { environment } = readPublicConfig(env);
  const config = workerSchema.parse({
    ...env,
    WORKER_HEALTH_PORT: env.PORT ?? env.WORKER_HEALTH_PORT,
  });
  return {
    environment,
    policy: readOperationalPolicy(env),
    logLevel: config.LOG_LEVEL,
    host: config.WORKER_HEALTH_HOST,
    port: config.WORKER_HEALTH_PORT,
    concurrency: config.WORKER_CONCURRENCY,
    pollIntervalMs: config.WORKER_POLL_INTERVAL_MS,
    shutdownGraceMs: config.WORKER_SHUTDOWN_GRACE_MS,
  };
}

export function assertLocalTestAllowed(env: Environment) {
  const { environment } = readPublicConfig(env);
  if (
    env.NODE_ENV === "production" ||
    !["test", "development"].includes(environment)
  ) {
    throw new Error(
      "The local test queue is available only in development and tests.",
    );
  }
}
