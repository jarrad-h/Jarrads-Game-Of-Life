# Jarrad's Game of Life

A Conway's Game of Life variant with multi-cell types and energy mechanics.

## How to Run

Open `index.html` in any modern browser. No build step, no dependencies.

## Cell Types

- **Organism** (green) — Living cells. Follow Conway-like rules (2-3 neighbors to survive, exactly 3 to be born). Must consume energy from resources or they starve.
- **Resource** (blue) — Energy sources that slowly spread and regenerate. Consumed by adjacent organisms.
- **Empty** (dark) — Background. Can become a resource or organism.

## Controls

- **Play/Pause** — Start/stop the simulation
- **Step** — Advance one tick
- **Reset** — Randomize the grid
- **Speed** — Adjust tick rate (50ms-1000ms)
- **Paint** — Click on the grid to place organisms, resources, or erase cells

## Emergent Dynamics

Organisms must stay near resources to survive. Populations that consume all nearby resources starve. Resources regrow slowly, creating boom/bust cycles.

## Extending

The rule system is modular. See `CLAUDE.md` for architecture details and how to add new rules or cell types.