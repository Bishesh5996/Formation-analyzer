import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const inputPath = path.join(projectRoot, "data", "players_seed_elite.csv");
const outputPath = path.join(projectRoot, "src", "data", "seedData.generated.js");

const requiredColumns = [
  "id",
  "name",
  "primaryRole",
  "availability",
  "stamina",
  "versatility",
  "squadId",
  "squadName",
  "club"
];

const requiredValueFields = [
  "id",
  "name",
  "primaryRole",
  "availability",
  "stamina",
  "versatility",
  "squadId",
  "squadName",
  "club"
];

const engineVersion = "1.0.0";
const weightsVersion = "2024.09";
const formations = [
  {
    id: "formation-433",
    name: "4-3-3",
    description: "Balanced width with three central midfielders.",
    tags: ["wide"],
    slots: [
      { id: "433-gk", role: "GK", x: 4, y: 6 },
      { id: "433-rb", role: "RB", x: 6, y: 5 },
      { id: "433-rcb", role: "CB", x: 5, y: 5 },
      { id: "433-lcb", role: "CB", x: 3, y: 5 },
      { id: "433-lb", role: "LB", x: 2, y: 5 },
      { id: "433-dm", role: "DM", x: 4, y: 4 },
      { id: "433-rcm", role: "CM", x: 5, y: 3 },
      { id: "433-lcm", role: "CM", x: 3, y: 3 },
      { id: "433-rw", role: "RW", x: 6, y: 2 },
      { id: "433-st", role: "ST", x: 4, y: 2 },
      { id: "433-lw", role: "LW", x: 2, y: 2 }
    ]
  },
  {
    id: "formation-4231",
    name: "4-2-3-1",
    description: "Double pivot with a dedicated creator line.",
    tags: ["needsDoublePivot"],
    slots: [
      { id: "4231-gk", role: "GK", x: 4, y: 6 },
      { id: "4231-rb", role: "RB", x: 6, y: 5 },
      { id: "4231-rcb", role: "CB", x: 5, y: 5 },
      { id: "4231-lcb", role: "CB", x: 3, y: 5 },
      { id: "4231-lb", role: "LB", x: 2, y: 5 },
      { id: "4231-dm1", role: "DM", x: 3, y: 4 },
      { id: "4231-dm2", role: "DM", x: 5, y: 4 },
      { id: "4231-lam", role: "LW", x: 2, y: 3 },
      { id: "4231-cam", role: "AM", x: 4, y: 3 },
      { id: "4231-ram", role: "RW", x: 6, y: 3 },
      { id: "4231-st", role: "ST", x: 4, y: 2 }
    ]
  },
  {
    id: "formation-3241",
    name: "3-2-4-1",
    description: "Structured possession with overloads between the lines.",
    tags: ["needsDoublePivot", "restDefenseHeavy", "wide"],
    slots: [
      { id: "3241-gk", role: "GK", x: 4, y: 6 },
      { id: "3241-rcb", role: "CB", x: 5, y: 5 },
      { id: "3241-ccb", role: "CB", x: 4, y: 5 },
      { id: "3241-lcb", role: "CB", x: 3, y: 5 },
      { id: "3241-rdm", role: "DM", x: 5, y: 4 },
      { id: "3241-ldm", role: "DM", x: 3, y: 4 },
      { id: "3241-rw", role: "RW", x: 6, y: 3 },
      { id: "3241-rm", role: "CM", x: 5, y: 3 },
      { id: "3241-lm", role: "CM", x: 3, y: 3 },
      { id: "3241-lw", role: "LW", x: 2, y: 3 },
      { id: "3241-st", role: "ST", x: 4, y: 2 }
    ]
  },
  {
    id: "formation-442d",
    name: "4-4-2 Diamond",
    description: "Narrow midfield with a 10 and two strikers.",
    tags: ["narrow", "restDefenseHeavy"],
    slots: [
      { id: "442d-gk", role: "GK", x: 4, y: 6 },
      { id: "442d-rb", role: "RB", x: 6, y: 5 },
      { id: "442d-rcb", role: "CB", x: 5, y: 5 },
      { id: "442d-lcb", role: "CB", x: 3, y: 5 },
      { id: "442d-lb", role: "LB", x: 2, y: 5 },
      { id: "442d-dm", role: "DM", x: 4, y: 4 },
      { id: "442d-rcm", role: "CM", x: 5, y: 3 },
      { id: "442d-lcm", role: "CM", x: 3, y: 3 },
      { id: "442d-am", role: "AM", x: 4, y: 2 },
      { id: "442d-rst", role: "ST", x: 5, y: 1 },
      { id: "442d-lst", role: "ST", x: 3, y: 1 }
    ]
  },
  {
    id: "formation-343",
    name: "3-4-3",
    description: "Aggressive width with three forwards.",
    tags: ["needsWingbacks", "wide"],
    slots: [
      { id: "343-gk", role: "GK", x: 4, y: 6 },
      { id: "343-rcb", role: "CB", x: 5, y: 5 },
      { id: "343-ccb", role: "CB", x: 4, y: 5 },
      { id: "343-lcb", role: "CB", x: 3, y: 5 },
      { id: "343-rwb", role: "WB", x: 6, y: 4 },
      { id: "343-lwb", role: "WB", x: 2, y: 4 },
      { id: "343-rcm", role: "CM", x: 5, y: 3 },
      { id: "343-lcm", role: "CM", x: 3, y: 3 },
      { id: "343-rw", role: "RW", x: 6, y: 2 },
      { id: "343-st", role: "ST", x: 4, y: 2 },
      { id: "343-lw", role: "LW", x: 2, y: 2 }
    ]
  }
];

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) {
    throw new Error("CSV must include a header and at least one row.");
  }

  const headers = lines[0].split(",").map((header) => header.trim());
  requiredColumns.forEach((field) => {
    if (!headers.includes(field)) {
      throw new Error(`Missing required column: ${field}`);
    }
  });

  return lines.slice(1).map((line, index) => {
    const values = line.split(",");
    if (values.length !== headers.length) {
      throw new Error(`Row ${index + 2} has ${values.length} columns; expected ${headers.length}.`);
    }
    const row = {};
    headers.forEach((header, idx) => {
      row[header] = values[idx].trim();
    });
    return row;
  });
}

function parsePlayer(row, index) {
  requiredValueFields.forEach((field) => {
    if (!row[field]) {
      throw new Error(`Row ${index + 2} missing value for ${field}.`);
    }
  });

  const availability = row.availability.toLowerCase();
  if (availability !== "true" && availability !== "false") {
    throw new Error(`Row ${index + 2} has invalid availability: ${row.availability}`);
  }

  const stamina = Number.parseInt(row.stamina, 10);
  const versatility = Number.parseInt(row.versatility, 10);
  if (!Number.isInteger(stamina) || stamina < 0 || stamina > 100) {
    throw new Error(`Row ${index + 2} has invalid stamina: ${row.stamina}`);
  }
  if (!Number.isInteger(versatility) || versatility < 1 || versatility > 5) {
    throw new Error(`Row ${index + 2} has invalid versatility: ${row.versatility}`);
  }

  return {
    id: row.id,
    name: row.name,
    primaryRole: row.primaryRole,
    secondaryRoles: row.secondaryRoles
      ? row.secondaryRoles.split(";").map((role) => role.trim()).filter(Boolean)
      : [],
    availability: availability === "true",
    stamina,
    versatility,
    squadId: row.squadId,
    squadName: row.squadName,
    club: row.club
  };
}

function buildSquads(rows) {
  const squads = new Map();

  rows.forEach((row, index) => {
    const player = parsePlayer(row, index);
    if (!squads.has(player.squadId)) {
      squads.set(player.squadId, {
        id: player.squadId,
        name: player.squadName,
        club: player.club,
        players: []
      });
    }

    const squad = squads.get(player.squadId);
    if (squad.name !== player.squadName || squad.club !== player.club) {
      throw new Error(`Row ${index + 2} has mismatched squad metadata for ${player.squadId}.`);
    }

    squad.players.push({
      id: player.id,
      name: player.name,
      primaryRole: player.primaryRole,
      secondaryRoles: player.secondaryRoles,
      availability: player.availability,
      stamina: player.stamina,
      versatility: player.versatility
    });
  });

  return Array.from(squads.values());
}

function main() {
  const raw = fs.readFileSync(inputPath, "utf-8");
  const rows = parseCsv(raw);
  const squads = buildSquads(rows);
  const playerCount = squads.reduce((sum, squad) => sum + squad.players.length, 0);

  const seedData = {
    engineVersion,
    weightsVersion,
    squads,
    formations,
    evaluations: []
  };

  const output = `const seedData = ${JSON.stringify(seedData, null, 2)};\n\nexport default seedData;\n`;
  fs.writeFileSync(outputPath, output, "utf-8");

  console.log(`CSV path: ${inputPath}`);
  console.log(`Squads generated: ${squads.length}`);
  console.log(`Players generated: ${playerCount}`);
  console.log(`Output written: ${outputPath}`);
}

main();
