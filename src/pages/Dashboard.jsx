import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import { useStore } from "../store/store.jsx";

export default function Dashboard() {
  const { state } = useStore();
  const latestEvaluations = state.evaluations.slice(0, 3);

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Overview"
        title="Decision-Support Dashboard"
        subtitle="Track squads, formations, and the most recent suitability evaluations."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <SectionCard title="Squads">
          <p className="text-3xl font-semibold">{state.squads.length}</p>
          <p className="text-sm text-ink/70">Stored in localStorage.</p>
        </SectionCard>
        <SectionCard title="Formation Templates">
          <p className="text-3xl font-semibold">{state.formations.length}</p>
          <p className="text-sm text-ink/70">Library plus custom designs.</p>
        </SectionCard>
        <SectionCard title="Evaluations">
          <p className="text-3xl font-semibold">{state.evaluations.length}</p>
          <p className="text-sm text-ink/70">Explainability-first reports.</p>
        </SectionCard>
      </div>

      <SectionCard
        title="Latest evaluations"
        actions={
          <Link to="/evaluate" className="rounded-full bg-ink px-4 py-2 text-xs text-stone">
            New evaluation
          </Link>
        }
      >
        {latestEvaluations.length === 0 ? (
          <p className="text-sm text-ink/60">No evaluations yet. Run one from the Evaluate page.</p>
        ) : (
          <ul className="space-y-3 text-sm">
            {latestEvaluations.map((evaluation) => (
              <li key={evaluation.id} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{evaluation.title}</p>
                  <p className="text-xs text-ink/60">{new Date(evaluation.createdAt).toLocaleString()}</p>
                </div>
                <Link
                  to={`/evaluations/${evaluation.id}`}
                  className="rounded-full border border-ink/20 px-3 py-1 text-xs"
                >
                  View report
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}
