import { useParams, Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import CategoryScoreChart from "../components/CategoryScoreChart.jsx";
import FormationDiagram from "../components/FormationDiagram.jsx";
import { useStore } from "../store/store.jsx";

function buildChartData(categoryScores) {
  return Object.entries(categoryScores).map(([category, score]) => ({
    category,
    score: Number(score.toFixed(1))
  }));
}

export default function EvaluationDetail() {
  const { id } = useParams();
  const { state } = useStore();
  const evaluation = state.evaluations.find((item) => item.id === id);

  if (!evaluation) {
    return (
      <div className="space-y-6">
        <PageHeader title="Evaluation not found" subtitle="Return to evaluate to create a new report." />
        <Link to="/evaluate" className="rounded-full border border-ink/20 px-4 py-2 text-sm">
          Back to evaluation
        </Link>
      </div>
    );
  }

  const squad = state.squads.find((item) => item.id === evaluation.squadId);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(evaluation, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${evaluation.title.replaceAll(" ", "-").toLowerCase()}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="no-print">
        <PageHeader
          kicker={squad?.name || "Squad"}
          title={evaluation.title}
          subtitle="Detailed evaluation report with explainability-first outputs."
        />
      </div>

      <div className="flex flex-wrap gap-3 no-print">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full border border-ink/20 px-4 py-2 text-sm"
        >
          Print report
        </button>
        <button
          type="button"
          onClick={handleExport}
          className="rounded-full border border-ink/20 px-4 py-2 text-sm"
        >
          Export JSON
        </button>
      </div>

      {evaluation.reports.map((item) => (
        <SectionCard key={item.formation.id} title={item.formation.name}>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-4">
              <FormationDiagram formation={item.formation} assignments={item.report.assignments} />
              <div className="rounded-2xl border border-sand/60 bg-white/70 p-4 text-sm">
                <p className="font-semibold">Total suitability score</p>
                <p className="text-3xl font-semibold text-accent">{item.report.totalScore}</p>
                <p className="text-xs text-ink/60">ML-assisted weighting (calibration), not prediction.</p>
              </div>
            </div>
            <div className="space-y-4">
              <CategoryScoreChart data={buildChartData(item.report.categoryScores)} />
              <div className="rounded-2xl border border-sand/60 bg-white/70 p-4 text-sm">
                <p className="font-semibold">Context</p>
                <p className="text-xs text-ink/70">
                  Tactical priority: {evaluation.context.tacticalPriority} | Risk tolerance: {evaluation.context.riskTolerance} |
                  Opposition: {evaluation.context.oppositionStyle}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section>
              <h3 className="font-semibold text-sm">Assignments</h3>
              <ul className="mt-2 space-y-2 text-xs">
                {item.report.assignments.map((assignment) => (
                  <li key={assignment.slotId} className="rounded-xl border border-sand/60 bg-white/70 px-3 py-2">
                    <span className="font-semibold">{assignment.role}</span> – {assignment.player ? assignment.player.name : "Unfilled"} ({assignment.fitType})
                  </li>
                ))}
              </ul>
            </section>
            <div className="space-y-4 text-sm">
              <div>
                <h3 className="font-semibold">Strengths</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-ink/70">
                  {item.report.strengths.length ? item.report.strengths.map((text, index) => <li key={index}>{text}</li>) : <li>No standout strengths.</li>}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Trade-offs</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-ink/70">
                  {item.report.tradeOffs && item.report.tradeOffs.length
                    ? item.report.tradeOffs.map((text, index) => <li key={index}>{text}</li>)
                    : <li>No major trade-offs detected.</li>}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Risks & gaps</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-ink/70">
                  {[...item.report.risks, ...item.report.gaps].length
                    ? [...item.report.risks, ...item.report.gaps].map((text, index) => <li key={index}>{text}</li>)
                    : <li>No immediate risks flagged.</li>}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Dependencies</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-ink/70">
                  {item.report.dependencies.length ? item.report.dependencies.map((text, index) => <li key={index}>{text}</li>) : <li>No key-role dependencies.</li>}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Suggestions</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-ink/70">
                  {item.report.suggestions.length ? item.report.suggestions.map((text, index) => <li key={index}>{text}</li>) : <li>No immediate suggestions.</li>}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-sand/60 pt-4 text-xs text-ink/60">
            <p className="font-semibold text-ink">Evidence</p>
            <div className="mt-2 space-y-1">
              <p>Engine version: {item.report.evidence.engineVersion}</p>
              <p>Weights version: {item.report.evidence.weightsVersion}</p>
              <p>Data source: {item.report.evidence.dataSource}</p>
              <p>Timestamp: {item.report.evidence.timestamp}</p>
            </div>
            <p className="mt-3 text-xs text-ink/60">
              ML-assisted weighting is used only to calibrate evaluation emphasis; the system does not predict match outcomes.
            </p>
            <p className="mt-2 text-xs text-ink/60">Limitations: suitability analysis only; no match outcome prediction or guaranteed best formation.</p>
          </div>
        </SectionCard>
      ))}
    </div>
  );
}
