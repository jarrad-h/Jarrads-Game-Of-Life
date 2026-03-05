# Jarrad's Game of Life — Project Memory

## What This Is
A Conway's Game of Life variant with multi-cell types and energy mechanics. Web-based (vanilla HTML/JS/Canvas, no frameworks).

## Architecture

### Cell Types
- **empty** — background, default state
- **resource** — energy source (blue), slowly spreads, consumed by organisms
- **organism** — living cells (green), extended Conway rules + energy dependency

### Cell State
Plain object: `{ type, energy, age, specialization, meta }`. Factory in `js/cell.js`.

### Rule System (`js/rules/rule-engine.js`)
Rules are objects: `{ name, phase, priority, appliesTo(cell, neighbors), evaluate(cell, neighbors, x, y, grid) → partial state | null }`.

Phases run sequentially: `resource → energy → life → specialization`
Within a phase: highest priority matching rule wins per cell.
Grid is double-buffered between phases (reads current, writes next).

### How to Add a New Rule
1. Create a rule object with name, phase, priority, appliesTo, evaluate
2. Call `engine.addRule(rule)` in a register function
3. Call that register function in `index.html`'s init script

### How to Add a New Cell Type
1. Define rules for it in a new file under `js/rules/`
2. Register a draw style: `renderer.registerCellStyle('typename', drawFn)`
3. Add to the paint selector in `index.html`

## File Map
| File | Purpose | Lines |
|------|---------|-------|
| `index.html` | Entry point, loads scripts, init code | ~80 |
| `css/style.css` | Layout and theming | ~70 |
| `js/cell.js` | Cell factory and clone | ~18 |
| `js/grid.js` | 2D grid, neighbors, toroidal wrap, clone | ~60 |
| `js/renderer.js` | Canvas drawing, per-type styles | ~60 |
| `js/simulation.js` | Tick loop, play/pause/step/speed | ~45 |
| `js/ui.js` | DOM control wiring, click-to-paint | ~70 |
| `js/rules/rule-engine.js` | Rule registry and phased evaluation | ~55 |
| `js/rules/life-rules.js` | Organism birth/survival/death | ~45 |
| `js/rules/resource-rules.js` | Resource spreading and regen | ~25 |
| `js/rules/energy-rules.js` | Metabolism, feeding, depletion | ~40 |

## Conventions
- No frameworks, no build tools, no npm
- All globals: createCell, cloneCell, Grid, RuleEngine, Renderer, Simulation, initUI, register*Rules
- Cell colors: organism=green (intensity=energy), resource=blue, empty=dark navy
- Toroidal grid (wraps at edges)

## Future Extension Points
- **Organs**: Add `detection` phase, scan neighborhoods for patterns, tag via `cell.meta`
- **Specialization**: Use `cell.specialization` field + rules in `specialization` phase
- **New cell types**: Rules + renderer style, no core changes needed
