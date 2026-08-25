import { BellIcon } from 'phosphor-react-native/src/icons/Bell';
import { CaretRightIcon } from 'phosphor-react-native/src/icons/CaretRight';
import { FingerprintIcon } from 'phosphor-react-native/src/icons/Fingerprint';
import { QuestionIcon } from 'phosphor-react-native/src/icons/Question';
import { ShieldIcon } from 'phosphor-react-native/src/icons/Shield';
import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import type { ProfileSetting, ProfileSettingKind } from '../model/profile.types';

const icons = { security: ShieldIcon, notifications: BellIcon, support: QuestionIcon, privacy: FingerprintIcon } as const;

export function ProfileSettingsList({ settings }: { settings: ProfileSetting[] }) {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.card, { backgroundColor: isDark ? colors.background : colors.surface }]}>
      {settings.map((setting, index) => {
        const Icon = icons[setting.kind as ProfileSettingKind];
        return (
          <Pressable
            accessibilityHint={setting.description}
            accessibilityLabel={setting.title}
            accessibilityRole="button"
            key={setting.id}
            style={[styles.row, index > 0 && { borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth }]}
          >
            <HStack style={styles.rowContent}>
              <Box style={[styles.iconCircle, { backgroundColor: colors.surfaceSubtle }]}><Icon color={colors.text} size={27} weight="regular" /></Box>
              <VStack style={styles.copy}>
                <Text style={[styles.title, { color: colors.text }]}>{setting.title}</Text>
                <Text style={[styles.description, { color: colors.textSecondary }]}>{setting.description}</Text>
              </VStack>
              <CaretRightIcon color={colors.textSecondary} size={24} weight="bold" />
            </HStack>
          </Pressable>
        );
      })}
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, overflow: 'hidden' },
  row: { justifyContent: 'center', minHeight: 110, paddingHorizontal: 24 },
  rowContent: { alignItems: 'center' },
  iconCircle: { alignItems: 'center', borderRadius: 999, height: 48, justifyContent: 'center', width: 48 },
  copy: { flex: 1, gap: 2, marginHorizontal: 16 },
  title: { fontFamily: fontFamilies.medium, fontSize: 18, lineHeight: 24 },
  description: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 21 },
});
