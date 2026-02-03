const gridCols = 7;
const gridRows = 6;

export default function FormationDiagram({ formation, assignments = [] }) {
  if (!formation) {
    return <div className="text-sm text-ink/60">No formation selected.</div>;
  }

  return (
    <div className="rounded-2xl border border-sand/70 bg-gradient-to-b from-grass/90 to-grass/70 p-4 text-white">
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${gridRows}, 1fr)` }}
      >
        {formation.slots.map((slot) => {
          const assignment = assignments.find((item) => item.slotId === slot.id);
          return (
            <div
              key={slot.id}
              className="flex flex-col items-center justify-center rounded-xl border border-white/30 bg-white/15 p-2 text-center text-xs"
              style={{ gridColumn: slot.x, gridRow: slot.y }}
            >
              <span className="font-semibold">{slot.role}</span>
              <span className="text-[10px] text-white/80">
                {assignment ? assignment.player.name : "Open"}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-white/70">{formation.name}</p>
    </div>
  );
}
