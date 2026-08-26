import type { Money } from '@/shared/money';

export type CardPurchaseIcon = 'food' | 'fuel' | 'shopping' | 'subscription';

export type CardPurchase = {
  id: string;
  merchant: string;
  category: string;
  occurredAt: string;
  amount: Money;
  icon: CardPurchaseIcon;
};

export type PaymentCard = {
  network: 'mastercard';
  productName: string;
  institution: string;
  lastFour: string;
  cardholderName: string;
  validThroughMonth: number;
  validThroughYear: number;
};

export type CreditLimitSnapshot = {
  available: Money;
  limit: Money;
  used: Money;
};

export type CardsSnapshot = {
  asOf: string;
  card: PaymentCard;
  creditLimit: CreditLimitSnapshot;
  purchases: CardPurchase[];
};

export type CardsScreenState =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'error'; message: string }
  | { status: 'privacy' }
  | { status: 'ready'; snapshot: CardsSnapshot }
  | { status: 'offline'; snapshot: CardsSnapshot }
  | { status: 'stale'; snapshot: CardsSnapshot };
