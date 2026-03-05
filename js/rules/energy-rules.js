function registerEnergyRules(engine) {
  // Combined metabolism + feeding for organisms
  engine.addRule({
    name: 'organism-energy',
    phase: 'energy',
    priority: 10,
    appliesTo: (cell) => cell.type === 'organism',
    evaluate: (cell, neighbors) => {
      const orgCount = neighbors.filter(n => n.type === 'organism').length;
      const drain = orgCount >= 3 ? 2 : 1;

      // Feed from adjacent resources
      const resourceNeighbors = neighbors.filter(n => n.type === 'resource');
      let feed = 0;
      if (resourceNeighbors.length > 0) {
        const richest = resourceNeighbors.reduce((a, b) => a.energy > b.energy ? a : b);
        feed = Math.min(5, richest.energy);
      }

      const newEnergy = Math.min(100, cell.energy - drain + feed);
      return { energy: newEnergy };
    }
  });

  // Resource depletion: resources near organisms lose energy
  engine.addRule({
    name: 'resource-depletion',
    phase: 'energy',
    priority: 5,
    appliesTo: (cell) => cell.type === 'resource',
    evaluate: (cell, neighbors) => {
      const orgCount = neighbors.filter(n => n.type === 'organism').length;
      if (orgCount === 0) return null;

      const drain = orgCount * 2;
      const newEnergy = cell.energy - drain;

      if (newEnergy <= 0) {
        return { type: 'empty', energy: 0 };
      }
      return { energy: newEnergy };
    }
  });
}
