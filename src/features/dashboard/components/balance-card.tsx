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
import { fontFamilies } from '@/design-system/tokens/typography';

function QuickAction({ label, type }: { label: string; type: 'deposit' | 'send' }) {
  const Icon = type === 'deposit' ? PlusIcon : PaperPlaneTiltIcon;
  return (
    <Pressable accessibilityLabel={`${label}, em breve`} accessibilityRole="button" accessibilityState={{ disabled: true }} style={[styles.action, type === 'deposit' ? styles.primaryAction : styles.secondaryAction]}>
      <Icon color={type === 'deposit' ? '#073451' : '#FFFFFF'} size={18} weight="bold" />
      <Text style={[styles.actionLabel, type === 'deposit' && styles.primaryActionLabel]}>{label}</Text>
    </Pressable>
  );
}

export function BalanceCard() {
  const { isDark } = useAppTheme();
  return (
    <Box
      style={[
        styles.card,
        isDark ? styles.cardDark : styles.cardLight,
      ]}>
      <VStack style={styles.content}>
        <HStack style={styles.balanceRow}>
          <Text style={styles.eyebrow}>Total Balance</Text>
          <HStack style={styles.badge}>
            <TrendUpIcon color="#BFF5D4" size={14} weight="bold" />
            <Text style={styles.badgeText}>+2.4%</Text>
          </HStack>
        </HStack>
        <Text adjustsFontSizeToFit numberOfLines={1} style={styles.balance}>$42,509.80</Text>
      </VStack>
      <HStack style={styles.actions}>
        <QuickAction label="Deposit" type="deposit" />
        <QuickAction label="Send" type="send" />
      </HStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 24, borderWidth: 1, height: 240, justifyContent: 'space-between', overflow: 'hidden', padding: 24 },
  cardDark: { backgroundColor: '#151C23', borderColor: '#1E293B' },
  cardLight: { backgroundColor: '#041627', borderColor: '#041627', elevation: 5, shadowColor: '#1A2B3C', shadowOffset: { height: 5, width: 0 }, shadowOpacity: 0.14, shadowRadius: 10 },
  content: { gap: 6 },
  eyebrow: { color: '#B9C6D2', fontFamily: fontFamilies.medium, fontSize: 14 },
  balanceRow: { alignItems: 'center', justifyContent: 'space-between' },
  balance: { color: '#FFFFFF', flexShrink: 1, fontFamily: fontFamilies.bold, fontSize: 48, letterSpacing: -1.5, lineHeight: 56 },
  badge: { alignItems: 'center', backgroundColor: 'rgba(46, 204, 113, 0.16)', borderRadius: 999, gap: 4, paddingHorizontal: 9, paddingVertical: 5 },
  badgeText: { color: '#BFF5D4', fontFamily: fontFamilies.semibold, fontSize: 12 },
  actions: { gap: 16 },
  action: { alignItems: 'center', borderRadius: 13, flex: 1, flexDirection: 'row', gap: 10, justifyContent: 'center', minHeight: 44 },
  primaryAction: { backgroundColor: '#59B6F5' },
  secondaryAction: { borderColor: '#637381', borderWidth: 1 },
  actionLabel: { color: '#FFFFFF', fontFamily: fontFamilies.semibold, fontSize: 14 },
  primaryActionLabel: { color: '#073451' },
});
