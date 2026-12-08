# Configuração da fundação

Os padrões permitem rodar o projeto local sem conta em serviços externos. Para alterar valores locais, copie `.env.example` para `.env.local` na raiz e edite a cópia. Reinicie a web e o Worker após editar. As variáveis injetadas pelo processo têm prioridade sobre o arquivo. O arquivo local fica fora do Git.

| Configuração | Onde atua | Padrão |
| --- | --- | --- |
| `APP_ENV` | Ambiente exibido e política de uso da fila de teste. Aceita `development`, `test`, `staging` e `production`. | Usa `NODE_ENV` quando ausente ou `development` quando ambos estão ausentes. |
| `APP_NAME` e `APP_URL` | Nome público e URL canônica prevista. | Affiliate Intelligence 360 e `http://localhost:3000`. |
| `DEFAULT_LOCALE`, `DEFAULT_CURRENCY`, `DEFAULT_TIMEZONE` | Preferências centrais de apresentação e agendamento. | `pt-BR`, `BRL`, `America/Sao_Paulo`. Persistência e logs seguem UTC. |
| `LOG_LEVEL` | Limite de severidade dos logs do Worker. | `INFO`. |
| `WORKER_HEALTH_HOST`, `WORKER_HEALTH_PORT`, `PORT` | Escuta do diagnóstico do Worker. `PORT` é opcional e tem precedência. | `127.0.0.1:3001`. Cada processo tem seu próprio ambiente. |
| `WORKER_CONCURRENCY`, `WORKER_POLL_INTERVAL_MS`, `WORKER_SHUTDOWN_GRACE_MS` | Teto de tarefas, espera entre ciclos e prazo de encerramento. | 2 tarefas, 1 segundo e 10 segundos. |
| `AUTONOMY_LEVEL`, `GLOBAL_KILL_SWITCH` | Nível de 0 a 3 e bloqueio de início de ações comerciais e externas. | `0` e `true`. |
| `EXTERNAL_ACTIONS_ENABLED`, `PAID_ACTIONS_ENABLED` | Permissões gerais avaliadas pela política. | `false` para ambas. |

Use `true` e `false` nas variáveis booleanas. O carregamento é validado por Zod. A web mostra apenas nome, versão, ambiente e estado. O módulo privado apresenta apenas os valores necessários ao servidor. O carregamento público seleciona os campos explicitamente. O nome do produto é resolvido por requisição e pode ser alterado sem recompilar. A identidade base e os tokens de temas concentram descrição, nome abreviado, versão, aparência e espaço para dados institucionais.

As credenciais reservadas para etapas futuras estão vazias no exemplo. Mantenha `DATABASE_URL`, `SUPABASE_SECRET_KEY` e `OPENAI_API_KEY` no servidor e, quando aplicável, no gerenciador de segredos do provedor. A URL e a chave publicável do Supabase mantêm os nomes convencionais do Next.js para integração futura. Nenhuma dessas credenciais é exigida ou lida pela fundação.
