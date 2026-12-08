import { healthJson } from "../../../health.ts";

export const dynamic = "force-dynamic";

export function GET() {
  return healthJson([true]);
}
