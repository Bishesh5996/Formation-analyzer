import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import ComparisonChart from "../components/ComparisonChart.jsx";
import FormationDiagram from "../components/FormationDiagram.jsx";
import { useStore } from "../store/store.jsx";
import { evaluateComparison } from "../engine/evaluateFormation.js";

const tacticalOptions = ["control", "balance", "direct"];
const riskOptions = ["low", "medium", "high"];
const oppositionOptions = ["pressing", "low-block", "transition"];

const caseStudyDefaults = {
  barcelona: { squad: "squad-barcelona", formations: ["formation-433", "formation-3241"] },
  mancity: { squad: "squad-mancity", formations: ["formation-3241", "formation-433"] },
  realmadrid: { squad: "squad-realmadrid", formations: ["formation-442d", "formation-4231"] }
};

export default function Evaluate() {
  const { state, dispatch } = useStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const preset = caseStudyDefaults[searchParams.get("case")] || {};

  const [selectedSquadId, setSelectedSquadId] = useState(preset.squad || state.squads[0]?.id);
  const [selectedFormations, setSelectedFormations] = useState(preset.formations || []);
  const [context, setContext] = useState({
    tacticalPriority: "balance",
    riskTolerance: "medium",
    oppositionStyle: "pressing"
  });
  const [comparison, setComparison] = useState(null);

  const squad = useMemo(
    () => state.squads.find((item) => item.id === selectedSquadId),
    [state.squads, selectedSquadId]
  );

  const handleFormationToggle = (formationId) => {
    setSelectedFormations((prev) => {
      if (prev.includes(formationId)) {
        return prev.filter((id) => id !== formationId);
      }
      if (prev.length >= 3) return prev;
      return [...prev, formationId];
    });
  };

  const handleEvaluate = () => {
    if (!squad || selectedFormations.length === 0) return;
    const formations = state.formations.filter((formation) => selectedFormations.includes(formation.id));
    const reports = evaluateComparison({ squad, formations, context });
    setComparison(reports);

    const evaluation = {
      id: `evaluation-${Date.now()}`,
      title: `${squad.name} evaluation`,
      createdAt: new Date().toISOString(),
      squadId: squad.id,
      formationIds: selectedFormations,
      context,
      reports
    };

    dispatch({ type: "evaluation/add", payload: evaluation });
    navigate(`/evaluations/${evaluation.id}`);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Evaluation Wizard"
        title="Evaluate and compare formations"
        subtitle="Select a squad, choose up to three formations, and apply contextual modifiers for tactical focus."
      />

      <SectionCard title="Step 1: Choose squad">
        <div className="flex flex-wrap gap-2">
          {state.squads.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedSquadId(item.id)}
              className={`rounded-full px-4 py-2 text-sm ${
                item.id === selectedSquadId ? "bg-ink text-stone" : "border border-ink/20"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Step 2: Select formations (max 3)">
        <div className="grid gap-4 md:grid-cols-3">
          {state.formations.map((formation) => (
            <button
              key={formation.id}
              type="button"
              onClick={() => handleFormationToggle(formation.id)}
              className={`rounded-2xl border px-3 py-3 text-left transition ${
                selectedFormations.includes(formation.id)
                  ? "border-ink bg-ink/5"
                  : "border-sand/60 bg-white/70"
              }`}
            >
              <p className="font-semibold text-sm">{formation.name}</p>
              <p className="text-xs text-ink/60">{formation.description}</p>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink/60">Selected: {selectedFormations.length}</p>
      </SectionCard>

      <SectionCard title="Step 3: Contextual modifiers">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="text-sm">
            Tactical priority
            <select
              value={context.tacticalPriority}
              onChange={(event) => setContext((prev) => ({ ...prev, tacticalPriority: event.target.value }))}
              className="mt-1 w-full rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
            >
              {tacticalOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            Risk tolerance
            <select
              value={context.riskTolerance}
              onChange={(event) => setContext((prev) => ({ ...prev, riskTolerance: event.target.value }))}
              className="mt-1 w-full rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
            >
              {riskOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            Opposition style
            <select
              value={context.oppositionStyle}
              onChange={(event) => setContext((prev) => ({ ...prev, oppositionStyle: event.target.value }))}
              className="mt-1 w-full rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
            >
              {oppositionOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-3 text-xs text-ink/60">ML-assisted weighting (calibration), not prediction.</p>
      </SectionCard>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleEvaluate}
          className="rounded-full bg-ink px-6 py-2 text-sm text-stone"
        >
          Run evaluation
        </button>
        <Link to="/case-studies" className="rounded-full border border-ink/20 px-6 py-2 text-sm">
          View case studies
        </Link>
      </div>

      {comparison ? (
        <SectionCard title="Comparison snapshot">
          <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
            <ComparisonChart
              data={comparison.map((item) => ({
                name: item.formation.name,
                totalScore: item.report.totalScore
              }))}
            />
            <div className="space-y-4">
              {comparison.map((item) => (
                <div key={item.formation.id} className="rounded-2xl border border-sand/60 bg-white/70 p-3">
                  <p className="text-sm font-semibold">{item.formation.name}</p>
                  <p className="text-xs text-ink/60">Total score: {item.report.totalScore}</p>
                  <FormationDiagram formation={item.formation} assignments={item.report.assignments} />
                </div>
              ))}
            </div>
          </div>
        </SectionCard>
      ) : null}
    </div>
  );
}
