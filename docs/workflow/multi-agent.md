# Workflow multiagente

O trabalho paralelo usa branches e worktrees isolados. Todos partem do estado
integrado do projeto e leem `AGENTS.md` e `AI_HARNESS_ARCH.md` antes de alterar
arquivos.

## Papéis

1. **Implementador:** recebe uma feature, ownership de arquivos e critérios de
   aceite; altera somente a área atribuída e cria um commit focado.
2. **Revisor:** inspeciona diff, arquitetura, comportamento e validações sem
   assumir autoria da mudança; registra bloqueios ou aprovação.
3. **Mergeador:** confirma aprovação, estado do PR e conflitos antes de integrar.
   Não corrige silenciosamente a feature durante o merge.

O revisor e o mergeador não devem ser o implementador do mesmo trabalho.

## Branches e worktrees

- Uma tarefa por branch: `<type>/<scope>-<short-description>`.
- Um worktree por branch, com diretório e ownership explícitos.
- Não compartilhar arquivos mutáveis entre tarefas simultâneas.
- Mudanças em `core/`, `shared/`, `design-system/`, configuração ou contratos
  públicos exigem coordenação prévia.
- Não criar dependência silenciosa de uma branch ainda não integrada.
- Uma validação feita em worktree representa somente sua branch. A validação
  Android integrada acontece na checkout da `main`, após os merges.
- O handoff informa caminho e branch testados. Não mantenha Metro ativo em mais
  de uma worktree ao mesmo tempo.

## Entrega

O implementador executa verificações proporcionais ao risco e faz um commit
Conventional Commit com escopo, sem coautoria ou identificação de ferramenta.
O handoff informa resultado, arquivos, validações, premissas e decisões abertas.

Quando autorizado pelo responsável do repositório, o implementador publica a
branch e abre um PR pequeno. O revisor analisa o PR. Somente após aprovação o
mergeador integra a mudança. Push, PR e merge não são presumidos: cada ação
depende de autorização explícita e permissões disponíveis.

## Conflitos e falhas

Pare e coordene quando o ownership se sobrepuser, um contrato compartilhado
mudar ou a branch base estiver inadequada. Não resolva conflitos descartando
alterações de outro trabalho e não use refatoração adjacente para facilitar a
integração.
