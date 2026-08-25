import { InfoIcon } from 'phosphor-react-native/src/icons/Info';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

function formatMoney(cents: number) {
  return `$${(cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export function CreditLimitCard({ availableCents, limitCents, usedCents }: { availableCents: number; limitCents: number; usedCents: number }) {
  const { colors, isDark } = useAppTheme();
  const usedPercentage = (usedCents / limitCents) * 100;
  return (
    <VStack style={[styles.card, { backgroundColor: isDark ? colors.surfaceSubtle : colors.surface, borderColor: colors.border }]}>
      <HStack style={styles.headingRow}>
        <Text style={[styles.title, { color: colors.text }]}>Credit Limit</Text>
        <View accessibilityLabel="Credit limit information">
          <InfoIcon color={colors.textSecondary} size={26} weight="regular" />
        </View>
      </HStack>
      <HStack style={styles.limitRow}>
        <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.used, { color: colors.text }]}>{formatMoney(usedCents)}</Text>
        <Text style={[styles.total, { color: colors.text }]}>/ {formatMoney(limitCents)}</Text>
      </HStack>
      <View accessibilityLabel={`${usedPercentage}% of credit limit used`} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: usedPercentage }} style={[styles.track, { backgroundColor: colors.surfaceElevated }]}>
        <View style={[styles.fill, { backgroundColor: colors.action, width: `${usedPercentage}%` }]} />
      </View>
      <HStack style={styles.captionRow}>
        <Text style={[styles.caption, { color: colors.text }]}>Available: {formatMoney(availableCents)}</Text>
        <Text style={[styles.caption, { color: colors.text }]}>{usedPercentage.toFixed(1)}% Used</Text>
      </HStack>
    </VStack>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 14, borderWidth: 1, gap: 16, padding: 24 },
  headingRow: { alignItems: 'center', justifyContent: 'space-between' },
  title: { fontFamily: fontFamilies.bold, fontSize: 24 },
  limitRow: { alignItems: 'baseline', gap: 10 },
  used: { flexShrink: 1, fontFamily: fontFamilies.bold, fontSize: 48, letterSpacing: -1.2, lineHeight: 54 },
  total: { fontFamily: fontFamilies.regular, fontSize: 18 },
  track: { borderRadius: 999, height: 14, overflow: 'hidden' },
  fill: { height: 14 },
  captionRow: { justifyContent: 'space-between' },
  caption: { fontFamily: fontFamilies.medium, fontSize: 14 },
});
