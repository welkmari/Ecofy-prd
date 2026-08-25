import { CarIcon } from 'phosphor-react-native/src/icons/Car';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { MoneyIcon } from 'phosphor-react-native/src/icons/Money';
import { ShoppingBagIcon } from 'phosphor-react-native/src/icons/ShoppingBag';

import type { DashboardScreenState, DashboardSummary, DashboardTransaction, WeeklySpend } from '../model/dashboard.types';

export const dashboardSummary: DashboardSummary = {
  balance: { currency: 'USD', minorUnits: 4_250_980 },
  trendBasisPoints: 240,
};

export const weeklySpending: WeeklySpend[] = [
  { amount: { currency: 'USD', minorUnits: 12_000 }, day: 'Mon', dayLabel: 'Monday' },
  { amount: { currency: 'USD', minorUnits: 18_500 }, day: 'Tue', dayLabel: 'Tuesday' },
  { amount: { currency: 'USD', minorUnits: 28_200 }, day: 'Wed', dayLabel: 'Wednesday' },
  { amount: { currency: 'USD', minorUnits: 14_900 }, day: 'Thu', dayLabel: 'Thursday' },
  { amount: { currency: 'USD', minorUnits: 22_300 }, day: 'Fri', dayLabel: 'Friday' },
  { amount: { currency: 'USD', minorUnits: 9_600 }, day: 'Sat', dayLabel: 'Saturday' },
  { amount: { currency: 'USD', minorUnits: 11_760 }, day: 'Sun', dayLabel: 'Sunday' },
];

export const recentTransactions: DashboardTransaction[] = [
  { id: '1', title: 'Whole Foods Market', category: 'Groceries', amount: { currency: 'USD', minorUnits: -8_420 }, occurredAt: '2026-08-25T14:45:00-03:00', occurredAtLabel: 'Today, 2:45 PM', icon: ForkKnifeIcon, tone: 'orange' },
  { id: '2', title: 'Uber Ride', category: 'Transport', amount: { currency: 'USD', minorUnits: -2_450 }, occurredAt: '2026-08-24T17:20:00-03:00', occurredAtLabel: 'Yesterday', icon: CarIcon, tone: 'blue' },
  { id: '3', title: 'Salary Deposit', category: 'Income', amount: { currency: 'USD', minorUnits: 420_000 }, occurredAt: '2026-08-15T09:00:00-03:00', occurredAtLabel: 'Aug 15', icon: MoneyIcon, tone: 'green' },
  { id: '4', title: 'Apple Store', category: 'Shopping', amount: { currency: 'USD', minorUnits: -19_900 }, occurredAt: '2026-08-12T11:30:00-03:00', occurredAtLabel: 'Aug 12', icon: ShoppingBagIcon, tone: 'purple' },
];

export const dashboardPreviewState: DashboardScreenState = {
  connection: 'online',
  data: {
    recentTransactions,
    summary: dashboardSummary,
    updatedAt: '2026-08-25T15:00:00-03:00',
    updatedAtLabel: 'Today, 3:00 PM',
    weeklySpending,
  },
  freshness: 'fresh',
  privacy: 'visible',
  status: 'ready',
};
