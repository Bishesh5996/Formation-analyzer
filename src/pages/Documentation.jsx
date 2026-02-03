import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";

export default function Documentation() {
  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Documentation"
        title="System implementation & critical reflection"
        subtitle="Summary of the platform build choices, evaluation logic, and methodological limitations."
      />

      <SectionCard title="Implementation overview">
        <div className="space-y-3 text-sm text-ink/70">
          <p>
            The platform is a frontend-only React application built with Vite, Tailwind CSS, and React Router. It stores
            all squads, formations, and evaluation reports in localStorage using a single persistence key.
          </p>
          <p>
            The evaluation engine assigns players to formation role slots using rule-based matching (primary role preferred,
            secondary roles penalized, out-of-position penalized more). Category scores are computed for defensive stability,
            midfield control, width & progression, transition security, and role fit & depth.
          </p>
          <p>
            Machine learning is used for weighting calibration only. An offline Python script trains an interpretable model
            on synthetic data and exports context-specific weight modifiers. No match outcome prediction is performed.
          </p>
        </div>
      </SectionCard>

      <SectionCard title="Critical reflection & limitations">
        <div className="space-y-3 text-sm text-ink/70">
          <p>
            The scoring logic reflects transparent heuristics rather than exhaustive performance modelling. It emphasizes
            role coverage and tactical structure; it does not incorporate event data, tracking data, or opponent-specific
            tendencies beyond broad style selections.
          </p>
          <p>
            ML-assisted weighting helps contextualize priorities but is not a predictive model. The exported weights are
            derived from synthetic scenarios and should be recalibrated with real data if available.
          </p>
          <p>
            Limitations: suitability analysis only; no match outcome prediction; no guarantee of best formation; analyst
            judgement remains essential.
          </p>
        </div>
      </SectionCard>
    </div>
  );
}
