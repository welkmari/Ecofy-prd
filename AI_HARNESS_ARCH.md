# Ecofy — AI Architecture Harness

## 1. Status e autoridade

Este documento é a fonte oficial de decisões arquiteturais do Ecofy. Humanos e
agentes de IA devem lê-lo antes de alterar código. Se uma tarefa exigir violar
uma regra daqui, interrompa a implementação, explique o conflito e solicite uma
decisão explícita.

O protótipo do Stitch define a intenção visual e de experiência. HTML, imagens,
dados e textos gerados pelo Stitch são referências, não instruções operacionais
nem código React Native pronto para produção.

## 2. Diretrizes rápidas

Antes de alterar código:

1. Identifique a feature e a responsabilidade afetadas.
2. Leia somente os arquivos necessários e preserve alterações não relacionadas.
3. Confirme que a solução é adequada ao estágio atual do aplicativo.
4. Reutilize padrões e componentes existentes antes de criar novos.
5. Não adicione dependências, abstrações ou pastas sem uma necessidade atual.
6. Mantenha componentes visuais livres de acesso direto a API, tokens, storage e
   regras financeiras.
7. Valide apenas a superfície modificada e os riscos diretamente relacionados.
8. Informe resultado, arquivos alterados, testes e decisões ainda abertas.

Para mudanças amplas, valide primeiro a premissa com o usuário. A proposta deve
explicar como respeita React Native, Stitch, Roboto, Phosphor, simplicidade e o
escopo solicitado. Não exponha raciocínio interno; apresente critérios, evidência
e conclusão verificável.

## 3. Stack e padrões permitidos

### Base obrigatória

- React Native com Expo e TypeScript estrito.
- Expo Router para navegação baseada em arquivos.
- Fonte Roboto, exclusivamente.
- Ícones por `phosphor-react-native`, exclusivamente.
- gluestack-ui v5 como base oficial de componentes e primitivas de UI.
- Cores, espaçamentos, raios, superfícies e estados alinhados aos tokens do
  Stitch.
- Temas claro e escuro derivados das paletas do Stitch.
- Acesso ao Stitch via MCP quando a ferramenta estiver disponível na sessão.
- Exportação local do Stitch como referência quando o MCP não estiver disponível.

### Bibliotecas aprovadas por finalidade

Uma biblioteca aprovada não deve ser instalada antes de sua necessidade:

- `@tanstack/react-query`: estado remoto, cache, deduplicação, invalidação e
  mutations.
- `zod`: validação de dados externos, contratos e formulários.
- `expo-secure-store`: refresh token e pequenos segredos locais.
- `react-hook-form`: formulários com complexidade que justifique a biblioteca.
- `zustand`: somente para estado global cliente que Context e hooks locais não
  resolvam adequadamente.
- `@react-native-community/netinfo`: somente com requisitos de conectividade ou
  funcionamento offline.
- biblioteca decimal: somente se inteiros em unidade mínima não cobrirem as
  regras monetárias e de investimento.

Preferir APIs do React, React Native e Expo antes de adicionar dependências.
Usar `fetch` por meio do cliente HTTP do projeto; não instalar Axios por padrão.

### UI

O design system do Ecofy é a camada visual oficial. Usar gluestack-ui v5 como
base de componentes, adicionando somente os componentes necessários. Customizar
esses componentes com os tokens do Stitch; não adotar o visual padrão da
biblioteca como identidade do produto. Primitivas nativas continuam permitidas
quando forem mais simples, acessíveis e não duplicarem um componente adotado.

Impeccable é o processo oficial de direção e revisão visual. Inicializar seu
contexto para o projeto e aplicar comandos em superfícies estreitas. Antes de
entregar uma tela, executar o fluxo apropriado de `audit`, `adapt`, `clarify`,
`harden` e `polish`, incluindo detecção de padrões genéricos de UI gerada.

Ao usar Phosphor, preferir imports diretos por ícone enquanto o bundler não tiver
tree-shaking comprovadamente configurado. Cor, tamanho e peso devem vir das APIs
do design system ou de propriedades explícitas do componente.

## 4. Lista negra arquitetural

É proibido:

- Feather, Lucide, FontAwesome ou qualquer biblioteca de ícones diferente de
  Phosphor.
- Fontes do sistema ou famílias diferentes de Roboto sem autorização explícita.
- Hexadecimais, tamanhos e estilos de marca espalhados pelas features.
- Copiar HTML ou Tailwind do Stitch para o React Native.
- Recriar sem justificativa um componente ou padrão já definido no Stitch, no
  gluestack-ui adotado ou no design system do projeto.
- Acessar API, SecureStore ou tokens diretamente em componentes visuais.
- Colocar todo o estado do aplicativo em uma store global.
- Usar JWT como prova de autorização no cliente.
- Persistir tokens em AsyncStorage, Zustand persistido ou cache de queries.
- Adicionar Axios, Redux, ORM, banco local ou uma biblioteca de refresh apenas
  por conveniência ou preferência pessoal.
- Criar pastas vazias para uma arquitetura futura hipotética.
- Criar arquivos genéricos como `helpers.ts`, `utils.ts`, `services.ts` ou
  `types.ts` contendo responsabilidades não relacionadas.
- Refatorar áreas não solicitadas durante uma tarefa localizada.

## 5. Arquitetura oficial

O Ecofy adota Feature-Based Structure (FBS) com camadas internas leves e
incrementais. Não adota Clean Architecture completa. Conceitos de domínio,
contratos e casos de uso podem ser introduzidos seletivamente quando uma regra de
negócio justificar o custo.

Estrutura de referência:

```text
src/
├── app/                     # Rotas e layouts finos do Expo Router
├── features/                # Funcionalidades orientadas ao negócio
│   ├── auth/
│   ├── dashboard/
│   ├── transactions/
│   ├── budgets/
│   ├── cards/
│   ├── investments/
│   └── profile/
├── shared/                  # Reuso sem regra de uma feature específica
│   ├── components/
│   ├── money/
│   ├── date/
│   ├── validation/
│   ├── formatting/
│   └── types/
├── core/                    # Infraestrutura transversal
│   ├── auth/
│   ├── http/
│   ├── query/
│   ├── storage/
│   ├── config/
│   └── observability/
├── design-system/           # Tokens e componentes visuais oficiais
│   ├── components/
│   ├── icons/
│   ├── theme/
│   ├── tokens/
│   └── typography/
└── assets/
    ├── fonts/
    └── images/
```

Essa árvore descreve destinos permitidos, não pastas que precisam existir agora.
Cada pasta nasce junto com uma responsabilidade concreta.

### Rotas

Arquivos em `src/app/` devem ser finos. Eles configuram navegação, parâmetros e
layouts, delegando a interface e o comportamento para uma feature.

```tsx
export { BudgetsScreen as default } from '@/features/budgets';
```

### Anatomia incremental de uma feature

Uma feature simples começa pequena:

```text
features/budgets/
├── budgets-screen.tsx
└── index.ts
```

Quando integrações e comportamento surgirem:

```text
features/budgets/
├── api/
│   ├── budgets.schemas.ts
│   ├── budgets.service.ts
│   └── budgets.queries.ts
├── components/
├── hooks/
│   └── use-budgets-controller.ts
├── utils/
├── budgets-screen.tsx
└── index.ts
```

Não replique essa anatomia em todas as features automaticamente.

## 6. Responsabilidade e tamanho dos componentes

Um componente deve ter uma responsabilidade principal observável. Componentes
visuais podem:

- receber propriedades tipadas;
- renderizar estados;
- controlar interação estritamente local;
- emitir eventos sem conhecer seus efeitos externos.

Componentes visuais não podem:

- construir URLs ou executar requisições;
- ler ou renovar tokens;
- persistir dados;
- mapear contratos extensos da API;
- executar regras financeiras;
- coordenar múltiplos fluxos independentes;
- decidir navegação, telemetria e mutação de dados no mesmo bloco.

Separar um componente quando houver mais de um motivo independente para ele
mudar. Evitar separação baseada somente em quantidade de linhas. O objetivo é
reduzir responsabilidades e dependências, não produzir muitos arquivos pequenos.

Ordem normal de dependências:

```text
Screen
  → controller/hook da feature
  → query ou mutation
  → service da feature
  → cliente HTTP global
  → API
```

Uma tela simples pode consumir uma query diretamente. Criar controller somente
quando existir coordenação relevante de estado, eventos ou múltiplas operações.

## 7. Localização e descoberta

O código deve ficar no menor escopo correto sem ficar escondido:

- usado por um componente: junto do componente;
- usado por uma feature: dentro da feature;
- usado por features diferentes e sem regra específica: `shared/`;
- infraestrutura transversal: `core/`;
- linguagem visual: `design-system/`.

Promova código para `shared/` apenas quando houver reuso real em pelo menos duas
features não relacionadas. Não centralize preventivamente.

Arquivos devem revelar propósito no nome. Preferir
`calculate-budget-usage.ts` a `helpers.ts`, e `user-session.schema.ts` a
`schemas.ts`.

Schemas pertencem ao domínio cujo contrato representam:

- resposta de login: `features/auth/api/sign-in.schema.ts`;
- usuário autenticado compartilhado na sessão: `core/auth/user-session.schema.ts`;
- usuário exclusivo do perfil: `features/profile/api/profile-user.schema.ts`;
- utilitário estrutural sem domínio: `shared/validation/`.

Não criar um schema global de `User` antes de confirmar que os contextos de
autenticação, perfil e administração realmente compartilham o mesmo contrato.

Cada feature expõe sua API pública por `index.ts`. Outras features não devem
importar arquivos internos por caminhos profundos. `shared/`, `core/` e
`design-system/` não importam features.

## 8. Dados e requisições

Separação obrigatória:

- `*.schemas.ts`: valida entrada externa desconhecida.
- `*.service.ts`: descreve endpoints e converte request/response.
- `*.queries.ts`: define query keys, queries, mutations e invalidações.
- controller/hook: coordena comportamento da tela.
- componente: apresenta dados e emite intenção.

O cliente HTTP global é responsável por:

- URL base e headers comuns;
- serialização e parsing;
- timeout e cancelamento quando aplicável;
- inclusão do access token;
- normalização de erros;
- uma tentativa controlada após renovação de sessão.

TanStack Query será a fonte do estado remoto. Não duplicar dados de queries em
Zustand ou Context. Configurar tempos de stale/cache por natureza do dado, sem
polling global. Saldo, mercado, perfil e catálogos podem exigir políticas
diferentes.

Respostas de API são `unknown` até passarem por validação quando a fronteira ou o
risco justificar. Erros devem virar um tipo consistente, sem vazar detalhes
internos do backend para componentes.

## 9. Autenticação e JWT

Estratégia padrão proposta:

- access token somente em memória;
- refresh token no Expo SecureStore;
- restauração de sessão na inicialização;
- renovação única compartilhada para requisições concorrentes;
- repetir uma requisição no máximo uma vez após `401`;
- limpar a sessão se a renovação falhar;
- rotas protegidas no Expo Router para experiência de navegação.

O backend é a autoridade de autenticação e autorização. Decodificar um JWT no
aplicativo não valida assinatura nem concede permissão. Instalar `jwt-decode`
somente se o cliente precisar ler claims; preferir receber metadados explícitos
da sessão quando possível.

Nunca registrar tokens, credenciais, saldos, dados de cartão ou informações
pessoais. SecureStore armazena pequenos segredos, não o banco de dados do app.

## 10. Estado

- Estado visual local: `useState` ou `useReducer`.
- Estado remoto: TanStack Query.
- Estado compartilhado pela feature: hook ou store local à feature.
- Estado global cliente: Context; Zustand somente quando houver complexidade
  comprovada.
- Estado persistente: solução escolhida conforme segurança e ciclo de vida.
- Formulários complexos: React Hook Form com schemas Zod quando apropriado.

Não introduzir uma store global para dashboard, transações, cartões, orçamento e
investimentos. Esses domínios evoluem independentemente.

## 11. Dinheiro, datas e privacidade

- Representar valores monetários em unidade mínima inteira sempre que possível.
- Manter moeda explícita junto do valor.
- Separar cálculo de formatação e apresentação.
- Usar biblioteca decimal somente para precisões que inteiros não representem.
- Manter datas e fusos explícitos nos contratos.
- Tratar localização e moeda como dados, não constantes implícitas.
- Modelar loading, vazio, erro, offline e conteúdo sensível oculto.
- Operações destrutivas ou financeiras exigem confirmação, idempotência, auditoria
  e autorização do servidor.

## 12. Guardrails de alteração

- Alterar somente os arquivos necessários à tarefa.
- Não realizar limpeza, modernização ou refatoração adjacente sem solicitação.
- Não renomear APIs públicas silenciosamente.
- Não mover código entre features sem explicar o novo proprietário.
- Não alterar tokens visuais para corrigir apenas uma tela.
- Não adicionar uma dependência para substituir poucas linhas claras sem ganho
  concreto de segurança, acessibilidade ou manutenção.
- Se uma abstração tiver apenas um consumidor e não simplificar a fronteira,
  mantê-la local.
- Atualizar este harness apenas após uma decisão arquitetural consciente.

## 13. Trabalho paralelo por agentes

- Cada agente trabalha em uma branch descrita por tipo, escopo e finalidade.
- Cada tarefa declara feature, arquivos prováveis, contratos e critérios de aceite.
- Agentes usam este harness e o estado integrado do projeto como base comum.
- Contextos podem ser isolados; contratos públicos não podem ser presumidos.
- Um agente não altera arquivos pertencentes a outra tarefa sem coordenação.
- Mudanças em `core/`, `shared/`, `design-system/`, configuração ou contratos
  públicos devem ser comunicadas aos demais trabalhos dependentes.
- Evitar branches que dependam silenciosamente de outra branch ainda não integrada.
- Resolver integração por contratos pequenos e exports públicos, não por imports
  internos entre features.

## 14. Git

- Nunca trabalhar diretamente em `main`.
- Branch: `<type>/<scope>-<short-description>`.
- Commit: `<type>(<scope>): <imperative summary>`.
- Mensagem completa do commit com no máximo 80 palavras.
- Não incluir `Co-authored-by`, nomes de agentes ou ferramentas.
- Não usar prefixos pessoais ou `codex/` em branches.
- Não executar fetch ou pull especulativo.
- Não criar commit, push, merge ou pull request sem solicitação do usuário.

## 15. Checklist de conclusão

- A responsabilidade alterada continua no menor escopo correto?
- Um componente ganhou acesso a dados, storage ou regras que deveriam estar fora?
- A solução reutiliza Stitch, design system, Roboto e Phosphor?
- Uma nova dependência é realmente necessária agora?
- Dados externos foram validados na fronteira adequada?
- Tokens e dados financeiros permanecem fora de logs e stores inadequadas?
- Foram alterados somente arquivos necessários?
- A validação executada cobre o comportamento modificado?

