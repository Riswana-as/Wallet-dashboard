import { useMemo, useState } from 'react';
import { Badge } from '../ui/Badge.jsx';
import { Card } from '../ui/Card.jsx';
import { formatCurrency, formatDateTime } from '../../utils/formatters.js';
import { useWalletContext } from '../../context/WalletContext.jsx';

const filters = [
  { key: 'all', label: 'All activity' },
  { key: 'deposit', label: 'Deposits' },
  { key: 'withdraw', label: 'Withdrawals' },
];

function txTitle(tx) {
  if (tx.note && String(tx.note).trim()) return tx.note;
  return tx.type === 'deposit'
    ? `Deposit to ${tx.wallet_name || 'wallet'}`
    : `Withdrawal from ${tx.wallet_name || 'wallet'}`;
}

export function TransactionHistory() {
  const { transactions } = useWalletContext();
  const { items, loading, setParams } = transactions;
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleItems = useMemo(() => items, [items]);

  const applyFilter = (filterKey) => {
    setActiveFilter(filterKey);
    setParams((current) => ({
      ...current,
      type: filterKey === 'all' ? undefined : filterKey,
    }));
  };

  return (
    <Card className="flex min-h-[420px] flex-col">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Activity</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">Transaction history</h3>
          <p className="mt-1 text-sm text-slate-300">Recent wallet funding and withdrawal events with status tracking.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => applyFilter(filter.key)}
              className={`rounded-full px-3 py-2 text-xs font-semibold transition ${
                activeFilter === filter.key
                  ? 'bg-emerald-400 text-slate-950'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-white/8">
        {loading ? (
          <div className="space-y-4 py-2">
            {[1, 2, 3, 4].map((k) => (
              <div key={k} className="flex animate-pulse justify-between gap-4 py-3">
                <div className="space-y-2">
                  <div className="h-4 w-40 rounded bg-white/10" />
                  <div className="h-3 w-28 rounded bg-white/10" />
                  <div className="h-3 w-48 rounded bg-white/10" />
                </div>
                <div className="h-6 w-16 shrink-0 rounded-full bg-white/10" />
              </div>
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-400">No transactions found for this filter.</p>
        ) : (
          visibleItems.map((tx) => {
            const amount = Math.abs(Number(tx.amount));
            const amountStr =
              tx.type === 'deposit'
                ? `+${formatCurrency(amount, tx.currency)}`
                : `-${formatCurrency(amount, tx.currency)}`;

            return (
              <div key={tx.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{txTitle(tx)}</p>
                  <p className={`mt-1 font-mono text-sm ${tx.type === 'deposit' ? 'text-emerald-300' : 'text-white'}`}>
                    {amountStr}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{formatDateTime(tx.created_at)}</p>
                </div>
                <div className="shrink-0 self-start sm:self-center">
                  <Badge status={tx.status} />
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
