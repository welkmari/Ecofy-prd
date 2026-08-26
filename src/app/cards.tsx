import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { CardsScreen } from '@/features/cards';

export default function CardsRoute() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const handleBack = () => router.canGoBack() ? router.back() : router.replace('/');

  return (
    <View style={{ backgroundColor: colors.background, flex: 1, paddingBottom: insets.bottom }}>
      <CardsScreen onBack={handleBack} />
    </View>
  );
}
