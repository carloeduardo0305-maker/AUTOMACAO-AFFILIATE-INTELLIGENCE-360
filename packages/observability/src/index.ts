import {
  brandIdSchema,
  correlationIdSchema,
  executionIdSchema,
  failureCodeSchema,
  taskIdSchema,
  type ExecutionContext,
  type OperationFailure,
} from "@ai360/contracts";

export const severityLevels = [
  "DEBUG",
  "INFO",
  "WARN",
  "ERROR",
  "FATAL",
] as const;
export type Severity = (typeof severityLevels)[number];

type Metadata = Partial<
  Pick<ExecutionContext, "correlationId" | "taskId" | "executionId" | "brandId">
> & {
  errorCode?: OperationFailure["code"];
  activeTasks?: number;
};

const textSecrets: readonly RegExp[] = [
  /\b(?:postgres(?:ql)?|https?):\/\/[^\s/@:]+:[^\s/@]+@/gi,
  /\b(?:authorization|cookie|set-cookie)["']?\s*[:=][^\r\n]*/gi,
  /\b(?:password|passwd|api[_-]?key|token|secret|database_url)["']?\s*[:=]\s*(?:"[^"]*"|'[^']*'|[^\s,;]+)/gi,
  /\b(?:bearer|basic)\s+[A-Za-z0-9+/_=.-]+/gi,
  /\b(?:sk-[\w-]{12,}|sb_secret_[\w-]{12,}|gh[pousr]_[\w-]{12,})\b/g,
  /\b[^\s@]+@[^\s@]+\.[a-z]{2,}\b/gi,
];

export function sanitizeMessage(message: string): string {
  return textSecrets
    .reduce((text, pattern) => text.replace(pattern, "[REDACTED]"), message)
    .replace(/[\r\n\t]+/g, " ")
    .slice(0, 300);
}

const metadataSchemas = {
  correlationId: correlationIdSchema,
  taskId: taskIdSchema,
  executionId: executionIdSchema,
  brandId: brandIdSchema,
  errorCode: failureCodeSchema,
};

export function createLogger(options: {
  service: "web" | "worker";
  environment: "development" | "test" | "staging" | "production";
  minimum: Severity;
  instanceId?: string;
  write?: (line: string) => void;
}) {
  const write = options.write ?? ((line) => process.stdout.write(line + "\n"));
  const minimum = severityLevels.indexOf(options.minimum);
  const instance = executionIdSchema.safeParse(options.instanceId);

  return (severity: Severity, message: string, metadata: Metadata = {}) => {
    if (severityLevels.indexOf(severity) < minimum) return;
    const safe: Record<string, string | number> = {};
    for (const [key, schema] of Object.entries(metadataSchemas)) {
      const parsed = schema.safeParse(
        metadata[key as keyof typeof metadataSchemas],
      );
      if (parsed.success) safe[key] = parsed.data;
    }
    if (
      Number.isSafeInteger(metadata.activeTasks) &&
      (metadata.activeTasks ?? -1) >= 0
    ) {
      safe.activeTasks = metadata.activeTasks as number;
    }

    write(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        service: options.service,
        environment: options.environment,
        severity,
        message: sanitizeMessage(message),
        ...(instance.success && { instanceId: instance.data }),
        ...safe,
      }),
    );
  };
}
