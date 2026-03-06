// Cell factory — plain objects, cheap to create and clone
function createCell(type = 'empty', overrides = {}) {
  return {
    type,                    // 'empty' | 'resource' | 'organism'
    energy: 0,               // 0-100, organism dies at 0
    age: 0,                  // ticks alive
    specialization: null,    // future: 'membrane', 'nerve', etc.
    traits: null,            // organism traits: { locomotion, efficiency, ... }
    meta: {},                // open bag for rule-specific data
    ...overrides
  };
}

function cloneCell(cell) {
  return {
    ...cell,
    traits: cell.traits ? { ...cell.traits } : null,
    meta: { ...cell.meta }
  };
}
