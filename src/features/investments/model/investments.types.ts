import type { Money } from '@/shared/money';

export type AllocationKind = 'stocks' | 'crypto' | 'cash';

export type AssetAllocation = {
  id: string;
  kind: AllocationKind;
  label: string;
  percentage: number;
  value: Money;
};

export type MarketQuote = {
  symbol: string;
  company: string;
  price: Money;
  changeBasisPoints: number;
  direction: 'up' | 'down';
};

export type InvestmentsSnapshot = {
  asOf: string;
  currency: string;
  delayMinutes: number;
  source: string;
  portfolioValue: Money;
  periodChangeBasisPoints: number;
  allocations: AssetAllocation[];
  quotes: MarketQuote[];
};

export type InvestmentsScreenState =
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'error'; message: string }
  | { status: 'privacy' }
  | { status: 'ready'; snapshot: InvestmentsSnapshot }
  | { status: 'offline'; snapshot: InvestmentsSnapshot }
  | { status: 'stale'; snapshot: InvestmentsSnapshot };
