import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatMoney } from '@/shared/money';
import type { MarketQuote } from '../model/investments.types';

const percentageFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
  signDisplay: 'always',
  style: 'percent',
});

export function MarketTrendsCard({ onViewAll, quotes }: { onViewAll?: () => void; quotes: MarketQuote[] }) {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.card, { backgroundColor: isDark ? colors.background : colors.surface, borderColor: colors.border }]}>
      <HStack style={styles.header}>
        <Text style={[styles.heading, { color: colors.text }]}>Market Trends</Text>
        {onViewAll ? <Pressable accessibilityLabel="View all market quotes" accessibilityRole="button" onPress={onViewAll} style={styles.linkTarget}><Text style={[styles.link, { color: colors.linkText }]}>View All</Text></Pressable> : null}
      </HStack>
      <VStack style={styles.list}>
        {quotes.map((quote) => (
          <HStack key={quote.symbol} style={[styles.quote, { borderColor: colors.border }]}>
            <VStack style={styles.quoteName}>
              <Text style={[styles.symbol, { color: colors.text }]}>{quote.symbol}</Text>
              <Text style={[styles.company, { color: colors.textSecondary }]}>{quote.company}</Text>
            </VStack>
            <VStack style={styles.quoteValue}>
              <Text style={[styles.price, { color: colors.text }]}>{formatMoney(quote.price, 'en-US')}</Text>
              <Text style={[styles.change, { color: quote.direction === 'up' ? colors.successText : colors.danger }]}>{percentageFormatter.format(quote.changeBasisPoints / 10_000)}</Text>
            </VStack>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, padding: 24 },
  header: { alignItems: 'center', justifyContent: 'space-between' },
  heading: { fontFamily: fontFamilies.bold, fontSize: 21 },
  link: { fontFamily: fontFamilies.semibold, fontSize: 13 },
  linkTarget: { alignItems: 'center', justifyContent: 'center', minHeight: 48, paddingLeft: 12 },
  list: { gap: 16, marginTop: 24 },
  quote: { alignItems: 'center', borderRadius: 8, borderWidth: 1, minHeight: 86, padding: 16 },
  quoteName: { flex: 1, gap: 3 },
  symbol: { fontFamily: fontFamilies.bold, fontSize: 16 },
  company: { fontFamily: fontFamilies.regular, fontSize: 14 },
  quoteValue: { alignItems: 'flex-end', gap: 3 },
  price: { fontFamily: fontFamilies.medium, fontSize: 16, fontVariant: ['tabular-nums'] },
  change: { fontFamily: fontFamilies.semibold, fontSize: 13 },
});
