import { ListIcon } from 'phosphor-react-native/src/icons/List';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function InvestmentsHeader() {
  const { colors } = useAppTheme();
  return (
    <HStack style={styles.header}>
      <Pressable accessibilityLabel="Open menu" accessibilityRole="button" style={styles.control}>
        <ListIcon color={colors.text} size={24} weight="bold" />
      </Pressable>
      <Text style={[styles.brand, { color: colors.text }]}>FinanceHub</Text>
      <View accessibilityLabel="Profile" accessibilityRole="image" style={[styles.avatar, { backgroundColor: colors.surfaceElevated }]}>
        <Text style={[styles.avatarText, { color: colors.action }]}>FH</Text>
      </View>
    </HStack>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', height: 56, justifyContent: 'space-between' },
  control: { alignItems: 'center', height: 48, justifyContent: 'center', width: 48 },
  brand: { fontFamily: fontFamilies.bold, fontSize: 20 },
  avatar: { alignItems: 'center', borderRadius: 18, height: 36, justifyContent: 'center', width: 36 },
  avatarText: { fontFamily: fontFamilies.bold, fontSize: 11 },
});
