import { PlusIcon } from 'phosphor-react-native/src/icons/Plus';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { Pressable } from '@ui/pressable';
import { ScrollView } from '@ui/scroll-view';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { elevation, sizes } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatDate } from '@/shared/date';
import { BudgetCategoryCard } from './components/budget-category-card';
import { BudgetInsightCard } from './components/budget-insight-card';
import { budgetSnapshot } from './data/budgets.demo';
import type { BudgetsScreenState } from './model/budget.types';

const DISPLAY_LOCALE = 'en-US';
const DISPLAY_TIME_ZONE = 'America/Sao_Paulo';
const defaultState: BudgetsScreenState = { snapshot: budgetSnapshot, status: 'ready' };

function remainingCalendarDays(asOf: string, periodEndsAt: string) {
  return Math.max(0, Math.ceil((new Date(periodEndsAt).getTime() - new Date(asOf).getTime()) / 86_400_000));
}

type BudgetsScreenProps = {
  onAddBudget?: () => void;
  onRetry?: () => void;
  state?: BudgetsScreenState;
};

export function BudgetsScreen({ onAddBudget, onRetry, state = defaultState }: BudgetsScreenProps) {
  const { colors } = useAppTheme();
  const hasSnapshot = 'snapshot' in state;
  const snapshot = hasSnapshot ? state.snapshot : null;
  const stateTitle = state.status === 'loading' ? 'Loading budgets' : state.status === 'error' ? 'Budgets could not be loaded' : state.status === 'privacy' ? 'Budgets are hidden' : 'No budgets yet';
  const stateBody = state.status === 'loading' ? 'Your monthly plan is being prepared.' : state.status === 'error' ? state.message : state.status === 'privacy' ? 'Budget amounts remain hidden until you choose to reveal sensitive information.' : 'Create a manual budget when entry is available to start planning your month.';

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.headerContainer}><AppHeader /></View>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <VStack style={styles.heading}>
              <Text accessibilityRole="header" style={[styles.screenTitle, { color: colors.text }]}>Budgets</Text>
              {snapshot ? <Text style={[styles.month, { color: colors.textSecondary }]}>{formatDate(snapshot.periodStartsAt, DISPLAY_LOCALE, { month: 'long', timeZone: DISPLAY_TIME_ZONE, year: 'numeric' })}</Text> : null}
            </VStack>
            {snapshot && (state.status === 'offline' || state.status === 'stale') ? (
              <View accessibilityLiveRegion="polite" style={[styles.banner, { backgroundColor: colors.surfaceSubtle }]}>
                <Text style={[styles.bannerText, { color: colors.textSecondary }]}>{state.status === 'offline' ? 'Offline. Showing the last saved budget.' : `Budget may be outdated. Last calculated ${formatDate(snapshot.asOf, DISPLAY_LOCALE, { dateStyle: 'medium', timeStyle: 'short', timeZone: DISPLAY_TIME_ZONE })}.`}</Text>
              </View>
            ) : null}
            {snapshot ? (
              <>
                <BudgetInsightCard snapshot={snapshot} />
                <VStack style={styles.categories}>
                  {snapshot.categories.map((category) => <BudgetCategoryCard category={category} key={category.id} remainingDays={remainingCalendarDays(snapshot.asOf, snapshot.periodEndsAt)} />)}
                </VStack>
                {!onAddBudget ? <Text style={[styles.demoCopy, { color: colors.textSecondary }]}>Adding a budget is unavailable in this demonstration.</Text> : null}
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
        {snapshot ? (
          <Pressable
            accessibilityLabel={onAddBudget ? 'Add budget' : 'Add budget unavailable in this demonstration'}
            accessibilityRole="button"
            accessibilityState={{ disabled: !onAddBudget }}
            disabled={!onAddBudget}
            onPress={onAddBudget}
            style={[styles.fab, { backgroundColor: colors.primary, shadowColor: colors.shadow }, !onAddBudget && styles.disabled]}
          >
            <PlusIcon color={colors.onPrimary} size={26} weight="bold" />
          </Pressable>
        ) : null}
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  banner: { borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
  bannerText: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20 },
  categories: { gap: 16 },
  content: { gap: 24, maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, paddingTop: 8, width: '100%' },
  demoCopy: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20, paddingRight: 72 },
  disabled: { opacity: 0.45 },
  fab: { ...elevation.hero, alignItems: 'center', borderRadius: 16, bottom: 20, height: 56, justifyContent: 'center', position: 'absolute', right: 20, width: 56 },
  headerContainer: { alignSelf: 'center', maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  heading: { gap: 4 },
  month: { fontFamily: fontFamilies.regular, fontSize: 16 },
  retry: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', marginTop: 16, minHeight: 48, paddingHorizontal: 20 },
  retryLabel: { fontFamily: fontFamilies.semibold, fontSize: 15 },
  safeArea: { flex: 1 },
  screen: { flex: 1 },
  screenTitle: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34 },
  scrollContent: { alignItems: 'center', paddingBottom: 104 },
  stateBody: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 22, marginTop: 6, textAlign: 'center' },
  stateCard: { alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 28 },
  stateTitle: { fontFamily: fontFamilies.semibold, fontSize: 19, lineHeight: 25, textAlign: 'center' },
});
