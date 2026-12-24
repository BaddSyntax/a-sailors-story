import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { circle, crt, dish, heliDeck, line, pit, whip } from './hulls_mod.ts';
import { GLASS, around, house, ladder, mesh, openRail, pipe, platform, sym } from './fittings.ts';
import { ball, bulwark, cans, doorsAft, glaze, nets, rect, sideNo, slab, tower4 } from './hulls_escort.ts';
import { DK, WHITE, finish, lay, two } from './kit.ts';
import { plane } from './planes.ts';
import { Yard, mountsBase } from './yard.ts';

/* Soviet Cold War ships, each laid out from its own side elevation. */
const SIDE = hex(0x8697a0), DECK = hex(0x74483c), GOLD = hex(0xc9b34a), INK = hex(0xe2e4e0), ROOF = hex(0x6b483d);

/* ---- Shared Soviet equipment ---- */
/** Plated tower tapering between two rectangles [after x, forward x, half-width], with louvres and access doors. */
export function taper(y: Yard, a: [number, number, number], z0: number, b: [number, number, number], z1: number) {
  const { g, p } = y, S = p.steel; g.prism(rect(a[0], a[1], -a[2], a[2]), z0, z1, S, p.roof, K.STEEL, rect(b[0], b[1], -b[2], b[2])); const n = Math.floor((z1 - z0) / 3.4);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, z = z0 + (z1 - z0) * t, m = (k: number) => a[k] + (b[k] - a[k]) * t, c = (m(0) + m(1)) / 2, l = m(1) - m(0); two((s) => { g.box(c + l * 0.22, s * (m(2) + 0.02), z - 0.5, 0.8, 0.12, 1.5, shade(S, 0.75)); if (l > 5) g.box(c - l * 0.22, s * (m(2) + 0.02), z, 1.2, 0.1, 0.6, shade(S, 0.5), S, K.SLAT); }); }
}
/** Round jammer cover standing out from a tower side. */
const globe = (y: Yard, x: number, yy: number, z: number, r: number) => two((s) => { const g = y.g, c = shade(y.p.steel, 0.66); g.tube([x, s * (yy - 0.4), z], [x, s * (yy + 0.35), z], r, r, c, 16, K.CANVAS); g.tube([x, s * (yy + 0.35), z], [x, s * (yy + 0.75), z], r, r * 0.62, c, 16, K.CANVAS); g.tube([x, s * (yy + 0.75), z], [x, s * (yy + 0.86), z], r * 0.62, 0.05, c, 16, K.CANVAS); });
/** Top Pair: huge leaning lattice reflector with the smaller long-wave aerial behind it. */
const topPair = (y: Yard, x: number, z: number, k = 1) => { const S = y.p.steel; y.g.cyl(x, 0, z - 0.6, z + 1.2 * k, 0.8 * k, 0.6 * k, S, S); mesh(y, x, 0, z - 1.4 * k, 8.4 * k, 8.8 * k, { bow: 1.2 * k, tilt: 0.42, cut: 0.12, back: 1.6 * k, col: shade(S, 0.55) }); mesh(y, x, 0, z - 0.4 * k, 7.4 * k, 3.8 * k, { rot: Math.PI, bow: 0.9 * k, tilt: 0.3, cut: 0.35, back: 1.6 * k, col: shade(S, 0.7) }); };
/** Top Steer: flat planar face one way, curved reflector the other. */
const topSteer = (y: Yard, x: number, z: number, k = 1) => { const S = y.p.steel; y.g.cyl(x, 0, z - 0.5, z + 0.8, 0.55, 0.45, S, S); mesh(y, x, 0, z - 0.6, 5.6 * k, 5 * k, { bow: 0.3, tilt: 0.42, back: 1.1 * k, horn: false, col: shade(S, 0.55) }); mesh(y, x, 0, z, 6 * k, 2.4 * k, { rot: Math.PI, bow: 0.9 * k, tilt: 0.2, cut: 0.3, back: 1 * k, col: shade(S, 0.7) }); };
/** Head Net C: two elliptical reflectors back to back. */
const headNet = (y: Yard, x: number, z: number, k = 1) => { y.g.cyl(x, 0, z - 0.4, z + 1, 0.5 * k, 0.4 * k, y.p.steel, y.p.steel); for (const r of [0, Math.PI]) mesh(y, x, 0, z - 0.2, 5.6 * k, 2.3 * k, { rot: r, bow: 0.9 * k, tilt: 0.35, cut: 0.45, back: 0.9 * k }); };
/** Head Lights: the four-dish director of the Shtorm missile. */
const headLights = (y: Yard, x: number, z: number, rot: number) => { const S = y.p.steel, d = Math.cos(rot); platform(y, x, 0, z, 4.6, 4.8); y.turn('track', x, 0, z + 0.2, 3, () => { const q = y.g, bowl = (yy: number, zz: number, r: number) => { q.tube([x + d * 0.8, yy, zz], [x + d * (0.8 + r * 0.55), yy, zz], r * 0.3, r, shade(S, 0.68), 16, K.GRATE); q.tube([x + d * (0.8 + r * 0.5), yy, zz], [x + d * (0.8 + r * 1.2), yy, zz], 0.08, 0.05, S, 5); }; q.cyl(x, 0, z + 0.2, z + 1.8, 0.8, 0.7, S, S); q.box(x, 0, z + 1.8, 1.9, 2.8, 3, S, shade(S, 1.1)); two((s) => { bowl(s * 1.95, z + 3.1, 1.85); bowl(s * 0.75, z + 5.4, 0.85); }); q.box(x - d * 1.6, 0, z + 2.3, 1.5, 2, 1.8, S, shade(S, 1.1)); q.tube([x - d * 0.6, 0, z + 5.4], [x + d * 0.8, 0, z + 5.4], 0.35, 0.35, S, 8); }, rot); };
/** Peel Group: the stacked dishes that guide the Volna missile. */
const peel = (y: Yard, x: number, z: number, rot: number) => { const S = y.p.steel, d = Math.cos(rot); platform(y, x, 0, z, 4.4, 4.4); y.turn('track', x, 0, z + 0.2, 2.6, () => { const q = y.g, bowl = (dx: number, yy: number, zz: number, r: number, e: number) => { q.tube([x + d * dx, yy, zz], [x + d * (dx + r * 0.5), yy, zz], r * 0.3, r, shade(S, 0.68), 14, K.GRATE, false); q.tube([x + d * (dx + r * 0.4), yy, zz], [x + d * (dx + r * 1.2), yy, zz], 0.07 * e, 0.05, S, 5); }; q.cyl(x, 0, z + 0.2, z + 1.4, 0.7, 0.6, S, S); q.box(x, 0, z + 1.4, 1.6, 2.4, 2.4, S, shade(S, 1.1)); two((s) => bowl(0.7, s * 1.5, z + 2.4, 1.3, 1)); bowl(0.7, 0, z + 4.6, 1.2, 1); bowl(0.9, 0, z + 1.9, 0.6, 1); q.box(x - d * 1.5, 0, z + 2.2, 1.2, 1.5, 2.6, S, shade(S, 1.1)); }, rot); };
/** Pop Group: box with a drum dish and a flat search aerial, for the Osa missile. */
const popGroup = (y: Yard, x: number, yy: number, z: number, rot: number) => { const S = y.p.steel, d = Math.cos(rot); y.g.cyl(x, yy, z, z + 1, 1, 0.8, S, y.p.roof); y.turn('track', x, yy, z + 1, 1.5, () => { const q = y.g; q.box(x, yy, z + 1, 1.7, 2, 1.4, S, shade(S, 1.1)); q.tube([x + d * 0.8, yy, z + 1.8], [x + d * 1.7, yy, z + 1.9], 0.4, 1, WHITE, 16); q.box(x - d * 0.3, yy, z + 2.6, 0.25, 2.2, 0.8, shade(S, 0.6), S, K.GRATE); }, rot); };
/** Bass Tilt: small drum gun director. */
const bassTilt = (y: Yard, x: number, yy: number, z: number, rot: number) => { const S = y.p.steel, C = Math.cos(rot), D = Math.sin(rot); y.g.cyl(x, yy, z, z + 0.9, 0.7, 0.6, S, y.p.roof); y.turn('track', x, yy, z + 0.9, 1, () => { const q = y.g; q.box(x, yy, z + 0.9, 1, 1.2, 1.1, S, shade(S, 1.1), K.STEEL, rot); q.tube([x + C * 0.4, yy + D * 0.4, z + 1.5], [x + C * 0.85, yy + D * 0.85, z + 1.6], 0.62, 0.62, shade(S, 0.7), 14); }, rot); };
/** Top Dome: the big radome of the Fort missile on its trained mount. */
export const topDome = (y: Yard, x: number, z: number, rot: number) => { const S = y.p.steel, lite = shade(S, 1.1); platform(y, x, 0, z, 6, 6); y.g.cyl(x, 0, z, z + 0.9, 2, 1.8, S, S); y.turn('track', x, 0, z + 0.9, 3, () => { const q = y.g, d = Math.cos(rot), W = shade(WHITE, 1.02), c = z + 4.2; q.box(x - d * 0.8, 0, z + 0.9, 3.2, 4.2, 1.7, S, lite); q.tube([x - d * 2.6, 0, c - 1], [x - d * 0.2, 0, c], 1.5, 2.1, S, 22); q.tube([x - d * 0.2, 0, c], [x + d * 0.6, 0, c + 0.3], 2.1, 2.2, W, 22, K.CANVAS); for (let i = 0; i < 6; i++) { const f = (k: number): [V3, number] => { const a = (k / 6) * 1.5; return [[x + d * (0.6 + Math.sin(a) * 2.1), 0, c + 0.3 + Math.sin(a) * 0.75], Math.max(0.1, Math.cos(a) * 2.2)]; }, A = f(i), B = f(i + 1); q.tube(A[0], B[0], A[1], B[1], W, 22, K.CANVAS); } for (const v of [-1.3, 0, 1.3]) q.tube([x + d * 0.6, v, z + 1.7], [x + d * 1.9, v, z + 1.7], 0.5, 0.42, W, 12); }, rot); };
/** Yard with its small aerials. */
const arm = (y: Yard, x: number, z: number, w: number) => { const g = y.g, c = shade(y.p.steel, 0.95); g.tube([x, -w, z], [x, w, z], 0.12, 0.12, c, 6); two((s) => { g.cyl(x, s * w, z, z + 1.2, 0.14, 0.12, WHITE); g.cyl(x, s * w * 0.6, z - 0.9, z, 0.2, 0.2, c); pipe(g, [x, s * w * 0.8, z], [x, 0, z + 1.4], 0.05, c, 4); }); };
/** Gas-turbine funnel block with a black top and its row of exhaust mouths. */
const stack = (y: Yard, a: [number, number, number], z0: number, b: [number, number, number], z1: number, n = 3, yy = 0) => { const { g, p } = y, sh = (q: P2[]): P2[] => q.map(([u, v]): P2 => [u, v + yy]); g.prism(sh(slab(a[0], a[1], a[2], a[2], 0.6)), z0, z1, p.steel, p.roof, K.STEEL, sh(slab(b[0], b[1], b[2], b[2], 0.6))); g.prism(sh(slab(b[0] - 0.1, b[1] + 0.1, b[2] + 0.1, b[2] + 0.1, 0.6)), z1 - 0.1, z1 + 0.7, DK, hex(0x08080a), K.DARK); const l = (b[1] - b[0]) / n; for (let i = 0; i < n; i++) pit(y, b[0] + l * (i + 0.5), yy, z1 + 0.62, Math.min(l * 0.42, b[2] * 0.75)); two((s) => { for (let i = 0; i < 3; i++) g.box(a[0] + ((a[1] - a[0]) * (i + 0.7)) / 3.4, yy + s * (a[2] - (a[2] - b[2]) * 0.25), z0 + (z1 - z0) * 0.22, 1.1, 0.24, (z1 - z0) * 0.2, shade(p.steel, 0.5), p.steel, K.SLAT); }); };
const pad = (y: Yard, x0: number, x1: number, w: number, z: number, r: number) => { const g = y.g; g.prism(slab(x0, x1, w, w, 1.2), y.z((x0 + x1) / 2) - 0.2, z, y.p.steel, hex(0x4f5c52), K.DECK); heliDeck(y, (x0 + x1) / 2, z + 0.05, r, GOLD); nets(y, x0 + 1, x1 - 2, z); };

/** Kirov: launchers along the long forecastle, then the huge slab tower with the uptakes in its back, laid out from side and plan views. */
export function kirov(c: ShipClass) {
  const p = { ...PAINT.ussr, roof: hex(0x5f4238) }, y = new Yard(c, p, DECK, K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.1), green = hex(0x4d5a50), side = (x0: number, x1: number, a: number, b: number) => rect(x0, x1, a, b);
  y.hull(SIDE, hex(0x1b1d1f), hex(0x6a3029), 0.4, 15, 4, 1.3); y.rails(-124, 122, 2.6); mountsBase(y, (w) => (w === 'ru100_59' ? -1.2 : w === 'ak630' ? -1.2 : w === 'san4' ? -1.4 : w === 'rbu6000' || w === 'rbu1000' ? -1.3 : 0));
  // Main deckhouse with boats and torpedo tubes along the sides; its after end carries the second gun.
  house(y, sym([[25.6, 3.8], [23.8, 6.6], [21.8, 7.8], [20.4, 12.6], [6.6, 13.2], [5, 9.2], [-26.4, 9.2], [-28, 9.8], [-56.6, 9], [-65, 5.4], [-73, 4.6]]), 9.5, 12.6, { lean: 0.25, roof: ROOF });
  house(y, sym([[25, 3.4], [23, 5.8], [16, 7.2], [-27, 7.8], [-57, 6.6], [-65, 3.4]]), 12.6, 16.2, { lean: 0.3 });
  // Low house before the bridge, its tall middle part carrying the forward gun directors.
  house(y, slab(15.4, 24.6, 4.8, 4), 16.2, 19.4, { lean: 0.2, roof: ROOF }); house(y, slab(18.8, 24, 2.6, 2.4), 19.4, 21.7, { lean: 0.2 }); g.tube([20, 0, 21.7], [20, 0, 26], 0.2, 0.1, S, 6); dish(y, 22.2, 0, 21.7, 0.7, 0, 0.6);
  // Forward block: two rows of windows, open bridge wings out to the ship's side, step up at the back.
  const b1 = sym([[15.4, 3], [14, 5.4], [11, 7.2], [-9.5, 7.4]]), b2 = sym([[13.8, 2.6], [12.4, 5], [9.6, 6.6], [-9.5, 6.8]]); house(y, b1, 16.2, 20.6, { roof: ROOF, rail: 'none' }); house(y, b2, 20.6, 26, { lean: 0.15, ports: false }); glaze(y, b2, 21.7, 3, 0.9, 1.15); glaze(y, b2, 24.5, 1, 1, 1.15); house(y, slab(-9.5, -2, 5.2, 5.2), 26, 28.3, { lean: 0.2 });
  house(y, sym([[9.6, 5], [9, 10.4], [4.4, 10.4], [3, 5]]), 20.6, 20.95, { rail: 'solid', bare: true }); house(y, sym([[7.4, 5], [7, 8.4], [3.6, 8.4], [3, 5]]), 23.3, 23.6, { rail: 'solid', bare: true }); two((s) => { pipe(g, [6.6, s * 9.8, 20.6], [6.6, s * 7.3, 17.4], 0.2, S); y.light(6.6, s * 9.4, 20.95); ladder(y, -4, s * 7.6, 12.6, 16.2); ladder(y, 0, s * 7.3, 16.2, 20.6); });
  topDome(y, 2, 26, 0);
  // The great tower.
  taper(y, [-24.4, -9.4, 5.6], 16.2, [-21.6, -11.2, 3.8], 35.2); g.prism(side(-21.2, -11, -3.5, 3.5), 35.2, 41.2, S, p.roof, K.STEEL, side(-20.8, -11.4, -3.2, 3.2));
  // Swell at the back of the tower holding the boiler uptakes, black on its sloping after face.
  { const W = 2.6, q: [number, number][] = [[-21.6, 32], [-24.2, 35.4], [-22.2, 40.4], [-20.6, 41.2]], P = (i: number, s: number): V3 => [q[i][0], s * W, q[i][1]]; for (let i = 0; i < 3; i++) g.quad(P(i, 1), P(i, -1), P(i + 1, -1), P(i + 1, 1), i === 1 ? DK : S, i === 1 ? K.DARK : K.STEEL); g.tri(P(0, 1), P(1, 1), P(2, 1), S, K.STEEL); g.tri(P(0, 1), P(2, 1), P(3, 1), S, K.STEEL); g.tri(P(0, -1), P(2, -1), P(1, -1), S, K.STEEL); g.tri(P(0, -1), P(3, -1), P(2, -1), S, K.STEEL); for (const v of [-1.3, 1.3]) g.box(-23.1, v, 37, 0.5, 1.9, 2.2, hex(0x08080a), DK, K.DARK); }
  platform(y, -18, 0, 19.7, 8.4, 12.4); platform(y, -15, 0, 27.3, 8.4, 11); platform(y, -16.2, 0, 35.2, 12.8, 10.4); platform(y, -14.8, 0, 41.2, 14.6, 7.4); for (const v of [-2.4, 2.4]) pipe(g, [-7.8, v, 41.2], [-11.4, v, 38], 0.18, S);
  globe(y, -15.5, 4.05, 31.7, 1.05); globe(y, -15.5, 4.35, 29, 1.05); globe(y, -17, 4.65, 24.9, 1.05); globe(y, -17, 4.9, 22.4, 1.05);
  two((s) => { for (const [x, yy, z] of [[-20, 4.2, 35.4], [-14, 4.4, 35.4], [-12.4, 4.6, 27.5], [-17.6, 4.8, 27.5], [-13, 5.6, 19.9]]) { g.cyl(x, s * yy, z, z + 0.6, 0.6, 0.7, S); dome(g, x, s * yy, z + 0.6, 0.85, 1.3, WHITE); } g.cyl(-20, s * 2.2, 41.4, 42.6, 0.9, 0.9, shade(S, 0.6), S, K.CANVAS, 1, 14); g.cyl(-8.6, s * 2, 41.4, 42.4, 0.9, 0.9, shade(S, 0.6), S, K.CANVAS, 1, 14); g.box(-11.2, s * 3.6, 32.4, 1.6, 1.4, 2.8, lite, S); pipe(g, [-15, s * 5, 27.3], [-15, s * 4.2, 25], 0.18, S); });
  // Lattice bracket forward with the landing-approach dish.
  for (const v of [-1, 1]) { pipe(g, [-11.4, v, 33.8], [-7.2, v * 0.6, 34.6], 0.12, S); pipe(g, [-11.2, v, 32], [-7.2, v * 0.6, 34.6], 0.12, S); } pipe(g, [-7.2, 0, 34.6], [-7.2, 0, 36.8], 0.2, S); dish(y, -6.8, 0, 36.4, 0.9, 0, 0.4);
  taper(y, [-16.4, -13.2, 1.6], 41.3, [-15.8, -13.8, 1], 48.6); platform(y, -14.8, 0, 46.6, 3.6, 3.6); two((s) => { g.tube([-14.8, s * 1, 45.6], [-14.8, s * 6.4, 46.2], 0.14, 0.1, S, 5); g.cyl(-14.8, s * 6.2, 46, 47.6, 0.2, 0.16, lite); g.cyl(-14.8, s * 4, 46, 47.2, 0.28, 0.28, lite); }); topPair(y, -14.8, 49.2, 1.06);
  // After superstructure: gun director at its end, second Top Dome, pyramid mast with Top Steer and a raked lattice beside it.
  house(y, slab(-59, -35, 5.8, 6), 16.2, 19, { lean: 0.2, roof: ROOF }); house(y, slab(-64.6, -59.4, 2.8, 3), 16.2, 20.4, { lean: 0.2 }); dish(y, -61.4, 0, 20.4, 1.45, Math.PI, 0.9); house(y, slab(-56.2, -49, 3.6, 3.6), 19, 22.5, { lean: 0.2, rail: 'none' }); topDome(y, -52.8, 22.5, Math.PI);
  taper(y, [-48, -38.8, 3.8], 19, [-44.6, -42.4, 1.1], 33.4); g.prism(side(-44.6, -42.4, -1.1, 1.1), 33.4, 35.8, S, p.roof, K.STEEL, side(-44, -43, -0.6, 0.6)); platform(y, -43.5, 0, 22.4, 8.6, 9); platform(y, -43.5, 0, 25.5, 7, 7.4); platform(y, -43.5, 0, 28.7, 5.4, 5.6); topSteer(y, -43.5, 36.2, 1.05); two((s) => { dome(g, -45.4, s * 3.6, 22.6, 0.8, 1.3, WHITE); dome(g, -41.6, s * 3.6, 22.6, 0.8, 1.3, WHITE); dome(g, -43.5, s * 3, 25.7, 0.7, 1.1, WHITE); });
  g.box(-43.2, 0, 31.9, 12, 1.4, 0.3, S, p.roof, K.GRATE); g.tube([-49, 0, 32], [-49, 0, 36.6], 0.12, 0.06, S, 5); tower4(y, [-40, -38, 1], 19, [-37.6, -36.4, 0.6], 34.6, 8, 0.16); tower4(y, [-37.6, -36.4, 0.6], 34.6, [-37.2, -36.8, 0.2], 39.6, 3, 0.1); g.box(-37, 0, 39.8, 6.2, 0.4, 0.35, S, S); arm(y, -37, 33.4, 3.6);
  // Eye Bowls for the Metel, Pop Groups for the Osa, Bass Tilts for the Gatlings.
  two((s) => { dish(y, 10.6, s * 3.6, 26, 0.95, s * 0.2, 1.1); g.cyl(12.6, s * 9.6, 12.6, 14.4, 1.5, 1.4, S, p.roof); popGroup(y, 12.6, s * 9.6, 14.4, 0); bassTilt(y, 17, s * 3.6, 19.4, 0); bassTilt(y, 17.6, s * 6.4, 16.2, s * 0.7); bassTilt(y, -57, s * 5, 16.2 + 2.8, Math.PI); bassTilt(y, -62, s * 4.6, 12.6 + 3.6, Math.PI - s * 0.6); });
  // Satellite domes, boats in their bays, cranes, decoy launchers, rafts, whips.
  two((s) => { g.cyl(-10.6, s * 11.6, 9.5, 12.8, 1.1, 1, S, p.roof); ball(y, -10.6, s * 11.6, 12.8, 1.45); g.box(-10.6, s * 10.4, 9.5, 5.4, 2.6, 3, S, p.roof); y.boat(-1, s * 11.9, 10.4, 9.6, 2.9, true); y.boat(-20, s * 11.9, 10.4, 10.6, 3, true); for (const [a, b] of [[-1, 9.6], [-20, 10.6]]) for (const d of [-0.34, 0.34]) { pipe(g, [a + b * d, s * 9.4, 9.6], [a + b * d, s * 9.8, 13.6], 0.16, S); pipe(g, [a + b * d, s * 9.8, 13.6], [a + b * d, s * 12, 13.9], 0.13, S); }
    y.crane(-30, s * 8.4, 12.6, 4.4, -41, s * 8.6, 16.8); crt(y, 17.2, s * 9.8, 12.6); for (const x of [-31, -34]) crt(y, x, s * 6.4, 16.2); cans(y, 7.2, s * 13.2, 9.5, 5); cans(y, -56, s * 8.2, 12.6, 4); whip(y, 12, s * 6.2, 20.6, 13, s * 2.5); whip(y, -29, s * 6.6, 16.2, 13, s * 3); whip(y, -34, s * 6.6, 16.2, 13, s * 3);
    g.box(-40, s * 13.62, 5.2, 12, 1.5, 3, DK, DK, K.DARK); for (const x of [-46.4, -33.6]) g.box(x, s * 14, 4.9, 0.4, 0.5, 3.5, lite);
    house(y, s > 0 ? side(30.8, 44, 9.4, 13.2) : side(30.8, 44, -13.2, -9.4), 9.5, 11.3, { roof: ROOF, ports: false, rail: 'none' }); house(y, s > 0 ? side(-101.4, -88.6, 7.4, 11.2) : side(-101.4, -88.6, -11.2, -7.4), 7.1, 9.3, { roof: ROOF, ports: false, rail: 'none' }); });
  // Missile deck.
  house(y, sym([[90.4, 3], [88.6, 5.6], [79.6, 5.6]]), y.z(80) - 0.4, y.z(88) + 1.7, { roof: ROOF, ports: false, rail: 'none' }); two((s) => { line(g, [66, s * 9.2], [46, s * 9], 9.62, 0.24, shade(S, 0.55)); line(g, [-66, s * 11.2], [-86, s * 10.6], 9.56, 0.24, shade(S, 0.55)); }); two((s) => { g.box(84, s * 5.62, y.z(84) + 0.2, 6, 0.1, 1.3, shade(S, 0.75), S, K.GRATE); });
  // Quarterdeck: helicopter spot, lift to the hangar below, towed-sonar door in the stern.
  g.cyl(-111.5, 0, 7.1, 7.16, 6.6, 6.6, green, hex(0x5a3a33), K.DECK, 1, 8); heliDeck(y, -111.5, 7.2, 6, hex(0xd8d6cc)); circle(g, -111.5, 0, 7.2, 1.6, 0.2, hex(0xd8d6cc)); g.box(-94, 0, 7.12, 12.4, 6.2, 0.05, DK, shade(ROOF, 0.85)); g.box(-123, 0, 7, 5.4, 11.6, 1.3, S, ROOF); g.box(-125.9, 0, 3.2, 0.5, 6, 3.4, shade(S, 0.8), S); openRail(y, side(-88.2, -87.8, -12, 12), 9.5);
  sideNo(y, '181', 60, 5.6, 3.6, INK); y.anchors(106, 118, 1.7, 2.2, 0.9); y.breakwater(69.4, 8, 1.3); y.clutter(-122, 118, 90, [[39, 0, 14], [59.5, 0, 12], [78, 0, 8], [89, 0, 7], [101, 0, 4], [-20, 0, 54], [-78, 0, 9], [-111, 0, 12], [-94, 0, 9], [-122, 0, 7]]); y.flag('USSR', -39.4, 40, 3); return y;
}

/** Krivak: "hot dog pack, smokestack, guns in back" — missile box on the bow, low flat outline, single squat funnel well aft. */

/** Muff Cob: pair of small gun dishes on a post. */
const popGroupLike = (y: Yard, x: number, yy: number, z: number) => dish(y, x, yy, z, 0.7, 0, 0.8);

/** Cross Sword: director of the Kinzhal missile, two flat search dishes over one tracking face. */
function cross(y: Yard, x: number, z: number, rot: number) { const S = y.p.steel, d = Math.cos(rot); y.g.cyl(x, 0, z, z + 0.7, 1.5, 1.3, S, S); y.turn('track', x, 0, z + 0.7, 2, () => { const q = y.g; q.prism(rect(x - 1.5, x + 1.5, -1.6, 1.6), z + 0.7, z + 3, S, shade(S, 1.1), K.STEEL, rect(x - 0.7, x + 0.7, -1, 1)); q.tube([x + d * 1, 0, z + 1.8], [x + d * 1.7, 0, z + 1.9], 0.9, 1.15, WHITE, 16); two((s) => q.tube([x - d * 0.2, s * 1, z + 3.6], [x + d * 0.5, s * 1.15, z + 3.8], 0.25, 0.8, shade(S, 0.7), 14, K.GRATE)); q.cyl(x, 0, z + 3, z + 3.6, 0.35, 0.3, S, S); }, rot); }
