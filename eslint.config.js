// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: [
      ".agents/**",
      ".expo/**",
      ".worktrees/**",
      "android/**",
      "coverage/**",
      "dist/**",
      "ios/**",
      "*.apk",
    ],
  }
]);
