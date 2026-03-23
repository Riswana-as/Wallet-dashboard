export function Card({ children, className = '', ...rest }) {
  return (
    <div
      className={`rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(15,23,42,0.72))] p-5 shadow-[0_24px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
