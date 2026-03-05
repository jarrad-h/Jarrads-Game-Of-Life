class Grid {
  constructor(width, height, initFn) {
    this.width = width;
    this.height = height;
    this.cells = [];
    for (let y = 0; y < height; y++) {
      this.cells[y] = [];
      for (let x = 0; x < width; x++) {
        this.cells[y][x] = initFn ? initFn(x, y) : createCell();
      }
    }
  }

  // Toroidal wrapping
  wrap(x, y) {
    return [
      ((x % this.width) + this.width) % this.width,
      ((y % this.height) + this.height) % this.height
    ];
  }

  get(x, y) {
    const [wx, wy] = this.wrap(x, y);
    return this.cells[wy][wx];
  }

  set(x, y, cell) {
    const [wx, wy] = this.wrap(x, y);
    this.cells[wy][wx] = cell;
  }

  getNeighborCoords(x, y) {
    const coords = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const [wx, wy] = this.wrap(x + dx, y + dy);
        coords.push({ x: wx, y: wy });
      }
    }
    return coords;
  }

  getNeighbors(x, y) {
    return this.getNeighborCoords(x, y).map(c => this.get(c.x, c.y));
  }

  forEach(callback) {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        callback(this.cells[y][x], x, y);
      }
    }
  }

  clone() {
    const g = new Grid(this.width, this.height);
    this.forEach((cell, x, y) => g.set(x, y, cloneCell(cell)));
    return g;
  }
}
