/*
THESIS: Cartões são apresentados como instrumentos controláveis, não como uma vitrine bancária.
OWN-WORLD: Superfície de papel ou carvão, cartão mineral azul, controles contidos e leitura numérica direta.
STORY: contexto → cartão principal → controles → limite → compras recentes.
FIRST VIEWPORT: título, cartão físico integral e dois controles essenciais.
FORM: extensão fiel de Meus Cartões do Stitch; seed: stitch-cards-v1.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
*/
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { ScrollView } from '@ui/scroll-view';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { CardActions } from './components/card-actions';
import { CreditLimitCard } from './components/credit-limit-card';
import { PaymentCardPanel } from './components/payment-card-panel';
import { RecentPurchasesCard } from './components/recent-purchases-card';
import { creditLimit, paymentCard, recentPurchases } from './data/cards.demo';

export type CardsScreenProps = { onBack?: () => void };

export function CardsScreen({ onBack }: CardsScreenProps) {
  const { colors } = useAppTheme();
  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.headerContainer}>
          <AppHeader leading="back" onLeadingPress={onBack} />
        </View>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <VStack style={styles.heading}>
              <Text style={[styles.title, { color: colors.text }]}>Card Management</Text>
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Manage your physical and virtual credit cards.</Text>
            </VStack>
            <PaymentCardPanel card={paymentCard} />
            <CardActions />
            <CreditLimitCard {...creditLimit} />
            <RecentPurchasesCard purchases={recentPurchases} />
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 104 },
  content: { gap: 24, maxWidth: 430, paddingHorizontal: 16, paddingTop: 28, width: '100%' },
  heading: { gap: 8 },
  headerContainer: { alignSelf: 'center', maxWidth: 430, paddingHorizontal: 16, width: '100%' },
  title: { fontFamily: fontFamilies.medium, fontSize: 30, letterSpacing: -0.5, lineHeight: 36 },
  subtitle: { fontFamily: fontFamilies.regular, fontSize: 17, lineHeight: 24 },
});
