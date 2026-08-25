import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { StyleSheet, View } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { elevation } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatMoney } from '@/shared/money';
import type { WeeklySpend } from '../model/dashboard.types';

type WeeklySpendingCardProps = {
  spending: readonly WeeklySpend[];
};

export function WeeklySpendingCard({ spending }: WeeklySpendingCardProps) {
  const { colors, isDark } = useAppTheme();
  const currencies = new Set(spending.map(({ amount }) => amount.currency));
  const hasMixedCurrencies = currencies.size > 1;
  const currency = spending[0]?.amount.currency;
  const maxByCurrency = spending.reduce<Map<string, number>>((maximums, { amount }) => {
    maximums.set(amount.currency, Math.max(maximums.get(amount.currency) ?? 0, amount.minorUnits));
    return maximums;
  }, new Map());
  const maxAmount = currency ? maxByCurrency.get(currency) ?? 0 : 0;
  const totalMinorUnits = hasMixedCurrencies
    ? null
    : spending.reduce((total, { amount }) => total + amount.minorUnits, 0);
  const formattedTotal = currency && totalMinorUnits !== null
    ? formatMoney({ currency, minorUnits: totalMinorUnits }, 'en-US')
    : null;
  const totalLabel = formattedTotal ? `${formattedTotal} total` : 'Multiple currencies';
  const highestDay = hasMixedCurrencies
    ? undefined
    : spending.find(({ amount }) => amount.minorUnits === maxAmount);
  const chartLabel = hasMixedCurrencies
    ? 'Spending is recorded in multiple currencies. A combined total and highest day are unavailable.'
    : highestDay
      ? `${formattedTotal} spent this week. Highest spending was ${highestDay.dayLabel} at ${formatMoney(highestDay.amount, 'en-US')}.`
      : 'No spending recorded this week.';
  return (
    <Box style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, shadowColor: colors.shadow }, !isDark && styles.cardLight]}>
      <HStack style={styles.heading}>
        <VStack style={styles.titleGroup}>
          <Text style={[styles.title, { color: colors.text }]}>Weekly Spending</Text>
          <Text style={[styles.total, { color: colors.textSecondary }]}>{totalLabel}</Text>
        </VStack>
        <Pressable accessibilityLabel="View report, unavailable in this preview" accessibilityRole="button" accessibilityState={{ disabled: true }} disabled style={styles.reportButton}>
          <Text style={[styles.reportLabel, { color: colors.linkText }]}>View Report</Text>
          <CaretRightIcon color={colors.linkText} size={16} weight="bold" />
        </Pressable>
      </HStack>
      {spending.length === 0 ? (
        <View accessibilityLiveRegion="polite" style={[styles.emptyChart, { backgroundColor: colors.surfaceSubtle }]}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No spending recorded this week.</Text>
        </View>
      ) : <HStack accessibilityLabel={chartLabel} accessibilityRole="image" style={styles.chart}>
        {spending.map(({ amount, day, dayLabel }) => {
          const currencyMaximum = maxByCurrency.get(amount.currency) ?? 0;
          const isHighest = !hasMixedCurrencies && amount.minorUnits === maxAmount;
          const height = `${Math.max(12, Math.round((amount.minorUnits / Math.max(1, currencyMaximum)) * 100))}%` as const;

          return (
            <VStack accessibilityElementsHidden importantForAccessibility="no-hide-descendants" key={dayLabel} style={styles.column}>
              <View style={[styles.track, { backgroundColor: colors.surfaceSubtle }]}>
                <View style={[styles.bar, { backgroundColor: isHighest ? colors.action : colors.surfaceElevated, height }]} />
              </View>
              <Text style={[styles.day, { color: isHighest ? colors.text : colors.textSecondary }]}>{day}</Text>
            </VStack>
          );
        })}
      </HStack>}
    </Box>
  );
}

const styles = StyleSheet.create({
  bar: { borderRadius: 6, minHeight: 8, width: '100%' },
  card: { borderRadius: 16, borderWidth: 1, justifyContent: 'space-between', minHeight: 300, padding: 24 },
  cardLight: { ...elevation.card },
  chart: { alignItems: 'flex-end', gap: 8, height: 174, justifyContent: 'space-between' },
  column: { alignItems: 'center', flex: 1, gap: 8, height: '100%', justifyContent: 'flex-end' },
  heading: { alignItems: 'flex-start', gap: 12, justifyContent: 'space-between' },
  title: { fontFamily: fontFamilies.bold, fontSize: 20, lineHeight: 26 },
  titleGroup: { flex: 1, gap: 2 },
  total: { fontFamily: fontFamilies.regular, fontSize: 13, lineHeight: 18 },
  reportButton: { alignItems: 'center', flexDirection: 'row', gap: 4, justifyContent: 'center', minHeight: 48, opacity: 0.72 },
  reportLabel: { fontFamily: fontFamilies.semibold, fontSize: 13 },
  day: { fontFamily: fontFamilies.semibold, fontSize: 12, textAlign: 'center' },
  emptyChart: { alignItems: 'center', borderRadius: 12, height: 174, justifyContent: 'center', padding: 24 },
  emptyText: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20, textAlign: 'center' },
  track: { borderRadius: 6, flex: 1, justifyContent: 'flex-end', maxWidth: 24, minWidth: 14, overflow: 'hidden', width: '100%' },
});
