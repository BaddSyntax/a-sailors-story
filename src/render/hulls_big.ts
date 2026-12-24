import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { hullAt } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, mountsBase } from './yard.ts';
import { plane } from './planes.ts';
import { DK, GLASS, WHITE, around, house, ladder, mesh, openRail, pipe, platform, sym, trim } from './fittings.ts';
import { kirov } from './hulls_soviet.ts';
import { circle, crt, digits, dish, heliDeck, line, panel, whip, lattice } from './hulls_mod.ts';

const BOOT = hex(0x1b1d1f), RED = hex(0x6a3029), both = (f: (s: number) => void) => { f(1); f(-1); };
const box = (x0: number, x1: number, a: number, b: number, ch = 1): P2[] => sym([[x1, Math.max(0.2, b - ch)], [x1 - ch, b], [x0 + ch, a], [x0, a - ch]]);
const side = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Life-raft canisters in a row on their racks. */
const cans = (y: Yard, x: number, yy: number, z: number, n: number) => { for (let i = 0; i < n; i++) { y.g.tube([x + i * 1.75, yy, z + 0.75], [x + i * 1.75 + 1.35, yy, z + 0.75], 0.42, 0.42, WHITE, 10); y.g.box(x + i * 1.75 + 0.67, yy, z, 0.9, 0.7, 0.36, y.p.steel); } };

const SOVDECK = hex(0x74483c);

/** Pennant number painted on the ship's side, reading the right way round from either beam. */
function sideNo(y: Yard, text: string, x: number, z: number, h: number) {
  const seg: Record<string, string> = { D: 'abcdef', F: 'aefg', '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }, w = h * 0.6, t = h * 0.16, ink = hex(0x15171a);
  both((s) => [...text].forEach((ch, i) => { const cx = x - s * (i - (text.length - 1) / 2) * (w + h * 0.28), bar = (u: number, v: number, l: number, k: number) => { const X = cx - s * u, a = hullAt(y.c, X), b = hullAt(y.c, X, true), Z = z + v, f = Math.min(1, Z / a.z); y.g.box(X, s * (b.hb + (a.hb - b.hb) * f + 0.03), Z - k / 2, l, 0.1, k, ink, ink, K.CANVAS); };
    for (const q of seg[ch]) { if (q === 'a') bar(0, h / 2 - t / 2, w, t); else if (q === 'd') bar(0, -h / 2 + t / 2, w, t); else if (q === 'g') bar(0, 0, w, t); else bar((q === 'b' || q === 'c' ? 1 : -1) * (w / 2 - t / 2), (q === 'b' || q === 'f' ? 1 : -1) * h / 4, t, h / 2); } }));
}
/** Type 45, proportioned from the side and top elevations: a flush block out to the ship's side, and the tower that lifts Sampson. */
export function daring(c: ShipClass) {
  const p = { ...PAINT.rn80, steel: hex(0xa3aaac), roof: hex(0x474b4d) }, y = new Yard(c, p, hex(0x474b4d), K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.08), blk = hex(0x191b1d), Z = y.z(0), z1 = 10.5;
  y.hull(hex(0xa0a7a9), BOOT, hex(0x7a2f22), 0.12, 8, 0.8); y.rails(27, 73, 2.4); mountsBase(y, (w) => (w === 'phalanx' ? -0.8 : 0));
  const lean = (pts: P2[], z0: number, zt: number, top: P2[], roof = p.roof) => g.prism(pts, z0, zt, S, roof, K.DECK, top);
  // The long block is a continuation of the hull sides, leaning in; the hangar rises from its after end.
  const deck = sym([[26.2, 8.4], [25.6, 9.5], [10, 10.15], [-20, 10.15], [-23.4, 10.1]]), roof = sym([[24.4, 7.6], [23.6, 8.7], [10, 9.4], [-20, 9.4], [-23.4, 9.3]]); lean(deck, Z - 0.1, z1, roof); trim(y, deck, Z, z1, { lean: 0.6, step: 4.6, ports: false }); openRail(y, sym([[8, 9.35], [-22.6, 9.25]]), z1);
  const h0 = sym([[-23.4, 10.1], [-36, 10], [-46.4, 9.5]]), h1 = sym([[-24.6, 8.6], [-36, 8.4], [-45, 8]]); lean(h0, Z - 0.1, 13.7, h1); openRail(y, sym([[-33, 8.3], [-44.8, 7.9]]), 13.7);
  g.box(-46.2, 0, Z + 0.1, 0.5, 9.4, 5.2, shade(S, 0.72), S, K.SLAT); g.box(-45.6, 5.9, Z + 0.1, 0.9, 1.1, 2.1, shade(S, 0.8)); g.box(-45.5, 0, 14.6, 1.8, 3, 1.3, S, lite); g.box(-46.1, 0, 14.9, 0.7, 2.6, 0.7, GLASS, GLASS, K.GLASS);
  // Boat bays closed by roller shutters.
  both((s) => { for (let i = 0; i < 6; i++) g.box(-38.3, s * (9.72 - i * 0.125), Z + 0.5 + i * 0.8, 9.4, 0.3, 0.7, shade(S, i % 2 ? 0.78 : 0.86), S, K.SLAT); for (const x of [-43.2, -33.4]) g.box(x, s * 9.55, Z + 0.3, 0.3, 0.5, 5, lite); g.box(2.6, s * 9.86, Z + 0.9, 9, 0.3, 1.5, shade(S, 0.78), S, K.SLAT); });
  // Long-range radar on its own tower, with the after uptakes behind it.
  lean(box(-33.2, -24.8, 6.6, 6.6, 0.6), 13.7, 16.4, box(-32.4, -26, 5.4, 5.4, 0.6)); lean(box(-38, -32.2, 3.4, 3.4, 0.4), 13.7, 18.4, box(-37.2, -32.6, 2.8, 2.8, 0.4), blk); for (const x of [-36.3, -33.7]) both((s) => g.cyl(x, s * 1.3, 18.4, 18.9, 0.95, 0.95, blk, hex(0x0a0a0b), K.DARK, 1, 14)); both((s) => g.box(-35, s * 3.2, 15, 3.6, 0.14, 2, shade(S, 0.5), S, K.SLAT));
  lean(box(-31, -25.2, 2.6, 2.6, 0.5), 16.4, 22.6, box(-29.8, -26.4, 1.7, 1.7, 0.4)); g.cyl(-28.1, 0, 22.6, 23.4, 1.3, 1.1, blk); y.turn('search', -28.1, 0, 23.4, 8.2, () => { const q = y.g, B = hex(0x1d2022), f = (u: number, v: number, d: number): V3 => [-28.1 + d - v * 1.1, u * 4.1 * (1 - 0.12 * v), 23.6 + v * 4]; q.box(-28.6, 0, 23.4, 1.6, 2.4, 1.1, blk); q.quad(f(-1, 0, 1), f(1, 0, 1), f(1, 1, 1), f(-1, 1, 1), B, K.GRATE); q.quad(f(1, 0, -0.5), f(-1, 0, -0.5), f(-1, 1, -0.5), f(1, 1, -0.5), B, K.STEEL); q.quad(f(-1, 1, 1), f(1, 1, 1), f(1, 1, -0.5), f(-1, 1, -0.5), shade(B, 1.8), K.STEEL); q.quad(f(1, 0, 1), f(-1, 0, 1), f(-1, 0, -0.5), f(1, 0, -0.5), B, K.STEEL); for (const s of [1, -1]) { const a = f(s, 0, 1), b = f(s, 0, -0.5), d = f(s, 1, -0.5), e = f(s, 1, 1); q.quad(a, b, d, e, B, K.STEEL); q.quad(e, d, b, a, B, K.STEEL); } });
  // Communications mast: grey foot, black shaft, three sets of spreaders.
  house(y, box(-22, -13.4, 4.3, 4.3, 0.6), z1, 13.2, { lean: 0.3 }); lean(box(-21.6, -18, 3.2, 3.2, 0.4), 13.2, 15.2, box(-21, -18.4, 2.8, 2.8, 0.4)); lean(box(-17.4, -13.6, 1.9, 1.9, 0.3), 13.2, 17.8, box(-17, -14, 1.55, 1.55, 0.3)); g.prism(box(-17, -14, 1.55, 1.55, 0.3), 17.8, 24, blk, blk, K.STEEL, box(-16.2, -14.8, 0.75, 0.75, 0.2)); g.tube([-15.5, 0, 24], [-15.5, 0, 34.8], 0.34, 0.2, blk, 8); g.tube([-15.5, 0, 34.8], [-15.5, 0, 40.6], 0.14, 0.06, blk, 5);
  for (const z of [26, 28.8, 31.6]) { g.tube([-15.5, -2.4, z], [-15.5, 2.4, z], 0.09, 0.09, blk, 5); g.tube([-17.1, 0, z], [-13.9, 0, z], 0.09, 0.09, blk, 5); both((s) => { g.cyl(-15.5, s * 2.3, z - 0.5, z + 0.8, 0.13, 0.13, blk); g.cyl(-15.5 + s * 1.5, 0, z - 0.5, z + 0.8, 0.13, 0.13, blk); }); } platform(y, -15.5, 0, 23.2, 4.4, 5); both((s) => dome(g, -15.8, s * 1.9, 23.4, 0.7, 1.2, WHITE));
  // Forward uptake block, set on a low house with the cooling gear round it.
  house(y, sym([[11, 4.6], [-4.8, 4.9], [-6.4, 4]]), z1, 13, { lean: 0.2 }); const fun = (x0: number, x1: number, w: number): P2[] => sym([[x1, w * 0.8], [x0, w]]); lean(fun(-6, 2.6, 3.7), 13, 19.2, fun(-5.2, 1.6, 3.1), blk); for (const x of [-3.6, -0.6]) both((s) => g.cyl(x, s * 1.3, 19.2, 19.8, 1.05, 1.05, blk, hex(0x0a0a0b), K.DARK, 1, 16)); both((s) => { g.box(-1.6, s * 3.5, 14.2, 5, 0.16, 2.2, shade(S, 0.5), S, K.SLAT); g.box(-1.7, s * 3.32, 17.2, 1, 0.12, 0.9, DK, DK, K.DARK); }); g.tube([-6.4, 0, 13], [-7, 0, 21], 0.16, 0.12, S, 6); g.cyl(-7, 0, 21, 21.8, 0.5, 0.4, lite);
  // Bridge: a wide faceted front with one band of windows right round it.
  const br = sym([[25.4, 4.2], [22.6, 8.6], [11.4, 9.2]]), bt = sym([[23.4, 3.8], [21, 7.6], [11.8, 8.2]]); lean(br, z1 - 0.1, 14.2, bt); const mid = (k: number) => br.map(([a, b], i): P2 => [a + (bt[i][0] - a) * k, b + (bt[i][1] - b) * k]); around(mid(0.62).filter(([x]) => x > 0), 1.45, (x, yy, a) => { if (Math.cos(a) > -0.4) g.box(x + Math.cos(a) * 0.04, yy + Math.sin(a) * 0.04, 12.45, 0.14, 1.25, 0.95, GLASS, GLASS, K.GLASS, a); }); openRail(y, bt, 14.2);
  // The tower: four sloping faces, black after side against the funnel smoke, and the ball on top.
  const T = (k: number, e = 0): P2[] => { const x0 = 11.2 + 2.8 * k - e, x1 = 20.2 - 2.2 * k + e, w = 4.2 - 2.1 * k + e; return box(x0, x1, w, w, 0.9 - 0.4 * k); }; lean(box(8.6, 13, 3.4, 3.4, 0.5), 13, 17.4, box(9.8, 13, 2.9, 2.9, 0.5)); g.prism(T(0), 14.1, 34, S, p.roof, K.STEEL, T(1));
  g.quad([14 - 0.06, -1.5, 33.9], [11.2 - 0.06, -3, 17], [11.2 - 0.06, 3, 17], [14 - 0.06, 1.5, 33.9], blk, K.STEEL); g.quad([14 - 0.06, 1.5, 33.9], [11.2 - 0.06, 3, 17], [11.2 - 0.06, -3, 17], [14 - 0.06, -1.5, 33.9], blk, K.STEEL);
  both((s) => { for (const [z, k] of [[18, 0.2], [25.6, 0.58], [30, 0.8]]) g.box(15.8, s * (4.2 - 2.1 * k + 0.02), z, 1.1, 0.14, 1.7, shade(S, 0.78)); g.cyl(15.6, s * 4.1, 20.2, 21.6, 0.9, 1, S, p.roof); dome(g, 15.6, s * 4.1, 21.6, 1.15, 1.7, WHITE, 18); pipe(g, [15.6, s * 4.4, 20.2], [15.6, s * 3.6, 17.6], 0.2, S); });
  platform(y, 21.4, 0, 21.8, 5.6, 3); platform(y, 10.4, 0, 21.8, 4, 2.4); platform(y, 16, 0, 33.8, 6, 5.6); both((s) => { g.tube([15.8, s * 2.6, 28.4], [15.8, s * 7, 28.9], 0.16, 0.1, S, 5); for (const q of [4.6, 6.8]) g.cyl(15.8, s * q, 28.5, 30, 0.17, 0.14, lite); g.box(18.8, s * 1.7, 28, 1, 0.9, 1.1, S, lite); dome(g, 22.8, s * 0.9, 22, 0.4, 0.8, WHITE); }); panel(y, 23.2, 0, 22.6, 3, 0.7, 0.05); panel(y, 9.4, 0, 22.6, 2.2, 0.6, 0.05);
  g.cyl(16.1, 0, 34, 34.7, 1.7, 1.4, S, p.roof, K.STEEL, 0.9, 18); y.turn('search', 16.1, 0, 34.6, 3, () => { const q = y.g, n = 12, m = 8, R = 2.42, v = (i: number, j: number): V3 => { const a = (i / n) * 6.2832, b = (j / m) * Math.PI - Math.PI / 2; return [16.1 + Math.cos(a) * Math.cos(b) * R, Math.sin(a) * Math.cos(b) * R, 36.8 + Math.sin(b) * R]; }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) q.quad(v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1), shade(lite, (i + j) % 2 ? 1 : 0.93), K.CANVAS); for (const s of [1, -1]) q.cyl(16.1 + s * 1.62, 0, 36, 37.6, 0.9, 1.5, shade(S, 0.62), shade(S, 0.7), K.CANVAS, 1, 8); }); both((s) => g.tube([16.1, s * 0.4, 39.1], [16.1, s * 2.2, 39.5], 0.07, 0.05, S, 4));
  // Directors, satellite domes, decoy launchers and light guns' platforms.
  both((s) => { dish(y, 22, s * 3.4, 14.2, 0.7, 0, 1); g.cyl(20.4, s * 6, 14.2, 15.5, 0.5, 0.4, S); g.box(20.4, s * 6, 15.5, 1, 1.1, 0.9, S, lite); g.box(20.95, s * 6, 15.75, 0.1, 0.7, 0.45, GLASS, GLASS, K.GLASS); crt(y, 8.6, s * 7.4, z1); crt(y, 6.4, s * 7.4, z1); whip(y, -20, s * 6.6, 13.2 - 2.7, 12, s * 1.6); whip(y, -42.6, s * 6.8, 13.7, 9, s * 1.4); whip(y, 12.6, s * 7.4, 14.2, 8, s); cans(y, -21.4, s * 8.6, z1, 4); cans(y, 27.4, s * 8.4, y.z(28), 2); g.cyl(-9.3, s * 9, z1 - 1.6, z1 + 0.05, 1.3, 2.1, S, p.roof, K.STEEL, 1, 18); openRail(y, sym([[-7.6, 10.6], [-11, 10.6]]).filter((q) => q[1] * s > 0), z1); g.box(-24.4, s * 6, 13.7, 2, 1.4, 1.8, S, lite); y.boat(-11.8, s * 6.4, z1 + 0.5, 6.6, 2.1); });
  // Silo coaming, breakwater and the working gear forward.
  const vz = y.z(37); lean(sym([[42.4, 3.9], [31.8, 4.8]]), vz - 0.3, vz + 2.86, sym([[42.1, 3.7], [32.1, 4.6]])); trim(y, sym([[42.4, 3.9], [31.8, 4.8]]), vz, vz + 2.8, { step: 3, ports: false }); g.box(28.6, 0, y.z(28), 0.3, 9, 1.9, S, lite); y.breakwater(56.4, 3.4, 1.1); y.anchors(62, 70.6, 1.1, 1.3, 0.6); circle(g, 51.4, 0, y.z(51) + 0.09, 6.3, 0.12, hex(0xb59a3c));
  // Flight deck, its lines and the deck letters.
  const fz = y.z(-62) + 0.05, W = hex(0xd8dad6), L = (a: P2, b: P2, w = 0.2) => line(g, a, b, fz, w, W); L([-63.6, -9.2], [-63.6, 9.2], 0.3); L([-63.6, 0], [-47.6, 0], 0.3); circle(g, -66.8, 0, fz, 3.2, 0.26, W); g.box(-66.8, 0, fz - 0.03, 2.8, 2.8, 0.05, DK, shade(p.roof, 0.7)); circle(g, -58.2, 0, fz, 0.6, 0.6, W); both((s) => { L([-60.4, s * 2], [-55.4, s * 6]); L([-55.4, s * 2], [-50.6, s * 6]); L([-58.8, s * 6], [-58.8, s * 9]); for (let x = -74; x < -47; x += 3.6) g.box(x, s * (y.hb(x) + 0.55), fz - 0.12, 3.4, 1, 0.06, S, shade(p.roof, 0.9), K.GRATE); }); for (let k = -2; k <= 2; k++) g.box(-76.5, k * 3.5, fz - 0.12, 1, 3.3, 0.06, S, shade(p.roof, 0.9), K.GRATE); digits(g, '0', -74.2, 2.7, fz, 1.6, W);
  sideNo(y, 'D32', 23.6, 5.9, 1.7); y.clutter(27, 72, 34, [[37, 0, 8], [29.5, 0, 6], [51, 0, 7], [57, 0, 4]]); y.flag('Britain', -15.6, 38, 2.2); return y;
}

/** Pegasus, from her profile and plan: the radar egg on its trestle, exhaust trunk aft, Harpoon racks fixed at the stern pointing forward and out. */
export function pegasus(c: ShipClass) {
  const p = { ...PAINT.usn80, roof: hex(0x3f4548) }, y = new Yard(c, p, hex(0x43494c), K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.1), low = hex(0x565d61), D = 2.35; y.hullKind = K.CANVAS; y.hull(hex(0x868f94), hex(0x1d2022), hex(0x6d7478), 0.12, 2.9, 0.2); y.rails(-19.6, 18.6, 1.7);
  // Long low house, tapering aft, with the wheelhouse across its forward end.
  const h = sym([[7.6, 2.1], [6.9, 2.9], [-4.4, 2.95], [-10.2, 1.9]]); house(y, h, D, 4.65, { lean: 0.12, rail: 'none', ports: false }); openRail(y, sym([[2.6, 2.7], [-4.4, 2.75], [-10, 1.75]]), 4.65);
  const w0 = sym([[7.3, 1.8], [6.4, 2.75], [3.1, 2.75]]), w1 = sym([[6.7, 1.7], [5.9, 2.5], [3.3, 2.5]]); g.prism(w0, 4.65, 7.1, S, p.roof, K.DECK, w1); const wm = w0.map(([a, b], i): P2 => [a + (w1[i][0] - a) * 0.72, b + (w1[i][1] - b) * 0.72]); around(wm, 0.92, (x, yy, a) => { if (Math.cos(a) > -0.3) g.box(x + Math.cos(a) * 0.03, yy + Math.sin(a) * 0.03, 6.12, 0.08, 0.78, 0.62, GLASS, GLASS, K.GLASS, a); }); g.box(2.5, 0.2, 4.65, 1.2, 3.6, 2.1, S, p.roof); y.light(4.6, 1.5, 7.1);
  // Mk 92 egg on four splayed legs, the navigation radar on its arm.
  for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { g.tube([a * 1.35, b * 1.2, 4.65], [a * 0.5, b * 0.5, 7.5], 0.09, 0.07, S, 5); g.tube([a * 0.95, b * 0.87, 6], [a * 0.95, -b * 0.87, 6], 0.05, 0.05, S, 4); g.tube([a * 0.95, b * 0.87, 6], [-a * 0.95, b * 0.87, 6], 0.05, 0.05, S, 4); } g.cyl(0, 0, 7.45, 7.75, 0.8, 0.8, S, p.roof); y.fit('mk92', 0, 0, 7.75);
  g.tube([0.5, 0, 7.5], [2.2, 0, 7.8], 0.08, 0.07, S, 5); y.fit('sps64', 2.2, 0, 7.8);
  // Pole mast stayed by a raking pair, a tall whip abaft the wheelhouse.
  g.tube([-4.1, 0, 4.65], [-4.1, 0, 15.4], 0.15, 0.08, S, 8); both((s) => { g.tube([-6.3, s * 1.2, 4.65], [-4.15, 0, 12], 0.06, 0.05, S, 5); g.tube([-6.3, s * 1.2, 4.65], [-5.9, 0, 7.9], 0.05, 0.05, S, 4); }); g.tube([-4.1, -2, 15.4], [-4.1, 2, 15.4], 0.08, 0.08, S, 5); g.box(-4.1, 0, 15.4, 0.35, 0.5, 0.35, lite); for (const s of [-1.9, 1.9]) g.cyl(-4.1, s, 15.4, 15.75, 0.1, 0.1, lite); g.cyl(-4.1, 0, 12.4, 12.9, 0.24, 0.24, lite); whip(y, 2.9, 1.5, 6.7, 9);
  // Gas-turbine exhaust, intake house, vents and lockers on the after deck.
  g.box(-11.6, 0, D - 0.05, 3, 2.5, 0.55, S, p.roof, K.GRATE); g.cyl(-11.8, 0, D + 0.4, 5.2, 0.78, 0.78, shade(S, 0.62), null, K.STEEL, 1.12, 20); g.cyl(-11.8, 0, 5.05, 5.24, 0.89, 0.89, DK, hex(0x08080a), K.DARK, 1, 20); g.prism(box(-16.4, -13.9, 1.15, 1.15, 0.25), D - 0.05, 4.2, S, p.roof, K.STEEL, box(-16.1, -14, 1, 1, 0.25)); both((s) => { g.box(-15.1, s * 1.1, 2.9, 1.5, 0.08, 0.8, DK, DK, K.SLAT); g.cyl(-13.2, s * 0.9, D, D + 1, 0.24, 0.24, S, p.roof); g.box(-18.8, s * 3, D, 0.7, 0.6, 0.6, S, lite); }); g.box(-13, 0, D, 0.9, 0.7, 1.1, S, lite); g.box(-17.5, 0, D, 1.2, 1.7, 0.7, S, p.roof);
  // Rafts, chaff mortars and gear along the house.
  both((s) => { y.fit('srboc', -8.9, s * 1.05, 4.65, s * Math.PI / 2); g.box(-5.4, s * 3, 2.7, 1.9, 0.28, 1.7, shade(S, 0.55), S, K.GRATE); y.g.tube([-3.2, s * 3.25, 2.95], [-1.9, s * 3.25, 2.95], 0.32, 0.32, WHITE, 10); g.box(-1.2, s * 2.98, 2.5, 0.8, 0.1, 1.6, shade(S, 0.75)); g.box(8.2, s * 1.5, y.z(8), 0.6, 1.1, 0.6, S, lite); g.box(14.2, s * 1.4, y.z(14), 0.7, 0.6, 0.35, S, lite); g.tube([-10.6, s * 4.3, 1.4], [-13.4, s * 4.3, 1.1], 0.16, 0.16, lite, 7); });
  // Foils lowered: one steerable strut forward, a broad portal aft joined by the main foil.
  g.prism([[13.2, 0], [14, 0.22], [15.4, 0.1], [15.4, -0.1], [14, -0.22]], -5.2, 2, S, p.roof, K.STEEL, [[13.8, 0], [14.6, 0.24], [15.8, 0.1], [15.8, -0.1], [14.6, -0.24]]); g.prism([[15.6, 0], [15, 4.2], [14, 4.2], [13.4, 0], [14, -4.2], [15, -4.2]], -5.45, -5.2, low, low); g.tube([11.8, 0, -5.3], [15.9, 0, -5.3], 0.34, 0.26, low, 10);
  both((s) => { const Y = s * 4.35; g.prism([[-10.7, Y], [-11.6, Y + 0.24], [-13.9, Y + 0.12], [-13.9, Y - 0.12], [-11.6, Y - 0.24]], -5.3, 0.2, S, p.roof); g.prism([[-12, Y], [-12.6, Y + 0.24], [-14.1, Y + 0.12], [-14.1, Y - 0.12], [-12.6, Y - 0.24]], 0.2, 2.2, S, p.roof); g.tube([-15, Y, -5.4], [-10.1, Y, -5.4], 0.42, 0.34, low, 10); }); g.prism([[-11.7, 7.4], [-13.9, 7.4], [-13.9, -7.4], [-11.7, -7.4]], -5.6, -5.32, low, low);
  sideNo(y, '1', 14.6, 1.7, 1.1); y.flag('USA', -4.3, 11, 1); return y;
}

/** A flat eight-sided radar face lying on the sloping wall between two bottom corners and two top corners. */
function arrayFace(g: Yard['g'], a: V3, b: V3, ta: V3, tb: V3, v: number, r: number, col: V3) {
  const at = (u: number, w: number): V3 => [0, 1, 2].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - w) + (ta[i] * (1 - u) + tb[i] * u) * w) as V3, L = Math.hypot(b[0] - a[0], b[1] - a[1]), H = ta[2] - a[2], m = at(0.5, v), nx = b[1] - a[1], ny = a[0] - b[0], k = Math.sign(nx * (m[0] - 21.7) + ny * m[1]) || 1;
  const ring = (R: number, o: number) => Array.from({ length: 8 }, (_, i): V3 => { const t = i * 0.7854 + 0.3927, q = at(0.5 + (Math.cos(t) * R) / L, v + (Math.sin(t) * R) / H); return [q[0] + (k * nx * o) / L, q[1] + (k * ny * o) / L, q[2]]; });
  for (const [R, o, c] of [[r * 1.1, 0.06, shade(col, 1.5)], [r, 0.12, col]] as const) { const q = ring(R, o); for (let i = 1; i < 7; i++) { g.tri(q[0], q[i], q[i + 1], c, K.CANVAS); g.tri(q[0], q[i + 1], q[i], c, K.CANVAS); } }
}
/** Gas-turbine uptakes: a sloped casing with louvres and a cluster of dark pipes. */
function uptake(y: Yard, x: number, yy: number, z0: number, z1: number, l: number, w: number, n: number) {
  const g = y.g, S = y.p.steel, q = (a: number, b: number): P2[] => [[x - a, yy - b], [x + a, yy - b], [x + a, yy + b], [x - a, yy + b]], blk = hex(0x1b1d1f); g.prism(q(l, w), z0, z1, S, shade(y.p.roof, 0.6), K.STEEL, q(l * 0.9, w * 0.84)); g.prism(q(l * 0.93, w * 0.87), z1 - 0.5, z1 + 0.05, blk, blk, K.DARK);
  for (let i = 0; i < n; i++) for (const s of [1, -1]) g.cyl(x + (i - (n - 1) / 2) * ((l * 1.6) / n), yy + s * w * 0.4, z1, z1 + 0.8, Math.min(0.75, w * 0.34), Math.min(0.75, w * 0.34), blk, hex(0x0a0a0b), K.DARK, 1, 14); both((s) => { for (const d of [-0.45, 0.45]) g.box(x + d * l, yy + s * w * 0.95, z0 + (z1 - z0) * 0.32, l * 0.72, w * 0.12, (z1 - z0) * 0.34, shade(S, 0.5), S, K.SLAT); });
}
export const HULLS_BIG: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  pegasus: { f: pegasus, paint: 'usn80', funnels: [[-11.8, 0, 5.4]] }, kirov: { f: kirov, paint: 'ussr', funnels: [[-23, 0, 40]] }, daring: { f: daring, paint: 'rn80', funnels: [[-2, 0, 20], [-35, 0, 19]] },
};
