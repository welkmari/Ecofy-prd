export type AllocationKind = 'stocks' | 'crypto' | 'cash';

export type AssetAllocation = {
  id: string;
  kind: AllocationKind;
  label: string;
  percentage: number;
  valueLabel: string;
};

export type MarketQuote = {
  symbol: string;
  company: string;
  priceLabel: string;
  changeLabel: string;
  direction: 'up' | 'down';
};

export type InvestmentsSnapshot = {
  portfolioValueLabel: string;
  periodChangeLabel: string;
  allocations: AssetAllocation[];
  quotes: MarketQuote[];
};
