import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { modernMount } from './mounts_mod.ts';
import { MORE } from './mounts_more.ts';
import { NEW } from './mounts_new.ts';
import { plain } from './mounts_extra.ts';
import { LIGHT } from './mounts_light.ts';
import { TURRETS } from './mounts_turret.ts';
import { MEDIUM } from './mounts_medium.ts';
import { VLS } from './mounts_vls.ts';
import { MSL } from './mounts_msl.ts';
import { ASW } from './mounts_asw.ts';

/** A weapon mount: `base` trains, `barrel` also elevates about its trunnion. All face +x. */
export interface MountModel { base: Geo; barrel: Geo | null; ys: number[]; tx: number; tz: number; muzzle: number; /** nothing runs back when it fires */ rigid?: boolean; /** vertical launch tubes, and the hatch that covers each; the hatch turns about its forward edge */ cells?: P2[]; lid?: Geo; hinge?: number; lidZ?: number }
export interface Paint { steel: V3; roof: V3; dark: V3 }
export const PAINT: Record<string, Paint> = {
  USA: { steel: hex(0x8592a0), roof: hex(0x748190), dark: hex(0x1d2024) },
  Germany: { steel: hex(0xa3a9aa), roof: hex(0x82898c), dark: hex(0x1b1d1f) },
  Britain: { steel: hex(0x8a9498), roof: hex(0x757f84), dark: hex(0x1b1e20) },
  Japan: { steel: hex(0x747b7e), roof: hex(0x646b6e), dark: hex(0x191b1c) },
  rn80: { steel: hex(0x8f999d), roof: hex(0x5f696b), dark: hex(0x1a1c1e) },
  SB: { steel: hex(0xb3b8b6), roof: hex(0x9aa09f), dark: hex(0x1d1f20) },
  HSF: { steel: hex(0x9aa1a2), roof: hex(0x767d80), dark: hex(0x1b1d1f) },
  merch: { steel: hex(0x808a8d), roof: hex(0x6c7678), dark: hex(0x1c1e1f) },
  merchJ: { steel: hex(0x737877), roof: hex(0x626766), dark: hex(0x1a1b1b) },
  pt: { steel: hex(0x5d6c52), roof: hex(0x55634b), dark: hex(0x181b17) },
  ussub: { steel: hex(0x5f6a71), roof: hex(0x3f464b), dark: hex(0x15171a) },
  usn80: { steel: hex(0x98a1a6), roof: hex(0x5d666c), dark: hex(0x1a1c1e) },
  bund: { steel: hex(0x8e979a), roof: hex(0x5c656a), dark: hex(0x1a1c1e) },
  plan: { steel: hex(0xa3abae), roof: hex(0x59636a), dark: hex(0x1a1c1e) },
  ssn: { steel: hex(0x2b2f33), roof: hex(0x24282b), dark: hex(0x0e1011) },
  ussr: { steel: hex(0x9aa9b1), roof: hex(0x77868e), dark: hex(0x1a1d1f) },
  ussrsub: { steel: hex(0x30363a), roof: hex(0x292e31), dark: hex(0x101213) },
  uboat: { steel: hex(0x868f93), roof: hex(0x6c7478), dark: hex(0x191b1d) },
};
const mirror = (p: P2[]): P2[] => [...p, ...p.map(([x, y]): P2 => [x, -y]).reverse()];

export function barrel(len: number, r0: number, r1: number, col: V3, bag = 0, brake = false) {
  const g = new Geo(), dark = hex(0x16181a);
  if (bag) g.tube([-0.3, 0, 0], [bag, 0, 0], r0 * 1.75, r0 * 1.25, hex(0x3a3631), 10, K.CANVAS);
  g.tube([0, 0, 0], [len * 0.42, 0, 0], r0, r0 * 0.86, col, 10, K.STEEL, false); g.tube([len * 0.42, 0, 0], [len, 0, 0], r0 * 0.76, r1, col, 10);
  g.tube([len - r1 * 1.6, 0, 0], [len, 0, 0], r1 * 1.12, r1 * 1.12, brake ? dark : shade(col, 0.85), 10); g.tube([len, 0, 0], [len + 0.02, 0, 0], r1 * 0.66, r1 * 0.66, dark, 8, K.DARK);
  return g;
}

export function bigTurret(p: Paint, o: { outline: P2[]; top: P2[]; h: number; ears: [number, number, number] | null; gun: Geo; ys: number[]; tx: number; tz: number; muzzle: number; hoods: [number, number][] }): MountModel {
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

export function light(p: Paint, n: number, len: number, r: number, tub: number, crew: boolean): MountModel {
  const g = new Geo(), sp = r * 6, w = (n > 2 ? 2 : 1);
  g.cyl(0, 0, 0, 0.35, tub * 0.62, tub * 0.62, p.steel, p.roof); g.box(-0.1, 0, 0.35, tub * 0.75, 0.3 + sp * n * 0.55, 0.75, p.steel, shade(p.roof, 1.1));
  if (crew) { g.box(0.45, 0.75 * w, 0.4, 0.12, 0.8 * w, 0.95, p.steel, p.steel); g.box(0.45, -0.75 * w, 0.4, 0.12, 0.8 * w, 0.95, p.steel, p.steel); for (const s of [1, -1]) g.box(-0.55, s * tub * 0.4, 0.35, 0.4, 0.4, 0.7, p.dark, shade(p.roof, 0.6)); }
  const ys = n === 4 ? [0.95, 0.68, -0.68, -0.95].map((y) => y * tub * 0.45) : n === 2 ? [0.14, -0.14].map((y) => y * tub) : [0];
  return { base: g, barrel: barrel(len, r * 1.9, r, p.dark, 0, true), ys, tx: 0.25, tz: 0.95, muzzle: len };
}

export function tubes(p: Paint, n: number): MountModel {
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

/** Hand-worked gun on an open mounting, with an optional splinter shield. */
export function openGun(p: Paint, len: number, r: number, shield: number, n = 1): MountModel {
  const g = new Geo(), s = Math.max(1, r / 0.13), h = 1.0 * s;
  g.cyl(0, 0, 0, 0.22, 1.15 * s, 1.15 * s, p.steel, p.roof, K.DECK); g.cyl(0, 0, 0.2, h * 0.85, 0.62 * s, 0.62 * s, p.steel, p.roof, K.STEEL, 0.72); g.box(-0.35 * s, 0, h * 0.85, 1.7 * s, (0.5 + (n - 1) * 0.5) * s, 0.4 * s, p.steel, shade(p.roof, 1.1));
  for (const q of [1, -1]) { g.box(-0.25 * s, q * (0.6 + (n - 1) * 0.3) * s, h * 0.8, 0.6 * s, 0.16, 0.6 * s, p.steel, p.dark); g.box(-0.75 * s, q * 0.75 * s, 0.75 * s, 0.35, 0.35, 0.12, p.dark, shade(p.roof, 0.6)); }
  if (shield) { g.prism(mirror([[0.95 * s, 0], [0.95 * s, shield * 0.7], [0.35 * s, shield], [-0.7 * s, shield], [-0.7 * s, shield - 0.12], [0.3 * s, shield - 0.14], [0.8 * s, shield * 0.62], [0.8 * s, 0]]), 0.3, h + 1.1 * s, p.steel, shade(p.roof, 1.15)); g.box(0.55 * s, 0, h + 1.05 * s, 0.8 * s, shield * 1.25, 0.08, p.steel, p.roof); }
  return { base: g, barrel: barrel(len, r, r * 0.62, shade(p.steel, 0.92)), ys: n === 1 ? [0] : [0.3 * s, -0.3 * s], tx: 0.25 * s, tz: h + 0.25 * s, muzzle: len };
}
/** The same model at another size. */
export function scaled(m: MountModel, k: number): MountModel { const base = new Geo(), b = m.barrel ? new Geo() : null; base.add(m.base, 0, 0, 0, 0, k); b?.add(m.barrel!, 0, 0, 0, 0, k); return { base, barrel: b, ys: m.ys.map((y) => y * k), tx: m.tx * k, tz: m.tz * k, muzzle: m.muzzle * k }; }

const cache = new Map<string, MountModel>();
export function mountModel(id: string, nation: string): MountModel {
  const key = id + nation; let m = cache.get(key); if (m) return m;
  const p = PAINT[nation] ?? PAINT.USA, drawn = LIGHT[id] ?? TURRETS[id] ?? MEDIUM[id] ?? VLS[id] ?? MSL[id] ?? ASW[id]; if (drawn) { m = drawn(p); cache.set(key, m); return m; }
  switch (id) {
    case 'us16_50': m = bigTurret(p, { outline: [[6.4, 0], [6.4, 4.1], [4.9, 5.6], [-7.2, 5.6], [-9.7, 4.2], [-9.7, 0]], top: [[4.4, 0], [4.4, 3.9], [3.6, 5.0], [-7.0, 5.1], [-9.4, 3.9], [-9.4, 0]], h: 3.7, ears: [-6.3, 6.9, 1.5], gun: barrel(16.4, 0.62, 0.36, shade(p.steel, 0.95), 1.7), ys: [2.97, 0, -2.97], tx: 4.6, tz: 1.75, muzzle: 16.4, hoods: [[2.6, 4.2], [2.6, -4.2], [-5.0, 2.8], [-5.0, -2.8]] }); break;
    case 'de38_52': m = bigTurret(p, { outline: [[5.6, 0], [5.6, 2.9], [3.9, 5.1], [-4.8, 5.4], [-8.2, 3.2], [-8.2, 0]], top: [[3.2, 0], [3.2, 2.6], [2.2, 3.7], [-4.6, 4.0], [-7.4, 2.7], [-7.4, 0]], h: 3.9, ears: [-5.0, 6.0, 1.3], gun: barrel(15.4, 0.6, 0.33, shade(p.steel, 0.95), 1.5), ys: [1.38, -1.38], tx: 4.2, tz: 1.8, muzzle: 15.4, hoods: [[1.2, 3.0], [1.2, -3.0], [-3.2, 2.6], [-3.2, -2.6]] }); break;
    case 'de15_55': m = bigTurret(p, { outline: [[2.9, 0], [2.9, 1.5], [1.9, 2.6], [-2.6, 2.7], [-4.1, 1.6], [-4.1, 0]], top: [[1.7, 0], [1.7, 1.3], [1.1, 1.9], [-2.4, 2.0], [-3.7, 1.3], [-3.7, 0]], h: 2.6, ears: null, gun: barrel(6.6, 0.24, 0.13, shade(p.steel, 0.95), 0.5), ys: [0.6, -0.6], tx: 2.2, tz: 1.2, muzzle: 6.6, hoods: [[0.6, 1.1], [0.6, -1.1]] }); break;
    case 'us5_38t': m = bigTurret(p, { outline: [[1.9, 0], [1.9, 1.7], [1.4, 2.25], [-2.3, 2.25], [-2.7, 1.8], [-2.7, 0]], top: [[1.3, 0], [1.3, 1.6], [0.9, 2.05], [-2.2, 2.05], [-2.5, 1.7], [-2.5, 0]], h: 2.9, ears: null, gun: barrel(3.7, 0.19, 0.12, shade(p.steel, 0.95), 0.35), ys: [1.0, -1.0], tx: 1.5, tz: 1.45, muzzle: 3.7, hoods: [[-0.2, 1.4], [-0.2, -1.4]] }); break;
    case 'us5_38s': m = bigTurret(p, { outline: [[1.8, 0], [1.8, 1.0], [1.2, 1.65], [-1.7, 1.65], [-2.2, 1.2], [-2.2, 0]], top: [[1.1, 0], [1.1, 0.9], [0.7, 1.4], [-1.6, 1.45], [-1.9, 1.05], [-1.9, 0]], h: 2.7, ears: null, gun: barrel(3.9, 0.19, 0.12, shade(p.steel, 0.95), 0.35), ys: [0], tx: 1.4, tz: 1.35, muzzle: 3.9, hoods: [[-0.1, 0.95], [-0.9, -0.95]] }); break;
    case 'de105_65': { const g = new Geo(); g.cyl(0, 0, 0, 0.5, 1.7, 1.7, p.steel, p.roof); g.prism(mirror([[1.4, 0], [1.4, 1.5], [0.7, 1.9], [-1.0, 1.9], [-1.0, 1.6], [0.4, 1.4], [0.7, 1.1], [0.7, 0]]), 0.5, 2.1, p.steel, p.roof); g.box(-0.6, 0, 0.5, 1.8, 1.5, 1.0, p.steel, shade(p.roof, 0.8)); m = { base: g, barrel: barrel(5.0, 0.16, 0.1, shade(p.steel, 0.95), 0.3), ys: [0.33, -0.33], tx: 1.0, tz: 1.5, muzzle: 5 }; break; }
    case 'de88_45': { const g = new Geo(); g.cyl(0, 0, 0, 0.9, 0.55, 0.55, p.steel, p.roof, K.STEEL, 0.75); g.box(-0.3, 0, 0.9, 1.5, 0.5, 0.35, p.steel, p.roof); for (const s of [1, -1]) g.box(-0.2, s * 0.55, 0.85, 0.5, 0.16, 0.6, p.steel, p.dark); m = { base: g, barrel: barrel(3.5, 0.13, 0.07, p.steel), ys: [0], tx: 0.2, tz: 1.35, muzzle: 3.5 }; break; }
    case 'uk15_42': m = bigTurret(p, { outline: [[4.9, 0], [4.9, 2.9], [3.5, 4.6], [-4.6, 4.7], [-7.4, 3.0], [-7.4, 0]], top: [[3.9, 0], [3.9, 2.7], [2.8, 4.2], [-4.4, 4.4], [-7.0, 2.8], [-7.0, 0]], h: 3.6, ears: [-5.1, 4.9, 1.4], gun: barrel(13.0, 0.62, 0.35, shade(p.steel, 0.95), 1.3), ys: [1.22, -1.22], tx: 3.8, tz: 1.75, muzzle: 13, hoods: [[1.0, 2.6], [1.0, -2.6], [-3.4, 0]] }); break;
    case 'uk14_45q': m = bigTurret(p, { outline: [[6.0, 0], [6.0, 5.0], [4.4, 6.7], [-6.4, 6.7], [-9.0, 4.6], [-9.0, 0]], top: [[5.0, 0], [5.0, 4.8], [3.8, 6.3], [-6.2, 6.4], [-8.6, 4.3], [-8.6, 0]], h: 3.5, ears: [-6.7, 7.2, 1.4], gun: barrel(12.2, 0.55, 0.32, shade(p.steel, 0.95), 1.3), ys: [3.66, 1.22, -1.22, -3.66], tx: 4.9, tz: 1.7, muzzle: 12.2, hoods: [[2.2, 4.6], [2.2, -4.6], [-5.6, 2.8], [-5.6, -2.8]] }); break;
    case 'uk14_45t': m = bigTurret(p, { outline: [[5.4, 0], [5.4, 2.7], [4.0, 4.3], [-5.6, 4.3], [-7.6, 2.8], [-7.6, 0]], top: [[4.4, 0], [4.4, 2.5], [3.4, 3.9], [-5.4, 4.0], [-7.2, 2.5], [-7.2, 0]], h: 3.4, ears: [-5.6, 5.4, 1.3], gun: barrel(12.2, 0.55, 0.32, shade(p.steel, 0.95), 1.3), ys: [1.22, -1.22], tx: 4.3, tz: 1.7, muzzle: 12.2, hoods: [[1.6, 2.4], [1.6, -2.4]] }); break;
    case 'uk525': m = bigTurret(p, { outline: [[2.6, 0], [2.6, 1.8], [1.7, 2.7], [-2.6, 2.8], [-3.6, 1.8], [-3.6, 0]], top: [[1.6, 0], [1.6, 1.6], [1.0, 2.3], [-2.4, 2.4], [-3.2, 1.5], [-3.2, 0]], h: 2.9, ears: null, gun: barrel(5.4, 0.2, 0.12, shade(p.steel, 0.95), 0.45), ys: [1.2, -1.2], tx: 2.0, tz: 1.4, muzzle: 5.4, hoods: [[0.2, 1.6], [0.2, -1.6]] }); break;
    case 'uk4': m = openGun(p, 4.3, 0.15, 1.75, 2); break;
    case 'ukpom': m = light(p, 4, 1.7, 0.09, 2.5, true); m.base.box(-1.0, 0, 0.35, 1.0, 3.2, 1.1, p.steel, shade(p.roof, 1.15)); break;
    case 'de28_52': m = bigTurret(p, { outline: [[4.6, 0], [4.6, 3.3], [3.2, 4.7], [-4.2, 4.9], [-6.9, 3.0], [-6.9, 0]], top: [[2.6, 0], [2.6, 3.0], [1.8, 3.7], [-4.0, 3.9], [-6.2, 2.5], [-6.2, 0]], h: 3.4, ears: [-4.4, 5.3, 1.2], gun: barrel(11.6, 0.46, 0.25, shade(p.steel, 0.95), 1.1), ys: [1.8, 0, -1.8], tx: 3.4, tz: 1.6, muzzle: 11.6, hoods: [[0.8, 2.6], [0.8, -2.6]] }); break;
    case 'de15s': m = bigTurret(p, { outline: [[1.5, 0], [1.5, 0.9], [0.8, 1.6], [-1.5, 1.6], [-1.5, 0]], top: [[0.9, 0], [0.9, 0.7], [0.4, 1.2], [-1.4, 1.3], [-1.4, 0]], h: 2.3, ears: null, gun: barrel(6.4, 0.22, 0.13, shade(p.steel, 0.95), 0.4), ys: [0], tx: 1.0, tz: 1.3, muzzle: 6.4, hoods: [[-0.3, 0.7]] }); break;
    case 'jp127': m = bigTurret(p, { outline: [[2.3, 0], [2.3, 1.2], [1.5, 2.0], [-2.3, 2.1], [-3.0, 1.4], [-3.0, 0]], top: [[1.4, 0], [1.4, 1.1], [0.9, 1.7], [-2.2, 1.8], [-2.7, 1.2], [-2.7, 0]], h: 2.5, ears: null, gun: barrel(5.0, 0.17, 0.11, shade(p.steel, 0.95), 0.4), ys: [0.55, -0.55], tx: 1.8, tz: 1.25, muzzle: 5, hoods: [[-0.6, 1.0]] }); break;
    case 'us5_38o': m = openGun(p, 4.0, 0.17, 0); break;
    case 'us3_50': m = openGun(p, 3.5, 0.11, 0); break;
    case 'jp8_40': m = openGun(p, 2.9, 0.1, 0.95); break;
    case 'us37': m = scaled(openGun(p, 3.0, 0.1, 0.8), 0.6); break;
    case 'us50t': m = scaled(light(p, 2, 1.5, 0.045, 0.75, false), 0.85); m.base.ring(0, 0, 0, 0.75, 0.72, 0.07, p.steel, 16); break;
    case 'us11q': m = light(p, 4, 1.9, 0.055, 1.8, true); break;
    case 'jp46': m = bigTurret(p, { outline: [[6.9, 0], [6.9, 4.7], [5.0, 7.0], [-6.6, 7.3], [-9.6, 5.0], [-9.6, 0]], top: [[4.8, 0], [4.8, 4.2], [3.6, 6.1], [-6.4, 6.7], [-9.2, 4.6], [-9.2, 0]], h: 4.2, ears: [-7.0, 8.2, 1.5], gun: barrel(16.4, 0.74, 0.42, shade(p.steel, 0.95), 1.9), ys: [3.05, 0, -3.05], tx: 4.9, tz: 1.9, muzzle: 16.4, hoods: [[2.4, 5], [2.4, -5], [-4.4, 3.2], [-4.4, -3.2]] }); break;
    case 'jp155': m = bigTurret(p, { outline: [[3.4, 0], [3.4, 1.9], [2.3, 3.1], [-3.4, 3.3], [-5.2, 2.3], [-5.2, 0]], top: [[2.1, 0], [2.1, 1.7], [1.5, 2.6], [-3.2, 2.9], [-4.8, 2.0], [-4.8, 0]], h: 2.7, ears: [-3.4, 3.9, 0.9], gun: barrel(7.6, 0.25, 0.14, shade(p.steel, 0.95), 0.7), ys: [1.2, 0, -1.2], tx: 2.5, tz: 1.25, muzzle: 7.6, hoods: [[0.6, 1.7], [-2.4, 0]] }); break;
    case 'jp127hl': m = bigTurret(p, { outline: [[1.7, 0], [1.7, 1.2], [1.1, 1.75], [-1.5, 1.8], [-2.0, 1.2], [-2.0, 0]], top: [[1.1, 0], [1.1, 1.0], [0.7, 1.45], [-1.4, 1.55], [-1.8, 1.0], [-1.8, 0]], h: 2.2, ears: null, gun: barrel(3.9, 0.17, 0.1, shade(p.steel, 0.95), 0.35), ys: [0.42, -0.42], tx: 1.2, tz: 1.25, muzzle: 3.9, hoods: [[-0.6, 1.0]] }); break;
    case 'jp25tr': m = light(p, 3, 1.7, 0.05, 1.2, false); break;
    case 'jp25t': m = light(p, 2, 1.7, 0.05, 1.1, false); break;
    case 'mk15q': case 'g7a4': m = tubes(p, 4); break;
    case 't90': { m = scaled(tubes(p, 3), 1.12); m.base.prism([[-4.6, -1.5], [0.6, -1.5], [1.4, -0.9], [1.4, 0.9], [0.6, 1.5], [-4.6, 1.5]], 0.5, 2.35, p.steel, p.roof, K.STEEL, [[-4.4, -1.15], [0.4, -1.15], [1.0, -0.7], [1.0, 0.7], [0.4, 1.15], [-4.4, 1.15]]); break; }
    case 'mk8': { const g = new Geo(); g.tube([-3.0, 0, 0.55], [2.7, 0, 0.62], 0.31, 0.31, p.steel, 12); g.tube([2.7, 0, 0.62], [3.2, 0, 0.63], 0.35, 0.35, shade(p.steel, 0.85), 12); g.tube([3.19, 0, 0.63], [3.22, 0, 0.63], 0.29, 0.29, p.dark, 12, K.DARK); for (const x of [-2, 0, 1.8]) { g.box(x, 0, 0, 0.35, 0.8, 0.4, p.steel, p.roof); g.tube([x, 0, 0.58], [x + 0.1, 0, 0.58], 0.35, 0.35, shade(p.steel, 0.75), 12); } g.tube([-3.3, 0, 0.55], [-3, 0, 0.55], 0.16, 0.3, p.dark, 8); m = { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 3.3 }; break; }
    case 'us40q': m = light(p, 4, 2.35, 0.07, 1.9, true); break;
    case 'us40t': m = light(p, 2, 2.35, 0.07, 1.5, true); break;
    case 'de37': m = light(p, 2, 2.9, 0.06, 1.3, false); break;
    case 'us20': case 'de20': { m = light(p, 1, 1.5, 0.035, 0.7, false); m.base.box(0.35, 0, 0.5, 0.06, 0.95, 0.8, p.steel, shade(p.steel, 1.1)); break; }
    case 'mk15': m = tubes(p, 5); break;
    case 'dcrail': case 'jprail': { const g = new Geo(); for (const s of [1, -1]) g.box(-1.5, s * 0.5, 0, 6.5, 0.12, 0.9, p.steel, shade(p.steel, 1.1)); for (let i = 0; i < 8; i++) g.tube([1.2 - i * 0.72, -0.42, 0.55], [1.2 - i * 0.72, 0.42, 0.55], 0.33, 0.33, shade(p.dark, 2), 10); m = { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 }; break; }
    case 'kgun': case 'jpthrow': { const g = new Geo(); g.box(0, 0, 0, 0.8, 0.8, 0.3, p.steel, p.roof); g.tube([0, 0, 0.3], [0.5, 0, 0.9], 0.14, 0.14, p.steel); g.tube([0.55, -0.42, 1.05], [0.55, 0.42, 1.05], 0.28, 0.28, shade(p.dark, 2), 10); for (let i = 0; i < 3; i++) g.tube([-1, -0.42 + i * 0.0, 0.3 + i * 0.5], [-1, 0.42, 0.3 + i * 0.5], 0.26, 0.26, shade(p.dark, 2), 10); m = { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 }; break; }
    default: m = MORE[id]?.(p) ?? NEW[id]?.(p) ?? modernMount(id, p) ?? plain(id, p);
  }
  cache.set(key, m);
  return m;
}
