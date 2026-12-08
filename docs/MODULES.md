# Inventário de módulos

Os identificadores são estáveis em requisitos, políticas, incidentes e futuras entregas. As dependências abaixo são previstas para casos de uso, não dependências entre pacotes. O Prompt 03 testou a fundação do CORE e os contratos usados pelos processos iniciais. Os critérios gerais e os demais estados pertencem a cada módulo. Os estados seguem o [vocabulário do projeto](PROJECT_STATE.md#estados-padronizados).

| ID | Finalidade | Dependências previstas | Estado atual | Aceite geral |
| --- | --- | --- | --- | --- |
| CORE | Organizar configuração, contratos comuns e execução de casos de uso. | Ambiente de execução, persistência quando necessária | TESTED | Chamar casos de uso por interfaces estáveis e validar configuração por ambiente. |
| AUTH | Autenticar e autorizar operadores e serviços. | CORE, provedor de identidade | NOT_STARTED | Validar sessão, revogação e negação de acesso indevido. |
| ADMIN | Oferecer painel de operação, aprovações e configurações. | CORE, AUTH | NOT_STARTED | Controlar ações por papel e auditar mudanças sensíveis. |
| AFFILIATES | Gerenciar programas, termos e adaptadores autorizados. | CORE, COMPLIANCE, programas aprovados | NOT_STARTED | Registrar permissões e validar operações autorizadas em ambiente permitido. |
| CATALOG | Normalizar e rastrear produtos e ofertas. | CORE, AFFILIATES | NOT_STARTED | Preservar origem, moeda e validade e eliminar duplicatas. |
| MINER | Identificar produtos e oportunidades permitidas. | AFFILIATES, CATALOG | NOT_STARTED | Produzir achados rastreáveis com cotas e deduplicação. |
| PRICING | Monitorar preço e disponibilidade. | AFFILIATES, CATALOG | NOT_STARTED | Registrar observações datadas e suspender uso de dados vencidos. |
| SCORING | Classificar oportunidades comerciais. | CATALOG, PRICING | NOT_STARTED | Expor os critérios e sinalizar falta de dados, com resultado reproduzível. |
| LINKS | Criar, validar e administrar links de afiliado. | AFFILIATES, CATALOG, COMPLIANCE | NOT_STARTED | Preservar atribuição, destino e restrições documentadas. |
| AI | Prover acesso controlado a modelos. | CORE, COMPLIANCE, API de IA aprovada | NOT_STARTED | Validar entradas e saídas e bloquear chamadas acima do limite. |
| CONTENT | Gerar e versionar rascunhos de conteúdo. | CATALOG, PRICING, COMPLIANCE, AI quando necessária | NOT_STARTED | Validar fatos e divulgação de afiliação e rastrear aprovações. |
| MEDIA | Produzir e administrar imagens e vídeos. | CONTENT, COMPLIANCE, AI ou armazenamento conforme o caso | NOT_STARTED | Verificar direitos, qualidade, origem, custo e revisão exigida. |
| PORTAL | Exibir ofertas em sites próprios. | CATALOG, PRICING, LINKS, CONTENT | NOT_STARTED | Exibir ofertas válidas com origem e afiliação claras. |
| SEO | Melhorar a descoberta dos sites por buscadores. | PORTAL, CONTENT | NOT_STARTED | Verificar metadados, canonização e indexabilidade conforme a política do site. |
| DISTRIBUTION | Distribuir em canais autorizados. | CONTENT, LINKS, COMPLIANCE, canais aprovados | NOT_STARTED | Enviar somente ações autorizadas, com cotas, auditoria e prevenção de duplicação. |
| CAMPAIGNS | Planejar campanhas, orçamento e ações. | SCORING, CONTENT, LINKS, COMPLIANCE | NOT_STARTED | Vincular campanhas a marca, objetivo, limite e autorização. |
| TRACKING | Registrar atribuição e eventos verificáveis. | LINKS, COMPLIANCE, fontes autorizadas | NOT_STARTED | Deduplicar, rastrear origem e respeitar base legal e retenção. |
| FINANCE | Conciliar receitas, custos e rentabilidade. | TRACKING, AFFILIATES, fontes de faturamento aprovadas | NOT_STARTED | Conciliar valores exatos com fontes e sinalizar divergências. |
| OPTIMIZATION | Melhorar resultados com evidência comercial. | SCORING, CAMPAIGNS, TRACKING, FINANCE | NOT_STARTED | Justificar mudanças com baseline e aplicar somente as autorizadas. |
| SUPERVISOR | Supervisionar integridade, filas e limites. | CORE, COMPLIANCE, sinais dos módulos ativos | IN_PROGRESS | Detectar incidentes, alertar e acionar pausa auditável. |
| RECOVERY | Recuperar tarefas e operações interrompidas. | CORE, SUPERVISOR e BACKUP quando houver restauração | NOT_STARTED | Recuperar falhas simuladas sem repetir efeitos externos. |
| BACKUP | Gerar e validar cópias de segurança. | CORE, persistência e armazenamento aprovados | NOT_STARTED | Restaurar com integridade no prazo e na perda de dados aprovados. |
| MULTIBRAND | Segregar configurações, dados e recursos por marca. | CORE, AUTH | IN_PROGRESS | Comprovar isolamento em consultas, fila, mídia e exportações. |
| SAAS | Oferecer a plataforma a clientes externos. | MULTIBRAND, AUTH, ADMIN, FINANCE, COMPLIANCE | NOT_STARTED | Comprovar isolamento por cliente e aprovar suporte, custos e requisitos legais. |
| COMPLIANCE | Registrar, aplicar e auditar políticas. | CORE, políticas verificadas e autorizações do proprietário | IN_PROGRESS | Bloquear operações fora das políticas e comprovar a trilha de decisão. |
