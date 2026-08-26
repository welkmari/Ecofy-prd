import { useColorScheme } from '@/hooks/use-color-scheme';

import { colorTokens } from '../tokens/colors';

export function useAppTheme() {
  const colorScheme = useColorScheme();
  const scheme = colorScheme === 'dark' ? 'dark' : 'light';

  return {
    colors: colorTokens[scheme],
    isDark: scheme === 'dark',
    scheme,
  } as const;
}
