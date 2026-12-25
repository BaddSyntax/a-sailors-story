import { vee } from './never_kit.ts';
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { heliDeck } from './hulls_mod.ts';
import { BOOT, RED, USN, bracket, cans, hullNo, whip } from './kit_us.ts';
import { ARMS as US, nest, tower } from './refit_usn.ts';
import { DK, Slip, at, disc, oct, oval, sym } from './slip.ts';
import type { Yard } from './yard.ts';

/* Battleships that were never built. Montana is set out from her deck plan with Iowa's tower and funnels, which her design shared; H-44 is H-39 enlarged. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
const two = (f: (s: number) => void) => { f(1); f(-1); }, side = (p: P2[], s: number): P2[] => p.map(([a, b]): P2 => [a, b * s]), box = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const STAIN = hex(0x5f6a72), D1 = 8.6, D2 = 11.1, D3 = 13.3, half = Math.PI / 2;

function montana(c: ShipClass) {
  const ias = c.id === 'montanaias', now = c.id === 'montana84' || ias, y = new Slip(c, now ? 'usn80' : 'USA', { wood: now ? hex(0x8a7c66) : STAIN }), g = y.g, p = y.p, wood = y.deck; y.deckAt = (x) => (x > 106 ? [shade(p.roof, 0.95), K.DECK] : [wood, K.TEAK]);
  y.shell({ side: now ? USN : hex(0x5e6c79), boot: now ? BOOT : undefined, bottom: now ? RED : hex(0x6e322b), margin: 0.8, flare: 2, full: 10, stem: [[-11, 7.4], [-7, 5.4], [0, 5.2], [3, 4.8], [5, 3.8], [7, 2], [9, 0.4], [11.4, 0]], stern: [[-11, 16], [-3, 7.4], [0, 5], [3.6, 1.2], [6.6, 0]] }); y.rails(-139, 136, 2.6);
  // First level: wide beside turrets 2 and 3 and out under the raised 5-inch mounts, narrow between.
  const z0 = 5.8; y.house(sym([[51.8, 7.6], [45.2, 11.6], [33, 11.7], [22.6, 11.9], [19, 14.5], [11.6, 14.5], [11.2, 8.8], [-8.4, 8.8], [-8.8, 14.4], [-16.4, 14.4], [-16.8, 8.2], [-38.4, 8.2], ...(ias ? [[-49.7, 7.4]] : [[-38.8, 12.6], [-43.8, 12.8], [-49.7, 7.4]]) as P2[]]), z0, D1, { ports: 3.2, rail: 'open' });
  y.house(sym([[38.8, 0.8], [37.6, 2.8], [30.9, 6.4], [21, 6.8], [5.4, 6.4]]), D1, D2, { ports: 3 }); y.house(sym([[-9.4, 6.6], [-34, 6.6], [-38.4, 3.4]]), D1, D2, { ports: 3 });
  y.house(oct(6.6, 31, 5, 5, 1.4, 2.4), D2, D3, { ports: 3 }); y.house(oct(-32.4, -10.4, 5.4, 5.4, 1.4), D2, D3, { ports: 3 });
  tower(y, 10.8, now ? { air: 'sps49', main: 'mk38_13', sec: 'mk37_25', fore: 'spg62' } : { air: 'sk2', main: 'mk38', sec: 'mk37' });
  // After director tower between turret 3 and the after funnel, the secondary director behind it.
  g.cyl(-27.6, 0, D3 - 0.1, 20.4, 3.3, 2.9, p.steel, p.roof, K.STEEL, 0.62, 24, 0); y.plat(disc(-27.6, 0, 3, 2.7), 17, { rail: 'solid', wall: 0.9 }); g.cyl(-27.6, 0, 19.8, 20.4, 2.3, 2.3, p.steel, p.roof, K.DECK, 1, 22); y.mark(disc(-27.6, 0, 2.3), 20.4); if (ias) y.seat('spg62', -27.6, 0, 21.4, 1.1, Math.PI); else y.seat(now ? 'mk38_13' : 'mk38', -27.6, 0, 20.6, 1.6, Math.PI); if (now) y.seat('spg62', -34.9, 0, 15.4, 1.1, Math.PI); else y.seat('mk37', -34.9, 0, 13.6, 1.6, Math.PI);
  for (const [x, z1] of [[9.8, 27.8], [-13.8, 26.6]] as const) { y.stack({ x, z0: D3 - 0.1, z1, l: 4.2, w: 2.45, cap: 'cowl', capH: 3.1, bands: [0.42] }); y.plat(oct(x - 5.2, x + 5, 3.4, 3.4, 1.6), 23.4, { rail: 'open', grate: true }); if (!now) two((s) => y.lamp(x + (x > 0 ? -4.2 : 3.8), s * 2.7, 24, 0.5)); }
  y.pole(-19.4, 0, D3, now ? 38 : 36.6, 0.4, 0.15); y.legs(-19.4, 28.6, -3, 1.8, D3, 0.17); y.yard(-19.4, 33.4, 3.8); y.plat(oct(-21, -17.8, 1.1, 1.1, 0.4), 30.6, { rail: 'open' }); y.plat(oct(-22.8, -18.8, 0.8, 0.8, 0.3), 33.6, { rail: 'open' }); if (!now) y.fit('sg', -19.4, 0, 36.6); y.aerial(9.6, 46, 0.9, -19.4, 33.4, 3.2);
  y.arm({ ...US, us16_50: ['bar', 5.9], us5_54t: ['bar', 2.25], phalanx: ['bar', 1.4] });
  if (now) refitted(y); else {
    // Boats nested between the funnels, a crane each side of the after one, and aircraft on the stern.
    for (const [yy, k] of [[1.8, 'cover'], [-1.8, 'cover'], [5.6, 'cover'], [-5.6, 'cabin']] as const) y.craft(-2, yy, D1 + 0.35, yy > 4 || yy < -4 ? 11 : 13, k); two((s) => { y.crane(-17.4, s * 5.4, D2, 5.6, -3.4, s * 5.6, 17.4); y.catapult(-117, s * 9.6, 7.3, 20.7, s * 0.27); });
    y.crane(-138.4, 0, 6.6, 4.4, -127.4, 0, 15);
    two((s) => { nest(y, side([[34, 8.6], [40, 8.6], [40, 10.9], [34, 11]], s), D1); nest(y, side(box(18.4, 24.2, 16.2, 18), s), y.z(20)); nest(y, side(box(-18.6, -7.4, 16.2, 18), s), y.z(-12)); nest(y, side(box(-90.6, -78.4, 12.6, 14.4), s), y.z(-85)); nest(y, side([[85, 7.4], [91.2, 7.2], [91.2, 8.8], [85, 9.4]], s), y.z(88));
      y.rafts([-60, -92], 9.4, y.z(-80)); y.rafts([44, 47], 9.6, D1); y.rafts([-41.4], 9, D1); for (const [x, yy, z] of [[28.6, 5.6, D3], [-20, 3.6, D3], [-32.6, 4.4, D2], [92, 3.4, y.z(92)], [-128, 3, y.z(-128)]] as const) y.seat('mk51', x, s * yy, z + 0.7, 0.7, x < -100 ? Math.PI : 0); y.cowl(58, s * 11, 1.4, 0.5); y.shroom(-62, s * 12, 1, 0.6); y.shroom(82, s * 6, 0.9, 0.5); });
  }
  y.breakwater(103, 5, 1.2); y.cables(110, 133, 1.7, 1.2, 1); y.anchor(130.5, 8.2, true, 1.25); y.dress(-134, 104, 70, [[-117, 9.6, 11], [-117, -9.6, 11], [-108, 0, now ? 15 : 0], ...(ias ? [[-90, 0, 50], [-60, 0, 44], [-30, 14, 22], [-30, -14, 22]] as [number, number, number][] : [])]); y.ensign(-19.4, 29.4, 3); return y;
}
/** What the Iowas were given in the 1980s and what was proposed for them next: vertical launchers in a deckhouse between the funnels, Standard missiles in cells on the shelves of four 5-inch mounts, Tomahawk boxes round the after tower, Phalanx high on both sides. */
function refitted(y: Slip) {
  const ias = y.c.id === 'montanaias', { g, p } = y, S = p.steel; if (ias) { vee(y, y.c.id, USN); for (const v of [1.8, -1.8, 5.4, -5.4]) y.craft(-1.6, v, D2 + 0.35, 10, 'cover'); }
  y.house(oct(-8.4, 5.2, 7.9, 7.9, 0.8), D1, D2, { rail: 'open', ports: 3 });
  if (!ias) y.plat(sym([[-27, 10], [-38, 10]]), D2 + 0.1, { rail: 'open' }); if (!ias) two((s) => { for (const x of [-27.6, -32.4, -37.4]) g.tube([x, s * 9.5, z(y, x, s * 9.5)], [x, s * 9.5, D2], 0.17, 0.17, S, 6); });
  two((s) => { bracket(y, 15, s * 6.6, 19.6, 3.2, 2.4, 15, 2.6, s * 3); y.fit('slq32v3', 15, s * 6.6, 19.6, s * half); for (const x of [12.6, 15.4]) y.seat('srboc', x, s * 6.1, D2 + 0.05, 0.5, s * half); y.seat('wsc3', 28.4, s * 4.4, D3 + 0.1, 0.5, s * half); y.light(33.6, s * 4, D2); y.light(-12, s * 4.6, D3); whip(y, 38, s * 1.4, D2, 9, s); whip(y, -36.6, s * 3.4, D2, 9, s); cans(y, 24, s * 8.6, D1, 4); if (!ias) { cans(y, -47, s * 8.4, D1, 2); y.craft(-46, s * 10.4, D1 + 0.4, 8, 'cabin'); } });
  y.fit('sps67', -22.2, 0, 33.6, Math.PI); two((s) => y.fit('ssr1', -18.6, s * 0.7, 30.6)); y.fit('urn25', -19.4, 0, 38);
  const f = y.z(-108) + 0.06; if (!ias) { heliDeck(y, -108, f, 7.4, hex(0xd4d1c4)); y.crane(-138.4, 0, 6.6, 3.8, -130, 0, 13); } hullNo(y, '67', 122, 7.4, 2.6); hullNo(y, '67', -132, 3.6, 1.6, false);
  y.fit('discone', 121, 0, y.z(121) - 0.05);
}
const z = (y: Slip, x: number, yy: number) => y.floor(x, yy, D2 - 0.5) - 0.1;

const TEAK = hex(0x94826a), DE: Parameters<Slip['arm']>[0] = { de508: ['bar', 7], de15_55: ['bar', 2.5], de105_65: ['ring', 1.7], de37: ['ring', 1], de20q: ['ring', 1.2] };
function h44(c: ShipClass) {
  const y = new Slip(c, 'Germany', { wood: TEAK }), g = y.g, p = y.p;
  y.shell({ side: hex(0x858c90), bottom: hex(0x5e2c27), margin: 0.8, flare: 1.9, full: 8, stem: [[-12.7, 14], [-8, 8.4], [-2, 7.2], [0, 6.6], [5, 3.6], [10.8, 0]], stern: [[-12.7, 22], [-4, 9], [0, 4.6], [3.6, 1.6], [7.9, 0]], belt: [-120, 114, 0.56, 3.9, 0.3] });
  y.rails(-168, 165, 2.6); y.scuttles(-164, -124, 5, 3); y.scuttles(-160, -126, 2.8, 4); y.scuttles(118, 158, 5.8, 3); y.scuttles(119, 150, 3.2, 4);
  const z0 = 6.2, d1 = 9.6, d2 = 12.4, d3 = 14.9;
  // First deck between turrets B and C, with shelves for the heavy flak between the 15 cm turrets.
  y.house(sym([[66, 6.4], [57, 13], [44, 15.6], [-46, 16], [-60, 13.4], [-73, 6.6]]), z0, d1, { top: 'wood', ports: 3 });
  two((s) => { for (const [a, b] of [[18.6, 32.6], [-19.4, 3], [-57, -33.4]] as const) y.plat(side(box(a, b, 14.6, 19.8), s), d1, { rail: 'open', prop: [[a + 1.4, s * 19, y.z(0)], [(a + b) / 2, s * 19, y.z(0)], [b - 1.4, s * 19, y.z(0)]] }); });
  // Forward block, bridge and conning tower.
  y.house(oval(30, 61, 9.4, 7.2, 7.2), d1, d3, { ports: 3.4 }); y.house(oct(8, 31, 10.4, 10.4, 1.4), d1, d2 + 1.5, { ports: 3.2 }); y.house(oval(26, 50, 8, 6.2, 6.2), d3, 17.6, { win: [[1.3, 100]] });
  y.plat(oct(43.4, 47.4, 13, 11.8, 0.8), 17.6, { rail: 'solid', prop: [[45, 9.4, d3], [45, -9.4, d3]] }); two((s) => y.plat(side(box(39, 43.4, 5.6, 11.4), s), 17.1, { rail: 'solid', prop: [[41, s * 8.6, d3]] })); g.cyl(44.4, 0, 17.6, 20.6, 4.3, 4.1, p.steel, p.roof, K.STEEL, 0.9, 28); y.mark(disc(44.4, 0, 4.1, 3.6), 20.6); for (const a of [-1, -0.5, 0, 0.5, 1]) y.pane(44.4 + Math.cos(a) * 4.24, Math.sin(a) * 3.8, 19.4, 0.8, 0.22, a, DK);
  y.house(oct(30, 40.6, 5.4, 5, 1.4), 17.6, 20.6, { win: [[1.1, 60]] }); g.cyl(39, 0, 20.6, 21.8, 2, 1.9, p.steel, p.roof, K.STEEL, 1, 20); y.fit('derange7', 39, 0, 21.8);
  // Tower mast: admiral's bridge, foretop with the main director and radar.
  y.house(oct(20.6, 31.4, 4.8, 4.6, 1.6), 17.4, 23.6, { ports: 2.6 }); y.house(oct(19.4, 32, 5.4, 5.2, 1.6), 13.9, 17.4, { ports: 2.8 }); y.plat(oct(19.8, 32.4, 6.6, 6.2, 2.2), 23.6, { rail: 'solid' }); y.house(oct(22, 29.6, 3.6, 3.3, 1.4), 23.6, 31.2, { rail: 'none', win: [[4.4, 60]] }); y.plat(oct(26.4, 34, 2.2, 1.6, 0.8), 28, { rail: 'open' }); y.lamp(33, 0, 28, 0.6);
  y.plat(oct(20, 31.8, 6.2, 5.8, 2.3), 31.6, { rail: 'solid', wall: 1.3, t: 0.4 }); two((s) => { g.tube([23.4, s * 3.4, 27.6], [22.4, s * 5.8, 31.3], 0.14, 0.14, p.steel, 5); g.tube([28.4, s * 3, 27.6], [29.4, s * 5.4, 31.3], 0.14, 0.14, p.steel, 5); }); y.house(oct(22, 29.8, 3.2, 3, 1.2), 31.6, 33.8, { rail: 'open', win: [[0.9, 90]] }); y.fit('derange10', 25.6, 0, 33.8); g.cyl(25.6, 0, 36, 38.8, 0.32, 0.32, p.steel, p.roof); y.fit('fumo26', 25.6, 0, 38.8);
  two((s) => { y.house(at(oct(23, 28.6, 2, 2, 0.8), 0, s * 8.2), 13.9, 17, { rail: 'open', plain: true }); y.fit('sl8', 25.8, s * 8.2, 17, -s * 1.2); }); y.pole(18.4, 0, 13.9, 47, 0.42, 0.12); y.yard(18.4, 40.6, 5); y.yard(18.4, 35, 3.4); g.tube([18.4, 0, 30], [22.2, 0, 29.6], 0.14, 0.14, p.steel, 5);
  // Two funnels, the boats and cranes in the well between them.
  for (const x of [9.4, -21.4]) { const w = x > 0 ? 7 : 7.6; y.house(oct(x - 8, x + 7, w, w, 1.4), d1, d2 + 1.5, { rail: 'open', ports: 3.2 }); y.stack({ x, z0: d2 + 1.4, z1: x > 0 ? 27.4 : 26.4, l: 5.4, w: 3.9, cap: 'cowl', capH: 2.1, bands: [0.85], pipes: 2 }); y.plat(oct(x - 7.4, x + 7.2, 6, 5.8, 2.2), 20.6, { rail: 'open', prop: [[x - 3.4, 3.6, 17.2], [x - 3.4, -3.6, 17.2], [x + 3.2, 3.6, 17.2], [x + 3.2, -3.6, 17.2]] }); two((s) => { y.lamp(x - 5.6, s * 4.3, 21.2, 0.5); y.lamp(x + 5.4, s * 4.3, 21.2, 0.5); }); }
  two((s) => { y.craft(-6, s * 2.4, d1 + 0.5, 12, 'cabin'); y.craft(-6, s * 6, d1 + 0.5, 11, s > 0 ? 'cabin' : 'cover'); y.craft(-6, s * 9.6, d1 + 0.5, 10, 'cover'); y.crane(2.4, s * 12.6, d1, 7.4, -10, s * 10, 22.4);
    for (const [x, x1] of [[14, 0], [-14, -30]] as const) y.plat(side(box(Math.min(x, x1 || x) - 2, x + 2, 6.6, 11.2), s), d2 + 1.5, { rail: 'open', prop: [[x, s * 10.6, d1], [(x1 || x), s * 10.6, d1]] }); });
  // After control with the mainmast, and the two hangars beside turret C opening toward the stern.
  y.house(oct(-62, -31, 7, 7.8, 1.6), d1, d2 + 1.5, { ports: 3 }); y.house(oct(-55, -35, 4.4, 4.8, 1.2), d2 + 1.5, 16.6, { ports: 2.8 }); g.cyl(-48.6, 0, 16.6, 19.6, 2.8, 2.6, p.steel, p.roof, K.STEEL, 1, 22); y.mark(disc(-48.6, 0, 2.6), 19.6); y.fit('derange10', -48.6, 0, 19.6, Math.PI); g.cyl(-48.6, 0, 21.8, 24.4, 0.3, 0.3, p.steel, p.roof); y.fit('fumo26', -48.6, 0, 24.4, Math.PI); y.seat('sl8', -56, 0, 15, 1.5, Math.PI);
  two((s) => { y.plat(side(box(-49, -43, 7, 10.8), s), d2 + 1.5, { rail: 'open', prop: [[-46, s * 10.2, d1]] }); y.house(side(box(-72.6, -59, 9.4, 17.4), s), z0, d2 + 0.6, { rail: 'open', ports: 3.6 }); y.pane(-72.64, s * 13.4, y.z(-72) + 0.15, 7, 5, Math.PI, shade(p.steel, 0.6), 0, K.STEEL); for (const q of [0, 0.9]) g.tube([-72.6, s * (13 + q), y.z(-73) + 0.08], [-122, s * (13 + q), y.z(-122) + 0.08], 0.06, 0.06, shade(p.steel, 0.7), 4); });
  y.pole(-36, 0, 16.6, 38, 0.56, 0.36); y.legs(-36, 30, -3.2, 2.8, 16.6, 0.22); y.pole(-36, 0, 38, 52, 0.28, 0.08); y.plat(disc(-36, 0, 1.4, 1.4), 32.4, { rail: 'solid', wall: 1.2 }); y.yard(-36, 39, 5.4); y.yard(-36, 45, 2.8); g.tube([-36, 0, 39], [-45, 0, 45.4], 0.12, 0.08, p.steel, 5); y.flag('Germany', -45, 45.4, 3); y.aerial(18.4, 40.6, 4.4, -36, 39, 5);
  // Catapult on the quarterdeck under turret D's guns, with its crane.
  y.catapult(-138, 0, y.z(-138) + 0.9, 32, 0); y.crane(-158, 8, y.z(-158) - 0.1, 6, -146, 2, 16.6);
  y.arm(DE); two((s) => { y.rafts([48, 52], 11.6, d1); y.cowl(-62, s * 6, 1.3, 0.4); y.cowl(86, s * 14, 1.4, 0.5); y.shroom(110, s * 8, 0.8, 0.45); y.shroom(-92, s * 18, 0.9, 0.5); }); y.breakwater(117, 9, 1.3); y.cables(132, 161, 2, 2, 1.1, true); y.anchor(158, 7.8, true, 1.4); y.dress(-160, 126, 70, [[-138, 0, 18]]); return y;
}
const e = (f: Entry['f'], funnels: V3[], paint: string): Entry => ({ f, paint, funnels });
export const REFIT_DESIGN: Record<string, Entry> = { montana: e(montana, [[9.6, 0, 28.7], [-14, 0, 27.6]], 'USA'), montana84: e(montana, [[9.6, 0, 28.7], [-14, 0, 27.6]], 'usn80'), montanaias: e(montana, [[9.6, 0, 28.7], [-14, 0, 27.6]], 'usn80'), h44: e(h44, [[9, 0, 28.8], [-21.8, 0, 27.8]], 'Germany') };
