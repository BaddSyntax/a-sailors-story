import '../sim/weapons_plan_usa.ts';
import { Geo, hex, K, shade } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { DK, gunTube, two } from './mountkit.ts';
import { ASW } from './mounts_asw.ts';
import { MEDIUM, open } from './mounts_medium.ts';
import { TURRETS } from './mounts_turret.ts';
import { port, round } from './mounts_plan.ts';

/* American mounts of the ironclad, pre-dreadnought and early dreadnought years. Data in sim/weapons_plan_usa.ts. */
const S = (x: number, w: number, h: number, d: number) => ({ x, w, h, d, lean: 0.12 });
/** Ericsson's turret: a plain drum of laminated plate with two ports. */
function drum(p: Paint, r: number, h: number, cal: number, l: number): MountModel {
  const g = new Geo(), c = shade(p.dark, 1.5), y = r * 0.36; g.cyl(0, 0, -0.1, h, r, r, c, shade(p.dark, 2), K.STEEL, 1, 30); g.ring(0, 0, h, h + 0.12, r, 0.18, shade(c, 1.2), 30); for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832; for (let z = 0.35; z < h - 0.1; z += 0.55) g.box(Math.cos(a) * r, Math.sin(a) * r, z, 0.07, 0.09, 0.09, shade(c, 1.3), shade(c, 1.3), K.STEEL, a); }
  two((s) => g.box(Math.sqrt(r * r - y * y) - 0.05, s * y, h * 0.34, 0.24, 0.95, 1.1, DK, DK, K.DARK)); for (let k = -3; k <= 3; k++) g.box(0, k * r * 0.24, h, Math.sqrt(1 - (k * 0.24) ** 2) * r * 1.85, 0.12, 0.1, shade(c, 0.8), shade(c, 0.9));
  const b = new Geo(); b.tube([0, 0, 0], [r * 0.6, 0, 0], cal * 1.35, cal * 1.2, p.dark, 16); b.tube([r * 0.6, 0, 0], [r + l, 0, 0], cal * 1.2, cal * 0.78, p.dark, 16); b.tube([r + l, 0, 0], [r + l + 0.01, 0, 0], cal * 0.5, cal * 0.5, DK, 14, K.DARK); return { base: g, barrel: b, ys: [y, -y], tx: 0, tz: h * 0.52, muzzle: r + l };
}
/** Muzzle-loader on a wooden slide that pivots on deck rails. */
function slide(p: Paint, cal: number, l: number): MountModel { const g = new Geo(), w = hex(0x6b4a2c), b = new Geo(); g.cyl(0, 0, 0, 0.06, 1.5, 1.5, shade(p.dark, 1.3), null, K.STEEL, 1, 20); two((s) => { g.box(-0.1, s * 0.42, 0.06, 2.9, 0.2, 0.28, w, w); g.box(-0.15, s * 0.36, 0.34, 1.5, 0.18, 0.62, shade(w, 1.15), w); }); g.box(-1.3, 0, 0.06, 0.2, 1, 0.24, w, w); b.tube([-1.15, 0, 0], [-0.95, 0, 0], cal * 0.6, cal * 1.35, p.dark, 14); b.tube([-0.95, 0, 0], [0.2, 0, 0], cal * 1.4, cal * 1.3, p.dark, 16); b.tube([0.2, 0, 0], [l, 0, 0], cal * 1.2, cal * 0.85, p.dark, 16); b.tube([l, 0, 0], [l + 0.01, 0, 0], cal * 0.5, cal * 0.5, DK, 12, K.DARK); return { base: g, barrel: b, ys: [0], tx: 0, tz: 1.05, muzzle: l }; }
/** Fixed pneumatic tube coming up through the deck. */
function pneumatic(p: Paint): MountModel { const g = new Geo(); g.box(0.4, 0, -0.05, 3.2, 3.2, 0.3, p.steel, p.roof); g.box(1.3, 0, 0.2, 0.7, 3, 0.7, shade(p.steel, 0.9), p.roof); return { base: g, barrel: gunTube(p, { l: 7, cal: 0.38, fat: 0.62 }), ys: [0.95, 0, -0.95], tx: -1.4, tz: -0.1, muzzle: 7 }; }
function deckTube(p: Paint, n: number): MountModel { const g = new Geo(), q = p.steel; g.cyl(0, 0, 0, 0.6, 0.75, 0.62, q, p.roof, K.STEEL, 1, 16); for (const y of n > 1 ? [0.36, -0.36] : [0]) { g.tube([-2.6, y, 0.95], [2.5, y, 0.95], 0.27, 0.27, q, 14); for (const x of [-2.4, -1, 0.6, 2.2]) g.tube([x, y, 0.95], [x + 0.12, y, 0.95], 0.31, 0.31, shade(q, 0.85), 14); g.tube([2.5, y, 0.95], [2.52, y, 0.95], 0.235, 0.235, DK, 12, K.DARK); g.tube([-2.75, y, 0.95], [-2.6, y, 0.95], 0.2, 0.3, shade(q, 0.8), 12); } g.box(0, 0, 0.55, 2.4, n > 1 ? 1.1 : 0.6, 0.16, shade(q, 0.9), q); return { base: g, ys: [], tx: 0, tz: 0.95, muzzle: 2.5 } as unknown as MountModel; }
Object.assign(MEDIUM, {
  us13_35t: (p) => round(p, { f: 4.5, b: 4.5, w: 4.5, h: 3.0, cal: 0.33, l: 5.4, gap: 2.4, q: 2 }), us12_35t: (p) => round(p, { f: 4.0, b: 4.3, w: 4.0, h: 2.8, cal: 0.305, l: 5.2, gap: 2.2, q: 2 }), us12_35: (p) => round(p, { f: 3.6, b: 3.6, w: 3.6, h: 2.6, cal: 0.305, l: 5.2, gap: 0, n: 1, q: 2 }),
  us12_40t: (p) => TURRETS.us12_45t(p), us10_40t: (p) => round(p, { f: 3.7, b: 4.7, w: 3.5, h: 2.6, cal: 0.254, l: 6.4, gap: 2.0, q: 2.4 }), us8_35t: (p) => round(p, { f: 2.8, b: 3.1, w: 2.7, h: 2.2, cal: 0.203, l: 4.2, gap: 1.5, q: 2 }), us8_35: (p) => open(p, { cal: 0.203, l: 5.4, tz: 1.5, r: 1.3, rec: 'under', sh: S(1.3, 1.5, 2.4, 1.6) }),
  us7_45c: (p) => MEDIUM.us6_53c(p), us6_50c: (p) => MEDIUM.us6_53c(p), us6_50: (p) => open(p, { cal: 0.152, l: 6, tz: 1.4, r: 1.1, rec: 'under' }), us6_40: (p) => open(p, { cal: 0.152, l: 4.7, tz: 1.35, r: 1, rec: 'under', sh: S(1, 1.2, 2.1, 0.9) }), us6_40c: (p) => MEDIUM.uk6_45c(p), us5_40c: (p) => MEDIUM.us5_51c(p), us5_50c: (p) => MEDIUM.us5_51c(p),
  us5_40: (p) => open(p, { cal: 0.127, l: 4, tz: 1.3, r: 0.9, rec: 'under', sh: S(0.9, 1.05, 2, 0.8) }), us5_50: (p) => open(p, { cal: 0.127, l: 5.2, tz: 1.35, r: 1, rec: 'under' }), us4_40: (p) => open(p, { cal: 0.102, l: 3.3, tz: 1.25, r: 0.8, rec: 'under', sh: S(0.75, 0.9, 1.9, 0.7) }), us3_50c: (p) => port(p, 0.076, 2.6, 0.12), us4_40c: (p) => port(p, 0.102, 2.6, 0.16),
  us15dt: (p) => drum(p, 3.25, 2.75, 0.381, 0.5), us11dt: (p) => drum(p, 3.05, 2.75, 0.279, 0.6), us11dc: (p) => port(p, 0.279, 1.6, 0.38), us15z: (p) => pneumatic(p), us9dc: (p) => port(p, 0.229, 1.4, 0.32), us8rmlc: (p) => port(p, 0.203, 1.8, 0.3), cs7c: (p) => port(p, 0.178, 2, 0.3), cs64c: (p) => port(p, 0.163, 2, 0.28), us11p: (p) => slide(p, 0.279, 1.9), us64p: (p) => slide(p, 0.163, 2.4), us18tt: (p) => deckTube(p, 2), us18td: (p) => deckTube(p, 1), usmk6m: (p) => ASW.minexvii(p), us6_47s: (p) => open(p, { cal: 0.152, l: 5.7, tz: 1.5, r: 1.25, rec: 'both', sh: S(1.5, 1.6, 2.6, 2.2) }),
  ru229_20e: (p) => drum(p, 3.4, 2.75, 0.229, 0.9),
} satisfies Record<string, (p: Paint) => MountModel>);
