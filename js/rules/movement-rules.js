function registerMovementRules(engine) {
  engine.addRule({
    name: 'organism-move',
    phase: 'movement',
    priority: 10,
    appliesTo: (cell) => cell.type === 'organism' && cell.traits && cell.traits.locomotion > 0,
    evaluate: (cell, neighbors, x, y, grid) => {
      if (Math.random() >= cell.traits.locomotion) return null;

      // Find empty adjacent cells
      const coords = grid.getNeighborCoords(x, y);
      const emptyCoords = coords.filter(c => grid.get(c.x, c.y).type === 'empty');
      if (emptyCoords.length === 0) return null;

      // Pick random empty neighbor
      const dest = emptyCoords[Math.floor(Math.random() * emptyCoords.length)];

      // Queue the move — current cell becomes empty, organism moves to dest
      if (!grid.pendingMoves) grid.pendingMoves = [];
      grid.pendingMoves.push({
        destX: dest.x,
        destY: dest.y,
        organism: cloneCell(cell)
      });
      // Mark the organism as having moved (for energy cost)
      grid.pendingMoves[grid.pendingMoves.length - 1].organism.meta = {
        ...cell.meta,
        moved: true
      };

      // Current cell becomes empty
      return { type: 'empty', energy: 0, age: 0, specialization: null, traits: null, meta: {} };
    }
  });
}
