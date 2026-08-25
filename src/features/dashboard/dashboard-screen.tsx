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
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { sizes, spacing } from '@/design-system/tokens/layout';
import { BalanceCard } from './components/balance-card';
import { RecentTransactions } from './components/recent-transactions';
import { WeeklySpendingCard } from './components/weekly-spending-card';

export function DashboardScreen() {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={[styles.content, { backgroundColor: colors.background }]}>
            <AppHeader />
            <VStack style={styles.flow}>
              <BalanceCard />
              <WeeklySpendingCard />
              <RecentTransactions />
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
  content: { maxWidth: 430, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  flow: { gap: spacing.lg, marginTop: spacing.lg },
});
