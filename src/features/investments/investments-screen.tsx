/*
THESIS: Uma carteira legível que separa patrimônio, descoberta, alocação e mercado sem prometer operação real.
OWN-WORLD: FinanceHub do Stitch, superfícies sóbrias, azul de ação e cores semânticas contidas.
STORY: patrimônio → explorar → entender composição → acompanhar cotações demonstrativas.
FIRST VIEWPORT: cabeçalho, valor integral da carteira e convite de descoberta.
FORM: composição fixada pela tela Investments do Stitch; seed: stitch-investments-v1.
FINISH: The result should feel intentional, distinctive, coherent, and product-ready.
*/
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { ScrollView } from '@ui/scroll-view';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { AssetAllocationCard } from './components/asset-allocation-card';
import { InvestmentsHeader } from './components/investments-header';
import { MarketTrendsCard } from './components/market-trends-card';
import { NewInvestmentCard } from './components/new-investment-card';
import { PortfolioSummary } from './components/portfolio-summary';
import { investmentsSnapshot } from './data/investments.mock';

export function InvestmentsScreen() {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Box style={styles.content}>
            <InvestmentsHeader />
            <VStack style={styles.flow}>
              <PortfolioSummary changeLabel={investmentsSnapshot.periodChangeLabel} valueLabel={investmentsSnapshot.portfolioValueLabel} />
              <NewInvestmentCard />
              <AssetAllocationCard allocations={investmentsSnapshot.allocations} />
              <MarketTrendsCard quotes={investmentsSnapshot.quotes} />
            </VStack>
          </Box>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 32 },
  content: { maxWidth: 430, paddingHorizontal: 16, width: '100%' },
  flow: { gap: 16, marginTop: 16 },
});
