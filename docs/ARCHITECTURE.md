# Arquitetura

O Prompt 03 implementou um monorepo com dois processos Node.js independentes e lógica compartilhada. Consulte o [estado do projeto](PROJECT_STATE.md) para o alcance da validação.

## Arquitetura executável

```mermaid
flowchart LR
    B[Navegador] --> W[Web e API Next.js]
    W --> U[Tokens UI]
    W --> C[Config, Core e contratos]
    R[Worker Node.js] --> C
    R --> O[Logs estruturados]
    R --> F[Fila em memória de teste local]
    R -. futura .-> Q[Fila persistente e agendamento]
    Q -. futuro .-> P[(PostgreSQL / Supabase)]
    I[Contratos de adaptadores] --> C
    I -. sem conexões .-> E[Provedores externos]
    classDef implemented fill:#d7f7e8,stroke:#06734f,color:#0b2b22
    classDef planned fill:#fff0cd,stroke:#9f5a00,color:#392200
    classDef unavailable fill:#f1e9e9,stroke:#8a3434,color:#3d1d1d
    class B,W,U,C,R,O,F,I implemented
    class Q planned
    class P,E unavailable
```

Verde indica componentes executáveis ou contratos já presentes. Âmbar indica componentes planejados. Rosado indica integrações ainda indisponíveis nesta fundação. A interface e a API coexistem em `apps/web`, separadas por rotas. `apps/worker` executa tarefas sem depender da web. A web não usa o estado do Worker para declarar a própria prontidão.

`packages/contracts` define mensagens versionadas e validação Zod, incluindo IDs de organização, marca, campanha, execução e tarefa. `packages/core` reúne transições de estado, classificação de erros, resultados, disponibilidade de funcionalidades e política de autonomia. `packages/config` separa configuração pública e privada. `packages/integrations` contém contratos de adaptador e `packages/observability` emite logs estruturados. `packages/ui` centraliza tokens dos temas. A regra de domínio do CORE não importa Next.js, React ou provedores.

## Isolamento multimarca

| Conceito | Responsabilidade planejada |
| --- | --- |
| Organização | Titular de recursos, dados e autorização. |
| Marca | Operação comercial com identidade visual, domínio, nichos, canais, integrações, configuração, orçamento, campanhas, regras de autonomia e indicadores. |
| Nicho | Segmento comercial associado a uma operação. |
| Campanha | Estratégia de divulgação com escopo, metas e orçamento. |
| Canal | Meio de distribuição com regras e credenciais próprias. |
| Integração | Conexão autorizada com fornecedor externo. |

Os contratos transportam organização e marca juntas. Eles validam formato, enquanto a autorização futura deverá verificar vínculo entre os identificadores. A aplicação deverá aplicar autorização no servidor, consultas e tarefas, reforçada na persistência por políticas e restrições que considerem a organização e a marca. Autenticação, RLS e isolamento efetivo dependem de implementação e testes posteriores.

## Persistência planejada

PostgreSQL é o mecanismo previsto, com Supabase como fornecedor inicial. O Prompt 04 é a etapa de modelagem. A fundação dispensa driver, migração vazia e credenciais. A modelagem futura deverá usar migrações em `supabase/migrations`, papéis separados, TLS e transações para operações correlacionadas. Planeje índices para chaves de organização, marca, estado, horário e deduplicação conforme as consultas verificadas. Confirme backup e ensaie restauração antes de operar. Use o desenho de [fila e agendamento](WORKER.md) e os requisitos de [continuidade](OPERATIONS.md).

## Responsabilidades dos módulos

| Módulo | Responsabilidade |
| --- | --- |
| Identidade e acesso | Autenticação do operador, permissões por ação e auditoria. |
| Programas e catálogo | Adaptadores de programas, normalização, deduplicação, origem, preço, moeda e horário de verificação das ofertas. |
| Atribuição e finanças | Geração e validação de links, registros de conversões, comissões e conciliação. Usar valores monetários exatos e IDs de origem para deduplicar. |
| Conteúdo e publicação | Rascunhos, revisão, validade de ofertas, divulgação de afiliação e canais aprovados. |
| Operação | Agendamento, limites, observabilidade, recuperação e trilha de auditoria. |

## Compatibilidade da stack

| Tecnologia | Base prevista e critério |
| --- | --- |
| Node.js e pnpm | Node.js **24.22.3 LTS** e pnpm **11.25.0**. O workspace usa `workspace:*` e lockfile único. |
| Next.js e React | Next.js **16** com App Router e execução Node.js, React **19** com `react-dom` na mesma versão. Os metadados de Next.js 16.5.1 indicam Node.js ≥ 20.9 e compatibilidade com React estável 19. |
| TypeScript | **6.x** como base estável. A rotina de configuração do Next.js 16.5.1 recomenda `typescript@^6.0.0` para instalação automática. Validar a versão escolhida com o scaffold, a checagem de tipos e o build. |
| Tailwind CSS | **4.x** com `@tailwindcss/postcss` da mesma série. Conferir a matriz de navegadores modernos antes de definir o suporte do produto. |
| Supabase e PostgreSQL | SDK JavaScript **2.x** quando houver acesso à API, com `@supabase/ssr` apenas quando necessário para sessão no Next.js. Usar a versão estável e suportada oferecida pelo projeto Supabase. PostgreSQL 17 é referência documentada pelo provedor. Confirmar a versão provisionada, as extensões e os procedimentos de backup antes da primeira migração. |
| GitHub e Railway | Revisão por pull request e CI no GitHub. Railway executa a aplicação Node.js. O código do Railpack confirma suporte ao Next.js. Confirmar plano, configuração de build, versão Node e conectividade em homologação. |
| OpenAI API | Usar via servidor, com o SDK oficial estável compatível com Node.js 24 quando necessário. Selecionar versão do SDK, modelo e limites no módulo que fizer a primeira chamada. |
| n8n | Integração complementar opcional. Adotar uma versão estável suportada quando houver um caso de uso aprovado. Cada fluxo deve ter autenticação, limites e tratamento de falhas. |

A avaliação consultou metadados do npm, fontes oficiais e compatibilidade de dependências. As versões exatas do código estão nos manifestos e no lockfile. Consulte [decisões](DECISIONS.md) e [estado do projeto](PROJECT_STATE.md) para o registro de versões e validações.

Fontes técnicas

- [Calendário oficial do Node.js](https://github.com/nodejs/Release/blob/main/schedule.json)
- [Instalação do Next.js 16.5.1](https://github.com/vercel/next.js/blob/v16.5.1/docs/01-app/01-getting-started/01-installation.mdx) e [configuração de TypeScript](https://github.com/vercel/next.js/blob/v16.5.1/packages/next/src/lib/verify-typescript-setup.ts)
- [Compatibilidade do Tailwind CSS](https://github.com/tailwindlabs/tailwindcss.com/blob/main/src/docs/compatibility.mdx)
- [Conexões PostgreSQL no Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres) e [atualizações de versão](https://supabase.com/docs/guides/platform/upgrading)
- [Railpack](https://github.com/railwayapp/railpack) e [SDK oficial da OpenAI](https://github.com/openai/openai-node)

## Dados, tarefas e IA

- Preserve IDs externos, origem, moeda, horário da observação e validade de cada oferta. Separe o valor observado do conteúdo editorial.
- Use migrações versionadas. Quando houver acesso SQL direto, valide rede e TLS. Para processos persistentes em rede IPv4 sem conexão direta, avalie o pooler em modo sessão. Para migrações, valide conexão direta ou modo sessão antes de aplicar. Restrinja a credencial de migração ao processo responsável.
- Registre tarefas com chave de idempotência, limite de concorrência e de tentativas, espera progressiva, prazo de execução e status auditável. Recupere tarefas abandonadas após expiração da reserva e encaminhe falhas recorrentes para revisão. Para ações externas, use a chave do provedor quando disponível e concilie resultado incerto antes de repetir.
- Use IA para rascunhos e sugestões. Valide formato e fatos contra dados autorizados. A lógica da aplicação controla preços, permissão, aprovação, publicação e orçamento.
- Use métricas e alertas para garantir que falha, atraso e custo sejam visíveis. Operação contínua é uma meta a validar com monitoramento, recuperação e orçamento.
