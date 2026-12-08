# Decisões técnicas

Decisões registradas em 7 de dezembro de 2026. Quando uma decisão mudar, documente a motivação, os efeitos esperados e a decisão anterior que ela substitui.

| ID | Decisão | Motivo e consequência |
| --- | --- | --- |
| ADR-001 | Começar com um monólito modular em Next.js. | Simplifica desenvolvimento, operação e revisão. Aplicação web e eventual consumidor podem sair do mesmo repositório. Separar serviços quando os requisitos de escala ou isolamento justificarem. |
| ADR-002 | Usar Supabase como PostgreSQL gerenciado e GitHub e Railway para revisão e entrega. | Reduz tarefas de infraestrutura. A integração depende de confirmar versões, rede, permissões, planos, região, backups e custo antes de usar ambientes reais. |
| ADR-003 | Adotar Node.js 24 LTS e npm como referência de desenvolvimento. Fixar as dependências na fundação. | A série atende aos requisitos observados dos pacotes. O scaffold deverá registrar a versão de Node, o manifesto e o lockfile npm e comprovar instalação e build. |
| ADR-004 | Manter regras críticas determinísticas. Usar IA para conteúdo e sugestões e n8n somente quando uma integração complementar justificar a adoção. | Permite testar decisões e rastrear efeitos. IA e integrações complementares entram com escopo, validação e custo limitados. |
| ADR-005 | Projetar publicação e operações pagas com bloqueio por padrão. Exigir aprovação para produção. | Limita despesas e efeitos externos. Requer orçamento verificável, credenciais segregadas, registro de aprovações e suporte a pausas nos módulos futuros. |
| ADR-006 | Adiar a seleção do primeiro programa, dos canais, do modelo da OpenAI e do desenho para SaaS. | Essas escolhas dependem de elegibilidade, termos, custo e evidência de demanda. Registre critérios e resultados antes de integrá-los. |

Consulte a [arquitetura](ARCHITECTURE.md) para compatibilidade e fontes. As decisões acima orientam as próximas entregas.

## Padrão para novas decisões

Use um identificador sequencial `ADR-NNN` e um título descritivo. Mantenha o histórico. Ao substituir uma decisão, registre a referência da anterior e indique sua substituição.

| Campo | O que registrar |
| --- | --- |
| Identificador da decisão e data | ID, título e data do registro. |
| Contexto | Condições, escopo e decisão anterior relacionada, quando houver. |
| Problema | Questão que exige uma escolha. |
| Alternativas consideradas | Opções viáveis e as diferenças relevantes. |
| Decisão adotada e justificativa | Escolha e motivos, com evidência disponível. |
| Impacto e riscos | Efeitos previstos em módulos, interfaces, custos, dados, operações e segurança. |
| Possibilidade de reversão | Como reverter, verificar o resultado e tratar efeitos persistentes. |
| Estado de aprovação | `PROPOSTA`, `APROVADA`, `REJEITADA` ou `SUBSTITUÍDA`. Registre responsável, data e evidência de aprovação quando aplicável. |

Decisões de impacto financeiro, contratual, arquitetural relevante ou de segurança exigem aprovação explícita do proprietário antes da execução. Registre aprovação e escopo. A autorização da documentação de uma política não autoriza a ativação de serviços, ações externas ou mudanças em produção.

## ADR-007 · Governança e memória permanente

| Campo | Registro |
| --- | --- |
| Identificador da decisão e data | ADR-007 · 7 de dezembro de 2026. |
| Contexto | Prompt 02 de um roteiro de 36 prompts. A etapa 01 já documentava a arquitetura inicial e a preparação do repositório. |
| Problema | Manter continuidade e evidências entre etapas, com estados e aprovações consistentes. |
| Alternativas consideradas | Manter todos os detalhes em um único guia ou organizar requisitos, módulos e políticas em documentos com responsabilidades próprias e referências cruzadas. |
| Decisão adotada e justificativa | Usar documentos complementares no Git, com `AGENTS.md` como ponto de entrada, vocabulário comum de estados e relatório de execução padronizado. Isso torna as mudanças revisáveis e orienta onde registrar cada informação. |
| Impacto e riscos | A equipe deverá atualizar os registros pertinentes. Divergência entre documentos é um risco tratado por referência cruzada e revisão de consistência. A decisão preserva a stack aprovada e estabelece políticas para entrega futura. |
| Possibilidade de reversão | Revisar a estrutura mediante novo ADR e PR e preservar histórico, referências e registros de aprovação. |
| Estado de aprovação | APROVADA para documentação pelo escopo explícito do Prompt 02. Ativação operacional depende das aprovações e validações futuras previstas nas políticas. |

## ADR-008 · Workspaces e versões da fundação

| Campo | Registro |
| --- | --- |
| Identificador e data | ADR-008 · 7 de dezembro de 2026. |
| Contexto e problema | O Prompt 03 autoriza pnpm com workspaces. É necessário compartilhar contratos e manter web e Worker executáveis separadamente. |
| Alternativas consideradas | Manter npm e pacotes isolados, usar npm workspaces ou adotar pnpm workspaces com resolução explícita. |
| Decisão e justificativa | Usar pnpm 11.25.0 com Node.js 24.22.3 LTS, substituindo a referência a npm no ADR-003. O protocolo `workspace:*` força dependências internas e o lockfile único reproduz as duas compilações. |
| Impacto e riscos | Next.js 16.5.1 com React 19.3.1, Tailwind 4.3.5, TypeScript 6.0.3 strict, Zod 4.6.7, Vitest 5.1.2, ESLint 10.16.0, Prettier 3.10.2 e esbuild 0.28.2. Usar o plugin oficial do Next.js e typescript-eslint com ESLint 10. A configuração agregada do Next ainda traz plugins com pares de ESLint até 9 na versão consultada. As exceções de idade de publicação do pnpm são limitadas às versões fixas consultadas de Next.js e typescript-eslint e aos seus componentes alinhados. |
| Reversão | Alterar o gerenciador apenas por ADR e PR, migrando e verificando o lockfile, a CI e os containers. |
| Estado de aprovação | APROVADA para a fundação pelo Prompt 03. |

Referências em [Next.js](https://github.com/vercel/next.js/blob/v16.5.1/docs/01-app/01-getting-started/01-installation.mdx), [pacotes do pnpm](https://github.com/pnpm/pnpm.io/blob/main/docs/workspaces.md), [Vitest](https://github.com/vitest-dev/vitest/blob/main/docs/guide/index.md) e metadados do registro npm.

## ADR-009 · Fila PostgreSQL

| Campo | Registro |
| --- | --- |
| Identificador e data | ADR-009 · 7 de dezembro de 2026. |
| Contexto e problema | Processar no Worker sem um serviço de fila adicional e sobreviver a reinícios quando houver banco validado. |
| Alternativas consideradas | pg-boss mantém jobs no PostgreSQL, utiliza `SKIP LOCKED` e documenta opções de tentativas, cron e filas de falhas. Graphile Worker usa PostgreSQL e oferece tentativas, prioridades, cron e chaves de deduplicação. O uso de notificações com Graphile exige testar sessão persistente e reconexão. Ambas dependem de permissões de migração, versão e conectividade. Uma implementação própria aumentaria manutenção e exigiria comprovar recuperação e concorrência. |
| Decisão e justificativa | Selecionar pg-boss como primeiro candidato à prova de conceito e manter somente o contrato no Prompt 03. Os recursos documentados cobrem o desenho inicial sem contratar outra infraestrutura. Instalação e adoção definitiva exigem validar compatibilidade, falhas, duplicação, cron, carga e custos no banco isolado. |
| Impacto e riscos | Node e a referência PostgreSQL 17 atendem aos mínimos documentados pelo pg-boss. Priorizar conexão direta com TLS ou pooler em modo sessão se a rede exigir IPv4. Validar comportamento do adaptador com permissões mínimas e orçamento de conexões. Deduplicação da fila não garante efeito externo único. |
| Reversão | Trocar o adaptador sem mudar o contrato de consumo. Se houver produção ativa, pausar e planejar migração ou drenagem dos jobs e sua trilha de auditoria. |
| Estado de aprovação | APROVADA para avaliação e contrato local. A ativação em ambiente real permanece pendente. |

Referências em [pg-boss](https://github.com/timgit/pg-boss), [Graphile Worker](https://github.com/graphile/worker) e [conexões do Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres).
