import { ListIcon } from 'phosphor-react-native/src/icons/List';
import { StyleSheet } from 'react-native';

import { Avatar, AvatarFallbackText } from '@ui/avatar';
import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function DashboardHeader() {
  const { colors } = useAppTheme();
  return (
    <HStack style={styles.container}>
      <Pressable accessibilityLabel="Abrir menu, em breve" accessibilityRole="button" accessibilityState={{ disabled: true }} style={styles.touchTarget}>
        <ListIcon color={colors.text} size={26} weight="bold" />
      </Pressable>
      <Text style={[styles.brand, { color: colors.text }]}>FinanceHub</Text>
      <Avatar style={[styles.avatar, { backgroundColor: colors.primary }]}>
        <AvatarFallbackText style={styles.avatarText}>FH</AvatarFallbackText>
      </Avatar>
    </HStack>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'space-between', minHeight: 72 },
  touchTarget: { alignItems: 'center', height: 48, justifyContent: 'center', width: 48 },
  brand: { fontFamily: fontFamilies.bold, fontSize: 20, letterSpacing: -0.4 },
  avatar: { borderRadius: 999, height: 32, overflow: 'hidden', width: 32 },
  avatarText: { color: '#FFFFFF', fontFamily: fontFamilies.semibold, fontSize: 12 },
});
