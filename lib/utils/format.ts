export function formatCurrencyID(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyIDOrFallback(value: number | null | undefined, fallback = 'N/A') {
  if (typeof value !== 'number') {
    return fallback;
  }

  return formatCurrencyID(value);
}

export function formatWeightGram(value: number | null | undefined, fallback = '-') {
  if (!value || value <= 0) {
    return fallback;
  }

  if (value >= 1000) {
    return `${(value / 1000).toLocaleString('id-ID')} kg`;
  }

  return `${value.toLocaleString('id-ID')} gr`;
}

type FormatDateOptions = {
  withTime?: boolean;
};

export function formatDateID(value: string | Date, options?: FormatDateOptions) {
  const date = value instanceof Date ? value : new Date(value);

  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(options?.withTime && {
      hour: '2-digit',
      minute: '2-digit',
    }),
  }).format(date);
}
