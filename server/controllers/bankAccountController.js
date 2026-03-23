import db from '../db/database.js';

function rowAccount(row) {
  return {
    id: row.id,
    bank_name: row.bank_name,
    account_number: row.account_number,
    holder_name: row.holder_name,
    balance: row.balance,
    balance_change_1h: row.balance_change_1h ?? 0,
    created_at: row.created_at,
  };
}

export function getBankAccounts(req, res, next) {
  try {
    const rows = db.prepare('SELECT * FROM bank_accounts ORDER BY id ASC').all();
    res.json(rows.map(rowAccount));
  } catch (e) {
    next(e);
  }
}

export function addBankAccount(req, res, next) {
  try {
    const { bank_name, account_number, holder_name, initial_balance } = req.body;
    if (!bank_name || !account_number || !holder_name) {
      const err = new Error('bank_name, account_number, and holder_name are required');
      err.statusCode = 400;
      throw err;
    }
    const bal = initial_balance != null ? Number(initial_balance) : 0;
    if (Number.isNaN(bal) || bal < 0) {
      const err = new Error('Invalid initial_balance');
      err.statusCode = 400;
      throw err;
    }

    const info = db
      .prepare(
        `INSERT INTO bank_accounts (bank_name, account_number, holder_name, balance, balance_change_1h)
         VALUES (?, ?, ?, ?, 0)`
      )
      .run(bank_name, String(account_number), holder_name, bal);

    const account = db.prepare('SELECT * FROM bank_accounts WHERE id = ?').get(info.lastInsertRowid);

    res.status(201).json({
      success: true,
      account: rowAccount(account),
    });
  } catch (e) {
    next(e);
  }
}

export function deleteBankAccount(req, res, next) {
  try {
    const id = Number(req.params.id);
    const result = db.prepare('DELETE FROM bank_accounts WHERE id = ?').run(id);
    if (result.changes === 0) {
      const err = new Error('Bank account not found');
      err.statusCode = 404;
      throw err;
    }
    res.json({ success: true });
  } catch (e) {
    next(e);
  }
}
