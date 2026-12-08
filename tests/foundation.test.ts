import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { readPublicConfig } from "@ai360/config/public";
import { readOperationalPolicy, readWorkerConfig } from "@ai360/config/server";
import {
  contextSchema,
  executionStateSchema,
  taskSchema,
} from "@ai360/contracts";
import {
  canTransition,
  checkOperation,
  classifyFailure,
  featureAvailability,
  OperationError,
} from "@ai360/core";
import { createLogger } from "@ai360/observability";
import { webReady } from "../apps/web/app/health.ts";
import { GET as live } from "../apps/web/app/api/health/live/route.ts";
import { GET as ready } from "../apps/web/app/api/health/ready/route.ts";

describe("configuração e contratos", () => {
  it("carrega padrões operacionais e exclui segredos públicos", () => {
    const env = {
      APP_NAME: "Nome de teste",
      DATABASE_URL: "confidencial",
      OPENAI_API_KEY: "confidencial",
    };
    const publicConfig = readPublicConfig(env);
    expect(publicConfig).toMatchObject({
      name: "Nome de teste",
      locale: "pt-BR",
      currency: "BRL",
      timeZone: "America/Sao_Paulo",
    });
    expect(JSON.stringify(publicConfig)).not.toContain("confidencial");
    expect(readWorkerConfig({ PORT: "8080" })).toMatchObject({
      port: 8080,
      concurrency: 2,
    });
  });

  it.each([
    { WORKER_CONCURRENCY: "0" },
    { WORKER_CONCURRENCY: "2.5" },
    { GLOBAL_KILL_SWITCH: "1" },
    { AUTONOMY_LEVEL: "9" },
    { APP_ENV: "outro" },
    { DEFAULT_TIMEZONE: "fuso-inválido" },
  ])("rejeita configuração inválida %j", (env) => {
    expect(() => readWorkerConfig(env)).toThrow();
  });

  it("rejeita contratos incompletos e estados de desenvolvimento", () => {
    const context = {
      organizationId: randomUUID(),
      brandId: randomUUID(),
      correlationId: randomUUID(),
    };
    expect(contextSchema.parse(context)).toStrictEqual(context);
    expect(
      contextSchema.safeParse({ ...context, brandId: "any" }).success,
    ).toBe(false);
    expect(
      taskSchema.safeParse({ type: "uncertain", version: 2 }).success,
    ).toBe(false);
    expect(executionStateSchema.safeParse("NOT_STARTED").success).toBe(false);
    expect(canTransition("PENDING", "RUNNING")).toBe(true);
    expect(canTransition("SUCCEEDED", "RUNNING")).toBe(false);
  });

  it("classifica erros conhecidos e omite detalhes internos", () => {
    expect(
      classifyFailure(
        new OperationError({ code: "TIMEOUT", kind: "temporary" }),
      ),
    ).toStrictEqual({ code: "TIMEOUT", kind: "temporary" });
    expect(classifyFailure(new Error("informação interna"))).toStrictEqual({
      code: "TASK_FAILED",
      kind: "permanent",
    });
  });
});

describe("autonomia e bloqueios", () => {
  const paid = {
    kind: "paid",
    feature: "publishing",
    authorization: "individual",
    budgetVerified: true,
  } as const;
  const external = {
    kind: "external",
    feature: "publishing",
    authorization: "individual",
  } as const;
  const syntheticFutureAvailability = {
    ...featureAvailability,
    publishing: true,
  };
  const simulatedPolicy = {
    killSwitch: false,
    autonomy: 1,
    externalEnabled: true,
    paidEnabled: true,
  } as const;

  it("inicia em simulação e mantém todas as funcionalidades futuras desativadas", () => {
    const policy = readOperationalPolicy({ APP_ENV: "production" });
    expect(policy).toStrictEqual({
      killSwitch: true,
      autonomy: 0,
      externalEnabled: false,
      paidEnabled: false,
    });
    expect(Object.values(featureAvailability).every((flag) => !flag)).toBe(
      true,
    );
    expect(checkOperation(policy, external).ok).toBe(false);
    expect(checkOperation(policy, paid).ok).toBe(false);
    expect(checkOperation(policy, { kind: "technical" }).ok).toBe(true);
    expect(checkOperation(simulatedPolicy, paid).ok).toBe(false);
  });

  it("exige autorização individual no nível 1 e protege um recurso hipotético", () => {
    expect(
      checkOperation(simulatedPolicy, paid, syntheticFutureAvailability).ok,
    ).toBe(true);
    expect(
      checkOperation(
        simulatedPolicy,
        { ...paid, authorization: "recurring" },
        syntheticFutureAvailability,
      ).ok,
    ).toBe(false);
    expect(
      checkOperation(
        { ...simulatedPolicy, autonomy: 2 },
        { ...paid, authorization: "recurring" },
        syntheticFutureAvailability,
      ).ok,
    ).toBe(true);
    expect(
      checkOperation(
        { ...simulatedPolicy, killSwitch: true },
        paid,
        syntheticFutureAvailability,
      ).ok,
    ).toBe(false);
    expect(
      checkOperation(
        { ...simulatedPolicy, externalEnabled: false },
        external,
        syntheticFutureAvailability,
      ).ok,
    ).toBe(false);
    expect(
      checkOperation(
        { ...simulatedPolicy, paidEnabled: false },
        paid,
        syntheticFutureAvailability,
      ).ok,
    ).toBe(false);
    expect(
      checkOperation(
        simulatedPolicy,
        { ...paid, budgetVerified: false },
        syntheticFutureAvailability,
      ).ok,
    ).toBe(false);
  });
});

describe("logs e saúde", () => {
  it("registra metadados em UTC e descarta segredos e campos desconhecidos", () => {
    const lines: string[] = [];
    const log = createLogger({
      service: "worker",
      environment: "test",
      minimum: "INFO",
      write: (line) => lines.push(line),
    });
    const taskId = taskSchema.shape.id.parse(randomUUID());
    log("DEBUG", "silenciado");
    log(
      "INFO",
      "token=segredo contato@example.com Authorization: Bearer abcde",
      { taskId, ...{ password: "material-privado" } },
    );
    expect(lines).toHaveLength(1);
    const [line] = lines;
    expect(line).toBeDefined();
    const record = JSON.parse(line ?? "");
    expect(record).toMatchObject({
      taskId,
      severity: "INFO",
      environment: "test",
      service: "worker",
    });
    expect(record.timestamp).toMatch(/Z$/);
    for (const secret of [
      "segredo",
      "abcde",
      "contato@example.com",
      "material-privado",
    ]) {
      expect(line).not.toContain(secret);
    }
  });

  it("separa processo vivo de configuração inválida", async () => {
    expect(live().status).toBe(200);
    expect(webReady({ GLOBAL_KILL_SWITCH: "inválido" })).toBe(false);
    expect(webReady({})).toBe(true);
    const result = ready();
    expect(result.status).toBe(200);
    expect(await result.json()).toStrictEqual({ status: "ok" });
    expect(result.headers.get("cache-control")).toBe("no-store");
  });
});
