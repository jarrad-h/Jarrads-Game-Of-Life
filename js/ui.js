function initUI(simulation) {
  const playBtn = document.getElementById('play-btn');
  const stepBtn = document.getElementById('step-btn');
  const resetBtn = document.getElementById('reset-btn');
  const speedSlider = document.getElementById('speed-slider');
  const speedLabel = document.getElementById('speed-label');
  const tickLabel = document.getElementById('tick-count');
  const orgCount = document.getElementById('organism-count');
  const resCount = document.getElementById('resource-count');
  const cellTypeSelect = document.getElementById('cell-type');

  // Play/Pause toggle
  playBtn.addEventListener('click', () => {
    if (simulation.running) {
      simulation.pause();
      playBtn.textContent = 'Play';
    } else {
      simulation.play();
      playBtn.textContent = 'Pause';
    }
  });

  // Step
  stepBtn.addEventListener('click', () => {
    if (!simulation.running) simulation.tick();
  });

  // Reset
  resetBtn.addEventListener('click', () => {
    simulation.reset(defaultInit);
    playBtn.textContent = 'Play';
  });

  // Speed slider
  speedSlider.addEventListener('input', () => {
    const ms = parseInt(speedSlider.value);
    simulation.setSpeed(ms);
    speedLabel.textContent = ms + 'ms';
  });

  // Click-to-paint on canvas
  const canvas = simulation.renderer.canvas;
  let painting = false;

  function paintCell(e) {
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / simulation.renderer.cellSize);
    const y = Math.floor((e.clientY - rect.top) / simulation.renderer.cellSize);
    const type = cellTypeSelect.value;

    let cell;
    if (type === 'organism') {
      cell = createCell('organism', { energy: 50 });
    } else if (type === 'resource') {
      cell = createCell('resource', { energy: 20 });
    } else {
      cell = createCell('empty');
    }
    simulation.grid.set(x, y, cell);
    simulation.renderer.render(simulation.grid);
  }

  canvas.addEventListener('mousedown', (e) => { painting = true; paintCell(e); });
  canvas.addEventListener('mousemove', (e) => { if (painting) paintCell(e); });
  canvas.addEventListener('mouseup', () => { painting = false; });
  canvas.addEventListener('mouseleave', () => { painting = false; });

  // Tick callback — update counters
  simulation.onTick = (tick, grid) => {
    tickLabel.textContent = tick;
    let orgs = 0, res = 0;
    grid.forEach(cell => {
      if (cell.type === 'organism') orgs++;
      if (cell.type === 'resource') res++;
    });
    orgCount.textContent = orgs;
    resCount.textContent = res;
  };
}
