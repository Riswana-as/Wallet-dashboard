import { formatCurrency } from '../../utils/formatters.js';

export function StatCard({ label, amountUsd, changePercent, loading }) {
  if (loading) {
    return (
      <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-2 h-3 w-24 animate-pulse rounded bg-white/10" />
        <div className="mb-2 h-8 w-32 animate-pulse rounded bg-white/10" />
        <div className="h-3 w-40 animate-pulse rounded bg-white/10" />
      </div>
    );
  }

  const pct = Number(changePercent);
  const tone = pct >= 0 ? 'text-emerald-300' : 'text-rose-300';
  const pctLabel = Number.isFinite(pct)
    ? `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}% month over month`
    : '';

  return (
    <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-white">
        {formatCurrency(amountUsd, 'USD')}
      </p>
      <p className={`mt-1 text-xs ${tone}`}>{pctLabel}</p>
    </div>
  );
}
