# Expo e execução mobile

O Ecofy usa Expo SDK 57, TypeScript e Expo Router. O alvo do produto é Android e
iOS; a versão web serve apenas para verificações rápidas quando aplicável.

## Primeira execução

```powershell
npm install
npx expo start --clear
```

Com computador e celular na mesma rede, abra a versão compatível do Expo Go e
leia o QR Code. O terminal oferece também atalhos para emulador Android,
simulador iOS e desenvolvimento web.

## Comandos usuais

```powershell
npm start
npm run android
npm run ios
npm run web
npm run lint
npx tsc --noEmit
```

O simulador iOS requer macOS e Xcode. O emulador Android requer Android Studio.
Um development build deve ser usado quando um módulo nativo não for suportado
pelo Expo Go.

## Problemas comuns

- Confirme que a versão do Expo Go suporta o SDK declarado em `package.json`.
- Encerre o Metro e o Expo Go antes de reiniciar com `--clear` após mudanças de
  dependências nativas.
- Se a rede local bloquear a conexão, investigue firewall e isolamento da rede
  antes de recorrer a túnel.
- Use `npx expo install --check` para verificar compatibilidade de pacotes Expo.

## Artefatos e dados locais

Não versione `.expo/`, `dist/`, pastas nativas geradas, APK, AAB, IPA, arquivos
de assinatura ou credenciais. Esses itens são locais ou produzidos pelo pipeline
de build e estão cobertos pelo `.gitignore`.

O comando `npm run reset-project` pertence ao template original e não deve ser
executado no projeto existente: ele substitui a estrutura atual por uma base
vazia.

Referências: [documentação do Expo](https://docs.expo.dev/) e
[Expo Router](https://docs.expo.dev/router/introduction/).
