import type { OperationalContext, OperationResult } from "@ai360/contracts";

export type ProviderState = {
  configured: boolean;
  availability: "unknown" | "available" | "unavailable";
};

export interface ProviderCallContext {
  context: OperationalContext;
  signal: AbortSignal;
}

export interface ProviderCapability<Input, Output> {
  id: string;
  timeoutMs: number;
  requestsPerMinute: number;
  providerPolicyReference: string;
  validate(input: unknown): OperationResult<Input>;
  execute(
    input: Input,
    call: ProviderCallContext,
  ): Promise<OperationResult<Output>>;
}

export interface IntegrationAdapter {
  providerId: string;
  capabilities: readonly string[];
  state: ProviderState;
}
