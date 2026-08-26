import { CreditCardIcon } from 'phosphor-react-native/src/icons/CreditCard';
import { LockSimpleIcon } from 'phosphor-react-native/src/icons/LockSimple';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

function CardAction({ label, kind }: { label: string; kind: 'lock' | 'virtual' }) {
  const { colors, isDark } = useAppTheme();
  const Icon = kind === 'lock' ? LockSimpleIcon : CreditCardIcon;
  const accent = kind === 'virtual' ? colors.action : colors.text;

  return (
    <Pressable accessibilityLabel={`${label}, unavailable in demo`} accessibilityRole="button" accessibilityState={{ disabled: true }} disabled style={[styles.action, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <VStack style={styles.actionContent}>
        <View style={[styles.iconWell, { backgroundColor: kind === 'virtual' ? colors.action : isDark ? colors.surfaceElevated : colors.surfaceSubtle }]}>
          <Icon color={kind === 'virtual' ? colors.onPrimary : accent} size={28} weight="regular" />
        </View>
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
        <Text style={[styles.unavailable, { color: colors.textSecondary }]}>Coming soon</Text>
      </VStack>
    </Pressable>
  );
}

export function CardActions() {
  return <HStack style={styles.row}><CardAction kind="lock" label="Lock Card" /><CardAction kind="virtual" label="Virtual Card" /></HStack>;
}

const styles = StyleSheet.create({
  row: { gap: 16 },
  action: { borderRadius: 14, borderWidth: 1, flex: 1, minHeight: 128 },
  actionContent: { alignItems: 'center', gap: 14, justifyContent: 'center', minHeight: 126 },
  iconWell: { alignItems: 'center', borderRadius: 28, height: 56, justifyContent: 'center', width: 56 },
  label: { fontFamily: fontFamilies.medium, fontSize: 16 },
  unavailable: { fontFamily: fontFamilies.regular, fontSize: 12 },
});
