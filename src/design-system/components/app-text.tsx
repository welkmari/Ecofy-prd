import { StyleSheet, Text, type TextProps } from 'react-native';

import { useAppTheme } from '../hooks/use-app-theme';
import { typography, type TypographyVariant } from '../tokens/typography';

type AppTextProps = TextProps & {
  color?: 'default' | 'secondary' | 'success' | 'danger' | 'link';
  variant?: TypographyVariant;
};

export function AppText({
  color = 'default',
  style,
  variant = 'body',
  ...props
}: AppTextProps) {
  const { colors } = useAppTheme();
  const textColor = {
    danger: colors.danger,
    default: colors.text,
    link: colors.linkText,
    secondary: colors.textSecondary,
    success: colors.successText,
  }[color];

  return <Text {...props} style={[styles.base, typography[variant], { color: textColor }, style]} />;
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});
