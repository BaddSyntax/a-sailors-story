import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';

/** A weapon mount: `base` trains, `barrel` also elevates about its trunnion. All face +x. */
export interface MountModel { base: Geo; barrel: Geo | null; ys: number[]; tx: number; tz: number; muzzle: number }
export interface Paint { steel: V3; roof: V3; dark: V3 }
export const PAINT: Record<string, Paint> = {
  USA: { steel: hex(0x8592a0), roof: hex(0x748190), dark: hex(0x1d2024) },
  Germany: { steel: hex(0xa3a9aa), roof: hex(0x82898c), dark: hex(0x1b1d1f) },
  uboat: { steel: hex(0x868f93), roof: hex(0x6c7478), dark: hex(0x191b1d) },
};
const mirror = (p: P2[]): P2[] => [...p, ...p.map(([x, y]): P2 => [x, -y]).reverse()];

function barrel(len: number, r0: number, r1: number, col: V3, bag = 0, brake = false) {
  const g = new Geo(), dark = hex(0x16181a);
  if (bag) g.tube([-0.3, 0, 0], [bag, 0, 0], r0 * 1.75, r0 * 1.25, hex(0x3a3631), 10, K.CANVAS);
  g.tube([0, 0, 0], [len * 0.42, 0, 0], r0, r0 * 0.86, col, 10, K.STEEL, false); g.tube([len * 0.42, 0, 0], [len, 0, 0], r0 * 0.76, r1, col, 10);
  g.tube([len - r1 * 1.6, 0, 0], [len, 0, 0], r1 * 1.12, r1 * 1.12, brake ? dark : shade(col, 0.85), 10); g.tube([len, 0, 0], [len + 0.02, 0, 0], r1 * 0.66, r1 * 0.66, dark, 8, K.DARK);
  return g;
}

function bigTurret(p: Paint, o: { outline: P2[]; top: P2[]; h: number; ears: [number, number, number] | null; gun: Geo; ys: number[]; tx: number; tz: number; muzzle: number; hoods: [number, number][] }): MountModel {
  const g = new Geo();
  g.prism(mirror(o.outline), 0, o.h * 0.62, p.steel, p.roof, K.STEEL);
  g.prism(mirror(o.outline), o.h * 0.62, o.h, p.steel, p.roof, K.STEEL, mirror(o.top));
  if (o.ears) { const [x, y, l] = o.ears; g.box(x, 0, o.h * 0.45, l, y * 2, o.h * 0.42, p.steel, p.roof); for (const s of [1, -1]) g.box(x + 0.1, s * (y - 0.25), o.h * 0.5, l * 0.8, 0.5, o.h * 0.42, shade(p.steel, 1.1), shade(p.roof, 1.15)); }
  for (const [x, y] of o.hoods) { g.box(x, y, o.h, 0.9, 0.7, 0.4, p.steel, shade(p.roof, 1.2)); g.box(x + 0.4, y, o.h + 0.08, 0.16, 0.5, 0.2, p.dark, p.dark, K.DARK); }
  // Roof plate joints, ladder rungs and ventilators.
  const xs = o.top.map((q) => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), w = Math.max(...o.top.map((q) => q[1]));
  for (let i = 1; i < 4; i++) g.box(x0 + ((x1 - x0) * i) / 4, 0, o.h, 0.09, w * 1.8, 0.05, shade(p.roof, 0.7));
  for (const s of [1, -1]) { g.cyl(x0 + 2.1, s * w * 0.45, o.h, o.h + 0.4, 0.42, 0.42, p.steel, shade(p.roof, 0.8)); g.box(x0 + 4.4, s * w * 0.55, o.h, 0.9, 0.9, 0.14, p.steel, shade(p.roof, 1.18)); }
  return { base: g, barrel: o.gun, ys: o.ys, tx: o.tx, tz: o.tz, muzzle: o.muzzle };
}

function light(p: Paint, n: number, len: number, r: number, tub: number, crew: boolean): MountModel {
  const g = new Geo(), sp = r * 6, w = (n > 2 ? 2 : 1);
  g.cyl(0, 0, 0, 0.35, tub * 0.62, tub * 0.62, p.steel, p.roof); g.box(-0.1, 0, 0.35, tub * 0.75, 0.3 + sp * n * 0.55, 0.75, p.steel, shade(p.roof, 1.1));
  if (crew) { g.box(0.45, 0.75 * w, 0.4, 0.12, 0.8 * w, 0.95, p.steel, p.steel); g.box(0.45, -0.75 * w, 0.4, 0.12, 0.8 * w, 0.95, p.steel, p.steel); for (const s of [1, -1]) g.box(-0.55, s * tub * 0.4, 0.35, 0.4, 0.4, 0.7, p.dark, shade(p.roof, 0.6)); }
  const ys = n === 4 ? [0.95, 0.68, -0.68, -0.95].map((y) => y * tub * 0.45) : n === 2 ? [0.14, -0.14].map((y) => y * tub) : [0];
  return { base: g, barrel: barrel(len, r * 1.9, r, p.dark, 0, true), ys, tx: 0.25, tz: 0.95, muzzle: len };
}

function tubes(p: Paint, n: number): MountModel {
  const g = new Geo();
  g.cyl(-0.2, 0, 0, 0.45, 1.5, 1.5, p.steel, p.roof);
  for (let i = 0; i < n; i++) {
    const y = (i - (n - 1) / 2) * 0.74;
    g.tube([-3.9, y, 0.95], [2.6, y, 0.95], 0.33, 0.33, p.steel, 10); g.tube([2.6, y, 0.95], [4.4, y, 0.95], 0.33, 0.35, shade(p.steel, 0.92), 10); g.tube([4.39, y, 0.95], [4.42, y, 0.95], 0.27, 0.27, p.dark, 10, K.DARK);
    for (const x of [-2.6, -0.6, 1.4]) g.tube([x, y, 0.95], [x + 0.16, y, 0.95], 0.37, 0.37, shade(p.steel, 0.75), 10);
    g.tube([-4.2, y, 0.95], [-3.9, y, 0.95], 0.18, 0.33, p.dark, 8);
  }
  g.box(-0.6, 0.2, 1.3, 2, 1.5, 1.0, p.steel, p.roof); g.box(0.1, 0.2, 1.8, 0.1, 1.1, 0.3, p.dark, p.dark, K.DARK);
  return { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 4.5 };
}

const cache = new Map<string, MountModel>();
export function mountModel(id: string, nation: string): MountModel {
  const key = id + nation; let m = cache.get(key); if (m) return m;
  const p = PAINT[nation];
  switch (id) {
    case 'us16_50': m = bigTurret(p, { outline: [[6.4, 0], [6.4, 4.1], [4.9, 5.6], [-7.2, 5.6], [-9.7, 4.2], [-9.7, 0]], top: [[4.4, 0], [4.4, 3.9], [3.6, 5.0], [-7.0, 5.1], [-9.4, 3.9], [-9.4, 0]], h: 3.7, ears: [-6.3, 6.9, 1.5], gun: barrel(16.4, 0.62, 0.36, shade(p.steel, 0.95), 1.7), ys: [2.97, 0, -2.97], tx: 4.6, tz: 1.75, muzzle: 16.4, hoods: [[2.6, 4.2], [2.6, -4.2], [-5.0, 2.8], [-5.0, -2.8]] }); break;
    case 'de38_52': m = bigTurret(p, { outline: [[5.6, 0], [5.6, 2.9], [3.9, 5.1], [-4.8, 5.4], [-8.2, 3.2], [-8.2, 0]], top: [[3.2, 0], [3.2, 2.6], [2.2, 3.7], [-4.6, 4.0], [-7.4, 2.7], [-7.4, 0]], h: 3.9, ears: [-5.0, 6.0, 1.3], gun: barrel(15.4, 0.6, 0.33, shade(p.steel, 0.95), 1.5), ys: [1.38, -1.38], tx: 4.2, tz: 1.8, muzzle: 15.4, hoods: [[1.2, 3.0], [1.2, -3.0], [-3.2, 2.6], [-3.2, -2.6]] }); break;
    case 'de15_55': m = bigTurret(p, { outline: [[2.9, 0], [2.9, 1.5], [1.9, 2.6], [-2.6, 2.7], [-4.1, 1.6], [-4.1, 0]], top: [[1.7, 0], [1.7, 1.3], [1.1, 1.9], [-2.4, 2.0], [-3.7, 1.3], [-3.7, 0]], h: 2.6, ears: null, gun: barrel(6.6, 0.24, 0.13, shade(p.steel, 0.95), 0.5), ys: [0.6, -0.6], tx: 2.2, tz: 1.2, muzzle: 6.6, hoods: [[0.6, 1.1], [0.6, -1.1]] }); break;
    case 'us5_38t': m = bigTurret(p, { outline: [[1.9, 0], [1.9, 1.7], [1.4, 2.25], [-2.3, 2.25], [-2.7, 1.8], [-2.7, 0]], top: [[1.3, 0], [1.3, 1.6], [0.9, 2.05], [-2.2, 2.05], [-2.5, 1.7], [-2.5, 0]], h: 2.9, ears: null, gun: barrel(3.7, 0.19, 0.12, shade(p.steel, 0.95), 0.35), ys: [1.0, -1.0], tx: 1.5, tz: 1.45, muzzle: 3.7, hoods: [[-0.2, 1.4], [-0.2, -1.4]] }); break;
    case 'us5_38s': m = bigTurret(p, { outline: [[1.8, 0], [1.8, 1.0], [1.2, 1.65], [-1.7, 1.65], [-2.2, 1.2], [-2.2, 0]], top: [[1.1, 0], [1.1, 0.9], [0.7, 1.4], [-1.6, 1.45], [-1.9, 1.05], [-1.9, 0]], h: 2.7, ears: null, gun: barrel(3.9, 0.19, 0.12, shade(p.steel, 0.95), 0.35), ys: [0], tx: 1.4, tz: 1.35, muzzle: 3.9, hoods: [[-0.1, 0.95], [-0.9, -0.95]] }); break;
    case 'de105_65': { const g = new Geo(); g.cyl(0, 0, 0, 0.5, 1.7, 1.7, p.steel, p.roof); g.prism(mirror([[1.4, 0], [1.4, 1.5], [0.7, 1.9], [-1.0, 1.9], [-1.0, 1.6], [0.4, 1.4], [0.7, 1.1], [0.7, 0]]), 0.5, 2.1, p.steel, p.roof); g.box(-0.6, 0, 0.5, 1.8, 1.5, 1.0, p.steel, shade(p.roof, 0.8)); m = { base: g, barrel: barrel(5.0, 0.16, 0.1, shade(p.steel, 0.95), 0.3), ys: [0.33, -0.33], tx: 1.0, tz: 1.5, muzzle: 5 }; break; }
    case 'de88_45': { const g = new Geo(); g.cyl(0, 0, 0, 0.9, 0.55, 0.55, p.steel, p.roof, K.STEEL, 0.75); g.box(-0.3, 0, 0.9, 1.5, 0.5, 0.35, p.steel, p.roof); for (const s of [1, -1]) g.box(-0.2, s * 0.55, 0.85, 0.5, 0.16, 0.6, p.steel, p.dark); m = { base: g, barrel: barrel(3.5, 0.13, 0.07, p.steel), ys: [0], tx: 0.2, tz: 1.35, muzzle: 3.5 }; break; }
    case 'us40q': m = light(p, 4, 2.35, 0.07, 1.9, true); break;
    case 'us40t': m = light(p, 2, 2.35, 0.07, 1.5, true); break;
    case 'de37': m = light(p, 2, 2.9, 0.06, 1.3, false); break;
    case 'us20': case 'de20': { m = light(p, 1, 1.5, 0.035, 0.7, false); m.base.box(0.35, 0, 0.5, 0.06, 0.95, 0.8, p.steel, shade(p.steel, 1.1)); break; }
    case 'mk15': m = tubes(p, 5); break;
    case 'dcrail': { const g = new Geo(); for (const s of [1, -1]) g.box(-1.5, s * 0.5, 0, 6.5, 0.12, 0.9, p.steel, shade(p.steel, 1.1)); for (let i = 0; i < 8; i++) g.tube([1.2 - i * 0.72, -0.42, 0.55], [1.2 - i * 0.72, 0.42, 0.55], 0.33, 0.33, shade(p.dark, 2), 10); m = { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 }; break; }
    case 'kgun': { const g = new Geo(); g.box(0, 0, 0, 0.8, 0.8, 0.3, p.steel, p.roof); g.tube([0, 0, 0.3], [0.5, 0, 0.9], 0.14, 0.14, p.steel); g.tube([0.55, -0.42, 1.05], [0.55, 0.42, 1.05], 0.28, 0.28, shade(p.dark, 2), 10); for (let i = 0; i < 3; i++) g.tube([-1, -0.42 + i * 0.0, 0.3 + i * 0.5], [-1, 0.42, 0.3 + i * 0.5], 0.26, 0.26, shade(p.dark, 2), 10); m = { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 }; break; }
    default: m = { base: new Geo(), barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 };
  }
  cache.set(key, m);
  return m;
}
