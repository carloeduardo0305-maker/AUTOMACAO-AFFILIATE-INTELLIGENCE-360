import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { cp } from "node:fs/promises";
import { createServer } from "node:net";
import { setTimeout as wait } from "node:timers/promises";

async function availablePort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
  return String(port);
}

async function withProcess(
  file,
  args,
  settings,
  probe,
  { signal = "SIGTERM", codes = [0] } = {},
) {
  const port = await availablePort();
  const child = spawn(process.execPath, [file, ...args], {
    env: { ...process.env, ...settings, PORT: port },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let output = "";
  for (const stream of [child.stdout, child.stderr]) {
    stream.on("data", (chunk) => {
      output = (output + chunk).slice(-12_000);
    });
  }
  const closed = once(child, "close");
  try {
    await probe(`http://127.0.0.1:${port}`, () => output);
    child.kill(signal);
    const [code] = await Promise.race([
      closed,
      wait(3500, [null], { ref: false }),
    ]);
    assert.ok(codes.includes(code), `Unexpected exit code ${code}\n${output}`);
  } finally {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill("SIGKILL");
      await closed;
    }
  }
}

async function eventually(check) {
  let last;
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      return await check();
    } catch (error) {
      last = error;
      await wait(150);
    }
  }
  throw last;
}

async function health(base, path, status, body) {
  const res = await fetch(base + path, {
    signal: globalThis.AbortSignal.timeout(1000),
  });
  assert.equal(res.status, status);
  assert.deepEqual(await res.json(), { status: body });
}

const standalone = "apps/web/.next/standalone/apps/web";
await cp("apps/web/.next/static", `${standalone}/.next/static`, {
  recursive: true,
});

// Next standalone reports SIGTERM as 128 + 15 after cleanup.
const stopNext = { codes: [0, 143] };
const webEnv = {
  NODE_ENV: "production",
  APP_ENV: "test",
  HOSTNAME: "127.0.0.1",
  APP_NAME: "Affiliate Intelligence 360",
  GLOBAL_KILL_SWITCH: "true",
  OPENAI_API_KEY: "private-smoke-marker",
  NEXT_TELEMETRY_DISABLED: "1",
};

await withProcess(
  `${standalone}/server.js`,
  [],
  webEnv,
  async (base) => {
    await eventually(() => health(base, "/api/health/live", 200, "ok"));
    await health(base, "/api/health/ready", 200, "ok");
    const home = await fetch(base);
    assert.equal(home.status, 200);
    const html = await home.text();
    assert.match(html, /Affiliate Intelligence 360/);
    assert.match(html, /Fundação/);
    assert.match(html, /Operacional/);
    assert.match(html, /Teste/);
    assert.doesNotMatch(html, /private-smoke-marker/);
    const stylesheet = html.match(/href="([^"]+\.css[^"]*)"/)?.[1];
    assert.ok(stylesheet);
    const css = await fetch(new URL(stylesheet, base));
    assert.equal(css.status, 200);
    assert.match(await css.text(), /--canvas/);
  },
  stopNext,
);
console.log("Web compilada: HTML, CSS, saúde e separação de informações OK.");

await withProcess(
  `${standalone}/server.js`,
  [],
  { ...webEnv, GLOBAL_KILL_SWITCH: "invalid" },
  async (base) => {
    await eventually(() => health(base, "/api/health/live", 200, "ok"));
    await health(base, "/api/health/ready", 503, "unavailable");
  },
  stopNext,
);
console.log("Web com configuração inválida: liveness 200 e readiness 503.");

const workerEnv = {
  NODE_ENV: "test",
  APP_ENV: "test",
  WORKER_HEALTH_HOST: "127.0.0.1",
  LOG_LEVEL: "INFO",
  WORKER_POLL_INTERVAL_MS: "100",
  GLOBAL_KILL_SWITCH: "true",
};
await withProcess(
  "apps/worker/dist/main.mjs",
  ["--local-test"],
  workerEnv,
  async (base, output) => {
    await eventually(async () => {
      await health(base, "/health/live", 200, "ok");
      await health(base, "/health/ready", 200, "ok");
      assert.match(output(), /Tarefa técnica de infraestrutura concluída/);
      assert.match(output(), /"service":"worker"/);
    });
  },
  { signal: "SIGINT" },
);
console.log(
  "Worker compilado: tarefa técnica, saúde e encerramento por SIGINT OK.",
);

await withProcess(
  "apps/worker/dist/main.mjs",
  [],
  { ...workerEnv, NODE_ENV: "production", APP_ENV: "production" },
  async (base) => {
    await eventually(() => health(base, "/health/live", 200, "ok"));
    await health(base, "/health/ready", 503, "unavailable");
  },
);
console.log(
  "Worker sem fila: diagnóstico, readiness 503 e encerramento por SIGTERM OK.",
);
