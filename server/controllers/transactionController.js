import db from '../db/database.js';

function rowTransaction(row) {
  return {
    id: row.id,
    wallet_id: row.wallet_id,
    wallet_name: row.wallet_name,
    type: row.type,
    amount: row.amount,
    currency: row.currency,
    note: row.note,
    status: row.status,
    created_at: row.created_at,
  };
}

export function getTransactions(req, res, next) {
  try {
    const limit = Math.min(Number(req.query.limit) || 20, 100);
    const offset = Number(req.query.offset) || 0;
    const type = req.query.type;

    let sql = `
      SELECT t.*, w.name AS wallet_name
      FROM transactions t
      LEFT JOIN wallets w ON w.id = t.wallet_id
      WHERE 1=1
    `;
    const params = [];

    if (type === 'deposit' || type === 'withdrawal') {
      sql += ' AND t.type = ?';
      params.push(type);
    }

    sql += ' ORDER BY t.created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const rows = db.prepare(sql).all(...params);
    res.json(rows.map(rowTransaction));
  } catch (e) {
    next(e);
  }
}

export function getTransactionById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const row = db
      .prepare(
        `SELECT t.*, w.name AS wallet_name
         FROM transactions t
         LEFT JOIN wallets w ON w.id = t.wallet_id
         WHERE t.id = ?`
      )
      .get(id);

    if (!row) {
      const err = new Error('Transaction not found');
      err.statusCode = 404;
      throw err;
    }

    res.json(rowTransaction(row));
  } catch (e) {
    next(e);
  }
}
