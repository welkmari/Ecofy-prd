# Ecofy

Aplicativo mobile de finanças pessoais criado com React Native, Expo e
TypeScript. O Ecofy ajuda uma pessoa a acompanhar saldo, transações, orçamentos,
cartões e investimentos com uma experiência direta e acessível.

## Requisitos

- Node.js LTS
- npm
- Expo Go compatível com o SDK 57 ou ambiente nativo configurado

## Executar a versão integrada no Android

```powershell
git branch --show-current
npm ci
npm run android:clean
```

O primeiro comando deve retornar `main`. Abra antes um emulador no Device
Manager do Android Studio; o Expo abrirá o projeto atual nele. Para um celular
físico, use `npx expo start --clear`, conecte os aparelhos à mesma rede e leia o
QR Code com o Expo Go.

Uma worktree executa apenas sua própria branch, não necessariamente a versão
integrada. Mantenha somente um Metro ativo para não abrir código antigo.
Consulte o [guia do Expo](docs/development/expo.md) para alternativas e solução
de problemas.

## Comandos

```powershell
npm start
npm run android
npm run android:clean
npm run ios
npm run lint
npx tsc --noEmit
```

## Documentação

- [Índice de documentação](docs/README.md)
- [Harness arquitetural](AI_HARNESS_ARCH.md)
- [Instruções para agentes](AGENTS.md)
- [Contexto do produto](PRODUCT.md)

O protótipo Stitch é referência visual, não código de produção. Credenciais,
dados financeiros reais, APKs e demais artefatos de build não pertencem ao
repositório.
