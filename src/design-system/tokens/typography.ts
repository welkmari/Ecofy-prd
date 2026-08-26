import type { TextStyle } from 'react-native';

export const fontFamilies = {
  regular: 'Roboto_400Regular',
  medium: 'Roboto_500Medium',
  semibold: 'Roboto_600SemiBold',
  bold: 'Roboto_700Bold',
} as const;

export const typography = {
  display: { fontFamily: fontFamilies.bold, fontSize: 48, lineHeight: 56 },
  headline: { fontFamily: fontFamilies.semibold, fontSize: 24, lineHeight: 32 },
  title: { fontFamily: fontFamilies.semibold, fontSize: 20, lineHeight: 28 },
  body: { fontFamily: fontFamilies.regular, fontSize: 16, lineHeight: 24 },
  bodySmall: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: fontFamilies.semibold, fontSize: 12, lineHeight: 16 },
  numeric: {
    fontFamily: fontFamilies.medium,
    fontSize: 16,
    fontVariant: ['tabular-nums'],
    lineHeight: 24,
  },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
