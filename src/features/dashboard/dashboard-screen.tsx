/*
THESIS: Um painel financeiro calmo que transforma números soltos em próximos passos legíveis.
OWN-WORLD: Cofre azul-marinho, superfícies de papel, Roboto, ação azul e resultado positivo verde.
STORY: saldo e ações → comportamento semanal → atividade recente → destinos futuros.
FIRST VIEWPORT: cabeçalho, saldo integral e início dos gastos semanais.
FORM: composição fixada pelo dashboard do Stitch; seed: stitch-dashboard-v1.
FINISH: The result should feel intentional, distinctive, coherent, and product-ready.
*/
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { ScrollView } from '@ui/scroll-view';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { sizes, spacing } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { BalanceCard } from './components/balance-card';
import { DashboardNotice, DashboardStateFeedback } from './components/dashboard-state-feedback';
import { RecentTransactions } from './components/recent-transactions';
import { WeeklySpendingCard } from './components/weekly-spending-card';
import { dashboardPreviewState } from './data/dashboard.mock';
import type { DashboardScreenState } from './model/dashboard.types';

export type DashboardScreenProps = {
  onRetry?: () => void;
  state?: DashboardScreenState;
};

export function DashboardScreen({ onRetry, state = dashboardPreviewState }: DashboardScreenProps) {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.headerContainer}><AppHeader /></View>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={[styles.content, { backgroundColor: colors.background }]}>
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Overview</Text>
            <VStack style={styles.flow}>
              {state.status !== 'ready' ? <DashboardStateFeedback onRetry={onRetry} state={state} /> : (
                <>
                  {state.connection === 'offline' ? <DashboardNotice kind="offline" message={`You are offline. Showing saved information from ${state.data.updatedAtLabel}.`} /> : null}
                  {state.freshness === 'stale' ? <DashboardNotice kind="stale" message={`This overview may be out of date. Last update: ${state.data.updatedAtLabel}.`} /> : null}
                  {state.privacy === 'hidden' ? <DashboardNotice kind="privacy" message="Financial values are hidden on this screen." /> : null}
                  <BalanceCard privacy={state.privacy} summary={state.data.summary} />
                  <WeeklySpendingCard spending={state.data.weeklySpending} />
                  <RecentTransactions transactions={state.data.recentTransactions} />
                </>
              )}
            </VStack>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: spacing.lg },
  content: { maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  flow: { gap: spacing.lg, marginTop: spacing.lg },
  headerContainer: { alignSelf: 'center', maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  title: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34, marginTop: spacing.sm },
});
