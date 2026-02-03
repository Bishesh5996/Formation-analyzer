import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import diagram from "../assets/system-architecture.svg";

export default function Architecture() {
  return (
    <div className="space-y-8">
      <PageHeader
        kicker="System Design"
        title="Architecture"
        subtitle="Frontend-only architecture with local persistence, explainable engine, and offline ML calibration."
      />

      <SectionCard title="Architecture diagram">
        <img src={diagram} alt="System architecture" className="w-full rounded-2xl border border-sand/60 bg-white/70 p-4" />
      </SectionCard>

      <SectionCard title="Block descriptions">
        <ul className="space-y-2 text-sm text-ink/70">
          <li>UI Layer: React + Tailwind + Router for navigation and view composition.</li>
          <li>State Layer: React Context + reducer storing squads, formations, and evaluations in localStorage.</li>
          <li>Evaluation Engine: Rule-based scoring with ML-assisted weighting adjustments.</li>
          <li>ML Offline Pipeline: Python script trains interpretable model and exports weights.json.</li>
          <li>Reporting: Explainability-first outputs with print-friendly layout and JSON export.</li>
        </ul>
      </SectionCard>
    </div>
  );
}
