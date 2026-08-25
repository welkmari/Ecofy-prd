import type { InvestmentsSnapshot } from '../model/investments.types';

export const investmentsSnapshot: InvestmentsSnapshot = {
  portfolioValueLabel: '$124,592.80',
  periodChangeLabel: '+5.2%',
  allocations: [
    { id: 'stocks', kind: 'stocks', label: 'Stocks & ETFs', percentage: 65, valueLabel: '$80,985.32' },
    { id: 'crypto', kind: 'crypto', label: 'Cryptocurrency', percentage: 15, valueLabel: '$18,688.92' },
    { id: 'cash', kind: 'cash', label: 'Cash & Savings', percentage: 20, valueLabel: '$24,918.56' },
  ],
  quotes: [
    { symbol: 'AAPL', company: 'Apple Inc.', priceLabel: '$178.25', changeLabel: '+1.24%', direction: 'up' },
    { symbol: 'MSFT', company: 'Microsoft Corp.', priceLabel: '$332.58', changeLabel: '+0.85%', direction: 'up' },
    { symbol: 'TSLA', company: 'Tesla Inc.', priceLabel: '$212.10', changeLabel: '-2.45%', direction: 'down' },
  ],
};
