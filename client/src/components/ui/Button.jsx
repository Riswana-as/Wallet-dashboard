const variants = {
  primary:
    'bg-emerald-400 text-slate-950 hover:bg-emerald-300 focus-visible:ring-emerald-300/40 shadow-[0_12px_30px_rgba(52,211,153,0.22)]',
  outline:
    'border border-white/15 bg-white/[0.03] text-white hover:border-white/30 hover:bg-white/[0.08] focus-visible:ring-white/20',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
  danger:
    'bg-rose-500 text-white hover:bg-rose-400 focus-visible:ring-rose-300/40 shadow-[0_12px_30px_rgba(244,63,94,0.2)]',
};

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
  ...rest
}) {
  const v = variants[variant] || variants.primary;
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${v} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
