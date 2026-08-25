import { PaperPlaneTiltIcon } from 'phosphor-react-native/src/icons/PaperPlaneTilt';
import { PlusIcon } from 'phosphor-react-native/src/icons/Plus';
import { TrendUpIcon } from 'phosphor-react-native/src/icons/TrendUp';
import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { elevation } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatDashboardMoney } from '../model/format-dashboard-money';
import type { DashboardSummary } from '../model/dashboard.types';

const balancePalette = {
  action: '#59B6F5',
  actionText: '#073451',
  border: '#637381',
  secondaryText: '#B9C6D2',
  successSurface: 'rgba(46, 204, 113, 0.16)',
  successText: '#BFF5D4',
  surface: '#041627',
  text: '#FFFFFF',
} as const;

function QuickAction({ label, type }: { label: string; type: 'deposit' | 'send' }) {
  const Icon = type === 'deposit' ? PlusIcon : PaperPlaneTiltIcon;
  return (
    <Pressable
      accessibilityLabel={`${label}, unavailable in this preview`}
      accessibilityRole="button"
      accessibilityState={{ disabled: true }}
      disabled
      style={[styles.action, type === 'deposit' ? styles.primaryAction : styles.secondaryAction, styles.disabledAction]}>
      <Icon color={type === 'deposit' ? balancePalette.actionText : balancePalette.text} size={18} weight="bold" />
      <Text style={[styles.actionLabel, type === 'deposit' && styles.primaryActionLabel]}>{label}</Text>
    </Pressable>
  );
}

type BalanceCardProps = {
  privacy: 'hidden' | 'visible';
  summary: DashboardSummary;
};

export function BalanceCard({ privacy, summary }: BalanceCardProps) {
  const { colors, isDark } = useAppTheme();
  const balance = formatDashboardMoney(summary.balance);
  const trend = summary.trendBasisPoints / 100;
  const isHidden = privacy === 'hidden';
  return (
    <Box
      style={[
        styles.card,
        { backgroundColor: balancePalette.surface, borderColor: isDark ? colors.border : balancePalette.surface, shadowColor: colors.shadow },
        !isDark && styles.cardLight,
      ]}>
      <VStack style={styles.content}>
        <HStack style={styles.balanceRow}>
          <Text style={styles.eyebrow}>Total Balance</Text>
          <HStack style={styles.badge}>
            {!isHidden && <TrendUpIcon color={balancePalette.successText} size={14} weight="bold" />}
            <Text style={styles.badgeText}>{isHidden ? 'Private' : `+${trend.toLocaleString('en-US', { maximumFractionDigits: 1 })}%`}</Text>
          </HStack>
        </HStack>
        <Text accessibilityLabel={isHidden ? 'Total balance hidden' : `Total balance ${balance}`} adjustsFontSizeToFit numberOfLines={1} style={styles.balance}>{isHidden ? '••••••' : balance}</Text>
      </VStack>
      <HStack style={styles.actions}>
        <QuickAction label="Deposit" type="deposit" />
        <QuickAction label="Send" type="send" />
      </HStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 24, borderWidth: 1, justifyContent: 'space-between', minHeight: 240, overflow: 'hidden', padding: 24 },
  cardLight: { ...elevation.hero },
  content: { gap: 6 },
  eyebrow: { color: balancePalette.secondaryText, fontFamily: fontFamilies.medium, fontSize: 14 },
  balanceRow: { alignItems: 'center', justifyContent: 'space-between' },
  balance: { color: balancePalette.text, flexShrink: 1, fontFamily: fontFamilies.bold, fontSize: 48, letterSpacing: -1.5, lineHeight: 56 },
  badge: { alignItems: 'center', backgroundColor: balancePalette.successSurface, borderRadius: 999, gap: 4, paddingHorizontal: 9, paddingVertical: 5 },
  badgeText: { color: balancePalette.successText, fontFamily: fontFamilies.semibold, fontSize: 12 },
  actions: { gap: 16 },
  action: { alignItems: 'center', borderRadius: 13, flex: 1, flexDirection: 'row', gap: 10, justifyContent: 'center', minHeight: 48 },
  primaryAction: { backgroundColor: balancePalette.action },
  secondaryAction: { borderColor: balancePalette.border, borderWidth: 1 },
  actionLabel: { color: balancePalette.text, fontFamily: fontFamilies.semibold, fontSize: 14 },
  primaryActionLabel: { color: balancePalette.actionText },
  disabledAction: { opacity: 0.72 },
});
