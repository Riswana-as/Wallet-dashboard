import { formatCurrency, formatNumber } from '../../utils/formatters.js';
import { useWalletContext } from '../../context/WalletContext.jsx';

function WalletCard({ wallet }) {
  const delta = Number(wallet.balance_change_1h);
  const deltaLabel = Number.isFinite(delta)
    ? `${delta >= 0 ? '+' : '-'}${formatNumber(Math.abs(delta), 0)} in the last hour`
    : 'No recent movement';

  return (
    <article className="min-w-[260px] shrink-0 rounded-[24px] border border-white/10 bg-white/[0.04] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-white">{wallet.name}</h4>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">{wallet.currency}</p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">
          Active
        </span>
      </div>
      <p className="mt-6 font-mono text-3xl font-semibold tracking-tight text-white">
        {formatCurrency(wallet.balance, wallet.currency)}
      </p>
      <p className="mt-2 text-sm text-slate-300">{deltaLabel}</p>
    </article>
  );
}

function SkeletonRow() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {[1, 2, 3].map((k) => (
        <div
          key={k}
          className="min-w-[260px] shrink-0 animate-pulse rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
        >
          <div className="h-4 w-28 rounded bg-white/10" />
          <div className="mt-6 h-9 w-40 rounded bg-white/10" />
          <div className="mt-3 h-4 w-36 rounded bg-white/10" />
        </div>
      ))}
    </div>
  );
}

export function WalletAccounts() {
  const { wallets, loading } = useWalletContext();

  return (
    <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.8),rgba(15,23,42,0.58))] p-5 shadow-[0_24px_60px_rgba(2,6,23,0.28)]">
      <div className="mb-5">
        <p className="eyebrow">Wallet accounts</p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">Currency positions</h3>
        <p className="mt-1 text-sm text-slate-300">Current balances grouped by wallet and native settlement currency.</p>
      </div>

      {loading ? (
        <SkeletonRow />
      ) : wallets.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-white/15 bg-white/[0.03] px-6 py-10 text-center text-sm text-slate-300">
          No wallets available.
        </div>
      ) : (
        <div className="-mx-1 flex gap-4 overflow-x-auto px-1 pb-2 pt-1">
          {wallets.map((wallet) => (
            <WalletCard key={wallet.id} wallet={wallet} />
          ))}
        </div>
      )}
    </section>
  );
}
