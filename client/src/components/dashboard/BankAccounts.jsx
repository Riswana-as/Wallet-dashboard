import { formatCurrency, formatNumber } from '../../utils/formatters.js';
import { useWalletContext } from '../../context/WalletContext.jsx';
import { Button } from '../ui/Button.jsx';

function BankCard({ account, onDelete }) {
  const delta = Number(account.balance_change_1h);
  const deltaLabel = Number.isFinite(delta)
    ? `${delta >= 0 ? '+' : '-'}${formatNumber(Math.abs(delta), 0)} in the last hour`
    : 'No recent movement';

  return (
    <article className="flex min-w-[280px] shrink-0 flex-col rounded-[24px] border border-white/10 bg-white/[0.04] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">{account.bank_name}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-400">Linked bank rail</p>
        </div>
        <Button variant="ghost" className="px-3 py-2 text-xs" onClick={() => onDelete(account)}>
          Remove
        </Button>
      </div>
      <p className="mt-6 font-mono text-3xl font-semibold tracking-tight text-white">
        {formatCurrency(account.balance, 'USD')}
      </p>
      <p className="mt-2 text-sm text-slate-300">{deltaLabel}</p>
      <div className="mt-6 rounded-2xl border border-white/8 bg-slate-950/40 p-4 text-sm text-slate-300">
        <p>Account holder: <span className="font-medium text-white">{account.holder_name}</span></p>
        <p className="mt-2 font-mono text-xs tracking-[0.24em] text-slate-400">
          ...{String(account.account_number).slice(-4)}
        </p>
      </div>
    </article>
  );
}

function SkeletonRow() {
  return (
    <div className="flex gap-4 overflow-hidden">
      {[1, 2, 3].map((k) => (
        <div
          key={k}
          className="min-w-[280px] shrink-0 animate-pulse rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
        >
          <div className="h-4 w-28 rounded bg-white/10" />
          <div className="mt-6 h-9 w-44 rounded bg-white/10" />
          <div className="mt-3 h-4 w-36 rounded bg-white/10" />
          <div className="mt-6 h-20 rounded-2xl bg-white/10" />
        </div>
      ))}
    </div>
  );
}

export function BankAccounts() {
  const { bankAccounts, openAddBank, openDeleteBank } = useWalletContext();
  const { accounts, loading } = bankAccounts;

  return (
    <section className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.8),rgba(15,23,42,0.58))] p-5 shadow-[0_24px_60px_rgba(2,6,23,0.28)]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Bank accounts</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">Associated settlement accounts</h3>
          <p className="mt-1 text-sm text-slate-300">Keep payout and funding channels attached to the wallet workspace.</p>
        </div>
        <Button variant="outline" onClick={openAddBank}>Add account</Button>
      </div>

      {loading ? (
        <SkeletonRow />
      ) : accounts.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-white/15 bg-white/[0.03] px-6 py-10 text-center text-sm text-slate-300">
          No bank accounts linked yet.
        </div>
      ) : (
        <div className="-mx-1 flex gap-4 overflow-x-auto px-1 pb-2 pt-1">
          {accounts.map((account) => (
            <BankCard key={account.id} account={account} onDelete={openDeleteBank} />
          ))}
        </div>
      )}
    </section>
  );
}
