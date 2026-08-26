export const lightColors = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceSubtle: '#F3F4F5',
  surfaceElevated: '#E7E8E9',
  text: '#191C1D',
  textSecondary: '#44474C',
  border: '#C4C6CD',
  borderSubtle: '#E4E6EA',
  primary: '#1A2B3C',
  onPrimary: '#FFFFFF',
  action: '#3498DB',
  actionPressed: '#006397',
  actionText: '#002C47',
  linkText: '#006397',
  success: '#2ECC71',
  successText: '#005228',
  danger: '#BA1A1A',
  dangerSurface: '#FFDAD6',
  disabled: '#72777F',
  shadow: '#1A2B3C',
} as const;

export const darkColors = {
  background: '#0D141B',
  surface: '#151C23',
  surfaceSubtle: '#192027',
  surfaceElevated: '#242B32',
  text: '#FFFFFF',
  textSecondary: '#94A3B8',
  border: '#1E293B',
  borderSubtle: '#25313D',
  primary: '#C2C7CE',
  onPrimary: '#2C3137',
  action: '#3498DB',
  actionPressed: '#92CCFF',
  actionText: '#002C47',
  linkText: '#92CCFF',
  success: '#2ECC71',
  successText: '#4AE183',
  danger: '#FF4D4D',
  dangerSurface: '#93000A',
  disabled: '#94A3B8',
  shadow: '#000000',
} as const;

export const colorTokens = {
  light: lightColors,
  dark: darkColors,
} as const;

export type AppColorScheme = keyof typeof colorTokens;
export type AppColors = (typeof colorTokens)[AppColorScheme];
export type AppColorName = keyof AppColors;
