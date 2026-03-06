class Renderer {
  constructor(canvas, cellSize = 10) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cellSize = cellSize;
    this.styles = {};
    this.ambientMap = null;

    // Default styles
    this.registerCellStyle('empty', (ctx, x, y, size, cell, renderer) => {
      // Subtle tint based on ambient energy
      const a = (renderer.ambientMap && renderer.ambientMap[y]) ? renderer.ambientMap[y][x] : 0;
      const r = Math.floor(26 + a * 15);
      const g = Math.floor(26 + a * 10);
      const b = Math.floor(46 + a * 20);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(x * size, y * size, size, size);
    });

    this.registerCellStyle('organism', (ctx, x, y, size, cell) => {
      // Green intensity based on energy, blue tint based on locomotion
      const g = Math.floor(100 + (cell.energy / 100) * 155);
      const locomotion = (cell.traits && cell.traits.locomotion) || 0;
      const b = Math.floor(40 + locomotion * 120);
      ctx.fillStyle = `rgb(30, ${g}, ${b})`;
      ctx.fillRect(x * size, y * size, size - 1, size - 1);
    });

    this.registerCellStyle('resource', (ctx, x, y, size, cell) => {
      const b = Math.floor(100 + (cell.energy / 20) * 155);
      ctx.fillStyle = `rgb(30, 60, ${Math.min(255, b)})`;
      ctx.fillRect(x * size, y * size, size - 1, size - 1);
    });
  }

  registerCellStyle(type, drawFn) {
    this.styles[type] = drawFn;
  }

  resize(grid) {
    this.canvas.width = grid.width * this.cellSize;
    this.canvas.height = grid.height * this.cellSize;
  }

  render(grid) {
    const ctx = this.ctx;
    const size = this.cellSize;
    const renderer = this;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    grid.forEach((cell, x, y) => {
      const drawFn = this.styles[cell.type];
      if (drawFn) {
        drawFn(ctx, x, y, size, cell, renderer);
      }
    });

    // Grid lines
    ctx.strokeStyle = '#0a0a15';
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= grid.width; x++) {
      ctx.beginPath();
      ctx.moveTo(x * size, 0);
      ctx.lineTo(x * size, grid.height * size);
      ctx.stroke();
    }
    for (let y = 0; y <= grid.height; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * size);
      ctx.lineTo(grid.width * size, y * size);
      ctx.stroke();
    }
  }
}
