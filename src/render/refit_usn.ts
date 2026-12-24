import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DK, Slip, at, disc, oct, oval, sym } from './slip.ts';
import type { Yard } from './yard.ts';
import { hullNo } from './kit_us.ts';
import { heliDeck } from './hulls_mod.ts';

/* United States Navy, 1940-45, set out from drawings: profiles and deck plans measured, then built deck by deck. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
const two = (f: (s: number) => void) => { f(1); f(-1); };
const HAZE = hex(0x8b9397), NAVY = hex(0x5e6c79), BLUE = hex(0x55626f), STAIN = hex(0x5f6a72), BOTTOM = hex(0x6e322b), TEAKB = hex(0x85776080 >> 8);
export const ARMS: Parameters<Slip['arm']>[0] = { us16_50: ['bar', 5.7], us16_45: ['bar', 6.05], us8_55: ['bar', 3.85], us12_50tr: ['bar', 4.7], us6_47: ['bar', 3.3], us5_38t: ['bar', 2.2], us5_38s: ['bar', 1.9], us5_38o: ['ring', 1.8], us5_25: ['ring', 1.5], us3_50: ['ring', 1.2], us40q: ['tub', 3], us40t: ['tub', 2.1], us11q: ['tub', 2.3], us20: ['ring', 0.45], mk15: ['bar', 1.7], mk15q: ['bar', 1.5], mk15t: ['bar', 1.5], hedgehog: ['ring', 1.7] };
/** Splinter shield round a group of 20 mm guns standing on a deck. */
export const nest = (y: Slip, pts: P2[], z: number) => { y.rail(pts, z, 1.15); };
const side = (p: P2[], s: number): P2[] => p.map(([a, b]): P2 => [a, b * s]);
const box = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/** Conning tower, pilot house, fire control tower and foremast of the last fast battleships, d metres ahead of where they stand in Iowa. */
export function tower(y: Slip, d: number, o = { air: 'sk', main: 'mk38', sec: 'mk37' }) {
  const { g, p } = y;
  // Bridge: the tall armoured conning tower with the narrow pilot house wrapped round it.
  y.house(oval(5 + d, 25.4 + d, 5.4, 4.4, 5), 13, 15.4, { win: [[1.3, 75]] }); y.house(oval(5.4 + d, 29 + d, 4.2, 3.9, 4.6), 15.4, 17.9, { win: [[1.2, 125]], over: 0 } as object); g.cyl(24.4 + d, 0, 10.9, 19.2, 3.5, 2.8, p.steel, p.roof, K.STEEL, 1, 26); y.mark(disc(24.4 + d, 0, 3.4, 2.7), 19.2); for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) y.pane(24.4 + d + Math.cos(a) * 3.53, Math.sin(a) * 2.83, 18.3, 0.7, 0.18, a, DK); g.cyl(26 + d, 0, 19.2, 20.3, 0.35, 0.3, p.steel, p.roof); g.cyl(23.2 + d, 0, 19.2, 20, 0.8, 0.8, p.steel, p.roof);
  y.plat(oct(-7.4 + d, 9.2 + d, 6.4, 5.6, 2.2), 17.2, { rail: 'open' }); y.seat(o.sec, 18.4 + d, 0, 19.3, 1.7);
  two((s) => { g.cyl(-1.2 + d, s * 6.2, 13, 19, 1.6, 1.6, p.steel, p.roof, K.DECK, 1, 18); y.fit(o.sec, -1.2 + d, s * 6.2, 19, -s * Math.PI / 2); y.lamp(-6.6 + d, s * 4.6, 18.4, 0.6); y.lamp(5.4 + d, s * 4.4, 18.2, 0.6); });
  // Fire control tower.
  g.prism(oval(2.6 + d, 10.1 + d, 2.3, 2.9, 2.9), 13, 32.4, p.steel, p.roof, K.DECK, oval(4.4 + d, 9.9 + d, 1.7, 2.3, 2.3)); y.mark(oval(4.4 + d, 9.9 + d, 1.7, 2.3, 2.3), 32.4); y.plat(oval(2 + d, 13.2 + d, 3.4, 3.2, 3.2), 24.8, { rail: 'solid' }); y.house(oval(6.4 + d, 12.6 + d, 2.9, 2.9, 2.9), 24.8, 24.9, { rail: 'none', plain: true }); y.plat(oval(2.6 + d, 13.2 + d, 2.8, 2.9, 2.9), 29.2, { rail: 'open' }); y.plat(oval(3.8 + d, 12.6 + d, 3.3, 3.1, 3.1), 32.4, { rail: 'none' });
  for (const zz of [20.8, 26.9, 30.4]) for (const a of [-0.7, 0, 0.7]) y.pane(7.3 + d + Math.cos(a) * 2.75, Math.sin(a) * 2.78, zz, 0.7, 0.5, a, DK); y.fit(o.main, 8 + d, 0, 32.4);
  // Foremast stepped on the back of the tower, topmast abaft it; mainmast on the after funnel.
  y.pole(2.8 + d, 0, 24.8, 38.4, 0.42, 0.34); two((s) => g.tube([4.6 + d, s * 1.4, 30], [2.8 + d, s * 0.2, 36.4], 0.16, 0.14, p.steel, 6)); y.plat(oct(-2.2 + d, 5.4 + d, 1.5, 1.5, 0.8), 38.5, { rail: 'open', prop: [[2.8 + d, 0.2, 36], [2.8 + d, -0.2, 36]] }); y.seat(o.air, 3.6 + d, 0, 38.9, 0.5); y.pole(-1.2 + d, 0, 38.5, 48.8, 0.16, 0.07); y.yard(-1.2 + d, 47, 1.1); y.yard(2.6 + d, 34.4, 5.6, 0.12); two((s) => g.tube([2.6 + d, s * 5, 34.4], [2.7 + d, s * 0.3, 31.6], 0.07, 0.07, p.steel, 4));
}
function iowa(c: ShipClass) {
  /* New Jersey off Vietnam: no light guns, a helicopter deck where the catapults stood, new radars, bare teak. */ const late = c.id === 'newjersey68', wood = late ? hex(0x8a7b62) : STAIN;
  const y = new Slip(c, late ? 'usn80' : 'USA', { wood }), g = y.g, p = y.p; y.deckAt = (x) => (x > 104 || (late && x < -104) ? [shade(p.roof, 0.95), K.DECK] : [wood, K.TEAK]);
  y.shell({ side: late ? HAZE : NAVY, bottom: BOTTOM, margin: 0.8, flare: 2, full: 8, stem: [[-11, 7.4], [-7, 5.4], [0, 5.6], [3, 5.2], [4.6, 4.2], [6.2, 2.5], [8.6, 0.5], [11, 0]], stern: [[-11, 15], [-3, 7], [0, 2.1], [3.6, 0.4], [6.4, 0]] });
  y.rails(-133, 131, 2.6);
  // 01 and 02 levels: a pointed tail at turret 3, the full width abreast the funnels.
  const z0 = y.z(0), z2 = 10.9; y.house(sym([[39.5, 5.6], [31, 11.6], [8.6, 11.9], [8.6, 10.4], [-33, 10.8], [-52.5, 1.6], [-53.8, 0.1]]), z0 - 0.3, z2, { ports: 3.2 });
  two((s) => { for (const [a, b] of [[-18.5, -4.5], [8.6, 16.4]] as const) { const q = side(box(a, b, 10.2, a > 0 ? 15.2 : 13.9), s); y.plat(q, 8.7, { rail: 'solid', wall: 1.1, prop: [[a + 1, s * 13, y.z(a)], [b - 1, s * 13, y.z(b)], [(a + b) / 2, s * 13, y.z(a)]] }); } });
  y.house(oct(-49.5, 27.5, 3.4, 4.6, 1.4, 2.4), z2, 13, { rail: 'none' }); y.house(oct(-27.6, -11.2, 5.4, 5.4, 1.6), z2, 13.9); y.house(oct(-5.6, 18.4, 7.4, 6.2, 2, 2.6), z2, 13);
  y.house(oct(-22.5, -16.4, 5, 5, 1), 13.9, 15.8, { rail: 'none' }); y.house(oct(-46.2, -35, 3.2, 3.2, 1), 13, 13.9, { rail: 'none', plain: true });
  // After control: the conical tower with its director and the secondary director behind.
  g.cyl(-43.4, 0, 13, 20.4, 3.4, 3, p.steel, p.roof, K.STEEL, 0.56, 24, 0); y.plat(disc(-43.4, 0, 3, 2.7), 17, { rail: 'solid', wall: 0.9 }); g.cyl(-43.4, 0, 19.8, 20.4, 2.3, 2.3, p.steel, p.roof, K.DECK, 1, 22); y.seat(late ? 'mk38_13' : 'mk38', -43.4, 0, 20.6, 1.6, Math.PI); y.house(oct(-53.6, -49, 2.3, 2.3, 0.9), z2, 13.2, { rail: 'none' }); y.seat(late ? 'mk37_25' : 'mk37', -51.3, 0, 14.4, 1.5, Math.PI);
  if (late) tower(y, 0, { air: 'sps12', main: 'mk38_13', sec: 'mk37_25' }); else tower(y, 0);
  y.stack({ x: -2.4, z0: 13, z1: 27.6, l: 4.3, w: 2.45, cap: 'cowl', capH: 3.2, bands: [0.42] }); y.stack({ x: -28.7, z0: 13, z1: 26.4, l: 4.3, w: 2.45, cap: 'cowl', capH: 3, bands: [0.42] }); y.plat(oct(-34, -23.6, 3.4, 3.4, 1.6), 23.6, { rail: 'open', grate: true }); two((s) => { y.lamp(-24.6, s * 2.6, 24.2, 0.5); y.plat(at(disc(0, 0, 1.3, 1.3, 12), -31, s * 3.1), 17, { rail: 'solid', wall: 0.9 }); y.light(-31, s * 3.1, 17); });
  if (late) { /* lattice mainmast with crossed aerials */ y.pole(-34.4, 0, 13, 47, 0.42, 0.14); two((s) => { g.tube([-34.4, s * 0.2, 36], [-31.4, s * 1.7, 24], 0.2, 0.22, p.steel, 6); }); for (const zz of [27, 30.5, 34]) y.yard(-34.4, zz, 2.2); y.yard(-34.4, 41, 3); y.yard(-34.4, 45, 3); y.fit('ulq6', 5, 4.6, 24.9); y.fit('ulq6', 5, -4.6, 24.9); } else { y.pole(-33.6, 0, 22, 36.6, 0.36, 0.14); y.legs(-33.6, 29, 3, 1.6, 23.6, 0.16); y.yard(-33.6, 33.4, 3.6); y.plat(oct(-37, -33, 0.8, 0.8, 0.3), 33.6, { rail: 'open' }); y.fit('sg', -33.6, 0, 36.6); } y.aerial(-1.6, 46, 0.9, -33.6, 33.4, 3.2);
  y.arm(ARMS); if (!late) two((s) => { for (const [x, yy, z] of [[-39.6, 2.2, 13.9], [-22, 6.9, 13.9], [-9.4, 4.4, 17.2], [14.6, 4.9, 17.9], [78, 4, y.z(78)], [-122.5, 2.6, y.z(-122)]] as const) y.seat('mk51', x, s * yy, z + 0.3, 0.7, x < -100 ? Math.PI : 0); });
  // Gun nests on the weather deck.
  two((s) => { if (!late) { nest(y, side([[31, 11.9], [38.4, 9.6], [39, 11.4], [31.4, 14]], s), y.z(34)); nest(y, side([[-51.5, 9.4], [-40.4, 13.2], [-41, 15], [-52.4, 11.2]], s), y.z(-46)); nest(y, side(box(-73, -64.6, 11, 13.4), s), y.z(-70)); } y.craft(-10.6, s * 14.9, 6.5, 8.6, 'cover'); y.rafts([20, 23], 12.6, y.z(20)); y.rafts([-24, -29, -36], 12.8, y.z(-30)); g.tube([-88, s * 5, y.z(-88) + 0.7], [-82, s * 5, y.z(-82) + 0.7], 0.5, 0.5, hex(0x8b8f8c), 10); }); if (!late) { nest(y, box(-94, -90, -6.6, 6.6), y.z(-92)); nest(y, box(95.5, 102.5, -3.4, 3.4), y.z(98)); } else { heliDeck(y, -114, y.z(-114) + 0.06, 7); two((s) => hullNo(y, '62', s * 0 + 118, 5.4, 2.6)); }
  two((s) => { if (!late) y.catapult(-113, s * 9.2, 6.9, 20.7, s * 0.25); y.cowl(41, s * 10.4, 1.4, 0.5); y.shroom(-60, s * 11, 1, 0.6); y.shroom(62, s * 8, 0.9, 0.5); }); y.crane(-132.8, 0, 6.4, 4.4, -121.6, 0, 14.8); g.tube([-132.8, 0, 6.4], [-133.6, 0, 11.4], 0.3, 0.2, p.steel, 6);
  y.breakwater(76, 6, 1.2); y.cables(105, 127.4, 1.7, 1.2, 1); y.anchor(125.5, 7.9, true, 1.25); y.dress(-128, 100, 60, [[-113, 9, 10], [-113, -9, 10]]); y.ensign(-33.6, 30.6, 3); return y;
}
/** Stern catapults, crane and the breakwater, chains and rails of a fast battleship. */
const ends = (y: Slip, cx: number, cy: number, z: number, crane: [number, number], bow: number) => { two((s) => y.catapult(cx, s * cy, z, 18, s * 0.12)); y.crane(crane[0], 0, crane[1], 4.2, crane[0] + 10.4, 0, crane[1] + 8.25); y.breakwater(bow + (bow > 72 ? 0 : 3.6), 5, 1.2); y.cables(bow + 5, bow + 27, 1.6, 1.3, 0.9); y.anchor(bow + 28, 7, true, 1.15); };
function southdakota(c: ShipClass) {
  const y = new Slip(c, 'USA', { wood: STAIN }), g = y.g, p = y.p; y.deckAt = (x) => (x > 76 ? [shade(p.roof, 0.95), K.DECK] : [STAIN, K.TEAK]); y.shell({ side: NAVY, bottom: BOTTOM, margin: 0.8, flare: 1.9, full: 10, stem: [[-10.7, 5], [-6, 2.4], [0, 2.3], [5, 1], [9.6, 0]], stern: [[-10.7, 14], [-3, 6], [0, 2.4], [3.4, 0.6], [6.4, 0]] }); y.rails(-101, 100, 2.6); const z0 = y.z(0) - 0.3;
  y.house(sym([[29, 7.4], [15, 15.1], [-17.4, 15.1], [-28.4, 8.6], [-39, 1.6]]), z0, 9.3, { ports: 3.2 }); y.house(sym([[21, 3.4], [14.6, 7.2], [6.4, 11], [-0.6, 11.2], [-1, 9.4], [-20, 9.4], [-20.4, 11.2], [-26.4, 11.2], [-29, 7], [-37.6, 1.9]]), 9.3, 12, { ports: 3 }); y.house(oct(-27.4, 17, 5.4, 5.6, 1.6), 12, 14.9, { ports: 3 });
  y.house(oct(-39, -34.4, 2, 2, 0.7), 12, 13.4, { rail: 'none', plain: true }); y.seat('mk37fd', -36.4, 0, 14, 1.6, Math.PI); g.cyl(-25.2, 0, 14.9, 18.6, 2.7, 2.3, p.steel, p.roof, K.STEEL, 0.9, 22); y.mark(disc(-25.2, 0, 2.3), 18.6); y.fit('mk40fc', -25.2, 0, 18.6, Math.PI);
  y.house(oval(1, 20, 4.4, 4, 4), 14.9, 17.8, { win: [[1.3, 110]] }); g.cyl(14.9, 0, 12, 20, 2.6, 2.3, p.steel, p.roof, K.STEEL, 1.2, 24); y.mark(disc(14.9, 0, 2.3), 20); for (const a of [-0.8, -0.4, 0, 0.4, 0.8]) y.pane(14.9 + Math.cos(a) * 3.1, Math.sin(a) * 2.75, 19, 0.6, 0.18, a, DK); y.house(oct(1.6, 13, 3.4, 3.2, 1), 17.8, 20.2, { rail: 'open' }); y.seat('mk37fd', 10.6, 0, 21.2, 1.7);
  two((s) => { g.cyl(-6.4, s * 5.6, 12, 21.4, 1.6, 1.6, p.steel, p.roof, K.STEEL, 1, 18); y.fit('mk37fd', -6.4, s * 5.6, 21.4, -s * Math.PI / 2); y.lamp(-1.6, s * 4.4, 18.6, 0.6); y.lamp(-19.4, s * 3.6, 15.6, 0.5); });
  // One broad funnel faired into the back of the tower.
  y.stack({ x: -11.6, z0: 14.9, z1: 27.6, l: 5, w: 3, cap: 'cowl', capH: 2.4, bands: [0.5, 0.8] }); y.plat(oct(-3.4, 5, 3.6, 3.8, 1.4), 22.6, { rail: 'solid' }); g.cyl(0.4, 0, 17.6, 35.4, 2.9, 2.2, p.steel, p.roof, K.STEEL, 1, 24); for (const [zz, r] of [[28, 3.9], [32, 3.3]] as const) y.plat(disc(0.4, 0, r + 0.4, r), zz, { rail: 'solid', wall: 0.95 }); y.plat(disc(0.4, 0, 3.4, 3.1), 35.4, { rail: 'open' }); y.fit('mk40fc', 0.4, 0, 35.4); for (const zz of [25, 29.6, 33.6]) for (const a of [-0.7, 0, 0.7]) y.pane(0.4 + Math.cos(a) * 2.93, Math.sin(a) * 2.23, zz, 0.7, 0.45, a, DK);
  y.pole(-4.6, 0, 22, 43, 0.38, 0.28); two((s) => g.tube([-1.6, s * 1.6, 30], [-4.4, s * 0.2, 36], 0.15, 0.12, p.steel, 6)); y.plat(oct(-7.2, -2.6, 1.3, 1.3, 0.5), 43, { rail: 'open' }); y.fit('sc2', -3.8, 0, 43); y.pole(-6.8, 0, 42.6, 50.4, 0.13, 0.06); y.yard(-4.6, 40, 4.6, 0.1); y.pole(-17.4, 0, 14.9, 40.4, 0.36, 0.12); y.legs(-17.4, 27, 0.8, 2.6, 14.9, 0.16); y.yard(-17.4, 35.4, 3.2); y.fit('sg', -17.4, 0, 40.4); y.ensign(-17.4, 31.4, 2.8, 2.6);
  y.arm(ARMS); two((s) => { nest(y, side([[26.4, 13.6], [33.4, 9.2], [33.9, 10.8], [27, 14.8]], s), y.z(30)); y.craft(-24.9, s * 11.6, 9.5, 8, 'cover'); y.rafts([18, 21], 9.4, 9.4); y.cowl(-44, s * 12, 1.4, 0.5); for (const [x, yy, z] of [[14, 6.6, 12.1], [-31.6, 2, 12.1]] as const) y.seat('mk51', x, s * yy, z + 1, 0.6); });
  ends(y, -86, 8, 7, [-100.4, 6.3], 70); y.dress(-98, 70, 44, [[-86, 8, 10], [-86, -8, 10]]); return y;
}
function washington(c: ShipClass) {
  const y = new Slip(c, 'USA', { wood: STAIN }), g = y.g, p = y.p; y.deckAt = (x) => (x > 88 ? [shade(p.roof, 0.95), K.DECK] : [STAIN, K.TEAK]); y.shell({ side: NAVY, bottom: BOTTOM, margin: 0.8, flare: 1.9, full: 9, stem: [[-10, 5], [-6, 3], [0, 2.8], [5, 1.4], [9.8, 0]], stern: [[-10, 15], [-3, 6], [0, 1.8], [3.4, 0.4], [6.2, 0]] }); y.rails(-108, 107, 2.6); const z0 = y.z(0) - 0.3;
  y.house(sym([[26.6, 8.4], [21, 11.4], [-33.4, 11.4], [-48.6, 2.4]]), z0, 9.6, { ports: 3 }); y.house(sym([[21, 2.6], [18, 5.6], [8, 7.6], [-32, 7.2], [-38, 7.8], [-44, 7.4], [-50.4, 2.4]]), 9.6, 12.4, { ports: 3 }); y.house(oct(-37, 15.6, 4.4, 5, 1.4), 12.4, 15, { ports: 3.4 });
  y.house(oct(-49.6, -42.6, 2.6, 3, 1), 12.4, 14.4, { ports: 2.6 }); y.seat('mk37', -46.6, 0, 15.2, 1.7, Math.PI); g.cyl(-39, 0, 12.4, 19.4, 2.7, 2.3, p.steel, p.roof, K.STEEL, 0.9, 22); y.mark(disc(-39, 0, 2.3), 19.4); y.fit('mk38', -39, 0, 19.4, Math.PI);
  y.house(oval(1, 20.6, 4.6, 4.2, 4.2), 12.4, 17.8, { win: [[3.9, 115]] }); g.cyl(16.4, 0, 12.4, 20.2, 2.5, 2.3, p.steel, p.roof, K.STEEL, 1.15, 24); y.mark(disc(16.4, 0, 2.2), 20.2); y.house(oct(6.4, 13.6, 2.8, 2.8, 1), 17.8, 20, { rail: 'open' }); y.seat('mk37', 11.2, 0, 21, 1.7);
  // Slender tapered tower with its two lookout galleries.
  g.cyl(3.6, 0, 15, 35, 3.2, 2, p.steel, p.roof, K.STEEL, 0.95, 24, 0.4); y.mark(disc(4, 0, 2), 35); for (const [zz, r] of [[25, 4], [28.4, 3.4], [32, 3.2]] as const) y.plat(disc(3.9, 0, r + 0.3, r), zz, { rail: 'solid', wall: 0.95 }); y.fit('mk38', 4, 0, 35); for (const zz of [22.4, 26.2, 29.8, 33.2]) for (const a of [-0.7, 0, 0.7]) { const r = 1 - (zz - 14.6) * 0.0025; y.pane(3.63 + 0.02 * (zz - 15) + Math.cos(a) * r * 3.2, Math.sin(a) * (r * 2 + 0.03), zz, 0.6, 0.45, a, DK); }
  y.pole(-1, 0, 20, 39, 0.36, 0.28); for (const zz of [28, 33]) g.tube([2.4, 0, zz], [-1, 0, zz], 0.14, 0.14, p.steel, 5); y.plat(oct(-3.4, 2, 1.4, 1.4, 0.6), 39, { rail: 'open' }); y.fit('sk', 0.2, 0, 39); y.pole(-3, 0, 39, 48, 0.13, 0.06); y.yard(-1, 36.4, 4.6, 0.1);
  for (const [x, top] of [[-16.4, 28], [-28.6, 26.6]] as const) { y.stack({ x, z0: 15, z1: top, l: 3.2, w: 2.35, cap: 'cowl', capH: 2, bands: [0.5] }); y.plat(oct(x - 4, x + 4, 3.1, 3.1, 1.4), 22.4, { rail: 'open', grate: true }); two((s) => y.lamp(x + 3.2, s * 2.2, 23, 0.45)); }
  two((s) => { g.cyl(-10.4, s * 5.2, 12.4, 20, 1.6, 1.6, p.steel, p.roof, K.STEEL, 1, 18); y.fit('mk37', -10.4, s * 5.2, 20, -s * Math.PI / 2); y.craft(-23.4, s * 6.6, 12.6, 7.2, 'cover'); y.craft(-23.4, s * 9.2, 9.8, 7.2, 'cover'); g.tube([-35.6, s * 4, 15], [-35.6, s * 4, 19], 0.35, 0.3, p.steel, 8); g.tube([-35.6, s * 4, 16], [-23.6, s * 4.4, 21.6], 0.24, 0.12, p.steel, 6); y.wire([-35.6, s * 4, 19], [-23.6, s * 4.4, 21.6], 0.05); });
  y.pole(-33.4, 0, 15, 39.6, 0.38, 0.12); y.legs(-33.4, 28, -1.6, 2.2, 15, 0.18); y.yard(-33.4, 34, 3.2); y.fit('sg', -33.4, 0, 39.6); y.ensign(-33.4, 30, 2.8); y.aerial(-0.4, 36.4, 4, -33.4, 34, 3);
  y.arm(ARMS); two((s) => { nest(y, side(box(-37, -28, 12.9, 15.4), s), y.z(-32)); nest(y, side(box(8, 24, 13, 15.3), s), y.z(16)); nest(y, side(box(-54.6, -45.8, 8.3, 10.8), s), y.z(-50)); y.rafts([-20, -14, -2], 12.4, y.z(-10)); y.cowl(38, s * 9, 1.3, 0.5); for (const [x, yy, z] of [[7.6, 6.8, 12.5], [-45, 5.6, 12.5]] as const) y.seat('mk51', x, s * yy, z + 0.8, 0.6); });
  ends(y, -88, 8.4, 6.8, [-108, 6.2], 74); y.dress(-104, 72, 46, [[-88, 8, 10], [-88, -8, 10]]); return y;
}
/** Cruisers and destroyers share their fittings; each has its own measured houses, funnels, masts and directors. */
interface Cut { deck?: V3; stem: P2[]; stern: P2[]; /** superstructure: outline, bottom, top, window row height */ h: [P2[], number, number, number?][]; /** funnels: x, foot, top, half length, half width, rake */ f: [number, number, number, number, number, number][]; /** directors: id, x, y, z, foot radius, facing */ d: [string, number, number, number, number, number][]; /** masts: x, foot, truck, leg spread, yards */ m: [number, number, number, number, [number, number][]][]; /** aerials: id, x, y, z */ a: [string, number, number, number][]; /** boats: x, y, z, length */ b: [number, number, number, number][]; lamps?: [number, number, number][]; chain: [number, number]; anchor: [number, number]; ensign: [number, number]; full?: number; ports?: [number, number, number][] }
function fit(c: ShipClass, o: Cut) {
  const y = new Slip(c, 'USA', { deck: o.deck ?? BLUE }), g = y.g, p = y.p, L = c.L, k = L > 130 ? 1 : 0.7; y.shell({ side: NAVY, bottom: BOTTOM, margin: 0.3, flare: 1.7, full: o.full ?? 7, stem: o.stem, stern: o.stern }); y.rails(-L / 2 + 1.5, L / 2 - 2, 2.2); for (const [a, b, z] of o.ports ?? []) y.scuttles(a, b, z, 2.8);
  for (const [q, a, b, w] of o.h) y.house(q, a, b, { ports: 2.6, win: w === undefined ? [] : [[w, 105]], rail: w !== undefined && b - a < 2.6 ? 'solid' : 'open' });
  for (const [x, a, b, l, w, r] of o.f) { y.stack({ x, z0: a, z1: b, l, w, rake: r, cap: 'flat', capH: 0.9 * k, bands: [0.55, 0.82], pipes: 1 }); if (L > 130) { const X = x - r * 0.5; y.plat(oct(X - l - 0.6, X + l + 0.9, w + 1.2, w + 1.2, 1), (a + b) / 2, { rail: 'open', grate: true }); two((s) => y.lamp(X + 0.4, s * (w + 0.6), (a + b) / 2 + 0.5, 0.4)); } }
  for (const [x, a, b, spread, ys] of o.m) { y.pole(x, 0, a, b, 0.34 * k, 0.12 * k); if (spread) y.legs(x, a + (b - a) * 0.72, -spread, spread * 0.7, a, 0.2 * k); for (const [z, w] of ys) y.yard(x, z, w, 0.09 * k); }
  for (const [id, x, yy, z] of o.a) { if (!o.m.some((m) => Math.abs(m[0] - x) < 0.05 && Math.abs(m[2] - z) < 0.05)) { const m = [...o.m].sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x))[0]; y.plat(oct(Math.min(m[0], x) - 0.7, Math.max(m[0], x) + 0.8, 0.8, 0.8, 0.3), z, { rail: 'none' }); } y.fit(id, x, yy, z); }
  for (const [id, x, yy, z, r, f] of o.d) y.seat(id, x, yy, z, r, f);
  y.arm(ARMS); for (const [x, yy, z, l] of o.b) two((s) => y.davit(x, s * yy, z, l, s, 'whaler')); for (const [x, yy, z] of o.lamps ?? []) two((s) => y.lamp(x, s * yy, z, 0.45)); y.cables(o.chain[0], o.chain[1], 0.9 * k, 1 * k, 0.65 * k); y.anchor(o.anchor[0], o.anchor[1], true, 0.95 * k); if (o.m.length > 1) y.aerial(o.m[0][0], o.m[0][4][0][0], o.m[0][4][0][1] * 0.8, o.m[1][0], o.m[1][4][0][0], o.m[1][4][0][1] * 0.8); y.ensign(o.ensign[0], o.ensign[1], 2 * k + 0.4, 2); return y;
}
const EN = Math.PI, CLIP: P2[] = [[-7.4, 4], [-4, 1.6], [0, 1.5], [9.6, 0]], CRST: P2[] = [[-7.4, 12], [-2, 3.4], [0, 1.4], [6.4, 0]], DCLIP: P2[] = [[-4.4, 3.4], [-2, 1.4], [0, 1.4], [6.5, 0]], DST: P2[] = [[-4.4, 9], [-1.5, 2], [0, 0.8], [3.1, 0]];
/** Hangar hatch, catapults, crane and rails on the quarterdeck. */
const fantail = (y: Slip, cx: number, cy: number, z: number, xc: number, zc: number, hatch: [number, number]) => { two((s) => y.catapult(cx, s * cy, z, 18, s * 0.02)); y.crane(xc, 0, zc, 4.2, xc + 9.6, 0, zc + 8.1); y.g.box((hatch[0] + hatch[1]) / 2, 0, y.z(cx) - 0.05, hatch[1] - hatch[0], 6.4, 0.3, y.p.steel, shade(y.p.roof, 1.1), K.DECK); };
function baltimore(c: ShipClass) {
  const y = fit(c, { stem: CLIP, stern: CRST, ports: [[60, 96, 5.4], [-98, -62, 4.6]],
    h: [[sym([[37, 4], [30, 7.4], [24, 8.6], [-34, 8.6], [-42, 7.6], [-47, 3]]), 6.3, 9.1], [sym([[33, 2.6], [27.4, 6], [9.6, 6]]), 9.1, 11.6], [oct(-13, 6, 4.6, 4.6, 1.4), 9.1, 11.8], [oct(-41, -14, 4.6, 5, 1.4), 9.1, 11.8], [oval(10.4, 26, 4.6, 4, 4), 11.6, 14.2], [oval(10.8, 25, 4.2, 3.6, 3.6), 14.2, 16.8, 1.2], [oct(11, 22.6, 3.2, 3, 1), 16.8, 19.4], [oct(-39.4, -26, 3.2, 3.4, 1), 11.8, 14.6], [oct(-31.4, -26.6, 2, 2, 0.8), 14.6, 17.8]],
    f: [[2.4, 11.8, 24, 2.9, 2.1, 1.4], [-16.4, 11.8, 22.8, 2.9, 2.1, 1.4]], d: [['mk34', 13.2, 0, 21.6, 1.6, 0], ['mk37', 20, 0, 20.4, 1.5, 0], ['mk34', -29, 0, 18.8, 1.5, EN], ['mk37', -36.6, 0, 15.8, 1.5, EN], ['mk51', 8.6, 3.6, 12.6, 0.5, 0], ['mk51', 8.6, -3.6, 12.6, 0.5, 0], ['mk51', -22.6, 4, 12.6, 0.5, EN], ['mk51', -22.6, -4, 12.6, 0.5, EN]],
    m: [[7, 11.8, 34, 3, [[30, 3.6], [25, 2]]], [-23.6, 11.8, 31, 2.8, [[27, 3], [23, 2]]]], a: [['sg', 7, 0, 34], ['sk', -23.6, 0, 31]], b: [[-1, 8.6, 9.6, 8]], chain: [80, 93], anchor: [92, 7], ensign: [-23.6, 24] }); fantail(y, -78, 6.6, 6.7, -95.4, 6.4, [-94, -82]); y.dress(-96, 78, 34, [[-78, 0, 12]]); return y;
}
function alaska(c: ShipClass) {
  const y = fit(c, { stem: [[-9.7, 7], [-6, 4.6], [0, 4], [3, 3.4], [6, 1.8], [10.8, 0]], stern: [[-9.7, 13], [-3, 6], [0, 2], [3.4, 0.5], [7.2, 0]], full: 9, ports: [[66, 112, 5.6], [-116, -66, 4.8]],
    h: [[sym([[35, 2.6], [30, 6.4], [24, 8.6], [2, 8.6], [1.4, 6], [-10.4, 6], [-11, 8], [-24, 8], [-44, 8], [-52.6, 3]]), 6.9, 9.9], [sym([[25.4, 2.6], [21, 6.4], [15.2, 6.4], [14.8, 8.5], [2, 8.5]]), 9.9, 12.6], [oct(-22.4, -9, 4.6, 4.6, 1.4), 9.9, 12.6], [sym([[-28.4, 5], [-41, 5], [-45.4, 2]]), 9.9, 12.6], [oval(3, 23.6, 5, 4.4, 4.4), 12.6, 15.2], [oval(8, 22.8, 4.6, 4.1, 4.1), 15.2, 17.8, 1.2], [oct(9.4, 18.6, 3.3, 3.1, 1), 17.8, 20]],
    f: [[-15.8, 12.6, 28.6, 4.4, 2.6, 0.3]], d: [['mk37', 15.4, 0, 21.2, 1.6, 0], ['mk37', -42.4, 0, 14, 1.5, EN], ['mk51', 20.4, 5.7, 13.2, 0.5, 0], ['mk51', 20.4, -5.7, 13.2, 0.5, 0], ['mk51', -31, 4, 13.2, 0.5, EN], ['mk51', -31, -4, 13.2, 0.5, EN]],
    m: [[1.6, 20, 40, 0, [[35, 5], [31, 3]]], [-26, 9.8, 37, -2.6, [[32, 3.4], [28, 2]]]], a: [['sk2', 1.6, 0, 40], ['sg', -26, 0, 37]], b: [[-18.4, 11, 8.6, 8]], lamps: [[-38, 4.2, 12.6]], chain: [94, 114], anchor: [112, 7.6], ensign: [-26, 26] }), g = y.g, p = y.p;
  // Round tower with its lookout galleries, the main director on top; a shorter one aft.
  for (const [x, z0, z1, r, r1, gal, f] of [[5.6, 12.6, 33.4, 3, 2.3, [21.4, 26.4, 30.4], 0], [-37.4, 12.5, 19.6, 2.8, 2.3, [16.4], EN]] as const) { g.cyl(x, 0, z0, z1, r, r1, p.steel, p.roof, K.STEEL, 1, 24); y.mark(disc(x, 0, r1), z1); for (const q of gal) y.plat(disc(x, 0, r + 1.5, r + 1.1), q, { rail: 'solid', wall: 1 }); y.fit('mk38', x, 0, z1, f); for (const q of gal) for (const a of [-0.8, 0, 0.8]) { const R = r + ((r1 - r) * (q + 1.6 - z0)) / (z1 - z0); y.pane(x + Math.cos(a + f) * R, Math.sin(a + f) * R, q + 1.3, 0.6, 0.45, a + f, DK); } }
  for (const q of [22, 31]) g.tube([3.4, 0, q], [1.6, 0, q], 0.16, 0.16, p.steel, 5); two((s) => { /* hangar doors in the after end of the forward superstructure */ y.pane(1.96, s * 5.4, 7.2, 4.8, 5, Math.PI, shade(p.steel, 0.6), 0, K.STEEL); y.catapult(-2.4, s * 11.1, 8.2, 19, s * 0.02); y.crane(-23, s * 5.4, 9.9, 7, -9.6, s * 8, 20.4); y.rafts([30, -48], 5.4, 9.9); }); y.breakwater(96, 5, 1.2); y.dress(-118, 90, 50, [[-2.4, 11, 11], [-2.4, -11, 11]]); return y;
}
function cleveland(c: ShipClass) {
  const y = fit(c, { stem: CLIP, stern: CRST, ports: [[60, 86, 5], [-88, -60, 4.4]],
    h: [[sym([[39, 2.4], [28, 6.6], [22, 8.2], [-22, 8.2], [-28, 6], [-37, 3]]), 6, 8.8], [sym([[35, 2.2], [28, 5.6], [9, 5.6]]), 8.8, 11.4], [oct(-12, 9, 4.2, 4.2, 1.2), 8.8, 11.2], [oct(-33.4, -12, 3, 4.6, 1.2), 8.8, 11.4], [oval(11, 28, 4.4, 3.8, 3.8), 11.4, 13.8], [oval(11.4, 26.6, 4, 3.4, 3.4), 13.8, 16.2, 1.2], [oct(12, 21.6, 2.8, 2.8, 0.9), 16.2, 18.6], [oct(-26, -12, 2.8, 3, 0.9), 11.4, 14]],
    f: [[6.2, 11.2, 22.6, 2.4, 2, 0.9], [-7, 11.2, 22.6, 2.4, 2, 0.9]], d: [['mk34', 15, 0, 20.6, 1.5, 0], ['mk37', 23, 0, 18.8, 1.5, 0], ['mk34', -17.4, 0, 17, 1.5, EN], ['mk37', -23.4, 0, 15.4, 1.5, EN], ['mk51', 10.4, 2.6, 12.2, 0.5, 0], ['mk51', 10.4, -2.6, 12.2, 0.5, 0]],
    m: [[10.6, 11.4, 33, 0, [[29, 3.6], [24, 2]]], [-12.8, 11.4, 30, 0, [[26, 3], [22, 2]]]], a: [['sg', 10.6, 0, 33], ['sk', -12.8, 0, 30]], b: [[-0.4, 8.6, 9.2, 8]], chain: [72, 85], anchor: [83, 6.6], ensign: [-12.8, 25] }); fantail(y, -72, 6.2, 6.4, -88.6, 6.2, [-82, -62]); y.dress(-88, 72, 30, [[-72, 0, 12]]); return y;
}
function brooklyn(c: ShipClass) {
  const y = fit(c, { stem: CLIP, stern: CRST, ports: [[-86, 88, 5.4]],
    h: [[sym([[25, 3], [20, 7], [12, 7.6], [-22, 6.4], [-32, 5], [-38, 2.4]]), 6.8, 9.6], [oval(10, 24, 4.8, 4.2, 4.2), 9.6, 12.2], [oval(10.4, 23, 4.8, 4, 4), 12.2, 14.7, 1.2], [oct(9.4, 17, 2.8, 2.6, 0.9), 14.7, 17], [oct(-14, 9, 3.6, 3.6, 1.2), 9.6, 11.4], [oct(-34.6, -23, 3.4, 3.8, 1), 9.6, 12.2], [oct(-33.6, -29.4, 2, 2, 0.8), 12.2, 14]],
    f: [[4.6, 11.4, 22.4, 2.3, 1.9, 0.9], [-8.4, 11.4, 21.6, 2.3, 1.9, 0.9]], d: [['mk34', 13.6, 0, 18.4, 1.5, 0], ['mk34', -31.4, 0, 15, 1.4, EN], ['mk33', 19.6, 0, 15.6, 1.2, 0]],
    m: [[10, 11.4, 33, 0, [[27, 3.6], [22, 2]]], [-14.6, 9.6, 30, 0, [[24, 3]]]], a: [['sc2', 10, 0, 33], ['sg', -14.6, 0, 30]], b: [[-20, 8, 9.8, 8], [-32, 7.6, 9.8, 7.6]], lamps: [[-1.8, 2.4, 13.4]], chain: [68, 82], anchor: [83, 7], ensign: [-14.6, 21] }); fantail(y, -73, 6.2, 7.2, -88.4, 7, [-85, -64]); y.dress(-88, 68, 32, [[-73, 0, 12]]); return y;
}
function sanfrancisco(c: ShipClass) {
  const y = fit(c, { stem: CLIP, stern: CRST, ports: [[-2, 84, 5.4], [-86, -36, 3]],
    h: [[sym([[43, 3.4], [36, 7], [28, 8.4], [-10, 8.4]]), 6.6, 9.4], [sym([[-32.4, 8], [-41, 8], [-47.6, 5], [-51, 2]]), 4.1, 10.4], [oct(20, 34, 4.6, 4, 1.4), 9.4, 12.2], [oval(20.4, 33, 4, 3.6, 3.6), 12.2, 14.8, 1.2], [oct(21, 31.4, 3.4, 3.2, 1.1), 14.8, 17.4, 1.2], [oct(22, 28, 2.4, 2.4, 0.9), 17.4, 21], [oct(-8, 16, 3.6, 3.6, 1.2), 9.4, 11.2], [oct(3, 9.4, 2.6, 2.6, 0.8), 11.2, 13.6], [oct(-49, -38, 3.2, 3.4, 1), 10.4, 13], [oct(-47.6, -42.6, 2.2, 2.2, 0.8), 13, 15.6]],
    f: [[13.6, 11.2, 22.4, 2.4, 1.9, 1.1], [-3.4, 11.2, 21.4, 2.5, 1.9, 1.1]], d: [['mk34', 25, 0, 22.4, 1.4, 0], ['mk34', -45.4, 0, 16.6, 1.4, EN]],
    m: [[19.4, 9.4, 32, 0, [[27, 3.6], [22, 2]]], [-38.8, 13, 32, 2.2, [[27, 3], [22, 2]]]], a: [['sc2', 19.4, 0, 32], ['sg', -38.8, 0, 32]], b: [[-10, 9.2, 8, 8]], lamps: [[6.2, 1.5, 14.2]], chain: [65, 80], anchor: [80, 6.8], ensign: [-38.8, 24] }), g = y.g, p = y.p;
  // Hangar doors open on the well where the catapults stand on their towers.
  y.pane(-32.36, 0, 4.7, 11, 5, 0, shade(p.steel, 0.6), 0, K.STEEL); two((s) => { g.cyl(-20, s * 6.6, 4.3, 9.8, 1.7, 1.5, p.steel, p.roof, K.STEEL, 1, 18); y.catapult(-20, s * 6.6, 10.2, 17, s * 0.02); }); y.crane(-34.4, 0, 10.4, 4.6, -21, 0, 19.8); g.box(-20, 0, 4.3, 18, 5, 0.25, p.steel, shade(p.roof, 1.1)); y.dress(-86, 64, 26, [[-20, 0, 12]]); return y;
}
function atlanta(c: ShipClass) {
  const y = fit(c, { stem: [[-6.3, 3.6], [-3, 1.4], [0, 1.6], [8.2, 0]], stern: [[-6.3, 11], [-2, 3], [0, 1.2], [4.6, 0]], ports: [[20, 76, 4.2], [-78, -30, 3]],
    h: [[sym([[47, 2.2], [40, 4.6], [20, 5.6], [-10.6, 4.2], [-10.8, 1.3], [-18.4, 1.3], [-18.6, 3.9], [-24, 3.6], [-45, 2.4]]), 4, 6.7], [oct(-19, -10, 3.9, 4.2, 0.4), 6.5, 6.72], [sym([[38.6, 2.2], [28, 4.6], [10, 4.8]]), 6.7, 9.2], [oct(6, 18, 4, 4.4, 1.2), 9.2, 10.2], [oct(-37, -11, 2.2, 3.4, 1), 6.7, 8.7], [oval(15.4, 28, 4, 3.4, 3.4), 9.2, 11.8], [oval(15.8, 27, 3.8, 3.2, 3.2), 11.8, 14.2, 1.1], [oct(16.4, 21.4, 2.2, 2.2, 0.8), 14.2, 15.4], [oct(-28, -14, 2.4, 2.6, 0.9), 8.7, 10.8], [oct(-13, -4, 3.2, 3.2, 1.1), 6.7, 13.6]],
    f: [[9.4, 10.2, 19.4, 1.9, 1.5, 0.6], [-7.6, 13.6, 19.2, 1.9, 1.5, 0.5]], d: [['mk37fd', 18.8, 0, 16.4, 1.5, 0], ['mk37fd', -19.4, 0, 12.8, 1.5, EN], ['mk51', 24.6, 0, 15, 0.5, 0]],
    m: [[13.4, 10.2, 33, 0, [[28, 3.2], [24, 1.8]]], [-10.8, 13.6, 28.6, 0, [[25, 2.4]]]], a: [['sc2', 13.4, 0, 33], ['sg', -10.8, 0, 28.6]], b: [[4, 6.8, 6, 8], [-3.4, 6.8, 6, 8]], chain: [58, 73], anchor: [73.6, 5.8], ensign: [-10.8, 21.4] }); y.dress(-76, 60, 28); return y;
}
function fletcher(c: ShipClass) {
  /* From the middle of the class on: a lower, square pilot house open all round above. */ const sq = c.id === 'kidd661';
  const y = fit(c, { stem: DCLIP, stern: DST, full: 4, ports: [[24, 50, 3.4], [-52, -30, 1.8]],
    h: [[sym([[33.4, 1.4], [28, 3.4], [12, 3.7]]), 3, 6.9], [oct(-8.6, 12, 2.6, 2.8, 0.8), 2.8, 5.6], [oct(-34, -8.6, 2.4, 2.6, 0.9), 2.8, 5.6], [oct(-22, -17.1, 1.9, 1.9, 0.6), 5.6, 7.9], [oct(-27.6, -22, 1.9, 1.9, 0.6), 5.6, 7.6], ...(sq ? ([[oct(14.2, 25.2, 3.1, 3.1, 0.5), 6.9, 9.3, 1], [oct(15, 20.6, 1.9, 1.9, 0.5), 9.3, 11]] as [P2[], number, number, number?][]) : ([[oct(14.6, 24, 2.9, 2.7, 0.9), 6.9, 9.4], [oval(15, 23.6, 2.7, 2.4, 2.4), 9.4, 11.6, 0.9]] as [P2[], number, number, number?][]))],
    f: [[8.4, 5.6, 14.8, 1.6, 1.15, 0.8], [-5.4, 5.6, 14.4, 1.6, 1.15, 0.8]], d: [sq ? ['mk37', 18, 0, 12.8, 1.3, 0] : ['mk37fd', 19.2, 0, 13.4, 1.3, 0], ['mk51', -23, 0, 8.6, 0.4, EN]], m: [[13.8, 6.9, 25, 0, [[20.6, 2.6], [17, 1.6]]]], a: [['sc2', 13.8, 0, 25]], b: [[11.6, 4.9, 5, 6.6]], lamps: [[-3.8, 1.7, 8.4]], chain: [44, 51.6], anchor: [50.6, 4.6], ensign: [13.8, 18] }), p = y.p;
  if (sq) y.plat(oct(-3.2, 6.4, 5.6, 5.6, 1.4), 6.2, { rail: 'solid', prop: [[-2.4, 5.2, 3], [5.6, 5.2, 3], [-2.4, -5.2, 3], [5.6, -5.2, 3]] }); two((s) => { y.plat(side(sq ? box(18.6, 26.6, 2.6, 5.5) : box(15.6, 23.6, 3.3, 5.3), s), 5.9, { rail: 'solid', prop: [[sq ? 19.4 : 16, s * 5, 3.5], [sq ? 25.8 : 23, s * 5, 3.6]] }); y.g.box(-46.5, s * 3.1, 3, 6, 0.8, 0.9, p.steel, p.roof); }); y.dress(-52, 46, 20); return y;
}
function sumner(c: ShipClass) {
  const y = fit(c, { stem: DCLIP, stern: DST, full: 4, ports: [[24, 50, 3.4], [-52, -34, 1.9]],
    h: [[sym([[34, 1.6], [29, 3.8], [12, 4.2]]), 3.1, 7], [oct(-14, 12, 2.7, 3, 0.8), 2.9, 5.6], [oct(-36, -14, 2.4, 2.7, 0.9), 2.9, 5.6], [oct(14, 26, 3.8, 3.4, 1.1), 7, 9.4], [oval(14.4, 24.6, 3.2, 2.8, 2.8), 9.4, 11.6, 0.9], [oct(-25, -22, 1.4, 1.4, 0.4), 5.6, 8]],
    f: [[8.8, 5.6, 14.8, 1.6, 1.15, 0.8], [-7, 5.6, 14.4, 1.6, 1.15, 0.8]], d: [['mk37', 19, 0, 13.2, 1.3, 0], ['mk51', -23.4, 0, 8.6, 0.4, EN], ['mk51', 12.8, 2.6, 8, 0.3, 0], ['mk51', 12.8, -2.6, 8, 0.3, 0]], m: [[13.4, 7, 26, 2, [[21, 2.8], [17.6, 1.6]]]], a: [['sc2', 13.4, 0, 26]], b: [[-10.6, 5, 5, 6.6]], lamps: [[-4.4, 1.7, 7.4]], chain: [45, 52], anchor: [50.6, 4.6], ensign: [13.4, 18.6] }); y.dress(-52, 46, 20); return y;
}
function buckley(c: ShipClass) {
  const y = fit(c, { stem: [[-3.4, 3], [-1.5, 1.2], [0, 1.2], [6, 0]], stern: [[-3.4, 6], [-1, 1.4], [0, 0.6], [2.8, 0]], full: 4, ports: [[-40, 40, 1.7]],
    h: [[sym([[29.4, 1.4], [25.4, 3], [12.4, 3.4]]), 3.2, 6], [oct(-23, 12.4, 2.2, 3, 0.9), 2.5, 5.2], [oct(11.4, 21.6, 2.9, 2.6, 0.8), 6, 8.4], [oval(12, 21, 2.7, 2.4, 2.4), 8.4, 10.6, 1]], f: [[3, 5.2, 13, 1.9, 1.1, 0.3]], d: [['mk51', -16.2, 0, 6.6, 0.4, EN], ['brrange9', 18, 0, 11.2, 0.5, 0]],
    m: [[10.4, 5.1, 24.6, 0, [[20, 2.4], [16.4, 1.4]]]], a: [['sa', 10.4, 0, 24.6], ['sl', 11.6, 0, 21.6]], b: [[7.6, 4.4, 4.8, 6.4]], lamps: [[14.2, 1.9, 11.2]], chain: [37.4, 42], anchor: [41, 4.4], ensign: [10.4, 17] }); y.dress(-41, 38, 16); return y;
}
const e = (f: Entry['f'], funnels: V3[], paint = 'USA'): Entry => ({ f, paint, funnels }); void TEAKB;
export const REFIT_USN: Record<string, Entry> = {
  iowa: e(iowa, [[-2.6, 0, 28.5], [-28.9, 0, 27.4]]), newjersey68: e(iowa, [[-2.6, 0, 28.5], [-28.9, 0, 27.4]], 'usn80'), kidd661: e(fletcher, [[7.6, 0, 14.8], [-6.2, 0, 14.4]]),
  southdakota: e(southdakota, [[-11.6, 0, 28.6]]), washington: e(washington, [[-16.4, 0, 28.6], [-28.6, 0, 27.2]]),
  alaska: e(alaska, [[-16, 0, 29.4]]), baltimore: e(baltimore, [[1, 0, 24], [-17.8, 0, 22.8]]), cleveland: e(cleveland, [[5.4, 0, 22.6], [-7.8, 0, 22.6]]), brooklyn: e(brooklyn, [[3.8, 0, 22.4], [-9.2, 0, 21.6]]), sanfrancisco: e(sanfrancisco, [[12.6, 0, 22.4], [-4.4, 0, 21.4]]), atlanta: e(atlanta, [[8.8, 0, 19.4], [-8, 0, 19.2]]),
  fletcher: e(fletcher, [[7.6, 0, 14.8], [-6.2, 0, 14.4]]), sumner: e(sumner, [[8, 0, 14.8], [-7.8, 0, 14.4]]), buckley: e(buckley, [[2.8, 0, 13]]),
};
