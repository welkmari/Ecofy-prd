import { ChartLineUpIcon } from 'phosphor-react-native/src/icons/ChartLineUp';
import { CurrencyBtcIcon } from 'phosphor-react-native/src/icons/CurrencyBtc';
import { PiggyBankIcon } from 'phosphor-react-native/src/icons/PiggyBank';
import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatMoney } from '@/shared/money';
import type { AssetAllocation, AllocationKind } from '../model/investments.types';

const icons = { stocks: ChartLineUpIcon, crypto: CurrencyBtcIcon, cash: PiggyBankIcon } as const;
const iconColors: Record<AllocationKind, string> = { stocks: '#1688C7', crypto: '#F7931A', cash: '#1BCB76' };

export function AssetAllocationCard({ allocations }: { allocations: AssetAllocation[] }) {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.card, { backgroundColor: isDark ? colors.background : colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Asset Allocation</Text>
      <VStack style={styles.list}>
        {allocations.map((item) => {
          const Icon = icons[item.kind];
          const iconColor = iconColors[item.kind];
          return (
            <HStack key={item.id} style={styles.row}>
              <Box style={[styles.icon, { backgroundColor: `${iconColor}18` }]}><Icon color={iconColor} size={22} weight="bold" /></Box>
              <VStack style={styles.details}>
                <Text style={[styles.label, { color: colors.text }]}>{item.label}</Text>
                <Text style={[styles.meta, { color: colors.textSecondary }]}>{item.percentage}% of portfolio</Text>
              </VStack>
              <Text style={[styles.amount, { color: colors.text }]}>{formatMoney(item.value, 'en-US')}</Text>
            </HStack>
          );
        })}
      </VStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, padding: 24 },
  heading: { fontFamily: fontFamilies.bold, fontSize: 21 },
  list: { gap: 14, marginTop: 24 },
  row: { alignItems: 'center' },
  icon: { alignItems: 'center', borderRadius: 999, height: 42, justifyContent: 'center', width: 42 },
  details: { flex: 1, marginLeft: 10 },
  label: { fontFamily: fontFamilies.medium, fontSize: 16 },
  meta: { fontFamily: fontFamilies.regular, fontSize: 14 },
  amount: { fontFamily: fontFamilies.medium, fontSize: 16, fontVariant: ['tabular-nums'] },
});
