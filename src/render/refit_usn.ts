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
const e = (f: Entry['f'], funnels: V3[], paint = 'USA'): Entry => ({ f, paint, funnels }); void BLUE; void TEAKB;
export const REFIT_USN: Record<string, Entry> = {
  iowa: e(iowa, [[-2.6, 0, 28.5], [-28.9, 0, 27.4]]),
};
