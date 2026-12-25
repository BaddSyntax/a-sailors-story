import { Geo, K, hex, shade } from './geo.ts';
import type { V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DK, Slip, at, disc, oct, oval, sym } from './slip.ts';
import type { Yard } from './yard.ts';
import { circle, line } from './hulls_mod.ts';

/* Imperial Japanese Navy, 1939-45: stations and heights measured from profiles and deck plans. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
const two = (f: (s: number) => void) => { f(1); f(-1); };
const HINOKI = hex(0x9a8a68), RED = hex(0x6b2a24), LINO = hex(0x6a4436);
const ARMS: Parameters<Slip['arm']>[0] = { jp46_45: ['bar', 7], jp46: ['bar', 7], jp41_45: ['bar', 5.2], jp36_45: ['bar', 4.8], jp155: ['bar', 2.8], jp20_50: ['bar', 3], jp127: ['bar', 1.7], jp10_65: ['bar', 1.6], jp127hl: ['ring', 2.7], jp127hlo: ['ring', 2.7], jp127hly: ['ring', 2.7], jp25tr: ['tub', 1.7], jp25t: ['ring', 0.9], t90: ['bar', 1.4], t93q: ['bar', 1.5], t93t: ['bar', 1.4] };

function yamato(c: ShipClass) {
  const now = c.id === 'yamato90', y = new Slip(c, now ? 'usn80' : 'Japan', { wood: HINOKI }), g = y.g, p = y.p; y.deckAt = (x) => (x > 88 || x < -72 ? [shade(p.roof, 0.9), K.DECK] : [HINOKI, K.TEAK]);
  y.shell({ side: p.steel, bottom: RED, margin: 0.6, flare: 2.3, full: 10, stem: [[-10.8, 9], [-8.6, 1.2], [-6, 1.5], [-3, 5.6], [0, 7.2], [4, 5.4], [7, 2.6], [10, 0]], stern: [[-10.8, 24], [-3, 8], [0, 3.4], [3, 1.6], [7, 0]] }); y.rails(-128, 126, 2.8); y.scuttles(-118, -76, 4.6, 3.4); y.scuttles(70, 112, 5.4, 3.4);
  const z0 = y.z(-20) - 0.3, d1 = 10.9, d2 = 13.6;
  y.house(sym([[7.4, 1.8], [4, 6.2], [-4, 7.4], [-5.4, 9.4], [-31, 9.4], [-36, 7.4], [-43, 6.2], [-45.6, 2]]), z0, d1, { ports: 3 }); y.house(sym([[-3, 6.4], [-36, 6.4], [-42.6, 5.4], [-44.8, 2]]), d1, d2, { ports: 3 }); y.house(oct(-34, -7, 4.2, 4.2, 1.4), d2, 16.6, { ports: 3.6 });
  if (now) two((s) => { /* armoured boxes in place of the high-angle guns, their lids flush with the top */ const b = (x0: number, x1: number, y0: number, y1: number) => [[x0, s * y0], [x1, s * y0], [x1, s * (y1 - 1.2)], [x1 - 1.6, s * y1], [x0 + 1.6, s * y1], [x0, s * (y1 - 1.2)]] as [number, number][]; y.house(b(-36, -4, 7.6, 16.4), z0, 12.4, { rail: 'none', plain: true }); });
  // Forecastle deck turrets need no house between them: the 15.5 cm mounts stand on their own armoured drums.
  y.house(oct(9, 16.4, 4.4, 4.4, 1.6), z0, 12.6, { rail: 'none', ports: 3 }); y.house(oct(-50.6, -44, 4.4, 4.4, 1.4), z0, 11.2, { rail: 'none', ports: 3 });
  // Tower bridge.
  y.house(oval(-7.4, 6.8, 4.6, 3.8, 3.8), d1, 19.4, { ports: 2.4, win: [[6.6, 80]] }); y.house(oval(-7, 4.8, 3.8, 3.3, 3.3), 19.4, 25.2, { win: [[3.4, 110]], rail: 'solid', wall: 0.9 }); y.plat(oval(-9, 5.2, 5, 4, 4), 21.8, { rail: 'solid' }); y.house(oval(-6.6, 3, 3.1, 2.9, 2.9), 25.2, 32.4, { rail: 'none', ports: 2.2 }); y.plat(oval(-7.4, 4.6, 4.4, 3.8, 3.8), 26.6, { rail: 'solid' });
  y.house(oval(-6.8, 3.2, 3.6, 3.2, 3.2), 32.4, 35.2, { win: [[0.7, 150]], winH: 1, rail: 'solid', wall: 0.6 }); g.cyl(-3, 0, 35.2, 36, 2.2, 2.2, p.steel, p.roof, K.STEEL, 1, 22); y.fit('jprange15', -3, 0, 36); g.cyl(-3, 0, 38, 40.4, 0.3, 0.3, p.steel, p.roof); y.fit(now ? 'ops28' : 't21b', -3, 0, 40.4); if (now) { g.cyl(3.6, 0, 25.1, 26, 1.5, 1.4, p.steel, p.roof, K.STEEL, 1, 18); }
  two((s) => { y.plat(at(disc(0, 0, 1.5, 1.5, 14), -5.4, s * 4.7), 28.6, { rail: 'solid', wall: 0.9 }); g.tube([-5.4, s * 3, 26.8], [-5.4, s * 4.9, 28.4], 0.35, 0.25, p.steel, 6); y.fit(now ? 'nolr' : 't22', -5.4, s * 4.7, 28.6); y.fit(now ? 'spg62' : 't94', 0.4, s * 6.4, 22, -s * 0.9); g.cyl(0.4, s * 6.4, 21.2, 22, 1.4, 1.4, p.steel, p.roof, K.STEEL, 1, 16); y.under(at(disc(0, 0, 1.4), 0.4, s * 6.4), 21.2); g.tube([0.4, s * 3.2, 19.9], [0.4, s * 6.2, 21.4], 0.6, 0.45, p.steel, 10); g.box(0.4, s * 4.8, 21.5, 1.1, 2.6, 0.3, p.steel, p.roof); g.tube([-5, s * 3, 33.6], [-10.6, s * 5.6, 34.2], 0.12, 0.06, p.steel, 5); y.lamp(-8, s * 3.6, 22.4, 0.5); });
  // Raked funnel with its searchlight stages.
  y.stack({ x: -19.6, z0: d2, z1: 28.8, l: 5, w: 3.3, rake: 5.2, tilt: 0.24, taper: 0.94, cap: 'flat', capH: 2.2, bands: [0.62], pipes: 2 }); y.plat(oct(-29, -14, 5.6, 5.6, 2), 18.2, { rail: 'open', prop: [[-27, 3.8, 16.6], [-27, -3.8, 16.6], [-16, 3.8, 16.6], [-16, -3.8, 16.6]] }); two((s) => { for (const x of [-25.4, -20.9, -16.6]) y.lamp(x, s * 4.6, 18.8, 0.6); });
  // Mainmast: three legs and the two long spars raking aft.
  y.pole(-31, 0, 16.6, 26, 0.5, 0.4); y.legs(-31, 25.4, 2.4, 2.2, 16.6, 0.3); g.tube([-31, 0, 25.6], [-36.2, 0, 43], 0.26, 0.08, p.steel, 7); two((s) => g.tube([-31, s * 0.2, 25.6], [-42, s * 7.6, 38.6], 0.2, 0.07, p.steel, 6)); y.plat(oct(-33, -29.6, 1.4, 1.4, 0.5), 25.6, { rail: 'open' }); if (now) { /* braced mast for the air search radar */ two((s) => { for (const x of [-34.4, -31.2]) g.tube([x, s * 1.6, 20.2], [x + 0.4, s * 1.1, 34], 0.22, 0.18, p.steel, 7); for (let i = 0; i < 5; i++) g.tube([-34.4, s * 1.55, 20.4 + i * 2.7], [-31, s * 1.4, 23 + i * 2.7], 0.09, 0.09, p.steel, 4); }); for (let i = 1; i < 6; i++) for (const x of [-34.4, -31.2]) g.box(x + i * 0.08, 0, 20.4 + i * 2.7, 0.2, 3, 0.2, p.steel); y.plat(oct(-35.2, -30, 2.2, 2.2, 0.7), 34, { rail: 'open' }); y.fit('sps49', -32.6, 0, 34.1); } else y.fit('t13', -30.2, 0, 25.6); y.flag('Japan', -35, 39, 2.6);
  y.house(oct(-41, -35.4, 2.9, 2.7, 1), d2, 20.4, { ports: 2.6 }); y.plat(oct(-42.4, -34.4, 3.8, 3.6, 1.4), 17.6, { rail: 'solid', wall: 0.9 }); g.cyl(-38.2, 0, 20.4, 21.2, 1.7, 1.7, p.steel, p.roof, K.STEEL, 1, 18); y.fit(now ? 'spg62' : 'jprange10', -38.2, 0, 21.2, Math.PI);
  y.arm(ARMS); two((s) => { y.seat(now ? 'spg62' : 't94', -29.8, s * 4.8, 18.8, 1.3, -s * 1.4); });
  // Quarterdeck: catapults, the lattice crane and the aircraft rails.
  if (now) { const z = Math.max(y.z(-98), y.z(-113)) + 0.06; g.cyl(-105, 0, y.z(-105) - 0.3, z - 0.02, 8.4, 8.4, shade(p.roof, 0.8), shade(p.roof, 0.72), K.DECK, 1, 40); circle(g, -105, 0, z, 7.4, 0.35); circle(g, -105, 0, z, 3.4, 0.25); line(g, [-112, 0], [-98, 0], z, 0.25); line(g, [-105, -8.4], [-105, 8.4], z, 0.25); two((s) => { y.shroom(76, s * 6, 1, 0.5); y.cowl(60, s * 9, 1.4, 0.5); }); }
  else two((s) => { y.catapult(-109, s * 11, y.z(-109) + 0.62, 19, s * 0.08); for (const x of [-88, -98, -118]) g.box(x, s * 5.2, y.z(x), 14, 0.3, 0.12, p.dark, shade(p.steel, 1.2)); y.cowl(60, s * 9, 1.4, 0.5); y.cowl(-56, s * 12, 1.4, 0.5); y.shroom(76, s * 6, 1, 0.5); });
  if (!now) y.crane(-125.2, 0, y.z(-125) - 0.1, 7.5, -108.6, 0, 18.4); if (!now) two((s) => g.tube([-127.4, s * 1.3, y.z(-127) - 0.05], [-125.2, s * 0.4, y.z(-125) + 5], 0.13, 0.11, p.steel, 5));
  y.breakwater(74, 9, 1.4); y.breakwater(84, 7, 1.2); y.cables(97, 118, 1.8, 2.1, 1.1); y.anchor(114, 7.2, true, 1.35); y.dress(-60, 92, 40); return y;
}
const e = (f: Entry['f'], funnels: V3[], paint = 'Japan'): Entry => ({ f, paint, funnels }); void DK; void LINO;
export const REFIT_IJN: Record<string, Entry> = {
  yamato: e(yamato, [[-24.8, 0, 29.4]]), yamato90: e(yamato, [[-24.8, 0, 29.4]], 'usn80'),
};
