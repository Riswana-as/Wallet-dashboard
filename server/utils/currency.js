/** Fixed demo rates to USD for display totals */
const TO_USD = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
};

export function balanceToUsd(amount, currency) {
  const code = (currency || 'USD').toUpperCase();
  const rate = TO_USD[code] ?? 1;
  return amount * rate;
}

export { TO_USD };
