import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import Tag from "../components/Tag.jsx";

export default function Landing() {
  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Dissertation Platform"
        title="Football Tactical Analysis & Decision-Support Platform Using Machine Learning for Optimum Results"
        subtitle="Frontend-only environment focused on transparent formation suitability evaluation. Outputs emphasize explainability, context calibration, and ethical boundaries (no match outcome prediction)."
      />

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-sand/70 bg-white/70 p-8 shadow-sm">
          <h2 className="font-display text-2xl text-ink">Explainable tactical reasoning</h2>
          <p className="mt-3 text-sm text-ink/70">
            Combine rule-based tactical evaluation with ML-assisted weighting (calibration only). The engine highlights
            strengths, risks, dependencies, and role assignments rather than predicting match outcomes.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Tag>Rule-based evaluation</Tag>
            <Tag>ML calibration only</Tag>
            <Tag>LocalStorage persistence</Tag>
            <Tag>No backend</Tag>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/dashboard"
              className="rounded-full bg-ink px-5 py-2 text-sm text-stone"
            >
              Open Dashboard
            </Link>
            <Link
              to="/evaluate"
              className="rounded-full border border-ink/20 px-5 py-2 text-sm text-ink"
            >
              Start Evaluation
            </Link>
          </div>
        </div>
        <SectionCard title="Scope boundaries">
          <ul className="space-y-2 text-sm text-ink/70">
            <li>Suitability analysis only; no match outcome prediction.</li>
            <li>Transparent scoring tied to role fit, depth, and contextual modifiers.</li>
            <li>ML is used to calibrate weights; it does not decide the result.</li>
            <li>Findings must be interpreted by analysts and coaching staff.</li>
          </ul>
        </SectionCard>
      </section>

      <SectionCard title="Quick pathways">
        <div className="grid gap-4 md:grid-cols-3">
          <Link className="rounded-2xl border border-sand/70 bg-stone/60 p-4 text-sm" to="/squads">
            Manage squads, player roles, stamina, and availability.
          </Link>
          <Link className="rounded-2xl border border-sand/70 bg-stone/60 p-4 text-sm" to="/formations">
            Inspect the formation library or create custom templates.
          </Link>
          <Link className="rounded-2xl border border-sand/70 bg-stone/60 p-4 text-sm" to="/case-studies">
            Jump into elite club case studies with quick evaluation links.
          </Link>
        </div>
      </SectionCard>
    </div>
  );
}
