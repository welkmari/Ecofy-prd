import { CarIcon } from 'phosphor-react-native/src/icons/Car';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';
import { MoneyIcon } from 'phosphor-react-native/src/icons/Money';
import { ShoppingBagIcon } from 'phosphor-react-native/src/icons/ShoppingBag';

import type { DashboardTransaction, WeeklySpend } from '../model/dashboard.types';

export const weeklySpending: WeeklySpend[] = [
  { day: 'S', value: 34 }, { day: 'T', value: 58 }, { day: 'Q', value: 88 },
  { day: 'Q', value: 46 }, { day: 'S', value: 68 }, { day: 'S', value: 39 }, { day: 'D', value: 52 },
];

export const recentTransactions: DashboardTransaction[] = [
  { id: '1', title: 'Whole Foods Market', category: 'Groceries', amount: '-$84.20', occurredAt: 'Today, 2:45 PM', icon: ForkKnifeIcon, tone: 'orange' },
  { id: '2', title: 'Uber Ride', category: 'Transport', amount: '-$24.50', occurredAt: 'Yesterday', icon: CarIcon, tone: 'blue' },
  { id: '3', title: 'Salary Deposit', category: 'Income', amount: '+$4,200.00', occurredAt: 'Oct 15', icon: MoneyIcon, tone: 'green' },
  { id: '4', title: 'Apple Store', category: 'Shopping', amount: '-$199.00', occurredAt: 'Oct 12', icon: ShoppingBagIcon, tone: 'purple' },
];
