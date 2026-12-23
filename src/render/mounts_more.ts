import { Geo, K, hex, shade } from './geo.ts';
import type { P2 } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { barrel, bigTurret, light, openGun, scaled, tubes } from './mounts.ts';

/** A gunhouse from its main sizes, for turrets that are not drawn plate by plate. `cut` slopes the face, `taper` narrows the roof. */
export interface House { f: number; b: number; w: number; h: number; n: number; len: number; r: number; gap: number; cut?: number; taper?: number; ears?: number; round?: number }
export function house(p: Paint, o: House): MountModel {
  const { f, b, w } = o, c = o.cut ?? 1, k = o.taper ?? 0.88, q = o.round ?? 0.3, out: P2[] = [[f, 0], [f, w * 0.6], [f - w * q, w], [-b + w * 0.45, w], [-b, w * 0.6], [-b, 0]];
  const top: P2[] = [[f - c, 0], [f - c, w * 0.6 * k], [f - c - w * q * 0.6, w * k], [-b + w * 0.45, w * k], [-b + 0.3, w * 0.6 * k], [-b + 0.3, 0]], ys = Array.from({ length: o.n }, (_, i) => ((o.n - 1) / 2 - i) * o.gap);
  return bigTurret(p, { outline: out, top, h: o.h, ears: o.ears ? [-b * 0.62, w + o.ears, 1.3] : null, gun: barrel(o.len, o.r, o.r * 0.56, shade(p.steel, 0.95), o.r * 2.3), ys, tx: f - c * 0.55 - 0.25, tz: o.h * 0.48, muzzle: o.len, hoods: o.h > 2.6 ? [[f * 0.2, w * 0.55], [f * 0.2, -w * 0.55]] : [] });
}
function casemate(p: Paint, len: number, r: number): MountModel { const g = new Geo(), dk = hex(0x1d1f21); g.cyl(0, 0, 0.1, 2.4, 1.75, 1.75, p.steel, shade(p.roof, 1.1), K.STEEL, 1, 20); g.box(1.55, 0, 0.75, 0.5, 0.8, 1.0, dk, dk, K.DARK); return { base: g, barrel: barrel(len, r, r * 0.6, shade(p.steel, 0.95)), ys: [0], tx: 1.2, tz: 1.25, muzzle: len }; }
const tb = (p: Paint, n: number, k = 1) => scaled(tubes(p, n), k);
export const MORE: Record<string, (p: Paint) => MountModel> = {
  uk12_45: (p) => house(p, { f: 4.6, b: 5.6, w: 4.2, h: 2.9, n: 2, len: 10.6, r: 0.5, gap: 2.3, cut: 0.9, taper: 0.95, round: 0.5 }),
  uk135_45: (p) => house(p, { f: 4.9, b: 6.4, w: 4.4, h: 3.1, n: 2, len: 12, r: 0.55, gap: 2.4, cut: 0.9, taper: 0.95, round: 0.4 }),
  de305_50: (p) => house(p, { f: 4.6, b: 5.8, w: 4.4, h: 3, n: 2, len: 12, r: 0.48, gap: 2.4, cut: 1.7, taper: 0.8, round: 0.4 }),
  de28_50: (p) => house(p, { f: 4.3, b: 5.4, w: 4.2, h: 2.9, n: 2, len: 11.2, r: 0.45, gap: 2.3, cut: 1.6, taper: 0.8, round: 0.4 }),
  de15_45: (p) => openGun(p, 5.4, 0.19, 1.5), de15_45c: (p) => casemate(p, 4.6, 0.2), uk6_45: (p) => openGun(p, 5.6, 0.2, 1.5), uk6_45c: (p) => casemate(p, 4.6, 0.2),
  uk4_50: (p) => openGun(p, 4.4, 0.14, 1.2), uk4_40: (p) => openGun(p, 3.6, 0.13, 1), uk12pdr: (p) => scaled(openGun(p, 4.2, 0.11, 0), 0.85), de88tb: (p) => openGun(p, 3.5, 0.11, 0.95),
  us16_45: (p) => house(p, { f: 6.2, b: 9.6, w: 5.6, h: 3.7, n: 3, len: 14.6, r: 0.6, gap: 2.95, cut: 1.7, taper: 0.92, ears: 1.2 }),
  us8_55: (p) => house(p, { f: 4.4, b: 6.2, w: 3.9, h: 2.8, n: 3, len: 8.6, r: 0.32, gap: 1.7, cut: 1.3, taper: 0.92, ears: 0.8 }), us6_47: (p) => house(p, { f: 3.8, b: 5.4, w: 3.4, h: 2.5, n: 3, len: 5.6, r: 0.24, gap: 1.4, cut: 1.2, taper: 0.92, ears: 0.7 }),
  us5_25: (p) => openGun(p, 2.7, 0.15, 0), de28_54: (p) => house(p, { f: 4.8, b: 7.2, w: 4.9, h: 3.4, n: 3, len: 12.4, r: 0.47, gap: 1.8, cut: 2, taper: 0.8, ears: 0.9 }), de203_60: (p) => house(p, { f: 3.9, b: 5.6, w: 3.4, h: 2.8, n: 2, len: 9.6, r: 0.33, gap: 2.1, cut: 1.7, taper: 0.78, ears: 0.8 }),
  de15_48t: (p) => house(p, { f: 2.8, b: 3.6, w: 2.4, h: 2.4, n: 2, len: 5.8, r: 0.22, gap: 1.2, cut: 1.2, taper: 0.78 }), de15_48: (p) => house(p, { f: 1.7, b: 1.5, w: 1.6, h: 2.3, n: 1, len: 5.9, r: 0.22, gap: 0, cut: 0.7, taper: 0.8 }),
  uk6_50t: (p) => house(p, { f: 3.6, b: 5, w: 3.5, h: 2.4, n: 3, len: 5.6, r: 0.24, gap: 1.95, cut: 0.9, taper: 0.92, round: 0.4 }), uk47_45: (p) => house(p, { f: 1.9, b: 1.6, w: 1.9, h: 2.4, n: 2, len: 4.2, r: 0.17, gap: 0.96, cut: 0.7, taper: 0.8 }), uk4_45s: (p) => openGun(p, 4, 0.13, 1.1),
  ukpom4: (p) => light(p, 4, 1.7, 0.08, 1.7, true), ukpom1: (p) => light(p, 1, 1.7, 0.08, 1.2, true),
  jp36_45: (p) => house(p, { f: 5, b: 6.8, w: 4.6, h: 3.4, n: 2, len: 13, r: 0.56, gap: 2.4, cut: 1.2, taper: 0.88, ears: 0.8, round: 0.5 }), jp41_45: (p) => house(p, { f: 5.4, b: 8, w: 5.1, h: 3.8, n: 2, len: 14.6, r: 0.64, gap: 2.6, cut: 1.7, taper: 0.86, ears: 1.1, round: 0.5 }),
  jp20_50: (p) => house(p, { f: 3.5, b: 4.6, w: 2.8, h: 2.5, n: 2, len: 8.2, r: 0.3, gap: 1.9, cut: 1.2, taper: 0.86, round: 0.4 }), jp15_50c: (p) => casemate(p, 5.2, 0.2), jp14_50c: (p) => casemate(p, 4.8, 0.19),
  t93q: (p) => { const m = tb(p, 4, 1.1); m.base.prism([[-4.4, -1.9], [0.4, -1.9], [1.2, -1.2], [1.2, 1.2], [0.4, 1.9], [-4.4, 1.9]], 0.5, 2.3, p.steel, p.roof, K.STEEL, [[-4.2, -1.5], [0.2, -1.5], [0.9, -0.9], [0.9, 0.9], [0.2, 1.5], [-4.2, 1.5]]); return m; },
  g7a3: (p) => tb(p, 3), g7a1: (p) => { const g = new Geo(); g.tube([-3.6, 0, 0.6], [2.4, 0, 0.62], 0.36, 0.36, p.steel, 12); g.tube([2.4, 0, 0.62], [2.9, 0, 0.62], 0.42, 0.42, shade(p.steel, 0.85), 12); g.box(-0.6, 0, 0, 5, 0.9, 0.35, p.steel, p.roof); return { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 3 }; },
  ukt4: (p) => tb(p, 4), ukt3: (p) => tb(p, 3), hedgehog: (p) => { const g = new Geo(); g.box(0, 0, 0, 2.2, 1.6, 0.4, p.steel, p.roof); for (let i = 0; i < 24; i++) g.tube([-0.8 + (i % 6) * 0.32, -0.6 + Math.floor(i / 6) * 0.4, 0.4], [-0.5 + (i % 6) * 0.32, -0.6 + Math.floor(i / 6) * 0.4, 1.35], 0.06, 0.09, p.dark, 5); return { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 }; },
  ukt2: (p) => tb(p, 2, 0.95), det2: (p) => tb(p, 2, 0.88), det1: (p) => tb(p, 1, 0.88),
};
