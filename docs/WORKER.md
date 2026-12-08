# Worker e processamento

O Worker usa Node.js e executa como processo independente. Na raiz, rode `pnpm dev:worker` e aguarde a linha **Tarefa técnica de infraestrutura concluída.** Consulte `http://localhost:3001/health/live` e `http://localhost:3001/health/ready` no mesmo computador. Pressione **Ctrl+C** para encerrar.

O modo de desenvolvimento passa `--local-test` e registra uma tarefa sintética `infrastructure.health-probe` por inicialização. A fila em memória é exclusiva de desenvolvimento e testes, com bloqueio em homologação e produção, inclusive quando `NODE_ENV=production` e `APP_ENV` divergem. A tarefa valida registro de handler, execução e conclusão. Ela não faz chamadas externas.

A instância usa um UUID. O ciclo pede à fila um lote até o teto de concorrência, aguarda o lote e a espera configurada e repete a consulta. Timeout e encerramento emitem cancelamento por sinal. Um handler que ignora o sinal continua ocupando sua vaga até terminar. O processo sai com erro se o prazo gracioso terminar antes de concluir o desligamento. Adaptadores futuros devem respeitar o sinal e conciliar efeitos externos incertos antes de repetir.

| Modo | Liveness | Readiness |
| --- | --- | --- |
| Teste local com fila ativa | 200 | 200 após a primeira consulta à fila. |
| Execução normal sem fila vinculada | 200 | 503. O processo fica apenas em diagnóstico, sem polling. |
| Falha de fila observada | 200 enquanto o processo responde | 503 até nova consulta bem-sucedida, antes do encerramento. |

O health check responde apenas com `{"status":"ok"}` ou `{"status":"unavailable"}`. A web e o Worker têm endpoints independentes.

## Fila e agendamento futuros

O contrato do Worker separa reserva e conclusão. O adaptador persistente deverá reclamar atomicamente tarefas elegíveis, incrementar tentativa, atribuir um token de reserva e rejeitar conclusões com reserva vencida. Dimensionar conexões, concorrência global e limites por marca antes de replicar o Worker.

Para agendamentos recorrentes, persistir definição, fuso IANA, próxima ocorrência em UTC, regra de atraso, estado e chave de ocorrência. Um executor pode reservar agendamentos vencidos em transação, gravar a ocorrência com restrição única e avançar o próximo horário. Recalcule horários locais segundo o fuso e trate lacunas e repetições de horário de verão com política explícita. Após reinício, uma instância volta a consultar ocorrências persistidas.

As rotinas previstas abrangem catálogo, preços, estoque, links, mineração, conteúdo, publicação, finanças, monitoramento e backups. Retry com backoff exponencial e jitter, fila de falhas ou equivalente, recuperação de reservas abandonadas, deduplicação, limites por marca, cancelamento durável e idempotência de efeitos externos dependem do adaptador futuro. Consulte a [decisão sobre a fila](DECISIONS.md#adr-009--fila-postgresql).
