import type { ComponentType } from 'react';
import type { IconProps } from 'phosphor-react-native';

export type DashboardTransaction = {
  id: string;
  title: string;
  category: string;
  amount: string;
  occurredAt: string;
  icon: ComponentType<IconProps>;
  tone: 'blue' | 'orange' | 'green' | 'purple';
};

export type WeeklySpend = { day: string; value: number };
