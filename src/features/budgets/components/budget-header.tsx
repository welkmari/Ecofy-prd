import { ListIcon } from 'phosphor-react-native/src/icons/List';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function BudgetHeader() {
  const { colors } = useAppTheme();

  return (
    <HStack style={[styles.header, { borderBottomColor: colors.border }]}>
      <Pressable accessibilityLabel="Open menu" accessibilityRole="button" style={styles.touchTarget}>
        <ListIcon color={colors.text} size={24} weight="regular" />
      </Pressable>
      <Text style={[styles.brand, { color: colors.text }]}>FinanceHub</Text>
      <View accessibilityLabel="Alex Thompson profile" style={[styles.avatar, { backgroundColor: colors.primary }]}>
        <Text style={[styles.avatarLabel, { color: colors.onPrimary }]}>AT</Text>
      </View>
    </HStack>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, height: 56, justifyContent: 'space-between', paddingHorizontal: 8 },
  touchTarget: { alignItems: 'center', height: 48, justifyContent: 'center', width: 48 },
  brand: { fontFamily: fontFamilies.bold, fontSize: 20 },
  avatar: { alignItems: 'center', borderRadius: 18, height: 36, justifyContent: 'center', marginRight: 8, width: 36 },
  avatarLabel: { fontFamily: fontFamilies.bold, fontSize: 12 },
});
