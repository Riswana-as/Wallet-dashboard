import { useState } from 'react';
import { SidebarNav } from './Sidebar.jsx';

function IconButton({ label, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
    >
      {children}
    </button>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1480px] items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="xl:hidden">
          <IconButton label="Open menu" onClick={() => setMobileOpen(true)}>
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </IconButton>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
            WalletOS
          </p>
          <div className="mt-1 flex items-center gap-3">
            <h1 className="truncate text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Treasury dashboard
            </h1>
            <span className="hidden rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200 sm:inline-flex">
              Live portfolio
            </span>
          </div>
        </div>

        <div className="hidden min-w-[280px] flex-1 justify-center md:flex">
          <label className="relative w-full max-w-md">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </span>
            <input
              type="search"
              placeholder="Search wallets, notes, or account activity"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-emerald-300/30 focus:bg-white/[0.05]"
            />
          </label>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setUserOpen((open) => !open)}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left transition hover:border-white/20 hover:bg-white/[0.06]"
            aria-expanded={userOpen}
            aria-haspopup="true"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 to-cyan-300 text-sm font-bold text-slate-950">
              AK
            </div>
            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-sm font-semibold text-white">Alicia Koch</p>
              <p className="truncate text-xs text-slate-400">Operations lead</p>
            </div>
          </button>

          {userOpen ? (
            <div className="absolute right-0 top-full z-[70] mt-3 w-72 rounded-[24px] border border-white/10 bg-slate-900/95 p-3 shadow-[0_24px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl">
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                <p className="text-sm font-semibold text-white">Deployment ready</p>
                <p className="mt-1 text-sm leading-6 text-slate-300">
                  UI is configured for runtime API injection via <code>VITE_API_BASE_URL</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUserOpen(false)}
                className="mt-3 w-full rounded-2xl border border-white/10 px-4 py-3 text-left text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Close panel
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={closeMobile}
          />
          <aside className="absolute left-0 top-0 h-full w-[min(88vw,340px)] border-r border-white/10 bg-slate-950 p-5 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  WalletOS
                </p>
                <p className="mt-1 text-lg font-semibold text-white">Navigation</p>
              </div>
              <IconButton label="Close menu" onClick={closeMobile}>
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </IconButton>
            </div>
            <SidebarNav onNavigate={closeMobile} />
          </aside>
        </div>
      ) : null}
    </header>
  );
}
