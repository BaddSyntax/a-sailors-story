export const KTS = 0.514444;
export const YD = 0.9144;
export const NM = 1852;
export const DEG = Math.PI / 180;
export const TAU = Math.PI * 2;

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
/** Wrap to [-PI, PI). */
export const wrap = (a: number) => { a = (a + Math.PI) % TAU; return (a < 0 ? a + TAU : a) - Math.PI; };
/** Nautical bearing (clockwise from north) from a to b. x is east, y is north. */
export const bearing = (ax: number, ay: number, bx: number, by: number) => Math.atan2(bx - ax, by - ay);
export const approach = (v: number, to: number, step: number) => (v < to ? Math.min(to, v + step) : Math.max(to, v - step));

export class Rng {
  s: number;
  constructor(seed: number) { this.s = seed >>> 0; }
  next() { let t = (this.s = (this.s + 0x6d2b79f5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  range(a: number, b: number) { return a + (b - a) * this.next(); }
  gauss() { return Math.sqrt(-2 * Math.log(1 - this.next())) * Math.cos(TAU * this.next()); }
  chance(p: number) { return this.next() < p; }
}
