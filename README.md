# AUTOMACAO-AFFILIATE-INTELLIGENCE-360
Plataforma autônoma de marketing de afiliados, inteligência comercial e automação multicanal.

## Estado atual

O Prompt 03 entrega a primeira versão executável. A página web apresenta o estado da fundação. O Worker executa uma tarefa técnica local e independente. A configuração inicial mantém ações comerciais, externas e pagas bloqueadas.

## Executar localmente

1. Abra um terminal na raiz do repositório. Use Node.js 24.22.3 e confirme com `node --version`.
2. Execute `corepack enable` e `corepack install` para ativar o pnpm 11.25.0 do projeto. Confirme com `pnpm --version`.
3. Execute `pnpm install --frozen-lockfile` e depois `pnpm dev`.
4. Abra [a página inicial](http://localhost:3000) e veja se o status da web está operacional. No terminal deve aparecer **Tarefa técnica de infraestrutura concluída.**
5. Pressione **Ctrl+C** para encerrar os processos.

A fundação local funciona com a configuração padrão. Para personalizar, siga o [guia de variáveis](docs/CONFIGURATION.md).

## Documentação

- [Instruções do repositório](AGENTS.md)
- [Visão do produto](docs/PROJECT_VISION.md) e [requisitos](docs/PRODUCT_REQUIREMENTS.md)
- [Arquitetura e stack](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Estado do projeto](docs/PROJECT_STATE.md)
- [Decisões técnicas](docs/DECISIONS.md)
- [Histórico de mudanças](docs/CHANGELOG.md)
- [Segurança](docs/SECURITY.md)
- [Desenvolvimento e implantação](docs/DEVELOPMENT.md) e [estratégia de testes](docs/TESTING.md)
- [Inventário de módulos](docs/MODULES.md) e [registro de integrações](docs/INTEGRATIONS.md)
- [Governança de IA](docs/AI_GOVERNANCE.md), [operação](docs/OPERATIONS.md) e [controle de custos](docs/COST_CONTROL.md)
- [Conformidade](docs/COMPLIANCE.md) e [modelo de relatório](docs/templates/EXECUTION_REPORT.md)

- [Worker e filas](docs/WORKER.md)
- [Configuração](docs/CONFIGURATION.md) e [implantação futura](docs/DEPLOYMENT.md)
- [Relatório do Prompt 03](docs/VALIDATION_PROMPT_03.md)

Veja [desenvolvimento](docs/DEVELOPMENT.md) para os comandos de verificação.
