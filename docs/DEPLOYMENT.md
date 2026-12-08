# Containers e implantação futura

A futura implantação no Railway usa dois serviços da mesma revisão e um PostgreSQL gerenciado. O Prompt 03 entrega configurações de build e execução local. Autorização, conta, orçamento, rede e armazenamento serão definidos antes de provisionar serviços.

## Validar as imagens localmente

Com Docker instalado, abra um terminal na raiz do repositório.

```sh
docker build -f infrastructure/docker/Dockerfile --target web -t ai360-web .
docker build -f infrastructure/docker/Dockerfile --target worker -t ai360-worker .
docker run --rm -p 127.0.0.1:3000:3000 ai360-web
```

Abra [a página](http://localhost:3000) e [a prontidão](http://localhost:3000/api/health/ready). Em outro terminal, execute `docker run --rm -p 127.0.0.1:3001:3001 ai360-worker`. A rota `http://localhost:3001/health/live` deve responder 200 e a prontidão 503 enquanto faltar a fila persistente. Encerre cada execução com **Ctrl+C**.

As duas imagens têm processo Node sem privilégios administrativos. A web inclui saída standalone e CSS compilado. O Worker inclui apenas o bundle e o runtime. Arquivos de segredos e configurações locais ficam fora do contexto do Docker.

## Configuração futura no Railway

| Serviço | Configuração prevista |
| --- | --- |
| Web | Usar a raiz do monorepo como contexto e o target `web` do Dockerfile. Respeitar `PORT` do serviço, usar `/api/health/ready` e separar ambientes e configurações privadas. |
| Worker | Usar a mesma revisão e o target `worker`. Manter diagnóstico em rede interna e `WORKER_HEALTH_HOST=0.0.0.0` quando exigido pela rede. Ativar consumo e usar prontidão como barreira de implantação após validar o adaptador persistente. |
| PostgreSQL | Criar ou selecionar projeto separado por ambiente somente com autorização. Confirmar versão, plano, região, rede, TLS, credenciais por função, conexões e backups. |

Se a configuração do Railway pedir um Dockerfile por serviço em vez de um target, mantenha o mesmo contexto e configure o estágio final correspondente por serviço. Confira o método comprovado em homologação. A implantação de produção deverá usar revisão aprovada, verificar prontidão, logs e limites e ter procedimento de reversão. Configure reinício com supervisão para o Worker, com alertas para indisponibilidade e falha repetida. O [guia de operação](OPERATIONS.md) define procedimentos futuros de recuperação.
