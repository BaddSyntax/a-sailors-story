import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DK, Slip, at, disc, oct, oval, sym } from './slip.ts';
import type { Yard } from './yard.ts';

/* United States Navy, 1940-45, set out from drawings: profiles and deck plans measured, then built deck by deck. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
const two = (f: (s: number) => void) => { f(1); f(-1); };
const NAVY = hex(0x5e6c79), BLUE = hex(0x55626f), STAIN = hex(0x5f6a72), BOTTOM = hex(0x6e322b), TEAKB = hex(0x85776080 >> 8);
const ARMS: Parameters<Slip['arm']>[0] = { us16_50: ['bar', 5.7], us16_45: ['bar', 5.7], us8_55: ['bar', 3.5], us6_47: ['bar', 3.3], us5_38t: ['bar', 2.2], us5_38s: ['bar', 1.9], us5_38o: ['ring', 1.8], us5_25: ['ring', 1.5], us3_50: ['ring', 1.2], us40q: ['tub', 3], us40t: ['tub', 2.1], us11q: ['tub', 2.3], us20: ['ring', 0.45], mk15: ['bar', 1.7], mk15q: ['bar', 1.5], mk15t: ['bar', 1.5] };
/** Splinter shield round a group of 20 mm guns standing on a deck. */
const nest = (y: Slip, pts: P2[], z: number) => { y.rail(pts, z, 1.15); };
const side = (p: P2[], s: number): P2[] => p.map(([a, b]): P2 => [a, b * s]);
const box = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

function iowa(c: ShipClass) {
  const y = new Slip(c, 'USA', { wood: STAIN }), g = y.g, p = y.p; y.deckAt = (x) => (x > 104 ? [shade(p.roof, 0.95), K.DECK] : [STAIN, K.TEAK]);
  y.shell({ side: NAVY, bottom: BOTTOM, margin: 0.8, flare: 2, full: 8, stem: [[-11, 7.4], [-7, 5.4], [0, 5.6], [3, 5.2], [4.6, 4.2], [6.2, 2.5], [8.6, 0.5], [11, 0]], stern: [[-11, 15], [-3, 7], [0, 2.1], [3.6, 0.4], [6.4, 0]] });
  y.rails(-133, 131, 2.6);
  // 01 and 02 levels: a pointed tail at turret 3, the full width abreast the funnels.
  const z0 = y.z(0), z2 = 10.9; y.house(sym([[39.5, 5.6], [31, 11.6], [8.6, 11.9], [8.6, 10.4], [-33, 10.8], [-52.5, 1.6], [-53.8, 0.1]]), z0 - 0.3, z2, { ports: 3.2 });
  two((s) => { for (const [a, b] of [[-18.5, -4.5], [8.6, 16.4]] as const) { const q = side(box(a, b, 10.2, a > 0 ? 15.2 : 13.9), s); y.plat(q, 8.7, { rail: 'solid', wall: 1.1, prop: [[a + 1, s * 13, y.z(a)], [b - 1, s * 13, y.z(b)], [(a + b) / 2, s * 13, y.z(a)]] }); } });
  y.house(oct(-49.5, 27.5, 3.4, 4.6, 1.4, 2.4), z2, 13, { rail: 'none' }); y.house(oct(-27.6, -11.2, 5.4, 5.4, 1.6), z2, 13.9); y.house(oct(-5.6, 18.4, 7.4, 6.2, 2, 2.6), z2, 13);
  y.house(oct(-22.5, -16.4, 5, 5, 1), 13.9, 15.8, { rail: 'none' }); y.house(oct(-46.2, -35, 3.2, 3.2, 1), 13, 13.9, { rail: 'none', plain: true });
  // After control: the conical tower with its director and the secondary director behind.
  g.cyl(-43.4, 0, 13, 20.4, 3.4, 3, p.steel, p.roof, K.STEEL, 0.56, 24, 0); y.plat(disc(-43.4, 0, 3, 2.7), 17, { rail: 'solid', wall: 0.9 }); g.cyl(-43.4, 0, 19.8, 20.4, 2.3, 2.3, p.steel, p.roof, K.DECK, 1, 22); y.fit('mk38', -43.4, 0, 20.4, Math.PI); y.house(oct(-53.6, -49, 2.3, 2.3, 0.9), z2, 13.2, { rail: 'none' }); y.seat('mk37', -51.3, 0, 14.4, 1.5, Math.PI);
  // Bridge: the tall armoured conning tower with the narrow pilot house wrapped round it.
  y.house(oval(5, 25.4, 5.4, 4.4, 5), 13, 15.4, { win: [[1.3, 75]] }); y.house(oval(5.4, 29, 4.2, 3.9, 4.6), 15.4, 17.9, { win: [[1.2, 125]], over: 0 } as object); g.cyl(24.4, 0, 10.9, 19.2, 3.5, 2.8, p.steel, p.roof, K.STEEL, 1, 26); y.mark(disc(24.4, 0, 3.4, 2.7), 19.2); for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) y.pane(24.4 + Math.cos(a) * 3.53, Math.sin(a) * 2.83, 18.3, 0.7, 0.18, a, DK); g.cyl(26, 0, 19.2, 20.3, 0.35, 0.3, p.steel, p.roof); g.cyl(23.2, 0, 19.2, 20, 0.8, 0.8, p.steel, p.roof);
  y.plat(oct(-7.4, 9.2, 6.4, 5.6, 2.2), 17.2, { rail: 'open' }); y.seat('mk37', 18.4, 0, 19.3, 1.7);
  two((s) => { g.cyl(-1.2, s * 6.2, 13, 19, 1.6, 1.6, p.steel, p.roof, K.DECK, 1, 18); y.fit('mk37', -1.2, s * 6.2, 19, -s * Math.PI / 2); y.lamp(-6.6, s * 4.6, 18.4, 0.6); y.lamp(5.4, s * 4.4, 18.2, 0.6); });
  // Fire control tower.
  g.prism(oval(2.6, 10.1, 2.3, 2.9, 2.9), 13, 32.4, p.steel, p.roof, K.DECK, oval(4.4, 9.9, 1.7, 2.3, 2.3)); y.mark(oval(4.4, 9.9, 1.7, 2.3, 2.3), 32.4); y.plat(oval(2, 13.2, 3.4, 3.2, 3.2), 24.8, { rail: 'solid' }); y.house(oval(6.4, 12.6, 2.9, 2.9, 2.9), 24.8, 24.9, { rail: 'none', plain: true }); y.plat(oval(2.6, 13.2, 2.8, 2.9, 2.9), 29.2, { rail: 'open' }); y.plat(oval(3.8, 12.6, 3.3, 3.1, 3.1), 32.4, { rail: 'solid', wall: 0.95 });
  for (const zz of [20.8, 26.9, 30.4]) for (const a of [-0.7, 0, 0.7]) y.pane(7.3 + Math.cos(a) * 2.75, Math.sin(a) * 2.78, zz, 0.7, 0.5, a, DK); y.fit('mk38', 7.6, 0, 32.4);
  // Foremast stepped on the back of the tower, topmast abaft it; mainmast on the after funnel.
  y.pole(2.8, 0, 24.8, 38.4, 0.42, 0.34); two((s) => g.tube([4.6, s * 1.4, 30], [2.8, s * 0.2, 36.4], 0.16, 0.14, p.steel, 6)); y.plat(oct(-2.2, 5.4, 1.5, 1.5, 0.8), 38.5, { rail: 'open', prop: [[2.8, 0.2, 36], [2.8, -0.2, 36]] }); y.fit('sk', 3.6, 0, 38.5); y.pole(-1.2, 0, 38.5, 48.8, 0.16, 0.07); y.yard(-1.2, 47, 1.1); y.yard(2.6, 34.4, 5.6, 0.12); two((s) => g.tube([2.6, s * 5, 34.4], [2.7, s * 0.3, 31.6], 0.07, 0.07, p.steel, 4));
  y.stack({ x: -2.4, z0: 13, z1: 27.6, l: 4.3, w: 2.45, cap: 'cowl', capH: 3.2, bands: [0.42] }); y.stack({ x: -28.7, z0: 13, z1: 26.4, l: 4.3, w: 2.45, cap: 'cowl', capH: 3, bands: [0.42] }); y.plat(oct(-34, -23.6, 3.4, 3.4, 1.6), 23.6, { rail: 'open', grate: true }); two((s) => { y.lamp(-24.6, s * 2.6, 24.2, 0.5); y.plat(at(disc(0, 0, 1.3, 1.3, 12), -31, s * 3.1), 17, { rail: 'solid', wall: 0.9 }); y.light(-31, s * 3.1, 17); });
  y.pole(-33.6, 0, 22, 36.6, 0.36, 0.14); y.legs(-33.6, 29, 3, 1.6, 23.6, 0.16); y.yard(-33.6, 33.4, 3.6); y.plat(oct(-37, -33, 0.8, 0.8, 0.3), 33.6, { rail: 'open' }); y.fit('sg', -33.6, 0, 36.6); y.aerial(-1.6, 46, 0.9, -33.6, 33.4, 3.2);
  y.arm(ARMS); two((s) => { for (const [x, yy, z] of [[-39.6, 2.2, 13.9], [-22, 6.9, 13.9], [-9.4, 5.4, 17.2], [14.6, 4.9, 17.9], [78, 4, y.z(78)], [-122.5, 2.6, y.z(-122)]] as const) y.seat('mk51', x, s * yy, z + 0.3, 0.7); });
  // Gun nests on the weather deck.
  two((s) => { nest(y, side([[31, 11.9], [38.4, 9.6], [39, 11.4], [31.4, 14]], s), y.z(34)); nest(y, side([[-51.5, 9.4], [-40.4, 13.2], [-41, 15], [-52.4, 11.2]], s), y.z(-46)); nest(y, side(box(-73, -64.6, 11, 13.4), s), y.z(-70)); y.craft(-10.6, s * 14.9, 6.5, 8.6, 'cover'); y.rafts([20, 23], 12.6, y.z(20)); y.rafts([-24, -29, -36], 12.8, y.z(-30)); g.tube([-88, s * 5, y.z(-88) + 0.7], [-82, s * 5, y.z(-82) + 0.7], 0.5, 0.5, hex(0x8b8f8c), 10); }); nest(y, box(-94, -90, -6.6, 6.6), y.z(-92)); nest(y, box(95.5, 102.5, -3.4, 3.4), y.z(98));
  two((s) => { y.catapult(-113, s * 9.2, 6.9, 20.7, s * 0.25); y.cowl(41, s * 10.4, 1.4, 0.5); y.shroom(-60, s * 11, 1, 0.6); y.shroom(62, s * 8, 0.9, 0.5); }); y.crane(-132.8, 0, 6.4, 4.4, -121.6, 0, 14.8); g.tube([-132.8, 0, 6.4], [-133.6, 0, 11.4], 0.3, 0.2, p.steel, 6);
  y.breakwater(72, 6, 1.3); y.cables(105, 127.4, 1.7, 1.2, 1); y.anchor(125.5, 7.9, true, 1.25); y.dress(-128, 100, 60, [[-113, 9, 10], [-113, -9, 10]]); y.ensign(-33.6, 30.6, 3); return y;
}
/** Stern catapults, crane and the breakwater, chains and rails of a fast battleship. */
const ends = (y: Slip, cx: number, cy: number, z: number, crane: [number, number], bow: number) => { two((s) => y.catapult(cx, s * cy, z, 18, s * 0.12)); y.crane(crane[0], 0, crane[1], 4.2, crane[0] + 10.4, 0, crane[1] + 8.25); y.breakwater(bow, 6, 1.2); y.cables(bow + 5, bow + 27, 1.6, 1.3, 0.9); y.anchor(bow + 28, 7, true, 1.15); };
function southdakota(c: ShipClass) {
  const y = new Slip(c, 'USA', { wood: STAIN }), g = y.g, p = y.p; y.deckAt = (x) => (x > 76 ? [shade(p.roof, 0.95), K.DECK] : [STAIN, K.TEAK]); y.shell({ side: NAVY, bottom: BOTTOM, margin: 0.8, flare: 1.9, full: 10, stem: [[-10.7, 5], [-6, 2.4], [0, 2.3], [5, 1], [9.6, 0]], stern: [[-10.7, 14], [-3, 6], [0, 2.4], [3.4, 0.6], [6.4, 0]] }); y.rails(-101, 100, 2.6); const z0 = y.z(0) - 0.3;
  y.house(sym([[29, 7.4], [15, 15.1], [-17.4, 15.1], [-28.4, 8.6], [-39, 1.6]]), z0, 9.3, { ports: 3.2 }); y.house(sym([[21, 3.4], [14.6, 7.2], [6.4, 11], [-0.6, 11.2], [-1, 9.4], [-20, 9.4], [-20.4, 11.2], [-26.4, 11.2], [-29, 7], [-37.6, 1.9]]), 9.3, 12, { ports: 3 }); y.house(oct(-27.4, 17, 5.4, 5.6, 1.6), 12, 14.9, { ports: 3 });
  y.house(oct(-39, -34.4, 2, 2, 0.7), 12, 13.4, { rail: 'none', plain: true }); y.seat('mk37fd', -36.4, 0, 14, 1.6, Math.PI); g.cyl(-25.2, 0, 14.9, 18.6, 2.7, 2.3, p.steel, p.roof, K.STEEL, 0.9, 22); y.mark(disc(-25.2, 0, 2.3), 18.6); y.fit('mk40fc', -25.2, 0, 18.6, Math.PI);
  y.house(oval(1, 20, 4.4, 4, 4), 14.9, 17.8, { win: [[1.3, 110]] }); g.cyl(17, 0, 12, 20, 2.6, 2.3, p.steel, p.roof, K.STEEL, 1.2, 24); y.mark(disc(17, 0, 2.3), 20); for (const a of [-0.8, -0.4, 0, 0.4, 0.8]) y.pane(17 + Math.cos(a) * 2.42, Math.sin(a) * 2.9, 19, 0.6, 0.18, a, DK); y.house(oct(1.6, 13, 3.4, 3.2, 1), 17.8, 20.2, { rail: 'open' }); y.seat('mk37fd', 10.6, 0, 21.2, 1.7);
  two((s) => { g.cyl(-6.4, s * 5.6, 12, 21.4, 1.6, 1.6, p.steel, p.roof, K.STEEL, 1, 18); y.fit('mk37fd', -6.4, s * 5.6, 21.4, -s * Math.PI / 2); y.lamp(-1.6, s * 4.4, 18.6, 0.6); y.lamp(-19.4, s * 3.6, 15.6, 0.5); });
  // One broad funnel faired into the back of the tower.
  y.stack({ x: -11.6, z0: 14.9, z1: 27.6, l: 5, w: 3, cap: 'cowl', capH: 2.4, bands: [0.5, 0.8] }); y.plat(oct(-3.4, 5, 3.6, 3.8, 1.4), 22.6, { rail: 'solid' }); g.cyl(0.4, 0, 17.6, 35.4, 2.9, 2.2, p.steel, p.roof, K.STEEL, 1, 24); for (const [zz, r] of [[28, 3.9], [32, 3.3]] as const) y.plat(disc(0.4, 0, r + 0.4, r), zz, { rail: 'solid', wall: 0.95 }); y.plat(disc(0.4, 0, 3.4, 3.1), 35.4, { rail: 'open' }); y.fit('mk40fc', 0.4, 0, 35.4); for (const zz of [25, 29.6, 33.6]) for (const a of [-0.7, 0, 0.7]) y.pane(0.4 + Math.cos(a) * 2.72, Math.sin(a) * 2.72, zz, 0.7, 0.45, a, DK);
  y.pole(-4.6, 0, 22, 43, 0.38, 0.28); two((s) => g.tube([-1.6, s * 1.6, 30], [-4.4, s * 0.2, 36], 0.15, 0.12, p.steel, 6)); y.plat(oct(-6.4, -2.6, 1.3, 1.3, 0.5), 43, { rail: 'open' }); y.fit('sc2', -3.8, 0, 43); y.pole(-6, 0, 42.6, 50.4, 0.13, 0.06); y.yard(-4.6, 40, 4.6, 0.1); y.pole(-17.4, 0, 14.9, 40.4, 0.36, 0.12); y.legs(-17.4, 27, 0.8, 2.6, 14.9, 0.16); y.yard(-17.4, 35.4, 3.2); y.fit('sg', -17.4, 0, 40.4); y.ensign(-17.4, 31.4, 2.8, 2.6);
  y.arm(ARMS); two((s) => { nest(y, side([[26.4, 13.6], [33.4, 9.2], [33.9, 10.8], [27, 14.8]], s), y.z(30)); y.craft(-22.4, s * 14, 9.5, 8, 'cover'); y.rafts([18, 21], 9.4, 9.4); y.cowl(-44, s * 12, 1.4, 0.5); for (const [x, yy, z] of [[14, 6.6, 12.1], [-31.6, 2, 12.1]] as const) y.seat('mk51', x, s * yy, z + 1, 0.6); });
  ends(y, -86, 8, 7, [-100.4, 6.3], 70); y.dress(-98, 70, 44, [[-86, 8, 10], [-86, -8, 10]]); return y;
}
function washington(c: ShipClass) {
  const y = new Slip(c, 'USA', { wood: STAIN }), g = y.g, p = y.p; y.deckAt = (x) => (x > 88 ? [shade(p.roof, 0.95), K.DECK] : [STAIN, K.TEAK]); y.shell({ side: NAVY, bottom: BOTTOM, margin: 0.8, flare: 1.9, full: 9, stem: [[-10, 5], [-6, 3], [0, 2.8], [5, 1.4], [9.8, 0]], stern: [[-10, 15], [-3, 6], [0, 1.8], [3.4, 0.4], [6.2, 0]] }); y.rails(-108, 107, 2.6); const z0 = y.z(0) - 0.3;
  y.house(sym([[26.6, 8.4], [21, 11.4], [-33.4, 11.4], [-48.6, 2.4]]), z0, 9.6, { ports: 3 }); y.house(sym([[21, 2.6], [18, 5.6], [8, 7.6], [-32, 7.2], [-38, 7.8], [-44, 7.4], [-50.4, 2.4]]), 9.6, 12.4, { ports: 3 }); y.house(oct(-37, 15.6, 4.4, 5, 1.4), 12.4, 15, { ports: 3.4 });
  y.house(oct(-49.6, -42.6, 2.6, 3, 1), 12.4, 14.4, { ports: 2.6 }); y.seat('mk37', -46.6, 0, 15.2, 1.7, Math.PI); g.cyl(-39, 0, 12.4, 19.4, 2.7, 2.3, p.steel, p.roof, K.STEEL, 0.9, 22); y.mark(disc(-39, 0, 2.3), 19.4); y.fit('mk38', -39, 0, 19.4, Math.PI);
  y.house(oval(1, 20.6, 4.6, 4.2, 4.2), 12.4, 17.8, { win: [[3.9, 115]] }); g.cyl(16.4, 0, 12.4, 20.2, 2.5, 2.3, p.steel, p.roof, K.STEEL, 1.15, 24); y.mark(disc(16.4, 0, 2.2), 20.2); y.house(oct(6.4, 13.6, 2.8, 2.8, 1), 17.8, 20, { rail: 'open' }); y.seat('mk37', 11.2, 0, 21, 1.7);
  // Slender tapered tower with its two lookout galleries.
  g.cyl(3.6, 0, 15, 35, 3.2, 2, p.steel, p.roof, K.STEEL, 0.95, 24, 0.4); y.mark(disc(4, 0, 2), 35); for (const [zz, r] of [[25, 4], [28.4, 3.4], [32, 3.2]] as const) y.plat(disc(3.9, 0, r + 0.3, r), zz, { rail: 'solid', wall: 0.95 }); y.fit('mk38', 4, 0, 35); for (const zz of [22.4, 26.2, 29.8, 33.2]) for (const a of [-0.7, 0, 0.7]) { const r = 3.2 - (zz - 15) * 0.06 + 0.02; y.pane(3.64 + 0.02 * (zz - 15) + Math.cos(a) * r, Math.sin(a) * r * 0.95, zz, 0.6, 0.45, a, DK); }
  y.pole(-0.4, 0, 20, 39, 0.36, 0.28); for (const zz of [28, 33]) g.tube([2.4, 0, zz], [-0.4, 0, zz], 0.14, 0.14, p.steel, 5); y.plat(oct(-2.4, 2, 1.4, 1.4, 0.6), 39, { rail: 'open' }); y.fit('sk', 0.2, 0, 39); y.pole(-2, 0, 39, 48, 0.13, 0.06); y.yard(-0.4, 36.4, 4.6, 0.1);
  for (const [x, top] of [[-16.4, 28], [-28.6, 26.6]] as const) { y.stack({ x, z0: 15, z1: top, l: 3.2, w: 2.35, cap: 'cowl', capH: 2, bands: [0.5] }); y.plat(oct(x - 4, x + 4, 3.1, 3.1, 1.4), 22.4, { rail: 'open', grate: true }); two((s) => y.lamp(x + 3.2, s * 2.2, 23, 0.45)); }
  two((s) => { g.cyl(-10.4, s * 5.2, 12.4, 20, 1.6, 1.6, p.steel, p.roof, K.STEEL, 1, 18); y.fit('mk37', -10.4, s * 5.2, 20, -s * Math.PI / 2); y.craft(-25.4, s * 6.6, 12.6, 8.6, 'cover'); y.craft(-24.6, s * 9.4, 9.8, 8, 'cover'); g.tube([-35.6, s * 4, 15], [-35.6, s * 4, 19], 0.35, 0.3, p.steel, 8); g.tube([-35.6, s * 4, 16], [-23.6, s * 4.4, 21.6], 0.24, 0.12, p.steel, 6); y.wire([-35.6, s * 4, 19], [-23.6, s * 4.4, 21.6], 0.05); });
  y.pole(-33.4, 0, 15, 39.6, 0.38, 0.12); y.legs(-33.4, 28, -2.4, 2.2, 15, 0.18); y.yard(-33.4, 34, 3.2); y.fit('sg', -33.4, 0, 39.6); y.ensign(-33.4, 30, 2.8); y.aerial(-0.4, 36.4, 4, -33.4, 34, 3);
  y.arm(ARMS); two((s) => { nest(y, side(box(-37, -28, 12.9, 15.4), s), y.z(-32)); nest(y, side(box(8, 24, 13, 15.3), s), y.z(16)); nest(y, side(box(-54.6, -45.8, 8.3, 10.8), s), y.z(-50)); y.rafts([-20, -14, -2], 12.4, y.z(-10)); y.cowl(38, s * 9, 1.3, 0.5); for (const [x, yy, z] of [[7.6, 6.8, 12.5], [-45, 5.6, 12.5]] as const) y.seat('mk51', x, s * yy, z + 0.8, 0.6); });
  ends(y, -88, 8.4, 6.8, [-108, 6.2], 74); y.dress(-104, 72, 46, [[-88, 8, 10], [-88, -8, 10]]); return y;
}
const e = (f: Entry['f'], funnels: V3[], paint = 'USA'): Entry => ({ f, paint, funnels }); void BLUE; void TEAKB;
export const REFIT_USN: Record<string, Entry> = {
  iowa: e(iowa, [[-2.6, 0, 28.5], [-28.9, 0, 27.4]]),
  southdakota: e(southdakota, [[-11.6, 0, 28.6]]), washington: e(washington, [[-16.4, 0, 28.6], [-28.6, 0, 27.2]]),
};
