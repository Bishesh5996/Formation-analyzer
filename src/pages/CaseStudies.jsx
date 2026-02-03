import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";

const cases = [
  {
    id: "barcelona",
    club: "Barcelona",
    scenario: "Possession-heavy squad with technical midfielders and wide forwards."
  },
  {
    id: "mancity",
    club: "Manchester City",
    scenario: "Flexible buildup with inverted defenders and positional rotations."
  },
  {
    id: "realmadrid",
    club: "Real Madrid",
    scenario: "Transitions and elite attackers with adaptable midfield profiles."
  }
];

export default function CaseStudies() {
  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Case Studies"
        title="Elite club scenarios"
        subtitle="Pre-populated squads and formations for Barcelona, Manchester City, and Real Madrid."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {cases.map((item) => (
          <SectionCard key={item.id} title={item.club}>
            <p className="text-sm text-ink/70">{item.scenario}</p>
            <Link
              to={`/evaluate?case=${item.id}`}
              className="mt-4 inline-flex rounded-full bg-ink px-4 py-2 text-xs text-stone"
            >
              Run evaluation
            </Link>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
