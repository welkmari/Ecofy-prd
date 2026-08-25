import { TrendUpIcon } from 'phosphor-react-native/src/icons/TrendUp';
import { StyleSheet, View } from 'react-native';

import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function BudgetInsightCard() {
  const { colors, isDark } = useAppTheme();

  return (
    <VStack style={[styles.card, { backgroundColor: isDark ? colors.surfaceSubtle : colors.surface, borderColor: colors.border }]}>
      <View style={[styles.iconWell, { backgroundColor: isDark ? '#0D2B22' : '#D9F8E7' }]}>
        <TrendUpIcon color={colors.success} size={28} weight="bold" />
      </View>
      <VStack style={styles.copy}>
        <Text style={[styles.title, { color: colors.text }]}>You are on track to save $200 this month</Text>
        <Text style={[styles.body, { color: colors.textSecondary }]}>Based on your current spending velocity, you&apos;ll end the month 15% under your total budget limit. Great job managing discretionary expenses.</Text>
      </VStack>
    </VStack>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, gap: 24, padding: 24 },
  iconWell: { alignItems: 'center', borderRadius: 28, height: 56, justifyContent: 'center', width: 56 },
  copy: { gap: 10 },
  title: { fontFamily: fontFamilies.bold, fontSize: 20, lineHeight: 28 },
  body: { fontFamily: fontFamilies.regular, fontSize: 16, lineHeight: 24 },
});
