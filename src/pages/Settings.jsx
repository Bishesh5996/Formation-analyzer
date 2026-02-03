import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import { STORAGE_KEY, useStore } from "../store/store.jsx";

export default function Settings() {
  const { state } = useStore();

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Preferences"
        title="Settings"
        subtitle="Reset to demo data or review storage behavior."
      />

      <SectionCard title="Reset demo data">
        <p className="text-sm text-ink/70">
          This clears local data and reloads the seed squads, formations, and evaluations.
        </p>
        <p className="mt-2 text-xs text-ink/60">Data source: {state.dataSource || "seed"}.</p>
        <button
          type="button"
          onClick={() => {
            localStorage.removeItem(STORAGE_KEY);
            window.location.reload();
          }}
          className="mt-4 rounded-full border border-accent/40 px-4 py-2 text-sm text-accent"
        >
          Reset local data
        </button>
      </SectionCard>
    </div>
  );
}
