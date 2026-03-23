const items = [
  { href: '#overview', label: 'Overview' },
  { href: '#accounts', label: 'Accounts' },
  { href: '#activity', label: 'Activity' },
];

export function SidebarNav({ onNavigate }) {
  const handle = () => onNavigate?.();

  return (
    <nav aria-label="Primary" className="flex flex-col gap-2">
      {items.map((item, index) => (
        <a
          key={item.href}
          href={item.href}
          onClick={handle}
          className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
            index === 0
              ? 'bg-emerald-400/12 text-white ring-1 ring-emerald-300/20'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 xl:block">
      <div className="sticky top-[88px] space-y-6 px-6 py-8">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            Workspace
          </p>
          <p className="mt-4 text-2xl font-semibold tracking-tight text-white">
            Wallet operations
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Monitor liquidity, move funds, and keep account coverage visible at a glance.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            Navigate
          </p>
          <SidebarNav />
        </div>
      </div>
    </aside>
  );
}
