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
  y.house(oct(18.6, 27, 4.6, 4.2, 1.2), 14.4, 17, { win: [[1, 60]] }); g.cyl(25.2, 0, 17, 18, 1.9, 1.8, p.steel, p.roof, K.STEEL, 1, 20); y.fit('derange7', 25.2, 0, 18); y.fit(tirpitz ? 'fumo26' : 'fumo23', 25.2, 0, 20.5);
  // Tower mast with the admiral's bridge and the foretop.
  y.house(oct(9.2, 18.8, 4, 3.8, 1.4), 14.4, 19.6, { ports: 2.6 }); y.plat(oct(8.6, 19.4, 5.4, 5, 1.8), 19.6, { rail: 'solid' }); y.house(oct(10.8, 17, 3.1, 2.8, 1.2), 19.6, 25.6, { rail: 'none', win: [[3.6, 60]] }); y.plat(oct(14, 21.8, 2, 1.4, 0.7), 23, { rail: 'open' }); y.lamp(20.6, 0, 23, 0.6); y.plat(oct(8.8, 19, 5.2, 4.8, 2), 26, { rail: 'solid', wall: 1.3, t: 0.4 }); two((s) => { g.tube([12, s * 2.9, 22.6], [11, s * 4.8, 25.7], 0.12, 0.12, p.steel, 5); g.tube([16, s * 2.6, 22.6], [17, s * 4.4, 25.7], 0.12, 0.12, p.steel, 5); });
  y.house(oct(10.8, 17.2, 2.7, 2.5, 1), 26, 27.8, { rail: 'open', win: [[0.8, 90]] }); y.fit('derange10', 13.7, 0, 27.8); y.fit(tirpitz ? 'fumo26' : 'fumo23', 13.7, 0, 30.6);
  two((s) => { y.house(at(oct(12.4, 17.8, 1.9, 1.9, 0.8), 0, s * 7.6), 11.6, 14.6, { rail: 'open', plain: true }); y.fit('sl8', 15.1, s * 7.6, 14.6, -s * 1.2); y.wire([7.4, 0, 36], [-7, s * 3.4, 23]); });
  y.house(oct(3.6, 9.4, 3.2, 3.4, 0.6), d1, 19, { ports: 4, rail: 'open' }); y.pole(7.2, 0, 19, 40.8, 0.34, 0.1); y.yard(7.2, 35.6, 4.4); y.yard(7.2, 30, 3);
  // Funnel with its searchlight gallery, a hangar either side of it.
  y.house(oct(-8.6, 4, 4.4, 4.4, 1.2), d1, 11.4, { rail: 'none', plain: true }); y.stack({ x: -2.2, z0: 11.4, z1: 22.2, l: 5.2, w: 3.7, cap: tirpitz ? 'cowl' : 'cowl', capH: 1.8, bands: [0.86], pipes: 2 }); y.plat(oct(-9, 4.6, 5.6, 5.4, 2), 16.8, { rail: 'open', prop: [[-6, 3.9, 13.6], [-6, -3.9, 13.6], [2, 3.9, 13.6], [2, -3.9, 13.6]] });
  two((s) => { y.lamp(-7.4, s * 4.3, 17.4, 0.5); y.lamp(3, s * 4.4, 17.4, 0.5); y.house(at(oct(-8.4, 2.8, 2.9, 2.9, 0.4), 0, s * 7.9), d1, 13, { rail: 'none', plain: true }); y.pane(-8.44, s * 7.9, 7.95, 4.8, 4.4, Math.PI, shade(p.steel, 0.62), 0, K.STEEL); });
  // Catapult deck, cranes, and the after hangar under the mainmast.
  y.catapult(-13, 0, 8.7, 32, Math.PI / 2); two((s) => y.crane(-5, s * 12.4, d1 - 2.1, 7, 6, s * 11.6, 19.6));
  y.house(oct(-31, -17.4, 6.6, 6.6, 0.8), d1, 12, { ports: 3.6 }); y.pane(-17.36, 0, 7.95, 7.4, 3.7, 0, shade(p.steel, 0.62), 0, K.STEEL); y.house(oct(-30, -20, 3.2, 3.2, 0.8), 12, 14.6, { ports: 3 }); y.seat('sl8', -27.4, 0, 15.6, 1.5, Math.PI);
  y.pole(-21.4, 0, 14.6, 33, 0.52, 0.34); y.legs(-21.4, 26, 3, 2.4, 14.6, 0.2); y.pole(-21.4, 0, 33, 47.4, 0.26, 0.07); y.plat(disc(-21.4, 0, 1.3, 1.3), 28.4, { rail: 'solid', wall: 1.2 }); y.yard(-21.4, 34, 5); y.yard(-21.4, 40, 2.6); g.tube([-21.4, 0, 34], [-30.4, 0, 40.8], 0.11, 0.07, p.steel, 5); y.wire([-21.4, 0, 39], [-27.6, 0, 38.7]); y.flag('Germany', -30.4, 40.8, 2.8); y.aerial(7.2, 35.6, 4, -21.4, 34, 4.6);
  y.house(oct(-46, -31, 5.6, 6.2, 1.4), d1, d2 + 0.2, { ports: 3 }); y.house(oct(-43.6, -33, 3.6, 4, 1), 10.2, 12.8, { ports: 2.6 }); g.cyl(-37.8, 0, 12.8, 15.2, 2.5, 2.3, p.steel, p.roof, K.STEEL, 1, 22); y.mark(disc(-37.8, 0, 2.3), 15.2); y.fit('derange10', -37.8, 0, 15.2, Math.PI); if (tirpitz) y.fit('fumo23', -37.8, 0, 18, Math.PI); y.seat('sl8', -47.4, 0, 11.2, 1.5, Math.PI);
  y.arm(ARMS);
  two((s) => { y.craft(-23.4, s * 5, 12, 10.4, 'cabin'); y.craft(8, s * 9.4, 9.9, 10, 'cabin'); g.box(5.2, s * 9.4, d1, 0.3, 1.6, 2.5, p.steel); g.box(10.6, s * 9.4, d1, 0.3, 1.6, 2.5, p.steel); y.craft(-16.4, s * 13.2, 6.4, 7, 'open'); y.rafts([35, 38], 7.6, 7.8); y.cowl(-52, s * 5, 1.3, 0.4); });
  y.breakwater(88, 8, 1.2); y.cables(97, 118, 1.7, 1.8, 1, true); y.anchor(115.5, 6.4, true, 1.2); two((s) => { y.shroom(80, s * 6, 0.8, 0.45); g.box(-117, s * 5, y.z(-117), 1, 0.7, 0.8, p.steel); });
  if (!tirpitz) { y.cross(108, 8, K.TEAK); y.cross(-104, 10, K.TEAK); } y.dress(-116, 95, 56, [[-13, 0, 18], [-104, 0, 8]]); return y;
}
const e = (f: Entry['f'], funnels: V3[], paint = 'Germany'): Entry => ({ f, paint, funnels }); void block;
export const REFIT_KM: Record<string, Entry> = {
  bismarck: e(bismarck, [[-2.2, 0, 24.6]]), tirpitz: e(bismarck, [[-2.2, 0, 24.6]]),
};
