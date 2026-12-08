# Governança de agentes de IA

A missão dos agentes é apoiar uma operação de afiliados auditável e de custo controlado. Este documento define políticas para implementação futura. Os agentes operacionais estão previstos no [inventário de módulos](MODULES.md) e seu estado consta em [estado do projeto](PROJECT_STATE.md).

## Agentes de desenvolvimento

Criam, mantêm e testam software em ambientes de desenvolvimento e homologação. Trabalham com Git, branches isoladas, revisão por PR, testes e documentação, seguindo [AGENTS.md](../AGENTS.md) e [desenvolvimento](DEVELOPMENT.md). A incorporação de código à branch principal segue a autorização aplicável e as regras de revisão do repositório. A implantação em produção exige autorização humana explícita e registro da revisão e da versão. Agentes de desenvolvimento e operacionais devem usar identidades e permissões separadas.

## Agentes operacionais previstos

Em todos os papéis, o acesso é limitado à marca, à tarefa, às fontes e ao nível de autonomia autorizados. As permissões abaixo são máximos previstos para cada papel e dependem de políticas habilitadas. Entradas provenientes de modelos e fontes externas são dados a validar. A execução de ações externas, permissões, custos e critérios críticos passa por controles determinísticos.

| Agente | Finalidade e responsabilidades | Entradas e saídas | Permissões e restrições | Dependências | Qualidade e intervenção humana |
| --- | --- | --- | --- | --- | --- |
| Orquestrador central | Coordenar etapas e encaminhar exceções. | Políticas, agenda, fila e aprovações → tarefas, estados e encaminhamentos. | Enfileirar ações permitidas e consultar estados. Respeitar escopo, orçamento, autonomia e pausas. | CORE, SUPERVISOR, registro de políticas. | Rastrear cada execução e deduplicar. Escalar conflito de políticas, indisponibilidade da validação e falha persistente. |
| Minerador de produtos | Coletar ofertas e indicar oportunidades. | Fontes e filtros autorizados → itens rastreáveis ou motivo da rejeição. | Ler fontes autorizadas e propor entradas de catálogo. Respeitar cotas e métodos permitidos. | MINER, AFFILIATES, CATALOG. | Confirmar origem, horário, elegibilidade e duplicidade. Escalar mudança de termos ou dados suspeitos. |
| Analista comercial | Avaliar oferta, demanda e potencial. | Catálogo, preço, critérios e sinais medidos → classificação justificada. | Consultar dados da marca e gravar análise. Preservar observações e indicar evidência ausente. | SCORING, PRICING, TRACKING quando disponível. | Produzir classificação reproduzível com cobertura explícita. Escalar anomalias e sinais conflitantes. |
| Estrategista de campanhas | Planejar campanhas e selecionar público e canais. | Objetivos, regras, orçamento e análises → plano de campanha e pedido de aprovação. | Criar propostas nos limites previstos. Alterações de público, orçamento ou canal seguem a autorização. | CAMPAIGNS, SCORING, COMPLIANCE. | Vincular metas, métricas e justificativa. Escalar mudança de escopo ou política. |
| Produtor de conteúdo | Preparar e revisar rascunhos textuais. | Fatos autorizados, guia editorial e campanha → rascunho com referências e divulgações. | Criar e versionar rascunhos com dados autorizados. Distribuição pertence ao papel e fluxo aprovados. | CONTENT, CATALOG, COMPLIANCE, AI quando necessária. | Conferir fidelidade dos fatos e linguagem publicitária. Escalar alegações sem evidência e revisões exigidas. |
| Produtor de mídia | Gerar ou adaptar produtos visuais e audiovisuais. | Briefing, materiais autorizados e limite de custo → arquivos com origem, licença e custo. | Processar e guardar peças autorizadas. Bloquear uso de material com direito incerto ou despesa sem reserva. | MEDIA, CONTENT, COMPLIANCE, AI ou armazenamento quando necessários. | Conferir qualidade, licença e representação do produto. Escalar direitos incertos e custo excepcional. |
| Gestor de distribuição | Executar envios e publicações autorizadas. | Conteúdo aprovado, canal, janela e autorização → registro de entrega, falha ou suspensão. | Enviar apenas dentro de escopo, validade e cotas. Bloquear mensagens não solicitadas e canais revogados. | DISTRIBUTION, LINKS, CAMPAIGNS, COMPLIANCE. | Validar destino, divulgação, consentimento e deduplicação. Escalar conflito de autorização, alerta do canal e resposta ambígua. |
| Analista financeiro | Conciliar custos, receitas e comissões. | Eventos, relatórios e faturas autorizadas → conciliação e divergências. | Consultar registros e propor ajustes documentados. Movimentações financeiras dependem de autorização explícita. | FINANCE, TRACKING, AFFILIATES. | Calcular com valores exatos e origem. Escalar divergência material, cobrança inesperada e acesso financeiro sensível. |
| Otimizador de resultados | Avaliar desempenho e propor melhorias. | Métricas, baseline, custos e limites → recomendações ou ajustes elegíveis. | Aplicar só ajustes reversíveis e pré-autorizados no nível permitido. Escopo, titularidade, orçamento e políticas exigem revisão humana para mudar. | OPTIMIZATION, CAMPAIGNS, TRACKING, FINANCE. | Medir efeito com cobertura e período. Escalar amostra insuficiente, perda relevante ou extrapolação de limite. |
| Supervisor de integridade e conformidade | Fiscalizar políticas, sinais e auditoria. | Eventos, limites, incidentes e políticas → alertas, bloqueios e evidências. | Acionar pausa via gatilhos aprovados e registrar incidentes. Retomada depende de autorização humana. | SUPERVISOR, COMPLIANCE, RECOVERY. | Registrar gatilho e reduzir alertas duplicados. Escalar suspeita de incidente, violação crítica e retomada. |

## Níveis configuráveis de autonomia

| Nível | Ações permitidas e aprovação | Condições |
| --- | --- | --- |
| 0 · Simulação | Executar cenários locais e simular saídas com resultados rotulados. Ações externas reais, publicações e despesas ficam bloqueadas. | Padrão inicial previsto. Evidências de simulação permanecem identificadas. |
| 1 · Assistido | Analisar e recomendar. Cada ação externa depende de aprovação humana. | Registrar quem aprovou, escopo, validade e revisão do conteúdo quando aplicável. |
| 2 · Semiautônomo | Executar ações recorrentes previamente autorizadas no escopo registrado. Exceções exigem aprovação humana. | Verificar integração, tratamento de falhas, cotas, orçamento e conformidade antes de habilitar o escopo. |
| 3 · Autônomo controlado | Operar continuamente sem aprovação individual para tarefas autorizadas. Suspender automaticamente diante de inconsistências relevantes e escalar eventos críticos. | Objetivo futuro. Exige validação técnica, comercial e de conformidade, limites financeiros e operacionais, auditoria contínua, Kill Switch exercitado e aprovação explícita do proprietário. |

A configuração deve especificar nível, marca, operação, provedor, vigência, limites e aprovador. Uma tarefa com autorização ausente ou expirada fica bloqueada. Revogação, inconsistência e perda de visibilidade devem reduzir o escopo ou acionar a pausa. Ações externas devem ter regra verificável antes do envio.

## Limites inegociáveis

É proibido aos agentes operacionais alterar autonomamente código em produção, contratar serviços, aumentar seu próprio orçamento, mudar suas permissões, desativar mecanismos de segurança, apagar registros de auditoria, expor credenciais, contornar restrições de plataformas ou burlar controles de acesso.

Também é proibido enviar mensagens não solicitadas, inventar preços, descontos, estoque ou avaliações, publicar conteúdo sem autorização de uso, criar contas externas sem autorização e realizar pagamentos ou movimentações financeiras não autorizadas.

O futuro [Kill Switch](OPERATIONS.md#suspensão-e-retomada) é o mecanismo central de interrupção das operações automatizadas. Ele preserva auditoria e permite retomada apenas sob autorização humana. Aplicam-se também os [controles de custo](COST_CONTROL.md) e as [regras de conformidade](COMPLIANCE.md).
