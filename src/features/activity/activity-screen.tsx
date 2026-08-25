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
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader, AppHeaderAction } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { AccountFilterStrip } from './components/account-filter-strip';
import { TransactionGroups } from './components/transaction-groups';
import { activityTransactionGroups } from './data/activity.mock';

function normalizeSearchValue(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase();
}

export function ActivityScreen() {
  const { colors, isDark } = useAppTheme();
  const [filtersVisible, setFiltersVisible] = useState(true);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const filteredGroups = useMemo(() => {
    const query = normalizeSearchValue(searchQuery.trim());
    if (!query) return activityTransactionGroups;

    return activityTransactionGroups
      .map((group) => ({
        ...group,
        transactions: group.transactions.filter((transaction) =>
          [transaction.title, transaction.category, transaction.amount]
            .some((value) => normalizeSearchValue(value).includes(query))),
      }))
      .filter((group) => group.transactions.length > 0);
  }, [searchQuery]);

  const handleSearchPress = () => {
    if (searchVisible) setSearchQuery('');
    setSearchVisible((visible) => !visible);
  };

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <AppHeader actions={(
              <>
                <AppHeaderAction accessibilityLabel={searchVisible ? 'Fechar busca' : 'Buscar transações'} icon={MagnifyingGlassIcon} onPress={handleSearchPress} />
                <AppHeaderAction accessibilityLabel={filtersVisible ? 'Ocultar filtros' : 'Mostrar filtros'} icon={FunnelSimpleIcon} onPress={() => setFiltersVisible((visible) => !visible)} />
              </>
            )} />
            {searchVisible ? (
              <TextInput
                accessibilityLabel="Buscar no extrato"
                autoFocus
                onChangeText={setSearchQuery}
                placeholder="Buscar por nome ou categoria"
                placeholderTextColor={colors.textSecondary}
                style={[styles.searchInput, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
                value={searchQuery}
              />
            ) : null}
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Transactions</Text>
            {filtersVisible ? <AccountFilterStrip /> : null}
            <TransactionGroups emptyMessage={`Nenhum resultado para “${searchQuery.trim()}”.`} groups={filteredGroups} />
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
  searchInput: { borderRadius: 12, borderWidth: 1, fontFamily: fontFamilies.regular, fontSize: 16, minHeight: 48, paddingHorizontal: 16 },
  title: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34, marginBottom: 12, marginTop: 8 },
});
