// Cell factory — plain objects, cheap to create and clone
function createCell(type = 'empty', overrides = {}) {
  return {
    type,                    // 'empty' | 'resource' | 'organism'
    energy: 0,               // 0-100, organism dies at 0
    age: 0,                  // ticks alive
    specialization: null,    // future: 'membrane', 'nerve', etc.
    meta: {},                // open bag for rule-specific data
    ...overrides
  };
}

function cloneCell(cell) {
  return {
    ...cell,
    meta: { ...cell.meta }
  };
}
