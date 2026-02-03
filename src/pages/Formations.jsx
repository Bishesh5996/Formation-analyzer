import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import SectionCard from "../components/SectionCard.jsx";
import FormationDiagram from "../components/FormationDiagram.jsx";
import { useStore } from "../store/store.jsx";

const roleRow = {
  GK: 6,
  CB: 5,
  RB: 5,
  LB: 5,
  WB: 4,
  DM: 4,
  CM: 3,
  AM: 2,
  RW: 2,
  LW: 2,
  ST: 1
};

const roleColumn = {
  GK: 4,
  CB: 4,
  RB: 6,
  LB: 2,
  WB: 6,
  DM: 4,
  CM: 4,
  AM: 4,
  RW: 6,
  LW: 2,
  ST: 4
};

function createSlots(roles) {
  return roles.map((role, index) => ({
    id: `${role}-${index}-${Date.now()}`,
    role,
    x: roleColumn[role] || 4,
    y: roleRow[role] || 3
  }));
}

export default function Formations() {
  const { state, dispatch } = useStore();
  const [editing, setEditing] = useState(null);

  const handleCreate = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const description = form.description.value.trim();
    const roles = form.roles.value
      .split(",")
      .map((role) => role.trim().toUpperCase())
      .filter(Boolean);

    if (!name || roles.length < 6) return;

    const newFormation = {
      id: `formation-${Date.now()}`,
      name,
      description: description || "Custom formation template.",
      slots: createSlots(roles)
    };

    dispatch({ type: "formation/add", payload: newFormation });
    form.reset();
  };

  const handleUpdate = (formation, rolesValue) => {
    const roles = rolesValue
      .split(",")
      .map((role) => role.trim().toUpperCase())
      .filter(Boolean);
    const updated = {
      ...formation,
      slots: roles.length >= 6 ? createSlots(roles) : formation.slots
    };
    dispatch({ type: "formation/update", payload: updated });
  };

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Formation Library"
        title="Formations"
        subtitle="Review standard templates or create a custom formation by specifying role slots."
      />

      <SectionCard title="Add custom formation">
        <form onSubmit={handleCreate} className="grid gap-3 md:grid-cols-3">
          <input
            name="name"
            placeholder="Formation name"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
          />
          <input
            name="description"
            placeholder="Short description"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
          />
          <input
            name="roles"
            placeholder="Roles (comma-separated e.g., GK, CB, CB, RB...)"
            className="rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm md:col-span-2"
          />
          <button className="rounded-xl bg-ink px-4 py-2 text-sm text-stone md:col-span-1">Create</button>
        </form>
      </SectionCard>

      <div className="grid gap-6 lg:grid-cols-2">
        {state.formations.map((formation) => (
          <SectionCard
            key={formation.id}
            title={formation.name}
            actions={
              <button
                type="button"
                onClick={() => dispatch({ type: "formation/delete", payload: formation.id })}
                className="rounded-full border border-accent/40 px-3 py-1 text-xs text-accent"
              >
                Delete
              </button>
            }
          >
            <p className="text-sm text-ink/70">{formation.description}</p>
            <div className="mt-4">
              <FormationDiagram formation={formation} />
            </div>
            <div className="mt-4">
              <label className="text-xs text-ink/60">Edit role slots</label>
              <input
                className="mt-1 w-full rounded-xl border border-sand/70 bg-white/80 px-4 py-2 text-sm"
                defaultValue={formation.slots.map((slot) => slot.role).join(", ")}
                onBlur={(event) => {
                  if (editing !== formation.id) {
                    setEditing(formation.id);
                  }
                  handleUpdate(formation, event.target.value);
                }}
              />
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
