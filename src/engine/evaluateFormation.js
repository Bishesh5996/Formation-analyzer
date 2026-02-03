import weightsData from "./weights.json";

const categoryList = [
  "Defensive Stability",
  "Midfield Control",
  "Width & Progression",
  "Transition Security",
  "Role Fit & Depth"
];

const rolePriority = ["GK", "CB", "DM", "CM", "AM", "RB", "LB", "WB", "RW", "LW", "ST"];

const categoryRoles = {
  "Defensive Stability": ["GK", "CB", "RB", "LB", "WB", "DM"],
  "Midfield Control": ["DM", "CM", "AM"],
  "Width & Progression": ["RB", "LB", "WB", "RW", "LW"],
  "Transition Security": ["DM", "CB", "RB", "LB", "WB"],
  "Role Fit & Depth": []
};

const keyRoles = ["GK", "CB", "DM", "ST"];

function getFitScore(player, role) {
  if (!player) return { score: 0, fit: "unfilled" };
  if (player.primaryRole === role) {
    return { score: 1, fit: "primary" };
  }
  if (player.secondaryRoles.includes(role)) {
    return { score: 0.7, fit: "secondary" };
  }
  return { score: 0.4, fit: "out" };
}

function versatilityFactor(versatility) {
  return 1 + (versatility - 3) * 0.05;
}

function staminaFactor(stamina) {
  return Math.max(0.7, stamina / 100);
}

function normalizeWeights(weights) {
  const total = Object.values(weights).reduce((sum, value) => sum + value, 0);
  const normalized = {};
  categoryList.forEach((category) => {
    normalized[category] = Number(((weights[category] || 0) / total).toFixed(4));
  });
  return normalized;
}

function buildWeights(context) {
  const base = { ...weightsData.baseWeights };
  const modifiers = [
    weightsData.tacticalPriority[context.tacticalPriority] || {},
    weightsData.riskTolerance[context.riskTolerance] || {},
    weightsData.oppositionStyle[context.oppositionStyle] || {}
  ];

  const combined = { ...base };
  modifiers.forEach((modifier) => {
    Object.entries(modifier).forEach(([category, delta]) => {
      combined[category] = (combined[category] || 0) * (1 + delta);
    });
  });

  return normalizeWeights(combined);
}

function sortSlots(slots) {
  return [...slots].sort((a, b) => {
    const aIndex = rolePriority.indexOf(a.role);
    const bIndex = rolePriority.indexOf(b.role);
    return aIndex - bIndex;
  });
}

function findCandidates(players, role) {
  return players.map((player) => {
    const fit = getFitScore(player, role);
    const score = fit.score * versatilityFactor(player.versatility) * staminaFactor(player.stamina);
    return { player, fitType: fit.fit, fitScore: score };
  });
}

function assignPlayers(players, slots) {
  const available = players.filter((player) => player.availability);
  const assignments = [];
  const used = new Set();

  sortSlots(slots).forEach((slot) => {
    const candidates = findCandidates(available, slot.role)
      .filter((candidate) => !used.has(candidate.player.id))
      .sort((a, b) => b.fitScore - a.fitScore);

    if (candidates.length === 0) {
      assignments.push({ slotId: slot.id, role: slot.role, player: null, fitType: "unfilled", fitScore: 0 });
      return;
    }

    const best = candidates[0];
    used.add(best.player.id);
    assignments.push({ slotId: slot.id, role: slot.role, player: best.player, fitType: best.fitType, fitScore: best.fitScore });
  });

  return assignments;
}

function computeCategoryScore(assignments, roles, penalties) {
  const relevant = roles.length
    ? assignments.filter((assignment) => roles.includes(assignment.role))
    : assignments;

  if (relevant.length === 0) {
    return 0;
  }

  const baseScore =
    (relevant.reduce((sum, assignment) => sum + assignment.fitScore, 0) / relevant.length) * 100;
  return Math.max(0, Math.min(100, baseScore - penalties));
}

function detectDependencies(players, slots) {
  const dependencies = [];
  keyRoles.forEach((role) => {
    const roleSlots = slots.filter((slot) => slot.role === role).length;
    if (!roleSlots) return;

    const suitable = players.filter(
      (player) => player.primaryRole === role || player.secondaryRoles.includes(role)
    );

    if (suitable.length <= roleSlots) {
      dependencies.push(`Limited cover for ${role} roles (${suitable.length} suitable players).`);
    }
  });
  return dependencies;
}

export function evaluateFormation({ squad, formation, context }) {
  const assignments = assignPlayers(squad.players, formation.slots);
  const weights = buildWeights(context);
  const formationTags = formation.tags || [];

  const gaps = assignments
    .filter((assignment) => assignment.player === null)
    .map((assignment) => `No available player for ${assignment.role}.`);

  const outOfPosition = assignments.filter((assignment) => assignment.fitType === "out");
  const secondary = assignments.filter((assignment) => assignment.fitType === "secondary");

  const missingDM = formation.slots.some((slot) => slot.role === "DM") &&
    assignments.filter((assignment) => assignment.role === "DM" && assignment.fitType !== "primary").length > 0;

  const lowStaminaPlayers = assignments.filter(
    (assignment) => assignment.player && assignment.player.stamina < 70
  );

  const penalties = {
    defensive: (missingDM ? 15 : 0) + outOfPosition.length * 2,
    midfield: outOfPosition.length * 1.5,
    width: outOfPosition.length * 1.2,
    transition: (missingDM ? 12 : 0) + lowStaminaPlayers.length * 2,
    roleFit: outOfPosition.length * 4 + secondary.length * 2 + gaps.length * 6
  };

  const categoryScores = {
    "Defensive Stability": computeCategoryScore(assignments, categoryRoles["Defensive Stability"], penalties.defensive),
    "Midfield Control": computeCategoryScore(assignments, categoryRoles["Midfield Control"], penalties.midfield),
    "Width & Progression": computeCategoryScore(assignments, categoryRoles["Width & Progression"], penalties.width),
    "Transition Security": computeCategoryScore(assignments, categoryRoles["Transition Security"], penalties.transition),
    "Role Fit & Depth": computeCategoryScore(assignments, categoryRoles["Role Fit & Depth"], penalties.roleFit)
  };

  const totalScore = categoryList.reduce(
    (sum, category) => sum + categoryScores[category] * (weights[category] || 0),
    0
  );

  const strengths = [];
  const risks = [];
  const dependencies = detectDependencies(squad.players, formation.slots);
  const suggestions = [];
  const rawTradeOffs = [];

  const categoryReasons = {
    "Defensive Stability": "primary coverage across the defensive spine stabilizes the block.",
    "Midfield Control": "central roles are staffed by natural midfield profiles.",
    "Width & Progression": "wide roles are covered by natural wide/fullback profiles.",
    "Transition Security": "rest-defense roles and stamina support safer transitions.",
    "Role Fit & Depth": "role coverage minimizes out-of-position strain."
  };

  const categoryRiskReasons = {
    "Defensive Stability": "defensive coverage is stretched or relies on non-specialists.",
    "Midfield Control": "central balance is thin or lacks specialist coverage.",
    "Width & Progression": "wide progression relies on improvised roles.",
    "Transition Security": "rest-defense roles or stamina levels are fragile.",
    "Role Fit & Depth": "role fit is reduced by gaps or out-of-position assignments."
  };

  const categorySuggestions = {
    "Defensive Stability": "Add a specialist CB/DM or adjust the back line to reduce exposure.",
    "Midfield Control": "Introduce an additional CM/DM or shift to a midfield-heavier shape.",
    "Width & Progression": "Increase wide role coverage or select a wider formation.",
    "Transition Security": "Prioritize higher-stamina DM/CB profiles or reduce transition load.",
    "Role Fit & Depth": "Re-balance roles to increase primary-position assignments."
  };
  if (missingDM) {
    risks.push("Defensive midfield role is not covered by a primary specialist.");
  }
  if (lowStaminaPlayers.length > 0) {
    risks.push("Several starters are below 70% stamina, reducing transition coverage.");
  }
  if (outOfPosition.length > 2) {
    risks.push("Multiple out-of-position assignments may reduce tactical clarity.");
  }

  const topCategories = [...categoryList]
    .sort((a, b) => categoryScores[b] - categoryScores[a])
    .slice(0, 2);
  topCategories.forEach((category) => {
    strengths.push(`${category}: ${categoryReasons[category]}`);
  });

  const riskThreshold = 68;
  const bottomCategories = [...categoryList]
    .sort((a, b) => categoryScores[a] - categoryScores[b])
    .slice(0, 2);
  bottomCategories.forEach((category) => {
    if (categoryScores[category] < riskThreshold) {
      risks.push(`${category}: ${categoryRiskReasons[category]}`);
      suggestions.push(categorySuggestions[category]);
    }
  });

  if (gaps.length > 0) {
    suggestions.push("Consider adjusting the formation or adding depth for uncovered roles.");
  }
  if (secondary.length > 2) {
    suggestions.push("Shift to a shape that aligns more closely with primary roles.");
  }
  if (context.tacticalPriority === "control" && categoryScores["Midfield Control"] < 70) {
    suggestions.push("Increase central control with an additional CM/DM option.");
  }
  if (context.oppositionStyle === "pressing" && categoryScores["Transition Security"] < 70) {
    suggestions.push("Prioritize secure outlets and press-resistant midfielders.");
  }

  if (formationTags.includes("needsWingbacks")) {
    const wingbacks = assignments.filter((assignment) => assignment.role === "WB" && assignment.player);
    if (wingbacks.length > 0) {
      const avgStamina = wingbacks.reduce((sum, assignment) => sum + assignment.player.stamina, 0) / wingbacks.length;
      if (avgStamina < 82) {
        risks.push("Wingback workload relies on below-ideal stamina levels.");
        suggestions.push("Rotate wingbacks or reduce their transition load.");
      }
      const secondaryWingbacks = wingbacks.filter((assignment) => assignment.fitType === "secondary");
      if (secondaryWingbacks.length > 0) {
        dependencies.push("Wingback roles depend on secondary-position coverage.");
        suggestions.push("Add a natural wingback option or adjust to a fullback system.");
      }
    }
  }

  if (formationTags.includes("needsDoublePivot")) {
    const dmAssignments = assignments.filter((assignment) => assignment.role === "DM");
    if (dmAssignments.length >= 2) {
      const sortedDM = [...dmAssignments].sort((a, b) => b.fitScore - a.fitScore);
      const secondDM = sortedDM[1];
      if (secondDM.player && (secondDM.fitType !== "primary" || secondDM.player.stamina < 78)) {
        risks.push("Second pivot role lacks a high-stamina primary specialist.");
        dependencies.push("Double pivot depends on non-specialist or low-stamina cover.");
        suggestions.push("Rotate a natural DM or adjust to a single-pivot shape.");
      }
    }
  }

  if (
    formationTags.includes("restDefenseHeavy") &&
    context.oppositionStyle === "transition" &&
    context.riskTolerance === "low"
  ) {
    risks.push("Rest-defense heavy structure may still face transition exposure in this context.");
    suggestions.push("Prefer a more stable shape or reinforce the rest-defense line.");
  }

  const sortedByScore = [...categoryList].sort((a, b) => categoryScores[b] - categoryScores[a]);
  const strongest = sortedByScore[0];
  const weakest = sortedByScore[sortedByScore.length - 1];
  if (categoryScores[strongest] - categoryScores[weakest] >= 8) {
    rawTradeOffs.push(`Emphasis on ${strongest} comes at the expense of ${weakest}.`);
  }

  if (formationTags.includes("needsWingbacks")) {
    rawTradeOffs.push("Wingback-intensive roles shift workload and transition responsibility to the flanks.");
  }
  if (formationTags.includes("needsDoublePivot")) {
    rawTradeOffs.push("Double pivot security can compress central space or reduce an advanced line slot.");
  }
  if (formationTags.includes("narrow")) {
    rawTradeOffs.push("Central compactness reduces natural width in possession.");
  }
  if (formationTags.includes("wide")) {
    rawTradeOffs.push("Width stretches the team and can leave more space to defend in transition.");
  }
  if (formationTags.includes("restDefenseHeavy")) {
    rawTradeOffs.push("Stability focus can reduce forward numbers or tempo in attack.");
  }

  const tradeOffs = Array.from(new Set(rawTradeOffs));

  if (risks.length === 0 && dependencies.length === 0 && suggestions.length === 0) {
    suggestions.push("Maintain current selection and monitor role balance across matches.");
  }

  if ((risks.length > 0 || dependencies.length > 0) && suggestions.length === 0) {
    suggestions.push("Adjust personnel or formation to address highlighted dependencies.");
  }

  const evidence = {
    engineVersion: "1.0.0",
    weightsVersion: weightsData.version,
    timestamp: new Date().toISOString(),
    dataSource: squad.name
  };

  return {
    totalScore: Number(totalScore.toFixed(2)),
    categoryScores,
    assignments,
    strengths,
    risks,
    gaps,
    dependencies,
    suggestions,
    tradeOffs,
    evidence,
    weights
  };
}

export function evaluateComparison({ squad, formations, context }) {
  return formations.map((formation) => ({
    formation,
    report: evaluateFormation({ squad, formation, context })
  }));
}
