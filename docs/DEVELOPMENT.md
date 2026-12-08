# Desenvolvimento, testes e implantação

## Validar a etapa 01

Abra um terminal na pasta que contém `README.md` e execute os comandos abaixo. Eles rodam com Git e dispensam instalação de pacotes.

```bash
git status --short
git diff --check
git check-ignore -v .env.local .env.production node_modules/ .next/ supabase/.temp/
```

O primeiro comando lista as mudanças locais. O segundo deve terminar sem avisos. O terceiro deve mostrar a regra de exclusão para cada caminho simulado. Os caminhos simulados não precisam existir.

```bash
git check-ignore -q .env.example
echo $?
```

O resultado esperado é `1`, que indica que `.env.example` está disponível para versionamento. Abra o arquivo e confira que os campos estão vazios. Os documentos esperados estão no [README](../README.md).

## Versionamento e revisão

- Adote versionamento semântico `MAJOR.MINOR.PATCH` para releases. Use `MAJOR` para mudanças incompatíveis no contrato público, `MINOR` para funcionalidades compatíveis e `PATCH` para correções compatíveis. Registre mudanças em [histórico](CHANGELOG.md). A primeira versão de release será definida quando houver uma entrega versionável.
- Use branch isolada a partir da base verificada e commits descritivos. Abra um pull request quando aplicável com escopo, revisão, verificações, impactos e instruções de reversão. Confirme autorização ou revisão conforme o fluxo aplicável e respeite a proteção da branch principal quando disponível.
- Preserve o histórico compartilhado. Use um PR com `git revert` para reverter código já incorporado e execute as verificações pertinentes. Alterações destrutivas ficam fora do procedimento padrão.
- Versione migrações no código. Teste aplicação e plano de reversão ou correção progressiva em ambiente isolado. Se uma migração já aplicada mudar, crie outra migração. Antes de migrar produção, confirme backup, compatibilidade e plano aprovado de recuperação.

## Desenvolvimento após o scaffold

1. Use a versão de Node.js registrada no projeto. Confira com `node --version` e `npm --version`.
2. Após o manifesto e o lockfile existirem, rode `npm ci` na raiz para instalar a árvore registrada.
3. Quando um módulo exigir variáveis locais, copie `.env.example` para `.env.local` somente se esse arquivo ainda não existir. Preencha apenas as variáveis do módulo com dados de desenvolvimento.
4. Na branch de trabalho, inicie o servidor com `npm run dev` quando o script existir. Abra a URL local indicada pelo terminal.
5. Antes de enviar mudanças para revisão, registre as verificações executadas e atualize a documentação afetada.

## Testes após a implementação

O scaffold deverá registrar os scripts reais no manifesto. A convenção proposta é `npm run lint` para lint, `npm run typecheck` para tipos, `npm run build` para build e `npm test` quando houver suíte. Confira os comandos disponíveis com `npm run`.

- Execute checagens locais e reproduza-as em CI com a mesma versão de Node e o lockfile. Adicione testes para novas funcionalidades e regressões relevantes, seguindo a [estratégia de testes](TESTING.md).
- Cubra regras críticas e permissões. Para tarefas e integrações, teste reprocessamento, timeout, negação e limite de uso com dados sintéticos. Exercite integrações reais apenas em ambiente e escopo autorizados.
- Registre o comando, o resultado e as verificações pendentes. Scripts ausentes devem ser registrados como indisponíveis.

## Implantação futura no Railway

1. Com autorização para o ambiente e orçamento aprovados, configure um serviço de homologação no Railway e um projeto Supabase isolado. Restrinja acessos, configure as variáveis necessárias e confirme as versões em uso e a conectividade. Ao usar variáveis `NEXT_PUBLIC_`, forneça os valores permitidos durante o build.
2. Revise a mudança via pull request no GitHub e execute o pipeline de verificação. Use o build reproduzível e os comandos do manifesto. Para o servidor Next.js padrão, a proposta é `npm run build` seguido de `npm run start`, com escuta na porta `PORT` do Railway. Confirme o comportamento no scaffold.
3. Quando houver migração, valide-a em homologação. Antes de aplicá-la em produção, confirme backup e recuperação compatíveis com o plano e identifique mudanças incompatíveis com a versão anterior do aplicativo.
4. Valide a aplicação em homologação, incluindo saúde do serviço, permissões e operações críticas. Verifique logs, métricas e limites. Configure o caminho de health check após ele existir e ser testado.
5. Promova a revisão aprovada por uma ação humana explícita. Configure a conexão com o GitHub de modo que pushes e merges não implantem produção automaticamente sem essa aprovação.
6. Após implantar, confira versão, saúde, erros e custos. Se houver uma falha, pause os fluxos afetados. Reimplante uma versão conhecida quando compatível com o banco e aplique o plano de recuperação testado para alterações de dados. Registre efeito, causa e correção.

## Variáveis previstas

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL pública do projeto Supabase. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Chave publicável para clientes com políticas de acesso configuradas. |
| `SUPABASE_SECRET_KEY` | Chave de servidor para operações privilegiadas que justifiquem seu uso. |
| `DATABASE_URL` | Conexão PostgreSQL com TLS para os processos que precisarem de SQL. Defina a credencial conforme o papel e o ambiente. |
| `OPENAI_API_KEY` | Credencial de servidor para IA após aprovação de integração e custo. |
| `OPENAI_MODEL` | Modelo aprovado para o caso de uso de IA. |

Os nomes são uma referência inicial. Preencha cada variável somente quando houver um módulo que a utilize. O ambiente Railway fornece `PORT` ao serviço e os detalhes de migração e limites de gasto serão definidos junto aos módulos que os utilizarem.
