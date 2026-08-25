import type { CardsSnapshot } from '../model/cards.types';

export const cardsSnapshot: CardsSnapshot = {
  asOf: '2026-08-25T15:00:00-03:00',
  card: {
    network: 'mastercard',
    productName: 'PLATINUM REWARDS',
    institution: 'FinanceHub Bank',
    lastFour: '4289',
    cardholderName: 'Alex Thompson',
    validThroughMonth: 12,
    validThroughYear: 2028,
  },
  creditLimit: {
    available: { currency: 'USD', minorUnits: 575000 },
    limit: { currency: 'USD', minorUnits: 1000000 },
    used: { currency: 'USD', minorUnits: 425000 },
  },
  purchases: [
    { id: 'whole-foods', merchant: 'Whole Foods Market', category: 'Groceries', occurredAt: '2026-08-25T12:42:00-03:00', amount: { currency: 'USD', minorUnits: -8420 }, icon: 'food' },
    { id: 'shell', merchant: 'Shell Station', category: 'Transport', occurredAt: '2026-08-24T18:20:00-03:00', amount: { currency: 'USD', minorUnits: -4500 }, icon: 'fuel' },
    { id: 'apple', merchant: 'Apple Store', category: 'Electronics', occurredAt: '2026-08-23T14:10:00-03:00', amount: { currency: 'USD', minorUnits: -129900 }, icon: 'shopping' },
    { id: 'netflix', merchant: 'Netflix', category: 'Subscription', occurredAt: '2026-08-22T08:00:00-03:00', amount: { currency: 'USD', minorUnits: -1599 }, icon: 'subscription' },
  ],
};
