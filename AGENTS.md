# Affiliate Intelligence 360

Instruções obrigatórias para todos os agentes de desenvolvimento deste repositório. A missão é construir um ativo digital próprio de marketing de afiliados, modular e escalável, com operação contínua em nuvem como objetivo, múltiplas marcas e nichos, automação rastreável e custo controlado. A [visão](docs/PROJECT_VISION.md) e os [requisitos](docs/PRODUCT_REQUIREMENTS.md) detalham as capacidades comerciais e a evolução futura para SaaS.

## Protocolo obrigatório para cada prompt

1. Leia este arquivo e a documentação vigente, em especial [estado](docs/PROJECT_STATE.md), [arquitetura](docs/ARCHITECTURE.md), [decisões](docs/DECISIONS.md) e [segurança](docs/SECURITY.md).
2. Inspecione o código, os testes e o estado real do Git. Preserve mudanças do proprietário e confira a base da entrega.
3. Identifique o escopo solicitado e suas fronteiras.
4. Identifique dependências, módulos, interfaces e funcionalidades afetadas.
5. Avalie regressões, segurança, compatibilidade, impactos externos e custos.
6. Planeje a alteração e registre a verificação inicial relevante quando disponível.
7. Implemente somente o escopo autorizado.
8. Execute testes e verificações após a alteração. Crie testes para novas funcionalidades.
9. Corrija erros encontrados dentro do escopo e repita as verificações afetadas.
10. Atualize os documentos afetados e o [histórico](docs/CHANGELOG.md).
11. Atualize o [estado do projeto](docs/PROJECT_STATE.md) com evidências e pendências.
12. Registre decisões técnicas e o estado de aprovação em [decisões](docs/DECISIONS.md).
13. Apresente o [relatório padrão](docs/templates/EXECUTION_REPORT.md) ao proprietário.
14. Encerre a etapa. Inicie o próximo prompt somente sob nova solicitação.

Em caso de bloqueio, avance pelas partes independentes e seguras, registre causa, impacto e condição de desbloqueio. Erros críticos impedem declarar a etapa concluída.

## Desenvolvimento e regressões

- Inspecione o código antes de modificar, reutilize componentes e contratos compatíveis e evite duplicação. Priorize simplicidade, responsabilidades claras e compatibilidade entre módulos.
- Preserve interfaces e comportamentos validados. Faça refatorações apenas quando necessárias ao pedido. Registre riscos de incompatibilidade e o efeito sobre dados existentes e consumidores.
- Justifique tecnologias e dependências novas. Use versões estáveis compatíveis e um lockfile quando existir aplicação. Prefira serviços gerenciados quando reduzirem manutenção e custo total.
- Execute os testes relevantes antes e depois de mudanças quando disponíveis. Crie testes para novas funcionalidades. Preserve funcionalidades e mantenha testes ativos ao corrigir falhas. Use dados sintéticos identificados e relate resultados observados.
- Use o fluxo de [versionamento e revisão](docs/DEVELOPMENT.md#versionamento-e-revisão). Preserve o histórico e as mudanças de outras pessoas. Incorpore alterações à branch principal com autorização ou pelo processo de revisão estabelecido, respeitando as proteções existentes. Mudanças em produção exigem aprovação humana explícita e o fluxo de implantação aprovado.

## Segurança, integrações e IA

- Use APIs oficiais e integrações autorizadas. Registre permissões, termos e resultados em [integrações](docs/INTEGRATIONS.md). Respeite a LGPD e as [regras de conformidade](docs/COMPLIANCE.md). Identifique links afiliados e bloqueie spam, avaliações falsas e divulgação enganosa.
- Guarde credenciais em variáveis locais ignoradas pelo Git ou no gerenciador de segredos do serviço. Use acesso mínimo, segregação de ambientes e rastreabilidade. Mantenha segredos e dados pessoais fora de logs, prompts sem autorização e artefatos públicos.
- Use lógica determinística para preços, disponibilidade, links, finanças, permissões, aceites de publicação e controle de custos. Restrinja a IA a tarefas em que agrega valor, com entradas autorizadas e validação de saída.
- Aplique limites de custo, volume, tentativas e concorrência a operações externas. Exija autorização explícita para publicações reais, ativação de serviços pagos e aumento de orçamento. Bloqueie ações faturáveis quando o limite não puder ser validado. Consulte [controle de custos](docs/COST_CONTROL.md) e [governança de IA](docs/AI_GOVERNANCE.md).
- Registre evidências de integrações, resultados e testes. Identifique hipóteses, simulações e comportamentos ainda não verificados.

## Comunicação com o proprietário

- Escreva em português brasileiro, com linguagem clara e objetiva. Explique o termo técnico quando ele for necessário.
- Para procedimentos manuais, indique o responsável, a tela, o campo, o valor ou escolha e o resultado esperado, em passos numerados.
- Consulte o repositório e os registros antes de pedir informações. Reaproveite dados já documentados e solicite somente o que faltar para a decisão.
- Use os estados padronizados para comunicar capacidades entregues, em andamento, planejadas e bloqueadas. Relate erros conhecidos e verificações indisponíveis.
