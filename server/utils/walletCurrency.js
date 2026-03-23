/**
 * Wallet balances are stored in the wallet's native currency.
 * Reject requests that try to post a different currency than the wallet's.
 */
export function assertCurrencyMatchesWallet(wallet, currency) {
  const walletCode = (wallet.currency || 'USD').toUpperCase();
  const requested =
    currency == null || String(currency).trim() === ''
      ? walletCode
      : String(currency).toUpperCase();

  if (requested !== walletCode) {
    const err = new Error(
      `Currency must match this wallet (${walletCode}). Use the wallet currency for the amount.`
    );
    err.statusCode = 400;
    throw err;
  }
  return walletCode;
}
