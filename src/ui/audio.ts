/** Every sound is synthesised here, so the game ships no audio files. */
export class Sound {
  ctx: AudioContext | null = null; master!: GainNode; noise!: AudioBuffer; vol = 0.6; engine?: { g: GainNode; o: OscillatorNode; f: BiquadFilterNode }; last = new Map<string, number>();
  start() {
    if (this.ctx) { void this.ctx.resume(); return; }
    try { this.ctx = new AudioContext(); } catch { return; }
    const c = this.ctx; this.master = c.createGain(); this.master.gain.value = this.vol; const comp = c.createDynamicsCompressor(); this.master.connect(comp).connect(c.destination);
    this.noise = c.createBuffer(1, c.sampleRate * 3, c.sampleRate); const d = this.noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = b * 0.6 + w * 0.4; d[i] = b; }
    const sea = c.createBufferSource(); sea.buffer = this.noise; sea.loop = true; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; const g = c.createGain(); g.gain.value = 0.05; sea.connect(f).connect(g).connect(this.master); sea.start();
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 34; const ef = c.createBiquadFilter(); ef.type = 'lowpass'; ef.frequency.value = 90; const eg = c.createGain(); eg.gain.value = 0; o.connect(ef).connect(eg).connect(this.master); o.start(); this.engine = { g: eg, o, f: ef };
  }
  setVol(v: number) { this.vol = v; if (this.ctx) this.master.gain.value = v; }
  setEngine(speed: number, near: number) { if (this.engine && this.ctx) { this.engine.g.gain.setTargetAtTime(0.10 * near * (0.3 + speed * 0.7), this.ctx.currentTime, 0.4); this.engine.o.frequency.setTargetAtTime(24 + speed * 26, this.ctx.currentTime, 0.6); } }
  /** Filtered noise burst with a pitched thump underneath. */
  private burst(id: string, gap: number, delay: number, gain: number, dur: number, f0: number, f1: number, thump = 0) {
    const c = this.ctx; if (!c || gain < 0.004) return; const t = c.currentTime + delay; if (t - (this.last.get(id) ?? -9) < gap) return; this.last.set(id, t);
    const s = c.createBufferSource(); s.buffer = this.noise; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.master); s.start(t, Math.random() * 1.5, dur + 0.1);
    if (thump) { const o = c.createOscillator(), h = c.createGain(); o.frequency.setValueAtTime(thump, t); o.frequency.exponentialRampToValueAtTime(thump * 0.35, t + dur * 0.6); h.gain.setValueAtTime(gain * 0.9, t); h.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.7); o.connect(h).connect(this.master); o.start(t); o.stop(t + dur); }
  }
  /** Distance attenuates, muffles, and delays by the speed of sound. */
  private far(d: number) { return { g: 1 / (1 + d / 900), delay: Math.min(8, d / 340), m: 1 / (1 + d / 4000) }; }
  gun(cal: number, d: number, fast: boolean) { const a = this.far(d), k = Math.min(1, cal / 400); this.burst('gun' + (cal < 60 ? 's' : cal < 200 ? 'm' : 'l'), cal < 60 ? 0.07 : 0.05, fast ? 0 : a.delay, a.g * (cal < 60 ? 0.10 : 0.35 + 0.5 * k), cal < 60 ? 0.12 : 0.5 + k * 1.8, (cal < 60 ? 3200 : 2600 - 1500 * k) * a.m + 120, 70, cal < 60 ? 0 : 130 - 80 * k); }
  splash(cal: number, d: number) { const a = this.far(d); this.burst('spl', 0.09, 0, a.g * Math.min(0.35, cal / 900), 1.1, 1800 * a.m + 200, 260); }
  boom(size: number, d: number, fast: boolean) { const a = this.far(d); this.burst('boom', 0.06, fast ? 0 : a.delay, Math.min(1, a.g * (0.35 + size * 0.2)), 0.9 + size * 0.5, 1700 * a.m + 100, 50, 80); }
  under(d: number, depth: number) { const a = this.far(d); this.burst('und', 0.12, 0, a.g * 0.7 * Math.max(0.3, 1 - depth / 300), 2.2, 420, 45, 55); }
  ping() { const c = this.ctx; if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 1420; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.07, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5); o.connect(g).connect(this.master); o.start(t); o.stop(t + 1.6); }
  missile(len: number, d: number, fast: boolean) { const a = this.far(d); this.burst('msl', 0.1, fast ? 0 : a.delay, a.g * 0.6, 2.2 + len * 0.15, 1500 * a.m + 200, 240, 0); this.burst('ms2', 0.1, fast ? 0 : a.delay, a.g * 0.35, 1.2, 4200 * a.m + 200, 900, 0); }
  /** The puff of air or powder that sends off a torpedo or a depth charge. */
  tube() { this.burst('tub', 0.08, 0, 0.3, 0.45, 1300, 220, 60); }
  flak(d: number, k: number) { const a = this.far(d); this.burst('flk', 0.08, 0, a.g * 0.22 * k, 0.5, 1500 * a.m + 100, 90, 90); }
  jet(d: number) { const a = this.far(d); this.burst('jet', 0.5, 0, a.g * 0.4, 2.6, 2600 * a.m + 200, 350); }
  nuke(d: number, fast: boolean) { const a = this.far(d * 0.05); this.burst('nuk', 1, fast ? 0 : Math.min(6, d / 340), 0.95 * a.g, 9, 700, 28, 38); this.burst('nk2', 1, fast ? 0.5 : Math.min(6, d / 340) + 0.8, 0.6 * a.g, 12, 260, 24, 26); }
  click() { this.burst('clk', 0.02, 0, 0.12, 0.04, 3500, 900); }
  alarm() { const c = this.ctx; if (!c) return; for (let i = 0; i < 3; i++) { const t = c.currentTime + i * 0.22, o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = 620; g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17); o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.18); } }
}
