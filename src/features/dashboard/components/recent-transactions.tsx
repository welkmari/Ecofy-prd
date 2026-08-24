import { MagnifyingGlassIcon } from 'phosphor-react-native/src/icons/MagnifyingGlass';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { recentTransactions } from '../data/dashboard.mock';
import type { DashboardTransaction } from '../model/dashboard.types';

const toneColors = { blue: '#D6EBFF', orange: '#FFD7D4', green: '#39E787', purple: '#E7E8EA' };
const toneIcons = { blue: '#0A3552', orange: '#B61117', green: '#075A2C', purple: '#30343A' };

function TransactionRow({ transaction }: { transaction: DashboardTransaction }) {
  const { colors } = useAppTheme();
  const Icon = transaction.icon;
  const positive = transaction.amount.startsWith('+');
  return (
    <Pressable accessibilityLabel={`${transaction.title}, ${transaction.amount}, detalhes em breve`} accessibilityRole="button" accessibilityState={{ disabled: true }} style={styles.row}>
      <View style={[styles.icon, { backgroundColor: toneColors[transaction.tone] }]}>
        <Icon color={toneIcons[transaction.tone]} size={21} weight="fill" />
      </View>
      <VStack style={styles.identity}>
        <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>{transaction.title}</Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>{transaction.category} • {transaction.occurredAt}</Text>
      </VStack>
      <Text style={[styles.value, { color: positive ? colors.successText : colors.text }]}>{transaction.amount}</Text>
    </Pressable>
  );
}

export function RecentTransactions() {
  const { colors, isDark } = useAppTheme();
  return (
    <VStack style={[styles.section, { backgroundColor: colors.surface, borderColor: isDark ? colors.border : '#EEF0F2' }, !isDark && styles.sectionLight]}>
      <HStack style={styles.heading}>
        <Text style={[styles.headingText, { color: colors.text }]}>Recent Transactions</Text>
        <Pressable accessibilityLabel="Search transactions, coming soon" accessibilityRole="button" accessibilityState={{ disabled: true }} style={styles.seeAll}>
          <MagnifyingGlassIcon color={colors.textSecondary} size={20} weight="bold" />
        </Pressable>
      </HStack>
      <VStack style={styles.list}>
        {recentTransactions.map((transaction, index) => (
          <View key={transaction.id}>
            <TransactionRow transaction={transaction} />
            {index < recentTransactions.length - 1 && <View style={[styles.divider, { backgroundColor: colors.surfaceElevated }]} />}
          </View>
        ))}
      </VStack>
      <Pressable accessibilityLabel="View all transactions, coming soon" accessibilityRole="button" accessibilityState={{ disabled: true }} style={[styles.viewAll, { borderColor: colors.border }]}>
        <Text style={[styles.viewAllText, { color: colors.text }]}>View All Transactions</Text>
      </Pressable>
    </VStack>
  );
}

const styles = StyleSheet.create({
  section: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', paddingTop: 16 },
  sectionLight: { elevation: 2, shadowColor: '#1A2B3C', shadowOffset: { height: 3, width: 0 }, shadowOpacity: 0.06, shadowRadius: 8 },
  heading: { alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24 },
  headingText: { fontFamily: fontFamilies.bold, fontSize: 20 },
  seeAll: { alignItems: 'center', flexDirection: 'row', minHeight: 48 },
  list: { paddingHorizontal: 24, paddingTop: 8 },
  row: { alignItems: 'center', flexDirection: 'row', gap: 14, minHeight: 77 },
  icon: { alignItems: 'center', borderRadius: 999, height: 40, justifyContent: 'center', width: 40 },
  identity: { flex: 1, minWidth: 0 },
  title: { fontFamily: fontFamilies.medium, fontSize: 16 },
  meta: { fontFamily: fontFamilies.regular, fontSize: 14, marginTop: 2 },
  value: { fontFamily: fontFamilies.medium, fontSize: 16, fontVariant: ['tabular-nums'] },
  divider: { height: 1, marginLeft: 56 },
  viewAll: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', marginBottom: 24, marginHorizontal: 24, marginTop: 12, minHeight: 48 },
  viewAllText: { fontFamily: fontFamilies.semibold, fontSize: 14 },
});
