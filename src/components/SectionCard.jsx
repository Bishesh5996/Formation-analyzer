export default function SectionCard({ title, children, actions }) {
  return (
    <section className="rounded-3xl border border-sand/70 bg-white/70 p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <h2 className="font-display text-xl text-ink">{title}</h2>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}
