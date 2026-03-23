const styles = {
  success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  pending: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  failed: 'bg-red-500/15 text-red-400 border-red-500/30',
};

export function Badge({ status }) {
  const key = String(status || '').toLowerCase();
  const cls = styles[key] || styles.pending;
  const label = key ? key.charAt(0).toUpperCase() + key.slice(1) : 'Unknown';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${cls}`}
    >
      {label}
    </span>
  );
}
