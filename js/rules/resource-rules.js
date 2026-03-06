function registerResourceRules(engine) {
  // Resource spreading: scales with ambient energy
  engine.addRule({
    name: 'resource-spread',
    phase: 'resource',
    priority: 10,
    appliesTo: (cell) => cell.type === 'empty',
    evaluate: (cell, neighbors, x, y, grid) => {
      const resCount = neighbors.filter(n => n.type === 'resource').length;
      const ambient = (grid.ambientMap && grid.ambientMap[y]) ? grid.ambientMap[y][x] : 0.5;
      if (resCount >= 2 && Math.random() < 0.02 * ambient) {
        return { type: 'resource', energy: 10 + ambient * 10 };
      }
      return null;
    }
  });

  // Resource regeneration: cap scales with ambient
  engine.addRule({
    name: 'resource-regen',
    phase: 'resource',
    priority: 5,
    appliesTo: (cell) => cell.type === 'resource',
    evaluate: (cell, neighbors, x, y, grid) => {
      const ambient = (grid.ambientMap && grid.ambientMap[y]) ? grid.ambientMap[y][x] : 0.5;
      const maxEnergy = 10 + 10 * ambient;
      if (cell.energy < maxEnergy) {
        return { energy: Math.min(maxEnergy, cell.energy + 0.5) };
      }
      return null;
    }
  });
}
