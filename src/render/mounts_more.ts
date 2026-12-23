import { Geo, K, hex, shade } from './geo.ts';
import type { P2 } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { barrel, bigTurret, openGun, scaled, tubes } from './mounts.ts';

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
  ukt2: (p) => tb(p, 2, 0.95), det2: (p) => tb(p, 2, 0.88), det1: (p) => tb(p, 1, 0.88),
};
