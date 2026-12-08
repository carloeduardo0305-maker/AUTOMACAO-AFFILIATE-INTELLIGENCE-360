import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const envFile = fileURLToPath(new URL("../../.env.local", import.meta.url));
if (existsSync(envFile)) process.loadEnvFile(envFile);

/** @type {import("next").NextConfig} */
const config = {
  output: "standalone",
  outputFileTracingRoot: root,
  turbopack: { root },
  transpilePackages: ["@ai360/config", "@ai360/core", "@ai360/contracts"],
  poweredByHeader: false,
  // The repository owns its agent instructions at the monorepo root.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
