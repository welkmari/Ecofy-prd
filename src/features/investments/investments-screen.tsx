import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { Pressable } from '@ui/pressable';
import { ScrollView } from '@ui/scroll-view';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { sizes } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatDate } from '@/shared/date';
import { AssetAllocationCard } from './components/asset-allocation-card';
import { MarketTrendsCard } from './components/market-trends-card';
import { NewInvestmentCard } from './components/new-investment-card';
import { PortfolioSummary } from './components/portfolio-summary';
import { investmentsSnapshot } from './data/investments.mock';
import type { InvestmentsScreenState } from './model/investments.types';

const defaultState: InvestmentsScreenState = { snapshot: investmentsSnapshot, status: 'ready' };

type InvestmentsScreenProps = {
  onExplore?: () => void;
  onRetry?: () => void;
  onViewAllQuotes?: () => void;
  state?: InvestmentsScreenState;
};

export function InvestmentsScreen({ onExplore, onRetry, onViewAllQuotes, state = defaultState }: InvestmentsScreenProps) {
  const { colors, isDark } = useAppTheme();
  const snapshot = 'snapshot' in state ? state.snapshot : null;
  const stateTitle = state.status === 'loading' ? 'Loading investments' : state.status === 'error' ? 'Investments could not be loaded' : state.status === 'privacy' ? 'Investment values are hidden' : 'No investments yet';
  const stateBody = state.status === 'loading' ? 'Your portfolio summary is being prepared.' : state.status === 'error' ? state.message : state.status === 'privacy' ? 'Portfolio values remain hidden until you choose to reveal sensitive information.' : 'Add a manual holding when investment entry is available to build your portfolio view.';

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.headerContainer}><AppHeader /></View>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Box style={styles.content}>
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Investments</Text>
            {snapshot && (state.status === 'offline' || state.status === 'stale') ? (
              <View accessibilityLiveRegion="polite" style={[styles.banner, { backgroundColor: colors.surfaceSubtle }]}>
                <Text style={[styles.bannerText, { color: colors.textSecondary }]}>{state.status === 'offline' ? 'Offline. Showing the last saved portfolio.' : 'Market information is older than its expected delay.'}</Text>
              </View>
            ) : null}
            {snapshot ? (
              <VStack style={styles.flow}>
                <PortfolioSummary changeBasisPoints={snapshot.periodChangeBasisPoints} value={snapshot.portfolioValue} />
                <NewInvestmentCard onExplore={onExplore} />
                <AssetAllocationCard allocations={snapshot.allocations} />
                <MarketTrendsCard onViewAll={onViewAllQuotes} quotes={snapshot.quotes} />
                <View accessibilityLiveRegion="polite" style={[styles.marketDisclosure, { borderColor: colors.border }]}>
                  <Text style={[styles.disclosureTitle, { color: colors.text }]}>Quote information</Text>
                  <Text style={[styles.disclosureBody, { color: colors.textSecondary }]}>{snapshot.source} • {snapshot.currency} • {snapshot.delayMinutes}-minute delay</Text>
                  <Text style={[styles.disclosureBody, { color: colors.textSecondary }]}>As of {formatDate(snapshot.asOf, 'en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })}. Informational only; trading is not available.</Text>
                </View>
              </VStack>
            ) : (
              <View accessibilityLiveRegion="polite" style={[styles.stateCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.stateTitle, { color: colors.text }]}>{stateTitle}</Text>
                <Text style={[styles.stateBody, { color: colors.textSecondary }]}>{stateBody}</Text>
                {state.status === 'error' && onRetry ? <Pressable accessibilityRole="button" onPress={onRetry} style={[styles.retry, { borderColor: colors.border }]}><Text style={[styles.retryLabel, { color: colors.text }]}>Try again</Text></Pressable> : null}
              </View>
            )}
          </Box>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  banner: { borderRadius: 10, marginTop: 12, paddingHorizontal: 14, paddingVertical: 12 },
  bannerText: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20 },
  content: { maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  disclosureBody: { fontFamily: fontFamilies.regular, fontSize: 13, lineHeight: 19 },
  disclosureTitle: { fontFamily: fontFamilies.semibold, fontSize: 15, lineHeight: 21 },
  flow: { gap: 16, marginTop: 16 },
  headerContainer: { alignSelf: 'center', maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  marketDisclosure: { borderTopWidth: StyleSheet.hairlineWidth, gap: 4, paddingHorizontal: 4, paddingTop: 16 },
  retry: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', marginTop: 16, minHeight: 48, paddingHorizontal: 20 },
  retryLabel: { fontFamily: fontFamilies.semibold, fontSize: 15 },
  safeArea: { flex: 1 },
  screen: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 32 },
  stateBody: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 22, marginTop: 6, textAlign: 'center' },
  stateCard: { alignItems: 'center', borderRadius: 16, borderWidth: 1, marginTop: 16, padding: 28 },
  stateTitle: { fontFamily: fontFamilies.semibold, fontSize: 19, lineHeight: 25, textAlign: 'center' },
  title: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34, marginTop: 8 },
});
