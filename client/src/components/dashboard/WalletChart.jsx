import { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '../ui/Card.jsx';
import { getWalletChartData } from '../../services/api.js';
import { formatChartAxisDate, formatCurrency } from '../../utils/formatters.js';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/95 px-4 py-3 shadow-xl backdrop-blur-xl">
      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
      <p className="mt-2 font-mono text-sm font-semibold text-white">
        {formatCurrency(payload[0].value, 'USD')}
      </p>
    </div>
  );
}

export function WalletChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const rows = await getWalletChartData();
        if (!cancelled) {
          setData(
            rows.map((row) => ({
              ...row,
              label: formatChartAxisDate(row.date),
            }))
          );
        }
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const summary = useMemo(() => {
    if (data.length < 2) return { change: 0, latest: 0 };
    const first = Number(data[0].balance);
    const last = Number(data[data.length - 1].balance);
    return {
      latest: last,
      change: last - first,
    };
  }, [data]);

  return (
    <Card className="min-h-[360px]">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Trend</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">Overall wallet performance</h3>
          <p className="mt-1 text-sm text-slate-300">Balance trajectory across recent reporting dates.</p>
        </div>
        {!loading && !error ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-right">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Latest</p>
            <p className="mt-2 font-mono text-sm font-semibold text-white">
              {formatCurrency(summary.latest, 'USD')}
            </p>
            <p className={`mt-1 text-xs ${summary.change >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
              {summary.change >= 0 ? '+' : '-'}{formatCurrency(Math.abs(summary.change), 'USD')} period change
            </p>
          </div>
        ) : null}
      </div>

      <div className="h-[260px]">
        {loading ? (
          <div className="h-full animate-pulse rounded-2xl bg-white/[0.04]" />
        ) : error ? (
          <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-rose-400/25 bg-rose-500/5 text-sm text-rose-200">
            Unable to load chart data.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 8, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="walletChartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.08)" />
              <XAxis
                dataKey="label"
                tick={{ fill: 'rgba(148,163,184,0.9)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'rgba(148,163,184,0.75)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={52}
                tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(52,211,153,0.35)', strokeWidth: 1 }} />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#34d399"
                strokeWidth={2.5}
                fill="url(#walletChartFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
}
