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

export const activityTransactionGroups: ActivityTransactionGroup[] = [
  {
    id: 'today',
    label: 'TODAY',
    transactions: [
      {
        id: 'whole-foods',
        title: 'Whole Foods Market',
        category: 'Groceries',
        amount: '-$142.50',
        status: 'completed',
        tone: 'blue',
        icon: ForkKnifeIcon,
      },
      {
        id: 'uber',
        title: 'Uber Ride',
        category: 'Transport',
        amount: '-$24.00',
        status: 'pending',
        tone: 'red',
        icon: CarIcon,
      },
    ],
  },
  {
    id: 'yesterday',
    label: 'YESTERDAY',
    transactions: [
      {
        id: 'payroll',
        title: 'Acme Corp Payroll',
        category: 'Income',
        amount: '+$4,250.00',
        positive: true,
        status: 'completed',
        tone: 'green',
        icon: CreditCardIcon,
      },
      {
        id: 'netflix',
        title: 'Netflix Subscription',
        category: 'Entertainment',
        amount: '-$15.99',
        status: 'completed',
        tone: 'slate',
        icon: FilmSlateIcon,
      },
    ],
  },
];
