import type {
  ExecutionState,
  OperationFailure,
  OperationResult,
} from "@ai360/contracts";

const transitions: Record<ExecutionState, readonly ExecutionState[]> = {
  PENDING: ["RUNNING", "BLOCKED", "CANCELLED"],
  RUNNING: ["SUCCEEDED", "FAILED", "RETRYING", "BLOCKED", "CANCELLED"],
  SUCCEEDED: [],
  FAILED: [],
  RETRYING: ["RUNNING", "FAILED", "BLOCKED", "CANCELLED"],
  BLOCKED: ["PENDING", "CANCELLED"],
  CANCELLED: [],
};

export function canTransition(
  from: ExecutionState,
  to: ExecutionState,
): boolean {
  return transitions[from].includes(to);
}

export class OperationError extends Error {
  readonly failure: OperationFailure;

  constructor(failure: OperationFailure) {
    super(failure.code);
    this.failure = failure;
    this.name = "OperationError";
  }
}

export function classifyFailure(error: unknown): OperationFailure {
  return error instanceof OperationError
    ? error.failure
    : { code: "TASK_FAILED", kind: "permanent" };
}

export const featureAvailability = {
  mining: false,
  catalog: false,
  pricing: false,
  ai: false,
  content: false,
  media: false,
  campaigns: false,
  publishing: false,
  integrations: false,
  tracking: false,
  finance: false,
  optimization: false,
  autonomousOperation: false,
} as const;

export type Feature = keyof typeof featureAvailability;
export type AutonomyLevel = 0 | 1 | 2 | 3;

export interface OperationalPolicy {
  autonomy: AutonomyLevel;
  killSwitch: boolean;
  externalEnabled: boolean;
  paidEnabled: boolean;
}

type Operation =
  | { kind: "technical" }
  | {
      kind: "commercial" | "external" | "paid";
      feature: Feature;
      authorization: "none" | "individual" | "recurring";
      budgetVerified?: boolean;
    };

export function checkOperation(
  policy: OperationalPolicy,
  operation: Operation,
  availability: Readonly<Record<Feature, boolean>> = featureAvailability,
): OperationResult<null> {
  const blocked = (): OperationResult<null> => ({
    ok: false,
    error: { code: "POLICY_BLOCKED", kind: "blocked" },
  });

  if (operation.kind === "technical") return { ok: true, value: null };
  if (
    policy.killSwitch ||
    policy.autonomy === 0 ||
    !availability[operation.feature]
  )
    return blocked();
  if (operation.authorization === "none") return blocked();
  if (policy.autonomy === 1 && operation.authorization !== "individual")
    return blocked();
  if (operation.kind !== "commercial" && !policy.externalEnabled)
    return blocked();
  if (
    operation.kind === "paid" &&
    (!policy.paidEnabled || operation.budgetVerified !== true)
  ) {
    return blocked();
  }

  return { ok: true, value: null };
}

export function healthResponse(checks: readonly boolean[]) {
  const ready = checks.every(Boolean);
  return {
    statusCode: ready ? 200 : 503,
    body: { status: ready ? "ok" : "unavailable" },
  };
}
