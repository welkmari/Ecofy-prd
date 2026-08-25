import type { CardPurchase, PaymentCard } from '../model/cards.types';

export const paymentCard: PaymentCard = {
  network: 'mastercard',
  productName: 'PLATINUM REWARDS',
  institution: 'FinanceHub Bank',
  lastFour: '4289',
  cardholderName: 'Alex Thompson',
  validThrough: '12/28',
};

export const creditLimit = { availableCents: 575000, limitCents: 1000000, usedCents: 425000 } as const;

export const recentPurchases: CardPurchase[] = [
  { id: 'whole-foods', merchant: 'Whole Foods Market', category: 'Groceries', dateLabel: 'Today', amountCents: 8420, icon: 'food' },
  { id: 'shell', merchant: 'Shell Station', category: 'Transport', dateLabel: 'Yesterday', amountCents: 4500, icon: 'fuel' },
  { id: 'apple', merchant: 'Apple Store', category: 'Electronics', dateLabel: 'Oct 24', amountCents: 129900, icon: 'shopping' },
  { id: 'netflix', merchant: 'Netflix', category: 'Subscription', dateLabel: 'Oct 22', amountCents: 1599, icon: 'subscription' },
];
