function registerLifeRules(engine) {
  // Organism birth: empty cell + exactly 3 organism neighbors + at least 1 resource neighbor
  engine.addRule({
    name: 'organism-birth',
    phase: 'life',
    priority: 10,
    appliesTo: (cell) => cell.type === 'empty',
    evaluate: (cell, neighbors) => {
      const orgCount = neighbors.filter(n => n.type === 'organism').length;
      const resCount = neighbors.filter(n => n.type === 'resource').length;
      if (orgCount === 3 && resCount >= 1) {
        return { type: 'organism', energy: 50, age: 0, specialization: null, meta: {} };
      }
      return null;
    }
  });

  // Organism survival: 2-3 organism neighbors
  engine.addRule({
    name: 'organism-survival',
    phase: 'life',
    priority: 5,
    appliesTo: (cell) => cell.type === 'organism',
    evaluate: (cell, neighbors) => {
      const orgCount = neighbors.filter(n => n.type === 'organism').length;
      if (orgCount >= 2 && orgCount <= 3) {
        return { age: cell.age + 1 };
      }
      return null; // fall through to death rule
    }
  });

  // Organism death: wrong neighbor count or no energy
  engine.addRule({
    name: 'organism-death',
    phase: 'life',
    priority: 1,
    appliesTo: (cell) => cell.type === 'organism',
    evaluate: (cell, neighbors) => {
      const orgCount = neighbors.filter(n => n.type === 'organism').length;
      if (orgCount < 2 || orgCount > 3 || cell.energy <= 0) {
        return { type: 'empty', energy: 0, age: 0, specialization: null, meta: {} };
      }
      return null;
    }
  });
}
