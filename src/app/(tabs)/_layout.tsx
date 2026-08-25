import { Tabs } from 'expo-router';
import { ChartLineUpIcon } from 'phosphor-react-native/src/icons/ChartLineUp';
import { DotsThreeIcon } from 'phosphor-react-native/src/icons/DotsThree';
import { ReceiptIcon } from 'phosphor-react-native/src/icons/Receipt';
import { SquaresFourIcon } from 'phosphor-react-native/src/icons/SquaresFour';
import { WalletIcon } from 'phosphor-react-native/src/icons/Wallet';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/design-system/hooks/use-app-theme';
import { radii, sizes, spacing } from '@/design-system/tokens/layout';
import { fontFamilies } from '@/design-system/tokens/typography';

const tabIcons = {
  index: SquaresFourIcon,
  activity: ReceiptIcon,
  budgets: WalletIcon,
  invest: ChartLineUpIcon,
  more: DotsThreeIcon,
} as const;

export default function AppTabsLayout() {
  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={({ route }) => {
        const Icon = tabIcons[route.name as keyof typeof tabIcons];
        return {
          headerShown: false,
          tabBarActiveTintColor: colors.action,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && { backgroundColor: colors.action }]}>
              <Icon color={focused ? colors.onPrimary : String(color)} size={22} weight={focused ? 'fill' : 'regular'} />
            </View>
          ),
          tabBarItemStyle: {
            minHeight: sizes.minimumTouchTarget,
            paddingVertical: spacing.xs,
          },
          tabBarLabelStyle: {
            fontFamily: fontFamilies.medium,
            fontSize: 11,
            lineHeight: 14,
          },
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
            paddingHorizontal: spacing.sm,
            paddingTop: spacing.xs,
          },
          tabBarHideOnKeyboard: true,
        };
      }}>
      <Tabs.Screen name="index" options={{ title: 'Início' }} />
      <Tabs.Screen name="activity" options={{ title: 'Atividade' }} />
      <Tabs.Screen
        name="budgets"
        options={{ tabBarAccessibilityLabel: 'Orçamentos', title: 'Metas' }}
      />
      <Tabs.Screen name="invest" options={{ title: 'Investir' }} />
      <Tabs.Screen name="more" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: { alignItems: 'center', borderRadius: radii.md, height: 32, justifyContent: 'center', width: 40 },
});
