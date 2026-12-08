# Registro de integrações

Use um registro por serviço e ambiente. Inclua evidência e data da última verificação, responsável, operações permitidas, restrições técnicas e comerciais, termos, região e condições de revogação. Registre o identificador do segredo no gerenciador quando aplicável. Valores de credenciais ficam no gerenciador de segredos.

## Estados

| Estado | Evidência mínima |
| --- | --- |
| Planejada | Caso de uso identificado e sujeito a confirmação. |
| Documentação verificada | Fonte oficial consultada para as operações descritas. |
| Acesso solicitado | Solicitação registrada, sem confirmar concessão. |
| Credenciais configuradas | Acesso concedido e referência ao segredo verificada no ambiente. |
| Ambiente de testes validado | Operações autorizadas executadas com resultados registrados em ambiente de teste ou equivalente aprovado. |
| Produção validada | Operações autorizadas verificadas em produção com evidências. |
| Bloqueada | Obstáculo identificado, com responsável e condição de desbloqueio. |
| Indisponível | Canal ou capacidade indisponível conforme evidência registrada. |

## Inventário inicial

| Serviço | Uso previsto | Estado | Fatos verificados | A confirmar |
| --- | --- | --- | --- | --- |
| GitHub | Repositório, PRs e eventual CI | Documentação verificada | Versionamento e revisão foram exercitados no PR #1. A base do Prompt 02 é o merge em `main`. | Permissões e regras efetivas para cada operação futura, verificações obrigatórias e custos de CI quando adotado. |
| Railway | Hospedagem, processos e agendamento se aprovado | Documentação verificada | O Railpack documenta suporte a Node.js e Next.js. | Plano, cobrança, rede, região, quotas e configuração de execução contínua. |
| Supabase PostgreSQL | Persistência gerenciada | Documentação verificada | O provedor documenta conexões diretas e com pooler, com requisitos de rede diferentes. | Projeto, plano, região, versão provisionada, TLS, acesso, backup e restauração. |
| Supabase Auth | Identidade e sessão | Planejada | A referência oficial de chaves descreve a separação entre chaves do aplicativo e identidade do usuário. | Configurar projeto isolado e verificar sessão, provedores, quotas e termos antes da adoção. |
| OpenAI API | Conteúdo e sugestões autorizadas | Documentação verificada | O SDK oficial documenta acesso à API a partir de aplicações Node.js. | Modelo, permissões, limites, preços, tratamento de dados e operações disponíveis à conta. |
| n8n | Automação complementar opcional | Planejada | Uso complementar registrado no projeto. | Necessidade, modalidade, licença, hospedagem, custo e autenticação dos fluxos. |
| Programas de afiliados | Catálogo, ofertas, links e conversões | Planejada | O primeiro programa ainda não foi selecionado. | Existência de API ou outro método autorizado, permissões, elegibilidade, atribuição, uso de dados, cadência e retenção. |
| Redes sociais e canais de comunicação | Distribuição autorizada | Planejada | Canais ainda não selecionados. | Disponibilidade de API oficial, recursos permitidos, revisão de aplicativo, autorização, formulários de consentimento e cotas. |
| Armazenamento, entrega e produção de mídia | Guardar e servir artefatos aprovados | Planejada | Provedor e modelo de entrega pendentes. | Tipos de mídia, direitos de uso, retenção, região, franquias e tráfego faturável. |
| Fontes de conversões, comissões e faturamento | Conciliação e métricas | Planejada | Relatórios e formatos dependem dos programas e serviços selecionados. | Exportação ou endpoints disponíveis, precisão, latência, autorização e cobertura. |
| Monitoramento e alertas | Avisos operacionais e evidências | Planejada | A [diretriz operacional](OPERATIONS.md) define os sinais mínimos. | Canais, destinatários, licença, retenção, alertas e custo. |

As referências utilizadas para a avaliação inicial estão em [arquitetura](ARCHITECTURE.md) e [segurança](SECURITY.md). A atividade observada no GitHub refere-se ao trabalho de desenvolvimento. Nenhuma integração operacional da plataforma foi configurada.


## Fundação do Prompt 03

O pacote de adaptadores define identificação, capacidades, validação, estado, prazo, cotas, resultado, política de referência e contexto rastreável. A disponibilidade de uma API e a elegibilidade da conta precisam de verificação individual.

- Programas candidatos, estado **Planejada**: Amazon, Shopee, Mercado Livre, AliExpress, Magalu, Hotmart, Kiwify e Eduzz.
- Canais candidatos, estado **Planejada**: Telegram, Instagram, Facebook, TikTok, YouTube, Pinterest e e-mail.
- OpenAI e n8n mantêm os estados e as pendências da tabela. As URLs e as operações de todos os candidatos dependem de validação oficial.
