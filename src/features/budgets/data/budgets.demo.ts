import type { BudgetCategory } from '../model/budget.types';

export const budgetCategories: BudgetCategory[] = [
  { id: 'food', name: 'Food & Dining', icon: 'food', spentCents: 56000, limitCents: 80000, remainingDays: 12, tone: 'primary' },
  { id: 'transport', name: 'Transport', icon: 'transport', spentCents: 9000, limitCents: 30000, remainingDays: 12, tone: 'success' },
  { id: 'utilities', name: 'Utilities', icon: 'utilities', spentCents: 19000, limitCents: 20000, remainingDays: 12, tone: 'danger' },
  { id: 'entertainment', name: 'Entertainment', icon: 'entertainment', spentCents: 6750, limitCents: 15000, remainingDays: 12, tone: 'primary' },
];
