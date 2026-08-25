/*
THESIS: Um perfil simples que torna segurança, comunicação, suporte e privacidade imediatamente encontráveis.
OWN-WORLD: FinanceHub do Stitch, blocos agrupados, Roboto e controles nativos sem decoração genérica.
STORY: identidade → ajustes essenciais → encerramento explícito de sessão.
FIRST VIEWPORT: identidade completa e início da lista de configurações.
FORM: composição fixada pela tela Profile & Settings do Stitch; seed: stitch-profile-v1.
FINISH: The result should feel intentional, distinctive, coherent, and product-ready.
*/
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Box } from '@ui/box';
import { ScrollView } from '@ui/scroll-view';
import { VStack } from '@ui/vstack';
import { AppHeader } from '@/design-system/components/app-header';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { LogoutButton } from './components/logout-button';
import { ProfileIdentityCard } from './components/profile-identity-card';
import { ProfileSettingsList } from './components/profile-settings-list';
import { profileSnapshot } from './data/profile.mock';

export type ProfileScreenProps = { onLogout?: () => void; onOpenCards?: () => void };

export function ProfileScreen({ onLogout, onOpenCards }: ProfileScreenProps) {
  const { colors, isDark } = useAppTheme();
  return (
    <Box style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.headerContainer}>
          <AppHeader />
        </View>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <VStack style={styles.content}>
            <ProfileIdentityCard profile={profileSnapshot} />
            <ProfileSettingsList onOpenCards={onOpenCards} settings={profileSnapshot.settings} />
            <LogoutButton onPress={onLogout} />
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { alignItems: 'center', paddingBottom: 32 },
  content: { gap: 24, maxWidth: 430, paddingHorizontal: 16, paddingTop: 24, width: '100%' },
  headerContainer: { alignSelf: 'center', maxWidth: 430, paddingHorizontal: 16, width: '100%' },
});
