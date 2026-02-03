import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Landing" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/squads", label: "Squads" },
  { to: "/formations", label: "Formations" },
  { to: "/evaluate", label: "Evaluate" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/architecture", label: "Architecture" },
  { to: "/documentation", label: "Documentation" },
  { to: "/settings", label: "Settings" }
];

export default function Navigation() {
  return (
    <header className="sticky top-0 z-20 border-b border-sand/60 bg-stone/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div>
          <p className="font-display text-lg text-ink">Football Tactical Analysis Lab</p>
          <p className="text-xs text-ink/60">Explainable suitability & decision support</p>
        </div>
        <nav className="flex flex-wrap gap-2 text-sm">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-1 transition ${
                  isActive
                    ? "bg-ink text-stone"
                    : "border border-ink/10 bg-white/60 text-ink hover:border-ink/30"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
