function registerLifeRules(engine) {
  // Organism birth: empty cell + birth-count organism neighbors (+ resource if required)
  engine.addRule({
    name: 'organism-birth',
    phase: 'life',
    priority: 10,
    appliesTo: (cell) => cell.type === 'empty',
    evaluate: (cell, neighbors) => {
      const orgNeighbors = neighbors.filter(n => n.type === 'organism');
      const orgCount = orgNeighbors.length;
      const resCount = neighbors.filter(n => n.type === 'resource').length;

      if (LifeConfig.birth.has(orgCount) &&
          (!LifeConfig.requireResource || resCount >= 1)) {
        // Inherit traits from fittest parent (highest energy)
        let traits = null;
        if (typeof createTraits === 'function') {
          const parent = orgNeighbors.reduce((a, b) => (a.energy > b.energy ? a : b), orgNeighbors[0]);
          traits = parent.traits ? inheritTraits(parent.traits) : createTraits();
        }
        return { type: 'organism', energy: 50, age: 0, specialization: null, traits, meta: {} };
      }
      return null;
    }
  });

  // Organism survival: survival-count organism neighbors
  engine.addRule({
    name: 'organism-survival',
    phase: 'life',
    priority: 5,
    appliesTo: (cell) => cell.type === 'organism',
    evaluate: (cell, neighbors) => {
      const orgCount = neighbors.filter(n => n.type === 'organism').length;
      if (LifeConfig.survival.has(orgCount)) {
        return { age: cell.age + 1 };
      }
      return null;
    }
  });

  // Organism death: not in survival set or no energy
  engine.addRule({
    name: 'organism-death',
    phase: 'life',
    priority: 1,
    appliesTo: (cell) => cell.type === 'organism',
    evaluate: (cell, neighbors) => {
      const orgCount = neighbors.filter(n => n.type === 'organism').length;
      if (!LifeConfig.survival.has(orgCount) || cell.energy <= 0) {
        return { type: 'empty', energy: 0, age: 0, specialization: null, traits: null, meta: {} };
      }
      return null;
    }
  });
}
