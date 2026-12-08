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
