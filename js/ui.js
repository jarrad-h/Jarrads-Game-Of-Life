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
      const traits = typeof createTraits === 'function' ? createTraits() : null;
      cell = createCell('organism', { energy: 50, traits });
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

  // --- B/S Rules UI ---
  initLifeRulesUI();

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

function initLifeRulesUI() {
  const notation = document.getElementById('bs-notation');
  const logic = document.getElementById('rule-logic');
  const presetSelect = document.getElementById('preset-select');
  const requireRes = document.getElementById('require-resource');

  function updateDisplay() {
    notation.textContent = LifeConfig.getNotation();
    logic.textContent = LifeConfig.getLogic();
    // Update toggle button states
    document.querySelectorAll('.toggle-btn[data-set="birth"]').forEach(btn => {
      btn.classList.toggle('active', LifeConfig.birth.has(parseInt(btn.dataset.n)));
    });
    document.querySelectorAll('.toggle-btn[data-set="survival"]').forEach(btn => {
      btn.classList.toggle('active', LifeConfig.survival.has(parseInt(btn.dataset.n)));
    });
    requireRes.checked = LifeConfig.requireResource;
    presetSelect.value = '';
  }

  // Wire toggle buttons
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = parseInt(btn.dataset.n);
      if (btn.dataset.set === 'birth') LifeConfig.toggleBirth(n);
      else LifeConfig.toggleSurvival(n);
      updateDisplay();
    });
  });

  // Wire preset dropdown
  presetSelect.addEventListener('change', () => {
    if (presetSelect.value) {
      LifeConfig.applyPreset(presetSelect.value);
      updateDisplay();
    }
  });

  // Wire require-resource checkbox
  requireRes.addEventListener('change', () => {
    LifeConfig.requireResource = requireRes.checked;
  });

  updateDisplay();
}
