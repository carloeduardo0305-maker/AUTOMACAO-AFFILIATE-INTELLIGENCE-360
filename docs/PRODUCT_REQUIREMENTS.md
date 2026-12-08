# Requisitos do produto

## Objetivo e público

Construir um ativo digital próprio para operar marketing de afiliados em escala. A plataforma deverá identificar oportunidades, coordenar conteúdo e campanhas e medir o retorno com dados reais. O público inicial é o proprietário e seus operadores autorizados. Clientes externos são um público futuro, sujeito à validação do modelo SaaS. Consulte a [visão do produto](PROJECT_VISION.md) para as metas do piloto.

## Requisitos funcionais

| ID | Capacidade prevista | Resultado esperado |
| --- | --- | --- |
| RF-01 | Identidade, painel e múltiplas marcas e nichos | Gerenciar permissões, configurações e operações por marca. Informações de uma marca só ficam disponíveis a quem tem acesso a ela. |
| RF-02 | Programas autorizados, catálogo e mineração | Rastrear fonte, anúncio, elegibilidade, preço, moeda, estoque e data de observação. Expirar ofertas conforme as regras da fonte. |
| RF-03 | Inteligência e links | Classificar oportunidades com critérios explicáveis e gerar links segundo as regras do programa, com registro de origem e atribuição. |
| RF-04 | Conteúdo, mídia, portal e SEO | Produzir rascunhos úteis a partir de fatos verificáveis, controlar direitos de uso e apresentar ofertas e divulgação de afiliação com clareza. |
| RF-05 | Campanhas e distribuição | Planejar campanhas, aplicar aprovações e operar canais autorizados conforme suas regras e seus limites. |
| RF-06 | Rastreamento, finanças e otimização | Conciliar conversões e comissões, medir receitas, custos e margem e avaliar mudanças com evidências e cobertura conhecidas. |
| RF-07 | Operação e recuperação | Acompanhar falhas e tarefas, recuperar interrupções previsíveis, detectar duplicidades e permitir pausa e revisão pelo operador. |

Os módulos responsáveis e seus aceites estão no [inventário](MODULES.md).

## Requisitos não funcionais

| ID | Requisito | Evidência de aceite futura |
| --- | --- | --- |
| RNF-01 | Operação em nuvem 24 horas por dia, com manutenção reduzida e escalabilidade modular | Medição em janela aprovada, alertas ativos e recuperação testada. |
| RNF-02 | Segurança, privacidade e auditabilidade | Acesso mínimo, trilha de ações sensíveis e testes de isolamento entre contas e marcas onde aplicável. |
| RNF-03 | Custo operacional controlado e mensurável | Limites efetivos por período e escopo, suspensão comprovada e conciliação dos valores estimados e faturados. |
| RNF-04 | Integridade e resiliência | Processamento idempotente, testes de falha parcial e restauração e registro de decisões críticas. |
| RNF-05 | Manutenção por etapas | Interfaces preservadas, dependências justificadas, testes e documentação atualizados e procedimentos claros ao proprietário. |

## Limitações e escopo inicial

- O piloto depende de programas e canais autorizados, acesso comprovado, dados observáveis, orçamento aprovado e permissões aplicáveis. Taxas de conversão e rentabilidade dependem de resultados reais.
- A cobertura de ofertas, a atualização de preços e os recursos de publicação dependem da disponibilidade e dos termos de cada fonte. Cada integração deverá comprovar as operações permitidas.
- A autonomia começa em simulação e evolui apenas com evidência e aprovação. O [estado do projeto](PROJECT_STATE.md) registra as capacidades efetivamente entregues.
- SaaS para terceiros, expansão ampla de programas e marcas, todas as modalidades de mídia e autonomia de nível 3 ficam fora do escopo inicial de entrega.

## Critérios gerais de sucesso

O piloto deverá demonstrar que uma oferta rastreável percorre o fluxo aprovado até a medição, com custos conciliáveis, controles de publicação e recuperação exercitados. O proprietário deverá aprovar os limites, a janela de observação e as metas antes do piloto. Registre cobertura, atualidade, conversões confirmadas, margem e incidentes com o denominador e o período de cada medição.
