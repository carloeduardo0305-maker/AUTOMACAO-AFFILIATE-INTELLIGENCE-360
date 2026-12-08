import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { once } from "node:events";
import { environmentSchema } from "@ai360/config/public";
import { readWorkerConfig } from "@ai360/config/server";
import { healthResponse } from "@ai360/core";
import { createLogger } from "@ai360/observability";
import { createLocalTestQueue, registerTechnicalProbe } from "./local-test.ts";
import { TaskRegistry } from "./registry.ts";
import { WorkerRunner } from "./runner.ts";

async function main() {
  const config = readWorkerConfig(process.env);
  const localTest = process.argv.includes("--local-test");
  const registry = new TaskRegistry();
  registerTechnicalProbe(registry);
  const log = createLogger({
    service: "worker",
    environment: config.environment,
    minimum: config.logLevel,
    instanceId: randomUUID(),
  });

  const runner = localTest
    ? new WorkerRunner({
        queue: createLocalTestQueue(process.env),
        registry,
        policy: config.policy,
        concurrency: config.concurrency,
        pollIntervalMs: config.pollIntervalMs,
        log,
      })
    : undefined;

  let stopping = false;
  const server = createServer((req, res) => {
    const live = req.url === "/health/live";
    const ready = req.url === "/health/ready";
    if ((!live && !ready) || req.method !== "GET") {
      res.writeHead(404).end();
      return;
    }
    const { statusCode, body } = healthResponse([
      live || (!stopping && runner?.ready === true),
    ]);
    res.writeHead(statusCode, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(body));
  });

  const listening = once(server, "listening");
  server.listen(config.port, config.host);
  await listening;
  log("INFO", "Worker iniciado.");
  if (!runner)
    log("WARN", "Fila indisponível. Apenas o diagnóstico está ativo.");

  const running = runner?.run();
  const shutdown = (failed = false) => {
    if (stopping) return;
    stopping = true;
    log("INFO", "Encerramento do Worker iniciado.");
    const deadline = setTimeout(() => {
      log("FATAL", "Prazo de encerramento do Worker esgotado.");
      process.exit(1);
    }, config.shutdownGraceMs);

    runner?.stop();
    server.closeIdleConnections();
    const closing = new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });

    void Promise.allSettled([running, closing]).then((results) => {
      clearTimeout(deadline);
      if (failed || results.some(({ status }) => status === "rejected"))
        process.exitCode = 1;
      log("INFO", "Worker encerrado.");
    });
  };

  process.once("SIGINT", () => shutdown());
  process.once("SIGTERM", () => shutdown());
  server.on("error", () => shutdown(true));
  void running?.catch(() => shutdown(true));
}

void main().catch(() => {
  // Configuration errors and low-level exceptions may contain values or paths.
  createLogger({
    service: "worker",
    environment:
      environmentSchema.safeParse(process.env.APP_ENV ?? process.env.NODE_ENV)
        .data ?? "development",
    minimum: "FATAL",
  })(
    "FATAL",
    "Falha na inicialização do Worker. Verifique a configuração e a porta.",
  );
  process.exitCode = 1;
});
