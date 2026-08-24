/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

import { colorTokens } from '@/design-system/tokens/colors';
import { fontFamilies } from '@/design-system/tokens/typography';

export const Colors = {
  dark: {
    ...colorTokens.dark,
    backgroundElement: colorTokens.dark.surfaceSubtle,
    backgroundSelected: colorTokens.dark.surfaceElevated,
  },
  light: {
    ...colorTokens.light,
    backgroundElement: colorTokens.light.surfaceSubtle,
    backgroundSelected: colorTokens.light.surfaceElevated,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  bold: fontFamilies.bold,
  medium: fontFamilies.medium,
  mono: fontFamilies.regular,
  regular: fontFamilies.regular,
  rounded: fontFamilies.regular,
  sans: fontFamilies.regular,
  semibold: fontFamilies.semibold,
  serif: fontFamilies.regular,
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
