# Affiliate Intelligence 360

Este arquivo orienta o trabalho neste repositório. A plataforma é um ativo próprio de marketing de afiliados e inteligência comercial, com automação rastreável, operação contínua em nuvem como objetivo e custo controlado.

## Antes de mudar o projeto

1. Leia este arquivo e os documentos em `docs/`. Comece por [estado atual](docs/PROJECT_STATE.md), [arquitetura](docs/ARCHITECTURE.md), [decisões](docs/DECISIONS.md) e [segurança](docs/SECURITY.md).
2. Confira o estado real no Git e nos arquivos. Preserve mudanças do usuário, os contratos em uso e as funcionalidades já validadas. Identifique dependências e riscos de regressão.
3. Implemente somente a etapa ou o módulo solicitado. Registre decisões, justificativas e consequências em `docs/DECISIONS.md`.
4. Execute as verificações disponíveis e pertinentes. Relate resultados observados, falhas e verificações pendentes. Use dados sintéticos identificados em testes e mantenha-os fora de relatórios reais.
5. Atualize `docs/PROJECT_STATE.md`, `docs/CHANGELOG.md` e demais documentos afetados. Encerre após o escopo autorizado.

## Regras permanentes

- Priorize serviços gerenciados, módulos com responsabilidades explícitas e dependências justificadas. Use versões estáveis suportadas e mantenha um lockfile quando houver aplicação.
- Use APIs oficiais e integrações autorizadas. Registre as permissões e restrições de cada programa antes de integrar. Respeite a LGPD, os termos dos provedores e as regras de publicidade. Identifique links afiliados e bloqueie spam, avaliações falsas e divulgação enganosa.
- Guarde credenciais em variáveis locais ignoradas pelo Git ou no gerenciador de segredos do serviço. Use acesso mínimo, segregação de ambientes e rastreabilidade. Mantenha segredos e dados pessoais fora de logs, prompts sem autorização e artefatos públicos.
- Use lógica determinística para preços, disponibilidade, links, finanças, permissões, aceites de publicação e controle de custos. Restrinja a IA às tarefas em que agrega valor, com dados de entrada autorizados e validação de saída.
- Aplique limites de custo, volume, tentativas e concorrência a operações externas. Exija autorização explícita para publicações reais, ativação de serviços pagos e aumento de orçamento. Bloqueie ações faturáveis quando o limite não puder ser validado.
- Agentes podem preparar mudanças e verificações. Mudanças em produção exigem aprovação humana explícita e o fluxo de implantação aprovado.
- Registre evidências de integrações, resultados e testes. Identifique hipóteses, simulações e comportamentos ainda não verificados.

## Documentos de referência

- [Visão do produto](docs/PROJECT_VISION.md)
- [Roadmap e critérios de passagem](docs/ROADMAP.md)
- [Desenvolvimento, testes e implantação](docs/DEVELOPMENT.md)
- [Histórico de mudanças](docs/CHANGELOG.md)
