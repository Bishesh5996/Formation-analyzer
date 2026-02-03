import { describe, expect, it } from "vitest";
import { evaluateFormation } from "../src/engine/evaluateFormation.js";
import seedData from "../src/data/seedData.generated.js";

const baseSquad = {
  name: "Test Squad",
  players: [
    { id: "p1", name: "Keeper", primaryRole: "GK", secondaryRoles: [], availability: true, stamina: 90, versatility: 3 },
    { id: "p2", name: "CenterBack", primaryRole: "CB", secondaryRoles: [], availability: true, stamina: 88, versatility: 3 },
    { id: "p3", name: "FullBack", primaryRole: "RB", secondaryRoles: ["LB"], availability: true, stamina: 80, versatility: 4 },
    { id: "p4", name: "Midfielder", primaryRole: "CM", secondaryRoles: [], availability: true, stamina: 82, versatility: 3 },
    { id: "p4b", name: "Anchor", primaryRole: "DM", secondaryRoles: ["CM"], availability: true, stamina: 78, versatility: 3 },
    { id: "p5", name: "Winger", primaryRole: "RW", secondaryRoles: ["LW"], availability: true, stamina: 84, versatility: 3 },
    { id: "p6", name: "Striker", primaryRole: "ST", secondaryRoles: [], availability: true, stamina: 85, versatility: 2 }
  ]
};

const dmFormation = {
  id: "dm-test",
  name: "4-3-3",
  slots: [
    { id: "gk", role: "GK" },
    { id: "cb1", role: "CB" },
    { id: "cb2", role: "CB" },
    { id: "rb", role: "RB" },
    { id: "lb", role: "LB" },
    { id: "dm", role: "DM" },
    { id: "cm", role: "CM" },
    { id: "rw", role: "RW" },
    { id: "st", role: "ST" },
    { id: "lw", role: "LW" },
    { id: "am", role: "AM" }
  ]
};

const context = {
  tacticalPriority: "balance",
  riskTolerance: "medium",
  oppositionStyle: "pressing"
};

describe("evaluateFormation", () => {
  it("applies missing DM penalty", () => {
    const withDmReport = evaluateFormation({ squad: baseSquad, formation: dmFormation, context });
    const noDmSquad = {
      ...baseSquad,
      players: baseSquad.players.filter((player) => player.primaryRole !== "DM")
    };
    const noDmReport = evaluateFormation({ squad: noDmSquad, formation: dmFormation, context });
    expect(noDmReport.risks.some((risk) => risk.includes("Defensive midfield"))).toBe(true);
    expect(noDmReport.totalScore).toBeLessThan(withDmReport.totalScore);
    expect(noDmReport.categoryScores["Transition Security"]).toBeLessThan(withDmReport.categoryScores["Transition Security"]);
  });

  it("applies out-of-position penalty", () => {
    const report = evaluateFormation({ squad: baseSquad, formation: dmFormation, context });
    expect(report.categoryScores["Role Fit & Depth"]).toBeLessThan(80);
  });

  it("flags dependency risk", () => {
    const minimalSquad = {
      name: "Minimal",
      players: [
        { id: "gk", name: "GK", primaryRole: "GK", secondaryRoles: [], availability: true, stamina: 90, versatility: 3 },
        { id: "cb", name: "CB", primaryRole: "CB", secondaryRoles: [], availability: true, stamina: 85, versatility: 3 },
        { id: "dm", name: "DM", primaryRole: "DM", secondaryRoles: [], availability: true, stamina: 85, versatility: 3 },
        { id: "st", name: "ST", primaryRole: "ST", secondaryRoles: [], availability: true, stamina: 85, versatility: 3 }
      ]
    };

    const report = evaluateFormation({ squad: minimalSquad, formation: dmFormation, context });
    expect(report.dependencies.some((item) => item.includes("CB"))).toBe(true);
  });

  it("reduces transition score when stamina is low", () => {
    const tiredSquad = {
      ...baseSquad,
      players: baseSquad.players.map((player) =>
        player.primaryRole === "DM"
          ? { ...player, stamina: 55 }
          : player
      )
    };

    const report = evaluateFormation({ squad: tiredSquad, formation: dmFormation, context });
    expect(report.risks.some((risk) => risk.includes("stamina"))).toBe(true);
  });

  it("adjusts total score based on context weighting", () => {
    const controlReport = evaluateFormation({
      squad: baseSquad,
      formation: dmFormation,
      context: { tacticalPriority: "control", riskTolerance: "low", oppositionStyle: "low-block" }
    });

    const directReport = evaluateFormation({
      squad: baseSquad,
      formation: dmFormation,
      context: { tacticalPriority: "direct", riskTolerance: "high", oppositionStyle: "transition" }
    });

    expect(controlReport.totalScore).not.toBe(directReport.totalScore);
  });

  it("produces different narratives for Barcelona 4-3-3 vs 3-4-3", () => {
    const barcelona = seedData.squads.find((squad) => squad.id === "squad-barcelona");
    const fourThreeThree = seedData.formations.find((formation) => formation.id === "formation-433");
    const threeFourThree = seedData.formations.find((formation) => formation.id === "formation-343");

    const firstReport = evaluateFormation({ squad: barcelona, formation: fourThreeThree, context });
    const secondReport = evaluateFormation({ squad: barcelona, formation: threeFourThree, context });

    const narrativeDiffers =
      firstReport.risks.length !== secondReport.risks.length ||
      firstReport.suggestions.length !== secondReport.suggestions.length ||
      firstReport.dependencies.length !== secondReport.dependencies.length;

    expect(narrativeDiffers).toBe(true);
  });

  it("produces different trade-offs for Barcelona 4-3-3 vs 3-4-3", () => {
    const barcelona = seedData.squads.find((squad) => squad.id === "squad-barcelona");
    const fourThreeThree = seedData.formations.find((formation) => formation.id === "formation-433");
    const threeFourThree = seedData.formations.find((formation) => formation.id === "formation-343");

    const firstReport = evaluateFormation({ squad: barcelona, formation: fourThreeThree, context });
    const secondReport = evaluateFormation({ squad: barcelona, formation: threeFourThree, context });

    const firstSet = new Set(firstReport.tradeOffs);
    const secondSet = new Set(secondReport.tradeOffs);
    const tradeOffsDiffer =
      firstSet.size !== secondSet.size ||
      [...firstSet].some((entry) => !secondSet.has(entry));

    expect(tradeOffsDiffer).toBe(true);
    expect(firstReport.tradeOffs.length >= 1 || secondReport.tradeOffs.length >= 1).toBe(true);
  });
});
