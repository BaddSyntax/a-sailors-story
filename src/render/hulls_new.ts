import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { antrim, leahy, leander } from './hulls_nato.ts';
import { kashin, kronstadt } from './hulls_rus2.ts';
import { dome } from './mounts_mod.ts';
import { crt, digits, dish, heliDeck, lattice, panel, whip, windows } from './hulls_mod.ts';
import { DK, GLASS, WHITE, boats, bridge, finish, lay, quad, rafts, two, vents } from './kit.ts';
import type { Entry, Lay } from './kit.ts';
import { ball, canisters, hangar, net, stackGT } from './hulls_cw.ts';
import { cruiserUS, mattress, mk34, mk37 } from './hulls_ww2b.ts';
import { german } from './hulls_ww1.ts';
import type { Yard } from './yard.ts';
import { face } from './hulls_late.ts';

const RNG = hex(0x727b7f), HSF = hex(0x7d8587), USN = hex(0x5e6d7c), USDECK = hex(0x46545f), RN = hex(0x737f84), WAP = hex(0xa9b4b2), KM = hex(0x8d9496), IJN = hex(0x62696c), USN8 = hex(0x808a8f), USD8 = hex(0x535b60), SOV = hex(0x8697a0), SOVD = hex(0x74483c), GOLD = hex(0xc9b34a);
const pole = (y: Yard, x: number, z: number, top: number, w = 3) => { const g = y.g, p = y.p; g.tube([x, 0, z], [x, 0, top], 0.42, 0.15, p.steel, 9); g.tube([x, -w, z + (top - z) * 0.72], [x, w, z + (top - z) * 0.72], 0.1, 0.1, p.steel, 5); };
const crow = (y: Yard, x: number, z: number) => { y.g.cyl(x, 0, z, z + 1.4, 1.2, 1.3, y.p.steel, y.p.roof); };

// ---- First World War ---------------------------------------------------------------------
function barham(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Britain', side: RNG, rake: [-2, 3] }), z = d(0);
  y.tier(-30, 39, 9.4, 6.4, z, z + 2.7, { ch: 2.6, deck: true }); const t = bridge(y, 27, 39, 5, z + 2.7, 3); y.director(36, 0, t - 0.4, t + 2.2, 1.6, 2.6); g.tube([25, 0, z], [25, 0, 44], 0.6, 0.22, p.steel, 10); two((s) => g.tube([19.5, s * 3.6, z], [25, s * 0.4, 31], 0.42, 0.32, p.steel, 8)); g.cyl(25, 0, 32, 34.4, 2.6, 2.7, p.steel, p.roof); g.cyl(25.6, 0, 28, 29.6, 1.8, 1.8, p.steel, p.roof);
  y.funnel(15, z + 2.5, 27, 3, 2.3, 0, 1.3); y.funnel(1, z + 2.5, 27, 3.2, 2.4, 0, 1.3); y.tier(-29, -16, 4.6, 5, z + 2.7, z + 5.4, { ch: 1.4 }); y.director(-25, 0, z + 5.3, z + 7.6, 1.4, 2); y.mast(-19, z + 5, 38, [[30, 3]], 0);
  boats(y, [-6, -14], 6, z + 2.7, 11); boats(y, [8], 6.4, z + 2.7, 9); y.crane(-11, 0, z + 2.6, 6, -3, 4, z + 13); two((s) => { y.light(20.5, s * 4.4, z + 2.8); y.light(-3.4, s * 4.4, z + 2.8); y.light(-27, s * 3, z + 5.4); }); vents(y, [10, 6, -5], 3.6, z + 2.6); rafts(y, [33], 7, z + 2.8); return finish(y, [-95, 12, 3.4], { water: 76 });
}
const bayern = (c: ShipClass) => german(c, { block: [22, 34], aft: [-33, -20], f: [[13.5, 2.9], [-1.5, 2.9]], wide: [-20, 34], mast: [22, -17], water: 70, boats: [-9, 6] });
function gneisenau14(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'HSF', side: HSF, rake: [-1.5, 2.6] }), z = d(0); y.tier(-31, 31, 7.6, 6.2, z, z + 2.6, { ch: 2, deck: true }); y.tier(20, 32, 4.6, 3.8, z + 2.6, z + 5.2, { ch: 1.2 }); g.cyl(29, 0, z + 2.6, z + 7, 2, 1.9, p.steel, p.roof); y.coam([[21, -4], [27, -3.6], [27, 3.6], [21, 4]], z + 5.2, 1.1);
  for (const x of [14.5, 5.5, -3.5, -12.5]) { y.funnel(x, z + 2.4, 23.5, 1.9, 1.6, 0, 1.1); two((s) => y.light(x + 4.4, s * 3.2, z + 2.8)); } pole(y, 23, z + 5, 40, 4.4); pole(y, -24, z + 2, 38, 4.4); crow(y, 23, 23); crow(y, -24, 21); y.tier(-31, -22, 3.8, 4, z + 2.6, z + 5, { ch: 1 }); boats(y, [10, 1, -8], 5.8, z + 2.6, 8.6); vents(y, [18.6, 10, 1, -8, -16.5], 2.8, z + 2.6); return finish(y, [-69, 11, 3], { water: 55 });
}
function emden(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'HSF', side: HSF, rake: [-1.4, 2.2] }), z = d(0), zf = d(36); y.tier(-22, 24, 3, 2.8, z, z + 2, { ch: 1 }); y.tier(26, 32, 3.2, 2.6, zf, zf + 2.4, { ch: 0.9 }); const t = bridge(y, 25, 32.5, 2.8, zf + 2.4, 1, 2.2); g.cyl(30, 0, t - 1, t + 1, 1.1, 1.1, p.steel, p.roof); for (const x of [16, 7.5, -1]) { y.funnel(x, z + 1.8, 18.5, 1.5, 1.2, 0, 0.9); two((s) => y.g.cyl(x + 3.8, s * 2, z + 2, z + 3.4, 0.4, 0.4, p.steel, null)); }
  pole(y, 23, zf, 31); pole(y, -23.5, z, 29); two((s) => { y.light(22, s * 2, t); y.light(-24, s * 1.8, z + 2.2); }); y.tier(-28, -22, 2.4, 2.4, z, z + 2.4, { ch: 0.8 }); boats(y, [11, 3, -10], 4.2, z + 0.4, 7.4); vents(y, [12, 3.4, -6, -13], 2.2, z + 2, 0.42); return finish(y, [-56, 9, 2.4], { water: 46 });
}
function bremse(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'HSF', side: HSF, rake: [3, 2.4] }), z = d(0), zf = d(34); y.tier(-32, 26, 3.6, 3.2, z, z + 2.6, { ch: 1 }); const t = bridge(y, 29, 37, 3.2, zf, 2, 2.3); g.cyl(34, 0, t - 0.6, t + 1.2, 1.1, 1.1, p.steel, p.roof); for (const [x, r] of [[23, 1.7], [15, 2.1], [6.5, 1.8]]) y.funnel(x, z + 2.4, 19.5, r, 1.4, 0.4, 1); pole(y, 28, zf, 34); crow(y, 28, 20); pole(y, -20, z + 2, 28); two((s) => { y.light(18.8, s * 2.6, z + 2.8); y.light(-14, s * 2.2, z + 2.8); });
  y.tier(-24, -16, 2.6, 2.6, z + 2.6, z + 4.8, { ch: 0.8 }); boats(y, [-6, -12], 3.6, z + 2.6, 7.4); vents(y, [19, 11, 2.6], 2.4, z + 2.6, 0.42); two((s) => { for (let x = -30; x > -66; x -= 1.5) { g.box(x, s * 2, d(x), 0.9, 0.9, 0.4, hex(0x5b4236), hex(0x6b4e40)); dome(g, x, s * 2, d(x) + 0.7, 0.4, 0.4, hex(0x24282a), 9); } }); return finish(y, [-67, 9, 2.4], { water: 52 });
}

// ---- Second World War --------------------------------------------------------------------
function southdakota(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'USA', side: USN, deck: USDECK, kind: K.TEAK, rake: [4, 4] }), z = d(0);
  y.tier(-30, 28, 13, 11.4, z, z + 2.6, { ch: 3 }); y.tier(-20, 26, 10.4, 8.4, z + 2.6, z + 5.2, { ch: 2.4 }); const t = bridge(y, 13, 26, 5.4, z + 5.2, 2); g.cyl(22.5, 0, z + 5, t + 2, 2.4, 2.2, p.steel, p.roof); mk37(y, 23.4, t + 0.8, 0.8); g.cyl(16, 0, t, 30, 2.7, 2.2, p.steel, p.roof, K.STEEL, 1, 20); g.cyl(16, 0, 26.6, 27.8, 3.4, 3.4, p.steel, p.roof); mk34(y, 16, 30, 0.8); y.mast(12.6, 29, 44, [[38, 3.4]], 0); mattress(y, 12.6, 35, 5.4, 2.4);
  // One broad funnel faired into the back of the tower.
  y.funnel(3.4, z + 5, 27, 4, 3, 0.4, 1.4); g.box(9, 0, z + 5, 5, 5, 8, p.steel, p.roof); y.tier(-20, -5, 5, 5.4, z + 5.2, z + 8, { ch: 1.3 }); mk34(y, -11, z + 8, 3.4); mk37(y, -17, z + 8, 0.4); y.mast(-7, z + 8, 37, [[31, 3]], 2); two((s) => { g.cyl(1, s * 8.4, z + 5.2, z + 8.6, 1.3, 1.2, p.steel, p.roof); g.box(1, s * 8.4, z + 8.6, 2.8, 2.8, 1.8, p.steel, p.roof); y.light(-2, s * 4, z + 9.6); y.catapult(-92, s * 7.4, d(-92) + 1, 18, s * 0.08); }); y.crane(-100, 0, d(-100), 6, -93, 3, d(-100) + 9);
  rafts(y, [46, 49, -36, -58], 9.6, z + 0.2); vents(y, [9, -4], 3.8, z + 5.2); return finish(y, [-8, 33, 3], { water: 76 });
}
function rodney(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Britain', side: RN, rake: [-1, 3] }), z = d(0);
  y.tier(-54, 9, 10.4, 8, z, z + 2.8, { ch: 2.6, deck: true }); g.prism([[-11, -7], [3, -6.4], [7, -2.8], [7, 2.8], [3, 6.4], [-11, 7]], z + 2.8, 31, p.steel, p.roof, K.STEEL, [[-9.4, -5], [1.4, -4.6], [4, -2], [4, 2], [1.4, 4.6], [-9.4, 5]]);
  for (let i = 0; i < 6; i++) { const zz = 14.5 + i * 2.6, k = 1 - i * 0.055; g.box(6.4 - i * 0.45, 0, zz, 0.12, 5 * k, 0.8, GLASS, GLASS, K.DARK); two((s) => g.box(-4 + i * 0.1, s * (6.4 - i * 0.29), zz, 9 * k, 0.1, 0.7, GLASS, GLASS, K.DARK)); } y.coam([[-9.4, -5], [1.4, -4.6], [4, -2], [4, 2], [1.4, 4.6], [-9.4, 5]], 31, 1.1); y.director(0.6, 0, 31, 34.4, 1.8, 4.4); y.director(-6, 0, 31, 33.4, 1.4, 3); two((s) => y.director(-2.6, s * 3.4, 31, 33, 0.9, 1.4));
  y.funnel(-22, z + 2.6, 28.5, 4, 2.8, 0, 1.8); y.tier(-51, -29, 5.4, 5.4, z + 2.8, z + 5.6, { ch: 1.4 }); g.tube([-34, 0, z + 4], [-34, 0, 45], 0.7, 0.24, p.steel, 10); two((s) => g.tube([-39, s * 4, z + 5], [-34, s * 0.4, 32], 0.45, 0.35, p.steel, 8)); g.tube([-34, -5, 37], [-34, 5, 37], 0.12, 0.12, p.steel, 5); y.director(-45, 0, z + 5.4, z + 8.6, 1.6, 4.4); boats(y, [-16, -28, -38], 7.4, z + 2.8, 10); two((s) => { y.light(-17, s * 4.4, z + 8); y.light(-28, s * 4, z + 5.8); }); y.crane(-13, 6.6, z + 2.8, 6, -20, 9, z + 12); vents(y, [-14, -29], 4, z + 2.8); rafts(y, [-52, 12], 9, z + 0.4); return finish(y, [-35, 38, 3.2], { water: 82 });
}
const brooklyn = (c: ShipClass) => cruiserUS(c, { b0: 12, b1: 28, f: [6.5, -5], aft: -26, w: 9, hi: 23 });
function buckley(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'USA', side: USN, deck: USDECK, rake: [2.4, 1.2] }), z = d(0), zf = d(18); y.tier(12, 26, 3.8, 3, zf, zf + 2.4, { ch: 1 }); const t = bridge(y, 12.5, 20.5, 3, zf + 2.4, 2, 2.3); g.cyl(18, 0, t - 0.4, t + 1.4, 1, 0.9, y.p.steel, y.p.roof); y.tier(-26, 11.6, 2.8, 2.8, z, z + 2.5, { ch: 0.8 }); y.funnel(8, z + 2.4, 13.4, 1.9, 1.3, 0.4, 0.9); y.mast(11.6, zf + 4, 27, [[22, 2.4]], 1.4); mattress(y, 11.6, 23.4, 2.6, 1.2);
  y.tier(-10, -4, 2.2, 2.2, z + 2.5, z + 4.6, { ch: 0.6 }); y.light(-7, 0, z + 4.6); boats(y, [6], 4, z + 0.6, 6); rafts(y, [-4, -16, -20], 3.6, z + 0.3); vents(y, [3.4, -12], 1.8, z + 2.5, 0.34); g.box(-41, 0, d(-41), 3, 1.6, 0.8, y.p.steel, y.p.roof); return finish(y, [11, 20.6, 1.6], { water: 30 });
}
function lochfada(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Britain', side: WAP, rake: [2.6, 1.2] }), z = d(0), zf = d(20); y.tier(9, 27, 4.2, 3.6, zf, zf + 2.4, { ch: 1 }); const t = bridge(y, 9.4, 19, 3.2, zf + 2.4, 1, 2.4); y.director(15, 0, t - 0.6, t + 1.4, 1, 1.4); g.cyl(11, 0, t, t + 1.8, 0.8, 0.7, y.p.steel, y.p.roof); dome(g, 11, 0, t + 1.8, 0.95, 1.1, hex(0x9da5a5)); lattice(y, 6.4, 0, zf, 23, 1.6, 0.7, 5); pole(y, 6.4, 22, 28, 2); y.tier(-22, 6, 3, 3, z, z + 2.5, { ch: 0.8 }); y.funnel(-1, z + 2.4, 13.6, 1.8, 1.5, 0.5, 1);
  y.tier(-17, -10, 2.4, 2.4, z + 2.5, z + 4.6, { ch: 0.6 }); boats(y, [-5], 4.2, z + 2.4, 7); rafts(y, [3, -13], 4, z + 0.3); vents(y, [3, -6], 2, z + 2.5, 0.4); y.light(-14, 0, z + 4.6); g.box(-40, 0, d(-40), 4, 2, 0.9, y.p.steel, y.p.roof); return finish(y, [5.6, 20, 1.7], { water: 38 });
}
function abdiel(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Britain', side: RN, rake: [3.4, 1.6] }), z = d(0); y.tier(16, 37, 4, 3.4, d(26), d(26) + 2.5, { ch: 1.2 }); const t = bridge(y, 18, 28, 3.2, d(26) + 2.5, 2, 2.4); y.director(23.6, 0, t - 0.4, t + 2.2, 1.2, 2); y.tier(-25, 16, 3.4, 3.4, z, z + 2.6, { ch: 0.9 }); for (const [x, r] of [[13, 1.6], [2.6, 2.1], [-8, 1.6]]) y.funnel(x, z + 2.4, 17.4, r, 1.5, 0.6, 1); y.mast(16.6, z + 2.4, 31, [[25, 2.6]], 1.8); pole(y, -14, z + 2.5, 24, 2);
  y.tier(-24, -16, 2.8, 2.8, z + 2.6, z + 2.8, { ch: 0.6 }); boats(y, [7.6, -3], 4.6, z + 0.6, 7); rafts(y, [-12, 17], 4.2, z + 0.3); vents(y, [8, -2.8, -12], 2.2, z + 2.6, 0.42); two((s) => { g.box(-62.6, s * 2.2, 0.8, 1.2, 1.7, 2.2, DK, DK, K.DARK); y.light(-11.4, s * 1.8, z + 2.6); }); y.crane(-46, 0, z, 3, -52, 3, z + 5); return finish(y, [-61, 9, 2.2], { water: 50 });
}
function algerine(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Britain', side: WAP, rake: [2, 0.8] }), z = d(0), zf = d(12); y.tier(6, 16, 3.6, 3, zf, zf + 2.3, { ch: 0.9 }); const t = bridge(y, 6.6, 14, 2.8, zf + 2.3, 1, 2.3); g.cyl(8.6, 0, t, t + 1.4, 0.7, 0.6, y.p.steel, y.p.roof); dome(g, 8.6, 0, t + 1.4, 0.85, 1, hex(0x9da5a5)); y.tier(-13, 5, 2.8, 2.8, z, z + 2.4, { ch: 0.7 }); y.funnel(-0.4, z + 2.2, 11.6, 1.6, 1.3, 0.4, 0.9); y.mast(4.6, z, 23, [[18, 2]], 1.4); boats(y, [-5], 3.8, z + 0.6, 6);
  // Sweep gear: winch, davits, floats and the reel of buoyant cable.
  g.tube([-17, -1.7, z + 1.3], [-17, 1.7, z + 1.3], 1.1, 1.1, hex(0x3b3a36), 16); g.box(-19.4, 0, z, 2, 3, 1.4, y.p.steel, y.p.roof); two((s) => { g.tube([-31, s * 2, d(-31)], [-33.6, s * 2.6, d(-31) + 2.6], 0.16, 0.12, y.p.steel, 6); g.tube([-27, s * 1.6, d(-27) + 0.7], [-23.4, s * 1.6, d(-27) + 0.7], 0.42, 0.3, hex(0xb5452f), 10); g.tube([-29.6, s * 0.7, d(-29) + 0.5], [-26.6, s * 0.7, d(-29) + 0.5], 0.32, 0.22, hex(0xc9b34a), 10); }); vents(y, [3, -9], 1.7, z + 2.4, 0.34); rafts(y, [-10], 3.4, z + 0.3); return finish(y, [3.8, 16, 1.5], { water: 27 });
}
function konigsberg(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Germany', side: KM, rake: [2, 2.4] }), z = d(0), zf = d(34); y.tier(-28, 24, 4.8, 4.4, z, z + 2.6, { ch: 1.2 }); y.tier(22, 44, 4.6, 3.6, zf, zf + 2.6, { ch: 1.2 }); const t = bridge(y, 26, 39, 3.8, zf + 2.6, 2, 2.5); y.director(36, 0, t - 0.4, t + 2.2, 1.3, 3.4); g.tube([27, 0, t - 2], [27, 0, 36], 0.6, 0.2, p.steel, 9); g.cyl(27, 0, 22, 23.6, 1.8, 1.8, p.steel, p.roof); y.director(27, 0, 23.6, 25.6, 1, 2.6); y.funnel(14, z + 2.4, 21.5, 2.6, 1.9, 0.6, 1.4); y.funnel(-4, z + 2.4, 21, 2.4, 1.9, 0.6, 1.4);
  y.catapult(5, 0, z + 3.6, 14, 0.4); y.crane(-10, 2.4, z + 2.4, 5, -3, 6, z + 10); y.tier(-26, -14, 3.4, 3.6, z + 2.6, z + 5.2, { ch: 0.9 }); y.director(-22, 0, z + 5, z + 7.8, 1.2, 3); pole(y, -16, z + 5, 30); two((s) => { y.light(18, s * 3, z + 3); y.light(-9, s * 3, z + 3); }); boats(y, [0], 5.6, z + 2.6, 8); vents(y, [10, -8], 2.6, z + 2.6, 0.44); rafts(y, [44, -62], 4.4, z + 0.6); return finish(y, [-84, 10, 2.8], { water: 66 });
}
function akizuki(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Japan', side: IJN, rake: [4, 2] }), z = d(0), zf = d(30); y.tier(22, 41, 3.8, 3, zf, zf + 2.4, { ch: 1.2 }); const t = bridge(y, 23, 32, 3.1, zf + 2.4, 2, 2.4); g.cyl(27, 0, t - 0.4, t + 1.4, 1.4, 1.3, p.steel, p.roof); y.director(27, 0, t + 1.2, t + 3.2, 1.2, 2.4); y.tier(-24, 12, 2.8, 2.8, z, z + 2.5, { ch: 0.8 });
  // Two boiler uptakes trunked into one raked funnel.
  g.prism(quad(8, 0, 6, 1.5), z + 2.4, 9, p.steel, p.roof, K.STEEL, quad(6.4, 0, 3.2, 1.4)); y.funnel(6.4, 8.8, 15.4, 2.6, 1.4, 0.9, 1.2); y.mast(18, z, 29, [[23, 2.6]], 2); mattress(y, 18, 24, 1.8, 2.2); pole(y, -20, z + 2.4, 21, 2); y.tier(-28, -21, 2.6, 2.6, z, z + 2.6, { ch: 0.7 }); g.cyl(-24, 0, z + 2.5, z + 4.6, 1.2, 1.1, p.steel, p.roof); boats(y, [13], 4, z + 0.8, 7); y.light(-9, 0, z + 2.6); rafts(y, [-15, 19], 3.6, z + 0.4); vents(y, [13, -12], 1.9, z + 2.5, 0.4); return finish(y, [-20.6, 16, 1.8], { water: 54 });
}
function mogami(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Japan', side: IJN, deck: hex(0x6b5145), kind: K.CANVAS, rake: [4, 2.4] }), z = d(0); y.tier(-38, 36, 6.4, 5.2, z, z + 2.7, { ch: 1.8 }); y.tier(18, 37, 4.8, 4, z + 2.7, z + 5.4, { ch: 1.4 }); const t = bridge(y, 21, 34, 4, z + 5.4, 2, 2.5); y.director(30.6, 0, t - 0.4, t + 2, 1.2, 3); y.director(25.4, 0, t - 0.4, t + 3.2, 1.4, 4.4); y.mast(17.6, z + 2.6, 38, [[31, 3.4], [26, 2]], 3);
  // Big raked forefunnel with the after uptake led into it.
  g.prism(quad(4, 0, 8.4, 2.4), z + 2.5, 13, p.steel, p.roof, K.STEEL, quad(5, 0, 5.6, 2.2)); y.funnel(8, 12.6, 22, 2.6, 2.1, 1.4, 1.5); y.funnel(2, 12.6, 20.6, 1.7, 1.5, 1.2, 1); y.tier(-42, -30, 3.6, 3.8, z + 2.7, z + 5.4, { ch: 1 }); y.director(-36, 0, z + 5.2, z + 8, 1.3, 3.6); y.mast(-15, z + 2.6, 34, [[27, 3]], 2.4); two((s) => { y.catapult(-26, s * 6, z + 3.2, 17, s * 0.2); y.light(-9, s * 3, z + 5); y.light(-12, s * 3, z + 5); }); y.crane(-17, 0, z + 2.6, 6, -27, 3, z + 11); boats(y, [-3], 6.6, z + 2.7, 9); vents(y, [14, -8], 3, z + 2.7); rafts(y, [40, -48], 6, z + 0.3); return finish(y, [-16, 27, 2.8], { water: 82 });
}

// ---- Cold War ----------------------------------------------------------------------------
function littlerock(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'usn80', side: USN8, deck: USD8, kind: K.DECK, rake: [4, 3] }), z = d(0); y.tier(-52, 36, 8, 6.6, z, z + 2.6, { ch: 1.8 }); y.tier(8, 38, 6.4, 5, d(26) + 0.2, d(26) + 5.2, { ch: 1.6 }); const t = bridge(y, 18, 35, 4.8, d(26) + 5.2, 2, 2.6); mk34(y, 22, t, 1.4); mk37(y, 31, t - 2.6, 0.8); for (const x of [8, -9]) { y.funnel(x, z + 2.4, 23, 2.6, 1.8, 0.4, 1.2); y.tier(x - 3.6, x + 3.6, 3.4, 3.4, z + 2.6, z + 5.4, { ch: 0.8 }); }
  lattice(y, 14.6, 0, z + 5, 34, 3, 1.4, 6); y.mast(14.6, 33, 48, [[40, 4], [36, 5]], 0); panel(y, 16, 0, 34.6, 7, 3.6, 0.15, 0.3); lattice(y, -1.6, 0, z + 2.6, 32, 2.8, 1.3, 6); g.cyl(-1.6, 0, 32, 32.6, 2.6, 2.6, p.steel, p.roof); panel(y, -1.6, 0, 33.2, 8, 3, 0.2, 0.8); lattice(y, -25, 0, z + 2.6, 28, 2.6, 1.3, 5); panel(y, -25, 0, 29, 6, 5.4, 0.25, 0.1);
  // The two Talos guidance radars and the long missile house.
  for (const x of [-34, -42]) { g.cyl(x, 0, z + 2.4, z + 8 - (x < -38 ? 2.4 : 0), 1.9, 1.7, p.steel, p.roof); dish(y, x, 0, z + 8 - (x < -38 ? 2.4 : 0), 2, Math.PI, 1.2); } y.tier(-60, -46, 6.4, 6.4, d(-52), d(-52) + 3.6, { ch: 1 }); two((s) => { boats(y, [], 0, 0); y.boat(1, s * 7.2, z + 2.9, 8.6, 2.6); crt(y, -14, s * 5, z + 2.6); whip(y, -30, s * 6, z + 2.6, 9); }); heliDeck(y, -84, d(-84) + 0.05, 5); digits(g, '4', 84, 0, d(84) + 0.1, 3, WHITE); vents(y, [3, -16], 3, z + 2.6); return finish(y, [-26, 24, 2.6], { water: 74, keep: [[-84, 0, 8]] });
}
function soviet(c: ShipClass, o: { fore: [number, number, number, number]; funnels: number[]; towers: [number, number][]; guide: [number, number, number][]; aft: [number, number, number, number]; deck?: boolean; heli?: number; num: string }) {
  const { y, g, p, d } = lay(c, { paint: 'ussr', side: SOV, deck: SOVD, rake: [6, 1.2] }), z = d(0), [f0, f1, fw, fh] = o.fore, [a0, a1, aw, ah] = o.aft; y.tier(a0, f1, fw * 1.1, fw * 0.95, z, z + 2.7, { ch: 1.2 }); y.tier(f0, f1 - 1, fw, fw * 0.82, z + 2.7, z + fh, { ch: 1.1 }); windows(y, f1 - 9, f1 - 1, fw * 0.82, z + fh - 1.6); y.tier(a0, a1, aw, aw, z + 2.7, z + ah, { ch: 0.8 });
  for (const x of o.funnels) { stackGT(y, x, 0, z + 2.5, z + 9.4, fw * 0.66, fw * 0.5, 2); } for (const [x, h] of o.towers) { lattice(y, x, 0, z + 2.6, z + h, 2.4, 1.1, 5); panel(y, x, 0, z + h + 0.7, 6.4, 2.8, 0.2, x > 0 ? 0.2 : 0.7); y.mast(x - 1.2, z + h - 1, z + h + 9, [[z + h + 5, 2.6]], 0); }
  for (const [x, h, r] of o.guide) { g.cyl(x, 0, z + 2.6, z + h, r * 0.9, r * 0.75, p.steel, p.roof); dish(y, x, 0, z + h, r, x > 0 ? 0 : Math.PI, 0.9); two((s) => dish(y, x + (x > 0 ? 0.8 : -0.8), s * r * 0.9, z + h - 0.6, r * 0.5, x > 0 ? 0 : Math.PI, 0.6)); }
  if (o.heli) { heliDeck(y, o.heli, d(o.heli) + 0.05, 5.4, GOLD); net(y, o.heli - 8, o.heli + 8, d(o.heli)); } two((s) => { y.boat((o.funnels[0] + (o.funnels[1] ?? o.funnels[0] - 8)) / 2, s * fw * 1.2, z + 1, 8, 2.4); crt(y, f0 + 2, s * fw * 0.8, z + fh); whip(y, f0 + 5, s * fw * 0.86, z + fh, 9); y.light(f1 - 3, s * fw * 0.7, z + fh); g.box(a0 + 4, s * aw * 0.6, z + ah, 1.6, 1.4, 1.6, p.steel, p.roof); }); rafts(y, [a1 + 2, f0 - 2], fw * 0.95, z + 2.8); digits(g, o.num, c.L * 0.33, 0, d(c.L * 0.33) + 0.1, 2.2, WHITE); return finish(y, [o.towers[o.towers.length - 1][0] - 1.4, z + 13, 2.3], { water: c.L * 0.41, keep: o.heli ? [[o.heli, 0, 8]] : [] });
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
  barham: e(barham, 'Britain', [[15, 0, 28], [1, 0, 28]]), bayern: e(bayern, 'HSF', [[13.5, 0, 25.6], [-1.5, 0, 25.6]]), gneisenau14: e(gneisenau14, 'HSF', [[14.5, 0, 24.5], [5.5, 0, 24.5], [-3.5, 0, 24.5], [-12.5, 0, 24.5]]), emden: e(emden, 'HSF', [[16, 0, 19.4], [7.5, 0, 19.4], [-1, 0, 19.4]]), bremse: e(bremse, 'HSF', [[23, 0, 20.4], [15, 0, 20.4], [6.5, 0, 20.4]]),
  southdakota: e(southdakota, 'USA', [[3, 0, 28.4]]), rodney: e(rodney, 'Britain', [[-22, 0, 30]]), brooklyn: e(brooklyn, 'USA', [[6, 0, 24], [-5.5, 0, 24]]), buckley: e(buckley, 'USA', [[7.6, 0, 14.2]]), lochfada: e(lochfada, 'Britain', [[-1.5, 0, 14.6]]), abdiel: e(abdiel, 'Britain', [[12.4, 0, 18.4], [2, 0, 18.4], [-8.6, 0, 18.4]]), algerine: e(algerine, 'Britain', [[-0.8, 0, 12.4]]),
  konigsberg: e(konigsberg, 'Germany', [[13.4, 0, 22.6], [-4.6, 0, 22]]), akizuki: e(akizuki, 'Japan', [[5.5, 0, 16.4]]), mogami: e(mogami, 'Japan', [[6.6, 0, 23.4], [0.8, 0, 21.6]]),
  littlerock: e(littlerock, 'usn80', [[7.6, 0, 24], [-9.4, 0, 24]]), leahy: e(leahy, 'usn80', [[4.4, 3.2, 21.6], [4.4, -3.2, 21.6], [-20.4, 3.2, 21.6], [-20.4, -3.2, 21.6]]), antrim: e(antrim, 'rn80', [[11.8, 0, 18.7], [-13.4, 0, 16.7]]), leander: e(leander, 'rn80', [[-3.4, 0, 17]]), kashin: e(kashin, 'ussr', [[4.6, 3.4, 14], [4.6, -3.4, 14], [-27.4, 3.4, 12.2], [-27.4, -3.4, 12.2]]), kronstadt: e(kronstadt, 'ussr', [[-12.6, 0, 18]]), grisha: e(grisha, 'ussr', [[-6, 0, 9.8]]), avenger: e(avenger, 'usn80', [[-5.3, 0, 14.4]]),
  zumwalt: e(zumwalt, 'usn80', [[-14, 0, 24.8]]),
};
