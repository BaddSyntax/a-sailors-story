import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { AMPH } from '../sim/landing.ts';
import { Yard } from './yard.ts';
import type { ShipClass } from '../sim/ships.ts';

/* Landing ships that ride on a cushion of air. Origin amidships on the water, over which they hover. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
const RUB = hex(0x1c1e1f), two = (f: (s: number) => void) => { f(1); f(-1); }, GLASS = hex(0x10171b), DARK = hex(0x202426);
/** Rectangle with its corners cut. */
const cut = (x0: number, x1: number, h: number, k: number): P2[] => [[x0 + k, -h], [x1 - k, -h], [x1, -h + k], [x1, h - k], [x1 - k, h], [x0 + k, h], [x0, h - k], [x0, -h + k]];
const bent = (x0: number, x1: number, h: number, k: number, y: number): P2[] => cut(x0, x1, h, k).map(([a, b]): P2 => [a, b + y]);
/** Bag of the skirt with its fingers, and the raft of the hull on top of it. */
function raft(y: Yard, L: number, B: number, z0: number, z1: number) {
  const g = y.g, h = L / 2, b = B / 2, S = y.p.steel; g.prism(cut(-h + 0.9, h - 0.9, b - 0.9, 4), -0.15, z0 * 0.45, RUB, RUB, K.CANVAS, cut(-h, h, b, 4.4)); g.prism(cut(-h, h, b, 4.4), z0 * 0.45, z0, RUB, RUB, K.CANVAS, cut(-h + 0.8, h - 0.8, b - 0.8, 4));
  const ring = cut(-h, h, b, 4.4); ring.forEach((a, i) => { const e = ring[(i + 1) % 8], l = Math.hypot(e[0] - a[0], e[1] - a[1]), n = Math.round(l / 1.3); for (let j = 0; j < n; j++) { const f = (j + 0.5) / n, x = a[0] + (e[0] - a[0]) * f, v = a[1] + (e[1] - a[1]) * f; g.tube([x * 0.975, v * 0.955, -0.1], [x * 0.995, v * 0.99, z0 * 0.52], 0.5, 0.42, shade(RUB, 1.3), 6, K.CANVAS); } });
  g.prism(cut(-h + 0.7, h - 0.7, b - 0.7, 3.8), z0 - 0.05, z1, S, y.deck, K.STEEL); for (const u of [0.3, 0.7]) ring.forEach((a, i) => { const e = ring[(i + 1) % 8], z = z0 + (z1 - z0) * u; g.tube([a[0] * 0.976, a[1] * 0.95, z], [e[0] * 0.976, e[1] * 0.95, z], 0.05, 0.05, shade(S, 0.8), 4); });
}
/** Airscrew on its pylon, in a ring or bare. */
function screw(y: Yard, x: number, yy: number, z0: number, z: number, r: number, blades: number, ring: boolean, len: number) {
  const g = y.g, S = y.p.steel; g.prism([[x - 0.3, yy - 0.5], [x + len * 0.6, yy - 0.7], [x + len, yy], [x + len * 0.6, yy + 0.7], [x - 0.3, yy + 0.5]], z0, z, S, S, K.STEEL); g.tube([x + len, yy, z], [x + 0.2, yy, z], 0.35, 0.85, S, 14); g.tube([x + 0.2, yy, z], [x - 0.35, yy, z], 0.85, 0.6, shade(S, 0.8), 14);
  if (ring) { const N = 32, q = (i: number, k: number, X: number): V3 => { const a = (i / N) * 6.2832; return [x + X, yy + Math.cos(a) * k, z + Math.sin(a) * k]; }; for (let i = 0; i < N; i++) { const j = i + 1; g.quad(q(i, r + 0.35, 1.1), q(j, r + 0.35, 1.1), q(j, r + 0.2, -1.1), q(i, r + 0.2, -1.1), S, K.STEEL); g.quad(q(j, r + 0.05, 1.1), q(i, r + 0.05, 1.1), q(i, r + 0.02, -1.1), q(j, r + 0.02, -1.1), shade(S, 0.6), K.STEEL); g.quad(q(i, r + 0.05, 1.1), q(j, r + 0.05, 1.1), q(j, r + 0.35, 1.1), q(i, r + 0.35, 1.1), shade(S, 1.15), K.STEEL); g.quad(q(j, r + 0.02, -1.1), q(i, r + 0.02, -1.1), q(i, r + 0.2, -1.1), q(j, r + 0.2, -1.1), shade(S, 1.1), K.STEEL); } for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832 + 0.52; g.tube([x + 0.6, yy, z], [x + 0.6, yy + Math.cos(a) * (r + 0.1), z + Math.sin(a) * (r + 0.1)], 0.12, 0.1, S, 5); } for (const v of [-0.45, 0.45]) g.box(x - 1.7, yy + v * r, z - r * 0.88, 1.1, 0.14, r * 1.76, S, S); two((s) => g.box(x - 1.3, yy, z + s * r * 0.95 - 0.1, 1, r * 1.0, 0.16, S, S)); }
  const f = new (g.constructor as new () => typeof g)(); for (let i = 0; i < blades; i++) { const a = (i / blades) * 6.2832, C = Math.cos(a), N = Math.sin(a), p = (k: number, w: number, X: number): V3 => [X, C * k - N * w, N * k + C * w], A = p(0.5, -0.22, 0.14), D = p(r * 0.96, -0.24, 0.05), E = p(r * 0.96, 0.24, -0.05), F = p(0.5, 0.22, -0.14); f.quad(A, D, E, F, DARK, K.STEEL); f.quad(F, E, D, A, DARK, K.STEEL); } f.tube([0.3, 0, 0], [-0.7, 0, 0], 0.55, 0.1, shade(S, 0.7), 12); y.spins.push({ x: x - 0.1, y: yy, z, g: f, kind: 'prop', rate: 9, face: 0, rest: 0 });
}
const box = (y: Yard, pts: P2[], z0: number, z1: number, top?: P2[]) => y.g.prism(pts, z0, z1, y.p.steel, y.p.roof, K.STEEL, top);
/** Windows round the front and sides of a bridge. */
function panes(y: Yard, x0: number, x1: number, h: number, z: number, t: number, yy = 0) { const g = y.g; const n = Math.round((h * 2) / 1.1); for (let i = 0; i < n; i++) g.box(x1 + 0.02, yy - h + ((i + 0.5) * h * 2) / n, z, 0.08, (h * 2) / n - 0.22, t, GLASS, GLASS, K.GLASS); two((s) => { for (let x = x1 - 0.8; x > x0; x -= 1.2) g.box(x, yy + s * (h + 0.02), z, 0.9, 0.08, t, GLASS, GLASS, K.GLASS); }); }
/** Closed ramp in the bow, and its frame. */
function bowRamp(y: Yard, L: number, half: number, z0: number, z1: number) { const g = y.g, x = L / 2 - 0.7; two((s) => g.box(x - 0.3, s * (half + 0.3), z0, 1.2, 0.5, z1 - z0 + 0.4, y.p.steel, y.p.roof)); g.box(x, 0, z0, 0.5, half * 2, z1 - z0, shade(y.p.steel, 0.92), y.p.roof); for (let i = 1; i < 6; i++) g.box(x + 0.28, 0, z0 + ((z1 - z0) * i) / 6, 0.12, half * 1.9, 0.12, shade(y.p.steel, 0.7)); }
/** Bollards, fan intakes and rails along the open side decks. */
function side(y: Yard, x0: number, x1: number, yy: number, z: number) { two((s) => { for (let x = x0; x <= x1; x += 2.6) y.g.tube([x, s * yy, z], [x, s * yy, z + 1], 0.04, 0.04, y.p.steel, 4); for (const h of [0.5, 1]) y.g.tube([x0, s * yy, z + h], [x1, s * yy, z + h], 0.03, 0.03, y.p.steel, 3, K.STEEL, false); }); }

function zubr(c: ShipClass) {
  const y = new Yard(c, PAINT.ussr, hex(0x5a5f60), K.DECK), g = y.g, S = y.p.steel, D = AMPH.zubr.dock!; raft(y, 57.3, 25.6, 2.4, 4.4);
  // Long house over the tank deck, with lower houses for troops and lift engines on both sides.
  box(y, cut(-20, 27.4, 5.2, 1), 4.3, 8.4, cut(-20, 25.4, 4.9, 1)); two((s) => { box(y, bent(-19, 17, 2.9, 0.8, s * 8.2), 4.3, 7.2, bent(-19, 16, 2.6, 0.8, s * 8.1)); for (const x of [-12.6, -4.6]) { g.cyl(x, s * 8.2, 7.15, 7.9, 2.1, 2.1, S, DARK, K.STEEL, 1, 26); for (let i = 0; i < 6; i++) g.box(x, s * 8.2 - 1.75 + i * 0.7, 7.9, 3.6 - Math.abs(i - 2.5) * 0.5, 0.08, 0.1, S); } for (let i = 0; i < 6; i++) g.box(1.4 + i * 2.2, s * 10.92, 5.2, 1.5, 0.1, 1.1, DARK, S, K.SLAT); g.box(13.6, s * 8.2, 7.15, 1.2, 1.2, 0.35, S, y.p.roof); });
  bowRamp(y, 57.3, D.half, D.z - 0.1, D.top);
  // Bridge, mast with its radars, gun director.
  box(y, cut(-3, 13, 4.2, 1), 8.3, 10.8, cut(-3, 12.4, 4, 1)); box(y, cut(1, 11.6, 3.7, 1), 10.7, 13.4, cut(1, 11, 3.5, 1)); panes(y, 4, 11.2, 3.45, 11.9, 0.9); box(y, cut(-3, 1.6, 2.4, 0.6), 10.7, 12.6); two((s) => { for (const x of [-1.6, 1.2]) g.tube([x, s * 1.3, 12.5], [-0.2, s * 0.5, 18.4], 0.16, 0.12, S, 6); }); for (let i = 1; i < 4; i++) g.box(-0.2, 0, 12.6 + i * 1.5, 2.6 - i * 0.55, 2.4 - i * 0.4, 0.1, S); g.cyl(-0.2, 0, 18.3, 18.5, 1.3, 1.3, S, y.p.roof); y.mast(-0.2, 18.4, 21.9, [[20, 1.6]]); y.fit('basstilt', 8, 0, 13.4); y.fit('don2', -2.2, 0, 12.6); y.flag(c.nation, -1.4, 17.2, 0.9);
  // Machinery house aft, exhausts, and three airscrews in rings.
  box(y, cut(-24, -8, 4.6, 1), 8.3, 10, cut(-23, -9, 4, 1)); for (const x of [-11, -14.6, -18.2]) for (let i = 0; i < 4; i++) g.box(x, -2.4 + i * 1.6, 9.98, 1.8, 1.1, 0.14, DARK, DARK, K.SLAT); for (const v of [-8.4, 0, 8.4]) screw(y, -25, v, 4.3, 9.6, 2.75, 4, true, 6); two((s) => { g.tube([-17, s * 6, 7.2], [-19.4, s * 6, 8.6], 0.5, 0.55, DARK, 12, K.DARK); });
  for (const [x, v, z] of [[17.6, 7.6, 4.35], [17.6, -7.6, 4.35]]) g.cyl(x, v, z, 6.4, 1.6, 1.5, S, y.p.roof, K.STEEL, 1, 22); /* stand of the Gibka, so it fires over the engine house */ g.cyl(-5.6, 0, 8.35, 10, 0.95, 0.8, S, y.p.roof, K.STEEL, 1, 18); side(y, -22, 22, 11.7, 4.4); two((s) => { y.raft(-1, s * 3.2, 10.8); y.raft(-6, s * 3.6, 8.4); }); return y;
}
function aist(c: ShipClass) {
  const y = new Yard(c, PAINT.ussr, hex(0x5a5f60), K.DECK), g = y.g, S = y.p.steel, D = AMPH.aist.dock!; raft(y, 47.3, 17.8, 2, 3.6);
  box(y, cut(-19, 22.6, 6.2, 1.4), 3.5, 7.6, cut(-18, 20, 5.4, 1.4)); bowRamp(y, 47.3, D.half, D.z - 0.1, D.top); two((s) => { for (let i = 0; i < 7; i++) g.box(-12 + i * 3, s * 6.0, 4.6, 1.8, 0.4, 1.4, DARK, S, K.SLAT); for (const x of [-9, -2, 5]) g.cyl(x, s * 3.4, 7.5, 8.1, 1.5, 1.5, S, DARK, K.STEEL, 1, 22); });
  box(y, cut(8, 17.4, 3.2, 0.9), 7.5, 10, cut(8, 16.4, 2.9, 0.9)); panes(y, 10, 16.7, 3.0, 8.7, 0.8); g.cyl(10, 0, 9.9, 10.5, 1.1, 1.1, S, y.p.roof); y.fit('drumtilt', 10, 0, 10.5); g.tube([5.6, 0, 7.5], [5.6, 0, 14.6], 0.24, 0.14, S, 8); g.tube([5.6, -1.8, 12.4], [5.6, 1.8, 12.4], 0.07, 0.07, S, 5); y.fit('don2', 5.6, 0, 14.6); y.flag(c.nation, 4.8, 13, 0.8);
  // Two pairs of airscrews, pulling and pushing, on tall pylons before twin fins.
  two((s) => { screw(y, -14, s * 4.4, 7.5, 11.2, 1.8, 4, false, 3.4); g.tube([-10.8, s * 4.4, 11.2], [-9.8, s * 4.4, 11.2], 0.5, 0.2, S, 10); g.prism([[-23, s * 4.4 - 0.16], [-19, s * 4.4 - 0.22], [-18.2, s * 4.4], [-19, s * 4.4 + 0.22], [-23, s * 4.4 + 0.16]], 3.5, 12.4, S, S, K.STEEL, [[-23, s * 4.4 - 0.12], [-20.6, s * 4.4 - 0.14], [-20.2, s * 4.4], [-20.6, s * 4.4 + 0.14], [-23, s * 4.4 + 0.12]]); g.tube([-13, s * 2, 7.4], [-15.4, s * 1.8, 8.6], 0.42, 0.46, DARK, 12, K.DARK); }); g.box(-21.4, 0, 9.6, 2, 8.7, 0.22, S, S);
  side(y, -20, 19, 7.8, 3.6); two((s) => y.raft(3, s * 4.6, 7.6)); return y;
}
const e = (f: Entry['f']): Entry => ({ f, paint: 'ussr', funnels: [] });
export const HULLS_CUSHION: Record<string, Entry> = { zubr: e(zubr), aist: e(aist) };
