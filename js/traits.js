// Extensible trait system — add new traits by adding entries to TRAIT_DEFS
const TRAIT_DEFS = {
  locomotion: { min: 0, max: 1, default: 0, mutationRate: 0.1, mutationStep: 0.05 },
  efficiency: { min: 0.5, max: 1.5, default: 1.0, mutationRate: 0.1, mutationStep: 0.05 }
};

function createTraits(overrides = {}) {
  const traits = {};
  for (const [key, def] of Object.entries(TRAIT_DEFS)) {
    traits[key] = overrides[key] !== undefined ? overrides[key] : def.default;
  }
  return traits;
}

function inheritTraits(parentTraits) {
  const traits = {};
  for (const [key, def] of Object.entries(TRAIT_DEFS)) {
    let value = parentTraits[key] !== undefined ? parentTraits[key] : def.default;

    // Apply mutation
    if (Math.random() < def.mutationRate) {
      const delta = (Math.random() < 0.5 ? -1 : 1) * def.mutationStep;
      value = Math.max(def.min, Math.min(def.max, value + delta));
    }

    traits[key] = value;
  }
  return traits;
}

function cloneTraits(traits) {
  if (!traits) return null;
  return { ...traits };
}
