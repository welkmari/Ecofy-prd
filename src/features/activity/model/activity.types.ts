import type { Icon } from 'phosphor-react-native';

export type ActivityTransactionTone = 'blue' | 'green' | 'red' | 'slate';
export type ActivityTransactionStatus = 'completed' | 'pending';

export type ActivityTransaction = {
  id: string;
  title: string;
  category: string;
  amount: string;
  positive?: boolean;
  status: ActivityTransactionStatus;
  tone: ActivityTransactionTone;
  icon: Icon;
};

export type ActivityTransactionGroup = {
  id: string;
  label: string;
  transactions: ActivityTransaction[];
};

export type AccountFilter = {
  id: string;
  label: string;
};
