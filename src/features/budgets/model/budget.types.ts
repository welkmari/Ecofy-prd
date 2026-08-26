import type { Money } from '@/shared/money';

export type BudgetCategoryTone = 'primary' | 'success' | 'danger';

export type BudgetCategory = {
  id: string;
  name: string;
  icon: 'food' | 'transport' | 'utilities' | 'entertainment';
  spent: Money;
  limit: Money;
  tone: BudgetCategoryTone;
};

export type BudgetSnapshot = {
  asOf: string;
  categories: BudgetCategory[];
  periodEndsAt: string;
  periodStartsAt: string;
  projectedSavings: Money;
  projectedUnderBudgetPercentage: number;
};

export type BudgetsScreenState =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'error'; message: string }
  | { status: 'privacy' }
  | { status: 'ready'; snapshot: BudgetSnapshot }
  | { status: 'offline'; snapshot: BudgetSnapshot }
  | { status: 'stale'; snapshot: BudgetSnapshot };
