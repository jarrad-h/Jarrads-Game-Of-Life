class Simulation {
  constructor(grid, ruleEngine, renderer) {
    this.grid = grid;
    this.ruleEngine = ruleEngine;
    this.renderer = renderer;
    this.running = false;
    this.intervalId = null;
    this.speed = 200; // ms per tick
    this.tickCount = 0;
  }

  tick() {
    if (this.ruleEngine) {
      this.grid = this.ruleEngine.evaluate(this.grid);
    }
    this.tickCount++;
    this.renderer.render(this.grid);
    if (this.onTick) this.onTick(this.tickCount, this.grid);
  }

  play() {
    if (this.running) return;
    this.running = true;
    this.intervalId = setInterval(() => this.tick(), this.speed);
  }

  pause() {
    this.running = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  setSpeed(ms) {
    this.speed = ms;
    if (this.running) {
      this.pause();
      this.play();
    }
  }

  reset(initFn) {
    this.pause();
    this.tickCount = 0;
    this.grid = new Grid(this.grid.width, this.grid.height, initFn);
    // Preserve ambient map across resets
    if (this.ambientMap) this.grid.ambientMap = this.ambientMap;
    this.renderer.render(this.grid);
    if (this.onTick) this.onTick(0, this.grid);
  }
}
