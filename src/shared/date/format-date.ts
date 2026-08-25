type DateFormatOptions = Intl.DateTimeFormatOptions & { timeZone: string };

const dateTimeFormatters = new Map<string, Intl.DateTimeFormat>();

function getDateTimeFormatter(locale: string, options: DateFormatOptions) {
  const optionKey = JSON.stringify(Object.entries(options).sort(([left], [right]) => left.localeCompare(right)));
  const key = `${locale}|${optionKey}`;
  const cached = dateTimeFormatters.get(key);
  if (cached) return cached;

  const formatter = new Intl.DateTimeFormat(locale, options);
  dateTimeFormatters.set(key, formatter);
  return formatter;
}

export function formatDate(timestamp: string, locale: string, options: DateFormatOptions) {
  return getDateTimeFormatter(locale, options).format(new Date(timestamp));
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
