# Arquitetura

A arquitetura é uma proposta para as próximas etapas. Consulte o [estado do projeto](PROJECT_STATE.md) para saber o que existe no repositório.

## Implantação inicial prevista

Um monólito modular em Next.js no Railway concentra a interface web, rotas HTTP e casos de uso. Supabase fornece PostgreSQL gerenciado e, na etapa de autenticação, Supabase Auth. GitHub hospeda o código e a revisão de mudanças. Módulos de negócio usam interfaces para acessar provedores externos, com autorização centralizada e controles no banco.

```text
Operador e sites de ofertas
            |
            v
Next.js no Railway ---- Supabase Auth + PostgreSQL
            |                       ^
            v                       |
Casos de uso e adaptadores ---- Tarefas persistidas
            |
            +---- APIs oficiais dos programas e canais
            +---- OpenAI API para conteúdo, quando habilitada
```

O processo web começa como serviço Node.js persistente. Quando houver tarefas demoradas ou agendadas, execute um consumidor separado no Railway, no mesmo repositório, se os requisitos e o orçamento justificarem. Solicitações web ficam curtas. PostgreSQL mantém o estado durável das tarefas e o histórico de execução. Reavalie a necessidade de fila gerenciada com dados de volume e latência.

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
| Node.js e npm | Node.js **24 LTS** e npm compatível. A série 24 cobre os requisitos de Node dos pacotes consultados e deve ser alinhada no desenvolvimento, CI e Railway. |
| Next.js e React | Next.js **16** com App Router e execução Node.js, React **19** com `react-dom` na mesma versão. Os metadados de Next.js 16.5.1 indicam Node.js ≥ 20.9 e compatibilidade com React estável 19. |
| TypeScript | **6.x** como base estável. A rotina de configuração do Next.js 16.5.1 recomenda `typescript@^6.0.0` para instalação automática. Validar a versão escolhida com o scaffold, a checagem de tipos e o build. |
| Tailwind CSS | **4.x** com `@tailwindcss/postcss` da mesma série. Conferir a matriz de navegadores modernos antes de definir o suporte do produto. |
| Supabase e PostgreSQL | SDK JavaScript **2.x** quando houver acesso à API, com `@supabase/ssr` apenas quando necessário para sessão no Next.js. Usar a versão estável e suportada oferecida pelo projeto Supabase. PostgreSQL 17 é referência documentada pelo provedor. Confirmar a versão provisionada, as extensões e os procedimentos de backup antes da primeira migração. |
| GitHub e Railway | Revisão por pull request e CI no GitHub. Railway executa a aplicação Node.js. O código do Railpack confirma suporte ao Next.js. Confirmar plano, configuração de build, versão Node e conectividade em homologação. |
| OpenAI API | Usar via servidor, com o SDK oficial estável compatível com Node.js 24 quando necessário. Selecionar versão do SDK, modelo e limites no módulo que fizer a primeira chamada. |
| n8n | Integração complementar opcional. Adotar uma versão estável suportada quando houver um caso de uso aprovado. Cada fluxo deve ter autenticação, limites e tratamento de falhas. |

A avaliação inicial usou metadados do npm e fontes oficiais acessíveis no GitHub. As versões exatas dos pacotes serão escolhidas na implementação, com revisão de suporte e alertas de segurança, manifesto e lockfile versionados. A consulta documental não executou um build nem conectou os provedores.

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
