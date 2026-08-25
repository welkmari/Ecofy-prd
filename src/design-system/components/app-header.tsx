import type { ComponentProps, ComponentType, ReactNode } from 'react';
import { ArrowLeftIcon } from 'phosphor-react-native/src/icons/ArrowLeft';
import { ListIcon } from 'phosphor-react-native/src/icons/List';
import { StyleSheet, View } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { radii, sizes, spacing } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';

type AppHeaderProps = {
  actions?: ReactNode;
  leading?: 'back' | 'menu' | 'none';
  onAvatarPress?: () => void;
  onLeadingPress?: () => void;
};

type HeaderIcon = ComponentType<ComponentProps<typeof ListIcon>>;

type AppHeaderActionProps = {
  accessibilityLabel: string;
  icon: HeaderIcon;
  onPress: () => void;
};

export function AppHeader({ actions, leading = 'none', onAvatarPress, onLeadingPress }: AppHeaderProps) {
  const { colors } = useAppTheme();
  const LeadingIcon = leading === 'back' ? ArrowLeftIcon : ListIcon;
  const leadingLabel = leading === 'back' ? 'Voltar' : 'Abrir menu';

  return (
    <HStack style={[styles.header, { borderBottomColor: colors.border }]}>
      {leading === 'none' ? <View style={styles.iconButton} /> : (
        <Pressable accessibilityLabel={leadingLabel} accessibilityRole="button" onPress={onLeadingPress} style={styles.iconButton}>
          <LeadingIcon color={colors.text} size={24} weight="bold" />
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

export function AppHeaderAction({ accessibilityLabel, icon: Icon, onPress }: AppHeaderActionProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable accessibilityLabel={accessibilityLabel} accessibilityRole="button" onPress={onPress} style={styles.iconButton}>
      <Icon color={colors.text} size={22} weight="bold" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: 'center', borderRadius: radii.full, height: 36, justifyContent: 'center', width: 36 },
  avatarLabel: { fontFamily: fontFamilies.bold, fontSize: 13 },
  avatarTarget: { alignItems: 'center', height: sizes.minimumTouchTarget, justifyContent: 'center', width: sizes.minimumTouchTarget },
  brand: { fontFamily: fontFamilies.bold, fontSize: 20, left: 0, letterSpacing: -0.3, position: 'absolute', right: 0, textAlign: 'center' },
  header: { alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, minHeight: 64, position: 'relative', width: '100%' },
  iconButton: { alignItems: 'center', height: sizes.minimumTouchTarget, justifyContent: 'center', width: sizes.minimumTouchTarget },
  trailing: { alignItems: 'center', marginLeft: 'auto', marginRight: -spacing.sm },
});
