import { View, type ViewProps } from 'react-native';

import { useAppTheme } from '../hooks/use-app-theme';

type AppSurfaceProps = ViewProps & {
  level?: 'background' | 'surface' | 'subtle' | 'elevated';
};

export function AppSurface({ level = 'surface', style, ...props }: AppSurfaceProps) {
  const { colors } = useAppTheme();
  const backgroundColor = {
    background: colors.background,
    elevated: colors.surfaceElevated,
    subtle: colors.surfaceSubtle,
    surface: colors.surface,
  }[level];

  return <View {...props} style={[{ backgroundColor }, style]} />;
}
