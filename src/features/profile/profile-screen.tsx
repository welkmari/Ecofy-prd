import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { Pressable } from '@ui/pressable';
import { ScrollView } from '@ui/scroll-view';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { sizes } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';
import { formatDate } from '@/shared/date';
import { LogoutButton } from './components/logout-button';
import { ProfileIdentityCard } from './components/profile-identity-card';
import { ProfileSettingsList } from './components/profile-settings-list';
import { profileSnapshot } from './data/profile.mock';
import type { ProfileScreenState } from './model/profile.types';

const defaultState: ProfileScreenState = { profile: profileSnapshot, status: 'ready' };

export type ProfileScreenProps = {
  onLogout?: () => void;
  onOpenCards: () => void;
  onOpenSetting?: (settingId: string) => void;
  onRetry?: () => void;
  state?: ProfileScreenState;
};

export function ProfileScreen({ onLogout, onOpenCards, onOpenSetting, onRetry, state = defaultState }: ProfileScreenProps) {
  const { colors, isDark } = useAppTheme();
  const profile = 'profile' in state ? state.profile : null;
  const stateTitle = state.status === 'loading' ? 'Loading profile' : state.status === 'error' ? 'Profile could not be loaded' : state.status === 'privacy' ? 'Profile details are hidden' : 'No profile details yet';
  const stateBody = state.status === 'loading' ? 'Your settings are being prepared.' : state.status === 'error' ? state.message : state.status === 'privacy' ? 'Personal details remain hidden until you choose to reveal them.' : 'Profile information will appear after account setup is complete.';

  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.headerContainer}><AppHeader /></View>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>Profile</Text>
            {profile && (state.status === 'offline' || state.status === 'stale') ? (
              <View accessibilityLiveRegion="polite" style={[styles.banner, { backgroundColor: colors.surfaceSubtle }]}>
                <Text style={[styles.bannerText, { color: colors.textSecondary }]}>{state.status === 'offline' ? 'Offline. Showing the last saved profile.' : `Profile may be outdated. Last refreshed ${formatDate(profile.asOf, 'en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Sao_Paulo' })}.`}</Text>
              </View>
            ) : null}
            {profile ? (
              <>
                <ProfileIdentityCard profile={profile} />
                <ProfileSettingsList onOpenCards={onOpenCards} onOpenSetting={onOpenSetting} settings={profile.settings} />
                <LogoutButton onPress={onLogout} />
              </>
            ) : (
              <View accessibilityLiveRegion="polite" style={[styles.stateCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.stateTitle, { color: colors.text }]}>{stateTitle}</Text>
                <Text style={[styles.stateBody, { color: colors.textSecondary }]}>{stateBody}</Text>
                {state.status === 'error' && onRetry ? <Pressable accessibilityRole="button" onPress={onRetry} style={[styles.retry, { borderColor: colors.border }]}><Text style={[styles.retryLabel, { color: colors.text }]}>Try again</Text></Pressable> : null}
              </View>
            )}
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  banner: { borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12 },
  bannerText: { fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20 },
  content: { gap: 24, maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, paddingTop: 8, width: '100%' },
  headerContainer: { alignSelf: 'center', maxWidth: sizes.screenMaxWidth, paddingHorizontal: sizes.mobileGutter, width: '100%' },
  retry: { alignItems: 'center', borderRadius: 12, borderWidth: 1, justifyContent: 'center', marginTop: 16, minHeight: 48, paddingHorizontal: 20 },
  retryLabel: { fontFamily: fontFamilies.semibold, fontSize: 15 },
  safeArea: { flex: 1 },
  screen: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 32 },
  stateBody: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 22, marginTop: 6, textAlign: 'center' },
  stateCard: { alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 28 },
  stateTitle: { fontFamily: fontFamilies.semibold, fontSize: 19, lineHeight: 25, textAlign: 'center' },
  title: { fontFamily: fontFamilies.bold, fontSize: 26, lineHeight: 34 },
});
