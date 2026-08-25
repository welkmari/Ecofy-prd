import { TrendUpIcon } from 'phosphor-react-native/src/icons/TrendUp';
import { StyleSheet, View } from 'react-native';

import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { elevation } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatMoney } from '@/shared/money';
import type { BudgetSnapshot } from '../model/budget.types';

export function BudgetInsightCard({ snapshot }: { snapshot: BudgetSnapshot }) {
  const { colors, isDark } = useAppTheme();
  const savings = formatMoney(snapshot.projectedSavings, 'en-US', { maximumFractionDigits: 0 });

  return (
    <VStack style={[styles.card, { backgroundColor: isDark ? colors.surfaceSubtle : colors.surface, borderColor: colors.border, shadowColor: colors.shadow }, !isDark && styles.cardLight]}>
      <View style={[styles.iconWell, { backgroundColor: isDark ? '#0D2B22' : '#D9F8E7' }]}>
        <TrendUpIcon color={colors.success} size={28} weight="bold" />
      </View>
      <VStack style={styles.copy}>
        <Text style={[styles.title, { color: colors.text }]}>You are on track to save {savings} this month</Text>
        <Text style={[styles.body, { color: colors.textSecondary }]}>Based on this demonstration&apos;s current spending, the month is projected to end {snapshot.projectedUnderBudgetPercentage}% under the total budget limit.</Text>
      </VStack>
    </VStack>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, gap: 24, padding: 24 },
  cardLight: { ...elevation.card },
  iconWell: { alignItems: 'center', borderRadius: 28, height: 56, justifyContent: 'center', width: 56 },
  copy: { gap: 10 },
  title: { fontFamily: fontFamilies.bold, fontSize: 20, lineHeight: 28 },
  body: { fontFamily: fontFamilies.regular, fontSize: 16, lineHeight: 24 },
});
