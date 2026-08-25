export type Money = Readonly<{
  currency: string;
  minorUnits: number;
}>;

export function formatMoney(
  money: Money,
  locale: string,
  options: Omit<Intl.NumberFormatOptions, 'currency' | 'style'> = {},
) {
  return new Intl.NumberFormat(locale, {
    currency: money.currency,
    style: 'currency',
    ...options,
  }).format(money.minorUnits / 100);
}

export function subtractMoney(minuend: Money, subtrahend: Money): Money {
  if (minuend.currency !== subtrahend.currency) {
    throw new Error('Cannot subtract monetary values in different currencies.');
  }

  return {
    currency: minuend.currency,
    minorUnits: minuend.minorUnits - subtrahend.minorUnits,
  };
}
