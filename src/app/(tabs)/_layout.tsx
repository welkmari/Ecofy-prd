import { Tabs } from 'expo-router';
import { ChartLineUpIcon } from 'phosphor-react-native/src/icons/ChartLineUp';
import { DotsThreeIcon } from 'phosphor-react-native/src/icons/DotsThree';
import { ReceiptIcon } from 'phosphor-react-native/src/icons/Receipt';
import { SquaresFourIcon } from 'phosphor-react-native/src/icons/SquaresFour';
import { WalletIcon } from 'phosphor-react-native/src/icons/Wallet';

import { useAppTheme } from '@/design-system/hooks/use-app-theme';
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
          tabBarActiveBackgroundColor: '#69BDF4',
          tabBarActiveTintColor: '#00476E',
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarIcon: ({ color, focused }) => (
            <Icon color={String(color)} size={22} weight={focused ? 'fill' : 'regular'} />
          ),
          tabBarItemStyle: {
            borderRadius: 12,
            marginHorizontal: 3,
            marginVertical: 8,
          },
          tabBarLabelStyle: {
            fontFamily: fontFamilies.medium,
            fontSize: 11,
          },
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.surfaceElevated,
            height: 72,
            paddingHorizontal: 10,
          },
        };
      }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="activity" options={{ title: 'Activity' }} />
      <Tabs.Screen name="budgets" options={{ title: 'Budgets' }} />
      <Tabs.Screen name="invest" options={{ title: 'Invest' }} />
      <Tabs.Screen name="more" options={{ title: 'More' }} />
    </Tabs>
  );
}
