/*
THESIS: O extrato transforma movimentações dispersas em uma linha do tempo imediatamente escaneável.
OWN-WORLD: Superfícies de cofre, Roboto, ícones circulares por categoria e azul reservado à seleção.
STORY: identificar a conta → reconhecer o período → conferir origem, estado e valor.
FIRST VIEWPORT: cabeçalho FinanceHub, título Transactions, filtros horizontais e os grupos Today/Yesterday.
FORM: extensão fiel da tela de extrato do Stitch; seed: stitch-activity-v1.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
*/
import { StatusBar } from 'expo-status-bar';
import { FunnelSimpleIcon } from 'phosphor-react-native/src/icons/FunnelSimple';
import { MagnifyingGlassIcon } from 'phosphor-react-native/src/icons/MagnifyingGlass';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader, AppHeaderAction } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { AccountFilterStrip } from './components/account-filter-strip';
import { TransactionGroups } from './components/transaction-groups';

export function ActivityScreen() {
  const { colors, isDark } = useAppTheme();

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <AppHeader actions={(
              <>
                <AppHeaderAction accessibilityLabel="Buscar transações" icon={MagnifyingGlassIcon} />
                <AppHeaderAction accessibilityLabel="Filtrar transações" icon={FunnelSimpleIcon} />
              </>
            )} />
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Transactions</Text>
            <AccountFilterStrip />
            <TransactionGroups />
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  content: { alignSelf: 'center', maxWidth: 430, paddingBottom: 32, paddingHorizontal: 16, width: '100%' },
  safeArea: { flex: 1 },
  screen: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  title: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34, marginBottom: 12, marginTop: 8 },
});
