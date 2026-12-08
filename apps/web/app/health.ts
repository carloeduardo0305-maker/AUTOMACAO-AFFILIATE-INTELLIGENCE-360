import { readPublicConfig } from "@ai360/config/public";
import { readOperationalPolicy } from "@ai360/config/server";
import { healthResponse } from "@ai360/core";

export function webReady(
  env: Readonly<Record<string, string | undefined>>,
): boolean {
  try {
    readPublicConfig(env);
    readOperationalPolicy(env);
    return true;
  } catch {
    return false;
  }
}

export function healthJson(checks: readonly boolean[]): Response {
  const { body, statusCode } = healthResponse(checks);
  return Response.json(body, {
    status: statusCode,
    headers: { "Cache-Control": "no-store" },
  });
}
