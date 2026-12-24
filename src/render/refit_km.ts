import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DK, Slip, at, disc, oct, oval, sym } from './slip.ts';
import type { Yard } from './yard.ts';

/* German Navy, 1935-45: heights and stations measured from profiles, breadths from type and beam where no plan was to hand. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
const two = (f: (s: number) => void) => { f(1); f(-1); };
const TEAK = hex(0x94826a), HULLG = hex(0x858c90), RED = hex(0x5e2c27);
const ARMS: Parameters<Slip['arm']>[0] = { de38_52: ['bar', 5], de28_54: ['bar', 5], de28_52: ['bar', 4.4], de203_60: ['bar', 3.3], de15_55: ['bar', 2.5], de15_60: ['bar', 3.2], de15_48t: ['bar', 2.2], de105_65: ['ring', 1.7], de88_45: ['ring', 0.9], de37: ['ring', 1], de20: ['ring', 0.5], g7a4: ['bar', 1.3], g7a3: ['bar', 1.2] };
const block = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

function bismarck(c: ShipClass) {
  const y = new Slip(c, 'Germany', { wood: TEAK }), g = y.g, p = y.p, tirpitz = c.id === 'tirpitz';
  y.shell({ side: HULLG, bottom: RED, margin: 0.7, flare: 1.9, full: 9, stem: [[-9.9, 11], [-6, 6.6], [-2, 5.8], [0, 5.4], [4, 2.9], [8.6, 0]], stern: [[-9.9, 17], [-3, 7], [0, 3.6], [3, 1.2], [6.8, 0]], belt: [-88, 84, 0.56, 3.3, 0.28] });
  y.rails(-122, 121, 2.5); y.scuttles(-120, -91, 4.4, 3); y.scuttles(-118, -92, 2.4, 4); y.scuttles(86, 116, 5, 3); y.scuttles(87, 110, 2.8, 4);
  const z0 = y.z(0) - 0.3, d1 = 7.75, d2 = 10;
  // First deck runs from turret B to turret C; the gun houses of the 15 cm battery stand outside it.
  y.house(sym([[51, 5], [42, 9.6], [31, 11.4], [-38, 11.8], [-49, 8.6], [-58, 4.8]]), z0, d1, { top: 'wood', ports: 3 });
  two((s) => { y.plat(block(-46, -28.4, s * 11.4, s * 13.8), d1, { rail: 'none', prop: [[-44, s * 13.2, 5.6], [-37, s * 13.4, 5.6], [-30, s * 13.6, 5.6]] }); y.plat(block(-3, 21.8, s * 11.2, s * 15.4), d1, { rail: 'none', prop: [[-2, s * 15, 5.6], [2.6, s * 15, 5.6], [12.6, s * 15, 5.6], [21, s * 14.8, 5.6]] }); });
  // Forward: the block behind turret B, conning tower and bridge.
  y.house(oval(23, 42.2, 7.2, 5.6, 5.6), d1, 12.7, { ports: 3.4 }); y.house(oct(9, 24, 7.6, 7.6, 1), d1, d2 + 1.6, { ports: 3 }); y.house(oval(9.6, 34.6, 6.4, 5, 5), 11.6, 14.4, { win: [[1.2, 100]] });
  y.plat(oct(29.4, 32.8, 10.6, 9.6, 0.6), 14.4, { rail: 'solid', prop: [[31, 7, 12.6], [31, -7, 12.6]] }); g.cyl(29.4, 0, 14.4, 17, 3.7, 3.5, p.steel, p.roof, K.STEEL, 0.9, 26); y.mark(disc(29.4, 0, 3.5, 3.1), 17); for (const a of [-1, -0.5, 0, 0.5, 1]) y.pane(29.4 + Math.cos(a) * 3.66, Math.sin(a) * 3.28, 16, 0.7, 0.2, a, DK);
  y.house(oct(18.6, 27, 4.6, 4.2, 1.2), 14.4, 17, { win: [[1, 60]] }); g.cyl(25.2, 0, 17, 18, 1.9, 1.8, p.steel, p.roof, K.STEEL, 1, 20); y.fit('derange7', 25.2, 0, 18); y.fit(tirpitz ? 'fumo26' : 'fumo23', 25.2, 0, 21);
  // Tower mast with the admiral's bridge and the foretop.
  y.house(oct(9.2, 18.8, 4, 3.8, 1.4), 14.4, 19.6, { ports: 2.6 }); y.plat(oct(8.6, 19.4, 5.4, 5, 1.8), 19.6, { rail: 'solid' }); y.house(oct(10.8, 17, 3.1, 2.8, 1.2), 19.6, 25.6, { rail: 'none', win: [[3.6, 60]] }); y.plat(oct(14, 21.8, 2, 1.4, 0.7), 23, { rail: 'open' }); y.lamp(20.6, 0, 23, 0.6); y.plat(oct(8.8, 19, 5.2, 4.8, 2), 26, { rail: 'solid', wall: 1.3, t: 0.4 }); two((s) => { g.tube([12, s * 2.9, 22.6], [11, s * 4.8, 25.7], 0.12, 0.12, p.steel, 5); g.tube([16, s * 2.6, 22.6], [17, s * 4.4, 25.7], 0.12, 0.12, p.steel, 5); });
  y.house(oct(10.8, 17.2, 2.7, 2.5, 1), 26, 27.8, { rail: 'open', win: [[0.8, 90]] }); y.fit('derange10', 13.7, 0, 27.8); if (tirpitz) { g.cyl(13.7, 0, 30, 32.8, 0.3, 0.3, p.steel, p.roof); y.fit('fumo26', 13.7, 0, 32.8); }
  two((s) => { y.house(at(oct(12.4, 17.8, 1.9, 1.9, 0.8), 0, s * 7.6), 11.6, 14.6, { rail: 'open', plain: true }); y.fit('sl8', 15.1, s * 7.6, 14.6, -s * 1.2); y.wire([7.4, 0, 36], [-7, s * 3.4, 23]); });
  y.house(oct(3.6, 9.4, 3.2, 3.4, 0.6), d1, 19, { ports: 4, rail: 'open' }); y.pole(7.2, 0, 19, 40.8, 0.34, 0.1); y.yard(7.2, 35.6, 4.4); y.yard(7.2, 30, 3);
  // Funnel with its searchlight gallery, a hangar either side of it.
  y.house(oct(-8.6, 4, 4.4, 4.4, 1.2), d1, 11.4, { rail: 'none', plain: true }); y.stack({ x: -2.2, z0: 11.4, z1: 22.2, l: 5.2, w: 3.7, cap: tirpitz ? 'cowl' : 'cowl', capH: 1.8, bands: [0.86], pipes: 2 }); y.plat(oct(-9, 4.6, 5.6, 5.4, 2), 16.8, { rail: 'open', prop: [[-6, 3.9, 13.6], [-6, -3.9, 13.6], [2, 3.9, 13.6], [2, -3.9, 13.6]] });
  two((s) => { y.lamp(-7.4, s * 4.3, 17.4, 0.5); y.lamp(3, s * 4.4, 17.4, 0.5); y.house(at(oct(-8.4, 2.8, 2.9, 2.9, 0.4), 0, s * 7.9), d1, 13, { rail: 'none', plain: true }); y.pane(-8.44, s * 7.9, 7.95, 4.8, 4.4, Math.PI, shade(p.steel, 0.62), 0, K.STEEL); });
  // Catapult deck, cranes, and the after hangar under the mainmast.
  y.catapult(-13, 0, 8.7, 32, Math.PI / 2); two((s) => y.crane(-5, s * 12.4, d1 - 2.1, 7, 6, s * 11.6, 19.6));
  y.house(oct(-31, -17.4, 6.6, 6.6, 0.8), d1, 12, { ports: 3.6 }); y.pane(-17.36, 0, 7.95, 7.4, 3.7, 0, shade(p.steel, 0.62), 0, K.STEEL); y.house(oct(-30, -20, 3.2, 3.2, 0.8), 12, 14.6, { ports: 3 }); y.seat('sl8', -27.4, 0, 15.6, 1.5, Math.PI);
  y.pole(-21.4, 0, 14.6, 33, 0.52, 0.34); y.legs(-21.4, 26, 3, 2.4, 14.6, 0.2); y.pole(-21.4, 0, 33, 47.4, 0.26, 0.07); y.plat(disc(-21.4, 0, 1.3, 1.3), 28.4, { rail: 'solid', wall: 1.2 }); y.yard(-21.4, 34, 5); y.yard(-21.4, 40, 2.6); g.tube([-21.4, 0, 34], [-30.4, 0, 40.8], 0.11, 0.07, p.steel, 5); y.wire([-21.4, 0, 39], [-27.6, 0, 38.7]); y.flag('Germany', -30.4, 40.8, 2.8); y.aerial(7.2, 35.6, 4, -21.4, 34, 4.6);
  y.house(oct(-46, -31, 5.6, 6.2, 1.4), d1, d2 + 0.2, { ports: 3 }); y.house(oct(-43.6, -33, 3.6, 4, 1), 10.2, 12.8, { ports: 2.6 }); g.cyl(-37.8, 0, 12.8, 15.2, 2.5, 2.3, p.steel, p.roof, K.STEEL, 1, 22); y.mark(disc(-37.8, 0, 2.3), 15.2); y.seat('derange10', -37.8, 0, 15.4, 1.6, Math.PI); y.seat('sl8', -47.4, 0, 11.2, 1.5, Math.PI);
  y.arm(ARMS);
  two((s) => { y.craft(-23.4, s * 5, 12, 10.4, 'cabin'); y.craft(8, s * 9.4, 9.9, 10, 'cabin'); g.box(5.2, s * 9.4, d1, 0.3, 1.6, 2.5, p.steel); g.box(10.6, s * 9.4, d1, 0.3, 1.6, 2.5, p.steel); y.craft(-16.4, s * 13.2, 6.4, 7, 'open'); y.rafts([35, 38], 7.6, 7.8); y.cowl(-52, s * 5, 1.3, 0.4); });
  y.breakwater(88, 8, 1.2); y.cables(97, 118, 1.7, 1.8, 1, true); y.anchor(115.5, 6.4, true, 1.2); two((s) => { y.shroom(80, s * 6, 0.8, 0.45); g.box(-117, s * 5, y.z(-117), 1, 0.7, 0.8, p.steel); });
  if (!tirpitz) { y.cross(108, 8, K.TEAK); y.cross(-104, 10, K.TEAK); } y.dress(-116, 95, 56, [[-13, 0, 18], [-104, 0, 8]]); return y;
}
/** Funnel with the slanting German cap, its searchlight gallery and uptake casing. */
const pipe = (y: Slip, x: number, z0: number, z1: number, l: number, w: number, gal: number, cap: 'cowl' | 'dome' | 'flat' = 'cowl', capH = 2.6) => { y.stack({ x, z0, z1, l, w, cap, capH, bands: [0.85], pipes: 2 }); if (gal) { y.plat(oct(x - l - 2, x + l + 2, w + 1.7, w + 1.7, 1.6), gal, { rail: 'open', prop: [[x - 2, w * 0.95, gal - 2.4], [x - 2, -w * 0.95, gal - 2.4]] }); for (const s of [1, -1]) y.lamp(x + s * 0.2 - 1.5, s * (w + 0.9), gal + 0.6, 0.45); } };
/** Rounded forward face with a bridge window band; the open bridge on top. */
const tower = (y: Slip, x: number, l: number, w: number, z0: number, z1: number, top: number, d: 'derange10' | 'derange7' | 'derange6', radar: string | null) => {
  const g = y.g, p = y.p, h = z1 - z0; y.house(oct(x - l, x + l, w, w * 0.94, 1.3), z0, z0 + h * 0.36, { ports: 2.2 }); y.plat(oct(x - l - 0.8, x + l + 1.8, w + 1.5, w + 1.2, 1.6), z0 + h * 0.36, { rail: 'solid' }); y.house(oct(x - l + 1, x + l - 1, w * 0.8, w * 0.74, 1.1), z0 + h * 0.36, z1, { rail: 'none', win: [[h * 0.44, 60]], ports: 2.4 }); y.plat(oct(x + l - 2, x + l + 3, 1.5, 1.1, 0.5), z0 + h * 0.76, { rail: 'open' }); y.lamp(x + l + 2, 0, z0 + h * 0.76, 0.5);
  y.plat(oct(x - l - 0.4, x + l + 1, w + 1.1, w + 0.8, 1.7), z1, { rail: 'solid', wall: 1.2, t: 0.35 }); two((s) => { for (const q of [-0.4, 0.5]) g.tube([x + q * l, s * w * 0.72, z1 - 3], [x + q * l, s * (w + 0.7), z1 - 0.3], 0.12, 0.12, p.steel, 5); }); y.house(oct(x - l + 1, x + l - 1, w * 0.7, w * 0.66, 0.9), z1, top, { rail: 'open', win: [[(top - z1) * 0.35, 90]] }); y.fit(d, x, 0, top); if (radar) { g.cyl(x, 0, top + 2, top + 4.8, 0.28, 0.28, p.steel, p.roof); y.fit(radar, x, 0, top + 4.8); }
};
function scharnhorst(c: ShipClass) {
  const y = new Slip(c, 'Germany', { wood: TEAK }), g = y.g, p = y.p; y.shell({ side: HULLG, bottom: RED, margin: 0.7, flare: 1.9, full: 9, stem: [[-9.9, 11], [-6, 7], [-2, 6], [0, 5.4], [4, 3], [9.2, 0]], stern: [[-9.9, 16], [-3, 7], [0, 3.4], [3, 1.2], [6.2, 0]], belt: [-76, 70, 0.56, 3, 0.26] }); y.rails(-115, 113, 2.5); y.scuttles(-110, -78, 4, 3); y.scuttles(-74, 72, 4.6, 3.6); y.scuttles(74, 106, 5, 3);
  const z0 = 5.3, d = 7.8; y.house(sym([[40, 4.4], [32, 8], [22, 10.2], [-30, 10.4], [-46, 8.4], [-60.6, 4.8]]), z0, d, { top: 'wood', ports: 3 }); two((s) => { y.plat(side2(-23, -4, 10, 13, s), d, { rail: 'none', prop: [[-21, s * 12.6, 5.6], [-14.6, s * 12.6, 5.6], [-6, s * 12.6, 5.6]] }); y.plat(side2(24, 30, 8.6, 11, s), d, { rail: 'none', prop: [[25, s * 10.6, 5.6], [29, s * 10.2, 5.6]] }); });
  y.house(oval(9.6, 33, 6.8, 5.4, 5.4), d, 10.8, { ports: 2.8 }); y.house(oval(9.8, 32, 6, 4.8, 4.8), 10.8, 13.5, { win: [[1.2, 100]] }); y.plat(oct(25, 28.2, 9.4, 8.6, 0.6), 13.5, { rail: 'solid', prop: [[26.6, 5.4, 11.6], [26.6, -5.4, 11.6]] }); g.cyl(20.4, 0, 13.5, 15.2, 2.6, 2.4, p.steel, p.roof, K.STEEL, 1, 22); y.mark(disc(20.4, 0, 2.4), 15.2); y.fit('derange7', 20.4, 0, 15.2);
  y.house(oct(3.6, 14, 4.8, 4.8, 1.2), d, 13.6, { ports: 2.8 }); tower(y, 8.8, 4.4, 3.4, 13.6, 25, 27, 'derange10', 'fumo26'); two((s) => { y.house(at(oct(-2.2, 2.2, 1.8, 1.8, 0.7), 8, s * 6.6), d, 14.2, { rail: 'open', plain: true }); y.seat('sl8', 8, s * 7.4, 14.6, 1.1, -s); }); y.pole(2.6, 0, 13.6, 37.6, 0.32, 0.1); y.yard(2.6, 30, 4); g.tube([2.6, 0, 25.4], [5.6, 0, 25], 0.14, 0.14, p.steel, 5);
  y.house(oct(-14.4, -0.4, 6, 6, 1.4), d, 10.6, { ports: 3 }); pipe(y, -7, 10.6, 21.6, 4.1, 3.2, 18); two((s) => { y.seat('sl8', -13, s * 6.4, 12, 1.5, -s * 1.8); y.craft(-2.6, s * 7.6, 8.3, 9.6, 'cabin'); });
  // Hangar under the turntable catapult.
  y.house(oct(-40.4, -20, 6.8, 6.8, 0.8), d, 12.6, { ports: 3.4 }); y.pane(-19.96, 0, d + 0.2, 8, 4.2, 0, shade(p.steel, 0.6), 0, K.STEEL); g.cyl(-32, 0, 12.6, 13.4, 2.4, 2, p.steel, p.roof); y.catapult(-32, 0, 13.8, 16, 0.25); y.crane(-22.6, 8.8, 7.6, 6, -10, 9.6, 16); y.craft(-21, -8.8, 8.3, 9, 'cover');
  y.house(oct(-56, -41, 5.8, 6.2, 1.4), d, 10.2, { ports: 2.8 }); g.cyl(-48.6, 0, 10.2, 12, 2.3, 2.1, p.steel, p.roof, K.STEEL, 1, 20); y.mark(disc(-48.6, 0, 2.1), 12); y.seat('derange10', -48.8, 0, 12.2, 1.6, Math.PI); y.house(oct(-43.6, -39.6, 2, 2, 0.6), 10.2, 15.6, { ports: 3 }); y.pole(-41.6, 0, 15.6, 44.6, 0.42, 0.1); y.legs(-41.6, 26, 2.2, 2, 12.6, 0.24); y.plat(oct(-43.8, -39.6, 1.8, 1.8, 0.6), 19.6, { rail: 'solid' }); y.lamp(-43, 0, 19.6, 0.4); y.yard(-41.6, 33.4, 4.4); y.ensign(-41.6, 29, 2.8, 3); y.aerial(2.6, 30, 3.6, -41.6, 33.4, 4);
  y.arm(ARMS); two((s) => { y.rafts([35, 37.4], 6, 7.9); y.cowl(-64, s * 9, 1.3, 0.45); y.shroom(62, s * 8, 0.8, 0.45); }); y.breakwater(74, 7, 1.2); y.cables(82, 104, 1.5, 1.8, 0.9, true); y.anchor(103, 6.8, true, 1.1); y.dress(-112, 80, 50); return y;
}
const side2 = (x0: number, x1: number, y0: number, y1: number, s: number): P2[] => block(x0, x1, s * y0, s * y1);
function grafspee(c: ShipClass) {
  const y = new Slip(c, 'Germany', { wood: TEAK }), g = y.g, p = y.p; y.shell({ side: HULLG, bottom: RED, margin: 0.5, flare: 1.5, full: 8, stem: [[-7.3, 6.4], [-4, 1.6], [-1, 1.6], [2, 1.4], [8, 0]], stern: [[-7.3, 11], [-2, 4], [0, 1.8], [5.2, 0]] }); y.bulge(-58, 56, -6.2, -0.65, 0.7); y.rails(-91, 90, 2.4); y.scuttles(-88, -58, 3.6, 2.8); y.scuttles(-52, 86, 5.4, 3); y.scuttles(-50, 80, 3, 4);
  const z0 = 6.6, d = 9.3; y.house(sym([[38.6, 3.4], [33, 6.6], [20, 7.4], [-22, 7.4], [-34.6, 4.6]]), z0, d, { top: 'wood', ports: 2.8 });
  y.house(oct(15.6, 32, 5, 4, 1.6), d, 12.1, { win: [[1.2, 95]], ports: 2.8 }); g.cyl(28, 0, 12.1, 13.6, 1.9, 1.8, p.steel, p.roof, K.STEEL, 1, 20); y.mark(disc(28, 0, 1.8), 13.6); y.seat('derange6', 28, 0, 14.4, 1.2); y.house(oct(16, 25.6, 3.6, 3.4, 1), 12.1, 14.4, { win: [[1.1, 90]], rail: 'solid' });
  tower(y, 20.6, 3.4, 2.7, 14.4, 24, 25.4, 'derange10', null); two((s) => y.seat('wackel', 13.6, s * 4.4, 11.2, 0.9, -s * 1.3)); y.pole(16.4, 0, 14.4, 33, 0.22, 0.08); y.yard(16.4, 27, 3.4);
  y.house(oct(-4.4, 9, 4.4, 4.4, 1.2), d, 11.4, { ports: 3 }); pipe(y, 3.2, 11.4, 20.4, 3.2, 2.6, 16.8, 'dome', 1.3); y.pole(-2, 0, 11.4, 31.6, 0.3, 0.1); y.yard(-2, 28, 3); g.tube([-2, 0, 19.6], [0.4, 0, 19.4], 0.14, 0.14, p.steel, 5); y.ensign(-2, 25.4, 2.4, 2.4);
  g.cyl(-14.4, 0, d, 10.6, 2, 1.7, p.steel, p.roof); y.catapult(-14.4, 0, 10.8, 13, 0.3); two((s) => { y.crane(-2, s * 7.4, 6.9, 7, -13, s * 8, 17); y.craft(12, s * 5.6, 9.8, 9, 'cabin'); y.craft(-10.4, s * 5.6, 9.8, 7.6, 'cover'); });
  y.house(oct(-30, -18.6, 3.8, 3.8, 1.2), d, 11.4, { ports: 2.4 }); g.cyl(-22.6, 0, 11.4, 12.8, 1.9, 1.7, p.steel, p.roof, K.STEEL, 1, 20); y.mark(disc(-22.6, 0, 1.7), 12.8); y.fit('derange10', -22.6, 0, 12.8, Math.PI); y.seat('wackel', -29.8, 0, 12.4, 0.8, Math.PI);
  y.arm(ARMS); two((s) => { y.cowl(36, s * 3, 1.3, 0.4); y.rafts([30], 6.6, 9.4); }); y.breakwater(66, 6, 1); y.cables(68, 84, 1.1, 1.3, 0.7, true); y.anchor(84.6, 5.8, true, 0.95); y.dress(-88, 66, 36); return y;
}
function prinzeugen(c: ShipClass) {
  const y = new Slip(c, 'Germany', { wood: TEAK }), g = y.g, p = y.p; y.shell({ side: HULLG, bottom: RED, margin: 0.5, flare: 1.8, full: 8, stem: [[-7.2, 9.6], [-4, 5.6], [0, 4.6], [4, 2.6], [9, 0]], stern: [[-7.2, 13], [-2, 5], [0, 2.4], [6, 0]] }); y.bulge(-66, 64, -6, -0.65, 0.8); y.rails(-104, 102, 2.4); y.scuttles(-100, -70, 3.8, 2.8); y.scuttles(-66, 98, 4.6, 3); y.scuttles(-60, 90, 2.4, 4);
  const z0 = 5.5, d = 8.5; y.house(sym([[52, 3.2], [42, 6.4], [30, 7.8], [-30, 7.8], [-42, 6.2], [-52, 3.2]]), z0, d, { ports: 2.8 }); two((s) => { for (const x of [30.4, 4, -29.6]) y.plat(at(oct(-2.4, 2.4, 1.6, 1.6, 0.5), x, s * 8), d, { rail: 'none', prop: [[x - 1.6, s * 9.2, 5.8], [x + 1.6, s * 9.2, 5.8]] }); });
  y.house(oval(22, 42.8, 5.4, 4.6, 4.6), d, 10.7, { ports: 2.6 }); y.house(oval(22, 39.6, 4.8, 4, 4), 10.7, 13.3, { win: [[1.2, 100]] }); y.plat(oct(33, 35.8, 8, 7.4, 0.5), 13.3, { rail: 'solid', prop: [[34.4, 4.4, 11.4], [34.4, -4.4, 11.4]] }); g.cyl(31.4, 0, 13.3, 14.6, 2, 1.8, p.steel, p.roof, K.STEEL, 1, 20); y.mark(disc(31.4, 0, 1.8), 14.6); y.seat('derange7', 31.4, 0, 15, 1.4);
  y.house(oct(16.6, 26, 4, 4, 1), d, 13.3, { ports: 2.6 }); tower(y, 21.4, 3.8, 3, 13.3, 24.4, 26.2, 'derange7', 'fumo26'); two((s) => { y.seat('sl8', 20.4, s * 7, 13.8, 1.5, -s); y.seat('sl8', -23, s * 5, 13.4, 1.4, -s * 2); }); y.pole(15.8, 0, 13.3, 38, 0.28, 0.09); y.yard(15.8, 29, 3.6); g.tube([15.8, 0, 24.6], [18.4, 0, 24.4], 0.14, 0.14, p.steel, 5);
  y.house(oct(2.4, 14.6, 4.6, 4.6, 1.2), d, 10.8, { ports: 2.8 }); pipe(y, 8.6, 10.8, 21.4, 4, 2.8, 16.4, 'cowl', 3.2);
  y.house(oct(-19, 1.6, 5.4, 5.4, 0.8), d, 11.4, { ports: 3 }); y.pane(1.64, 0, d + 0.2, 6.6, 2.5, 0, shade(p.steel, 0.6), 0, K.STEEL); g.cyl(-4, 0, 11.4, 12.2, 2, 1.8, p.steel, p.roof); y.catapult(-4, 0, 12.5, 13.5, 0.12); two((s) => { y.crane(0.4, s * 8, 5.7, 6, 11.6, s * 8, 15.6); y.craft(11, s * 6.4, 9, 9, 'cabin'); y.craft(-17, s * 6.8, 9, 7.6, 'cover'); });
  y.house(oct(-45.4, -26, 4.6, 5, 1.4), d, 10.8, { ports: 2.8 }); y.house(oct(-42.6, -30, 3.4, 3.4, 1), 10.8, 12.9, { ports: 2.4 }); g.cyl(-38.2, 0, 12.9, 14, 1.9, 1.7, p.steel, p.roof, K.STEEL, 1, 20); y.mark(disc(-38.2, 0, 1.7), 14); y.seat('derange7', -38.2, 0, 14.4, 1.4, Math.PI); y.pole(-21, 0, 8.5, 44, 0.4, 0.1); y.legs(-21, 25, 2.2, 1.8, 11.4, 0.22); y.plat(oct(-23, -19.4, 1.7, 1.7, 0.6), 19.4, { rail: 'solid' }); y.lamp(-22.4, 0, 19.4, 0.4); y.yard(-21, 34, 4); y.ensign(-21, 29, 2.6, 2.8); y.aerial(15.8, 29, 3.2, -21, 34, 3.6);
  y.arm(ARMS); two((s) => { y.rafts([45, 47], 3.6, 8.6); y.cowl(-57, s * 6, 1.2, 0.4); y.shroom(68, s * 5, 0.7, 0.4); }); y.breakwater(74, 6, 1.1); y.cables(78, 97, 1.2, 1.4, 0.8, true); y.anchor(95, 6.4, true, 1); y.dress(-100, 74, 42); return y;
}
function koln(c: ShipClass) {
  const y = new Slip(c, 'Germany', { wood: TEAK }), g = y.g, p = y.p; y.shell({ side: HULLG, bottom: RED, margin: 0.4, flare: 1.7, full: 6, stem: [[-6.3, 5], [-3, 1.8], [0, 1.6], [8.4, 0]], stern: [[-6.3, 11], [-2, 3], [0, 1.4], [4.8, 0]] }); y.rails(-85, 84, 2.3); y.scuttles(-82, 16, 3.2, 2.6); y.scuttles(24, 80, 5, 2.6); y.scuttles(24, 78, 2.8, 3);
  const z0 = 4.2, d = 7.2; y.house(sym([[20.2, 4.6], [-8, 4.8], [-34, 5], [-44.4, 3.4]]), z0, d, { ports: 2.4 }); y.house(oct(20, 50, 4.6, 3.2, 1.6), 6.2, 9.2, { ports: 2.6 });
  y.house(oval(32.6, 48, 4, 3.4, 3.4), 9.2, 11.6, { win: [[1.1, 100]] }); y.house(oct(33.4, 44.6, 3.4, 2.8, 1), 11.6, 13.8, { win: [[1, 90]], rail: 'solid' }); y.plat(oct(39, 41.4, 6, 5.6, 0.5), 11.6, { rail: 'solid', prop: [[40.2, 3.6, 10], [40.2, -3.6, 10]] }); y.seat('derange6', 46, 0, 14, 1.2);
  // Tubular tower mast with the foretop on it.
  g.cyl(37, 0, 13.8, 23, 1.6, 1.3, p.steel, p.roof, K.STEEL, 1, 18); y.plat(disc(37, 0, 2.6, 2.4), 17.6, { rail: 'solid' }); y.house(oct(34.4, 39.6, 2, 2, 0.8), 23, 25, { win: [[0.8, 100]] }); y.under(oct(34.4, 39.6, 2, 2, 0.8), 23); two((s) => g.tube([37, s * 1.3, 20.8], [37, s * 1.9, 23], 0.12, 0.12, p.steel, 5)); y.seat('derange6', 37.4, 0, 25.2, 1.2); y.pole(34.2, 0, 13.8, 31.4, 0.2, 0.08); y.yard(34.2, 23, 4);
  y.house(oct(23, 32, 3.4, 3.4, 1), 9.2, 10.4, { rail: 'none', plain: true }); pipe(y, 28, 10.4, 18.6, 2.5, 1.9, 0, 'dome', 1); y.house(oct(2, 12, 3.2, 3.2, 1), d, 9, { ports: 2.6 }); pipe(y, 7.2, 9, 18.6, 2.5, 1.9, 15.4, 'dome', 1); y.pole(4, 0, 9, 31, 0.24, 0.08); y.yard(4, 25.6, 3.4); y.ensign(4, 22.6, 2.2, 2.2); y.aerial(34.2, 23, 3.4, 4, 25.6, 3); g.tube([9.8, 0, 9.4], [16.4, 0, 14.2], 0.16, 0.1, p.steel, 6);
  y.house(oct(-23.4, -7.6, 3.6, 3.4, 1), d, 9.5, { ports: 2.4 }); y.house(oct(-19.6, -13, 2.4, 2.4, 0.8), 9.5, 11.8, { ports: 2.2 }); y.seat('derange6', -16.4, 0, 12, 1.2, Math.PI); g.cyl(-10.4, 0, 9.5, 13.6, 1.1, 1, p.steel, p.roof, K.STEEL, 1, 16); y.mark(disc(-10.4, 0, 1), 13.6); y.lamp(-10.4, 0, 13.6, 0.5); y.arm(ARMS);
  two((s) => { y.craft(18, s * 2.6, 7.7, 7.6, 'cover'); y.craft(-2, s * 2.8, 7.7, 7.6, 'cover'); y.rafts([-31, -34], 3.8, 7.3); y.cowl(51.6, s * 2.6, 1.1, 0.35); g.box(-72, s * 3.3, y.z(-72) + 0.05, 24, 0.12, 0.14, p.dark, shade(p.steel, 1.1)); g.box(-72, s * 2.1, y.z(-72) + 0.05, 24, 0.12, 0.14, p.dark, shade(p.steel, 1.1)); }); y.breakwater(64, 5, 0.9); y.cables(66, 79, 0.8, 1, 0.6); y.anchor(78, 5.6, true, 0.8); y.dress(-82, 62, 30, [[-72, 0, 12]]); return y;
}
const e = (f: Entry['f'], funnels: V3[], paint = 'Germany'): Entry => ({ f, paint, funnels }); void block;
export const REFIT_KM: Record<string, Entry> = {
  bismarck: e(bismarck, [[-2.2, 0, 24.6]]), tirpitz: e(bismarck, [[-2.2, 0, 24.6]]),
  scharnhorst: e(scharnhorst, [[-7, 0, 23.6]]), grafspee: e(grafspee, [[3.2, 0, 20.6]]), prinzeugen: e(prinzeugen, [[8.6, 0, 24]]), konigsberg: e(koln, [[28, 0, 18.8], [7.2, 0, 18.8]]),
};
