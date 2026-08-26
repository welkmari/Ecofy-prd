import { CarIcon } from 'phosphor-react-native/src/icons/Car';
import { FilmSlateIcon } from 'phosphor-react-native/src/icons/FilmSlate';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { LightningIcon } from 'phosphor-react-native/src/icons/Lightning';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { elevation } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatMoney, subtractMoney } from '@/shared/money';
import type { BudgetCategory } from '../model/budget.types';

const iconByCategory = { food: ForkKnifeIcon, transport: CarIcon, utilities: LightningIcon, entertainment: FilmSlateIcon };

export function BudgetCategoryCard({ category, remainingDays }: { category: BudgetCategory; remainingDays: number }) {
  const { colors, isDark } = useAppTheme();
  const Icon = iconByCategory[category.icon];
  const usage = category.limit.minorUnits === 0 ? 0 : Math.round((category.spent.minorUnits / category.limit.minorUnits) * 100);
  const remaining = subtractMoney(category.limit, category.spent);
  const spentLabel = formatMoney(category.spent, 'en-US', { maximumFractionDigits: 2 });
  const limitLabel = formatMoney(category.limit, 'en-US', { maximumFractionDigits: 2 });
  const remainingLabel = formatMoney(remaining, 'en-US', { maximumFractionDigits: 2 });
  const accent = category.tone === 'danger' ? colors.danger : category.tone === 'success' ? colors.successText : colors.action;
  const iconBackground = category.tone === 'danger' ? colors.dangerSurface : isDark ? colors.surfaceElevated : colors.surfaceSubtle;

  return (
    <VStack style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, shadowColor: colors.shadow }, !isDark && styles.cardLight]}>
      <HStack style={styles.titleRow}>
        <HStack style={styles.categoryName}>
          <View style={[styles.iconWell, { backgroundColor: iconBackground }]}>
            <Icon color={accent} size={22} weight="fill" />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>{category.name}</Text>
        </HStack>
        <View style={[styles.usageBadge, { backgroundColor: category.tone === 'danger' ? colors.dangerSurface : colors.surfaceSubtle }]}>
          <Text style={[styles.usage, { color: category.tone === 'danger' ? colors.danger : colors.textSecondary }]}>{usage}% used</Text>
        </View>
      </HStack>
      <VStack style={styles.progressGroup}>
        <HStack style={styles.amountRow}>
          <Text style={[styles.amount, { color: category.tone === 'danger' ? colors.danger : colors.text }]}>{spentLabel} spent</Text>
          <Text style={[styles.limit, { color: colors.textSecondary }]}>of {limitLabel}</Text>
        </HStack>
        <View accessibilityLabel={`${usage}% of ${category.name} budget used`} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: usage }} style={[styles.track, { backgroundColor: colors.surfaceElevated }]}>
          <View style={[styles.fill, { backgroundColor: accent, width: `${Math.min(usage, 100)}%` }]} />
        </View>
        <Text style={[styles.remaining, { color: category.tone === 'danger' ? colors.danger : colors.textSecondary }]}>{category.tone === 'danger' ? `Only ${remainingLabel} remaining` : `${remainingLabel} remaining for ${remainingDays} days`}</Text>
      </VStack>
    </VStack>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, borderWidth: 1, gap: 24, padding: 24 },
  cardLight: { ...elevation.card },
  titleRow: { alignItems: 'center', justifyContent: 'space-between' },
  categoryName: { alignItems: 'center', flex: 1, gap: 12 },
  iconWell: { alignItems: 'center', borderRadius: 22, height: 44, justifyContent: 'center', width: 44 },
  title: { flexShrink: 1, fontFamily: fontFamilies.medium, fontSize: 18 },
  usageBadge: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  usage: { fontFamily: fontFamilies.medium, fontSize: 14 },
  progressGroup: { gap: 12 },
  amountRow: { alignItems: 'center', justifyContent: 'space-between' },
  amount: { fontFamily: fontFamilies.bold, fontSize: 16 },
  limit: { fontFamily: fontFamilies.regular, fontSize: 16 },
  track: { borderRadius: 999, height: 8, overflow: 'hidden' },
  fill: { borderRadius: 999, height: 8 },
  remaining: { fontFamily: fontFamilies.regular, fontSize: 14 },
});
