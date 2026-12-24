import { Geo, K, shade } from './geo.ts';
import type { P2 } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { DK, bar, gunTube, hood, mir, oval, rowOf, stack, two } from './mountkit.ts';
import { ASW } from './mounts_asw.ts';
import { MEDIUM, open } from './mounts_medium.ts';
import { TURRETS } from './mounts_turret.ts';

/* Mounts of the ironclad and pre-dreadnought years. Their weapon data is in sim/weapons_plan.ts. */
interface Round { f: number; b: number; w: number; h: number; cal: number; l: number; gap: number; n?: number; /** how square the plan is: 2 is an ellipse */ q?: number; hoods?: P2[] }
/** Gunhouse with one curved wall and a nearly flat roof. */
function round(p: Paint, o: Round): MountModel {
  const g = new Geo(), S = p.steel, q = o.q ?? 2.3, tz = o.h * 0.5, at = (k: number) => mir(oval(o.f * k, o.b * k, o.w * k, q, 12)), n = o.n ?? 2; stack(g, [[0, at(1)], [o.h * 0.86, at(0.985)], [o.h, at(0.93)]], S, shade(p.roof, 1.02)); g.cyl(0, 0, -0.25, 0.02, o.w * 0.98, o.w * 0.98, shade(S, 0.8), null, K.STEEL, 1, 26);
  const ys = n > 1 ? rowOf(n, o.gap) : [0]; for (const y of ys) { const e = o.f * Math.pow(Math.max(0.05, 1 - Math.pow(Math.abs(y) / o.w, q)), 1 / q); g.box(e - 0.16, y, tz - o.cal * 1.7, 0.5, o.cal * 3.6, o.cal * 4.6, shade(S, 0.92), S); g.box(e + 0.08, y, tz - o.cal * 1.3, 0.05, o.cal * 2.6, o.cal * 3.8, DK, DK, K.DARK); }
  for (const [x, y] of o.hoods ?? [[o.f * 0.15, 0], [o.f * 0.1, o.w * 0.55], [o.f * 0.1, -o.w * 0.55]]) hood(g, p, x, y, o.h, o.w * 0.28, o.w * 0.24, 0.45);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.2832, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), q) + Math.pow(Math.abs(s), q), -1 / q), R = c > 0 ? o.f : o.b; g.box(c * k * R * 0.99, s * k * o.w * 0.99, o.h * 0.82, 0.07, 0.07, 0.07, S, S); } two((s) => bar(g, [-o.b * 0.6, s * o.w * 0.35, o.h + 0.22], [o.f * 0.5, s * o.w * 0.35, o.h + 0.22], 0.025, S, 4));
  return { base: g, barrel: gunTube(p, { l: o.f + o.l, cal: o.cal, k: [0.3, 0.62] }), ys, tx: 0, tz, muzzle: o.f + o.l + 0.012 };
}
/** Guns standing open on a turntable, for ships with fixed barbettes. */
function table(p: Paint, o: { r: number; cal: number; l: number; gap?: number; n?: number }): MountModel {
  const g = new Geo(), S = p.steel, ys = (o.n ?? 1) > 1 ? rowOf(o.n!, o.gap ?? 2) : [0], tz = 0.45 + o.cal * 2.4, back = o.l * 0.32, k = o.cal; g.cyl(0, 0, -0.05, 0.22, o.r, o.r, shade(S, 0.86), p.roof, K.DECK, 1, 30);
  for (const y of ys) { two((s) => { g.box(0.2, y + s * k * 1.75, 0.2, o.r * 1.35, 0.16, tz - k * 0.9, S, S); g.cyl(0.3, y + s * k * 1.75, tz - k * 0.6, tz + k * 0.5, k * 0.7, k * 0.5, S, S, K.STEEL, 0.5, 10); }); g.box(-o.r * 0.35, y, 0.2, o.r * 0.8, k * 3, 0.4, shade(S, 0.9), shade(S, 0.8)); }
  two((s) => { g.box(-o.r * 0.45, s * o.r * 0.68, 0.2, 0.9, 0.7, 1.25, S, p.roof); g.box(-o.r * 0.45 + 0.46, s * o.r * 0.68, 1.05, 0.05, 0.4, 0.16, DK, DK, K.DARK); });
  const b = gunTube(p, { l: o.l, cal: k, k: [0.22, 0.45, 0.7] }); b.tube([-back, 0, 0], [0.1, 0, 0], k * 1.36, k * 1.45, shade(S, 0.95), 14); b.tube([-back - k * 0.7, 0, 0], [-back, 0, 0], k * 0.8, k * 1.0, shade(p.dark, 2), 12); return { base: g, barrel: b, ys, tx: 0, tz, muzzle: o.l + 0.012 };
}
/** Muzzle of a broadside gun showing in a gunport. */
function port(p: Paint, cal: number, l: number, r: number): MountModel { const g = new Geo(), S = shade(p.dark, 1.6); g.box(0.86, 0, 0.75, 0.2, 1.15, 1.25, DK, DK, K.DARK); two((s) => g.box(0.93, s * 0.64, 0.68, 0.16, 0.13, 1.4, S, S)); for (const z of [0.62, 2]) g.box(0.93, 0, z, 0.16, 1.4, 0.13, S, S); const b = new Geo(), c = p.dark; b.tube([0, 0, 0], [l * 0.55, 0, 0], r, r * 0.86, c, 14); b.tube([l * 0.55, 0, 0], [l - 0.16, 0, 0], r * 0.8, r * 0.62, c, 14); b.tube([l - 0.16, 0, 0], [l, 0, 0], r * 0.76, r * 0.72, c, 14); b.tube([l - 0.01, 0, 0], [l + 0.01, 0, 0], cal * 0.5, cal * 0.5, shade(c, 0.4), 12, K.DARK); return { base: g, barrel: b, ys: [0], tx: 0, tz: 1.32, muzzle: l + 0.012 }; }
const PLAN_MOUNTS: Record<string, (p: Paint) => MountModel> = {
  uk12_35t: (p) => round(p, { f: 4.1, b: 5.2, w: 3.9, h: 2.6, cal: 0.305, l: 5.4, gap: 2.3, q: 3 }), uk12_40t: (p) => round(p, { f: 4.4, b: 5.4, w: 3.9, h: 2.6, cal: 0.305, l: 6.6, gap: 2.3, q: 3.4 }), us10_30t: (p) => round(p, { f: 3.9, b: 3.9, w: 3.9, h: 2.4, cal: 0.254, l: 3.6, gap: 1.9, q: 2 }),
  ru12_40t: (p) => round(p, { f: 4.0, b: 4.9, w: 3.7, h: 2.6, cal: 0.305, l: 6.6, gap: 2.2, q: 2.2 }), ru6_45t: (p) => round(p, { f: 2.3, b: 2.5, w: 2.25, h: 2.2, cal: 0.152, l: 4.0, gap: 1.35, q: 2 }), se152_50t: (p) => round(p, { f: 2.4, b: 3.0, w: 2.2, h: 2.2, cal: 0.152, l: 4.8, gap: 1.4, q: 3 }), se152_50: (p) => round(p, { f: 1.9, b: 2.3, w: 1.7, h: 2.2, cal: 0.152, l: 4.8, gap: 0, n: 1, q: 3 }),
  uk14_45o: (p) => TURRETS.uk135_45(p), nl15_50t: (p) => TURRETS.nl15_50t?.(p) ?? round(p, { f: 2.6, b: 3.4, w: 2.2, h: 2.3, cal: 0.15, l: 5, gap: 1.4, q: 4 }), nl15_50: (p) => open(p, { cal: 0.15, l: 6.2, tz: 1.5, r: 1.2, rec: 'top', sh: { x: 1.4, w: 1.6, h: 2.6, d: 2.8, roof: 2.2, lean: 0.4 } }),
  uk16mlt: (p) => round(p, { f: 5.1, b: 5.1, w: 5.1, h: 2.9, cal: 0.42, l: 1.3, gap: 2.7, q: 2 }), uk125mlt: (p) => round(p, { f: 4.8, b: 4.8, w: 4.8, h: 2.7, cal: 0.33, l: 1.2, gap: 2.4, q: 2 }), uk12mlt: (p) => round(p, { f: 4.7, b: 4.7, w: 4.7, h: 2.6, cal: 0.32, l: 0.8, gap: 2.4, q: 2 }),
  uk12_25t: (p) => round(p, { f: 4.7, b: 4.7, w: 4.7, h: 2.6, cal: 0.305, l: 2.9, gap: 2.4, q: 2 }), uk135_30t: (p) => round(p, { f: 5.1, b: 5.1, w: 5.1, h: 2.8, cal: 0.343, l: 5.4, gap: 2.6, q: 2 }), uk1625t: (p) => round(p, { f: 5.4, b: 5.4, w: 5.4, h: 2.9, cal: 0.413, l: 6.2, gap: 2.8, q: 2 }),
  uk1625: (p) => table(p, { r: 4.4, cal: 0.413, l: 8.8 }), uk135_30: (p) => table(p, { r: 5.0, cal: 0.343, l: 8.2, gap: 2.6, n: 2 }), uk10_32t: (p) => round(p, { f: 4.0, b: 4.6, w: 3.7, h: 2.5, cal: 0.254, l: 4.4, gap: 2.1, q: 2.6 }),
  uk10_32: (p) => open(p, { cal: 0.254, l: 6.2, tz: 1.6, r: 1.8, rec: 'under', sh: { x: 1.6, w: 1.9, h: 2.6, d: 1.8, lean: 0.2 } }), uk92_31: (p) => open(p, { cal: 0.234, l: 5.6, tz: 1.6, r: 1.7, rec: 'under', sh: { x: 1.5, w: 1.8, h: 2.6, d: 2.4, lean: 0.25 } }), uk8_30: (p) => open(p, { cal: 0.203, l: 4.8, tz: 1.5, r: 1.4, rec: 'under', sh: { x: 1.3, w: 1.5, h: 2.4, d: 1.8, lean: 0.2 } }),
  uk92_40: (p) => round(p, { f: 2.5, b: 3.3, w: 2.3, h: 2.3, cal: 0.234, l: 6.2, gap: 0, n: 1, q: 2.4 }), uk75_50: (p) => round(p, { f: 2.2, b: 2.9, w: 2.0, h: 2.2, cal: 0.19, l: 6.6, gap: 0, n: 1, q: 2.8 }),
  uk6_26: (p) => open(p, { cal: 0.152, l: 3.4, tz: 1.3, r: 1, rec: 'under', sh: { x: 0.9, w: 1.2, h: 2.1, d: 0.9, lean: 0.15 } }), uk47_40p: (p) => open(p, { cal: 0.12, l: 4.0, tz: 1.3, r: 0.85, rec: 'under', sh: { x: 0.9, w: 1.0, h: 2.0, d: 0.7, lean: 0.2 } }),
  uk6_26c: (p) => port(p, 0.152, 2.9, 0.2), uk47_40c: (p) => port(p, 0.12, 3.6, 0.14), uk12mlc: (p) => port(p, 0.305, 2.2, 0.55), uk10mlc: (p) => port(p, 0.254, 2.2, 0.48), uk9mlc: (p) => port(p, 0.229, 2.2, 0.44), uk8mlc: (p) => port(p, 0.203, 2.1, 0.4), uk7mlc: (p) => port(p, 0.178, 2.1, 0.36),
  uk12ml: (p) => round(p, { f: 4.4, b: 4.4, w: 4.4, h: 2.6, cal: 0.32, l: 0.6, gap: 0, n: 1, q: 2 }),
  uk11ml: (p) => table(p, { r: 3.4, cal: 0.3, l: 3.2 }), uk10mlt: (p) => round(p, { f: 3.8, b: 3.8, w: 3.8, h: 2.5, cal: 0.27, l: 0.8, gap: 2.1, q: 2 }), uk9mlt: (p) => round(p, { f: 3.4, b: 3.4, w: 3.4, h: 2.3, cal: 0.24, l: 0.7, gap: 1.9, q: 2 }),
  uk64c: (p) => port(p, 0.16, 2.0, 0.3), uk5_25c: (p) => port(p, 0.127, 2.6, 0.18),
  uk6_50: (p) => MEDIUM.uk6_45(p), uk6_45t: (p) => round(p, { f: 2.4, b: 2.8, w: 2.2, h: 2.2, cal: 0.152, l: 4.6, gap: 1.1, q: 2.6 }), uk55_50: (p) => open(p, { cal: 0.14, l: 5.6, tz: 1.4, r: 1.05, rec: 'under', sh: { x: 1, w: 1.4, h: 2.35, d: 1.5, roof: 0.5, low: 0.3, lean: 0.35 } }), uk18s: (p) => ASW.det1(p), uk21s: (p) => ASW.det1(p),
  uk4_44t: (p) => open(p, { cal: 0.102, l: 4.0, n: 3, gap: 0.78, tz: 1.35, r: 1.5, rec: 'top', plat: 1.9, sh: { x: 1.1, w: 1.9, h: 2.2, d: 1.1, low: 0.3, lean: 0.35 } }),
  uk6_40: (p) => open(p, { cal: 0.152, l: 4.6, tz: 1.35, r: 1, rec: 'under', sh: { x: 1, w: 1.3, h: 2.2, d: 1.2, lean: 0.15 } }), us6_30: (p) => open(p, { cal: 0.152, l: 3.6, tz: 1.3, r: 1, rec: 'under', sh: { x: 0.9, w: 1.1, h: 2, d: 0.7, lean: 0.1 } }), ru6_45: (p) => open(p, { cal: 0.152, l: 5, tz: 1.35, r: 1, rec: 'under' }), ru75_50: (p) => open(p, { cal: 0.075, l: 3, tz: 1.3, r: 0.65, rec: 'under' }), uk47mm: (p) => open(p, { cal: 0.047, l: 1.6, tz: 1.35, r: 0.4, rec: 'under', tray: false }), us57_45: (p) => open(p, { cal: 0.057, l: 2.1, tz: 1.35, r: 0.45, rec: 'under', tray: false }),
  uk6_40c: (p) => MEDIUM.uk6_45c(p), ru120_50c: (p) => MEDIUM.us5_51c(p), ru75_50c: (p) => port(p, 0.075, 3.2, 0.13), uk68c: (p) => port(p, 0.206, 2.0, 0.34), uk110c: (p) => port(p, 0.178, 2.0, 0.36), it533q: (p) => tubes4(p),
};
function tubes4(p: Paint): MountModel { const g = new Geo(); g.cyl(0, 0, 0, 0.45, 1.3, 1.3, p.steel, p.roof, K.STEEL, 1, 20); g.box(-0.4, 0, 0.45, 5.6, 2.7, 0.14, shade(p.steel, 0.92), p.roof); for (const y of rowOf(4, 0.66)) { g.tube([-3.6, y, 0.92], [3.4, y, 0.92], 0.29, 0.29, p.steel, 12); g.tube([3.4, y, 0.92], [3.9, y, 0.92], 0.32, 0.32, shade(p.steel, 0.85), 12); g.tube([3.89, y, 0.92], [3.91, y, 0.92], 0.265, 0.265, DK, 12, K.DARK); for (const x of [-2.4, 0, 2]) g.box(x, y, 0.55, 0.14, 0.64, 0.74, shade(p.steel, 0.85), p.steel); } g.box(-0.2, 0, 1.2, 1.1, 0.9, 0.8, p.steel, p.roof); return { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: 0 }; }
Object.assign(MEDIUM, PLAN_MOUNTS);
