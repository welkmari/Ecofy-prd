import { CarIcon } from 'phosphor-react-native/src/icons/Car';
import { CreditCardIcon } from 'phosphor-react-native/src/icons/CreditCard';
import { FilmSlateIcon } from 'phosphor-react-native/src/icons/FilmSlate';
import { ForkKnifeIcon } from 'phosphor-react-native/src/icons/ForkKnife';

import type { AccountFilter, ActivityTransactionGroup } from '../model/activity.types';

export const accountFilters: AccountFilter[] = [
  { id: 'all', label: 'All Accounts' },
  { id: 'checking', label: 'Checking ••••4829' },
  { id: 'credit', label: 'Credit ••••8912' },
];

export const activityReferenceTimestamp = '2026-08-25T15:00:00-03:00';

export const activityTransactionGroups: ActivityTransactionGroup[] = [
  {
    id: 'today',
    periodStartAt: '2026-08-25T00:00:00-03:00',
    transactions: [
      {
        accountId: 'checking',
        id: 'whole-foods',
        title: 'Whole Foods Market',
        category: 'Groceries',
        amount: { currency: 'USD', minorUnits: -14250 },
        occurredAt: '2026-08-25T12:42:00-03:00',
        status: 'completed',
        tone: 'blue',
        icon: ForkKnifeIcon,
      },
      {
        accountId: 'checking',
        id: 'uber',
        title: 'Uber Ride',
        category: 'Transport',
        amount: { currency: 'USD', minorUnits: -2400 },
        occurredAt: '2026-08-25T09:18:00-03:00',
        status: 'pending',
        tone: 'red',
        icon: CarIcon,
      },
    ],
  },
  {
    id: 'yesterday',
    periodStartAt: '2026-08-24T00:00:00-03:00',
    transactions: [
      {
        accountId: 'checking',
        id: 'payroll',
        title: 'Acme Corp Payroll',
        category: 'Income',
        amount: { currency: 'USD', minorUnits: 425000 },
        occurredAt: '2026-08-24T08:00:00-03:00',
        status: 'completed',
        tone: 'green',
        icon: CreditCardIcon,
      },
      {
        accountId: 'credit',
        id: 'netflix',
        title: 'Netflix Subscription',
        category: 'Entertainment',
        amount: { currency: 'USD', minorUnits: -1599 },
        occurredAt: '2026-08-24T20:15:00-03:00',
        status: 'completed',
        tone: 'slate',
        icon: FilmSlateIcon,
      },
    ],
  },
];
