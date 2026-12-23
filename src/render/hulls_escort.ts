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
export const glaze = (y: Yard, pts: P2[], z: number, from: number, h = 0.8, step = 1.2) => around(pts, step, (x, yy, a) => { if (x > from && Math.cos(a) > -0.3) y.g.box(x + Math.cos(a) * 0.03, yy + Math.sin(a) * 0.03, z, 0.09, step * 0.78, h, GLASS, GLASS, K.GLASS, a); });
/** Lattice tower between two rectangles, [after x, forward x, half-width], with its legs, girts and diagonals. */
export function tower4(y: Yard, b: [number, number, number], z0: number, t: [number, number, number], z1: number, n = 5, r = 0.17, yy = 0) {
  const g = y.g, col = shade(y.p.steel, 0.92), C: [number, number][] = [[1, 1], [0, 1], [0, -1], [1, -1]], at = (k: number, j: number): V3 => { const [f, s] = C[j % 4], q = (i: number) => b[i] + (t[i] - b[i]) * k; return [f ? q(1) : q(0), yy + s * q(2), z0 + (z1 - z0) * k]; };
  for (let j = 0; j < 4; j++) { g.tube(at(0, j), at(1, j), r, r * 0.8, col, 6, K.STEEL, false); for (let i = 0; i < n; i++) { const k = i / n, l = (i + 1) / n; g.tube(at(i % 2 ? k : l, j), at(i % 2 ? l : k, j + 1), r * 0.55, r * 0.55, col, 4, K.STEEL, false); g.tube(at(l, j), at(l, j + 1), r * 0.55, r * 0.55, col, 4, K.STEEL, false); } }
}
/** Gas-turbine exhaust pipes with their black collars. */
export const pipes = (y: Yard, at: [number, number, number][], z0: number, z1: number) => { for (const [x, yy, r] of at) { y.g.cyl(x, yy, z0, z1, r, r, DK, null, K.DARK, 1, 16); y.g.ring(x, yy, z1 - 0.5, z1, r * 1.12, r * 0.14, DK); y.g.ring(x, yy, z0 + 0.2, z0 + 0.6, r * 1.1, r * 0.12, DK); y.g.cyl(x, yy, z1 - 0.25, z1 - 0.2, r * 0.96, r * 0.96, DK, hex(0x060607), K.DARK, 1, 16); } };
/** Hull number on both bows, reading the right way round from either side. */
export function sideNo(y: Yard, text: string, x: number, z: number, h: number, ink: V3 = PALE) {
  const seg: Record<string, string> = { D: 'abcdef', F: 'aefg', '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }, w = h * 0.6, t = h * 0.17;
  const put = (d: number, dz: number, col: V3, o: number) => two((s) => [...text].forEach((ch, i) => { const cx = x - s * (i - (text.length - 1) / 2) * (w + h * 0.26) - s * d, P = (X: number, Z: number): V3 => { const a = hullAt(y.c, X), b = hullAt(y.c, X, true); return [X, s * (b.hb + (a.hb - b.hb) * Math.min(1, Math.max(0, (Z - 0.5) / (a.z - 0.5))) + o), Z]; }, bar = (u: number, v: number, l: number, k: number) => { const X = cx - s * u, Z = z + v + dz, q = [P(X - l / 2, Z - k / 2), P(X + l / 2, Z - k / 2), P(X + l / 2, Z + k / 2), P(X - l / 2, Z + k / 2)]; if (s > 0) y.g.quad(q[3], q[2], q[1], q[0], col, K.CANVAS); else y.g.quad(q[0], q[1], q[2], q[3], col, K.CANVAS); };
    for (const q of seg[ch]) { if (q === 'a') bar(0, h / 2 - t / 2, w, t); else if (q === 'd') bar(0, -h / 2 + t / 2, w, t); else if (q === 'g') bar(0, 0, w, t); else bar((q === 'b' || q === 'c' ? 1 : -1) * (w / 2 - t / 2), (q === 'b' || q === 'f' ? 1 : -1) * h / 4, t, h / 2); } }));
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

/** Oliver Hazard Perry: one long slab of deckhouse from the hangar to the bridge, the radar "egg" over the wheelhouse, two lattice masts. */
export function perry(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [8.5, 0.8], flare: 1.4 }), S = p.steel, z = 5.2, w = 6.35;
  // Deckhouse, pinched in amidships where the torpedo tubes stand.
  house(y, sym([[20.5, 5.7], [0.4, w], [0, 4.9], [-10, 4.9], [-10.4, w], [-39.8, w], [-40.3, w - 0.4]]), z - 0.2, 10.1, { rail: 'open' }); two((s) => g.box(-5, s * 5.6, 9.7, 10.6, 1.6, 0.4, S, p.roof));
  house(y, slab(-1.2, 20.6, 5.3, 5.4), 10.1, 11.1, { rail: 'open' }); const wing = sym([[28.3, 4.1], [28, 4.6], [25, 6.1], [20.5, 6.3], [19.6, 5.2]]); house(y, sym([[28.2, 4], [28, 4.4], [25.2, 5.2], [20.4, 5.4]]), z, 11.1, { rail: 'none' });
  house(y, wing, 11.1, 13.7, { ports: false, rail: 'open' }); glaze(y, wing, 12.4, 21, 0.85, 1.05); g.box(24, 0, 13.7, 7.4, 8.6, 0.12, S, p.roof);
  two((s) => { grille(y, -21, s * (w + 0.02), 7.5, 1.6, 1.9); grille(y, -23.2, s * (w + 0.02), 7.5, 1.9, 1.9); grille(y, -25.4, s * (w + 0.02), 7.5, 2.1, 1.9); y.boat(3.6, s * 6.5, 6.6, 6.2, 2.1); slq(y, 3, s, 4.4, 10.9); crt(y, -1, s * 4.2, 10.1); cans(y, 9.8, s * 5.8, z + 0.6, 3); cans(y, 25.6, s * 5, z, 2); ladder(y, 1.6, s * 5.9, z, 10.1); });
  // Mk 92 "egg" on its open pedestal, STIR amidships.
  tower4(y, [20.6, 23.4, 1.3], 13.7, [21, 23, 0.9], 16.6, 2, 0.13); platform(y, 22, 0, 16.6, 3.2, 3.2); ball(y, 22, 0, 16.9, 1.5); dish(y, 25.4, 0, 13.8, 0.45, 0, 0.6);
  tower4(y, [-5.6, -3.2, 1.2], 10.1, [-5.4, -3.4, 1], 12.9, 2, 0.13); platform(y, -4.4, 0, 12.9, 3.2, 3.2); dish(y, -4.4, 0, 13.1, 1.35, Math.PI, 0.9);
  // Forward lattice with the SPS-49, main lattice with the surface radar and yards.
  tower4(y, [13.9, 16.4, 1.3], 11.1, [14.1, 16.2, 1.1], 21, 6); platform(y, 15.2, 0, 21, 4.2, 4); mesh(y, 15.2, 0, 21.9, 7.3, 3.6, { bow: 1.2, cut: 0.45, tilt: 0.12 });
  tower4(y, [4.1, 8.9, 2.3], 11.1, [4.6, 6.4, 0.9], 29, 8); platform(y, 5.8, 0, 26.2, 7.6, 5.2); platform(y, 5.8, 0, 29.2, 6.6, 4); g.tube([5.4, 0, 29], [5.4, 0, 37], 0.32, 0.12, S, 8); yardArm(y, 5.4, 27.6, 5.6); yardArm(y, 5.4, 32.4, 2.6); y.turn('search', 8, 0, 29.4, 2.4, () => y.g.box(8, 0, 30, 0.3, 2.4, 0.4, WHITE, WHITE, K.CANVAS)); g.cyl(5.4, 0, 34, 35.4, 0.55, 0.55, S, S); two((s) => { ball(y, 3, s * 2, 26.4, 0.6); });
  // Low funnel sunk into the deckhouse roof, hangars, satellite domes, decoys.
  house(y, slab(-28.3, -20.6, 2.9, 2.6), 10.1, 12.7, { lean: 0.9, rail: 'none', ports: false }); g.prism(rect(-27.2, -21.6, -1.9, 1.9), 12.7, 13.3, DK, hex(0x0a0a0b), K.DARK); for (const x of [-26, -24.4, -22.8]) pit(y, x, 0, 12.8, 0.75);
  two((s) => { doorsAft(y, -40.4, s * 3.1, z, 5.2, 4.4); ball(y, -31.4, s * 4.6, 11, 0.75); g.tube([-31.4, s * 4.6, 10.1], [-31.4, s * 4.6, 11.2], 0.12, 0.12, S); whip(y, -39.6, s * 5.8, 10.1, 11.5); whip(y, -26, s * 5.8, 10.1, 12); whip(y, 27.6, s * 3.6, 13.7, 10); crt(y, -34, s * 4.8, 10.1); g.box(-36, s * 2.6, 10.1, 1.6, 1.4, 1, S, p.roof); }); g.box(-37.8, 0, 10.1, 3, 3, 0.35, S, p.roof);
  heliDeck(y, -53, d(-53) + 0.06, 5.8); nets(y, -66, -42, d(-55)); bulwark(y, 47, 66.6, 1.5, USN); sideNo(y, '58', 53, 5.9, 2.6); g.box(37.6, 0, d(37.6) - 0.2, 6.4, 5.6, 0.5, S, p.roof); return finish(y, [3.4, 30.4, 2.2], { keep: [[-53, 0, 12], [37, 0, 5]] });
}

/** Knox: hull carried up a deck amidships, square bridge on stilts, and the tall "mack" that is funnel and mast in one. */
export function knox(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [7.5, 1], flare: 1.3 }), S = p.steel;
  // First level runs out flush with the ship's side.
  const o: P2[] = []; for (let i = 0; i <= 12; i++) { const x = 25 - i * 4.9; o.push([x, Math.max(1, y.hb(x) - (i === 0 ? 1.6 : 0.12))]); } house(y, sym(o), 4.6, 7.2, { rail: 'open' }); g.box(28.6, 0, d(28), 4.6, 6.4, 1.9, S, p.roof);
  // Telescoping hangar aft, boats, midships house.
  house(y, slab(-31, -16.6, 4.6, 4.6), 7.2, 11, { rail: 'open' }); house(y, slab(-22, -15.6, 3.6, 3.6), 11, 11.4, { rail: 'none', bare: true }); doorsAft(y, -31.1, 0, 7.2, 6.8, 3.6); house(y, slab(-16.6, -13.6, 5.4, 5.4), 7.2, 10.2, { rail: 'none' }); g.box(-19, 0, 11.4, 2.2, 2.4, 1.4, S, p.roof); dish(y, -26.6, 0, 11, 0.8, Math.PI, 0.9);
  two((s) => { y.boat(-9.4, s * 5.6, 8.2, 7.6, 2.4); for (const x of [-12.2, -6.8]) pipe(g, [x, s * 4.4, 7.2], [x, s * 5.8, 11], 0.17, S); });
  house(y, slab(-5.4, 9, 5, 5), 7.2, 9.8, { rail: 'open' }); house(y, slab(8.6, 20.6, 5.2, 5.2), 7.2, 11.6, { rail: 'open' }); house(y, slab(8.8, 11.4, 1.8, 1.8), 11.6, 13.4, { rail: 'none' });
  // Bridge: glazed box carried forward over the deck below on a narrower trunk.
  house(y, slab(20, 25.4, 4.2, 3.8), 7.2, 10.8, { rail: 'none' }); const br = sym([[26.6, 3.2], [26, 4.2], [24, 6.6], [19.4, 6.6], [19, 5.4]]); house(y, br, 10.8, 13.3, { rail: 'open', ports: false }); glaze(y, br, 12.1, 20, 0.85, 1.1); two((s) => { pipe(g, [23.4, s * 6.2, 10.8], [22.6, s * 4.4, 7.8], 0.18, S); slq(y, 13, s, 4.9, 11.6); });
  g.cyl(18.2, 0, 13.3, 14.4, 1.7, 1.7, S, p.roof, K.STEEL, 1, 18); y.turn('track', 18.4, 0, 14.4, 1.6, () => { const q = y.g; q.box(18.2, 0, 14.4, 2.2, 2.4, 1.9, S, p.roof); q.tube([19.2, 0, 15.8], [19.8, 0, 16.2], 0.35, 1.15, WHITE, 16); q.box(17.6, 0, 16.3, 0.8, 1.6, 0.5, S, S); });
  g.tube([24.4, 0, 13.3], [24.4, 0, 20], 0.24, 0.12, S, 7); g.tube([22.6, 0, 13.3], [24.3, 0, 16.6], 0.14, 0.12, S, 5); y.turn('search', 25.6, 0, 18.2, 2.2, () => y.g.box(25.6, 0, 18.3, 0.3, 2.3, 0.32, WHITE, WHITE, K.CANVAS)); g.box(25.2, 0, 17.9, 2, 0.7, 0.2, S, S);
  // The mack.
  const el = (x: number, a: number, b: number): P2[] => Array.from({ length: 20 }, (_, i) => { const t = (i / 20) * 6.2832, C = Math.cos(t), D = Math.sin(t); return [x + a * Math.sign(C) * Math.pow(Math.abs(C), 0.75), b * Math.sign(D) * Math.pow(Math.abs(D), 0.75)] as P2; });
  g.prism(el(0.7, 3.5, 2.9), 7.2, 17.2, S, p.roof, K.STEEL, el(0.6, 2.8, 2.3)); g.prism(el(0.7, 3.5, 3.1), 17.2, 17.5, S, p.roof, K.GRATE); g.prism(el(0.7, 3.4, 2.9), 17.5, 21, S, p.roof, K.STEEL, el(0.7, 3.3, 2.8)); openRail(y, el(0.7, 3.9, 3.5).filter((_, i) => i % 2 === 0), 17.5, 0);
  g.prism(el(0.6, 3.1, 2.6), 21, 22.3, DK, hex(0x0a0a0b), K.DARK, el(0.5, 2.9, 2.4)); for (const [x, yy] of [[1.6, 1], [1.6, -1], [-1, 1], [-1, -1]]) pit(y, x, yy, 21.6, 0.8); for (const a of [0.8, 2.3, 3.98, 5.48]) pipe(g, [0.6 + Math.cos(a) * 3.1, Math.sin(a) * 2.6, 9], [0.6 + Math.cos(a) * 2.8, Math.sin(a) * 2.35, 17.2], 0.14, shade(S, 0.9));
  // SPS-40 on the forward edge, lattice topmast aft.
  g.cyl(2.8, 0, 21, 23.8, 0.6, 0.5, S, S); mesh(y, 2.8, 0, 23.8, 6.1, 2.7, { bow: 1, cut: 0.4, tilt: 0.1 }); tower4(y, [-2.6, -0.8, 0.9], 21, [-2.4, -1, 0.7], 28.4, 5, 0.14); platform(y, -1.6, 0, 28.4, 5, 4.4); g.tube([-1.8, 0, 28.4], [-1.8, 0, 38], 0.3, 0.1, S, 7); yardArm(y, -1.8, 27, 5); yardArm(y, -1.8, 31.6, 3); y.turn('search', -0.2, 0, 28.8, 2, () => y.g.box(-0.2, 0, 29.3, 0.3, 2, 0.35, WHITE, WHITE, K.CANVAS)); g.cyl(-1.8, 0, 34, 35.4, 0.5, 0.5, S, S);
  two((s) => { crt(y, 6.4, s * 3.8, 9.8); cans(y, -4, s * 5.6, 7.2, 3); cans(y, 9.4, s * 5.7, 7.2, 3); whip(y, -30, s * 4.2, 11, 11); whip(y, -24, s * 4.2, 11, 11); whip(y, 11, s * 4.6, 11.6, 11); ladder(y, -20, s * 5.3, 7.2, 10.8); });
  heliDeck(y, -42.5, 7.35, 4.6); const hd = rect(-50.6, -34, -6.2, 6.2); g.prism(hd, 7, 7.3, S, USD, K.DECK); g.prism(slab(-50, -34, 5.7), 4.8, 7, S, p.roof); nets(y, -50, -36, 7.2); g.cyl(35 - 4, 0, d(31) - 0.2, d(31) + 0.9, 2.4, 2.4, S, p.roof); sideNo(y, '1052', 54, 4.7, 2.3); return finish(y, [-2.6, 25.4, 2.2], { water: 55, keep: [[-42, 0, 10]] });
}

/** Ticonderoga: two great blocks carrying the fixed radar faces, funnels set off to either side, raked tripod of lattice between. */
export function bunkerhill(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [9, 0.8], flare: 1.4 }), S = p.steel, z = 7.4;
  const oct = (x: number, yy: number, zz: number, rot: number, lean = 0.12) => { const q: V3[] = [], C = Math.cos(rot), D = Math.sin(rot); for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.393, u = Math.cos(a) * 2.05, v = Math.sin(a) * 2.05; q.push([x - D * u - C * v * lean, yy + C * u - D * v * lean, zz + v]); } for (let i = 1; i < 7; i++) g.tri(q[0], q[i], q[i + 1], hex(0x5a6266), K.CANVAS); for (let i = 0; i < 8; i++) g.tube(q[i], q[(i + 1) % 8], 0.09, 0.09, shade(S, 1.15), 4, K.STEEL, false); };
  // Forward block: full beam, sloping face, pilothouse set back on top.
  house(y, sym([[33.4, 6.9], [32.6, 7.7], [22.4, 7.9]]), z - 0.2, 12.4, { rail: 'none' }); g.prism(sym([[33.4, 6.9], [32.6, 7.7], [22.4, 7.9]]), 12.4, 18.6, S, p.roof, K.STEEL, sym([[31.9, 5.1], [31.3, 5.7], [22.4, 5.9]])); openRail(y, sym([[31.9, 5.1], [31.3, 5.7], [22.4, 5.9]]), 18.6);
  const br = sym([[30.4, 3.6], [29.8, 4.4], [24.4, 5], [23.4, 4.6]]); house(y, br, 18.6, 21, { rail: 'open', ports: false }); glaze(y, br, 19.8, 24.6, 0.85, 1.1); oct(32.78, 0, 15.2, 0, 0.25); oct(27.4, -6.98, 15.2, -Math.PI / 2, 0.3);
  dish(y, 24.6, 2.6, 21, 1.15, 0, 1.6); dish(y, 24.6, -2.6, 21, 1.15, 0, 1.6); g.tube([28.6, 0, 21], [32, 0, 25.6], 0.06, 0.04, p.dark, 4);
  // House between the blocks, stepping in for the boat bays.
  house(y, slab(-0.6, 22.6, 7.7, 7.8), z - 0.2, 11.2, { rail: 'open' }); house(y, slab(0, 22.5, 6.3, 6.3), 11.2, 15.7, { rail: 'open' }); house(y, slab(-12, 0, 4.6, 5), z - 0.2, 11.6, { rail: 'open' }); two((s) => { for (const x of [3.4, 12]) grille(y, x, s * 6.33, 12.6, 2.4, 1.9); });
  // Forward uptakes to port, after ones to starboard: that offset is the class's trademark.
  house(y, [[16.6, 2], [16.6, 6.2], [8, 6.2], [8, 2]], 15.7, 20.2, { lean: 0.4, rail: 'none' }); pipes(y, [[14.6, 4.1, 1.25], [11.6, 4.1, 1.25], [9.2, 4.1, 0.6]], 20.1, 23.8);
  // Foremast on the back of the bridge block: SPQ-9 dome, navigation radar.
  tower4(y, [18, 21.6, 1.9], 15.7, [18.2, 20, 1], 29, 6); platform(y, 20, 0, 25.4, 4.6, 4.2); ball(y, 20.6, 0, 25.6, 1.55); platform(y, 19.6, 0, 29, 4, 3.6); y.turn('search', 20.4, 0, 29.2, 2.6, () => y.g.box(20.4, 0, 30.2, 0.3, 2.8, 0.4, WHITE, WHITE, K.CANVAS)); g.cyl(20.4, 0, 29.1, 30.2, 0.3, 0.3, S, S); g.tube([18.2, 0, 29], [18.2, 0, 35], 0.22, 0.1, S, 6); yardArm(y, 18.4, 28, 4.6);
  // Mainmast: upright pair forward, long raking legs aft, SPS-49 on its own bracket.
  tower4(y, [-8.6, -3.8, 2.7], 11.6, [-5.8, -3.6, 1.1], 31.4, 8, 0.24); platform(y, -4.6, 0, 31.4, 6, 5); platform(y, -2.4, 0, 34.2, 4.6, 3.4); ball(y, -1.2, 0, 34.4, 1); g.tube([-3.6, 0, 31], [-3.6, 0, 45], 0.36, 0.12, S, 8); yardArm(y, -3.6, 33, 6.6); yardArm(y, -3.6, 37, 3); g.cyl(-3.6, 0, 40, 41.6, 0.6, 0.6, S, S); for (const h of [38.6, 43]) g.ring(-3.6, 0, h, h + 0.2, 0.9, 0.12, S);
  platform(y, -9.6, 0, 26.4, 5.6, 4.6); two((s) => { pipe(g, [-12, s * 1.8, 26.4], [-7.4, s * 1.9, 20], 0.2, S); pipe(g, [-11, s * 1.8, 26.4], [-6.4, s * 1.4, 27], 0.18, S); }); g.cyl(-10, 0, 26.5, 27.4, 0.6, 0.6, S, S); mesh(y, -10, 0, 27.4, 7.3, 3.7, { bow: 1.2, cut: 0.45, tilt: 0.12 });
  // After block.
  house(y, sym([[-12.6, 7.1], [-13.4, 7.7], [-29.8, 7.7], [-30.4, 7]]), z - 0.2, 12, { rail: 'none' }); g.prism(sym([[-12.6, 7.1], [-13.4, 7.7], [-29.8, 7.7], [-30.4, 7]]), 12, 16.2, S, p.roof, K.STEEL, sym([[-13, 6.4], [-13.8, 7], [-29.3, 7], [-29.8, 6.4]])); openRail(y, slab(-29.7, -13, 6.9), 16.2); house(y, sym([[-21.8, 4.4], [-22.2, 5], [-28.4, 5], [-29, 4.4]]), 16.2, 21.4, { rail: 'open', lean: 0.3 });
  oct(-20, 7.52, 13.7, Math.PI / 2, 0.16); oct(-30.32, 0, 13.7, Math.PI, 0.14); house(y, [[-14.6, -6.6], [-14.6, -2], [-24, -2], [-24, -6.6]], 16.2, 18.5, { lean: 0.3, rail: 'none' }); pipes(y, [[-21.6, -4.3, 1.25], [-18.6, -4.3, 1.25], [-16.2, -4.3, 0.6]], 18.4, 22.2);
  dish(y, -26.4, 1.6, 21.4, 1.15, Math.PI, 1.4); g.cyl(-20.6, 2.6, 16.2, 22.4, 0.9, 0.7, S, p.roof); platform(y, -20.6, 2.6, 22.4, 3, 3); dish(y, -20.6, 2.6, 22.6, 1.15, Math.PI, 1.2); two((s) => { whip(y, -20, s * 6.4, 16.2, 14); whip(y, 11, s * 6, 15.7, 15); });
  // Hangar in the after block, raised flight deck, bow bulwark.
  g.prism(slab(-52, -30, 7.6, 7.7, 1.4), z - 0.3, 9.6, S, USD, K.DECK); two((s) => { doorsAft(y, -30.5, s * 3.4, 9.6, 5.4, 2.3); for (let i = 0; i < 5; i++) { g.box(-49 + i * 4, s * 8.2, 9.45, 3.8, 1.2, 0.06, S, shade(p.roof, 0.9), K.GRATE); g.box(-49 + i * 4, s * 7.66, 7.6, 1.6, 0.1, 1.3, DK, DK, K.DARK); } }); heliDeck(y, -42, 9.68, 5.4); for (const s of [1, -1]) y.g.tube([-50.6, s * 6, 9.7], [-33.4, -s * 6, 9.7], 0.05, 0.05, WHITE, 4);
  two((s) => { slq(y, 3.6, s, 6.4, 11.4); crt(y, 20.4, s * 4.4, 15.7); crt(y, 6.4, s * 4.8, 15.7); y.boat(-7, s * 6.4, 8.4, 7.2, 2.2); for (const x of [-9.6, -4.4]) pipe(g, [x, s * 5, 7.4], [x, s * 6.8, 11.8], 0.17, S); cans(y, 2, s * 7.1, 11.2, 4); cans(y, -26, s * 7.6, 10.4 - 3, 4); g.box(2.7, s * 5.2, 15.7, 2.8, 2.6, 0.3, S, p.roof); g.box(-10.6, s * 3.4, 11.6, 1.6, 1.6, 1.2, S, p.roof); });
  bulwark(y, 54, 85, 1.2, USN); sideNo(y, '52', 68, 6.4, 3); return finish(y, [-6.4, 30, 2.6], { keep: [[-42, 0, 12], [41.4, 0, 6], [-61.5, 0, 6]] });
}
