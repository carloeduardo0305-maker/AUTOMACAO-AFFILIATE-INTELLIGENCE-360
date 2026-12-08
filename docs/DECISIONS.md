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
