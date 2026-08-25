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
import { CardActions } from './components/card-actions';
import { CreditLimitCard } from './components/credit-limit-card';
import { PaymentCardPanel } from './components/payment-card-panel';
import { RecentPurchasesCard } from './components/recent-purchases-card';
import { cardsSnapshot } from './data/cards.demo';
import type { CardsScreenState } from './model/cards.types';

const defaultState: CardsScreenState = { snapshot: cardsSnapshot, status: 'ready' };

export type CardsScreenProps = {
  onBack: () => void;
  onRetry?: () => void;
  onViewAllPurchases?: () => void;
  state?: CardsScreenState;
};

export function CardsScreen({ onBack, onRetry, onViewAllPurchases, state = defaultState }: CardsScreenProps) {
  const { colors } = useAppTheme();
  const snapshot = 'snapshot' in state ? state.snapshot : null;
  const stateTitle = state.status === 'loading' ? 'Loading cards' : state.status === 'error' ? 'Cards could not be loaded' : state.status === 'privacy' ? 'Card details are hidden' : 'No cards yet';
  const stateBody = state.status === 'loading' ? 'Your card summary is being prepared.' : state.status === 'error' ? state.message : state.status === 'privacy' ? 'Sensitive card information remains hidden until you choose to reveal it.' : 'Cards will appear here after a supported provider is connected.';

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.headerContainer}><AppHeader leading="back" onLeadingPress={onBack} /></View>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <VStack style={styles.heading}>
              <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Cards</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Review card controls, limits and recent purchases.</Text>
            </VStack>
            {snapshot && (state.status === 'offline' || state.status === 'stale') ? (
              <View accessibilityLiveRegion="polite" style={[styles.banner, { backgroundColor: colors.surfaceSubtle }]}>
                <Text style={[styles.bannerText, { color: colors.textSecondary }]}>{state.status === 'offline' ? 'Offline. Showing the last saved card summary.' : `Card information may be outdated. Last refreshed ${formatDate(snapshot.asOf, 'en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })}.`}</Text>
              </View>
            ) : null}
            {snapshot ? (
              <>
                <PaymentCardPanel card={snapshot.card} />
                <CardActions />
                <CreditLimitCard snapshot={snapshot.creditLimit} />
                <RecentPurchasesCard onViewAll={onViewAllPurchases} purchases={snapshot.purchases} referenceTimestamp={snapshot.asOf} />
              </>
            ) : (
              <View accessibilityLiveRegion="polite" style={[styles.stateCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.stateTitle, { color: colors.text }]}>{stateTitle}</Text>
                <Text style={[styles.stateBody, { color: colors.textSecondary }]}>{stateBody}</Text>
                {state.status === 'error' && onRetry ? <Pressable accessibilityRole="button" onPress={onRetry} style={[styles.retry, { borderColor: colors.border }]}><Text style={[styles.retryLabel, { color: colors.text }]}>Try again</Text></Pressable> : null}
              </View>
            )}
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  banner: { borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
  bannerText: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20 },
  content: { gap: 24, maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, paddingTop: 8, width: '100%' },
  headerContainer: { alignSelf: 'center', maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  heading: { gap: 4 },
  retry: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', marginTop: 16, minHeight: 48, paddingHorizontal: 20 },
  retryLabel: { fontFamily: fontFamilies.semibold, fontSize: 15 },
  safeArea: { flex: 1 },
  screen: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 40 },
  stateBody: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 22, marginTop: 6, textAlign: 'center' },
  stateCard: { alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 28 },
  stateTitle: { fontFamily: fontFamilies.semibold, fontSize: 19, lineHeight: 25, textAlign: 'center' },
  subtitle: { fontFamily: fontFamilies.regular, fontSize: 17, lineHeight: 24 },
  title: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34 },
});
