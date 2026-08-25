export type Money = Readonly<{
  currency: string;
  minorUnits: number;
}>;

const numberFormatters = new Map<string, Intl.NumberFormat>();

function getNumberFormatter(
  locale: string,
  currency: string,
  options: Omit<Intl.NumberFormatOptions, 'currency' | 'style'>,
) {
  const optionKey = JSON.stringify(Object.entries(options).sort(([left], [right]) => left.localeCompare(right)));
  const key = `${locale}|${currency}|${optionKey}`;
  const cached = numberFormatters.get(key);
  if (cached) return cached;

  const formatter = new Intl.NumberFormat(locale, {
    currency,
    style: 'currency',
    ...options,
  });
  numberFormatters.set(key, formatter);
  return formatter;
}

export function formatMoney(
  money: Money,
  locale: string,
  options: Omit<Intl.NumberFormatOptions, 'currency' | 'style'> = {},
) {
  return getNumberFormatter(locale, money.currency, options).format(money.minorUnits / 100);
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
