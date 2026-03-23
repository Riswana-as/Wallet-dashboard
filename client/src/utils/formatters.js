const currencyFmtCache = new Map();

export function formatCurrency(amount, currency = 'USD', options = {}) {
  const code = (currency || 'USD').toUpperCase();
  if (!currencyFmtCache.has(code)) {
    currencyFmtCache.set(
      code,
      new Intl.NumberFormat(undefined, {
        style: 'currency',
        currency: code,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
        ...options,
      })
    );
  }
  return currencyFmtCache.get(code).format(Number(amount));
}

export function formatNumber(amount, maximumFractionDigits = 2) {
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits,
    minimumFractionDigits: 0,
  }).format(Number(amount));
}

const dateTimeFmt = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

export function formatDateTime(isoString) {
  if (!isoString) return '';
  const raw = String(isoString);
  const normalized = raw.includes('T') ? raw : raw.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return raw;
  return dateTimeFmt.format(d);
}

const chartDateFmt = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
});

export function formatChartAxisDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return chartDateFmt.format(d);
}
