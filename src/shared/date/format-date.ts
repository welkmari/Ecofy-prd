type DateFormatOptions = Intl.DateTimeFormatOptions & { timeZone: string };

export function formatDate(timestamp: string, locale: string, options: DateFormatOptions) {
  return new Intl.DateTimeFormat(locale, options).format(new Date(timestamp));
}

export function formatRelativeDate(
  timestamp: string,
  referenceTimestamp: string,
  locale: string,
  timeZone: string,
) {
  const dayKey = (value: string) => formatDate(value, 'en-CA', {
    day: '2-digit',
    month: '2-digit',
    timeZone,
    year: 'numeric',
  });
  const current = new Date(referenceTimestamp);
  const previous = new Date(current);
  previous.setUTCDate(previous.getUTCDate() - 1);
  const valueKey = dayKey(timestamp);

  if (valueKey === dayKey(referenceTimestamp)) return 'Today';
  if (valueKey === dayKey(previous.toISOString())) return 'Yesterday';

  return formatDate(timestamp, locale, { day: 'numeric', month: 'short', timeZone });
}
