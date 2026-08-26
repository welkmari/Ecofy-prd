import { SignOutIcon } from 'phosphor-react-native/src/icons/SignOut';
import { StyleSheet } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';

export function LogoutButton({ onPress }: { onPress?: () => void }) {
  const { colors, isDark } = useAppTheme();
  const danger = isDark ? '#FFAAA4' : colors.danger;
  return (
    <Pressable accessibilityLabel={onPress ? 'Log out' : 'Log out unavailable in this demonstration'} accessibilityRole="button" accessibilityState={{ disabled: !onPress }} disabled={!onPress} onPress={onPress} style={[styles.button, { borderColor: danger }, !onPress && styles.disabled]}>
      <HStack style={styles.content}>
        <SignOutIcon color={danger} size={25} weight="regular" />
        <Text style={[styles.label, { color: danger }]}>{onPress ? 'Log Out' : 'Log Out · Demo only'}</Text>
      </HStack>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', minHeight: 64 },
  content: { alignItems: 'center', gap: 14 },
  disabled: { opacity: 0.55 },
  label: { fontFamily: fontFamilies.regular, fontSize: 20 },
});
