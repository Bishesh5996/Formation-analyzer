import Navigation from "./Navigation.jsx";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="mx-auto max-w-6xl px-6 pb-20 pt-10">{children}</main>
      <footer className="border-t border-sand/60 bg-stone/70 px-6 py-6 text-sm text-ink/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <span>Football Tactical Analysis & Decision-Support Platform</span>
          <span className="text-ink/60">Explainable suitability analysis only. No outcome prediction.</span>
        </div>
      </footer>
    </div>
  );
}
