export default function Tag({ children }) {
  return (
    <span className="rounded-full border border-ink/20 bg-white/80 px-3 py-1 text-xs text-ink/70">
      {children}
    </span>
  );
}
