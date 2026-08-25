import type { BudgetSnapshot } from '../model/budget.types';

export const budgetSnapshot: BudgetSnapshot = {
  asOf: '2023-10-19T12:00:00-03:00',
  categories: [
    { id: 'food', name: 'Food & Dining', icon: 'food', spent: { currency: 'USD', minorUnits: 56000 }, limit: { currency: 'USD', minorUnits: 80000 }, tone: 'primary' },
    { id: 'transport', name: 'Transport', icon: 'transport', spent: { currency: 'USD', minorUnits: 9000 }, limit: { currency: 'USD', minorUnits: 30000 }, tone: 'success' },
    { id: 'utilities', name: 'Utilities', icon: 'utilities', spent: { currency: 'USD', minorUnits: 19000 }, limit: { currency: 'USD', minorUnits: 20000 }, tone: 'danger' },
    { id: 'entertainment', name: 'Entertainment', icon: 'entertainment', spent: { currency: 'USD', minorUnits: 6750 }, limit: { currency: 'USD', minorUnits: 15000 }, tone: 'primary' },
  ],
  periodEndsAt: '2023-10-31T23:59:59-03:00',
  periodStartsAt: '2023-10-01T00:00:00-03:00',
  projectedSavings: { currency: 'USD', minorUnits: 20000 },
  projectedUnderBudgetPercentage: 15,
};
