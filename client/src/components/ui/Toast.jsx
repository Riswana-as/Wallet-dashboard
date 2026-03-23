export function Toast({ message, variant = 'error', onDismiss }) {
  const styles =
    variant === 'success'
      ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-50'
      : 'border-rose-400/30 bg-rose-500/15 text-rose-50';

  return (
    <div
      role="status"
      className={`animate-toast-in fixed bottom-6 left-1/2 z-[100] w-[min(92vw,440px)] -translate-x-1/2 rounded-2xl border backdrop-blur-xl ${styles} px-4 py-3 shadow-[0_18px_50px_rgba(2,6,23,0.45)]`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm leading-6">{message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-current/70 transition hover:bg-white/10 hover:text-current"
          aria-label="Dismiss notification"
        >
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
