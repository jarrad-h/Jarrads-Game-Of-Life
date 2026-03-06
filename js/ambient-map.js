// Generates a 2D ambient energy map using scattered gaussian hotspots
function generateAmbientMap(width, height, options = {}) {
  const {
    hotspotCount = 15,
    minRadius = 5,
    maxRadius = 12
  } = options;

  // Generate random hotspots
  const hotspots = [];
  for (let i = 0; i < hotspotCount; i++) {
    hotspots.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: minRadius + Math.random() * (maxRadius - minRadius),
      intensity: 0.5 + Math.random() * 0.5
    });
  }

  // Build the map
  const map = [];
  for (let y = 0; y < height; y++) {
    map[y] = [];
    for (let x = 0; x < width; x++) {
      let value = 0;
      for (const h of hotspots) {
        const dx = x - h.x;
        const dy = y - h.y;
        const distSq = dx * dx + dy * dy;
        const rSq = h.radius * h.radius;
        // Gaussian falloff
        value += h.intensity * Math.exp(-distSq / (2 * rSq));
      }
      map[y][x] = Math.min(1, value);
    }
  }

  return map;
}
