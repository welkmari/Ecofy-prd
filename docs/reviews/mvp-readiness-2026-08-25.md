# Ecofy — revisão de prontidão do MVP

Data: 25 de agosto de 2026  
Branch analisada: `integration/mvp-hardening`  
Commit analisado: `f23cca3`

## Objetivo

Consolidar a revisão independente de produto, experiência mobile e arquitetura após o hardening visual e estrutural. Este relatório contém apenas decisões e ações que alteram materialmente a qualidade, segurança ou capacidade de entrega do MVP.

## O que foi concluído antes desta revisão

- Header Ecofy e títulos contextuais consistentes nas seis telas.
- Navegação inferior com cinco destinos, temas claro/escuro e safe areas.
- Predictive Back e retorno seguro da tela Cartões.
- Roboto limitado aos quatro pesos realmente utilizados.
- Phosphor como única biblioteca de ícones da aplicação.
- Tokens de contraste, elevação e alvos mínimos de toque.
- Activity baseada em `SectionList`, busca e filtros funcionais.
- `Money` em unidades mínimas com moeda explícita.
- Datas e fusos explícitos.
- Investimentos com fonte, horário e defasagem declarados.
- Estados loading, vazio, erro, offline, stale e privacidade modelados.
- Dashboard desacoplado de mocks em seus componentes visuais.
- Lint global, typecheck e export Android funcionando.

Validação integrada executada em Android: tema claro, tema escuro, fonte 1.3, cinco tabs, Cartões e Back. A validação iOS permanece pendente por exigir macOS, Xcode, VoiceOver e Dynamic Type.

## Veredito

O Ecofy é um protótipo mobile consistente e uma boa fundação React Native, mas ainda não é um MVP funcional. O bloqueio é a ausência do ciclo:

```text
registrar → persistir → derivar → refletir em todas as telas
```

Atualmente as telas usam fixtures independentes. Elas mostram pessoas, valores, datas, moeda e períodos incompatíveis entre si. Um aplicativo financeiro de uma pessoa precisa ter uma única identidade e um único ledger.

## Consenso dos três revisores

### P0 — entrada manual e ledger único

Implementar CRUD manual de receita e despesa, persistência aprovada e selectors de domínio. Home, Atividade e Orçamento devem ser projeções dessa mesma fonte.

Critério mínimo de aceite:

1. cadastrar salário e despesa;
2. visualizar os lançamentos em Atividade;
3. confirmar saldo atualizado na Home;
4. confirmar gasto atualizado no Orçamento;
5. editar e excluir;
6. reiniciar o aplicativo e confirmar persistência.

### P1 — coerência e confiança

- Produção começa vazia; fixtures ficam em desenvolvimento e testes.
- Uma sessão/perfil fornece pessoa, locale, moeda, fuso e privacidade.
- Remover ações que simulam depósito, transferência, trading, bloqueio de cartão ou criação de cartão virtual.
- Corrigir a área clicável real da tab bar, medida em 40 dp; o mínimo é 48 dp.
- Corrigir truncamentos com fonte 1.3 em Atividade e Cartões.
- Tornar “ocultar valores” uma preferência global.
- Guardar apenas a menor fonte de verdade e derivar saldo, percentual, limite disponível, projeções e direção de variação.
- Criar testes junto do primeiro comportamento real.

### P2 — código e produtividade

- O domínio interno deve ser `transactions`; “Atividade” pode continuar como nome de rota e interface.
- Componentes recebem view models; não importam fixtures nem calculam regras financeiras relevantes.
- Registrar o sistema visual atual em `DESIGN.md`.
- Atualizar `AGENTS.md`, que ainda descreve uma fase inicial já superada.
- Remover `reset-project` e assets/dependências de scaffold comprovadamente sem uso em uma limpeza separada.
- Não criar Clean Architecture, store global ou pastas de infraestrutura vazias.

## Decisões recomendadas

### Piloto local-first

Para validar o núcleo com uma pessoa e um aparelho, o primeiro CRUD pode usar uma porta `TransactionRepository` com implementação local substituível. Isso evita criar autenticação e operação de backend antes de validar o fluxo.

Essa decisão exige threat model, armazenamento aprovado, migrations versionadas, comunicação clara de ausência de sincronização/backup e nenhum uso de AsyncStorage para dados financeiros por conveniência.

Um BFF torna-se obrigatório antes de login remoto, múltiplos aparelhos, Open Finance ou qualquer API cujo segredo não possa existir no aplicativo.

### Brasil como mercado inicial

Os sinais atuais favorecem `pt-BR`, `BRL` e `America/Sao_Paulo`. Esses valores devem ser defaults do perfil, não constantes dentro do domínio. Investimentos podem manter outras moedas; conversão exige taxa, fonte e data explícitas.

### Escopo das features

- **Transactions:** NOW; núcleo do MVP.
- **Dashboard:** NOW; projeção do ledger.
- **Orçamento:** NOW; limites manuais e gastos derivados.
- **Perfil:** NOW como configuração mínima; avaliar saída da tab principal.
- **Investimentos:** NEXT; posições manuais primeiro, cotações depois.
- **Cartões:** NEXT como conta/limite manual vinculado ao ledger.
- **Bloqueio, cartão virtual, movimentação e trading:** DEFER.

## APIs e integrações

### Open Finance

Não existe uma API universal, gratuita em produção e disponível diretamente a um aplicativo independente. Open Finance direto exige instituição participante autorizada. O Sandbox BB é útil para testes, mas a API de extratos identificada é voltada a conta corrente PJ, não ao usuário pessoa física deste MVP.

- [Banco Central — participantes do Open Finance](https://www.bcb.gov.br/meubc/faqs/p/os-bancos-e-instituicoes-que-participam-do-open-finance)
- [Banco do Brasil — API Extratos](https://www.bb.com.br/site/developers/api-extratos/)
- [Banco do Brasil — testes em sandbox](https://apoio.developers.bb.com.br/guias-e-tutoriais/primeiros-passos/testes-sandbox)

Direção recomendada: entrada manual NOW; spike Pluggy sandbox NEXT; produção somente após preço, contrato, LGPD e threat model. A chave do provedor fica no BFF; o mobile recebe apenas token de conexão curto.

- [Pluggy — autenticação](https://docs.pluggy.ai/reference/auth)
- [Pluggy — rate limits](https://docs.pluggy.ai/docs/rate-limits)

### Mercado

Brapi é candidata para spike, não para prometer tempo real. O plano gratuito publicado possui limite mensal, um ticker por requisição e atraso aproximado de 30 minutos. A interface deve mostrar fonte, moeda, `asOf` e atraso.

- [Brapi — limitações](https://brapi.dev/faq/quais-as-limitacoes)
- [Brapi — uso comercial](https://brapi.dev/faq/api-para-fins-comerciais)

Dados Abertos do BCB podem fornecer PTAX, Selic e indicadores oficiais, mas não substituem cotações de ações.

- [Dados Abertos do Banco Central](https://dadosabertos.bcb.gov.br/)

### Rate limiting e resiliência

Implementar no BFF, nunca como única defesa no mobile:

- token bucket por usuário e IP;
- orçamento global por fornecedor;
- `429` com `Retry-After`;
- cache por ticker e single-flight;
- stale-if-error identificado por horário;
- idempotência em writes;
- no máximo dois retries para leitura idempotente em timeout, 408, 429 e 5xx;
- backoff exponencial com jitter;
- circuit breaker por fornecedor.

Testes de carga devem atingir backend/mock local ou sandbox autorizado. Não disparar volume contra APIs bancárias ou de mercado públicas.

## Roadmap aprovado

### Lote 1 — espinha dorsal funcional

- confirmar piloto local-first e defaults Brasil;
- criar perfil único e configuração de privacidade;
- criar `features/transactions` e `TransactionRepository`;
- implementar CRUD e persistência com migrations;
- criar selectors de saldo, atividade recente e gasto por categoria;
- conectar Home, Atividade e Orçamento;
- remover ações falsas;
- corrigir tab 48 dp e fonte 1.3;
- adicionar testes unitários e de integração do fluxo vertical.

### Lote 2 — equivalência das features

- CRUD de orçamento com valores derivados do ledger;
- cartão manual vinculado a transações, se confirmado no escopo;
- holdings manuais;
- preferência global de ocultação;
- onboarding/empty state do primeiro lançamento;
- decidir Profile versus Cards na tab bar;
- documentar `DESIGN.md` e ADRs.

### Lote 3 — integrações e release

- BFF, autenticação e sincronização quando o produto exigir conta remota;
- spike Pluggy sandbox;
- adapter Brapi com cache e disclosure de atraso;
- testes de contrato e carga somente em ambiente autorizado;
- identidade final de ícone e splash;
- validação iOS e Android de release.

## Não fazer agora

- Open Finance em produção.
- Cotações chamadas de tempo real.
- Carga indiscriminada contra terceiros.
- Axios, Redux, Zustand global, ORM mobile ou `jwt-decode` por preparação.
- Clean Architecture completa.
- Avatar decorativo ou controles sem comportamento.
- Remoção indiscriminada dos cards do Stitch; preservar superfícies com função.
- Tablet/rail/foldables enquanto o MVP for oficialmente phone-first.

## Decisões que exigem confirmação do produto

1. O piloto inicial será local-first, uma pessoa e um aparelho?
2. Brasil será o mercado inicial com defaults `pt-BR`, `BRL` e São Paulo?
3. Cartões permanece no segundo lote ou sai do MVP?
4. Perfil continua como tab ou passa a ser aberto pelo header/More?
