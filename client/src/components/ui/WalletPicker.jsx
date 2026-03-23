import { formatCurrency } from '../../utils/formatters.js';

export function WalletPicker({ wallets, value, onChange, disabled, loading }) {
  if (loading) {
    return (
      <div className="space-y-2" aria-busy="true" aria-label="Loading wallets">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-[78px] animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
    );
  }

  if (!wallets.length) {
    return (
      <p className="rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-6 text-center text-sm leading-relaxed text-slate-300">
        No wallets found. Start the API on port 5000 and seed the database before retrying.
      </p>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Select wallet"
      className="max-h-[min(52vh,320px)] space-y-2 overflow-y-auto pr-1"
    >
      {wallets.map((wallet) => {
        const selected = String(wallet.id) === String(value);
        return (
          <button
            key={wallet.id}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onChange(String(wallet.id))}
            className={[
              'flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-4 text-left transition',
              selected
                ? 'border-emerald-400/40 bg-emerald-400/10 shadow-[inset_0_0_0_1px_rgba(52,211,153,0.2)]'
                : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]',
              'disabled:cursor-not-allowed disabled:opacity-50',
            ].join(' ')}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">{wallet.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">
                {wallet.currency} wallet
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono text-sm font-semibold tabular-nums tracking-tight text-white">
                {formatCurrency(wallet.balance, wallet.currency)}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
