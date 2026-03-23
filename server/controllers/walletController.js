import db from '../db/database.js';
import { balanceToUsd } from '../utils/currency.js';
import { assertCurrencyMatchesWallet } from '../utils/walletCurrency.js';

function rowWallet(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    balance: row.balance,
    currency: row.currency,
    balance_change_1h: row.balance_change_1h ?? 0,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export function getWallets(req, res, next) {
  try {
    const rows = db.prepare('SELECT * FROM wallets ORDER BY id ASC').all();
    res.json(rows.map(rowWallet));
  } catch (e) {
    next(e);
  }
}

export function getWalletById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const row = db.prepare('SELECT * FROM wallets WHERE id = ?').get(id);
    if (!row) {
      const err = new Error('Wallet not found');
      err.statusCode = 404;
      throw err;
    }
    res.json(rowWallet(row));
  } catch (e) {
    next(e);
  }
}

export function getDashboard(req, res, next) {
  try {
    const wallets = db.prepare('SELECT * FROM wallets').all();
    let totalUsd = 0;
    for (const w of wallets) {
      totalUsd += balanceToUsd(w.balance, w.currency);
    }

    const stats = db.prepare('SELECT * FROM dashboard_stats WHERE id = 1').get();
    const monthChangePercent = stats?.month_change_percent ?? 0;
    const referralUsd = stats?.referral_usd ?? 0;
    const referralChangePercent = stats?.referral_change_percent ?? 0;
    const bonusUsd = stats?.bonus_usd ?? 0;
    const bonusChangePercent = stats?.bonus_change_percent ?? 0;

    res.json({
      total_balance_usd: Math.round(totalUsd * 100) / 100,
      month_change_percent: monthChangePercent,
      referral: {
        amount_usd: referralUsd,
        change_percent: referralChangePercent,
      },
      bonus: {
        amount_usd: bonusUsd,
        change_percent: bonusChangePercent,
      },
    });
  } catch (e) {
    next(e);
  }
}

export function getChartData(req, res, next) {
  try {
    const rows = db
      .prepare('SELECT snapshot_date AS date, total_balance AS balance FROM chart_snapshots ORDER BY snapshot_date ASC')
      .all();
    res.json(rows);
  } catch (e) {
    next(e);
  }
}

export function deposit(req, res, next) {
  try {
    const { wallet_id: walletId, amount, currency, note } = req.body;
    const wid = Number(walletId);
    const amt = Number(amount);
    if (!wid || Number.isNaN(amt) || amt <= 0) {
      const err = new Error('Invalid wallet_id or amount');
      err.statusCode = 400;
      throw err;
    }

    const wallet = db.prepare('SELECT * FROM wallets WHERE id = ?').get(wid);
    if (!wallet) {
      const err = new Error('Wallet not found');
      err.statusCode = 404;
      throw err;
    }

    const cur = assertCurrencyMatchesWallet(wallet, currency);
    const newBalance = wallet.balance + amt;

    const update = db.transaction(() => {
      db.prepare(`UPDATE wallets SET balance = ?, updated_at = datetime('now') WHERE id = ?`).run(
        newBalance,
        wid
      );

      const info = db
        .prepare(
          `INSERT INTO transactions (wallet_id, type, amount, currency, note, status)
           VALUES (?, 'deposit', ?, ?, ?, 'success')`
        )
        .run(wid, amt, cur, note || null);

      return info.lastInsertRowid;
    });

    const transactionId = update();

    res.json({
      success: true,
      new_balance: Math.round(newBalance * 100) / 100,
      transaction_id: Number(transactionId),
    });
  } catch (e) {
    next(e);
  }
}

export function withdraw(req, res, next) {
  try {
    const { wallet_id: walletId, amount, currency, note } = req.body;
    const wid = Number(walletId);
    const amt = Number(amount);
    if (!wid || Number.isNaN(amt) || amt <= 0) {
      const err = new Error('Invalid wallet_id or amount');
      err.statusCode = 400;
      throw err;
    }

    const wallet = db.prepare('SELECT * FROM wallets WHERE id = ?').get(wid);
    if (!wallet) {
      const err = new Error('Wallet not found');
      err.statusCode = 404;
      throw err;
    }

    const cur = assertCurrencyMatchesWallet(wallet, currency);

    if (wallet.balance < amt) {
      const err = new Error('Insufficient funds');
      err.statusCode = 400;
      throw err;
    }

    const newBalance = wallet.balance - amt;

    const update = db.transaction(() => {
      db.prepare(`UPDATE wallets SET balance = ?, updated_at = datetime('now') WHERE id = ?`).run(
        newBalance,
        wid
      );

      const info = db
        .prepare(
          `INSERT INTO transactions (wallet_id, type, amount, currency, note, status)
           VALUES (?, 'withdrawal', ?, ?, ?, 'success')`
        )
        .run(wid, amt, cur, note || null);

      return info.lastInsertRowid;
    });

    const transactionId = update();

    res.json({
      success: true,
      new_balance: Math.round(newBalance * 100) / 100,
      transaction_id: Number(transactionId),
    });
  } catch (e) {
    next(e);
  }
}
