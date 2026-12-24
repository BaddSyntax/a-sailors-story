import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { hullAt } from '../sim/ships.ts';
import { DK, Slip, disc, oct, oval, sym } from './slip.ts';
import type { House } from './slip.ts';
import type { Yard } from './yard.ts';

/* Ships of 1906 to 1918. Gun, funnel, mast and deck positions were measured from profiles; everything is built deck by deck. */
export type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
export const two = (f: (s: number) => void) => { f(1); f(-1); };
export const RNG = hex(0x727b7f), HSF = hex(0x7d8587), RED = hex(0x6b2f29), TEAK = hex(0x8c7a60);
export const ARMS: Parameters<Slip['arm']>[0] = { uk12_45: ['bar', 4.3], uk135_45: ['bar', 4.45], uk15_42: ['bar', 4.9], de305_50: ['bar', 4.45], de28_50: ['bar', 4.3], de38_45: ['bar', 5.1], de21_40: ['bar', 3], uk6_45c: ['none', 0], de15_45c: ['none', 0], de21_40c: ['none', 0], uk6_45: ['ring', 1.5], de15_45: ['ring', 1.5], uk4_50: ['ring', 1.1], uk4_40: ['ring', 1.05], uk12pdr: ['ring', 0.75], de88tb: ['ring', 0.85], de105_45: ['ring', 1.05], ukt2: ['ring', 1.1], det1: ['ring', 0.8], det2: ['ring', 1] };

/** Recessed ports behind the guns of a battery in the ship's side. */
export function ports(y: Slip, w: string, l = 4.4, h = 1.75) {
  for (const m of y.c.mounts) if (m.w === w) { const s = Math.sign(m.y), q = y.skinAt(m.x, m.z + 1.2); for (const d of [-1, 1]) y.pane(m.x + d * l * 0.42, s * (y.skinAt(m.x + d * l * 0.42, m.z + 1.2).y + 0.035), m.z + 0.35, l * 0.5, h, s * q.ang, shade(y.o.side, 0.42), 0, K.STEEL); }
}
/** Fighting top: a tub on brackets with a roof on stanchions. */
export function top(y: Slip, x: number, z: number, r: number, h = 1.5, roof = true, l = r) {
  const { g, p } = y, d = disc(x, 0, l, r, 18); g.cyl(x, 0, z - 1.1, z - 0.2, r * 0.42, r * 0.42, p.steel, null, K.STEEL, 1.9, 16); y.plat(d, z, { rail: 'solid', wall: h * 0.62 });
  if (!roof) return; for (const a of [0.6, 1.8, 3, 4.3, 5.5]) g.tube([x + Math.cos(a) * l * 0.92, Math.sin(a) * r * 0.92, z], [x + Math.cos(a) * l * 0.92, Math.sin(a) * r * 0.92, z + h + 0.35], 0.06, 0.06, p.steel, 4); g.prism(disc(x, 0, l * 1.02, r * 1.02, 18), z + h + 0.3, z + h + 0.45, p.steel, p.roof, K.DECK); y.under(disc(x, 0, l * 1.02, r * 1.02, 18), z + h + 0.3);
}
/** Star of struts under a top, spreading from the mast. */
const spread = (y: Slip, x: number, z0: number, z1: number, l: number, w: number) => { for (const [a, b] of [[1, 0.6], [1, -0.6], [-1, 0.6], [-1, -0.6]]) y.g.tube([x, 0, z0], [x + a * l, b * w, z1], 0.09, 0.07, y.p.steel, 4); };
/** British tripod foremast: vertical pole, two struts, control top, director above it, topmast abaft. */
export function tripod(y: Slip, o: { x: number; z0: number; zt: number; dx: number; dy: number; l: number; w: number; tm: number; ztm: number; yd?: number; dir?: boolean; low?: number }) {
  const { g, p } = y; y.pole(o.x, 0, o.z0, o.zt, 0.62, 0.5); y.legs(o.x, o.zt - 3.4, o.dx, o.dy, o.z0, 0.42); spread(y, o.x, o.zt - 3.2, o.zt - 0.2, o.l * 0.8, o.w);
  y.house(oval(o.x - o.l, o.x + o.l, o.w, o.w, o.w * 0.9, o.w * 0.5), o.zt, o.zt + 2.2, { win: [[1.05, 150]], winH: 0.7, rail: 'open', doors: false }); y.under(oval(o.x - o.l, o.x + o.l, o.w, o.w, o.w * 0.9, o.w * 0.5), o.zt);
  if (o.dir) { g.cyl(o.x + 0.3, 0, o.zt + 2.2, o.zt + 3.9, 1.5, 1.4, p.steel, p.roof, K.STEEL, 1, 16); for (const a of [-0.5, 0, 0.5]) y.pane(o.x + 0.3 + Math.cos(a) * 1.47, Math.sin(a) * 1.47, o.zt + 3, 0.5, 0.4, a, DK); }
  if (o.low) top(y, o.x, o.low, 1.7, 1.5); y.pole(o.tm, 0, o.zt + 2.2, o.ztm, 0.24, 0.08); const yy = o.yd ?? o.ztm - 5; y.yard(o.tm, yy, 4.6, 0.1); y.yard(o.tm, o.ztm - 2, 2, 0.07); y.stays(o.tm, o.ztm - 0.6, [[o.x + o.l, 0, o.zt + 2.2]]);
}
/** Lamp towers beside a funnel. */
export const lampTower = (y: Slip, x: number, yy: number, z0: number, z1: number, r = 0.95) => two((s) => { y.g.cyl(x, s * yy, z0, z1 - 0.5, r * 0.8, r * 0.7, y.p.steel, y.p.roof, K.STEEL, 1, 12); y.g.cyl(x, s * yy, z1 - 0.5, z1, r * 1.35, r * 1.35, y.p.steel, y.p.roof, K.STEEL, 1, 14); y.mark(disc(x, s * yy, r, r, 10), z1); y.lamp(x, s * yy, z1, 0.5); });
/** Boats in a nest on the deck below, on one side and the other. */
export const nestBoats = (y: Slip, xs: number[], yy: number, l: number, kind: 'open' | 'cover' | 'cabin' | 'whaler' = 'open') => { for (const x of xs) two((s) => y.craft(x, s * yy, y.floor(x, s * yy) + 0.55, l, kind)); };
/** Boom derrick at the foot of a mast. */
export const boom = (y: Slip, a: V3, b: V3, head: V3) => { y.g.tube(a, b, 0.2, 0.12, shade(y.p.steel, 0.95), 6); y.wire(b, head, 0.03); };
/** Navigating bridge on struts with its chart house, wings out to the beam. */
export function bridge(y: Slip, x0: number, x1: number, w: number, wing: number, z: number, o: { house?: number; canopy?: boolean; under?: number } = {}) {
  const u = o.under ?? y.floor(x0 + 0.6, 0, z - 0.3); two((s) => { for (const x of [x0 + 0.8, x1 - 0.8]) y.g.tube([x, s * (w - 0.5), u], [x, s * (w - 0.5), z - 0.2], 0.12, 0.12, y.p.steel, 6); });
  y.plat(sym([[x1, w * 0.55], [x1 - 0.8, w], [x1 - 1.2, wing], [x1 - 3, wing], [x1 - 3.4, w], [x0, w]]), z, { rail: 'solid', wall: 1.15, prop: [[x1 - 2.1, wing * 0.55, y.floor(x1 - 2.1, wing * 0.55, z - 1)], [x1 - 2.1, -wing * 0.55, y.floor(x1 - 2.1, -wing * 0.55, z - 1)]] });
  if (o.house) y.house(oct(x0 + 0.5, x0 + 0.5 + o.house, w * 0.55, w * 0.55, 0.5), z, z + 2.2, { win: [[1, 135]], rail: 'open' });
}
/** Conning tower: an armoured drum with sighting slits. */
export function tower(y: Slip, x: number, z0: number, z1: number, l: number, w: number) { const p = y.p; y.g.prism(disc(x, 0, l, w, 24), z0, z1, p.steel, p.roof, K.DECK, disc(x, 0, l * 0.96, w * 0.96, 24)); y.mark(disc(x, 0, l * 0.96, w * 0.96, 24), z1); for (let a = -2.4; a <= 2.41; a += 0.6) y.pane(x + Math.cos(a) * l * 0.985, Math.sin(a) * w * 0.985, z1 - 0.75, 0.75, 0.16, a, DK); }
const ground = (y: Slip, x0: number, x1: number, n: number, back: number, st: number) => { y.breakwater(back, y.hb(back) * 0.62, 0.95); y.ensign(st, y.z(st + 1) + 3.4, 2.6, 1.4); y.pole(st, 0, y.z(st + 1), y.z(st + 1) + 4.6, 0.09, 0.05); y.dress(x0, x1, n); };
export { ground };
const plate = (c: ShipClass, side: V3, paint: string) => { const y = new Slip(c, paint, { wood: TEAK }); y.deckAt = (x) => (x > c.L * 0.36 ? [shade(y.p.roof, 0.92), K.DECK] : [TEAK, K.TEAK]); void side; return y; };
export { plate };

function dreadnought(c: ShipClass) {
  const y = plate(c, RNG, 'Britain'), p = y.p, g = y.g; y.shell({ side: RNG, bottom: RED, margin: 0.55, flare: 1.4, full: 8, belt: [-62, 72, 0.56, 1.7, 0.16], stem: [[-8.1, 5], [-5.5, 1.4], [-2.6, 0], [0, 0.4], [8.5, 1]], stern: [[-8.1, 13], [-4, 6], [0, 1.2], [5, 0]] });
  y.rails(-79, 26, 2.4); y.rails(28, 79, 2.4); y.scuttles(-70, 60, 3.4, 2.7); y.scuttles(30, 76, 6.1, 3.3); const d = y.z(0);
  // Central deckhouse between the wing turrets, carrying the boat deck.
  y.house(sym([[27.2, 5], [17, 3.4], [6.5, 3.4], [4, 5.4], [-9.6, 5.4]]), d, 9.6, { top: 'wood', ports: 3 }); y.plat(sym([[24.6, 6.2], [17, 3.6], [6.6, 3.6], [4.4, 6.6], [-9.6, 6.6]]), 9.75, { rail: 'open', top: 'wood' });
  // Bridge and conning tower abaft A turret.
  y.house(oct(25.2, 31, 4.2, 3.6, 0.9, 1.4), y.z(29), 10.4, { win: [[1.7, 60]] }); tower(y, 28.6, 10.4, 13.3, 2.2, 2.4); y.house(oct(18.6, 26.2, 3, 3, 0.8), 9.75, 12.7, {}); bridge(y, 25, 32.6, 3.4, 8.6, 15, { house: 3.8 }); y.seat('brrange9', 30.6, 0, 16.6, 0.5);
  y.stack({ x: 22, z0: 12.7, z1: 20, l: 2.6, w: 1.75, cap: 'flat', capH: 1.4, bands: [0.35], pipes: 2 }); y.stack({ x: -3.7, z0: 9.75, z1: 20, l: 3.1, w: 1.95, cap: 'flat', capH: 1.4, bands: [0.45], pipes: 2 });
  tripod(y, { x: 15.6, z0: 9.75, zt: 27.6, dx: 3.4, dy: 2.7, l: 2.7, w: 2.5, tm: 13.7, ztm: 46, dir: false, low: 17 });
  // After control position and its short tripod.
  y.house(oct(-37.4, -32.6, 2.8, 2.8, 0.8), y.z(-34), 7.7, {}); y.house(oct(-37, -33, 2, 2, 0.6), 7.7, 9.7, { rail: 'solid' }); y.pole(-34.8, 0, 9.7, 26, 0.42, 0.12); y.legs(-34.8, 15.4, 1.4, 1.5, 9.7, 0.26); y.plat(oct(-37.4, -31.6, 2.2, 2.2, 0.8), 15.2, { rail: 'solid' }); y.lamp(-32.6, 1.2, 15.2, 0.4); y.lamp(-32.6, -1.2, 15.2, 0.4); y.yard(-34.8, 24, 3.4); y.aerial(13.7, 41, 4, -34.8, 24, 3);
  y.lamp(24.4, 4.6, 9.75, 0.5); y.lamp(24.4, -4.6, 9.75, 0.5); y.seat('brrange9', -33.6, 0, 11.2, 0.5, Math.PI); boom(y, [-33.8, 0, 7.9], [-26.6, 0, 18.5], [-34.8, 0, 20]);
  nestBoats(y, [1.4], 2.6, 9.2, 'cabin'); nestBoats(y, [-6.8], 4.9, 6.6, 'open'); two((s) => { y.davit(19.4, s * 6.9, 10, 8, s, 'whaler'); y.cowl(-8.4, s * 2.6, 1.9, 0.5); y.cowl(17.4, s * 2.4, 1.8, 0.45, 0, 9.75); });
  y.arm(ARMS); y.cables(64, 77.6, 1.5, 1, 0.75); y.anchor(75.6, 5.4, true, 0.95); ground(y, -74, 60, 44, 57, -77.5); void p; void g; return y;
}

function ironduke(c: ShipClass) {
  const y = plate(c, RNG, 'Britain'), { g, p } = y; y.shell({ side: RNG, bottom: RED, margin: 0.6, flare: 1.4, full: 8, belt: [-68, 78, 0.56, 2.4, 0.18], stem: [[-9, 5.4], [-6, 1.5], [-2.8, 0], [0, 0.35], [8.8, 1.1]], stern: [[-9, 14], [-4, 6], [0, 1.3], [5.4, 0]] });
  ports(y, 'uk6_45c'); y.rails(-94, 0, 2.5); y.rails(1.4, 93.5, 2.5); y.scuttles(-86, 12, 3.6, 2.9); y.scuttles(58, 88, 5.8, 2.8);
  // Forecastle deck houses: battery deck level, bridge base, conning tower.
  y.house(oct(1, 38, 6.4, 7.2, 2, 3), y.z(20), 10, { top: 'wood', ports: 3.2 }); y.house(oct(15.4, 31.4, 5, 4.2, 1.2, 1.8), 10, 12.6, {}); tower(y, 28.4, 12.6, 15.9, 2.6, 2.6); y.seat('brrange9', 28.6, 0, 16.5, 1);
  y.house(oct(17, 24.4, 3.2, 2.8, 0.8), 12.6, 15.4, {}); bridge(y, 16.4, 25.6, 3.4, 8, 16.2, { house: 4.6 }); y.plat(oct(18.6, 25.6, 3.2, 3, 0.8), 19.4, { rail: 'solid', prop: [[24.6, 2.4, 16.2], [24.6, -2.4, 16.2], [19.2, 2.4, 18.4], [19.2, -2.4, 18.4]] }); y.house(oct(19.4, 23, 1.9, 1.9, 0.5), 19.4, 21.4, { win: [[0.9, 120]] }); y.seat('brrange9', 24.2, 0, 20.6, 0.4);
  tripod(y, { x: 20.7, z0: 10, zt: 30.4, dx: -4.6, dy: 3.3, l: 3.7, w: 3, tm: 18.8, ztm: 45, dir: true });
  y.stack({ x: 13.6, z0: 10, z1: 24.6, l: 2.25, w: 1.75, cap: 'flat', capH: 1.6, bands: [0.7], pipes: 2 }); y.stack({ x: -1.9, z0: y.z(-2), z1: 24.6, l: 2.35, w: 2.1, cap: 'flat', capH: 1.6, bands: [0.7], pipes: 2 }); y.house(oct(-5, 0.6, 3.4, 3.4, 0.8), y.z(-3), 9.4, { rail: 'open' });
  lampTower(y, -5, 2.4, 9.4, 17.2, 0.95); lampTower(y, -0.6, 3.6, 7.4, 16, 0.85); y.pole(2.9, 0, 10, 24.6, 0.32, 0.2); boom(y, [3.4, 0, 11], [11, 0, 16.6], [2.9, 0, 23.6]);
  // After superstructure and control tower.
  y.house(oct(-37.4, -26.4, 5.6, 5.6, 1.6), y.z(-32), 8.2, { ports: 2.9, top: 'wood' }); y.house(oct(-34.8, -26.8, 3.2, 3.2, 0.9), 8.2, 12.9, { ports: 2.4 }); tower(y, -32.4, 12.9, 14.9, 1.5, 1.7); y.seat('brrange9', -29, 0, 13.4, 0.5, Math.PI); y.pole(-31, 0, 12.9, 33, 0.26, 0.1); y.yard(-31, 30.6, 3.6); y.aerial(18.8, 40, 4.4, -31, 30.6, 3.3); two((s) => { y.lamp(-28, s * 2.4, 13.4, 0.5); y.lamp(-34, s * 2.3, 13.4, 0.5); });
  nestBoats(y, [6.4], 4.2, 10.4, 'cabin'); nestBoats(y, [7.2], 1.7, 8.4, 'open'); two((s) => { y.davit(-24.6, s * 9.4, 7, 8.6, s, 'whaler'); y.craft(-34, s * 8.2, y.z(-34) + 0.5, 9, 'cover'); y.cowl(10.4, s * 5.4, 1.7, 0.5); y.cowl(-25.4, s * 4, 2, 0.5, 0); y.cowl(35.6, s * 5.8, 1.4, 0.45); });
  y.rafts([25, 29], 6.6, 10); y.arm(ARMS); y.cables(70, 90.4, 1.7, 1.1, 0.85); y.anchor(88, 5.7, true, 1.05); ground(y, -90, 66, 54, 67, -91.6); void g; void p; return y;
}

function lion(c: ShipClass) {
  const y = plate(c, RNG, 'Britain'); y.shell({ side: RNG, bottom: RED, margin: 0.6, flare: 1.5, full: 7, belt: [-82, 88, 0.56, 2.4, 0.16], stem: [[-8.4, 6], [-5.6, 1.6], [-2.6, 0], [0, 0.35], [9, 1.2]], stern: [[-8.4, 16], [-4, 7], [0, 1.4], [5.4, 0]] });
  y.rails(-105.6, -38, 2.5); y.rails(-36, 105, 2.5); y.scuttles(-98, 80, 3.5, 3); y.scuttles(-30, 98, 6, 3.6);
  y.house(oct(26, 41.6, 5.2, 4.6, 1.6, 2), y.z(34), 10.4, { ports: 3 }); y.house(oct(27.4, 40.8, 4.2, 3.8, 1.2, 1.4), 10.4, 13, {}); tower(y, 37.6, 13, 16.2, 2.6, 2.5); y.seat('brrange9', 37.6, 0, 16.8, 0.9); y.plat(oct(28, 42, 7, 7, 1.4), 10.4, { rail: 'open' });
  y.house(oct(27.2, 33, 3, 2.8, 0.8), 13, 16.4, {}); bridge(y, 26.8, 35.2, 3.2, 8, 17, { house: 4.4 }); y.plat(oct(27.4, 34.6, 3, 2.8, 0.8), 20.6, { rail: 'solid', prop: [[33.8, 2.3, 17], [33.8, -2.3, 17]] }); y.house(oct(27.8, 31.2, 1.8, 1.8, 0.5), 20.6, 22.6, { win: [[0.9, 120]] }); y.seat('brrange9', 33.2, 0, 21.8, 0.4);
  tripod(y, { x: 28.6, z0: 13, zt: 31.2, dx: -4.4, dy: 3.1, l: 2.4, w: 2.3, tm: 27.6, ztm: 45, dir: true, low: 26.4 });
  y.house(oct(18.6, 26, 3, 3, 0.8), y.z(22), 10.2, {}); y.stack({ x: 23, z0: 10.2, z1: 25.8, l: 2.3, w: 1.85, cap: 'flat', capH: 1.2, bands: [0.7], pipes: 2 }); y.house(oct(3.8, 11.8, 4, 4, 1), y.z(8), 13, { ports: 3.4 }); y.stack({ x: 7.9, z0: 13, z1: 25.8, l: 3.1, w: 2.1, cap: 'flat', capH: 1.2, bands: [0.6], pipes: 2 }); y.house(oct(-30.6, -20.8, 4, 4, 1), y.z(-25), 10.4, { ports: 3 }); y.stack({ x: -25.6, z0: 10.4, z1: 25.8, l: 3.4, w: 2, cap: 'flat', capH: 1.2, bands: [0.65], pipes: 2 });
  lampTower(y, -21.6, 3, 10.4, 20.4, 0.9); lampTower(y, -31.8, 2.4, y.z(-31), 18.2, 0.9); y.pole(13, 0, 8, 16.4, 0.36, 0.3); boom(y, [13.6, 0, 9], [20, 0, 18.4], [13, 0, 16.2]);
  y.house(oct(-62, -31.4, 5.2, 5.6, 2, 1.2), y.z(-50), 10.4, { ports: 2.9, top: 'wood' }); y.house(oct(-61, -52.6, 3.2, 3.2, 0.9), 10.4, 12.8, {}); tower(y, -59.8, 12.8, 14.8, 1.6, 1.7); y.seat('brrange9', -55.8, 0, 14.6, 0.6, Math.PI); y.plat(oct(-60, -28.6, 7.7, 7.9, 1.4), 7.7, { rail: 'none', plain: true } as object);
  y.pole(-34, 0, 10.4, 45, 0.42, 0.1); y.yard(-34, 34.4, 4); y.yard(-34, 40.6, 2.6); boom(y, [-34.6, 0, 11.6], [-51, 0, 17], [-34, 0, 27]); y.aerial(27.6, 40, 4.4, -34, 40.6, 2.4);
  nestBoats(y, [15.4], 4.8, 10, 'cabin'); two((s) => { y.craft(1, s * 7.6, y.z(1) + 0.5, 9, 'cover'); y.craft(-16.4, s * 7.8, y.z(-16) + 0.5, 8.6, 'cover'); y.davit(-24.6, s * 9.6, 9, 8.4, s, 'whaler'); y.cowl(17, s * 2.4, 2, 0.5); y.cowl(2.4, s * 2.6, 2.2, 0.5); y.cowl(-18.8, s * 3, 2.4, 0.55); y.cowl(-48, s * 3.6, 1.6, 0.5); });
  y.rafts([36], 5.4, 10.4); y.arm(ARMS); y.cables(79, 101.6, 1.7, 1.1, 0.85); y.anchor(99, 6.2, true, 1.05); ground(y, -101, 74, 60, 75, -103); return y;
}

function barham(c: ShipClass) {
  const y = plate(c, RNG, 'Britain'); y.shell({ side: RNG, bottom: RED, margin: 0.6, flare: 1.5, full: 8, belt: [-72, 80, 0.56, 2.2, 0.18], stem: [[-9.2, 5.6], [-6, 1.5], [-2.8, 0], [0, 0.35], [9.2, 1.2]], stern: [[-9.2, 14], [-4, 6], [0, 1.4], [6, 0]] });
  ports(y, 'uk6_45c'); y.rails(-97.4, -47.4, 2.5); y.rails(-45.6, 97, 2.5); y.scuttles(-90, -10, 3.7, 3); y.scuttles(48, 90, 6.2, 2.9); y.scuttles(-40, -8, 6.4, 3.3);
  y.house(oct(3.6, 34.4, 6, 6.2, 2, 2.6), y.z(20), 10.6, { top: 'wood', ports: 3.2 }); y.house(oct(16.4, 30.6, 4.6, 4.2, 1.2, 1.6), 10.6, 13.4, {}); tower(y, 27.4, 13.4, 17, 2.8, 2.7); y.seat('brrange9', 27.4, 0, 17.6, 1.1);
  y.house(oct(17, 24, 3.2, 2.9, 0.8), 13.4, 16.6, {}); bridge(y, 16.2, 25.4, 3.4, 8, 17.4, { house: 4.8 }); y.plat(oct(17.6, 26.6, 3.2, 3, 0.8), 21, { rail: 'solid', prop: [[25.2, 2.4, 17.4], [25.2, -2.4, 17.4], [18.4, 2.4, 19.6], [18.4, -2.4, 19.6]] }); y.house(oct(18.4, 23, 2, 2, 0.5), 21, 23, { win: [[0.9, 120]] }); y.seat('brrange9', 25.2, 0, 22.2, 0.4);
  tripod(y, { x: 20.8, z0: 10.6, zt: 33, dx: -4.2, dy: 3.3, l: 3, w: 2.8, tm: 19.2, ztm: 46, dir: true, low: 29.4 });
  y.house(oct(-4.6, 3.8, 4, 4, 0.9), y.z(0), 10.4, {}); y.stack({ x: 12, z0: 10.6, z1: 25.8, l: 3, w: 1.95, cap: 'flat', capH: 1.3, bands: [0.7], pipes: 2 }); y.stack({ x: 0.1, z0: 10.4, z1: 25.8, l: 3, w: 1.95, cap: 'flat', capH: 1.3, bands: [0.7], pipes: 2 }); lampTower(y, -3.3, 2.9, 10.4, 18, 0.9); lampTower(y, 5.6, 3.2, 10.6, 17.2, 0.85);
  y.house(oct(-37.6, -26, 5, 5, 1.6), y.z(-32), 10.4, { ports: 2.8, top: 'wood' }); y.house(oct(-36.2, -25.4, 3, 3, 0.9), 10.4, 13.2, {}); tower(y, -33.4, 13.2, 15.6, 1.8, 1.8); y.seat('brrange9', -28.6, 0, 14.4, 0.6, Math.PI);
  y.pole(-25.4, 0, 10.4, 46, 0.46, 0.1); y.legs(-25.4, 27.4, -3.6, 2.4, 13.2, 0.3); top(y, -25.6, 21.4, 2, 1.5); top(y, -25.6, 28.6, 1.5, 1.4, false); y.yard(-25.4, 32, 4.2); y.yard(-25.4, 40.4, 2.4); boom(y, [-24.8, 0, 11.6], [-7, 0, 13.6], [-25.4, 0, 26]); y.aerial(19.2, 41, 4.4, -25.4, 40.4, 2.2);
  two((s) => { y.lamp(-24.4, s * 1.6, 17.6, 0.45); y.craft(-14.8, s * 6, y.z(-15) + 0.5, 12, 'cabin'); y.craft(-16, s * 2.9, y.z(-15) + 0.5, 10, 'open'); y.craft(-14, s * 8.8, y.z(-15) + 0.5, 8.6, 'cover'); y.davit(-31.6, s * 8, 9.4, 8.4, s, 'whaler'); y.cowl(7.8, s * 4.6, 1.8, 0.5); y.cowl(-6.4, s * 3, 2.2, 0.5); y.cowl(-20, s * 5, 1.8, 0.5); });
  y.rafts([24, 28], 5.4, 10.6); y.arm(ARMS); y.cables(74, 94, 1.7, 1.1, 0.9); y.anchor(91.4, 6.3, true, 1.1); ground(y, -93, 70, 56, 71, -95); return y;
}

/* ---- High Seas Fleet ---- */
/** Heavy tubular mast with its control top and a rangefinder over it. */
export function pfahl(y: Slip, x: number, z0: number, zt: number, ztm: number, o: { r?: number; top?: number; rf?: boolean; tm?: number; w?: number; low?: number } = {}) {
  const { g, p } = y, r = o.r ?? 0.5; y.pole(x, 0, z0, zt, r, r * 0.8); const t = o.top ?? 1.4; top(y, x, zt, t, 1.9, true); if (o.low) { g.cyl(x, 0, o.low - 0.6, o.low, 0.4, 1.3, p.steel, null, K.STEEL, 1, 12); y.plat(disc(x, 0, 1.4, 1.4, 14), o.low, { rail: 'solid', wall: 1 }); }
  if (o.rf) { g.cyl(x, 0, zt + 2.3, zt + 2.9, 0.35, 0.3, p.steel, p.roof, K.STEEL, 1, 8); g.tube([x + 0.1, -1.7, zt + 3.1], [x + 0.1, 1.7, zt + 3.1], 0.22, 0.22, p.steel, 8); } const m = o.tm ?? x - (o.rf ? 1.3 : 0.1); y.pole(m, 0, zt + 0.5, ztm, 0.2, 0.07); y.yard(m, zt + (ztm - zt) * 0.55, o.w ?? 3.6); y.yard(x, zt - 1.4, (o.w ?? 3.6) * 1.15, 0.09);
}
/** German rangefinder: a bar on a pedestal, turned with its hood. */
export const basis = (y: Slip, x: number, yy: number, z: number, w = 3) => { const { g, p } = y; g.cyl(x, yy, z, z + 0.8, 0.55, 0.5, p.steel, p.roof, K.STEEL, 1, 10); g.box(x, yy, z + 0.8, 1, 1.1, 0.7, p.steel, p.roof); g.tube([x, yy - w / 2, z + 1.15], [x, yy + w / 2, z + 1.15], 0.2, 0.2, p.steel, 8); for (const s of [1, -1]) y.pane(x + 0.21, yy + s * w * 0.45, z + 1.05, 0.22, 0.2, 0, DK); };
/** Funnel standing in a grated, tapering casing. */
export function casing(y: Slip, x: number, z0: number, z1: number, l0: number, l1: number, w0: number, w1: number, zt: number, l: number, w: number, o: Partial<Parameters<Slip['stack']>[0]> = {}) {
  const { g, p } = y, a = oct(x - l0, x + l0, w0, w0, 0.7), b = oct(x - l1, x + l1, w1, w1, 0.6); g.prism(a, z0, z1, p.steel, p.roof, K.DECK, b); y.mark(b, z1); for (let i = 1; i < 6; i++) { const t = i / 6.5, X = l0 + (l1 - l0) * t + 0.03, Y = w0 + (w1 - w0) * t - 0.8, z = z0 + (z1 - z0) * t; for (const s of [1, -1]) g.box(x + s * X, 0, z, 0.08, Y * 2, 0.2, DK, DK, K.DARK); }
  y.stack({ x, z0: z1, z1: zt, l, w, cap: 'flat', capH: 0.7, bands: [0.35, 0.7], pipes: 1, ...o });
}
/** Goose-necked boat crane, one on either side, swung inboard. */
export const swan = (y: Slip, x: number, yy: number, z: number, h: number, reach: number, dir = 1) => two((s) => { const { g, p } = y, c = shade(p.steel, 0.95), P: V3[] = [[x, s * yy, z], [x, s * yy, z + h * 0.62], [x + dir * reach * 0.12, s * yy, z + h * 0.84], [x + dir * reach * 0.4, s * yy, z + h * 0.95], [x + dir * reach, s * yy, z + h]]; P.forEach((q, i) => { if (i) g.tube(P[i - 1], q, 0.4 - i * 0.06, 0.34 - i * 0.06, c, 8); }); g.cyl(x, s * yy, z - 0.1, z + 0.9, 0.7, 0.6, p.steel, p.roof, K.STEEL, 1, 12); y.wire(P[4], [P[4][0], P[4][1], z + h * 0.62], 0.035); g.box(P[4][0], P[4][1], z + h * 0.62 - 0.35, 0.3, 0.3, 0.4, p.dark, p.dark); });
/** Derrick posts with long booms, as fitted beside the funnels of the battlecruisers. */
export const jib = (y: Slip, x: number, yy: number, z0: number, z1: number, tx: number, tz: number) => two((s) => { const { g, p } = y, c = shade(p.steel, 0.95); g.tube([x, s * yy, z0], [tx, s * yy, tz], 0.28, 0.13, c, 7); y.wire([tx, s * yy, tz], [x, s * yy, z1], 0.035); g.tube([x, s * yy, z0 - 0.1], [x, s * yy, z1], 0.16, 0.12, c, 6); y.wire([tx, s * yy, tz], [tx, s * yy, tz - 2], 0.035); g.box(tx, s * yy, tz - 2.3, 0.3, 0.3, 0.4, p.dark, p.dark); });
export const NET: House = { rail: 'open' };
/** Shell of the German capital ships: straight stem with a slight ram, long run aft. */
export const krupp = (y: Slip, belt: [number, number, number, number, number], T: number) => y.shell({ side: HSF, bottom: hex(0x6a3331), boot: hex(0x3f4447), margin: 0.6, flare: 1.35, full: 9, belt, stem: [[-T, 5], [-T * 0.62, 1.2], [-2.4, 0], [0, 0.35], [8.5, 1.3]], stern: [[-T, 12], [-T * 0.45, 5], [0, 1.2], [4.8, 0]] });

function konig(c: ShipClass) {
  const y = plate(c, HSF, 'HSF'); krupp(y, [-52, 54, 0.56, 1.9, 0.18], c.T); ports(y, 'de15_45c'); y.rails(-86.6, -38.4, 2.5); y.rails(-36.6, 86, 2.5); y.scuttles(-80, 50, 3.2, 3.1); y.scuttles(52, 80, 5.4, 3); const d = y.z(0);
  // Fore block on the forecastle deck, conning tower at its fore end.
  y.house(sym([[29.2, 3.6], [26, 6.2], [12, 7], [10, 5.6]]), d, 10, { ports: 3, top: 'wood' }); y.house(oct(10.6, 28.2, 4.6, 3.6, 1.2, 1.6), 10, 12.9, { ports: 2.8 }); tower(y, 25.2, 12.9, 15.4, 2.7, 2.5); basis(y, 24.8, 0, 15.4, 4); y.plat(oct(10.8, 21.6, 6, 6, 1.4), 15.2, { rail: 'solid', wall: 0.95, prop: [[11.6, 4.8, 12.9], [11.6, -4.8, 12.9], [20.6, 4.8, 10], [20.6, -4.8, 10]] }); y.house(oct(16.8, 21, 2.2, 2.2, 0.6), 12.9, 17.2, { win: [[3.2, 130]] });
  casing(y, 14.8, 12.9, 15.6, 3.6, 3.4, 2.8, 2.6, 23.2, 3.3, 2.1); y.plat(sym([[21.2, 3.4], [16, 4.8], [11.4, 4.8], [10.4, 3]]), 17.4, { rail: 'open', prop: [[12, 3.9, 15.2], [12, -3.9, 15.2]] }); two((s) => { y.lamp(12.4, s * 4, 18, 0.5); y.lamp(19.4, s * 2.9, 20.4, 0.5); });
  pfahl(y, 20.6, 12.9, 30.8, 41.6, { r: 0.8, top: 1.9, rf: true, w: 4.2 }); y.house(oct(-24.6, -6.4, 4.2, 5, 1.2), d, 9.2, { ports: 3, top: 'wood' });
  casing(y, -12.7, 9.2, 12.9, 2.9, 2.6, 2.8, 2.3, 23.2, 2.4, 1.9); y.plat(oct(-18.2, -9.6, 3.6, 3.6, 1), 14, { rail: 'solid', wall: 0.95, prop: [[-17.6, 2.8, 9.2], [-17.6, -2.8, 9.2]] }); two((s) => { y.lamp(-16.4, s * 2.6, 16.2, 0.45); y.lamp(-16.4, s * 2.6, 14, 0.45); });
  tower(y, -21.6, 9.2, 12.4, 1.7, 1.7); basis(y, -21.6, 0, 12.4, 3); pfahl(y, -17.8, 9.2, 28.4, 36.8, { r: 0.42, top: 0.9, w: 3.6 }); y.aerial(19.3, 37, 2.4, -17.9, 33.2, 2.2);
  jib(y, -9, 5.6, 8.2, 16.2, 1, 19.2); two((s) => { y.craft(-6.2, s * 6.6, d + 0.55, 10.4, 'cabin'); y.craft(-1.8, s * 9.4, d + 0.55, 9, 'open'); y.craft(16.6, s * 9.6, d + 0.55, 9.6, 'cover'); y.craft(-16.4, s * 7.6, d + 0.55, 9, 'open'); y.cowl(8.4, s * 3, 2.2, 0.55); y.cowl(-26.2, s * 3.2, 2, 0.5); y.cowl(-8.2, s * 3.4, 1.8, 0.45); });
  y.arm(ARMS); y.cables(66, 83, 1.6, 1.1, 0.85); y.anchor(81, 5, true, 1); ground(y, -82, 62, 48, 62, -84.4); return y;
}

function seydlitz(c: ShipClass) {
  const y = plate(c, HSF, 'HSF'); krupp(y, [-60, 64, 0.56, 1.8, 0.18], c.T); ports(y, 'de15_45c'); y.rails(-99, -48, 2.5); y.rails(-46, 31, 2.5); y.rails(33, 98.6, 2.5); y.scuttles(-92, 34, 2.9, 3.1); y.scuttles(38, 92, 5.6, 3.2); const d = y.z(0), f = y.z(40);
  y.house(sym([[47.4, 3], [44.6, 5.4], [33, 6]]), f, 11, { ports: 2.8 }); y.house(sym([[33.4, 6], [24, 6.4], [20, 5]]), d, 11, { ports: 3, top: 'wood' }); y.house(oct(22, 46.4, 4, 3.8, 1.2, 1.6), 11, 13.4, { ports: 2.8 }); tower(y, 43, 13.4, 15.8, 2.6, 2.5); basis(y, 42.6, 0, 15.8, 3.6); y.house(oct(34, 39.8, 2.4, 2.4, 0.7), 13.4, 16.8, { win: [[2, 130]] }); y.plat(oct(32.6, 41, 4.4, 4.4, 1.2), 14.9, { rail: 'solid', prop: [[33.6, 3.6, 13.4], [33.6, -3.6, 13.4], [40, 3.6, 13.4], [40, -3.6, 13.4]] });
  casing(y, 26.9, 13.4, 15.2, 3.7, 3.4, 2.9, 2.7, 22.4, 3.15, 2.15, { capH: 1.6 }); y.plat(oct(22.6, 33, 4.8, 4.8, 1.2), 16.2, { rail: 'open', prop: [[23.4, 4, 13.4], [23.4, -4, 13.4], [32, 4, 13.4], [32, -4, 13.4]] }); two((s) => { y.lamp(23.8, s * 3.9, 16.8, 0.5); y.lamp(31.8, s * 3.4, 18.6, 0.5); });
  pfahl(y, 36.2, 13.4, 30, 41, { r: 0.5, top: 1.15, w: 3.8 });
  y.house(oct(-8.6, 2.6, 4.6, 4.6, 1), d, 8.4, { ports: 3, top: 'wood' }); casing(y, -3, 8.4, 12.6, 4.6, 3.2, 3.2, 2.5, 21, 2.95, 2.05); jib(y, 0.6, 4, 9.6, 17, 11.4, 17.6); jib(y, -6.6, 4, 9.6, 17, -17.6, 17.6);
  y.house(oct(-35.8, -25, 5, 5, 1.4), d, 9.2, { ports: 2.8, top: 'wood' }); y.house(oct(-34.6, -26.6, 3, 3, 0.9), 9.2, 11.6, {}); tower(y, -33.4, 11.6, 13.8, 1.6, 1.6); basis(y, -33.4, 0, 13.8, 3); pfahl(y, -30.2, 11.6, 30, 41, { r: 0.42, top: 0.95, w: 3.8 }); y.plat(oct(-32.2, -26.6, 2.6, 2.6, 0.8), 14.6, { rail: 'solid', prop: [[-27.4, 1.8, 11.6], [-27.4, -1.8, 11.6]] }); two((s) => { y.lamp(-28, s * 1.6, 16.4, 0.45); y.lamp(-31.6, s * 1.9, 14.6, 0.45); }); y.aerial(36.1, 36, 2.6, -30.3, 36, 2.6);
  two((s) => { y.craft(-22, s * (s > 0 ? 4 : 5.4), d + 0.55, 9.6, 'cabin'); y.craft(-9.6, -s * 7.2 * (s > 0 ? 1 : 0.95) + (s > 0 ? 0 : 0), d + 0.55, s > 0 ? 9.6 : 0.01, 'open'); y.craft(17.4, 7.4 - (s > 0 ? 0 : 3.2), d + 0.55, 9.4, s > 0 ? 'open' : 'cover'); y.cowl(18.4, s * 2, 2.2, 0.55); y.cowl(4.8, s * 2.4, 2.4, 0.55); y.cowl(-10.4, s * 2.2, 2.4, 0.55); y.cowl(-37, s * 4, 1.6, 0.45); });
  y.arm(ARMS); y.cables(75, 95.4, 1.6, 1.1, 0.85); y.anchor(92.6, 5.8, true, 1); ground(y, -95, 70, 56, 71, -97); return y;
}

function derfflinger(c: ShipClass) {
  const y = plate(c, HSF, 'HSF'); krupp(y, [-66, 70, 0.56, 1.9, 0.18], c.T); y.rails(-104, 104, 2.6); y.scuttles(-96, 96, 2.8, 3.2); const { g, p } = y;
  // Battery deck: a full-width citadel on the flush upper deck, with a gun port at every casemate.
  const zb = 7.6, B: P2[] = []; for (const x of [31, 26, 18, 8, -4, -16, -24, -29]) B.push([x, Math.min(12.2, hullAt(c, x).hb - 1.3) - (x > 28 ? 3.4 : x < -27 ? 3 : 0)]); y.house(sym(B), 4.2, zb, { top: 'wood', ports: 2.4, doors: false }); for (const m of c.mounts) if (m.w === 'de15_45c') { const s = Math.sign(m.y), q = Math.min(12.2, hullAt(c, m.x).hb - 1.3); for (const dx of [-1.8, 1.8]) y.pane(m.x + dx, s * (q + 0.05), m.z + 0.35, 2.2, 1.7, s * Math.PI / 2, shade(HSF, 0.42), 0, K.STEEL); }
  y.house(sym([[31.4, 3.2], [29, 5.4], [17, 6], [3, 6], [1, 4.6]]), zb, 10, { ports: 3, top: 'wood' }); y.house(oct(9, 30.6, 4, 3.8, 1.2, 1.6), 10, 12.8, { ports: 2.8 }); tower(y, 27.8, 12.8, 15.2, 2.6, 2.5); basis(y, 27.4, 0, 15.2, 3.8); y.house(oct(18.4, 23.8, 2.4, 2.4, 0.7), 12.8, 16, { win: [[1.7, 130]] }); y.plat(sym([[25.4, 2.6], [22.6, 5], [17.6, 5], [16.6, 3.4]]), 17.4, { rail: 'solid', prop: [[23, 2.6, 12.8], [23, -2.6, 12.8], [18.2, 3.4, 12.8], [18.2, -3.4, 12.8]] });
  casing(y, 12.2, 12.8, 14.6, 4.3, 4.1, 2.8, 2.6, 22.8, 4, 2.2); y.plat(oct(7.4, 17.8, 4.8, 4.8, 1.2), 14.8, { rail: 'open', prop: [[8.4, 4, 10], [8.4, -4, 10]] }); two((s) => { y.lamp(9.8, s * 3.9, 16.4, 0.5); y.lamp(17, s * 4.1, 18.8, 0.5); });
  pfahl(y, 22.2, 12.8, 27.2, 42, { r: 0.55, top: 1.25, w: 4.2, low: 24 });
  y.house(oct(-26.6, -8.6, 5, 5, 1.2), zb, 9.4, { ports: 3, top: 'wood' }); casing(y, -15.4, 9.4, 13.8, 4.2, 4, 3.2, 2.8, 22.6, 3.9, 2.2); two((s) => { y.lamp(-10.6, s * 3.6, 16.2, 0.55); y.lamp(-21.4, s * 1.7, 14.4, 0.45); });
  tower(y, -25, 9.4, 12.2, 1.5, 1.5); basis(y, -25, 0, 12.2, 3); pfahl(y, -22.6, 9.4, 30, 40, { r: 0.42, top: 0.95, w: 3.8 }); y.aerial(22.1, 36, 3, -22.7, 35.6, 2.6); jib(y, 8.6, 6.6, 8.6, 17, -3.6, 20);
  nestBoats(y, [-3], 1.8, 10.6, 'cabin'); nestBoats(y, [-3.4], 5, 9.6, 'open'); two((s) => { y.craft(20, s * 8.4, zb + 0.55, 9, 'cover'); y.cowl(-7.4, s * 6.6, 2, 0.5); y.cowl(6.6, s * 7.6, 1.8, 0.5); y.cowl(-28, s * 5, 1.8, 0.5); });
  // Lattice of the torpedo-net shelf is gone by 1916; only the shelf is left.
  void g; void p; y.arm(ARMS); y.cables(82, 100, 1.6, 1.1, 0.85); y.anchor(97.4, 5, true, 1); ground(y, -100, 76, 62, 74, -102); return y;
}

function bayern(c: ShipClass) {
  const y = plate(c, HSF, 'HSF'); krupp(y, [-54, 58, 0.56, 1.9, 0.2], c.T); ports(y, 'de15_45c'); y.rails(-89, -38, 2.5); y.rails(-36, 88.6, 2.5); y.scuttles(-82, 54, 3.2, 3.1); y.scuttles(56, 82, 5.4, 3); const d = y.z(0);
  y.house(sym([[26.4, 3.4], [23.4, 6.4], [8, 7.4], [-2, 7], [-4, 5]]), d, 9.8, { ports: 3, top: 'wood' }); y.house(oct(3, 25.6, 4.6, 3.6, 1.4, 1.6), 9.8, 13, { ports: 2.8 }); tower(y, 22.6, 13, 15.6, 2.8, 2.6); basis(y, 22.2, 0, 15.6, 4); y.house(oct(14.8, 19.4, 2.4, 2.4, 0.7), 13, 16.4, { win: [[2, 130]] });
  casing(y, 6.4, 13, 18.2, 3.5, 3.4, 2.7, 2.6, 25, 3.1, 2.1, { capH: 0.6 }); y.plat(oct(3, 20.4, 5, 4.6, 1.4), 16.4, { rail: 'solid', wall: 0.95, prop: [[4, 4.2, 13], [4, -4.2, 13], [12, 4.2, 13], [12, -4.2, 13]] }); two((s) => { y.lamp(12.2, s * 2.6, 20, 0.5); y.lamp(13.6, s * 2.6, 16.4, 0.5); });
  // Heavy tripod with the main fire-control top.
  y.pole(17.3, 0, 13, 32.6, 0.7, 0.55); y.legs(17.3, 31, -3.6, 3, 13, 0.42); y.plat(oct(15.6, 21, 2.4, 2.4, 0.8), 21.4, { rail: 'solid', wall: 0.9 }); top(y, 17.3, 32.4, 1.7, 1.6); y.house(disc(17.6, 0, 1.9, 1.9, 14), 34.4, 36.6, { win: [[1.1, 180]], rail: 'none', doors: false }); basis(y, 17.6, 0, 36.6, 4); y.pole(15.9, 0, 34.6, 52, 0.22, 0.07); y.yard(15.9, 40.4, 4.2); y.yard(17.3, 31, 4.8, 0.1);
  y.house(oct(-23.6, -7, 4.6, 5, 1.2), d, 9.4, { ports: 3, top: 'wood' }); casing(y, -9.7, 9.4, 14.6, 3, 2.7, 2.8, 2.4, 25, 2.25, 1.9); y.house(oct(-16.4, -12.8, 2, 2, 0.6), 9.4, 14.4, {}); y.plat(oct(-16.8, -12, 3, 3, 0.8), 16.2, { rail: 'solid', wall: 0.9, prop: [[-16, 1.4, 14.4], [-16, -1.4, 14.4]] }); two((s) => { y.lamp(-14.6, s * 2.2, 18.4, 0.45); y.lamp(-14.6, s * 2.2, 16.2, 0.45); }); y.pole(-14.3, 0, 14.4, 40, 0.3, 0.09); y.yard(-14.3, 34, 3.6); y.aerial(15.9, 40.4, 3.8, -14.3, 34, 3.2);
  tower(y, -18.4, 9.4, 12.2, 1.6, 1.6); basis(y, -18.4, 0, 12.2, 3); jib(y, -8.6, 4.6, 9.4, 17, 2.4, 18.6);
  two((s) => { y.craft(-16.6, s * 7.4, d + 0.55, 10, 'open'); y.craft(-4.8, s * 9, d + 0.55, 9.4, 'cabin'); y.craft(2, s * 5.9, 10.35, 9, 'cover'); y.craft(17, s * 9.6, d + 0.55, 9, 'open'); y.cowl(-24.4, s * 3.4, 2, 0.5); y.cowl(-5.8, s * 4, 2.2, 0.55); y.cowl(1.8, s * 3.4, 2, 0.5, 0); });
  y.arm(ARMS); y.cables(68, 85.6, 1.7, 1.1, 0.9); y.anchor(83, 5, true, 1.05); ground(y, -84, 64, 50, 64, -86.6); return y;
}
const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const REFIT_WW1: Record<string, Entry> = {
  dreadnought: e(dreadnought, 'Britain', [[22, 0, 20], [-3.7, 0, 20]]), ironduke: e(ironduke, 'Britain', [[13.6, 0, 24.6], [-1.9, 0, 24.6]]), lion: e(lion, 'Britain', [[23, 0, 25.8], [7.9, 0, 25.8], [-25.6, 0, 25.8]]), barham: e(barham, 'Britain', [[12, 0, 25.8], [0.1, 0, 25.8]]),
  konig: e(konig, 'HSF', [[14.8, 0, 23.2], [-12.7, 0, 23.2]]), seydlitz: e(seydlitz, 'HSF', [[26.9, 0, 22.4], [-3, 0, 21]]), derfflinger: e(derfflinger, 'HSF', [[12.2, 0, 22.8], [-15.4, 0, 22.6]]), bayern: e(bayern, 'HSF', [[6.4, 0, 25], [-9.7, 0, 25]]),
};
