# Jarrad's Game of Life — Project Memory

## What This Is
A Conway's Game of Life variant with multi-cell types, energy mechanics, ambient energy gradients, mutable traits, and configurable B/S life rules. Web-based (vanilla HTML/JS/Canvas, no frameworks).

## Architecture

### Cell Types
- **empty** — background, shows subtle ambient energy tint
- **resource** — energy source (blue), spreads near ambient hotspots, consumed by organisms
- **organism** — living cells (green/teal), configurable Conway rules + energy + heritable traits

### Cell State
Plain object: `{ type, energy, age, specialization, traits, meta }`. Factory in `js/cell.js`.
- `traits`: object with mutable values (locomotion, efficiency) — organisms only
- `meta`: open bag for rule-specific flags (e.g., `moved`)

### Rule System (`js/rules/rule-engine.js`)
Rules are objects: `{ name, phase, priority, appliesTo(cell, neighbors), evaluate(cell, neighbors, x, y, grid) → partial state | null }`.

Phases run sequentially: `resource → energy → movement → life → specialization`
Within a phase: highest priority matching rule wins per cell.
Grid is double-buffered between phases (reads current, writes next).
Movement phase has special post-processing for `grid.pendingMoves` (two-cell swaps).

### Ambient Energy Gradient (`js/ambient-map.js`)
- `generateAmbientMap(width, height)` → 2D float array (0–1) using gaussian hotspots
- Stored as `grid.ambientMap`, passed through phases
- Affects resource spread probability and regen cap
- Visualized as subtle background tint on empty cells

### Trait System (`js/traits.js`)
- `TRAIT_DEFS` config: each trait has min, max, default, mutationRate, mutationStep
- Current traits: `locomotion` (0–1, movement chance), `efficiency` (0.5–1.5, metabolism multiplier)
- `createTraits()`, `inheritTraits(parent)` — inheritance with random mutations
- **To add a new trait**: add one entry to `TRAIT_DEFS`. That's it.

### Life Rules Config (`js/life-config.js`)
- `LifeConfig` object: birth Set, survival Set, requireResource flag
- Presets: Conway B3/S23, HighLife B36/S23, Day & Night B3678/S34678, Seeds B2/S
- UI: toggle buttons for counts 0–8, preset dropdown, live notation display

### How to Add a New Rule
1. Create a rule object with name, phase, priority, appliesTo, evaluate
2. Call `engine.addRule(rule)` in a register function
3. Call that register function in `index.html`'s init script

### How to Add a New Cell Type
1. Define rules for it in a new file under `js/rules/`
2. Register a draw style: `renderer.registerCellStyle('typename', drawFn)`
3. Add to the paint selector in `index.html`

### How to Add a New Trait
1. Add an entry to `TRAIT_DEFS` in `js/traits.js`
2. Reference it in the relevant rule's evaluate function

## File Map
| File | Purpose |
|------|---------|
| `index.html` | Entry point, loads scripts, init code |
| `css/style.css` | Layout, theming, rule panel styles |
| `js/cell.js` | Cell factory (with traits) and clone |
| `js/grid.js` | 2D grid, neighbors, toroidal wrap, clone |
| `js/ambient-map.js` | Gaussian hotspot ambient energy map |
| `js/traits.js` | Extensible trait system (TRAIT_DEFS, inherit, mutate) |
| `js/life-config.js` | Configurable B/S rules with presets |
| `js/renderer.js` | Canvas drawing, ambient tint, locomotion viz |
| `js/simulation.js` | Tick loop, play/pause/step/speed |
| `js/ui.js` | Controls, click-to-paint, B/S toggle wiring |
| `js/rules/rule-engine.js` | Rule registry, phased eval, pending moves |
| `js/rules/life-rules.js` | Organism birth/survival/death (reads LifeConfig) |
| `js/rules/resource-rules.js` | Resource spreading/regen (uses ambient map) |
| `js/rules/energy-rules.js` | Metabolism (uses efficiency trait), feeding |
| `js/rules/movement-rules.js` | Locomotion (uses locomotion trait) |

## Conventions
- No frameworks, no build tools, no npm
- All globals: createCell, cloneCell, Grid, RuleEngine, Renderer, Simulation, initUI, LifeConfig, TRAIT_DEFS, createTraits, inheritTraits, generateAmbientMap, register*Rules
- Cell colors: organism=green (teal if mobile), resource=blue, empty=dark with ambient tint
- Toroidal grid (wraps at edges)

## Future Extension Points
- **Organs**: Add `detection` phase, scan neighborhoods for patterns, tag via `cell.meta`
- **Specialization**: Use `cell.specialization` field + rules in `specialization` phase
- **New cell types**: Rules + renderer style, no core changes needed
- **New traits**: One entry in `TRAIT_DEFS` + rule reference
