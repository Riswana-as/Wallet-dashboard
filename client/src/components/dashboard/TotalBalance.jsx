import { Card } from '../ui/Card.jsx';
import { Button } from '../ui/Button.jsx';
import { StatCard } from '../ui/StatCard.jsx';
import { formatCurrency, formatNumber } from '../../utils/formatters.js';
import { useWalletContext } from '../../context/WalletContext.jsx';

function Insight({ label, value, sublabel }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-400">{sublabel}</p>
    </div>
  );
}

export function TotalBalance() {
  const {
    totalBalance,
    monthChangePercent,
    referral,
    bonus,
    loading,
    wallets,
    openDeposit,
    openWithdraw,
    openAddBank,
  } = useWalletContext();

  const pct = Number(monthChangePercent);
  const growthLabel = Number.isFinite(pct)
    ? `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}% versus last month`
    : 'Performance unavailable';
  const activeWallets = wallets.length;
  const fundedWallets = wallets.filter((wallet) => Number(wallet.balance) > 0).length;

  return (
    <Card className="overflow-hidden p-0">
      <div className="grid gap-6 p-6 lg:grid-cols-[minmax(0,1.3fr)_320px] lg:p-8">
        <div>
          <p className="eyebrow">Overview</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Professional wallet control with clearer treasury visibility.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Review total holdings, move funds quickly, and keep linked banking rails available from the same operating surface.
          </p>

          {loading ? (
            <>
              <div className="mt-8 h-14 w-72 max-w-full animate-pulse rounded-2xl bg-white/10" />
              <div className="mt-3 h-4 w-52 animate-pulse rounded bg-white/10" />
            </>
          ) : (
            <>
              <p className="mt-8 font-mono text-[clamp(2.8rem,5vw,4.6rem)] font-semibold leading-none tracking-tight text-white">
                {formatCurrency(totalBalance, 'USD')}
              </p>
              <p className={`mt-3 text-sm ${pct >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
                {growthLabel}
              </p>
            </>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Button className="min-w-[148px]" onClick={openDeposit}>
              Deposit funds
            </Button>
            <Button variant="outline" className="min-w-[148px]" onClick={openWithdraw}>
              Withdraw
            </Button>
            <Button variant="outline" className="min-w-[168px]" onClick={openAddBank}>
              Add bank account
            </Button>
          </div>
        </div>

        <div className="space-y-4 rounded-[24px] border border-white/10 bg-slate-950/35 p-4">
          <Insight
            label="Coverage"
            value={`${formatNumber(fundedWallets, 0)} / ${formatNumber(activeWallets, 0)} wallets funded`}
            sublabel="Useful for checking which balances are currently active."
          />
          <Insight
            label="Settlement"
            value="Same-day internal transfers"
            sublabel="Deposit and withdrawal flows use wallet currency alignment."
          />
          <Insight
            label="Readiness"
            value="Configurable API endpoint"
            sublabel="Set VITE_API_BASE_URL during deployment for environment-specific backends."
          />
        </div>
      </div>

      <div className="grid gap-4 border-t border-white/10 bg-slate-950/30 px-6 py-6 sm:grid-cols-2 lg:px-8">
        <StatCard
          label="Referral"
          amountUsd={referral?.amount_usd}
          changePercent={referral?.change_percent}
          loading={loading}
        />
        <StatCard
          label="Bonus"
          amountUsd={bonus?.amount_usd}
          changePercent={bonus?.change_percent}
          loading={loading}
        />
      </div>
    </Card>
  );
}
