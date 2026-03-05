function registerResourceRules(engine) {
  // Resource spreading: empty cell with 2+ resource neighbors has small chance
  engine.addRule({
    name: 'resource-spread',
    phase: 'resource',
    priority: 10,
    appliesTo: (cell) => cell.type === 'empty',
    evaluate: (cell, neighbors) => {
      const resCount = neighbors.filter(n => n.type === 'resource').length;
      if (resCount >= 2 && Math.random() < 0.02) {
        return { type: 'resource', energy: 20 };
      }
      return null;
    }
  });

  // Resource regeneration: slowly regen to cap
  engine.addRule({
    name: 'resource-regen',
    phase: 'resource',
    priority: 5,
    appliesTo: (cell) => cell.type === 'resource',
    evaluate: (cell) => {
      if (cell.energy < 20) {
        return { energy: Math.min(20, cell.energy + 0.5) };
      }
      return null;
    }
  });
}
