import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { crt, digits, dish, heliDeck, lattice, panel, pit, tower, whip, windows } from './hulls_mod.ts';
import { DK, WHITE, finish, lay, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { Yard } from './yard.ts';
import { bunkerhill, knox, perry } from './hulls_escort.ts';
import { bremen, broadsword, exeter } from './hulls_nato.ts';
import { krivak } from './hulls_rus.ts';
import { osa, tarantul } from './hulls_rus3.ts';
import { kara, slava } from './hulls_rus2.ts';

const USN = hex(0x808a8f), USD = hex(0x535b60), RN = hex(0x7d878c), RND = hex(0x4d5a52), BUND = hex(0x7e888b), SOV = hex(0x8697a0), SOVD = hex(0x74483c), GOLD = hex(0xc9b34a);
export const canisters = (y: Yard, xs: number[], yy: number, z: number) => { for (const x of xs) two((s) => y.g.tube([x, s * yy, z + 0.4], [x + 1.15, s * yy, z + 0.4], 0.36, 0.36, WHITE, 10)); };
/** Hangar with roll-up doors facing aft. */
export function hangar(y: Yard, x0: number, x1: number, w: number, z: number, h: number, doors = 2) { const g = y.g, p = y.p; y.tier(x0, x1, w, w, z, z + h, { ch: 0.6 }); for (let k = 0; k < doors; k++) { const yy = doors === 1 ? 0 : (k ? -1 : 1) * w * 0.48, dw = doors === 1 ? w * 1.3 : w * 0.84; g.box(x0 - 0.04, yy, z + 0.2, 0.08, dw, h - 0.9, shade(p.steel, 0.72), p.roof); for (let i = 0; i < 6; i++) g.box(x0 - 0.09, yy, z + 0.5 + (i * (h - 1.2)) / 6, 0.06, dw, 0.07, DK, DK); } }
export const stackGT = (y: Yard, x: number, yy: number, z0: number, z1: number, l: number, w: number, n = 3) => { const g = y.g, p = y.p; g.prism(quad(x, yy, l, w), z0, z1, p.steel, shade(p.roof, 0.6), K.STEEL, quad(x, yy, l * 0.88, w * 0.84)); for (let i = 0; i < n; i++) pit(y, x + (i - (n - 1) / 2) * ((l * 1.6) / n), yy, z1 - 0.1, Math.min(0.8, w * 0.42)); };
export const net = (y: Yard, x0: number, x1: number, z: number) => two((s) => { for (let x = x0; x < x1; x += 4.2) y.g.box(x, s * (y.hb(x) + 0.5), z - 0.1, 4, 0.95, 0.06, y.p.steel, shade(y.p.roof, 0.9), K.GRATE); });

/** Big weather cover over a tracking radar. */
export const ball = (y: Yard, x: number, yy: number, z: number, r: number) => { y.g.cyl(x, yy, z, z + r * 0.9, r * 0.8, r * 0.95, y.p.steel, null); dome(y.g, x, yy, z + r * 0.85, r, r * 1.25, WHITE); };
const e = (f: Entry['f'], paint: string, funnels: V3[] = []): Entry => ({ f, paint, funnels });
export const HULLS_CW: Record<string, Entry> = {
  bunkerhill: e(bunkerhill, 'usn80', [[9.6, 2, 20], [-17.6, -2, 20]]), perry: e(perry, 'usn80', [[-13.6, 0, 15]]), knox: e(knox, 'usn80', [[-5, 0, 20]]),
  exeter: e(exeter, 'rn80', [[-9.6, 0, 15.8]]), broadsword: e(broadsword, 'rn80', [[-9.8, 0, 17.8]]), bremen: e(bremen, 'rn80', [[-6.3, 3, 15.2], [-6.3, -3, 15.2]]), slava: e(slava, 'ussr', [[-18.5, 3.8, 21.4], [-18.5, -3.8, 21.4]]), kara: e(kara, 'ussr', [[-18.6, 0, 20]]), krivak: e(krivak, 'ussr', [[-17, 0, 11.4]]),
  osa: e(osa, 'ussr'), tarantul: e(tarantul, 'ussr'),
};
