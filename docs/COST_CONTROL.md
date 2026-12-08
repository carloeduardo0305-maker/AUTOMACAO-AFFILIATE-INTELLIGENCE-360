# Controle de custos

Planejamento para integração futura. Preços, planos, moedas, franquias e limites serão registrados com fonte e data quando o proprietário autorizar seu uso. A política inicial bloqueia despesa sem orçamento aprovado e verificável.

| Categoria | Medição prevista |
| --- | --- |
| Hospedagem | Processos, CPU, memória, tráfego, execuções agendadas e CI quando faturado. |
| Banco de dados | Computação, conexões, espaço, backups, restaurações e transferência. |
| IA | Modelo, tokens de entrada e saída, ferramentas, chamadas e retentativas faturáveis. |
| Armazenamento | Volume, retenção, operações de leitura e gravação, backups e transferência. |
| Produção de mídia | Geração ou processamento por peça, resolução e duração, revisões e armazenamento. |
| Integrações externas | Assinatura, cotas, chamadas, eventos, exportações e cobranças por volume. |

## Orçamento e atribuição

- Configure tetos diários e mensais globais e por marca. Associe teto e centro de custo à campanha quando aplicável e teto por tarefa ou operação faturável. Use o menor saldo disponível entre os escopos aplicáveis.
- Registre valor estimado, reservado, confirmado e faturado, moeda, período, marca, campanha quando aplicável, tarefa, provedor e identificador de cobrança. Rateie custos compartilhados por critério registrado e preserve a distinção entre medição direta e rateio.
- Defina moeda de controle, regra de conversão, fuso de fechamento e tratamento de impostos, créditos e cobranças atrasadas. Reconcilie estimativas com o faturamento do provedor.
- Reserve o custo máximo esperado antes da execução com controle de concorrência e idempotência. Após a confirmação, consolide o débito e libere a reserva remanescente. Em resultado ambíguo, mantenha a reserva até conciliar. Considere retentativas e custos indiretos.
- Alerte nos patamares aprovados. Ao atingir qualquer limite aplicável, suspenda automaticamente as operações daquele escopo. Bloqueie novas ações faturáveis se faltarem dados confiáveis para verificar os limites. Serviços com cobrança de base exigem acompanhamento próprio. Verifique quais limites de provedor são alertas e quais interrompem cobranças.
- Somente o proprietário pode aprovar contratação, aumento de orçamento ou reativação após revisão. Mantenha a trilha de aprovações. Os testes financeiros seguem a [estratégia de testes](TESTING.md).


## Decisões da fundação

A web e o Worker usam o mesmo repositório, sem serviços de mensagens, banco real ou SDKs externos nesta etapa. A concorrência configurável, a espera entre consultas, o modo inativo sem fila e o nível mínimo de logs reduzem consumo. A infraestrutura futura pode exigir expansão de processos ou banco se as métricas de latência, memória ou conexões justificarem. Avalie lote, retenção, deduplicação e cache antes de adicionar recursos. A política de permissão do CORE bloqueia operações pagas por padrão. Reserva e conciliação de orçamento permanecem previstas.
