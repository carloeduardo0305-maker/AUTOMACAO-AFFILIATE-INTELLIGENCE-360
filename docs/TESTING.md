# Estratégia de testes

Execute verificações pertinentes antes e depois de cada mudança quando houver testes disponíveis. Crie testes para novas funcionalidades e regressões identificadas. Use dados sintéticos rotulados e ambientes isolados. Consulte [desenvolvimento](DEVELOPMENT.md) para os procedimentos de execução e [estado do projeto](PROJECT_STATE.md) para resultados observados.

| Tipo | Cenários mínimos previstos |
| --- | --- |
| Unitário | Validade da oferta, cálculos em moeda exata, elegibilidade, transições de estado, permissões e limites. |
| Integração | Contratos de API e persistência, validação de entrada, limites do provedor, falha parcial, evento repetido e credencial inválida. Usar simulador ou ambiente autorizado. |
| Interface | Jornada de revisão, estados vazios, carregamento e erros, uso por teclado e visibilidade das ações autorizadas. |
| Ponta a ponta | Oferta sintética da captura ao relatório, preservação de origem, autorização e deduplicação em homologação. |
| Segurança | Negação de acesso indevido, expiração de sessão, controle de funções, políticas de dados e ausência de segredos em logs e artefatos. |
| Recuperação | Queda de processo e de provedor, expiração de reserva, reprocessamento e restauração testada. Conferir efeitos externos após falha ambígua. |
| Isolamento entre marcas | Impedir leitura e alterações cruzadas em API, banco, fila, arquivos, relatórios e exportações. |
| Consumo de recursos | Medir CPU, memória, armazenamento, filas, conexões e tempo de execução com carga representativa e orçamento aprovado. |
| Limites financeiros | Exercitar teto diário e mensal, corrida entre tarefas, reservas, estorno, conciliação e bloqueio quando o orçamento estiver indisponível. |
| Operação contínua | Executar teste prolongado com tarefas periódicas, alertas, pausas, retomada controlada e medição de atraso e falhas. |

## Evidências e passagem

- Registre versão, ambiente, dados usados, comando ou roteiro, resultado observado e limitações. Simulações comprovam a lógica exercitada. Validações externas exigem evidência no ambiente permitido.
- Vincule evidências aos critérios de aceite do módulo. Registre falhas, correções e nova execução. Erros críticos impedem a conclusão da etapa.
- Defina metas de desempenho, janela de observação, perda de dados e tempo de recuperação antes de testar requisitos operacionais. Ajuste as metas com base em capacidade e custo aprovados.
- O CI da fundação executa formatação, lint, tipos, Vitest, build e smoke. Consulte [desenvolvimento](DEVELOPMENT.md#como-conferir-o-ci-no-github).


## Cobertura do Prompt 03

`pnpm test` cobre configurações públicas e privadas, contratos, estados, erros, flags, autorização, Kill Switch, logs, prontidão e a execução local do Worker com falha, timeout e cancelamento. Após `pnpm build`, `pnpm test:smoke` inicia a web e o Worker compilados, testa a página, o CSS, a saúde, os estados indisponíveis e o encerramento dos processos. A validação de isolamento real, fila persistente, operação contínua e limites financeiros com faturamento depende das etapas correspondentes.
