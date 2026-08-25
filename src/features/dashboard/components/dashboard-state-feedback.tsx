import type { ComponentProps, ComponentType } from 'react';
import { ArrowClockwiseIcon } from 'phosphor-react-native/src/icons/ArrowClockwise';
import { ClockCounterClockwiseIcon } from 'phosphor-react-native/src/icons/ClockCounterClockwise';
import { CloudSlashIcon } from 'phosphor-react-native/src/icons/CloudSlash';
import { EyeSlashIcon } from 'phosphor-react-native/src/icons/EyeSlash';
import { WarningCircleIcon } from 'phosphor-react-native/src/icons/WarningCircle';
import { WalletIcon } from 'phosphor-react-native/src/icons/Wallet';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { HStack } from '@ui/hstack';
import { Pressable } from '@ui/pressable';
import { Text } from '@ui/text';
import { VStack } from '@ui/vstack';
import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { fontFamilies } from '@/design-system/tokens/typography';
import type { DashboardScreenState } from '../model/dashboard.types';

type NonReadyState = Exclude<DashboardScreenState, { status: 'ready' }>;
type NoticeKind = 'offline' | 'privacy' | 'stale';
type NoticeIcon = ComponentType<ComponentProps<typeof CloudSlashIcon>>;

const noticeIcons: Record<NoticeKind, NoticeIcon> = {
  offline: CloudSlashIcon,
  privacy: EyeSlashIcon,
  stale: ClockCounterClockwiseIcon,
};

export function DashboardStateFeedback({ onRetry, state }: { onRetry?: () => void; state: NonReadyState }) {
  const { colors } = useAppTheme();

  if (state.status === 'loading') {
    return (
      <VStack accessibilityLabel="Loading financial overview" accessibilityLiveRegion="polite" style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
        <ActivityIndicator accessibilityLabel="Loading" color={colors.actionPressed} size="large" />
        <Text style={[styles.title, { color: colors.text }]}>Preparing your overview</Text>
        <Text style={[styles.body, { color: colors.textSecondary }]}>Your financial summary will appear here when it is ready.</Text>
      </VStack>
    );
  }

  const isError = state.status === 'error';
  const Icon = isError ? WarningCircleIcon : WalletIcon;
  const title = isError ? 'We could not load your overview' : 'Your overview is ready for a first entry';
  const body = isError ? state.message : 'Add a transaction when you are ready. Nothing has been recorded yet.';

  return (
    <VStack accessibilityLiveRegion={isError ? 'assertive' : 'polite'} accessibilityRole={isError ? 'alert' : undefined} style={[styles.panel, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
      <Icon color={isError ? colors.danger : colors.linkText} size={32} weight="duotone" />
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.body, { color: colors.textSecondary }]}>{body}</Text>
      {isError && onRetry ? (
        <Pressable accessibilityLabel="Try loading the overview again" accessibilityRole="button" onPress={onRetry} style={[styles.retry, { backgroundColor: colors.action }]}>
          <ArrowClockwiseIcon color={colors.actionText} size={18} weight="bold" />
          <Text style={[styles.retryText, { color: colors.actionText }]}>Try again</Text>
        </Pressable>
      ) : null}
    </VStack>
  );
}

export function DashboardNotice({ kind, message }: { kind: NoticeKind; message: string }) {
  const { colors } = useAppTheme();
  const Icon = noticeIcons[kind];
  return (
    <HStack accessibilityLiveRegion="polite" style={[styles.notice, { backgroundColor: colors.surfaceSubtle, borderColor: colors.borderSubtle }]}>
      <Icon color={colors.linkText} size={20} weight="bold" />
      <Text style={[styles.noticeText, { color: colors.text }]}>{message}</Text>
    </HStack>
  );
}

const styles = StyleSheet.create({
  body: { fontFamily: fontFamilies.regular, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  notice: { alignItems: 'center', borderRadius: 12, borderWidth: 1, gap: 12, minHeight: 56, paddingHorizontal: 16, paddingVertical: 12 },
  noticeText: { flex: 1, fontFamily: fontFamilies.regular, fontSize: 14, lineHeight: 20 },
  panel: { alignItems: 'center', borderRadius: 16, borderWidth: 1, gap: 12, justifyContent: 'center', minHeight: 240, padding: 32 },
  retry: { alignItems: 'center', borderRadius: 12, flexDirection: 'row', gap: 8, justifyContent: 'center', marginTop: 8, minHeight: 48, paddingHorizontal: 20 },
  retryText: { fontFamily: fontFamilies.semibold, fontSize: 14 },
  title: { fontFamily: fontFamilies.bold, fontSize: 20, lineHeight: 26, textAlign: 'center' },
});
