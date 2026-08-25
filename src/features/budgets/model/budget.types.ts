export type BudgetCategoryTone = 'primary' | 'success' | 'danger';

export type BudgetCategory = {
  id: string;
  name: string;
  icon: 'food' | 'transport' | 'utilities' | 'entertainment';
  spentCents: number;
  limitCents: number;
  remainingDays: number;
  tone: BudgetCategoryTone;
};
