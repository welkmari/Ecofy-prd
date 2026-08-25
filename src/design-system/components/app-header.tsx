import type { ComponentProps, ComponentType, ReactNode } from 'react';
import { ArrowLeftIcon } from 'phosphor-react-native/src/icons/ArrowLeft';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { radii, sizes, spacing } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';

type AppHeaderProps = {
  actions?: ReactNode;
  onAvatarPress?: () => void;
} & ({ leading: 'back'; onLeadingPress: () => void } | { leading?: 'none'; onLeadingPress?: never });

type HeaderIcon = ComponentType<ComponentProps<typeof ArrowLeftIcon>>;

type AppHeaderActionProps = {
  accessibilityLabel: string;
  disabled?: boolean;
  icon: HeaderIcon;
  onPress: () => void;
};

export function AppHeader(props: AppHeaderProps) {
  const { colors } = useAppTheme();
  const { actions, onAvatarPress } = props;
  const leading = props.leading ?? 'none';

  return (
    <HStack style={[styles.header, { borderBottomColor: colors.border }]}>
      {leading === 'none' ? <View style={styles.iconButton} /> : (
        <Pressable accessibilityLabel="Voltar" accessibilityRole="button" onPress={props.onLeadingPress} style={styles.iconButton}>
          <ArrowLeftIcon color={colors.text} size={24} weight="bold" />
        </Pressable>
      )}
      <Text accessibilityRole="header" pointerEvents="none" style={[styles.brand, { color: colors.text }]}>Ecofy</Text>
      <HStack style={styles.trailing}>
        {actions}
        {onAvatarPress ? (
          <Pressable accessibilityLabel="Abrir perfil" accessibilityRole="button" onPress={onAvatarPress} style={styles.avatarTarget}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}><Text style={[styles.avatarLabel, { color: colors.onPrimary }]}>E</Text></View>
          </Pressable>
        ) : (
          <View accessibilityLabel="Perfil Ecofy" accessibilityRole="image" style={styles.avatarTarget}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}><Text style={[styles.avatarLabel, { color: colors.onPrimary }]}>E</Text></View>
          </View>
        )}
      </HStack>
    </HStack>
  );
}

export function AppHeaderAction({ accessibilityLabel, disabled = false, icon: Icon, onPress }: AppHeaderActionProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.iconButton, disabled && styles.disabled]}>
      <Icon color={disabled ? colors.disabled : colors.text} size={22} weight="bold" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: 'center', borderRadius: radii.full, height: 36, justifyContent: 'center', width: 36 },
  avatarLabel: { fontFamily: fontFamilies.bold, fontSize: 13 },
  avatarTarget: { alignItems: 'center', height: sizes.minimumTouchTarget, justifyContent: 'center', width: sizes.minimumTouchTarget },
  brand: { fontFamily: fontFamilies.bold, fontSize: 20, left: 0, letterSpacing: -0.3, position: 'absolute', right: 0, textAlign: 'center' },
  disabled: { opacity: 0.72 },
  header: { alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, minHeight: 64, position: 'relative', width: '100%' },
  iconButton: { alignItems: 'center', height: sizes.minimumTouchTarget, justifyContent: 'center', width: sizes.minimumTouchTarget },
  trailing: { alignItems: 'center', marginLeft: 'auto', marginRight: -spacing.sm },
});
