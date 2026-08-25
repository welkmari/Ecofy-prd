import { CheckCircleIcon } from 'phosphor-react-native/src/icons/CheckCircle';
import { ClockIcon } from 'phosphor-react-native/src/icons/Clock';
import { SectionList, StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatRelativeDate } from '@/shared/date';
import { formatMoney } from '@/shared/money';
import { activityReferenceTimestamp } from '../data/activity.mock';
import type { ActivityTransaction, ActivityTransactionGroup } from '../model/activity.types';

const DISPLAY_LOCALE = 'en-US';
const DISPLAY_TIME_ZONE = 'America/Sao_Paulo';
const lightTone = { blue: '#D6EBFF', green: '#E2F3E7', red: '#FBDDDD', slate: '#E1E3E4' };
const darkTone = { blue: '#D6EBFF', green: '#001F0C', red: '#B90018', slate: '#3D444D' };
const lightIcon = { blue: '#0A3552', green: '#23833C', red: '#B61117', slate: '#30343A' };
const darkIcon = { blue: '#0A3552', green: '#00E978', red: '#FFFFFF', slate: '#DCE3ED' };

function TransactionRow({ showDivider, transaction }: { showDivider: boolean; transaction: ActivityTransaction }) {
  const { colors, isDark } = useAppTheme();
  const Icon = transaction.icon;
  const completed = transaction.status === 'completed';
  const amountLabel = formatMoney(transaction.amount, DISPLAY_LOCALE, { signDisplay: 'always' });

  return (
    <View style={[styles.rowSurface, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <HStack accessibilityLabel={`${transaction.title}, ${transaction.category}, ${amountLabel}`} style={styles.row}>
        <View style={[styles.transactionIcon, { backgroundColor: (isDark ? darkTone : lightTone)[transaction.tone] }]}>
          <Icon color={(isDark ? darkIcon : lightIcon)[transaction.tone]} size={22} weight="fill" />
        </View>
        <VStack style={styles.transactionIdentity}>
          <Text numberOfLines={1} style={[styles.transactionTitle, { color: colors.text }]}>{transaction.title}</Text>
          <HStack style={styles.metaLine}>
            <Text numberOfLines={1} style={[styles.category, { color: colors.textSecondary }]}>{transaction.category}</Text>
            <Text style={[styles.dot, { color: colors.textSecondary }]}>•</Text>
            {completed ? <CheckCircleIcon color={colors.success} size={12} weight="bold" /> : <ClockIcon color={colors.textSecondary} size={12} />}
            <Text style={[styles.status, { color: completed ? colors.successText : colors.textSecondary }]}>{completed ? 'Completed' : 'Pending'}</Text>
          </HStack>
        </VStack>
        <Text style={[styles.amount, { color: transaction.amount.minorUnits > 0 ? colors.successText : colors.text }]}>{amountLabel}</Text>
      </HStack>
      {showDivider ? <View style={[styles.divider, { backgroundColor: colors.surfaceElevated }]} /> : null}
    </View>
  );
}

type TransactionGroupsProps = {
  emptyMessage?: string;
  groups: ActivityTransactionGroup[];
};

export function TransactionGroups({ emptyMessage = 'No transactions found.', groups }: TransactionGroupsProps) {
  const { colors, isDark } = useAppTheme();
  const sections = groups.map((group) => ({
    data: group.transactions,
    id: group.id,
    label: formatRelativeDate(group.periodStartAt, activityReferenceTimestamp, DISPLAY_LOCALE, DISPLAY_TIME_ZONE).toLocaleUpperCase(DISPLAY_LOCALE),
  }));

  return (
    <SectionList
      contentContainerStyle={[styles.content, groups.length === 0 && styles.emptyContent]}
      initialNumToRender={12}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={(
        <View accessibilityLiveRegion="polite" style={[styles.emptyState, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>No results</Text>
          <Text style={[styles.emptyMessage, { color: colors.textSecondary }]}>{emptyMessage}</Text>
        </View>
      )}
      maxToRenderPerBatch={12}
      removeClippedSubviews
      renderItem={({ index, item, section }) => <TransactionRow showDivider={index < section.data.length - 1} transaction={item} />}
      renderSectionFooter={() => <View style={[styles.sectionFooter, { backgroundColor: colors.surface, borderColor: colors.border }, !isDark && styles.lightCard]} />}
      renderSectionHeader={({ section }) => (
        <View style={[styles.sectionHeader, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.groupLabel, { color: colors.textSecondary }]}>{section.label}</Text>
        </View>
      )}
      sections={sections}
      showsVerticalScrollIndicator={false}
      stickySectionHeadersEnabled={false}
      updateCellsBatchingPeriod={40}
      windowSize={7}
    />
  );
}

const styles = StyleSheet.create({
  amount: { flexShrink: 0, fontFamily: fontFamilies.medium, fontSize: 16, fontVariant: ['tabular-nums'], marginLeft: 8 },
  category: { flexShrink: 1, fontFamily: fontFamilies.regular, fontSize: 14 },
  content: { paddingBottom: 32 },
  divider: { height: 1, marginLeft: 64 },
  dot: { fontFamily: fontFamilies.regular, fontSize: 12 },
  emptyContent: { flexGrow: 1 },
  emptyMessage: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 21, textAlign: 'center' },
  emptyState: { alignItems: 'center', borderRadius: 16, borderWidth: 1, gap: 6, marginTop: 12, paddingHorizontal: 24, paddingVertical: 32 },
  emptyTitle: { fontFamily: fontFamilies.semibold, fontSize: 18, lineHeight: 24 },
  groupLabel: { fontFamily: fontFamilies.bold, fontSize: 12, letterSpacing: 0.8 },
  lightCard: { elevation: 2, shadowColor: '#1A2B3C', shadowOffset: { height: 3, width: 0 }, shadowOpacity: 0.06, shadowRadius: 8 },
  metaLine: { alignItems: 'center', gap: 4, marginTop: 3, minWidth: 0 },
  row: { alignItems: 'center', minHeight: 80, paddingHorizontal: 24 },
  rowSurface: { borderLeftWidth: 1, borderRightWidth: 1 },
  sectionFooter: { borderBottomLeftRadius: 16, borderBottomRightRadius: 16, borderBottomWidth: 1, borderLeftWidth: 1, borderRightWidth: 1, height: 12, marginBottom: 16 },
  sectionHeader: { borderLeftWidth: 1, borderRightWidth: 1, borderTopLeftRadius: 16, borderTopRightRadius: 16, borderTopWidth: 1, paddingBottom: 4, paddingHorizontal: 24, paddingTop: 20 },
  status: { flexShrink: 0, fontFamily: fontFamilies.regular, fontSize: 11 },
  transactionIcon: { alignItems: 'center', borderRadius: 999, height: 48, justifyContent: 'center', marginRight: 16, width: 48 },
  transactionIdentity: { flex: 1, minWidth: 0 },
  transactionTitle: { fontFamily: fontFamilies.semibold, fontSize: 16 },
});
