import type { ComponentType } from 'react';
import type { IconProps } from 'phosphor-react-native';

export type DashboardTransaction = {
  id: string;
  title: string;
  category: string;
  amount: Money;
  occurredAt: string;
  occurredAtLabel: string;
  icon: ComponentType<IconProps>;
  tone: 'blue' | 'orange' | 'green' | 'purple';
};

export type Money = {
  currency: 'USD';
  minorUnits: number;
};

export type WeeklySpend = {
  amount: Money;
  day: string;
  dayLabel: string;
};

export type DashboardSummary = {
  balance: Money;
  trendBasisPoints: number;
};
