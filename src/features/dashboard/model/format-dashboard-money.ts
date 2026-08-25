import type { Money } from './dashboard.types';

const formatters = new Map<string, Intl.NumberFormat>();

export function formatDashboardMoney(money: Money, showSign = false) {
  const cacheKey = `${money.currency}:${showSign}`;
  let formatter = formatters.get(cacheKey);

  if (!formatter) {
    formatter = new Intl.NumberFormat('en-US', {
      currency: money.currency,
      currencyDisplay: 'symbol',
      signDisplay: showSign ? 'exceptZero' : 'auto',
      style: 'currency',
    });
    formatters.set(cacheKey, formatter);
  }

  return formatter.format(money.minorUnits / 100);
}
