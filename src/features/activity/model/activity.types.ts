import type { Icon } from 'phosphor-react-native';

import type { Money } from '@/shared/money';

export type ActivityTransactionTone = 'blue' | 'green' | 'red' | 'slate';
export type ActivityTransactionStatus = 'completed' | 'pending';

export type ActivityTransaction = {
  accountId: string;
  id: string;
  title: string;
  category: string;
  amount: Money;
  occurredAt: string;
  status: ActivityTransactionStatus;
  tone: ActivityTransactionTone;
  icon: Icon;
};

export type ActivityTransactionGroup = {
  id: string;
  periodStartAt: string;
  transactions: ActivityTransaction[];
};

export type AccountFilter = {
  id: string;
  label: string;
};

export type ActivityScreenState =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'error'; message: string }
  | { status: 'privacy' }
  | { status: 'ready'; groups: ActivityTransactionGroup[] }
  | { status: 'offline'; asOf: string; groups: ActivityTransactionGroup[] }
  | { status: 'stale'; asOf: string; groups: ActivityTransactionGroup[] };
