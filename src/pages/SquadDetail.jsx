import { useParams, Link } from "react-router-dom";
import { useStore } from "../store/store.jsx";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";

const roles = ["GK", "CB", "RB", "LB", "WB", "DM", "CM", "AM", "RW", "LW", "ST"];

export default function SquadDetail() {
  const { id } = useParams();
  const { state, dispatch } = useStore();
  const squad = state.squads.find((item) => item.id === id);

  if (!squad) {
    return (
      <div className="space-y-6">
        <PageHeader title="Squad not found" subtitle="Return to squads list." />
        <Link to="/squads" className="rounded-full border border-ink/20 px-4 py-2 text-sm">
          Back to squads
        </Link>
      </div>
    );
  }

  const updateSquad = (updatedPlayers) => {
    dispatch({ type: "squad/update", payload: { ...squad, players: updatedPlayers } });
  };

  const handleAddPlayer = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const primaryRole = form.primaryRole.value;
    const secondaryRoles = form.secondaryRoles.value
      .split(",")
      .map((role) => role.trim())
      .filter(Boolean);
    const stamina = Number(form.stamina.value || 75);
    const versatility = Number(form.versatility.value || 3);
    const availability = form.availability.checked;

    if (!name) return;

    const newPlayer = {
      id: `player-${Date.now()}`,
      name,
      primaryRole,
      secondaryRoles,
      availability,
      stamina,
      versatility
    };

    updateSquad([...squad.players, newPlayer]);
    form.reset();
  };

  const handlePlayerUpdate = (playerId, field, value) => {
    const updatedPlayers = squad.players.map((player) =>
      player.id === playerId ? { ...player, [field]: value } : player
    );
    updateSquad(updatedPlayers);
  };

  const handleDeletePlayer = (playerId) => {
    updateSquad(squad.players.filter((player) => player.id !== playerId));
  };

  return (
    <div className="space-y-8">
      <PageHeader
        kicker={squad.club}
        title={squad.name}
        subtitle="Manage player roles, availability, stamina, and versatility."
      />

      <SectionCard title="Add player">
        <form onSubmit={handleAddPlayer} className="grid gap-3 md:grid-cols-6">
          <input
            name="name"
            placeholder="Player name"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm md:col-span-2"
          />
          <select
            name="primaryRole"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <input
            name="secondaryRoles"
            placeholder="Secondary roles (comma)"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm md:col-span-2"
          />
          <input
            name="stamina"
            type="number"
            min="0"
            max="100"
            placeholder="Stamina"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
          />
          <input
            name="versatility"
            type="number"
            min="1"
            max="5"
            placeholder="Versatility"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
          />
          <label className="flex items-center gap-2 text-xs text-ink/70 md:col-span-2">
            <input type="checkbox" name="availability" defaultChecked /> Available
          </label>
          <button className="rounded-xl bg-ink px-4 py-2 text-sm text-stone md:col-span-2">
            Add player
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Players">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase text-ink/50">
              <tr>
                <th className="py-2">Name</th>
                <th>Primary</th>
                <th>Secondary</th>
                <th>Avail.</th>
                <th>Stamina</th>
                <th>Versatility</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {squad.players.map((player) => (
                <tr key={player.id} className="border-t border-sand/60">
                  <td className="py-2">
                    <input
                      value={player.name}
                      onChange={(event) => handlePlayerUpdate(player.id, "name", event.target.value)}
                      className="w-full rounded-lg border border-sand/60 bg-white/60 px-2 py-1"
                    />
                  </td>
                  <td>
                    <select
                      value={player.primaryRole}
                      onChange={(event) => handlePlayerUpdate(player.id, "primaryRole", event.target.value)}
                      className="rounded-lg border border-sand/60 bg-white/60 px-2 py-1"
                    >
                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      value={player.secondaryRoles.join(", ")}
                      onChange={(event) =>
                        handlePlayerUpdate(
                          player.id,
                          "secondaryRoles",
                          event.target.value
                            .split(",")
                            .map((role) => role.trim())
                            .filter(Boolean)
                        )
                      }
                      className="w-full rounded-lg border border-sand/60 bg-white/60 px-2 py-1"
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={player.availability}
                      onChange={(event) => handlePlayerUpdate(player.id, "availability", event.target.checked)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={player.stamina}
                      onChange={(event) => handlePlayerUpdate(player.id, "stamina", Number(event.target.value))}
                      className="w-20 rounded-lg border border-sand/60 bg-white/60 px-2 py-1"
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      min="1"
                      max="5"
                      value={player.versatility}
                      onChange={(event) => handlePlayerUpdate(player.id, "versatility", Number(event.target.value))}
                      className="w-16 rounded-lg border border-sand/60 bg-white/60 px-2 py-1"
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleDeletePlayer(player.id)}
                      className="rounded-full border border-accent/40 px-3 py-1 text-xs text-accent"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
