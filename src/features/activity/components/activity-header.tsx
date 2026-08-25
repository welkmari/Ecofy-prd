import { FunnelSimpleIcon } from 'phosphor-react-native/src/icons/FunnelSimple';
import { ListIcon } from 'phosphor-react-native/src/icons/List';
import { MagnifyingGlassIcon } from 'phosphor-react-native/src/icons/MagnifyingGlass';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function ActivityHeader() {
  const { colors } = useAppTheme();

  return (
    <HStack style={styles.header}>
      <Pressable accessibilityLabel="Open menu" accessibilityRole="button" style={styles.iconButton}>
        <ListIcon color={colors.text} size={24} weight="bold" />
      </Pressable>
      <Text style={[styles.brand, { color: colors.text }]}>FinanceHub</Text>
      <HStack style={styles.actions}>
        <Pressable accessibilityLabel="Search transactions" accessibilityRole="button" style={styles.iconButton}>
          <MagnifyingGlassIcon color={colors.text} size={24} weight="bold" />
        </Pressable>
        <Pressable accessibilityLabel="Filter transactions" accessibilityRole="button" style={styles.iconButton}>
          <FunnelSimpleIcon color={colors.text} size={24} weight="bold" />
        </Pressable>
        <View accessibilityLabel="User profile" accessibilityRole="image" style={[styles.avatar, { backgroundColor: colors.surfaceElevated }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>E</Text>
        </View>
      </HStack>
    </HStack>
  );
}

const styles = StyleSheet.create({
  actions: { alignItems: 'center', gap: 2 },
  avatar: { alignItems: 'center', borderRadius: 999, height: 34, justifyContent: 'center', marginLeft: 4, width: 34 },
  avatarText: { fontFamily: fontFamilies.bold, fontSize: 14 },
  brand: { flex: 1, fontFamily: fontFamilies.bold, fontSize: 21, marginLeft: 10 },
  header: { alignItems: 'center', height: 64, width: '100%' },
  iconButton: { alignItems: 'center', height: 48, justifyContent: 'center', width: 48 },
});
