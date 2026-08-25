import { MagnifyingGlassIcon } from 'phosphor-react-native/src/icons/MagnifyingGlass';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { elevation } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatDashboardMoney } from '../model/format-dashboard-money';
import type { DashboardTransaction } from '../model/dashboard.types';

const toneColors = { blue: '#D6EBFF', orange: '#FFD7D4', green: '#39E787', purple: '#E7E8EA' };
const toneIcons = { blue: '#0A3552', orange: '#B61117', green: '#075A2C', purple: '#30343A' };

function TransactionRow({ transaction }: { transaction: DashboardTransaction }) {
  const { colors } = useAppTheme();
  const Icon = transaction.icon;
  const positive = transaction.amount.minorUnits > 0;
  const amount = formatDashboardMoney(transaction.amount, true);
  return (
    <Pressable accessibilityLabel={`${transaction.title}, ${amount}, ${transaction.occurredAtLabel}, details unavailable in this preview`} accessibilityRole="button" accessibilityState={{ disabled: true }} disabled style={styles.row}>
      <View style={[styles.icon, { backgroundColor: toneColors[transaction.tone] }]}>
        <Icon color={toneIcons[transaction.tone]} size={21} weight="fill" />
      </View>
      <VStack style={styles.identity}>
        <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>{transaction.title}</Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>{transaction.category} • {transaction.occurredAtLabel}</Text>
      </VStack>
      <Text style={[styles.value, { color: positive ? colors.successText : colors.text }]}>{amount}</Text>
    </Pressable>
  );
}

type RecentTransactionsProps = {
  transactions: readonly DashboardTransaction[];
};

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const { colors, isDark } = useAppTheme();
  return (
    <VStack style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.borderSubtle, shadowColor: colors.shadow }, !isDark && styles.sectionLight]}>
      <HStack style={styles.heading}>
        <Text accessibilityRole="header" style={[styles.headingText, { color: colors.text }]}>Recent Transactions</Text>
        <Pressable accessibilityLabel="Search transactions, unavailable in this preview" accessibilityRole="button" accessibilityState={{ disabled: true }} disabled style={styles.seeAll}>
          <MagnifyingGlassIcon color={colors.textSecondary} size={20} weight="bold" />
        </Pressable>
      </HStack>
      <VStack style={styles.list}>
        {transactions.length === 0 ? (
          <Text accessibilityLiveRegion="polite" style={[styles.emptyText, { color: colors.textSecondary }]}>No recent transactions yet.</Text>
        ) : transactions.map((transaction, index) => (
          <View key={transaction.id}>
            <TransactionRow transaction={transaction} />
            {index < transactions.length - 1 && <View style={[styles.divider, { backgroundColor: colors.surfaceElevated }]} />}
          </View>
        ))}
      </VStack>
      {transactions.length > 0 && <Pressable accessibilityLabel="View all transactions, unavailable in this preview" accessibilityRole="button" accessibilityState={{ disabled: true }} disabled style={[styles.viewAll, { borderColor: colors.border }]}>
        <Text style={[styles.viewAllText, { color: colors.text }]}>View All Transactions</Text>
      </Pressable>}
    </VStack>
  );
}

const styles = StyleSheet.create({
  section: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', paddingTop: 16 },
  sectionLight: { ...elevation.card },
  heading: { alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 },
  headingText: { fontFamily: fontFamilies.bold, fontSize: 20 },
  seeAll: { alignItems: 'center', flexDirection: 'row', justifyContent: 'center', minHeight: 48, opacity: 0.72 },
  list: { paddingHorizontal: 24, paddingTop: 8 },
  row: { alignItems: 'center', flexDirection: 'row', gap: 14, minHeight: 77, opacity: 0.9 },
  icon: { alignItems: 'center', borderRadius: 999, height: 40, justifyContent: 'center', width: 40 },
  identity: { flex: 1, minWidth: 0 },
  title: { fontFamily: fontFamilies.medium, fontSize: 16 },
  meta: { fontFamily: fontFamilies.regular, fontSize: 14, marginTop: 2 },
  value: { fontFamily: fontFamilies.medium, fontSize: 16, fontVariant: ['tabular-nums'] },
  divider: { height: 1, marginLeft: 56 },
  emptyText: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20, paddingBottom: 32, paddingTop: 24, textAlign: 'center' },
  viewAll: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', marginBottom: 24, marginHorizontal: 24, marginTop: 12, minHeight: 48, opacity: 0.72 },
  viewAllText: { fontFamily: fontFamilies.semibold, fontSize: 14 },
});
