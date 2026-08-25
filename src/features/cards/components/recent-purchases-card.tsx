import { FilmSlateIcon } from 'phosphor-react-native/src/icons/FilmSlate';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { GasPumpIcon } from 'phosphor-react-native/src/icons/GasPump';
import { ShoppingBagIcon } from 'phosphor-react-native/src/icons/ShoppingBag';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatRelativeDate } from '@/shared/date';
import { formatMoney } from '@/shared/money';
import type { CardPurchase } from '../model/cards.types';

const iconByPurchase = { food: ForkKnifeIcon, fuel: GasPumpIcon, shopping: ShoppingBagIcon, subscription: FilmSlateIcon };
const toneByPurchase = { food: '#27B34D', fuel: '#3498DB', shopping: '#FF6A00', subscription: '#A54ED8' };

function PurchaseRow({ purchase, referenceTimestamp, showDivider }: { purchase: CardPurchase; referenceTimestamp: string; showDivider: boolean }) {
  const { colors, isDark } = useAppTheme();
  const Icon = iconByPurchase[purchase.icon];
  const tone = toneByPurchase[purchase.icon];
  const amountLabel = formatMoney(purchase.amount, 'en-US');
  const dateLabel = formatRelativeDate(purchase.occurredAt, referenceTimestamp, 'en-US', 'America/Sao_Paulo');
  return (
    <HStack style={[styles.row, showDivider && { borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth }]}>
      <View style={[styles.iconWell, { backgroundColor: isDark ? `${tone}1F` : `${tone}1A` }]}><Icon color={tone} size={24} weight="fill" /></View>
      <VStack style={styles.purchaseCopy}>
        <Text numberOfLines={1} style={[styles.merchant, { color: colors.text }]}>{purchase.merchant}</Text>
        <Text numberOfLines={1} style={[styles.meta, { color: colors.textSecondary }]}>{purchase.category} • {dateLabel}</Text>
      </VStack>
      <Text style={[styles.amount, { color: colors.text }]}>{amountLabel}</Text>
    </HStack>
  );
}

type RecentPurchasesCardProps = {
  onViewAll?: () => void;
  purchases: CardPurchase[];
  referenceTimestamp: string;
};

export function RecentPurchasesCard({ onViewAll, purchases, referenceTimestamp }: RecentPurchasesCardProps) {
  const { colors } = useAppTheme();
  return (
    <VStack style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <HStack style={styles.headingRow}>
        <Text style={[styles.title, { color: colors.text }]}>Recent Purchases</Text>
        {onViewAll ? <Pressable accessibilityLabel="View all purchases" accessibilityRole="button" onPress={onViewAll} style={styles.viewAllTouch}><Text style={[styles.viewAll, { color: colors.linkText }]}>View All</Text></Pressable> : null}
      </HStack>
      <VStack>
        {purchases.map((purchase, index) => <PurchaseRow key={purchase.id} purchase={purchase} referenceTimestamp={referenceTimestamp} showDivider={index < purchases.length - 1} />)}
      </VStack>
    </VStack>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 14, borderWidth: 1, paddingHorizontal: 24, paddingVertical: 20 },
  headingRow: { alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontFamily: fontFamilies.bold, fontSize: 24 },
  viewAllTouch: { alignItems: 'center', justifyContent: 'center', minHeight: 48, paddingLeft: 12 },
  viewAll: { fontFamily: fontFamilies.medium, fontSize: 14 },
  row: { alignItems: 'center', gap: 14, minHeight: 94 },
  iconWell: { alignItems: 'center', borderRadius: 25, height: 50, justifyContent: 'center', width: 50 },
  purchaseCopy: { flex: 1, gap: 4, minWidth: 0 },
  merchant: { fontFamily: fontFamilies.medium, fontSize: 17 },
  meta: { fontFamily: fontFamilies.regular, fontSize: 14 },
  amount: { fontFamily: fontFamilies.medium, fontSize: 17 },
});
