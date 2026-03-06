// Configurable life rules using B/S notation
const LifeConfig = {
  birth: new Set([3]),
  survival: new Set([2, 3]),
  requireResource: true,

  presets: {
    'Conway (B3/S23)':             { birth: [3], survival: [2, 3], requireResource: true },
    'HighLife (B36/S23)':          { birth: [3, 6], survival: [2, 3], requireResource: true },
    'Day & Night (B3678/S34678)':  { birth: [3, 6, 7, 8], survival: [3, 4, 5, 6, 7, 8], requireResource: false },
    'Seeds (B2/S)':               { birth: [2], survival: [], requireResource: false },
  },

  getNotation() {
    const b = [...this.birth].sort().join('');
    const s = [...this.survival].sort().join('');
    return `B${b}/S${s}`;
  },

  getLogic() {
    const b = [...this.birth].sort().join(',');
    const s = [...this.survival].sort().join(',');
    return `nextAlive = (alive AND n\u2208{${s}}) OR (dead AND n\u2208{${b}})`;
  },

  applyPreset(name) {
    const preset = this.presets[name];
    if (!preset) return;
    this.birth = new Set(preset.birth);
    this.survival = new Set(preset.survival);
    this.requireResource = preset.requireResource;
  },

  toggleBirth(n) {
    if (this.birth.has(n)) this.birth.delete(n);
    else this.birth.add(n);
  },

  toggleSurvival(n) {
    if (this.survival.has(n)) this.survival.delete(n);
    else this.survival.add(n);
  }
};
