import { ChartLineUpIcon } from 'phosphor-react-native/src/icons/ChartLineUp';
import { DotsThreeIcon } from 'phosphor-react-native/src/icons/DotsThree';
import { ReceiptIcon } from 'phosphor-react-native/src/icons/Receipt';
import { SquaresFourIcon } from 'phosphor-react-native/src/icons/SquaresFour';
import { WalletIcon } from 'phosphor-react-native/src/icons/Wallet';
import { StyleSheet } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

const items = [
  { label: 'Home', icon: SquaresFourIcon, active: true },
  { label: 'Activity', icon: ReceiptIcon, active: false },
  { label: 'Budgets', icon: WalletIcon, active: false },
  { label: 'Invest', icon: ChartLineUpIcon, active: false },
  { label: 'More', icon: DotsThreeIcon, active: false },
];

export function DashboardTabBar() {
  const { colors } = useAppTheme();
  return (
    <HStack style={[styles.bar, { backgroundColor: colors.surface, borderTopColor: colors.surfaceElevated }]}>
      {items.map(({ active, icon: Icon, label }) => (
        <Pressable accessibilityRole="tab" accessibilityState={{ selected: active, disabled: !active }} key={label} style={[styles.item, active && { backgroundColor: '#69BDF4' }]}>
          <Icon color={active ? '#00476E' : colors.textSecondary} size={22} weight={active ? 'fill' : 'regular'} />
          <Text style={[styles.label, { color: active ? '#00476E' : colors.textSecondary }]}>{label}</Text>
        </Pressable>
      ))}
    </HStack>
  );
}

const styles = StyleSheet.create({
  bar: { borderTopWidth: 1, gap: 6, paddingHorizontal: 16, paddingVertical: 12 },
  item: { alignItems: 'center', borderRadius: 12, flex: 1, gap: 4, justifyContent: 'center', minHeight: 52 },
  label: { fontFamily: fontFamilies.medium, fontSize: 12 },
});
