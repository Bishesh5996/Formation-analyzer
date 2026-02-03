export default function PageHeader({ title, subtitle, kicker }) {
  return (
    <div className="mb-8">
      {kicker ? <p className="text-xs uppercase tracking-[0.2em] text-ink/60">{kicker}</p> : null}
      <h1 className="mt-2 font-display text-3xl text-ink md:text-4xl">{title}</h1>
      {subtitle ? <p className="mt-3 max-w-3xl text-sm text-ink/70">{subtitle}</p> : null}
    </div>
  );
}
