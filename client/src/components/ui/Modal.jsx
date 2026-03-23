import { useEffect } from 'react';
import { createPortal } from 'react-dom';

export function Modal({
  open,
  title,
  description,
  onClose,
  children,
  className = '',
  panelClassName = '',
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-5 ${className}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
      aria-describedby={description ? 'modal-description' : undefined}
    >
      <button
        type="button"
        className="modal-backdrop-enter absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        className={`modal-panel-enter relative z-[81] flex max-h-[100dvh] w-full max-w-[560px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(9,14,26,0.98))] shadow-[0_32px_90px_rgba(2,6,23,0.55)] sm:max-h-[90vh] ${panelClassName}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/8 px-6 py-5">
          {title ? (
            <div className="min-w-0">
              <h2 id="modal-title" className="text-xl font-semibold tracking-tight text-white">
                {title}
              </h2>
              {description ? (
                <p id="modal-description" className="mt-1 text-sm leading-6 text-slate-300">
                  {description}
                </p>
              ) : null}
            </div>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>,
    document.body
  );
}
