import type { InvestmentsSnapshot } from '../model/investments.types';

export const investmentsSnapshot: InvestmentsSnapshot = {
  asOf: '2026-08-25T14:45:00-03:00',
  currency: 'USD',
  delayMinutes: 15,
  source: 'Demonstration data',
  portfolioValue: { currency: 'USD', minorUnits: 12459280 },
  periodChangeBasisPoints: 520,
  allocations: [
    { id: 'stocks', kind: 'stocks', label: 'Stocks & ETFs', percentage: 65, value: { currency: 'USD', minorUnits: 8098532 } },
    { id: 'crypto', kind: 'crypto', label: 'Cryptocurrency', percentage: 15, value: { currency: 'USD', minorUnits: 1868892 } },
    { id: 'cash', kind: 'cash', label: 'Cash & Savings', percentage: 20, value: { currency: 'USD', minorUnits: 2491856 } },
  ],
  quotes: [
    { symbol: 'AAPL', company: 'Apple Inc.', price: { currency: 'USD', minorUnits: 17825 }, changeBasisPoints: 124, direction: 'up' },
    { symbol: 'MSFT', company: 'Microsoft Corp.', price: { currency: 'USD', minorUnits: 33258 }, changeBasisPoints: 85, direction: 'up' },
    { symbol: 'TSLA', company: 'Tesla Inc.', price: { currency: 'USD', minorUnits: 21210 }, changeBasisPoints: -245, direction: 'down' },
  ],
};
