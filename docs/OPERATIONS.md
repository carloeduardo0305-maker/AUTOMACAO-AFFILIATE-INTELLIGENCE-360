# Operação e continuidade

Estas diretrizes orientam a futura operação em nuvem. A fundação local implementa dois processos, liveness e readiness separados, logs e encerramento gracioso do Worker. Veja [Worker](WORKER.md) para como verificar e para os limites da fila de teste. Consulte [arquitetura](ARCHITECTURE.md) para desenho técnico e [estado do projeto](PROJECT_STATE.md) para implementação observada.

| Área | Diretriz |
| --- | --- |
| Monitoramento | Acompanhar saúde, última execução, idade e tamanho da fila, taxa de falhas, recursos e custos. Usar horário e identificador de correlação e aplicar a política de retenção. |
| Agendamento | Registrar fuso, periodicidade, horário esperado e comportamento após atraso. Usar UTC para persistência e fuso configurável para operação e janelas comerciais. |
| Filas | Persistir estado e tentativa, controlar concorrência, limitar o tempo de posse da tarefa e recuperar reservas expiradas. Preferir a persistência prevista na arquitetura até haver necessidade comprovada de outro serviço. |
| Reinício | Configurar reinício supervisionado quando disponível, com espera entre falhas recorrentes e detecção de indisponibilidade prolongada. Reinício do processo respeita pausas operacionais. |
| Reprocessamento | Permitir apenas estados elegíveis, com motivo, ator, teto de tentativas e revisão após esgotamento. Conciliar o efeito de operações externas com resultado incerto antes de repetir. |
| Duplicidades | Chave por marca, operação e entidade ou evento. Proteger concorrência no armazenamento, reutilizar chave do provedor quando suportada e registrar o resultado. |
| Backups | Definir calendário, retenção, criptografia, responsável e acesso. Verificar opções do provedor e ensaiar restauração isolada. |
| Alertas críticos | Avisar o responsável sobre fila parada, falha persistente, atraso de backup, incidente de segurança, orçamento atingido e suspensão geral. Registrar envio, confirmação e escalonamento. |
| Continuidade | Definir tempo máximo de recuperação e perda máxima tolerada de dados com o proprietário. Exercitar resposta, restauração e dependências antes de elevar autonomia. |

## Suspensão e retomada

Prever um **Kill Switch**, mecanismo central de interrupção das operações automatizadas. O operador autorizado pode ativá-lo e controles determinísticos podem dispará-lo diante de gatilhos aprovados. O estado deve persistir entre reinícios. Agendadores, consumidores e adaptadores devem consultar o estado antes de aceitar trabalho ou emitir uma ação externa. Se o estado estiver indisponível, bloquear ações externas e faturáveis.

Ao pausar, interrompa novas ações, tente cancelar as compatíveis, concilie efeitos já enviados e preserve auditoria e alertas. Registre escopo, origem, motivo e horário. A retomada exige diagnóstico, verificação do risco, autorização humana e liberação gradual. A [governança dos agentes](AI_GOVERNANCE.md) define os gatilhos de intervenção.

## Recuperação

1. Verificar impacto, identificar tarefas e incidentes e suspender o escopo afetado.
2. Restaurar ou reprocessar em ambiente isolado quando possível. Verificar integridade, idempotência e permissões antes de retomar.
3. Retomar sob autorização, monitorar a recuperação e registrar duração, perda de dados e correções. Para incidentes de segurança, seguir o procedimento em [segurança](SECURITY.md).
