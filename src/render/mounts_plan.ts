import { Geo, K, shade } from './geo.ts';
import type { P2 } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { DK, bar, gunTube, hood, mir, oval, rowOf, stack, two } from './mountkit.ts';
import { ASW } from './mounts_asw.ts';
import { MEDIUM, open } from './mounts_medium.ts';
import { TURRETS } from './mounts_turret.ts';

/* Mounts of the ironclad and pre-dreadnought years. Their weapon data is in sim/weapons_plan.ts. */
export interface Round { f: number; b: number; w: number; h: number; cal: number; l: number; gap: number; n?: number; /** how square the plan is: 2 is an ellipse */ q?: number; hoods?: P2[] }
/** Gunhouse with one curved wall and a nearly flat roof. */
export function round(p: Paint, o: Round): MountModel {
  const g = new Geo(), S = p.steel, q = o.q ?? 2.3, tz = o.h * 0.5, at = (k: number) => mir(oval(o.f * k, o.b * k, o.w * k, q, 12)), n = o.n ?? 2; stack(g, [[0, at(1)], [o.h * 0.86, at(0.985)], [o.h, at(0.93)]], S, shade(p.roof, 1.02)); g.cyl(0, 0, -0.25, 0.02, o.w * 0.98, o.w * 0.98, shade(S, 0.8), null, K.STEEL, 1, 26);
  const ys = n > 1 ? rowOf(n, o.gap) : [0]; for (const y of ys) { const e = o.f * Math.pow(Math.max(0.05, 1 - Math.pow(Math.abs(y) / o.w, q)), 1 / q); g.box(e - 0.16, y, tz - o.cal * 1.7, 0.5, o.cal * 3.6, o.cal * 4.6, shade(S, 0.92), S); g.box(e + 0.08, y, tz - o.cal * 1.3, 0.05, o.cal * 2.6, o.cal * 3.8, DK, DK, K.DARK); }
  for (const [x, y] of o.hoods ?? [[o.f * 0.15, 0], [o.f * 0.1, o.w * 0.55], [o.f * 0.1, -o.w * 0.55]]) hood(g, p, x, y, o.h, o.w * 0.28, o.w * 0.24, 0.45);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.2832, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), q) + Math.pow(Math.abs(s), q), -1 / q), R = c > 0 ? o.f : o.b; g.box(c * k * R * 0.99, s * k * o.w * 0.99, o.h * 0.82, 0.07, 0.07, 0.07, S, S); } two((s) => bar(g, [-o.b * 0.6, s * o.w * 0.35, o.h + 0.22], [o.f * 0.5, s * o.w * 0.35, o.h + 0.22], 0.025, S, 4));
  return { base: g, barrel: gunTube(p, { l: o.f + o.l, cal: o.cal, k: [0.3, 0.62] }), ys, tx: 0, tz, muzzle: o.f + o.l + 0.012 };
}
/** Muzzle of a broadside gun showing in a gunport. */
export function port(p: Paint, cal: number, l: number, r: number): MountModel { const g = new Geo(), S = shade(p.dark, 1.6); g.box(0.86, 0, 0.75, 0.2, 1.15, 1.25, DK, DK, K.DARK); two((s) => g.box(0.93, s * 0.64, 0.68, 0.16, 0.13, 1.4, S, S)); for (const z of [0.62, 2]) g.box(0.93, 0, z, 0.16, 1.4, 0.13, S, S); const b = new Geo(), c = p.dark; b.tube([0, 0, 0], [l * 0.55, 0, 0], r, r * 0.86, c, 14); b.tube([l * 0.55, 0, 0], [l - 0.16, 0, 0], r * 0.8, r * 0.62, c, 14); b.tube([l - 0.16, 0, 0], [l, 0, 0], r * 0.76, r * 0.72, c, 14); b.tube([l - 0.01, 0, 0], [l + 0.01, 0, 0], cal * 0.5, cal * 0.5, shade(c, 0.4), 12, K.DARK); return { base: g, barrel: b, ys: [0], tx: 0, tz: 1.32, muzzle: l + 0.012 }; }
const PLAN_MOUNTS: Record<string, (p: Paint) => MountModel> = {
  uk12_35t: (p) => round(p, { f: 4.1, b: 5.2, w: 3.9, h: 2.6, cal: 0.305, l: 5.4, gap: 2.3, q: 3 }), uk12_40t: (p) => round(p, { f: 4.4, b: 5.4, w: 3.9, h: 2.6, cal: 0.305, l: 6.6, gap: 2.3, q: 3.4 }), us10_30t: (p) => round(p, { f: 3.9, b: 3.9, w: 3.9, h: 2.4, cal: 0.254, l: 3.6, gap: 1.9, q: 2 }),
  ru12_40t: (p) => round(p, { f: 4.0, b: 4.9, w: 3.7, h: 2.6, cal: 0.305, l: 6.6, gap: 2.2, q: 2.2 }), ru6_45t: (p) => round(p, { f: 2.3, b: 2.5, w: 2.25, h: 2.2, cal: 0.152, l: 4.0, gap: 1.35, q: 2 }), se152_50t: (p) => round(p, { f: 2.4, b: 3.0, w: 2.2, h: 2.2, cal: 0.152, l: 4.8, gap: 1.4, q: 3 }), se152_50: (p) => round(p, { f: 1.9, b: 2.3, w: 1.7, h: 2.2, cal: 0.152, l: 4.8, gap: 0, n: 1, q: 3 }),
  uk14_45o: (p) => TURRETS.uk135_45(p), nl15_50t: (p) => TURRETS.nl15_50t?.(p) ?? round(p, { f: 2.6, b: 3.4, w: 2.2, h: 2.3, cal: 0.15, l: 5, gap: 1.4, q: 4 }), nl15_50: (p) => open(p, { cal: 0.15, l: 6.2, tz: 1.5, r: 1.2, rec: 'top', sh: { x: 1.4, w: 1.6, h: 2.6, d: 2.8, roof: 2.2, lean: 0.4 } }),
  uk6_50: (p) => MEDIUM.uk6_45(p), uk6_45t: (p) => round(p, { f: 2.4, b: 2.8, w: 2.2, h: 2.2, cal: 0.152, l: 4.6, gap: 1.1, q: 2.6 }), uk55_50: (p) => open(p, { cal: 0.14, l: 5.6, tz: 1.4, r: 1.05, rec: 'under', sh: { x: 1, w: 1.4, h: 2.35, d: 1.5, roof: 0.5, low: 0.3, lean: 0.35 } }), uk18s: (p) => ASW.det1(p), uk21s: (p) => ASW.det1(p),
  uk4_44t: (p) => open(p, { cal: 0.102, l: 4.0, n: 3, gap: 0.78, tz: 1.35, r: 1.5, rec: 'top', plat: 1.9, sh: { x: 1.1, w: 1.9, h: 2.2, d: 1.1, low: 0.3, lean: 0.35 } }),
  uk6_40: (p) => open(p, { cal: 0.152, l: 4.6, tz: 1.35, r: 1, rec: 'under', sh: { x: 1, w: 1.3, h: 2.2, d: 1.2, lean: 0.15 } }), us6_30: (p) => open(p, { cal: 0.152, l: 3.6, tz: 1.3, r: 1, rec: 'under', sh: { x: 0.9, w: 1.1, h: 2, d: 0.7, lean: 0.1 } }), ru6_45: (p) => open(p, { cal: 0.152, l: 5, tz: 1.35, r: 1, rec: 'under' }), ru75_50: (p) => open(p, { cal: 0.075, l: 3, tz: 1.3, r: 0.65, rec: 'under' }), uk47mm: (p) => open(p, { cal: 0.047, l: 1.6, tz: 1.35, r: 0.4, rec: 'under', tray: false }), us57_45: (p) => open(p, { cal: 0.057, l: 2.1, tz: 1.35, r: 0.45, rec: 'under', tray: false }),
  uk6_40c: (p) => MEDIUM.uk6_45c(p), ru120_50c: (p) => MEDIUM.us5_51c(p), ru75_50c: (p) => port(p, 0.075, 3.2, 0.13), uk68c: (p) => port(p, 0.206, 2.0, 0.34), uk110c: (p) => port(p, 0.178, 2.0, 0.36), it533q: (p) => tubes4(p),
};
function tubes4(p: Paint): MountModel { const g = new Geo(); g.cyl(0, 0, 0, 0.45, 1.3, 1.3, p.steel, p.roof, K.STEEL, 1, 20); g.box(-0.4, 0, 0.45, 5.6, 2.7, 0.14, shade(p.steel, 0.92), p.roof); for (const y of rowOf(4, 0.66)) { g.tube([-3.6, y, 0.92], [3.4, y, 0.92], 0.29, 0.29, p.steel, 12); g.tube([3.4, y, 0.92], [3.9, y, 0.92], 0.32, 0.32, shade(p.steel, 0.85), 12); g.tube([3.89, y, 0.92], [3.91, y, 0.92], 0.265, 0.265, DK, 12, K.DARK); for (const x of [-2.4, 0, 2]) g.box(x, y, 0.55, 0.14, 0.64, 0.74, shade(p.steel, 0.85), p.steel); } g.box(-0.2, 0, 1.2, 1.1, 0.9, 0.8, p.steel, p.roof); return { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 }; }
Object.assign(MEDIUM, PLAN_MOUNTS);
