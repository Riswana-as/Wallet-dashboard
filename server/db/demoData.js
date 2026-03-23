import db from './database.js';

function clearData() {
  db.exec(`
    DELETE FROM transactions;
    DELETE FROM bank_accounts;
    DELETE FROM wallets;
    DELETE FROM chart_snapshots;
    DELETE FROM dashboard_stats;
  `);
}

export function seedDemoData({ reset = false } = {}) {
  if (reset) {
    clearData();
  }

  const hasWallets = db.prepare('SELECT COUNT(*) AS count FROM wallets').get();
  if ((hasWallets?.count ?? 0) > 0) {
    return false;
  }

  const insertWallet = db.prepare(
    `INSERT INTO wallets (name, balance, currency, balance_change_1h, updated_at)
     VALUES (?, ?, ?, ?, datetime('now'))`
  );

  const wallets = [
    ['Wallet A', 10000, 'USD', 125],
    ['Wallet B', 5000, 'USD', 125],
    ['Wallet C', 5000, 'EUR', 125],
    ['Barclays Bank', 5000, 'GBP', 125],
  ];

  const walletIds = [];
  for (const w of wallets) {
    const r = insertWallet.run(w[0], w[1], w[2], w[3]);
    walletIds.push(Number(r.lastInsertRowid));
  }

  db.prepare(
    `INSERT INTO dashboard_stats (
      id, month_change_percent, referral_usd, referral_change_percent, bonus_usd, bonus_change_percent
    ) VALUES (1, 20.1, 2362, 20.1, 2362, 20.1)`
  ).run();

  const insertBank = db.prepare(
    `INSERT INTO bank_accounts (bank_name, account_number, holder_name, balance, balance_change_1h)
     VALUES (?, ?, ?, ?, ?)`
  );

  const banks = [
    ['Citi Bank', '****4521', 'Alicia Koch', 5_000_000, 125],
    ['Barclays Bank', '****8832', 'Alicia Koch', 120_353, 125],
    ['Axis Bank', '****1102', 'Alicia Koch', 110_353, 125],
    ['Barclays Bank', '****9921', 'Alicia Koch', 110_353, 125],
  ];
  for (const b of banks) {
    insertBank.run(b[0], b[1], b[2], b[3], b[4]);
  }

  const insertTx = db.prepare(
    `INSERT INTO transactions (wallet_id, type, amount, currency, note, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  );

  const txRows = [
    [walletIds[0], 'deposit', 21282, 'GBP', 'Added to Wallet 1', 'success', '2025-05-23 14:32:00'],
    [walletIds[1], 'withdrawal', 15750, 'USD', 'Withdrawn', 'success', '2025-06-12 09:15:00'],
    [walletIds[1], 'deposit', 7500, 'EUR', 'Added to Wallet 2', 'success', '2025-07-03 11:45:00'],
    [walletIds[2], 'withdrawal', 3200, 'USD', 'Withdrawn', 'pending', '2025-07-18 16:20:00'],
  ];

  for (const t of txRows) {
    insertTx.run(t[0], t[1], t[2], t[3], t[4], t[5], t[6]);
  }

  const insertChart = db.prepare(
    `INSERT INTO chart_snapshots (snapshot_date, total_balance) VALUES (?, ?)`
  );

  const chartPoints = [
    ['2025-04-09', 28000],
    ['2025-04-23', 30500],
    ['2025-05-07', 32200],
    ['2025-05-21', 36800],
    ['2025-06-04', 40100],
    ['2025-06-18', 42800],
    ['2025-06-30', 45231.89],
  ];
  for (const c of chartPoints) {
    insertChart.run(c[0], c[1]);
  }

  return true;
}
