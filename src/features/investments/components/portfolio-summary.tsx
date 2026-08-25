import { TrendUpIcon } from 'phosphor-react-native/src/icons/TrendUp';
import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatMoney } from '@/shared/money';
import type { Money } from '@/shared/money';

type PortfolioSummaryProps = { value: Money; changeBasisPoints: number };

const percentageFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 2,
  minimumFractionDigits: 1,
  signDisplay: 'always',
  style: 'percent',
});

export function PortfolioSummary({ value, changeBasisPoints }: PortfolioSummaryProps) {
  const { colors, isDark } = useAppTheme();
  const valueLabel = formatMoney(value, 'en-US');
  const changeLabel = percentageFormatter.format(changeBasisPoints / 10_000);
  return (
    <Box style={[styles.card, { backgroundColor: isDark ? colors.background : colors.surface, borderColor: colors.border }]}>
      <VStack style={styles.flow}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Total Portfolio Value</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.value, { color: colors.text }]}>{valueLabel}</Text>
        <HStack style={styles.changeRow}>
          <HStack style={[styles.changeBadge, { backgroundColor: isDark ? colors.surfaceSubtle : '#EAF3EF' }]}>
            <TrendUpIcon color={colors.success} size={16} weight="bold" />
            <Text style={[styles.change, { color: changeBasisPoints >= 0 ? colors.successText : colors.danger }]}>{changeLabel}</Text>
          </HStack>
          <Text style={[styles.period, { color: colors.textSecondary }]}>Past 30 days</Text>
        </HStack>
      </VStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, minHeight: 198, padding: 24 },
  flow: { gap: 8 },
  label: { fontFamily: fontFamilies.regular, fontSize: 16 },
  value: { fontFamily: fontFamilies.bold, fontSize: 48, letterSpacing: -1.5, lineHeight: 58 },
  changeRow: { alignItems: 'center', gap: 10, marginTop: 18 },
  changeBadge: { alignItems: 'center', borderRadius: 999, gap: 4, paddingHorizontal: 12, paddingVertical: 7 },
  change: { fontFamily: fontFamilies.semibold, fontSize: 16 },
  period: { fontFamily: fontFamilies.regular, fontSize: 14 },
});
