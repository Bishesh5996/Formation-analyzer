import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import { useStore } from "../store/store.jsx";

export default function Squads() {
  const { state, dispatch } = useStore();

  const handleCreate = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const club = form.club.value.trim();
    if (!name) return;

    const newSquad = {
      id: `squad-${Date.now()}`,
      name,
      club: club || name,
      players: []
    };

    dispatch({ type: "squad/add", payload: newSquad });
    form.reset();
  };

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Squad Management"
        title="Squads"
        subtitle="Create and maintain squad data used for formation suitability analysis."
      />

      <SectionCard title="Add squad">
        <form onSubmit={handleCreate} className="grid gap-3 md:grid-cols-3">
          <input
            name="name"
            placeholder="Squad name"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
          />
          <input
            name="club"
            placeholder="Club or context"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
          />
          <button className="rounded-xl bg-ink px-4 py-2 text-sm text-stone">Create</button>
        </form>
      </SectionCard>

      <div className="grid gap-4 md:grid-cols-2">
        {state.squads.map((squad) => (
          <SectionCard
            key={squad.id}
            title={squad.name}
            actions={
              <div className="flex gap-2">
                <Link
                  to={`/squads/${squad.id}`}
                  className="rounded-full border border-ink/20 px-3 py-1 text-xs"
                >
                  Manage players
                </Link>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "squad/delete", payload: squad.id })}
                  className="rounded-full border border-accent/30 px-3 py-1 text-xs text-accent"
                >
                  Delete
                </button>
              </div>
            }
          >
            <p className="text-sm text-ink/70">{squad.club}</p>
            <p className="text-xs text-ink/60">Players: {squad.players.length}</p>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
