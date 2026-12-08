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

## Comandos da fundação

Use o Node indicado em `.node-version` e a versão do pnpm indicada no `packageManager` na raiz. Execute os comandos na raiz do repositório.

| Comando | Finalidade |
| --- | --- |
| `pnpm install --frozen-lockfile` | Instalar exatamente o que está no lockfile após baixar o repositório. |
| `pnpm dev` | Iniciar a web e o Worker local em paralelo. |
| `pnpm dev:web` | Iniciar apenas a web na porta 3000. |
| `pnpm dev:worker` | Iniciar apenas o Worker com uma tarefa técnica e saúde na porta 3001. |
| `pnpm build` | Gerar a web standalone e compilar o Worker para Node.js. |
| `pnpm lint` | Executar ESLint, incluindo regras do Next.js na web. |
| `pnpm typecheck` | Verificar TypeScript strict nos pacotes, testes e aplicações. |
| `pnpm test` | Executar a suíte Vitest. |
| `pnpm test:smoke` | Após o build, iniciar processos compilados, testar rotas e encerramento e fechar os processos. |
| `pnpm format:check` | Verificar formatação do código, manifestos, scripts e workflows. |

Para rodar web e Worker sem interferência de outras variáveis, use os padrões ou configure a raiz conforme [configuração](CONFIGURATION.md). O comando de desenvolvimento injeta somente a fila local de teste.

## Como conferir o CI no GitHub

1. Abra o repositório no GitHub e selecione **Pull requests**. Abra o PR que contém a mudança.
2. Na aba **Checks**, selecione **CI da fundação** e abra **Lint, tipos, testes e build**. Leia a primeira etapa com falha, se houver.
3. Na aba **Actions**, selecione **CI da fundação** para conferir as execuções na `main` ou acioná-las manualmente com **Run workflow** se tiver permissão.

O workflow falha quando qualquer verificação falha. Marcar o check como obrigatório no GitHub depende das regras da branch e da disponibilidade no plano. O workflow faz verificações e não publica em produção. Siga [implantação futura](DEPLOYMENT.md) para o procedimento de entrega autorizado.
