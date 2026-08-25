/*
THESIS: O orçamento mensal explica risco e folga antes de pedir qualquer decisão.
OWN-WORLD: Papel financeiro claro ou carvão, cartões contidos, azul funcional, verde seguro e vermelho urgente.
STORY: período e meta → leitura do mês → categorias por urgência → adicionar orçamento.
FIRST VIEWPORT: título mensal, diagnóstico completo e primeira categoria visível.
FORM: extensão fiel do planejamento do Stitch; seed: stitch-budgets-v1.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
*/
import { PlusIcon } from 'phosphor-react-native/src/icons/Plus';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { Pressable } from '@ui/pressable';
import { ScrollView } from '@ui/scroll-view';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { budgetCategories } from './data/budgets.demo';
import { BudgetCategoryCard } from './components/budget-category-card';
import { BudgetInsightCard } from './components/budget-insight-card';

export function BudgetsScreen() {
  const { colors } = useAppTheme();

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <AppHeader />
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <VStack style={styles.heading}>
              <Text style={[styles.month, { color: colors.textSecondary }]}>October 2023</Text>
              <Text style={[styles.screenTitle, { color: colors.text }]}>Monthly Budget</Text>
            </VStack>
            <BudgetInsightCard />
            <VStack style={styles.categories}>
              {budgetCategories.map((category) => <BudgetCategoryCard category={category} key={category.id} />)}
            </VStack>
          </VStack>
        </ScrollView>
        <Pressable accessibilityLabel="Add budget" accessibilityRole="button" style={[styles.fab, { backgroundColor: colors.primary }]}>
          <PlusIcon color={colors.onPrimary} size={26} weight="bold" />
        </Pressable>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 104 },
  content: { gap: 32, maxWidth: 430, paddingHorizontal: 16, paddingTop: 20, width: '100%' },
  heading: { gap: 6 },
  month: { fontFamily: fontFamilies.regular, fontSize: 16 },
  screenTitle: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 32 },
  categories: { gap: 16 },
  fab: { alignItems: 'center', borderRadius: 16, bottom: 20, elevation: 4, height: 56, justifyContent: 'center', position: 'absolute', right: 20, shadowColor: '#000000', shadowOffset: { height: 4, width: 0 }, shadowOpacity: 0.18, shadowRadius: 8, width: 56 },
});
