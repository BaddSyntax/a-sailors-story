import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { crt, digits, dish, fin, hatchRing, heliDeck, lattice, masts, panel, pit, subBody, tower, whip, windows } from './hulls_mod.ts';
import { DK, WHITE, finish, lay, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { Yard } from './yard.ts';

const USN = hex(0x808a8f), USD = hex(0x535b60), RN = hex(0x7d878c), RND = hex(0x4d5a52), BUND = hex(0x7e888b), SOV = hex(0x8697a0), SOVD = hex(0x74483c), GOLD = hex(0xc9b34a);
export const canisters = (y: Yard, xs: number[], yy: number, z: number) => { for (const x of xs) two((s) => y.g.tube([x, s * yy, z + 0.4], [x + 1.15, s * yy, z + 0.4], 0.36, 0.36, WHITE, 10)); };
/** Hangar with roll-up doors facing aft. */
export function hangar(y: Yard, x0: number, x1: number, w: number, z: number, h: number, doors = 2) { const g = y.g, p = y.p; y.tier(x0, x1, w, w, z, z + h, { ch: 0.6 }); for (let k = 0; k < doors; k++) { const yy = doors === 1 ? 0 : (k ? -1 : 1) * w * 0.48, dw = doors === 1 ? w * 1.3 : w * 0.84; g.box(x0 - 0.04, yy, z + 0.2, 0.08, dw, h - 0.9, shade(p.steel, 0.72), p.roof); for (let i = 0; i < 6; i++) g.box(x0 - 0.09, yy, z + 0.5 + (i * (h - 1.2)) / 6, 0.06, dw, 0.07, DK, DK); } }
export const stackGT = (y: Yard, x: number, yy: number, z0: number, z1: number, l: number, w: number, n = 3) => { const g = y.g, p = y.p; g.prism(quad(x, yy, l, w), z0, z1, p.steel, shade(p.roof, 0.6), K.STEEL, quad(x, yy, l * 0.88, w * 0.84)); for (let i = 0; i < n; i++) pit(y, x + (i - (n - 1) / 2) * ((l * 1.6) / n), yy, z1 - 0.1, Math.min(0.8, w * 0.42)); };
export const net = (y: Yard, x0: number, x1: number, z: number) => two((s) => { for (let x = x0; x < x1; x += 4.2) y.g.box(x, s * (y.hb(x) + 0.5), z - 0.1, 4, 0.95, 0.06, y.p.steel, shade(y.p.roof, 0.9), K.GRATE); });

function bunkerhill(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [7, 0.8] }), z = d(0);
  // Forward block carrying two radar faces, set between broad flat walls.
  y.tier(12, 38, 7.4, 6.4, z, z + 5.4, { ch: 1.4 }); y.tier(13, 36.6, 7.2, 6.2, z + 5.4, z + 9.6, { ch: 1.6 }); y.tier(14, 34, 5.6, 4.8, z + 9.6, z + 12.2, { ch: 1 }); windows(y, 25, 34, 4.8, z + 10.6); const face = (x: number, yy: number, zz: number, rot: number) => { const q: V3[] = []; for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.393; q.push([x + Math.cos(rot + Math.PI / 2) * Math.cos(a) * 1.95, yy + Math.sin(rot + Math.PI / 2) * Math.cos(a) * 1.95, zz + Math.sin(a) * 1.95]); } for (let i = 1; i < 7; i++) g.tri(q[0], q[i], q[i + 1], hex(0x6e777b), K.CANVAS); };
  face(36.75, 0, z + 7.3, 0); face(24, -6.98, z + 7.3, -Math.PI / 2); dish(y, 30, 0, z + 12.2, 1.2, 0, 1.2); dish(y, 26.4, 0, z + 12.2, 1.2, 0, 2.4); dish(y, 27, -3.6, z + 12.2, 1, 0, 1);
  stackGT(y, 9.6, 2, z, z + 12.6, 4.8, 2.8); stackGT(y, -17.6, -2, z, z + 12.6, 4.8, 2.8); lattice(y, 19, 0, z + 12, z + 25, 2.2, 1.1, 4); y.mast(18.2, z + 23, z + 38, [[z + 30, 4.4], [z + 26, 5.2]], 0); dome(g, 20, 0, z + 25, 1.2, 2, WHITE); lattice(y, -4.4, 0, z + 5, z + 24, 2.4, 1.2, 5); panel(y, -3, 0, z + 25, 6.2, 3.2, 0.2, 0.4); y.mast(-6.4, z + 22, z + 35, [[z + 28, 3.8]], 0);
  y.tier(-13, 13, 5.6, 6, z, z + 5.4, { ch: 0.8 }); y.tier(-33, -10, 7, 7, z, z + 5.4, { ch: 1 }); y.tier(-31, -12, 6.6, 6.6, z + 5.4, z + 9.2, { ch: 1 }); face(-20, 6.65, z + 7.2, Math.PI / 2); face(-31.05, 0, z + 7.2, Math.PI); hangar(y, -34, -24, 6.4, z, 5.2, 1); dish(y, -27, 0, z + 9.2, 1.2, Math.PI, 1.2); dish(y, -23, 0, z + 9.2, 1.2, Math.PI, 2.4);
  heliDeck(y, -42.5, z + 0.05, 5.6); net(y, -49, -35, z); two((s) => { crt(y, 14, s * 5.6, z + 9.6); crt(y, -9, s * 4.4, z + 5.4); whip(y, 11, s * 5.6, z + 5.4, 10); whip(y, -31, s * 5.6, z + 9.2, 9); y.boat(3, s * 7.1, z + 0.4, 7.4, 2.2); }); canisters(y, [-26, -24.4, -22.8, 32, 33.6], 7.7, z); digits(g, '52', 72, 0, d(72) + 0.12, 2.8, WHITE); void p;
  return finish(y, [-6.6, z + 27, 2.4], { water: 68, keep: [[-42, 0, 9]] });
}
function arleighburke(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [8, 1] }), z = d(0), sl = (x0: number, x1: number, w0: number, w1: number, z0: number, z1: number, k = 0.86, ch = 3): void => { const o: P2[] = [[x0, -w0], [x1 - ch, -w1], [x1, -w1 + ch], [x1, w1 - ch], [x1 - ch, w1], [x0, w0]], cx = (x0 + x1) / 2; g.prism(o, z0, z1, p.steel, p.roof, K.STEEL, o.map(([a, b]): P2 => [cx + (a - cx) * (1 - (1 - k) * 0.5), b * k])); };
  sl(8, 34.5, 9, 8.2, z, z + 5.4, 0.92, 4.4); sl(12, 31.5, 8.2, 7.4, z + 5.4, z + 11.4, 0.8, 4.2); g.box(24, 0, z + 11.4, 8, 9, 0.9, p.steel, p.roof); windows(y, 18, 29.6, 5.6, z + 10);
  // Four fixed radar faces on the corners of the bridge block.
  two((s) => { for (const [x, yy, rot] of [[28.6, 5.4, 0.785], [13.4, 6.9, 2.3]] as const) { const n = 8, R = 1.95, C = Math.cos(rot * s + Math.PI / 2), S = Math.sin(rot * s + Math.PI / 2), q: V3[] = Array.from({ length: n }, (_, i) => { const a = i * 0.785 + 0.393; return [x + C * Math.cos(a) * R + Math.cos(rot) * 0.35, s * yy + S * Math.cos(a) * R + s * Math.sin(rot) * 0.35, z + 8.2 + Math.sin(a) * R]; }); for (let i = 1; i < n - 1; i++) g.tri(q[0], q[i], q[i + 1], hex(0x6e777b), K.CANVAS); } });
  g.tube([17, 0, z + 11], [11, 0, z + 30], 0.9, 0.35, p.steel, 10); two((s) => g.tube([11.4, s * 3, z + 11], [12.4, s * 0.3, z + 25], 0.4, 0.3, p.steel, 8)); for (const [zz, w] of [[z + 20, 5], [z + 24, 4], [z + 28, 2.4]]) g.tube([14 - (zz - z - 20) * 0.32, -w, zz], [14 - (zz - z - 20) * 0.32, w, zz], 0.14, 0.14, p.steel, 5); dish(y, 26, 0, z + 12.3, 1.2, 0, 1); dome(g, 20, 3.4, z + 12.2, 1, 1.5, WHITE); dome(g, 20, -3.4, z + 12.2, 1, 1.5, WHITE);
  stackGT(y, 3, 0, z, z + 12.6, 5.2, 4, 3); stackGT(y, -20, 0, z, z + 12, 5.2, 4, 3); y.tier(-15, -2, 7, 7, z, z + 3.2, { ch: 0.8 }); sl(-44, -14, 8.8, 8.8, z - 0.2, z + 3, 0.96, 0.6); y.tier(-31, -25.6, 4, 4, z + 3, z + 6.2, { ch: 0.8 }); dish(y, -25.4, 0, z + 11.8, 1.2, Math.PI, 0.6); dish(y, -30.4, 0, z + 3, 1.2, Math.PI, 0.6);
  heliDeck(y, -59, d(-59) + 0.05, 6.6); net(y, -70, -48, d(-59)); two((s) => { crt(y, -10, s * 5.6, z + 3.2); whip(y, -12, s * 5.4, z + 3.2, 9); y.boat(-7.6, s * 8.2, z + 3.4, 7, 2.2); }); canisters(y, [-28, -26.4, -24.8], 8.4, z + 3); digits(g, '51', 64, 0, d(64) + 0.1, 2.8, WHITE); return finish(y, [10.4, z + 27, 2.4], { water: 60, keep: [[-59, 0, 13]] });
}
function perry(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [6, 0.8] }), z = d(0);
  y.tier(-44, 33, 6.6, 5.4, z, z + 5.6, { ch: 1.4 }); y.tier(20, 31, 4.8, 4.2, z + 5.6, z + 8.4, { ch: 0.9 }); windows(y, 23, 31, 4.2, z + 6.6); dome(g, 24, 0, z + 8.4, 1.7, 3.2, WHITE); g.cyl(24, 0, z + 8.4, z + 9.6, 1.1, 1, p.steel, p.roof); lattice(y, 16.6, 0, z + 5.6, z + 14, 1.8, 1.2, 3); panel(y, 16.6, 0, z + 14.8, 6, 3, 0.2, 0.2); lattice(y, 4.6, 0, z + 5.6, z + 20, 2.4, 1, 5); y.mast(3.8, z + 19, z + 28, [[z + 22, 3.6], [z + 25, 2]], 0);
  dish(y, 9.6, 0, z + 5.6, 1.3, 0.4, 1.6); stackGT(y, -13.6, 0, z + 5.4, z + 8.8, 4, 2.8, 2); y.tier(-12, -0.6, 3.6, 3.6, z + 5.4, z + 5.7, { ch: 0.4, rail: false }); hangar(y, -45, -30, 6.4, z, 5.8); heliDeck(y, -53, d(-53) + 0.05, 5.6); net(y, -63, -46, d(-53)); two((s) => { crt(y, -22, s * 4.4, z + 5.6); whip(y, 13, s * 4.4, z + 5.6, 9); y.boat(11, s * 6.2, z + 1, 6.4, 2); }); canisters(y, [-28, -26.4, 22, 23.6], 6.3, z); digits(g, '58', 57, 0, d(57) + 0.1, 2.4, WHITE); return finish(y, [3, z + 20, 2.1], { water: 54, keep: [[-53, 0, 9]] });
}
function knox(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: USD, rake: [6.5, 1] }), z = d(0);
  g.cyl(35, 0, d(35) - 0.2, d(35) + 1, 2.4, 2.4, p.steel, p.roof); y.tier(-22, 28, 5.6, 5, z, z + 2.8, { ch: 1.2 }); y.tier(12, 27, 5.2, 4.4, z + 2.8, z + 7.6, { ch: 1 }); windows(y, 18, 27, 4.4, z + 5.8); y.director(21, 0, z + 7.6, z + 10.4, 1.4, 1.8); dish(y, 22.2, 0, z + 9.6, 0.9, 0, 0.6);
  // The "mack": mast and stack in one, with plated wings for the exhausts.
  g.cyl(-2, 0, z + 2.6, z + 13, 3.6, 3.2, p.steel, shade(p.roof, 0.7), K.STEEL, 0.86, 24); two((s) => g.tube([-3.4, s * 1.6, z + 12.6], [-5, s * 3, z + 14.6], 0.7, 0.6, DK, 10, K.DARK)); g.cyl(-2, 0, z + 13, z + 16, 1.5, 1.2, p.steel, p.roof); y.mast(-2, z + 15, z + 28, [[z + 22, 4], [z + 25, 2.4]], 0); panel(y, 0.8, 0, z + 16.4, 5.6, 2.6, 0.2, 0.3);
  hangar(y, -38, -22, 5, z, 5.4, 1); heliDeck(y, -46, d(-46) + 0.05, 5); net(y, -53, -39, d(-46)); two((s) => { crt(y, 8, s * 4, z + 2.8); whip(y, 10, s * 4.4, z + 2.8, 9); y.boat(-13, s * 5.4, z + 2.8, 7, 2.2); }); canisters(y, [-24, -26], 5.4, z); digits(g, '1052', 55, 0, d(55) + 0.1, 2, WHITE); return finish(y, [-3, z + 19, 2.1], { water: 52, keep: [[-46, 0, 8]] });
}
/** Big weather cover over a tracking radar. */
export const ball = (y: Yard, x: number, yy: number, z: number, r: number) => { y.g.cyl(x, yy, z, z + r * 0.9, r * 0.8, r * 0.95, y.p.steel, null); dome(y.g, x, yy, z + r * 0.85, r, r * 1.25, WHITE); };
function exeter(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'rn80', side: RN, deck: RND, rake: [6, 0.8] }), z = d(0);
  y.tier(2, 25, 6, 4.8, z, z + 2.8, { ch: 1.2 }); y.tier(6, 24, 5, 4.2, z + 2.8, z + 6.4, { ch: 1 }); windows(y, 14, 24, 4.2, z + 4.4); ball(y, 17.6, 0, z + 6.4, 1.9); panel(y, 11.6, 0, z + 9, 7, 2.6, 0.15, 0.3); g.cyl(11.6, 0, z + 6.4, z + 9, 0.7, 0.5, y.p.steel, y.p.roof); g.tube([6.6, 0, z + 6], [6.6, 0, z + 27], 1.3, 0.4, y.p.steel, 12); y.mast(6.6, z + 24, z + 32, [[z + 26, 3.6]], 0); g.box(7.6, 0, z + 18, 2.4, 3, 0.3, y.p.steel, y.p.roof, K.GRATE); panel(y, 8.2, 0, z + 18.4, 4, 1.4, 0.1, 0.6);
  y.tier(-18, 2, 4.8, 5.2, z, z + 2.8, { ch: 1 }); stackGT(y, -8, 0, z + 2.6, z + 12.6, 4, 2.4, 2); y.tier(-22, -14, 3.8, 3.8, z + 2.8, z + 5.4, { ch: 0.7 }); g.tube([-18, 0, z + 5], [-18, 0, z + 20], 0.8, 0.3, y.p.steel, 10); y.mast(-18, z + 18, z + 26, [[z + 21, 2.6]], 0); hangar(y, -36, -22, 4.6, z, 5.2, 1); ball(y, -27, 0, z + 5.2, 1.9);
  heliDeck(y, -46, d(-46) + 0.05, 5); net(y, -55, -37, d(-46)); two((s) => { crt(y, 3, s * 4, z + 2.8); whip(y, 5, s * 4.6, z + 6.2, 8); y.boat(-12, s * 5.4, z + 2.9, 6.6, 2.2); }); canisters(y, [-24, -26, 20], 5.6, z); return finish(y, [-19, z + 13, 2.1], { water: 48, keep: [[-46, 0, 8]] });
}
function broadsword(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'rn80', side: RN, deck: RND, rake: [6, 0.8] }), z = d(0);
  y.tier(31, 38, 3.6, 3, d(34), d(34) + 3, { ch: 0.8 }); y.tier(9, 31, 6.2, 5.2, z, z + 3.2, { ch: 1.2 }); y.tier(11, 29.4, 5.4, 4.6, z + 3.2, z + 7, { ch: 1 }); windows(y, 20, 29.4, 4.6, z + 5); dish(y, 24, 0, z + 7, 1.5, 0, 1.6); g.tube([14, 0, z + 6.6], [14, 0, z + 27], 1.5, 0.5, y.p.steel, 12); y.mast(14, z + 24, z + 33, [[z + 26, 4]], 0); panel(y, 15.6, 0, z + 18, 5.6, 2.2, 0.15, 0.3); g.box(15, 0, z + 17.4, 2.6, 3.2, 0.3, y.p.steel, y.p.roof, K.GRATE); y.tier(-24, 9, 5.8, 6, z, z + 3, { ch: 1 });
  stackGT(y, -11, 0, z + 2.8, z + 12, 4.6, 2.8, 2); g.tube([-20, 0, z + 3], [-20, 0, z + 22], 1.1, 0.4, y.p.steel, 11); y.mast(-20, z + 20, z + 28, [[z + 23, 3]], 0); hangar(y, -42, -24, 6, z, 6.4); dish(y, -27, 0, z + 6.4, 1.5, Math.PI, 1.2); g.cyl(-31, 0, z + 6.4, z + 7.6, 1.6, 1.6, y.p.steel, y.p.roof); heliDeck(y, -51.5, d(-51) + 0.05, 5.4); net(y, -61, -43, d(-51));
  two((s) => { crt(y, 2, s * 4.8, z + 3); whip(y, 10, s * 5, z + 6.8, 9); y.boat(-5, s * 6, z + 3.1, 7, 2.2); y.light(25, s * 4, z + 7); }); canisters(y, [-26, -28, 24], 6.4, z); return finish(y, [-21, z + 14, 2.2], { water: 54, keep: [[-51, 0, 9]] });
}
function bremen(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'rn80', side: BUND, deck: hex(0x525a57), rake: [6, 0.8] }), z = d(0);
  y.tier(31, 38, 3.4, 2.8, d(34), d(34) + 2.5, { ch: 0.7 }); y.tier(10, 31, 5.8, 4.8, z, z + 3, { ch: 1.2 }); y.tier(12, 29, 5, 4.4, z + 3, z + 7, { ch: 1 }); windows(y, 19, 29, 4.4, z + 5); g.cyl(22.6, 0, z + 7, z + 8.6, 1.4, 1.2, y.p.steel, y.p.roof); dome(g, 22.6, 0, z + 8.6, 1.5, 2.4, WHITE); lattice(y, 15, 0, z + 7, z + 21, 2.2, 1.1, 5); y.mast(14.2, z + 19, z + 28, [[z + 23, 4]], 0); panel(y, 16.4, 0, z + 21, 3.4, 1.4, 0.1, 0.2); y.tier(-24, 10, 5.6, 5.8, z, z + 2.8, { ch: 1 });
  stackGT(y, -8.6, 0, z + 2.6, z + 11, 4.4, 3.2, 2); panel(y, -18, 0, z + 9.6, 7, 3, 0.15, 0.4); g.cyl(-18, 0, z + 2.8, z + 9.6, 0.9, 0.6, y.p.steel, y.p.roof); dish(y, -4, 0, z + 11, 1.2, 0.4, 0.4); hangar(y, -42, -24, 5.9, z, 5.8); heliDeck(y, -51.5, d(-51) + 0.05, 5.4); net(y, -61, -43, d(-51)); two((s) => { crt(y, -1.6, s * 4.4, z + 2.8); whip(y, 11, s * 4.8, z + 6.8, 9); y.boat(-14, s * 5.8, z + 2.9, 6.4, 2); }); canisters(y, [-26, -28], 6.3, z); return finish(y, [13.4, z + 21, 2.1], { water: 53, keep: [[-51, 0, 9]] });
}
/** Soviet pyramid mast with its big three-dimensional radar on top. */
const pyramid = (y: Yard, x: number, z: number, h: number, a: number, w: number, rot = 0.3) => { tower(y, x, 0, z, z + h, a, a * 0.9, a * 0.4, a * 0.4); y.g.box(x, 0, z + h, a * 1.4, a * 1.6, 0.3, y.p.steel, y.p.roof, K.GRATE); if (w) { panel(y, x + 0.5, 0, z + h + 0.9, w, w * 0.48, 0.2, rot); panel(y, x - 0.5, 0, z + h + 0.9, w * 0.8, w * 0.4, 0.2, rot + Math.PI); } for (const f of [0.35, 0.65]) y.g.box(x, 0, z + h * f, a * 1.9, a * 2.4, 0.18, y.p.steel, y.p.roof, K.GRATE); };
function slava(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [10, 0.8] }), z = d(0);
  y.tier(50, 60, 4.6, 3.6, d(55), d(55) + 0.8, { ch: 1 }); y.tier(8, 48, 5.2, 4.4, z, z + 3.4, { ch: 1.4 }); y.tier(20, 46, 5, 4.2, z + 3.4, z + 9, { ch: 1.2 }); windows(y, 35, 46, 4.2, z + 7.4); y.tier(22, 40, 4.4, 3.8, z + 9, z + 11.6, { ch: 1 }); dome(g, 36, 0, z + 11.6, 1.6, 2.6, WHITE); pyramid(y, 27, z + 11.4, 15, 3.6, 7.4, 0.3); y.mast(25, z + 26, z + 40, [[z + 31, 5]], 0); g.box(33, 0, z + 14.4, 1.6, 5.2, 2.2, y.p.steel, y.p.roof, K.GRATE); g.cyl(33, 0, z + 11.6, z + 14.4, 0.8, 0.7, y.p.steel, y.p.roof);
  y.tier(-18, 8, 6.6, 6.2, z, z + 3.6, { ch: 1 }); pyramid(y, 0.6, z + 3.4, 17, 2.8, 6.6, 0.7); y.mast(-1, z + 20, z + 30, [[z + 25, 3.8]], 0); two((s) => { stackGT(y, -13.4, s * 3, z + 3.4, z + 13, 5, 2.4, 2); }); y.crane(-20, 0, z, 5, -8, 0, z + 14.4); y.tier(-24.4, -19.4, 4.4, 4.4, z, z + 2.8, { ch: 0.6 }); g.box(-31, 0, z - 0.2, 21, 11, 0.9, y.p.steel, shade(y.p.roof, 0.98)); y.tier(-52, -43, 6, 6, d(-48), d(-48) + 6, { ch: 1 }); g.cyl(-46, 0, d(-48) + 6, d(-48) + 8.4, 2, 1.8, y.p.steel, y.p.roof); dome(g, -46, 0, d(-48) + 8.4, 2.6, 3.4, WHITE, 22);
  hangar(y, -67, -52, 4.6, d(-60), 4.6, 1); heliDeck(y, -78, d(-78) + 0.06, 6, GOLD); net(y, -90, -68, d(-78)); two((s) => { dish(y, 54, s * 1.7, d(54) + 0.9, 0.8, 0, 2); dish(y, -7, s * 4.6, z + 3.6, 0.9, s * 1.4, 2.4); dish(y, -56, s * 5.4, d(-56), 1.1, s * 2, 2.4); crt(y, 16, s * 3.8, z + 3.4); whip(y, 22, s * 3.6, z + 9, 9); y.boat(-26, s * 8.4, z + 0.4, 8, 2.4); y.light(43, s * 3.4, z + 9); });
  return finish(y, [-2, z + 23, 2.6], { water: 78, keep: [[-78, 0, 11], [45, 8, 9], [45, -8, 9], [25, 8, 14], [25, -8, 14], [6, 8, 10], [6, -8, 10]] });
}
function kara(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [8, 1] }), z = d(0);
  y.tier(45, 57.5, 4.4, 3.4, d(51), d(51) + 2, { ch: 1 }); y.tier(8, 45, 4.6, 3.8, z, z + 3.6, { ch: 1.4 }); y.tier(20, 43, 5.4, 4.4, z + 3.6, z + 9, { ch: 1.2 }); windows(y, 32, 43, 4.4, z + 7.4); g.cyl(37, 0, z + 9, z + 11, 1.6, 1.4, y.p.steel, y.p.roof); two((s) => { dish(y, 36.6, s * 1.5, z + 11, 1.7, 0, 0.9); dish(y, 38.6, s * 0.8, z + 11.4, 0.9, 0, 0.7); }); y.mast(29, z + 9, z + 26, [[z + 18, 4.6], [z + 22, 3]], 2.6);
  y.tier(-24, 8, 6, 5.6, z, z + 3, { ch: 1 }); pyramid(y, 5, z + 2.8, 21, 3.8, 7.2, 0.5); y.mast(3, z + 23, z + 36, [[z + 28, 4.6]], 0); g.prism(quad(-12, 0, 6, 3.4), z + 2.8, z + 16, y.p.steel, shade(y.p.roof, 0.6), K.STEEL, quad(-12.6, 0, 5, 2.6)); for (const x of [-15.6, -12.6, -9.6]) pit(y, x, 0, z + 15.9, 1.1); y.tier(-39, -24, 5, 5, z, z + 3.4, { ch: 0.9 }); g.cyl(-31, 0, z + 3.4, z + 7, 1.6, 1.4, y.p.steel, y.p.roof); two((s) => { dish(y, -31.4, s * 1.5, z + 7, 1.7, Math.PI, 0.9); dish(y, -33.4, s * 0.8, z + 7.4, 0.9, Math.PI, 0.7); }); y.tier(-48, -39, 4.4, 4.4, z - 0.2, z + 2.6, { ch: 0.8 });
  hangar(y, -63, -49, 3.6, d(-56), 3.6, 1); heliDeck(y, -72, d(-72) + 0.06, 5.6, GOLD); net(y, -82, -64, d(-72)); g.box(-84, 0, d(-84), 3.4, 5, 2.4, y.p.steel, y.p.roof); two((s) => { dish(y, 14, s * 3.6, z + 3.6, 1, s, 1.4); dish(y, 2, s * 5, z + 3, 0.9, s * 1.5, 2); crt(y, 26, s * 3.6, z + 9); whip(y, 20, s * 4.4, z + 9, 9); y.boat(-22, s * 6.6, z + 0.6, 8, 2.4); y.light(31, s * 4, z + 9); });
  return finish(y, [1.8, z + 26, 2.5], { water: 73, keep: [[-72, 0, 10], [32, 6.4, 6], [32, -6.4, 6]] });
}
function krivak(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [7, 0.8] }), z = d(0), zf = d(22);
  y.tier(6, 27, 5.2, 4.2, zf - 0.4, zf + 2.6, { ch: 1.2 }); y.tier(7, 20, 4.8, 4, zf + 2.6, zf + 6.2, { ch: 1 }); windows(y, 11, 20, 4, zf + 4.2); two((s) => { dish(y, 14, s * 1.3, zf + 6.2, 1.2, 0, 1.4); }); y.mast(9, zf + 6, zf + 17, [[zf + 13, 3.4]], 2); y.tier(-22, 6, 4.4, 4.8, z, z + 2.4, { ch: 1 }); lattice(y, 2.6, 0, z + 2.4, z + 18, 2.4, 1.1, 5); panel(y, 2.6, 0, z + 19, 5.6, 2.6, 0.2, 0.4); panel(y, 2.2, 0, z + 19, 5, 2.4, 0.2, 3.5); y.mast(1, z + 17, z + 27, [[z + 21, 3.4]], 0);
  stackGT(y, -14, 0, z + 2.2, z + 9.4, 3.8, 3, 2); y.tier(-36, -22, 4.4, 4.2, z, z + 0.4, { ch: 0.6, rail: false }); y.tier(-26, -21.6, 3, 3, z, z + 3.8, { ch: 0.6 }); dish(y, -23.8, 0, z + 3.8, 1.1, Math.PI, 1.3); y.tier(-43, -35.4, 3.4, 3.2, d(-40), d(-40) + 2.6, { ch: 0.7 }); dish(y, -20, 0, z + 2.4, 0.9, Math.PI, 3.4); g.box(-57, 0, d(-57), 6, 5.4, 2, y.p.steel, y.p.roof); two((s) => { crt(y, 17, s * 3.4, zf + 6.2); whip(y, 8, s * 3.8, zf + 6.2, 8); y.boat(-9, s * 5, z + 2.4, 7, 2.2); y.light(19, s * 3.6, zf + 6.2); });
  return finish(y, [0, z + 19, 2.1], { water: 52 });
}
function osa(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, margin: 0.14, rake: [2.2, 0.3] }), z = d(4);
  y.tier(1, 9.4, 1.7, 1.4, z, z + 1.5, { ch: 0.6 }); y.tier(1.4, 7.2, 1.4, 1.2, z + 1.5, z + 2.9, { ch: 0.5 }); y.coam([[1.6, -1.3], [7, -1.1], [7, 1.1], [1.6, 1.3]], z + 2.9, 0.7); y.tier(-13, 1, 1.5, 1.6, d(-6), d(-6) + 1, { ch: 0.5 }); lattice(y, 0, 0, z + 1, z + 7.4, 0.8, 0.4, 4); dome(g, 0, 0, z + 7.4, 0.9, 0.8, WHITE); y.mast(-0.4, z + 7, z + 10, [[z + 8.6, 1.2]], 0); g.cyl(-10.8, 0, d(-10) + 1, d(-10) + 2.8, 0.5, 0.4, y.p.steel, y.p.roof); dish(y, -10.8, 0, d(-10) + 2.7, 0.7, Math.PI, 0.5); y.raft(-1.4, 0, d(-1) + 1);
  return finish(y, [-0.8, z + 6, 0.9], { n: 6 });
}
function tarantul(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, margin: 0.18, rake: [3.4, 0.3] }), z = d(4);
  y.tier(-9, 13, 2.7, 2.3, z, z + 2.5, { ch: 0.8 }); y.tier(3, 11.6, 2.5, 2.1, z + 2.5, z + 4.8, { ch: 0.7 }); windows(y, 6.4, 11.6, 2.1, z + 3.5); g.cyl(7.6, 0, z + 4.8, z + 6, 1.5, 1.4, y.p.steel, null); dome(g, 7.6, 0, z + 5.9, 1.9, 2.4, WHITE); lattice(y, 1.6, 0, z + 2.5, z + 14, 1.5, 0.7, 5); y.mast(1, z + 13, z + 18, [[z + 15.4, 2]], 0); panel(y, 2, 0, z + 14, 2.4, 1, 0.1, 0.4); y.tier(-17, -9, 2.6, 2.7, d(-13), d(-13) + 2, { ch: 0.7 }); dish(y, -11, 0, d(-13) + 2, 0.8, Math.PI, 1.2); two((s) => { g.box(-15.6, s * 1.4, d(-15) + 2, 1.8, 0.9, 1, y.p.steel, DK); crt(y, -6, s * 1.6, z + 2.5); whip(y, 3.4, s * 2, z + 4.8, 5); }); y.raft(-13.4, 0, d(-13) + 2);
  return finish(y, [0.4, z + 12, 1.2], { water: 22, n: 10 });
}
/** Submarine from a few lines: sail outline and height, planes, rudder and an optional array pod. */
export function boat(o: { id: string; col: number; fin: P2[]; z0: number; z1: number; k: number; shift: number; bow?: number; sail?: [number, number]; pod?: number; nation: string; paint?: string; masts: [number, number, number, number][] }) {
  return (c: ShipClass) => {
    const p = PAINT[o.paint ?? (o.nation === 'Britain' ? 'ssn' : 'ussrsub')], y = new Yard(c, p, p.steel, K.CANVAS), g = y.g, col = hex(o.col), L = c.L, B = c.B, ax = y.z(0) - B / 2; subBody(y, o.id, col, hex(0x352c2c));
    fin(y, o.fin, o.z0, o.z1, o.k, o.shift, 6, col); const x0 = o.fin[0][0], xm = o.fin.reduce((a, q) => a + q[0], 0) / o.fin.length; g.box(x0 - 2, 0, o.z1, 1.7, 0.9, 0.12, DK, DK, K.DARK); masts(y, o.masts, o.z1 - 0.1);
    if (o.bow) two((s) => g.prism([[o.bow! + 1.2, s * B * 0.2], [o.bow! + 0.4, s * (B * 0.5 + 2.4)], [o.bow! - 1.2, s * (B * 0.5 + 2.4)], [o.bow! - 1.6, s * B * 0.2]], ax + 1.4, ax + 1.7, col, shade(col, 1.2), K.CANVAS)); if (o.sail) two((s) => g.prism([[o.sail![0] + 1.1, s * 0.7], [o.sail![0] + 0.4, s * 4.6], [o.sail![0] - 1.3, s * 4.6], [o.sail![0] - 1.5, s * 0.7]], o.sail![1], o.sail![1] + 0.3, col, shade(col, 1.2), K.CANVAS));
    const t = -L * 0.45; g.prism([[t + 2.4, -0.22], [t + 2.4, 0.22], [t - 2.6, 0.16], [t - 2.6, -0.16]], ax, ax + B * 0.68, col, shade(col, 1.2), K.CANVAS, [[t + 0.8, -0.12], [t + 0.8, 0.12], [t - 2.6, 0.12], [t - 2.6, -0.12]]); two((s) => g.prism([[t + 2.6, s * 0.8], [t, s * B * 0.56], [t - 2.4, s * B * 0.56], [t - 2.4, s * 0.6]], ax - 0.15, ax + 0.15, col, shade(col, 1.15), K.CANVAS));
    if (o.pod) { const z = ax + B * 0.68 + o.pod * 0.7; for (let i = 0; i < 8; i++) { const f = (q: number) => Math.sin(Math.min(1, Math.max(0.03, q)) * Math.PI) ** 0.6 * o.pod!; g.tube([t - 3.4 + (i * 7) / 8, 0, z], [t - 3.4 + ((i + 1) * 7) / 8, 0, z], f(i / 8), f((i + 1) / 8), col, 14, K.CANVAS); } }
    for (const x of [L * 0.3, L * 0.02, -L * 0.18, -L * 0.28]) if (Math.abs(x - xm) > 9) hatchRing(y, x, y.z(x)); two((s) => { for (let x = -L * 0.3; x < L * 0.36; x += L * 0.09) g.box(x, s * 0.8, y.z(x) - 0.14, 0.9, 0.16, 0.14, DK, shade(col, 1.6), K.CANVAS); }); y.flag(o.nation, o.fin[o.fin.length - 1][0] + 1.6, o.z1 + 1, 0.9); return y;
  };
}
const trafalgar = boat({ id: 'trafalgar', col: 0x25292c, fin: [[15, 0], [14.6, 0.6], [13, 0.95], [10.4, 1], [7.6, 0.6], [6, 0.08], [5.8, 0]], z0: 1.2, z1: 7.6, k: 0.94, shift: 0, bow: 27, nation: 'Britain', masts: [[12.6, 0, 0.22, 2.6], [11.4, 0.2, 0.16, 3.2], [10, 0, 0.26, 2]] });
const victor3 = boat({ id: 'victor3', col: 0x2f3539, fin: [[20.4, 0], [19.6, 1], [17, 1.6], [12.6, 1.6], [8, 1], [4.4, 0.1], [4, 0]], z0: 2.8, z1: 7, k: 0.8, shift: 0.6, bow: 34, pod: 1.15, nation: 'USSR', masts: [[15, 0, 0.26, 2.4], [13.4, 0.2, 0.18, 3], [11.6, 0, 0.24, 1.8]] });
const akula = boat({ id: 'akula', col: 0x2a2f33, fin: [[24, 0], [22.6, 1.4], [18, 2.2], [11, 2.3], [3, 1.6], [-4, 0.3], [-5, 0]], z0: 3.6, z1: 8, k: 0.74, shift: 0.4, bow: 36, pod: 1.35, nation: 'USSR', masts: [[14.6, 0, 0.3, 2.6], [12.6, 0.3, 0.2, 3.2], [10.6, -0.2, 0.26, 2]] });
const kilo = boat({ id: 'kilo', col: 0x23282b, fin: [[12.6, 0], [12, 0.9], [10, 1.35], [4, 1.4], [0, 1.1], [-2.4, 0.3], [-2.8, 0]], z0: 2.6, z1: 7, k: 0.93, shift: 0, bow: 17, nation: 'USSR', masts: [[8, 0, 0.24, 2.4], [6.6, 0.2, 0.17, 3], [4.6, 0, 0.3, 1.8]] });

const e = (f: Entry['f'], paint: string, funnels: V3[] = []): Entry => ({ f, paint, funnels });
export const HULLS_CW: Record<string, Entry> = {
  bunkerhill: e(bunkerhill, 'usn80', [[9.6, 2, 20], [-17.6, -2, 20]]), arleighburke: e(arleighburke, 'usn80', [[3, 0, 19.4], [-20, 0, 18.8]]), perry: e(perry, 'usn80', [[-13.6, 0, 15]]), knox: e(knox, 'usn80', [[-5, 0, 20]]),
  exeter: e(exeter, 'rn80', [[-8, 0, 18.8]]), broadsword: e(broadsword, 'rn80', [[-11, 0, 18.4]]), bremen: e(bremen, 'rn80', [[-8.6, 0, 17.2]]), slava: e(slava, 'ussr', [[-13.4, 0, 20.6]]), kara: e(kara, 'ussr', [[-12.6, 0, 22.4]]), krivak: e(krivak, 'ussr', [[-14, 0, 14.8]]),
  osa: e(osa, 'ussr'), tarantul: e(tarantul, 'ussr'), trafalgar: e(trafalgar, 'ssn'), victor3: e(victor3, 'ussrsub'), akula: e(akula, 'ussrsub'), kilo: e(kilo, 'ussrsub'),
};
