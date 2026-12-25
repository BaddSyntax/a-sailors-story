import { hullText } from './repaint.ts';
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { hullAt } from '../sim/ships.ts';
import { dome } from './mounts_mod.ts';
import { crt, dish, heliDeck, pit, whip } from './hulls_mod.ts';
import { GLASS, around, house, ladder, mesh, openRail, pipe, platform, sym } from './fittings.ts';
import { DK, WHITE, finish, lay, two } from './kit.ts';
import type { Yard } from './yard.ts';

/* Cold War escorts, each laid out from its own side elevation and deck plan. */
const USN = hex(0x868f93), USD = hex(0x4c5459), PALE = hex(0xd3d6d2);
export const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Straight-sided block with clipped corners, half-width `a` aft and `b` forward. */
export const slab = (x0: number, x1: number, a: number, b = a, ch = 0.5): P2[] => sym([[x1, Math.max(0.2, b - ch)], [x1 - ch, b], [x0 + ch * 0.6, a], [x0, Math.max(0.2, a - ch)]]);
/** Square bridge windows round the front of an outline, back as far as `from`. */
export const glaze = (y: Yard, pts: P2[], z: number, from: number, h = 0.8, step = 1.2) => around(pts, step, (x, yy, a) => { if (x > from && Math.cos(a) > -0.3) y.g.box(x + Math.cos(a) * 0.03, yy + Math.sin(a) * 0.03, z, 0.09, step * 0.78, Math.min(h, 0.9), GLASS, GLASS, K.GLASS, a); });
/** Lattice tower between two rectangles, [after x, forward x, half-width], with its legs, girts and diagonals. */
export function tower4(y: Yard, b: [number, number, number], z0: number, t: [number, number, number], z1: number, n = 5, r = 0.17, yy = 0) {
  const g = y.g, col = shade(y.p.steel, 0.92), C: [number, number][] = [[1, 1], [0, 1], [0, -1], [1, -1]], at = (k: number, j: number): V3 => { const [f, s] = C[j % 4], q = (i: number) => b[i] + (t[i] - b[i]) * k; return [f ? q(1) : q(0), yy + s * q(2), z0 + (z1 - z0) * k]; };
  for (let j = 0; j < 4; j++) { g.tube(at(0, j), at(1, j), r, r * 0.8, col, 6, K.STEEL, false); for (let i = 0; i < n; i++) { const k = i / n, l = (i + 1) / n; g.tube(at(i % 2 ? k : l, j), at(i % 2 ? l : k, j + 1), r * 0.55, r * 0.55, col, 4, K.STEEL, false); g.tube(at(l, j), at(l, j + 1), r * 0.55, r * 0.55, col, 4, K.STEEL, false); } }
}
/** Gas-turbine exhaust pipes with their black collars. */
export const pipes = (y: Yard, at: [number, number, number][], z0: number, z1: number) => { for (const [x, yy, r] of at) { y.g.cyl(x, yy, z0, z1, r, r, DK, null, K.DARK, 1, 16); y.g.ring(x, yy, z1 - 0.5, z1, r * 1.12, r * 0.14, DK); y.g.ring(x, yy, z0 + 0.2, z0 + 0.6, r * 1.1, r * 0.12, DK); y.g.cyl(x, yy, z1 - 0.25, z1 - 0.2, r * 0.96, r * 0.96, DK, hex(0x060607), K.DARK, 1, 16); } };
/** Middle of each figure from the middle of the number. A 1 takes only the room of its stroke. */
export function middles(text: string, w: number, t: number, gap: number) { const l = [...text].map((c) => (c === '1' ? t : w)), n = l.reduce((a, b) => a + b, 0) + gap * (l.length - 1); let x = -n / 2; return l.map((v) => { const m = x + v / 2; x += v + gap; return m; }); }
/** Hull number on both bows, reading the right way round from either side. */
export function sideNo(y: Yard, text: string, x: number, z: number, h: number, ink: V3 = PALE) {
  text = hullText(text, (c) => 'DF0123456789'.includes(c)); if (!text) return;
  const seg: Record<string, string> = { D: 'abcdef', F: 'aefg', '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }, w = h * 0.6, t = h * 0.17, at = middles(text, w, t, h * 0.26);
  const put = (d: number, dz: number, col: V3, o: number) => two((s) => [...text].forEach((ch, i) => { const cx = x - s * (at[i] + d), P = (X: number, Z: number): V3 => { const a = hullAt(y.c, X), b = hullAt(y.c, X, true); return [X, s * (b.hb + (a.hb - b.hb) * Math.min(1, Math.max(0, (Z - 0.5) / (a.z - 0.5))) + o), Z]; }, bar = (u: number, v: number, l: number, k: number) => { const X = cx - s * u, Z = z + v + dz, q = [P(X - l / 2, Z - k / 2), P(X + l / 2, Z - k / 2), P(X + l / 2, Z + k / 2), P(X - l / 2, Z + k / 2)]; if (s > 0) y.g.quad(q[3], q[2], q[1], q[0], col, K.CANVAS); else y.g.quad(q[0], q[1], q[2], q[3], col, K.CANVAS); };
    for (const q of seg[ch]) { if (q === 'a') bar(0, h / 2 - t / 2, w, t); else if (q === 'd') bar(0, -h / 2 + t / 2, w, t); else if (q === 'g') bar(0, 0, w, t); else bar(ch === '1' ? 0 : (q === 'b' || q === 'c' ? 1 : -1) * (w / 2 - t / 2), (q === 'b' || q === 'f' ? 1 : -1) * h / 4, t, h / 2); } }));
  put(h * 0.09, -h * 0.07, hex(0x24282b), 0.07); put(0, 0, ink, 0.12);
}
/** Life-raft canisters in cradles. */
export const cans = (y: Yard, x: number, yy: number, z: number, n: number) => { for (let i = 0; i < n; i++) { y.g.tube([x + i * 1.7, yy, z + 0.72], [x + i * 1.7 + 1.3, yy, z + 0.72], 0.4, 0.4, WHITE, 10); y.g.box(x + i * 1.7 + 0.65, yy, z, 0.9, 0.65, 0.35, y.p.steel); } };
/** Air intake louvres in a deckhouse side. */
const grille = (y: Yard, x: number, yy: number, z: number, l: number, h: number) => { const s = Math.sign(yy); y.g.box(x, yy, z, l, 0.12, h, DK, DK, K.DARK); for (let i = 0; i < 5; i++) y.g.box(x, yy + s * 0.06, z + 0.1 + (i * (h - 0.2)) / 5, l, 0.1, 0.09, y.p.steel, y.p.steel); };
export const doorsAft = (y: Yard, x: number, yy: number, z: number, w: number, h: number) => { y.g.box(x, yy, z, 0.1, w, h, shade(y.p.steel, 0.7), y.p.steel); for (let i = 1; i < 8; i++) y.g.box(x - 0.05, yy, z + (i * h) / 8, 0.06, w, 0.08, DK, DK); };
export const nets = (y: Yard, x0: number, x1: number, z: number) => two((s) => { for (let x = x0; x < x1; x += 4) y.g.box(x + 2, s * (y.hb(x + 2) + 0.55), z - 0.15, 3.8, 1.1, 0.06, y.p.steel, shade(y.p.roof, 0.9), K.GRATE); });
export const ball = (y: Yard, x: number, yy: number, z: number, r: number) => { y.g.cyl(x, yy, z, z + r * 0.7, r * 0.5, r * 0.6, y.p.steel, null); dome(y.g, x, yy, z + r * 1.3, r, r, WHITE); const g = y.g; for (let i = 0; i < 6; i++) g.cyl(x, yy, z + r * (0.5 + i * 0.14), z + r * (0.64 + i * 0.14), r * Math.sqrt(Math.max(0.05, 1 - (0.8 - i * 0.14) ** 2)), r * Math.sqrt(Math.max(0.05, 1 - (0.66 - i * 0.14) ** 2)), WHITE, null, K.CANVAS); };
/** SLQ-32 jammer box on its bracket. */
const slq = (y: Yard, x: number, s: number, yy: number, z: number) => { y.g.box(x, s * (yy + 0.7), z - 0.2, 2.6, 1.6, 0.2, y.p.steel, y.p.roof); y.g.box(x, s * (yy + 0.8), z, 1.8, 1.3, 2.1, y.p.steel, shade(y.p.steel, 1.1)); y.g.box(x, s * (yy + 1.47), z + 0.5, 1.5, 0.08, 1.2, DK, DK, K.DARK); };
/** Yard with its small aerials. */
const yardArm = (y: Yard, x: number, z: number, w: number) => { const g = y.g, c = shade(y.p.steel, 0.95); g.tube([x, -w, z], [x, w, z], 0.12, 0.12, c, 6); two((s) => { g.cyl(x, s * w, z, z + 1.4, 0.14, 0.12, WHITE); g.cyl(x, s * w * 0.62, z - 0.9, z, 0.2, 0.2, c); pipe(g, [x, s * w * 0.8, z], [x, 0, z + 1.5], 0.05, c, 4); }); };
/** Solid bulwark along the forecastle edge. */
export const bulwark = (y: Yard, x0: number, x1: number, h: number, col: V3) => two((s) => { const n = 14; for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n, k = (j: number) => h * Math.min(1, j / 1.5), q = (x: number, v: number, o: number): V3 => [x, s * Math.max(0.05, y.hb(x) - o + v * 0.04), y.z(x) + v - 0.05]; const Q = [q(a, 0, 0), q(b, 0, 0), q(b, k(i + 1), 0), q(a, k(i), 0)], R = [q(a, 0, 0.12), q(b, 0, 0.12), q(b, k(i + 1), 0.12), q(a, k(i), 0.12)]; if (s > 0) { y.g.quad(Q[3], Q[2], Q[1], Q[0], col, K.STEEL); y.g.quad(R[0], R[1], R[2], R[3], shade(col, 0.85), K.STEEL); } else { y.g.quad(Q[0], Q[1], Q[2], Q[3], col, K.STEEL); y.g.quad(R[3], R[2], R[1], R[0], shade(col, 0.85), K.STEEL); } } });

