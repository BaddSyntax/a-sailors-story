import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { crt, digits, dish, fin, hatchRing, heliDeck, lattice, masts, panel, pit, subBody, tower, whip, windows } from './hulls_mod.ts';
import { DK, WHITE, finish, lay, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { Yard } from './yard.ts';
import { bunkerhill, knox, perry } from './hulls_escort.ts';
import { bremen, broadsword, exeter } from './hulls_nato.ts';
import { kara, krivak, slava } from './hulls_soviet.ts';

const USN = hex(0x808a8f), USD = hex(0x535b60), RN = hex(0x7d878c), RND = hex(0x4d5a52), BUND = hex(0x7e888b), SOV = hex(0x8697a0), SOVD = hex(0x74483c), GOLD = hex(0xc9b34a);
export const canisters = (y: Yard, xs: number[], yy: number, z: number) => { for (const x of xs) two((s) => y.g.tube([x, s * yy, z + 0.4], [x + 1.15, s * yy, z + 0.4], 0.36, 0.36, WHITE, 10)); };
/** Hangar with roll-up doors facing aft. */
export function hangar(y: Yard, x0: number, x1: number, w: number, z: number, h: number, doors = 2) { const g = y.g, p = y.p; y.tier(x0, x1, w, w, z, z + h, { ch: 0.6 }); for (let k = 0; k < doors; k++) { const yy = doors === 1 ? 0 : (k ? -1 : 1) * w * 0.48, dw = doors === 1 ? w * 1.3 : w * 0.84; g.box(x0 - 0.04, yy, z + 0.2, 0.08, dw, h - 0.9, shade(p.steel, 0.72), p.roof); for (let i = 0; i < 6; i++) g.box(x0 - 0.09, yy, z + 0.5 + (i * (h - 1.2)) / 6, 0.06, dw, 0.07, DK, DK); } }
export const stackGT = (y: Yard, x: number, yy: number, z0: number, z1: number, l: number, w: number, n = 3) => { const g = y.g, p = y.p; g.prism(quad(x, yy, l, w), z0, z1, p.steel, shade(p.roof, 0.6), K.STEEL, quad(x, yy, l * 0.88, w * 0.84)); for (let i = 0; i < n; i++) pit(y, x + (i - (n - 1) / 2) * ((l * 1.6) / n), yy, z1 - 0.1, Math.min(0.8, w * 0.42)); };
export const net = (y: Yard, x0: number, x1: number, z: number) => two((s) => { for (let x = x0; x < x1; x += 4.2) y.g.box(x, s * (y.hb(x) + 0.5), z - 0.1, 4, 0.95, 0.06, y.p.steel, shade(y.p.roof, 0.9), K.GRATE); });

/** Big weather cover over a tracking radar. */
export const ball = (y: Yard, x: number, yy: number, z: number, r: number) => { y.g.cyl(x, yy, z, z + r * 0.9, r * 0.8, r * 0.95, y.p.steel, null); dome(y.g, x, yy, z + r * 0.85, r, r * 1.25, WHITE); };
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
  bunkerhill: e(bunkerhill, 'usn80', [[9.6, 2, 20], [-17.6, -2, 20]]), perry: e(perry, 'usn80', [[-13.6, 0, 15]]), knox: e(knox, 'usn80', [[-5, 0, 20]]),
  exeter: e(exeter, 'rn80', [[-7.8, 0, 16.8]]), broadsword: e(broadsword, 'rn80', [[-9.8, 0, 18.2]]), bremen: e(bremen, 'rn80', [[-6, 3, 15.3], [-6, -3, 15.3]]), slava: e(slava, 'ussr', [[-18.5, 3, 19.8], [-18.5, -3, 19.8]]), kara: e(kara, 'ussr', [[-19.8, 0, 21.4]]), krivak: e(krivak, 'ussr', [[-17, 0, 11.4]]),
  osa: e(osa, 'ussr'), tarantul: e(tarantul, 'ussr'), trafalgar: e(trafalgar, 'ssn'), victor3: e(victor3, 'ussrsub'), akula: e(akula, 'ussrsub'), kilo: e(kilo, 'ussrsub'),
};
