import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { antrim, leahy, leander } from './hulls_nato.ts';
import { kashin, kronstadt } from './hulls_soviet.ts';
import { dome } from './mounts_mod.ts';
import { crt, digits, dish, heliDeck, lattice, panel, whip, windows } from './hulls_mod.ts';
import { DK, GLASS, WHITE, boats, bridge, finish, lay, two, vents } from './kit.ts';
import type { Entry } from './kit.ts';
import { hangar, stackGT } from './hulls_cw.ts';
import { mk34, mk37 } from './hulls_ww2b.ts';
import type { Yard } from './yard.ts';
import { face } from './hulls_late.ts';

const RNG = hex(0x727b7f), HSF = hex(0x7d8587), USN = hex(0x5e6d7c), USDECK = hex(0x46545f), RN = hex(0x737f84), WAP = hex(0xa9b4b2), KM = hex(0x8d9496), IJN = hex(0x62696c), USN8 = hex(0x808a8f), USD8 = hex(0x535b60), SOV = hex(0x8697a0), SOVD = hex(0x74483c), GOLD = hex(0xc9b34a);
const pole = (y: Yard, x: number, z: number, top: number, w = 3) => { const g = y.g, p = y.p; g.tube([x, 0, z], [x, 0, top], 0.42, 0.15, p.steel, 9); g.tube([x, -w, z + (top - z) * 0.72], [x, w, z + (top - z) * 0.72], 0.1, 0.1, p.steel, 5); };
const crow = (y: Yard, x: number, z: number) => { y.g.cyl(x, 0, z, z + 1.4, 1.2, 1.3, y.p.steel, y.p.roof); };

// ---- First World War ---------------------------------------------------------------------

// ---- Second World War --------------------------------------------------------------------

// ---- Cold War ----------------------------------------------------------------------------
function littlerock(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN8, deck: USD8, kind: K.DECK, rake: [4, 3] }), z = d(0); y.tier(-52, 36, 8, 6.6, z, z + 2.6, { ch: 1.8 }); y.tier(8, 38, 6.4, 5, d(26) + 0.2, d(26) + 5.2, { ch: 1.6 }); const t = bridge(y, 18, 35, 4.8, d(26) + 5.2, 2, 2.6); mk34(y, 22, t, 1.4); mk37(y, 31, t - 2.6, 0.8); for (const x of [8, -9]) { y.funnel(x, z + 2.4, 23, 2.6, 1.8, 0.4, 1.2); y.tier(x - 3.6, x + 3.6, 3.4, 3.4, z + 2.6, z + 5.4, { ch: 0.8 }); }
  lattice(y, 14.6, 0, z + 5, 34, 3, 1.4, 6); y.mast(14.6, 33, 48, [[40, 4], [36, 5]], 0); panel(y, 16, 0, 34.6, 7, 3.6, 0.15, 0.3); lattice(y, -1.6, 0, z + 2.6, 32, 2.8, 1.3, 6); g.cyl(-1.6, 0, 32, 32.6, 2.6, 2.6, p.steel, p.roof); panel(y, -1.6, 0, 33.2, 8, 3, 0.2, 0.8); lattice(y, -25, 0, z + 2.6, 28, 2.6, 1.3, 5); panel(y, -25, 0, 29, 6, 5.4, 0.25, 0.1);
  // The two Talos guidance radars and the long missile house.
  for (const x of [-34, -42]) { g.cyl(x, 0, z + 2.4, z + 8 - (x < -38 ? 2.4 : 0), 1.9, 1.7, p.steel, p.roof); dish(y, x, 0, z + 8 - (x < -38 ? 2.4 : 0), 2, Math.PI, 1.2); } y.tier(-60, -46, 6.4, 6.4, d(-52), d(-52) + 3.6, { ch: 1 }); two((s) => { boats(y, [], 0, 0); y.boat(1, s * 7.2, z + 2.9, 8.6, 2.6); crt(y, -14, s * 5, z + 2.6); whip(y, -30, s * 6, z + 2.6, 9); }); heliDeck(y, -84, d(-84) + 0.05, 5); digits(g, '4', 84, 0, d(84) + 0.1, 3, WHITE); vents(y, [3, -16], 3, z + 2.6); return finish(y, [-26, 24, 2.6], { water: 74, keep: [[-84, 0, 8]] });
}
function grisha(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [4, 0.6] }), z = d(0); y.tier(14, 20, 3.4, 3, d(17), d(17) + 2.6, { ch: 0.7 }); y.tier(0, 14.4, 3.8, 3, z, z + 2.6, { ch: 0.9 }); y.tier(3, 13, 3.2, 2.6, z + 2.6, z + 5.2, { ch: 0.8 }); windows(y, 7, 13, 2.6, z + 3.8); dish(y, 10, 0, z + 5.2, 1.1, 0, 0.9); lattice(y, 3.4, 0, z + 2.6, z + 13, 1.6, 0.8, 4); panel(y, 3.8, 0, z + 13.6, 4, 1.5, 0.2, 0.3); y.mast(2.6, z + 12, z + 19, [[z + 16, 1.8]], 0); y.tier(-16, 0, 2.8, 3, z, z + 2.5, { ch: 0.7 }); stackGT(y, -6, 0, z + 2.4, z + 6, 2.8, 2, 2); g.cyl(-14, 0, z + 2.5, z + 4.4, 1, 0.9, p.steel, p.roof); dish(y, -14, 0, z + 4.4, 0.9, Math.PI, 0.4);
  two((s) => { y.boat(-1, s * 3.9, z + 0.8, 5, 1.7); crt(y, -10, s * 1.9, z + 2.5); whip(y, 6, s * 2.6, z + 5.2, 6); y.raft(-3, s * 3.6, z + 0.3); }); g.box(-31.4, 0, d(-31), 3, 2, 1.8, p.steel, p.roof); digits(g, '199', 28, 0, d(28) + 0.1, 1.2, WHITE); return finish(y, [2, z + 9, 1.5], { water: 29 });
}
function avenger(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN8, deck: USD8, rake: [4, 0.6] }), z = d(4), za = d(-20); y.tier(-15, 17, 5, 4.2, d(2), d(2) + 2.9, { ch: 1 }); y.tier(1, 15, 4.4, 3.6, z + 2.8, z + 5.6, { ch: 0.9 }); windows(y, 6, 15, 3.6, z + 4.2); dome(g, 10, 0, z + 5.6, 1, 1.3, WHITE); y.funnel(-5, z + 2.6, z + 9.4, 2, 1.8, 0.3, 1); g.tube([1.6, 0, z + 5], [1.6, 0, z + 19], 0.7, 0.25, p.steel, 9); y.mast(1.6, z + 16, z + 21, [[z + 14, 2.6]], 0); dish(y, 2.4, 0, z + 11, 0.6, 0.3, 0.6);
  // Disposal vehicle, sweep reels, cranes and orange floats on the working deck.
  for (const x of [-18, -22]) g.tube([x, -2.2, za + 1.4], [x, 2.2, za + 1.4], 1.2, 1.2, hex(0x2c2d2c), 18); two((s) => { y.crane(-26, s * 3.6, za, 3.6, -30, s * 5, za + 5); g.tube([-31, s * 2, za + 0.7], [-27.4, s * 2, za + 0.7], 0.42, 0.3, hex(0xc8552a), 10); y.boat(-11, s * 4.6, d(-11) + 0.5, 5, 1.8); whip(y, 4, s * 3.6, z + 5.6, 7); }); g.box(-25, 0, za, 3.8, 1.5, 1.2, hex(0xc9a53a), hex(0xd8b548)); g.tube([-26.8, 0, za + 1.5], [-23.2, 0, za + 1.5], 0.45, 0.4, hex(0xd8b548), 12); digits(g, '1', 27, 0, d(27) + 0.1, 1.8, WHITE); return finish(y, [0.6, z + 13, 1.5], { water: 25 });
}

// ---- The present day ---------------------------------------------------------------------
function zumwalt(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: hex(0x737d83), deck: hex(0x5a6368), rake: [-9, 0.6], flare: 1 }), z = d(0), o: P2[] = [[-48, -7.6], [6, -8.6], [20, -5.2], [23, -2], [23, 2], [20, 5.2], [6, 8.6], [-48, 7.6]], at = (k: number, dx: number): P2[] => o.map(([a, b]): P2 => [-13 + (a + 13) * (1 - (1 - k) * 0.28) + dx, b * k]); g.prism(o, z - 0.2, z + 6, p.steel, p.roof, K.CANVAS, at(0.82, 0)); const up: P2[] = [[-26, -6.4], [4, -7], [15, -4.2], [17.4, -1.8], [17.4, 1.8], [15, 4.2], [4, 7], [-26, 6.4]], u = (k: number): P2[] => up.map(([a, b]): P2 => [-6 + (a + 6) * (1 - (1 - k) * 0.35), b * k]); g.prism(up, z + 6, z + 17, p.steel, shade(p.roof, 1.05), K.CANVAS, u(0.62));
  // Flush windows, radar faces, hidden exhausts and hatches; nothing sticks out.
  g.box(17.1, 0, z + 9, 0.12, 4, 0.7, GLASS, GLASS, K.DARK); two((s) => { g.box(8, s * 6.05, z + 8.9, 9, 0.12, 0.7, GLASS, GLASS, K.DARK); face(y, -2, s * 5.5, z + 12.5, s * Math.PI / 2, 1.7, 4); g.box(-40, s * 7.1, z + 1.6, 6, 0.1, 2, DK, DK, K.DARK); for (let i = 0; i < 5; i++) { g.box(-52 - i * 5, s * 9.2, d(-56) + 0.02, 3.8, 1.6, 0.05, p.roof, shade(p.roof, 1.18)); g.box(28 + i * 4.6, s * Math.max(2, y.hb(28 + i * 4.6) - 2.4), d(30 + i * 4.6) + 0.02, 3.4, 1.4, 0.05, p.roof, shade(p.roof, 1.18)); } }); face(y, 15.8, 0, z + 12.6, 0, 1.7, 4); for (const x of [-19, -14, -9]) { g.box(x, 0, z + 16.96, 3.2, 3.6, 0.1, DK, DK, K.DARK); } g.box(4, 0, z + 17, 1.2, 1.2, 1.6, p.steel, p.roof); y.mast(4, z + 18, z + 21, [], 0); hangar(y, -49, -40, 6.4, z, 5.6, 2); heliDeck(y, -66, d(-66) + 0.05, 7.6); digits(g, '1000', 68, 0, d(68) + 0.1, 2, WHITE); y.flag('USA', -30, z + 12, 1.8); return y;
}


const e = (f: Entry['f'], paint: string, funnels: V3[] = []): Entry => ({ f, paint, funnels }); void ((g: Geo) => g);
export const HULLS_NEW: Record<string, Entry> = {
  littlerock: e(littlerock, 'usn80', [[7.6, 0, 24], [-9.4, 0, 24]]), leahy: e(leahy, 'usn80', [[4.4, 3.2, 21.6], [4.4, -3.2, 21.6], [-20.4, 3.2, 21.6], [-20.4, -3.2, 21.6]]), antrim: e(antrim, 'rn80', [[11.8, 0, 18.7], [-13.4, 0, 16.7]]), leander: e(leander, 'rn80', [[-3.4, 0, 17]]), kashin: e(kashin, 'ussr', [[5, 3.7, 15], [5, -3.7, 15], [-26, 3.7, 12.6], [-26, -3.7, 12.6]]), kronstadt: e(kronstadt, 'ussr', [[-10.4, 0, 21]]), grisha: e(grisha, 'ussr', [[-6, 0, 9.8]]), avenger: e(avenger, 'usn80', [[-5.3, 0, 14.4]]),
  zumwalt: e(zumwalt, 'usn80', [[-14, 0, 24.8]]),
};
