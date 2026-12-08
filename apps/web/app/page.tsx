import { readPublicConfig, type AppEnvironment } from "@ai360/config/public";
import { connection } from "next/server";
import { webReady } from "./health.ts";

const environmentLabels: Record<AppEnvironment, string> = {
  development: "Desenvolvimento",
  test: "Teste",
  staging: "Homologação",
  production: "Produção",
};

function Status({ ready }: { ready: boolean }) {
  return (
    <span className="web-status" data-ready={ready}>
      <span aria-hidden="true" />
      {ready ? "Operacional" : "Indisponível"}
    </span>
  );
}

export default async function Home() {
  await connection();
  const identity = readPublicConfig(process.env);
  const ready = webReady(process.env);

  return (
    <main className="foundation mx-auto w-full">
      <header className="brand-bar">
        <a className="skip" href="#status">
          Ir para o status
        </a>
        <span className="brand-symbol" aria-hidden="true" />
        <strong>{identity.name}</strong>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">{identity.stage.split(" · ")[0]}</p>
          <h1 id="page-title">
            Fundação
            <br />
            tecnológica<span>.</span>
          </h1>
          <p className="intro-copy">
            Verifique a disponibilidade da aplicação web e a configuração do
            ambiente atual.
          </p>
        </div>
        <div className="orbit" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>

      <section
        className="status-section"
        id="status"
        aria-labelledby="status-title"
      >
        <h2 id="status-title">Status da aplicação</h2>
        <dl className="status-grid grid">
          <div>
            <dt>Aplicação web</dt>
            <dd>
              <Status ready={ready} />
            </dd>
          </div>
          <div>
            <dt>Ambiente</dt>
            <dd>{environmentLabels[identity.environment]}</dd>
          </div>
          <div>
            <dt>Versão</dt>
            <dd>
              <code>{identity.version}</code>
            </dd>
          </div>
        </dl>
        <nav aria-label="Verificações HTTP">
          <a href="/api/health/live">Processo</a>
          <a href="/api/health/ready">Prontidão</a>
        </nav>
      </section>
    </main>
  );
}
