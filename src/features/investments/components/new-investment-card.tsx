import { PlusCircleIcon } from 'phosphor-react-native/src/icons/PlusCircle';
import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function NewInvestmentCard({ onExplore }: { onExplore?: () => void }) {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.card, { backgroundColor: isDark ? colors.surface : '#172B3D' }]}>
      <VStack style={styles.flow}>
        <PlusCircleIcon color="#D5E8FA" size={34} weight="bold" />
        <Text style={styles.title}>New Investment</Text>
        <Text style={styles.description}>Explore stocks, ETFs and Crypto.</Text>
        <Pressable
          accessibilityLabel={onExplore ? 'Explore investments' : 'Explore investments unavailable in this demonstration'}
          accessibilityRole="button"
          accessibilityState={{ disabled: !onExplore }}
          disabled={!onExplore}
          onPress={onExplore}
          style={[styles.button, !onExplore && styles.disabled]}
        >
          <Text style={styles.buttonText}>{onExplore ? 'Explore' : 'Unavailable in demo'}</Text>
        </Pressable>
      </VStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, minHeight: 216, padding: 24 },
  flow: { alignItems: 'flex-start', gap: 10 },
  title: { color: '#F4F7FA', fontFamily: fontFamilies.bold, fontSize: 21, marginTop: 12 },
  description: { color: '#B7C8DA', fontFamily: fontFamilies.regular, fontSize: 14 },
  button: { alignItems: 'center', backgroundColor: '#E6F1FC', borderRadius: 999, justifyContent: 'center', marginTop: 14, minHeight: 48, paddingHorizontal: 24 },
  buttonText: { color: '#172B3D', fontFamily: fontFamilies.semibold, fontSize: 13, letterSpacing: 0.4 },
  disabled: { opacity: 0.6 },
});
