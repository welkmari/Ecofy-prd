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
import { weeklySpending } from '../data/dashboard.mock';
import { formatDashboardMoney } from '../model/format-dashboard-money';

const maxAmount = Math.max(...weeklySpending.map(({ amount }) => amount.minorUnits));
const totalMinorUnits = weeklySpending.reduce((total, { amount }) => total + amount.minorUnits, 0);
const total = formatDashboardMoney({ currency: 'USD', minorUnits: totalMinorUnits });
const highestDay = weeklySpending.find(({ amount }) => amount.minorUnits === maxAmount);
const chartLabel = `${total} spent this week. Highest spending was ${highestDay?.dayLabel ?? 'unknown'} at ${highestDay ? formatDashboardMoney(highestDay.amount) : 'unknown'}.`;

export function WeeklySpendingCard() {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, shadowColor: colors.shadow }, !isDark && styles.cardLight]}>
      <HStack style={styles.heading}>
        <VStack style={styles.titleGroup}>
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Weekly Spending</Text>
          <Text style={[styles.total, { color: colors.textSecondary }]}>{total} total</Text>
        </VStack>
        <Pressable accessibilityLabel="View report, unavailable in this preview" accessibilityRole="button" accessibilityState={{ disabled: true }} disabled style={styles.reportButton}>
          <Text style={[styles.reportLabel, { color: colors.linkText }]}>View Report</Text>
          <CaretRightIcon color={colors.linkText} size={16} weight="bold" />
        </Pressable>
      </HStack>
      <HStack accessibilityLabel={chartLabel} accessibilityRole="image" style={styles.chart}>
        {weeklySpending.map(({ amount, day, dayLabel }) => {
          const isHighest = amount.minorUnits === maxAmount;
          const height = `${Math.max(12, Math.round((amount.minorUnits / maxAmount) * 100))}%` as const;

          return (
            <VStack accessibilityElementsHidden importantForAccessibility="no-hide-descendants" key={dayLabel} style={styles.column}>
              <View style={[styles.track, { backgroundColor: colors.surfaceSubtle }]}>
                <View style={[styles.bar, { backgroundColor: isHighest ? colors.action : colors.surfaceElevated, height }]} />
              </View>
              <Text style={[styles.day, { color: isHighest ? colors.text : colors.textSecondary }]}>{day}</Text>
            </VStack>
          );
        })}
      </HStack>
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
  track: { borderRadius: 6, flex: 1, justifyContent: 'flex-end', maxWidth: 24, minWidth: 14, overflow: 'hidden', width: '100%' },
});
