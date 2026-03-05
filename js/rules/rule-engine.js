class RuleEngine {
  constructor() {
    this.rules = [];
    this.phaseOrder = ['resource', 'energy', 'life', 'specialization'];
  }

  addRule(rule) {
    this.rules.push(rule);
  }

  removeRule(name) {
    this.rules = this.rules.filter(r => r.name !== name);
  }

  getRulesByPhase(phase) {
    return this.rules
      .filter(r => r.phase === phase)
      .sort((a, b) => b.priority - a.priority); // higher priority first
  }

  evaluate(grid) {
    let current = grid;

    for (const phase of this.phaseOrder) {
      const rules = this.getRulesByPhase(phase);
      if (rules.length === 0) continue;

      const next = current.clone();

      current.forEach((cell, x, y) => {
        const neighbors = current.getNeighbors(x, y);
        let applied = false;

        for (const rule of rules) {
          if (applied) break; // first matching rule wins (highest priority)
          if (!rule.appliesTo(cell, neighbors)) continue;

          const result = rule.evaluate(cell, neighbors, x, y, current);
          if (result !== null && result !== undefined) {
            // Merge result onto cloned cell
            const target = next.get(x, y);
            Object.assign(target, result);
            // Preserve meta merging
            if (result.meta) {
              target.meta = { ...target.meta, ...result.meta };
            }
            applied = true;
          }
        }
      });

      current = next;
    }

    return current;
  }
}
