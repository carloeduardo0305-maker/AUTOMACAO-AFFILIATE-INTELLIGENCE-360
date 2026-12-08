# Segurança

Os controles deste documento abrangem a fundação e os módulos futuros. Consulte o [estado do projeto](PROJECT_STATE.md) para ver quais proteções já existem.

## Credenciais e permissões

- Separe ambientes local, homologação e produção. Use dados sintéticos e projetos isolados nas verificações.
- Mantenha segredos em gerenciadores de variáveis dos serviços. Em desenvolvimento, use `.env.local` ignorado pelo Git. Restrinja leitura e rotação aos responsáveis e serviços que precisam do acesso.
- No Next.js, valores com prefixo `NEXT_PUBLIC_` podem chegar ao navegador. Use esse prefixo somente para a URL pública e a chave publicável do Supabase. Proteja o acesso com Supabase Auth quando aplicável, permissões no PostgreSQL e RLS nas tabelas expostas. Valide a negação quando o usuário não tiver acesso.
- Mantenha `SUPABASE_SECRET_KEY`, `DATABASE_URL` e `OPENAI_API_KEY` exclusivamente no servidor ou na automação autorizada. A chave secreta do Supabase pode contornar RLS. Restrinja-a a operações administrativas justificadas, com autorização e auditoria.
- Aplique privilégio mínimo a papéis humanos, CI, processos e integrações. Restrinja produção a mudanças revisadas e explicitamente aprovadas por uma pessoa.

## Dados e LGPD

- Antes de coletar dados pessoais, registre finalidade, base legal, categorias, retenção, responsáveis, fornecedores envolvidos e eventuais transferências internacionais. Defina como atender solicitações de acesso, correção e exclusão.
- Restrinja dados de rastreamento ao necessário. Avalie base legal e consentimento quando aplicável antes de ativar cookies e pixels.
- Retire dados pessoais e segredos de logs e saídas. Revise os dados enviados a provedores de IA, os termos aplicáveis e a retenção antes de cada caso de uso.
- Audite ações sensíveis com horário, autor ou processo, operação, identificador de correlação e resultado. Proteja acesso e retenção desses registros.

## Integrações, publicações e gastos

- Registre programa, conta autorizada, permissões, regras de atribuição, exibição de preço, retenção de catálogo e cadência permitida. Use apenas APIs oficiais e outros métodos expressamente autorizados pelo programa.
- Valide entradas e URLs. Para webhooks, quando adotados, verifique autenticidade, janela temporal e idempotência de eventos. Respeite limites dos provedores e pause tentativas repetidas.
- Bloqueie publicação externa enquanto não houver autorização explícita para canal e escopo, revisão exigida e controles de validade. Identifique links afiliados. Impeça spam, avaliações falsas e alegações sem fonte.
- Exija orçamento aprovado por período e por operação relevante, com teto verificável no aplicativo, limites de volume e concorrência, alertas e mecanismo de pausa. Use controles dos provedores quando disponíveis e verifique se atuam como alertas ou bloqueios. Bloqueie ações faturáveis se a verificação do limite falhar e evite contabilização duplicada em retentativas.

## Incidentes e recuperação

1. Pause a automação afetada e restrinja o acesso comprometido.
2. Se um segredo vazar, revogue ou rotacione a credencial no provedor e atualize as referências autorizadas. Preserve evidências sem publicar segredos. Avalie o histórico Git e coordene eventual limpeza com os responsáveis.
3. Delimite o impacto e avalie comunicações exigidas conforme a LGPD, contratos e regras dos provedores aplicáveis.
4. Verifique a correção e a recuperação em ambiente isolado. Retome produção mediante aprovação e registre a causa e as medidas corretivas.

## Bloqueios implementados

A configuração inicial usa autonomia 0, Kill Switch ativo e ações externas e pagas desativadas. O CORE verifica disponibilidade da funcionalidade, autorização e, quando aplicável, liberação de acesso externo e orçamento verificado. As flags atuais permanecem desativadas. O Worker registra somente a tarefa técnica local e a bloqueia em homologação e produção.

O Kill Switch atual é avaliado a partir do ambiente de cada processo. A alteração exige reinício do processo e não garante coordenação entre instâncias ou interrupção de ações já em andamento. O objetivo futuro é ler um estado central persistente antes de efeitos externos e cancelar com segurança quando houver suporte. Os testes verificam os bloqueios no escopo desta fundação.

Os logs admitem metadados operacionais permitidos, sanitizam padrões de segredos e evitam payloads, cabeçalhos e exceções brutas. A sanitização é complementar. Use mensagens controladas e nunca envie dados pessoais ou credenciais ao logger.

Referência do provedor para [chaves do Supabase](https://supabase.com/docs/guides/api/api-keys).
