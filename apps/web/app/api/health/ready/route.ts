import { healthJson, webReady } from "../../../health.ts";

export const dynamic = "force-dynamic";

export function GET() {
  return healthJson([webReady(process.env)]);
}
