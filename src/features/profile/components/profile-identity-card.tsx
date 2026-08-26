import { StyleSheet } from 'react-native';

import { Box } from '@ui/box';
import { HStack } from '@ui/hstack';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import type { ProfileSnapshot } from '../model/profile.types';

export function ProfileIdentityCard({ profile }: { profile: ProfileSnapshot }) {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.card, { backgroundColor: isDark ? colors.surface : colors.surface }]}>
      <VStack style={styles.content}>
        <Box accessibilityLabel={`${profile.name} profile picture placeholder`} accessibilityRole="image" style={[styles.avatar, { backgroundColor: isDark ? colors.surfaceElevated : '#E5EEF5', borderColor: colors.background }]}>
          <Text style={[styles.initials, { color: colors.primary }]}>{profile.initials}</Text>
        </Box>
        <Text style={[styles.name, { color: colors.text }]}>{profile.name}</Text>
        <Text numberOfLines={1} style={[styles.email, { color: colors.textSecondary }]}>{profile.email}</Text>
        <HStack style={styles.badges}>
          <Box style={[styles.membership, { backgroundColor: '#55B4F2' }]}><Text style={styles.membershipText}>{profile.membershipLabel}</Text></Box>
          <Box style={[styles.idBadge, { borderColor: colors.border }]}><Text style={[styles.idText, { color: colors.textSecondary }]}>{profile.memberIdLabel}</Text></Box>
        </HStack>
      </VStack>
    </Box>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, minHeight: 280, paddingHorizontal: 20, paddingVertical: 30 },
  content: { alignItems: 'center' },
  avatar: { alignItems: 'center', borderRadius: 52, borderWidth: 5, height: 104, justifyContent: 'center', width: 104 },
  initials: { fontFamily: fontFamilies.bold, fontSize: 28 },
  name: { fontFamily: fontFamilies.bold, fontSize: 28, lineHeight: 36, marginTop: 24 },
  email: { fontFamily: fontFamilies.regular, fontSize: 18, lineHeight: 26, marginTop: 4, maxWidth: '100%' },
  badges: { gap: 12, justifyContent: 'center', marginTop: 18 },
  membership: { borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
  membershipText: { color: '#073451', fontFamily: fontFamilies.medium, fontSize: 14, letterSpacing: 0.6 },
  idBadge: { borderRadius: 999, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 6 },
  idText: { fontFamily: fontFamilies.medium, fontSize: 14, letterSpacing: 0.5 },
});
