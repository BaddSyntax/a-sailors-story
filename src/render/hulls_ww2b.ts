import { K, hex, shade } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DK, GLASS, LINO, boats, bridge, finish, lay, quad, rafts, two, vents } from './kit.ts';
import type { Entry } from './kit.ts';
import { kingfisher } from './yard.ts';
import type { Yard } from './yard.ts';

const USN = hex(0x5e6d7c), USDECK = hex(0x46545f), KM = hex(0x8d9496), RN = hex(0x737f84), IJN = hex(0x62696c);
const box = (y: Yard, x: number, yy: number, z: number, l: number, w: number, h: number) => y.g.box(x, yy, z, l, w, h, y.p.steel, shade(y.p.roof, 1.1));
/** Radar aerial: a mattress of rods on the mast. */
export const mattress = (y: Yard, x: number, z: number, w: number, h: number) => { y.turn('search', x, 0, z, w, () => { const g = y.g, c = shade(y.p.steel, 0.8); g.box(x, 0, z, 0.12, w, 0.1, c, c); g.box(x, 0, z + h, 0.12, w, 0.1, c, c); for (let i = 0; i <= 6; i++) g.box(x, -w / 2 + (w * i) / 6, z, 0.1, 0.1, h, c, c); g.box(x + 0.1, 0, z, 0.04, w, h, shade(c, 0.8), c, K.GRATE); }); };
/** Mk 37 director with its radar. */
export const mk37 = (y: Yard, x: number, z: number, up = 1.6) => { const p = y.p; y.g.cyl(x, 0, z, z + up, 1.5, 1.5, p.steel, p.roof); y.turn('track', x, 0, z + up, 2, () => { const g = y.g; g.box(x, 0, z + up, 3.2, 3.4, 2, p.steel, shade(p.roof, 1.1)); g.tube([x - 0.3, -2.7, z + up + 1.2], [x - 0.3, 2.7, z + up + 1.2], 0.25, 0.25, p.steel, 7); g.box(x + 0.5, 0, z + up + 2.1, 0.35, 2.6, 1.3, shade(p.steel, 0.8), p.roof, K.GRATE); }); };
export const mk34 = (y: Yard, x: number, z: number, up: number) => { const p = y.p; y.g.cyl(x, 0, z, z + up, 1.3, 1.2, p.steel, p.roof); y.turn('track', x, 0, z + up, 2, () => { const g = y.g; g.box(x, 0, z + up, 2.6, 2.8, 1.7, p.steel, p.roof); g.tube([x, -3.4, z + up + 0.8], [x, 3.4, z + up + 0.8], 0.3, 0.3, p.steel, 7); g.box(x + 0.4, 0, z + up + 1.7, 0.6, 3.2, 0.7, shade(p.steel, 0.85), p.roof, K.GRATE); }); };
function planes(y: Yard, x: number, z: number, w: number, crane: number) { two((s) => { y.catapult(x, s * w, z + 1, 18, s > 0 ? 0.08 : -0.08); y.g.add(kingfisher(hex(0x3c526b), hex(0xb9bfc2)), x - 1, s * w, z + 3.2); }); y.crane(crane, 0, z, 6, crane - 8, 3, z + 9); }

function washington(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'USA', side: USN, deck: USDECK, kind: K.TEAK, rake: [6, 5] }), z = d(0);
  y.tier(-33, 28, 11.8, 10, z, z + 2.6, { ch: 3 }); y.tier(-25, 27, 9.8, 7.6, z + 2.6, z + 5.2, { ch: 2.4 }); const t = bridge(y, 17, 27.5, 5.4, z + 5.2, 2); g.cyl(24, 0, z + 5, t + 2.4, 2.4, 2.2, p.steel, p.roof); mk37(y, 25, t + 1.2, 0.8);
  g.cyl(18.5, 0, t, 31, 2.6, 2.1, p.steel, p.roof, K.STEEL, 1, 20); g.cyl(18.5, 0, 27.4, 28.6, 3.4, 3.4, p.steel, p.roof); mk34(y, 18.5, 31, 0.8); y.mast(15.6, 30, 45, [[39, 3.4]], 0); mattress(y, 15.6, 36, 5.4, 2.4);
  y.funnel(9, z + 5, 27.5, 3.1, 2.5, 0.6, 1.4); y.funnel(-6, z + 5, 27.5, 3.1, 2.5, 0.6, 1.4); y.tier(-31, -14, 4.6, 5, z + 5.2, z + 8, { ch: 1.3 }); mk34(y, -20.5, z + 8, 2.4); mk37(y, -27, z + 8, 0.4); two((s) => { const q = s * 8.6; g.cyl(4.5, q, z + 5.2, z + 9, 1.3, 1.2, p.steel, p.roof); g.box(4.5, q, z + 9, 2.8, 2.8, 1.8, p.steel, p.roof); y.light(-12, s * 3.2, z + 9.6); }); y.mast(-14, z + 5, 40, [[34, 3]], 2);
  planes(y, -96, d(-96), 8.4, -107); rafts(y, [50, 53, -45, -48, -51], 9.6, z + 0.2); vents(y, [14, -2, -11], 3.6, z + 5.2); return finish(y, [-15, 36, 3], { water: 76 });
}
export function cruiserUS(c: ShipClass, o: { b0: number; b1: number; f: number[]; aft: number; w: number; hi: number; low?: boolean }) {
  const { y, g, d } = lay(c, { paint: 'USA', side: USN, deck: USDECK, kind: K.DECK, rake: [4, 3] }), z = d(0), w = o.w;
  y.tier(o.aft - 8, o.b1 + 3, w * 0.86, w * 0.7, z, z + 2.5, { ch: 2 }); y.tier(o.b0 - 4, o.b1 + 2, w * 0.66, w * 0.5, z + 2.5, z + 5.1, { ch: 1.6 }); const t = bridge(y, o.b0, o.b1 - 1, w * 0.46, z + 5.1, 2, 2.5); mk34(y, o.b0 + 4, t, 2.2); mk37(y, o.b1 - 3.4, t - 2.5, 0.8);
  y.mast(o.b0 + 0.6, t, 39, [[33, 3.2]], 1.8); mattress(y, o.b0 + 0.6, 34.6, 4.4, 1.9); for (const x of o.f) { y.tier(x - 3.4, x + 3.4, w * 0.42, w * 0.42, z + 2.5, z + 5, { ch: 1 }); y.funnel(x, z + 4.8, o.hi, 2.5, 1.7, 0.4, 1.1); two((s) => y.light(x - 4.4, s * 2.6, z + 6.4)); }
  y.tier(o.aft - 5, o.aft + 6, w * 0.44, w * 0.44, z + 2.5, z + 5, { ch: 1.1 }); mk34(y, o.aft + 1, z + 5, 1.6); mk37(y, o.aft - 3.2, z + 5, 0.2); y.mast(o.aft + 5, z + 5, 34, [[28, 2.6]], 0); g.box(o.f[1] - 6, 0, z + 2.5, 2.4, w * 0.6, 1.4, y.p.steel, y.p.roof); vents(y, [o.f[0] - 4.8], 2.8, z + 2.5);
  rafts(y, [o.b1 + 6, -c.L * 0.33], w * 0.7, z + 0.1); boats(y, [o.f[1] - 3], w * 0.72, z + 2.5, 8); if (!o.low) planes(y, -c.L * 0.42, d(-c.L * 0.42), w * 0.55, -c.L * 0.47); else { two((s) => { y.catapult(-9, s * 5.4, z + 3.2, 17, s * 0.3); y.g.add(kingfisher(hex(0x3c526b), hex(0xb9bfc2)), -9, s * 5.4, z + 5.6); }); y.tier(-26, -18, 6.4, 6.4, z, z + 6, { ch: 0.8 }); y.crane(-15, 0, z + 2.4, 7, -9, 6, z + 11); }
  return finish(y, [o.aft + 4.4, 30, 2.6], { water: c.L * 0.36 });
}
const baltimore = (c: ShipClass) => cruiserUS(c, { b0: 14, b1: 29, f: [9, -6], aft: -28, w: 9.8, hi: 24 }), cleveland = (c: ShipClass) => cruiserUS(c, { b0: 11, b1: 27, f: [7.5, -6.5], aft: -20, w: 9, hi: 23 });
const sanfrancisco = (c: ShipClass) => cruiserUS(c, { b0: 15, b1: 28, f: [9.5, -1.5], aft: -30, w: 8.4, hi: 22, low: true });
function sumner(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'USA', side: USN, deck: USDECK, rake: [2.4, 1.6] }), z = d(0);
  y.tier(15, 34, 4.6, 3.6, d(24), d(24) + 2.5, { ch: 1.2 }); y.tier(-30, 15, 3, 3.2, z, z + 2.5, { ch: 1 }); const t = bridge(y, 16.5, 25.5, 3.4, d(24) + 2.5, 1, 2.5); mk37(y, 22.6, t, 0.8); y.mast(15.4, z + 2.4, 29, [[24, 2.6]], 2); mattress(y, 15.4, 25.4, 3, 1.3);
  y.funnel(9.8, z + 2.4, 15, 2.1, 1.35, 0.7, 0.9); y.funnel(-9.6, z + 2.4, 14.6, 2.1, 1.35, 0.7, 0.9); y.tier(-28, -21, 3.2, 3.2, z + 2.5, z + 4.9, { ch: 0.8 }); g.cyl(-23.6, 0, z + 4.9, z + 6.6, 0.9, 0.8, y.p.steel, y.p.roof); y.light(-23.6, 0, z + 6.6); boats(y, [5.6], 3.9, z + 2.4, 6.6); rafts(y, [12, -26], 3.9, z + 0.2); vents(y, [3.4, -13.6], 2, z + 2.5, 0.4); return finish(y, [14, 22, 2], { water: 46 });
}
const turm = (y: Yard, x: number, z: number, top: number, w: number, dir: number) => { const g = y.g, p = y.p; g.prism(quad(x, 0, w, w * 0.92), z, top, p.steel, p.roof, K.STEEL, quad(x, 0, w * 0.72, w * 0.66)); for (const f of [0.35, 0.62, 0.86]) { const zz = z + (top - z) * f; g.box(x + 0.6, 0, zz, w * 2.1, w * 2.5, 0.28, p.steel, p.roof, K.GRATE); g.box(x + w * 0.9, 0, zz + 0.9, 0.1, w * 1.2, 0.7, GLASS, GLASS, K.DARK); } y.director(x, 0, top, top + 2.8, w * 0.52, dir); g.box(x + 0.4, 0, top + 2.8, 0.5, 4.2, 1.6, shade(p.steel, 0.8), p.roof, K.GRATE); };
const ballDir = (y: Yard, x: number, yy: number, z: number) => { y.g.cyl(x, yy, z, z + 1.6, 1.1, 1, y.p.steel, y.p.roof); y.g.cyl(x, yy, z + 1.6, z + 3.4, 1.6, 1.1, y.p.steel, shade(y.p.roof, 1.2)); };
function arado(y: Yard, x: number, z: number, rot: number) { y.catapult(x, 0, z, 16, rot); }
function scharnhorst(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Germany', side: KM, rake: [7, 3] }), z = d(0);
  y.tier(-46, 41, 10.4, 7, z, z + 2.8, { ch: 3.4, deck: true }); y.tier(18, 40, 6.6, 5, z + 2.8, z + 5.8, { ch: 1.6 }); const t = bridge(y, 25, 38, 5, z + 5.8, 2); y.director(35.4, 0, t, t + 2.4, 1.5, 3); turm(y, 25, z + 5.6, 30, 3, 5.2); y.mast(22.6, 27, 40, [[35, 3]], 0); two((s) => { ballDir(y, 18.6, s * 4.8, z + 5.8); ballDir(y, -26, s * 5.4, z + 2.8); });
  y.funnel(8, z + 2.6, 27, 4.4, 3, 0.8, 2); g.cyl(8, 0, z + 2.6, 18, 5, 3.6, y.p.steel, y.p.roof); two((s) => { y.light(12.6, s * 4, 19); y.light(3, s * 4, 19); }); y.tier(-22, -10, 5, 5, z + 2.8, z + 8.4, { ch: 0.8 }); arado(y, -16, z + 8.6, 0.25); y.crane(-8, 4.6, z + 2.8, 6, -15, 8, z + 11); y.tier(-41, -30, 4.6, 4.6, z + 2.8, z + 5.6, { ch: 1 }); y.director(-35, 0, z + 5.4, z + 9, 1.6, 5); g.tube([-25, 0, z + 2.8], [-25, 0, 41], 0.6, 0.22, y.p.steel, 9); two((s) => g.tube([-28.5, s * 3, z + 2.8], [-25, s * 0.4, 26], 0.3, 0.25, y.p.steel, 7)); g.tube([-25, -4, 32], [-25, 4, 32], 0.11, 0.11, y.p.steel, 5);
  boats(y, [0, -7], 8.4, z + 2.8, 10); vents(y, [14, 1.6], 4, z + 2.8); rafts(y, [44, 56], 9.4, z + 0.4); return finish(y, [-25.6, 34, 3.2], { water: 82 });
}
function prinzeugen(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Germany', side: KM, rake: [6.5, 3] }), z = d(0);
  y.tier(-40, 44, 7.4, 5, z, z + 2.7, { ch: 2.4, deck: true }); y.tier(17, 43, 5, 4, z + 2.7, z + 5.4, { ch: 1.4 }); const t = bridge(y, 27, 40, 4, z + 5.4, 2, 2.6); y.director(38, 0, t - 0.6, t + 1.8, 1.2, 2.6); turm(y, 26.5, z + 5.2, 27.5, 2.6, 4); y.mast(24.6, 25, 36, [[32, 2.6]], 0); two((s) => { ballDir(y, 17, s * 4.6, z + 2.7); ballDir(y, -24, s * 4, z + 2.7); });
  y.funnel(9, z + 2.5, 25, 3.7, 2.4, 0.8, 1.9); g.cyl(9, 0, z + 2.5, 17, 4.2, 2.9, y.p.steel, y.p.roof); two((s) => { y.light(13.2, s * 3.4, 18); y.light(4.6, s * 3.4, 18); }); arado(y, -4, z + 3.6, 1.57); y.tier(-22, -9, 5.2, 5.2, z + 2.7, z + 7.6, { ch: 0.8 }); g.tube([-17.5, 0, z + 7], [-17.5, 0, 36], 0.5, 0.2, y.p.steel, 9); g.tube([-17.5, -3.4, 29], [-17.5, 3.4, 29], 0.1, 0.1, y.p.steel, 5); y.tier(-38, -28, 3.6, 3.6, z + 2.7, z + 5.4, { ch: 0.9 }); y.director(-33, 0, z + 5.2, z + 8.4, 1.4, 4);
  y.crane(0, 5.2, z + 2.6, 5.5, -8, 8, z + 10); y.crane(0, -5.2, z + 2.6, 5.5, -8, -8, z + 10); boats(y, [21], 7, z + 2.7, 8); vents(y, [14.6, 2.8], 3.4, z + 2.7); rafts(y, [48, -46], 6.6, z + 0.2); return finish(y, [-18, 30, 2.8], { water: 78 });
}
function z39(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Germany', side: KM, rake: [4, 1.8] }), z = d(0), zf = d(30);
  y.tier(27.4, 35, 4, 3, zf, zf + 2.6, { ch: 1 }); const t = bridge(y, 27.6, 34, 3.4, zf + 2.6, 1, 2.6); y.director(30.4, 0, t, t + 2, 1.1, 2.6); y.g.box(28.4, 0, t + 2, 0.4, 3, 1.4, shade(y.p.steel, 0.8), y.p.roof, K.GRATE); y.mast(25.4, zf, 27, [[22, 2.4]], 1.8);
  for (const [x, r] of [[17, 2.3], [2.6, 2.1]]) { y.tier(x - 4.2, x + 4.6, 2.8, 2.8, z, z + 2.3, { ch: 0.8 }); y.funnel(x, z + 2.2, 15, r, 1.6, 0.6, 1); } y.tier(-38, -20, 2.8, 2.8, z, z + 2.5, { ch: 0.9 }); g.cyl(-28, 0, z + 2.5, z + 4.4, 1, 0.9, y.p.steel, y.p.roof); y.director(-28, 0, z + 4, z + 5.6, 0.9, 1.8); y.light(-8.6, 0, z + 2); box(y, -8.6, 0, z, 2, 2, 2); y.mast(-19, z + 2.4, 20, [[17, 1.8]], 0); boats(y, [11], 4.4, z, 7); vents(y, [9.4, -1.8], 2, z, 0.42); return finish(y, [-19.6, 15, 2], { water: 50 });
}
function sboat(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'SB', side: hex(0xa9aeac), boot: hex(0x6d7272), margin: 0.12, rake: [2, 0.3] }), z = d(4), S = y.p.steel, R = y.p.roof;
  y.tier(1, 7.6, 1.6, 1.3, z, z + 1.15, { ch: 0.6, rail: false }); g.cyl(3.2, 0, z + 1, z + 1.9, 1.5, 1.2, S, null); g.cyl(3.2, 0, z + 1.3, z + 1.92, 1.05, 1.05, DK, DK, K.DARK); g.box(4.6, 0, z + 1.4, 0.1, 1.3, 0.3, GLASS, GLASS, K.DARK); y.tier(-8.6, 1, 1.5, 1.6, d(-3), d(-3) + 0.7, { ch: 0.5, rail: false }); two((s) => { g.tube([-1.8, s * 2, z + 0.3], [3.6, s * 1.9, z + 0.4], 0.28, 0.28, S, 9); g.tube([10.5, s * 2, d(10)], [12.6, s * 1.2, d(11) + 0.1], 0.5, 0.4, S, 9); g.cyl(-6, s * 1, d(-6) + 0.7, d(-6) + 1.2, 0.3, 0.3, S, R); }); y.raft(-7.4, 0, d(-7) + 0.7); y.mast(1.2, z + 1, 7, [[5.6, 0.9]], 0); y.flag('Germany', 0.6, 6, 0.8); return y;
}
function warspite(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Britain', side: RN, rake: [0, 3] }), z = d(0);
  y.tier(-32, 38, 11, 7, z, z + 2.8, { ch: 3.2, deck: true }); g.prism([[20, -7], [36, -5.4], [38.4, -2.4], [38.4, 2.4], [36, 5.4], [20, 7]], z + 2.8, 23, p.steel, p.roof, K.STEEL, [[21, -6.2], [34, -4.8], [36, -2.2], [36, 2.2], [34, 4.8], [21, 6.2]]); for (const zz of [15, 18, 21]) { g.box(36.8 - (zz - 15) * 0.18, 0, zz, 0.12, 6, 0.8, GLASS, GLASS, K.DARK); two((s) => g.box(28, s * 6.55, zz, 11, 0.1, 0.7, GLASS, GLASS, K.DARK)); } y.coam([[21, -6.2], [34, -4.8], [36, -2.2], [36, 2.2], [34, 4.8], [21, 6.2]], 23, 1.1); y.director(31, 0, 23, 26.4, 1.9, 4.4); two((s) => y.director(24, s * 4.2, 23, 25.6, 1.1, 1.6));
  y.mast(20.4, 23, 42, [[35, 3.6]], 2.4); g.box(20.4, 0, 28, 2.4, 2.4, 2, p.steel, p.roof); y.funnel(7.6, z + 2.6, 27, 4.4, 2.8, 0, 1.5); two((s) => { y.light(12.4, s * 3, 18); y.light(2.8, s * 3, 18); box(y, 4, s * 6.2, z + 2.8, 9, 3.4, 5.2); }); y.tier(-15, -3, 7.6, 7.4, z + 2.8, z + 9, { ch: 0.8 }); g.box(-10, 0, z + 0.6, 2.2, 26, 1, p.steel, p.roof, K.GRATE); y.crane(-2, 6, z + 3, 7, -10, 11, z + 12); y.crane(-2, -6, z + 3, 7, -10, -11, z + 12);
  y.tier(-31, -20, 4.6, 4.6, z + 2.8, z + 5.6, { ch: 1 }); y.director(-27, 0, z + 5.4, z + 8.6, 1.6, 3); y.mast(-19, z + 2.8, 36, [[30, 3]], 3); boats(y, [-20], 8.8, z + 2.8, 9); boats(y, [-26], 7.6, z + 2.8, 9); rafts(y, [40, 43], 8.4, z + 0.3); vents(y, [15, 0.4], 3.6, z + 2.8); return finish(y, [-20, 30, 3.2], { water: 74 });
}
function belfast(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Britain', side: RN, deck: hex(0x4b5357), kind: K.DECK, rake: [4, 2.4] }), z = d(0);
  y.tier(8, 38, 6.6, 4.8, z, z + 2.6, { ch: 1.6 }); const t = bridge(y, 25.6, 36, 4.6, z + 2.6, 3, 2.6); y.director(31.6, 0, t, t + 2.6, 1.5, 3); two((s) => y.director(27.6, s * 3, t, t + 1.9, 0.9, 1.2)); y.tier(12, 24, 6.4, 6.6, z + 2.6, z + 7.4, { ch: 0.8 }); y.mast(22.4, z + 7, 38, [[32, 3]], 3); g.box(22.4, 0, 27, 1.8, 1.8, 1.6, p.steel, p.roof);
  y.tier(-28, 8, 4.4, 5, z, z + 2.6, { ch: 1.4 }); y.funnel(15.4, z + 7.2, 24, 2.7, 1.9, 0, 1.1); y.funnel(-9, z + 2.4, 23, 2.7, 1.9, 0, 1.1); y.mast(-15.6, z + 2.6, 34, [[28, 2.6]], 2.6); y.tier(-29, -21, 3.6, 3.6, z + 2.6, z + 5.2, { ch: 1 }); y.director(-26, 0, z + 5, z + 7.6, 1.4, 2.6); y.crane(1.6, 5.4, z, 6, 7, 8, z + 8); y.crane(1.6, -5.4, z, 6, 7, -8, z + 8); boats(y, [-15.4], 7.4, z + 0.4, 8); vents(y, [2, -3.6], 2.8, z + 2.6); rafts(y, [40, -24], 6.6, z + 0.2); return finish(y, [-16.4, 28, 2.6], { water: 68 });
}
function cossack(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Britain', side: RN, rake: [2.6, 1.6] }), z = d(0), zf = d(26);
  y.tier(18.6, 36, 3.6, 2.6, zf, zf + 2.3, { ch: 1 }); const t = bridge(y, 21, 28.6, 3.2, zf + 2.3, 1, 2.4); y.director(24.6, 0, t, t + 2, 1, 1.8); y.director(22, 0, t, t + 1.6, 0.8, 1.2); y.mast(18.4, zf, 26, [[21, 2.6]], 2.2);
  y.tier(5.6, 15, 2.6, 2.6, z, z + 1.8, { ch: 0.8 }); y.funnel(11.4, z + 1.6, 14.4, 2.1, 1.5, 0.5, 0.9); y.tier(-5.4, 1.4, 2.4, 2.4, z, z + 1.6, { ch: 0.7 }); y.funnel(-2, z + 1.4, 12.6, 1.6, 1.3, 0.4, 0.8); y.tier(-33.4, -18, 2.6, 2.8, z, z + 2.5, { ch: 0.9 }); y.mast(-17.4, z + 2, 17, [[14, 1.6]], 0); box(y, -6.8, 0, z, 1.6, 1.6, 1.8); y.light(-6.8, 0, z + 1.8);
  g.box(6.2, 0, z + 1.8, 0.8, 0.8, 1, y.p.steel, y.p.roof); boats(y, [14, 7], 4, z + 0.2, 6.6); vents(y, [4, -4.6], 1.8, z, 0.4); rafts(y, [18, -20], 3.6, z + 0.2); return finish(y, [-18, 13, 1.8], { water: 47 });
}
function bluebell(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Britain', side: hex(0xb8c0bf), rake: [1.6, 1.8] }), z = d(-4), zf = d(12);
  g.cyl(16.5, 0, zf - 0.4, zf + 1.9, 2.2, 2.3, p.steel, p.roof); y.tier(5, 13, 3.4, 2.8, zf, zf + 2.4, { ch: 0.9 }); const t = bridge(y, 6, 12, 3, zf + 2.4, 1, 2.3); box(y, 8.6, 0, t, 2, 1.8, 1.4); g.cyl(7, 0, t, t + 2.9, 0.75, 0.75, hex(0xb9c2c2), p.roof, K.STEEL, 1, 14); y.mast(4.2, zf, 19, [[15, 1.8]], 0);
  y.tier(-13, 4, 2.8, 3, z, z + 2.4, { ch: 0.9 }); y.funnel(0.4, z + 2.3, 12.4, 1.35, 1.2, 0.3, 0.7); two((s) => { g.tube([-3 , s * 1.9, z + 2.4], [-3, s * 1.9, z + 4.4], 0.4, 0.4, p.steel, 8); g.tube([-3, s * 1.9, z + 4.4], [-2.2, s * 1.9, z + 4.9], 0.55, 0.75, p.steel, 9); }); g.box(-6.4, 0, z + 2.4, 4.6, 2.6, 0.8, p.steel, hex(0x6a7170)); g.cyl(-11.5, 0, z + 2, z + 2.95, 1.7, 1.8, p.steel, p.roof); boats(y, [-2], 3.9, z + 1.2, 5.6); y.raft(-15.6, 0, z + 0.1); return finish(y, [-29, 5.4, 1.5], { n: 16 });
}
/** Pagoda: a tower of shrinking platforms wrapped round the old tripod. */
function pagoda(y: Yard, x: number, z: number, top: number, w: number, l: number) { const g = y.g, p = y.p, n = Math.round((top - z) / 2.5); for (let i = 0; i < n; i++) { const k = 1 - 0.5 * (i / n), zz = z + i * 2.5, dx = i > n * 0.55 ? 0.7 : 0; g.prism(quad(x + dx, 0, l * k * 0.8, w * k * 0.74), zz, zz + 2.5, p.steel, p.roof, K.STEEL); g.box(x + dx + 0.3, 0, zz + 2.3, l * k * 2 , w * k * 2, 0.22, p.steel, p.roof, K.GRATE); g.box(x + dx + l * k * 0.81, 0, zz + 1, 0.08, w * k * 1.1, 0.7, GLASS, GLASS, K.DARK); if (i % 2) two((s) => y.light(x + dx - l * k * 0.4, s * w * k * 0.86, zz)); } y.director(x + 0.7, 0, z + n * 2.5, z + n * 2.5 + 3, 1.7, 5); two((s) => g.tube([x - l * 1.1, s * w * 0.8, z], [x, s * 0.6, top - 2], 0.42, 0.34, p.steel, 8)); }
function nagato(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Japan', side: IJN, deck: hex(0x8a7455), rake: [5, 4] }), z = d(0);
  y.tier(-30, 46, 13, 8, z, z + 2.6, { ch: 4.4, deck: true }); y.tier(-26, 42, 9.6, 6, z + 2.6, z + 5.2, { ch: 3 }); y.tier(28, 42, 5.4, 4.6, z + 5.2, z + 8, { ch: 1.4 }); g.cyl(41, 0, z + 5, z + 10.6, 2.6, 2.4, y.p.steel, y.p.roof); pagoda(y, 32, z + 8, 40, 5.6, 5); y.mast(30, 40, 48, [[44, 2.6]], 0);
  y.funnel(8.4, z + 5, 28, 4, 3, 1, 2); two((s) => { y.light(13.4, s * 4.4, 21); y.light(3.6, s * 4.4, 21); }); y.mast(-17, z + 5, 41, [[33, 3.6], [27, 2.4]], 4); y.tier(-28, -20, 4.6, 4.6, z + 5.2, z + 10, { ch: 1.2 }); y.director(-24, 0, z + 10, z + 13, 1.5, 4); y.tier(-42, -32, 5, 4.4, z, z + 2.6, { ch: 1.2 }); boats(y, [-13, -4], 6.4, z + 5.2, 11); vents(y, [14, 2.4], 4.4, z + 5.2); y.catapult(-92, 7, d(-92) + 1, 19, 0.1); y.crane(-104, 0, d(-104), 6, -96, 6, d(-104) + 9); return finish(y, [-18, 34, 3.2], { water: 88 });
}
function kirishima(c: ShipClass) {
  const { y, d } = lay(c, { paint: 'Japan', side: IJN, deck: hex(0x8a7455), rake: [4, 4] }), z = d(0);
  y.tier(-22, 49, 11.4, 7, z, z + 2.6, { ch: 4, deck: true }); y.tier(-10, 46, 8.6, 5.6, z + 2.6, z + 5.2, { ch: 2.6 }); y.tier(32, 46, 5, 4.2, z + 5.2, z + 8, { ch: 1.3 }); pagoda(y, 36, z + 8, 37, 5, 4.6); y.mast(34, 37, 46, [[42, 2.4]], 0);
  y.funnel(20, z + 5, 27, 3, 2.5, 0.3, 1.6); y.funnel(-1, z + 5, 27, 3.4, 2.6, 0.3, 1.6); two((s) => { for (const x of [13.6, 9.4]) y.light(x, s * 3.6, 19); y.g.tube([11.5, s * 3, z + 5], [11.5, s * 3, 18.8], 0.25, 0.2, y.p.steel, 6); }); y.mast(-16, z + 2.6, 40, [[32, 3.4], [26, 2.4]], 4); y.tier(-29, -20, 4.4, 4.4, z, z + 7.8, { ch: 1.2 }); y.director(-24, 0, z + 7.6, z + 10.6, 1.4, 3.6); boats(y, [-12, -4], 8, z + 2.6, 10); vents(y, [25, 5.6], 3.8, z + 5.2); y.catapult(-51.5, 8, d(-51) + 1, 18, 0); y.crane(-45, 0, d(-45), 6, -52, 6, d(-45) + 9); return finish(y, [-17, 33, 3.2], { water: 88 });
}
function atago(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Japan', side: IJN, deck: LINO, kind: K.DECK, rake: [5, 3.4] }), z = d(0);
  y.tier(-33, 46, 7.6, 5.6, z, z + 2.5, { ch: 2.4 }); y.tier(24, 46, 6, 5, z + 2.5, z + 7, { ch: 1.6 }); const t = bridge(y, 26, 44, 5.4, z + 7, 3, 2.6); y.director(36, 0, t, t + 2.8, 1.5, 4); y.director(41, 0, t - 2.6, t - 0.6, 1.1, 2.4); two((s) => y.light(30, s * 3.4, t)); y.mast(27, z + 7, 38, [[32, 3]], 2.6);
  y.tier(-32, 24, 5.4, 6, z + 2.5, z + 4.4, { ch: 1.6 }); g.tube([13.4, 0, z + 4], [11, 0, 24], 3, 2.4, y.p.steel, 20); g.tube([11.2, 0, 22.4], [11, 0, 24], 2.5, 2.45, DK, 20, K.DARK); y.funnel(1.2, z + 4.2, 22.5, 2, 1.8, 0, 1.4); two((s) => { y.light(6.4, s * 3.4, z + 9); g.cyl(6.4, s * 3.4, z + 4, z + 9, 0.7, 0.6, y.p.steel, y.p.roof); }); y.mast(-18.5, z + 4.2, 36, [[29, 3.2], [24, 2.2]], 3.6); y.tier(-34, -24, 3.6, 3.8, z + 4.4, z + 7, { ch: 1 }); y.director(-29, 0, z + 7, z + 9.6, 1.3, 3.4); two((s) => y.catapult(-15, s * 6.6, z + 5.2, 17, s * 0.12)); boats(y, [15], 6.6, z + 2.5, 8); vents(y, [18, -4], 3.4, z + 4.4); return finish(y, [-19.4, 30, 2.8], { water: 86 });
}
function yukikaze(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Japan', side: IJN, deck: LINO, rake: [3, 1.7] }), z = d(0), zf = d(28);
  y.tier(20, 33, 3.6, 2.8, zf, zf + 2.4, { ch: 1 }); const t = bridge(y, 22.6, 31, 3.3, zf + 2.4, 1, 2.4); y.director(27.4, 0, t, t + 2.1, 1, 2.4); y.mast(20.4, zf, 26, [[21.6, 2.6]], 2.4); y.funnel(14.6, zf - 0.6, 14.4, 2.1, 1.5, 1.1, 0.9); y.tier(-4.6, 0.6, 2.4, 2.4, z, z + 2.6, { ch: 0.8 }); y.funnel(-1, z + 2, 12.6, 1.6, 1.35, 0.8, 0.8); g.cyl(-4.4, 0, z, z + 2.7, 3.2, 3.2, y.p.steel, y.p.roof); y.light(-8, 0, z + 2.6); g.cyl(-8, 0, z, z + 2.6, 0.6, 0.55, y.p.steel, y.p.roof);
  two((s) => { y.tier(9.4, 14.5, 0.8, 0.8, z, z + 2.1, { y: s * 3.6, ch: 0.3, rail: false }); y.tier(-22.6, -17.6, 0.8, 0.8, z, z + 2.1, { y: s * 2.4, ch: 0.3, rail: false }); }); y.tier(-39, -24, 2.7, 2.9, z, z + 2.5, { ch: 0.9 }); y.mast(-23.4, z + 2.4, 19, [[15, 2]], 0); boats(y, [18], 4.2, z + 1.4, 6.8); vents(y, [10.4, 2], 1.7, z, 0.4); return finish(y, [-24, 14, 1.8], { water: 47 });
}
const e = (f: Entry['f'], paint: string, funnels: Entry['funnels']): Entry => ({ f, paint, funnels });
export const HULLS_WW2B: Record<string, Entry> = {
  washington: e(washington, 'USA', [[8.4, 0, 27.5], [-6.6, 0, 27.5]]), baltimore: e(baltimore, 'USA', [[8.6, 0, 24], [-6.4, 0, 24]]), cleveland: e(cleveland, 'USA', [[7, 0, 23], [-7, 0, 23]]), sanfrancisco: e(sanfrancisco, 'USA', [[9, 0, 22], [-2, 0, 22]]), sumner: e(sumner, 'USA', [[9, 0, 15], [-10.3, 0, 14.6]]),
  scharnhorst: e(scharnhorst, 'Germany', [[7.2, 0, 27]]), prinzeugen: e(prinzeugen, 'Germany', [[8.2, 0, 25]]), z39: e(z39, 'Germany', [[16.4, 0, 15], [2, 0, 15]]), sboat: e(sboat, 'SB', []),
  warspite: e(warspite, 'Britain', [[7.6, 0, 27]]), belfast: e(belfast, 'Britain', [[15.4, 0, 24], [-9, 0, 23]]), cossack: e(cossack, 'Britain', [[10.9, 0, 14.4], [-2.4, 0, 12.6]]), bluebell: e(bluebell, 'Britain', [[0.1, 0, 12.4]]),
  nagato: e(nagato, 'Japan', [[7.4, 0, 28]]), kirishima: e(kirishima, 'Japan', [[19.7, 0, 27], [-1.3, 0, 27]]), atago: e(atago, 'Japan', [[11, 0, 24], [1.2, 0, 22.5]]), yukikaze: e(yukikaze, 'Japan', [[13.5, 0, 14.4], [-1.8, 0, 12.6]]),
};
