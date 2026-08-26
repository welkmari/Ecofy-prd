# Expo e execução mobile

O Ecofy usa Expo SDK 57, TypeScript e Expo Router. O alvo do produto é Android e
iOS; a versão web serve apenas para verificações rápidas quando aplicável.

## Main e worktrees

A branch é a fonte da verdade; o nome da pasta não comprova qual versão está
aberta. Antes de iniciar o Metro, confirme:

```powershell
git rev-parse --show-toplevel
git branch --show-current
```

Use a checkout da `main` para validar a versão integrada e uma worktree somente
para testar a tarefa isolada. Encerre qualquer Metro anterior com `Ctrl+C`.

## Primeira execução

```powershell
npm ci
npm run android:clean
```

Esse é o caminho mais rápido no Windows: abra antes um dispositivo virtual no
Android Studio (`Device Manager`) e execute o comando na checkout cuja branch é
`main`. O Metro limpa o cache, força o Expo Go em vez de um development build
antigo e abre o projeto atual no emulador.

Para usar um celular físico em vez do emulador:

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
npm run android:clean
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
- Se o emulador abrir uma versão antiga, confirme no terminal que o caminho
  exibido é `Ecofy-prd`, pare qualquer outro Metro e rode `npm run
  android:clean`. Não inicie o app a partir de uma worktree já integrada.
- Se a rede local bloquear a conexão, investigue firewall e isolamento da rede
  antes de recorrer a túnel.
- Use `npx expo install --check` para verificar compatibilidade de pacotes Expo.

## Artefatos e dados locais

Não versione `.expo/`, `dist/`, pastas nativas geradas, APK, AAB, IPA, arquivos
de assinatura ou credenciais. Esses itens são locais ou produzidos pelo pipeline
de build e estão cobertos pelo `.gitignore`.

O script de reset e os assets demonstrativos do template Expo foram removidos;
eles não pertencem ao produto Ecofy.

Referências: [documentação do Expo](https://docs.expo.dev/) e
[Expo Router](https://docs.expo.dev/router/introduction/).
