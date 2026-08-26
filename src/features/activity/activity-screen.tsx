import { StatusBar } from 'expo-status-bar';
import { FunnelSimpleIcon } from 'phosphor-react-native/src/icons/FunnelSimple';
import { MagnifyingGlassIcon } from 'phosphor-react-native/src/icons/MagnifyingGlass';
import { useDeferredValue, useMemo, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader, AppHeaderAction } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { sizes } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatDate } from '@/shared/date';
import { formatMoney } from '@/shared/money';
import { AccountFilterStrip } from './components/account-filter-strip';
import { TransactionGroups } from './components/transaction-groups';
import { activityTransactionGroups } from './data/activity.mock';
import type { ActivityScreenState } from './model/activity.types';

const DISPLAY_LOCALE = 'en-US';
const DISPLAY_TIME_ZONE = 'America/Sao_Paulo';
const defaultState: ActivityScreenState = { groups: activityTransactionGroups, status: 'ready' };

function normalizeSearchValue(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase(DISPLAY_LOCALE);
}

type ActivityScreenProps = { onRetry?: () => void; state?: ActivityScreenState };

export function ActivityScreen({ onRetry, state = defaultState }: ActivityScreenProps) {
  const { colors, isDark } = useAppTheme();
  const [filtersVisible, setFiltersVisible] = useState(true);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAccountId, setSelectedAccountId] = useState('all');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const filteredGroups = useMemo(() => {
    const groups = 'groups' in state ? state.groups : [];
    const query = normalizeSearchValue(deferredSearchQuery.trim());

    return groups.map((group) => ({
      ...group,
      transactions: group.transactions.filter((transaction) => {
        const matchesAccount = selectedAccountId === 'all' || transaction.accountId === selectedAccountId;
        const matchesSearch = !query || [transaction.title, transaction.category, formatMoney(transaction.amount, DISPLAY_LOCALE)]
          .some((value) => normalizeSearchValue(value).includes(query));
        return matchesAccount && matchesSearch;
      }),
    })).filter((group) => group.transactions.length > 0);
  }, [deferredSearchQuery, selectedAccountId, state]);

  const handleSearchPress = () => {
    if (searchVisible) setSearchQuery('');
    setSearchVisible((visible) => !visible);
  };
  const hasDataSurface = state.status === 'ready' || state.status === 'offline' || state.status === 'stale';
  const statusCopy = state.status === 'offline'
    ? `Offline. Showing saved activity from ${formatDate(state.asOf, DISPLAY_LOCALE, { dateStyle: 'medium', timeStyle: 'short', timeZone: DISPLAY_TIME_ZONE })}.`
    : state.status === 'stale'
      ? `Updates are delayed. Last refreshed ${formatDate(state.asOf, DISPLAY_LOCALE, { dateStyle: 'medium', timeStyle: 'short', timeZone: DISPLAY_TIME_ZONE })}.`
      : null;

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <VStack style={styles.content}>
          <AppHeader actions={hasDataSurface ? (
            <>
              <AppHeaderAction accessibilityLabel={searchVisible ? 'Close transaction search' : 'Search transactions'} icon={MagnifyingGlassIcon} onPress={handleSearchPress} />
              <AppHeaderAction accessibilityLabel={filtersVisible ? 'Hide account filters' : 'Show account filters'} icon={FunnelSimpleIcon} onPress={() => setFiltersVisible((visible) => !visible)} />
            </>
          ) : undefined} />
          <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Activity</Text>
          {searchVisible ? (
            <TextInput
              accessibilityLabel="Search activity"
              autoFocus
              onChangeText={setSearchQuery}
              placeholder="Search by name, category or amount"
              placeholderTextColor={colors.textSecondary}
              style={[styles.searchInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
              value={searchQuery}
            />
          ) : null}
          {hasDataSurface && filtersVisible ? <AccountFilterStrip onSelect={setSelectedAccountId} selectedId={selectedAccountId} /> : null}
          {statusCopy ? <View accessibilityLiveRegion="polite" style={[styles.banner, { backgroundColor: colors.surfaceSubtle }]}><Text style={[styles.bannerText, { color: colors.textSecondary }]}>{statusCopy}</Text></View> : null}
          {hasDataSurface ? (
            <View style={styles.list}><TransactionGroups emptyMessage={searchQuery.trim() ? `No results for “${searchQuery.trim()}”.` : 'No transactions for the selected account.'} groups={filteredGroups} /></View>
          ) : (
            <View accessibilityLiveRegion="polite" style={[styles.stateCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.stateTitle, { color: colors.text }]}>{state.status === 'loading' ? 'Loading activity' : state.status === 'error' ? 'Activity could not be loaded' : state.status === 'privacy' ? 'Activity is hidden' : 'No activity yet'}</Text>
              <Text style={[styles.stateBody, { color: colors.textSecondary }]}>{state.status === 'loading' ? 'Your recent transactions are being prepared.' : state.status === 'error' ? state.message : state.status === 'privacy' ? 'Reveal sensitive values from your privacy settings when you are ready.' : 'New manual or connected-account transactions will appear here.'}</Text>
              {state.status === 'error' && onRetry ? <Pressable accessibilityRole="button" onPress={onRetry} style={[styles.retry, { borderColor: colors.border }]}><Text style={[styles.retryLabel, { color: colors.text }]}>Try again</Text></Pressable> : null}
            </View>
          )}
        </VStack>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  banner: { borderRadius: 10, marginTop: 12, paddingHorizontal: 14, paddingVertical: 12 },
  bannerText: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20 },
  content: { alignSelf: 'center', flex: 1, maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  list: { flex: 1, marginTop: 12 },
  retry: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', marginTop: 16, minHeight: 48, paddingHorizontal: 20 },
  retryLabel: { fontFamily: fontFamilies.semibold, fontSize: 15 },
  safeArea: { flex: 1 },
  screen: { flex: 1 },
  searchInput: { borderRadius: 12, borderWidth: 1, fontFamily: fontFamilies.regular, fontSize: 16, minHeight: 48, paddingHorizontal: 16 },
  stateBody: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 22, marginTop: 6, textAlign: 'center' },
  stateCard: { alignItems: 'center', borderRadius: 16, borderWidth: 1, marginTop: 20, padding: 28 },
  stateTitle: { fontFamily: fontFamilies.semibold, fontSize: 19, lineHeight: 25, textAlign: 'center' },
  title: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34, marginBottom: 12, marginTop: 8 },
});
