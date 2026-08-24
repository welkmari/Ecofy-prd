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
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { BalanceCard } from './components/balance-card';
import { DashboardHeader } from './components/dashboard-header';
import { DashboardTabBar } from './components/dashboard-tab-bar';
import { RecentTransactions } from './components/recent-transactions';
import { WeeklySpendingCard } from './components/weekly-spending-card';

export function DashboardScreen() {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={[styles.content, { backgroundColor: colors.background }]}>
            <DashboardHeader />
            <VStack style={styles.flow}>
              <BalanceCard />
              <WeeklySpendingCard />
              <RecentTransactions />
            </VStack>
          </View>
        </ScrollView>
        <DashboardTabBar />
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 24 },
  content: { maxWidth: 430, paddingHorizontal: 16, width: '100%' },
  flow: { gap: 24, marginTop: 24 },
});
