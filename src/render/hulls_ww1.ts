import { hex, shade } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { boats, bridge, finish, lay, rafts, two, vents } from './kit.ts';
import type { Entry } from './kit.ts';
import type { Yard } from './yard.ts';

const RNG = hex(0x727b7f), HSF = hex(0x7d8587), HSFL = hex(0x8f9798);
/** Spotting top on a tripod: British dreadnoughts wore theirs just behind or before the fore funnel. */
function tripod(y: Yard, x: number, z: number, top: number, back: number) { const g = y.g, p = y.p; g.tube([x, 0, z], [x, 0, top + 9], 0.55, 0.22, p.steel, 10); two((s) => g.tube([x + back, s * 3.4, z], [x, s * 0.4, top - 2], 0.4, 0.32, p.steel, 8)); g.cyl(x, 0, top, top + 2.2, 2.3, 2.5, p.steel, p.roof); g.cyl(x + 0.4, 0, top - 4.6, top - 3, 1.7, 1.7, p.steel, p.roof); g.tube([x, -5, top + 5], [x, 5, top + 5], 0.12, 0.12, p.steel, 5); }
/** Slim German pole mast with a small spotting top and searchlight platform. */
function pole(y: Yard, x: number, z: number, top: number) { const g = y.g, p = y.p; g.tube([x, 0, z], [x, 0, top], 0.5, 0.18, p.steel, 9); g.cyl(x, 0, z + (top - z) * 0.55, z + (top - z) * 0.55 + 1.4, 1.5, 1.6, p.steel, p.roof); g.tube([x, -4.4, z + (top - z) * 0.74], [x, 4.4, z + (top - z) * 0.74], 0.11, 0.11, p.steel, 5); }
const lights = (y: Yard, xs: number[], yy: number, z: number) => { for (const x of xs) two((s) => y.light(x, s * yy, z)); };
/** Net shelf and coaling scuttles along a battleship's side deck. */
const scuttles = (y: Yard, x0: number, x1: number) => { for (let x = x0; x < x1; x += 5.2) two((s) => { const yy = s * (y.hb(x) - 2.6); if (!y.c.mounts.some((m) => m.z > 0 && Math.hypot(m.x - x, m.y - yy) < 4.6)) y.g.cyl(x, yy, y.z(x), y.z(x) + 0.09, 0.42, 0.42, y.p.dark, shade(y.p.roof, 0.65)); }); };

function dreadnought(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Britain', side: RNG, rake: [-2, 3] }), z = d(0);
  y.tier(20, 43, 6, 5, d(38), d(38) + 2.8, { ch: 1.6, deck: true }); const t = bridge(y, 30, 41, 4.4, d(38) + 2.8, 2); y.director(37, 0, t, t + 2, 1.2, 1.6);
  y.tier(-3, 22, 4.6, 4.6, z, d(38) + 0.2, { ch: 1.4, deck: true }); y.funnel(26, d(30) + 2.6, 24, 2.5, 2.1, 0, 1.2); y.funnel(1.5, d(38), 23, 3.2, 2.5, 0, 1.2); tripod(y, 20.5, d(38), 27, 4); y.mast(-7, z, 25, [[20, 3]], 2.6); g.cyl(-7, 0, 15, 16.4, 1.5, 1.6, p.steel, p.roof);
  y.tier(-37, -29, 4.4, 4.4, z, z + 2.9, { ch: 1.4, deck: true }); y.tier(-36, -31, 2.8, 2.8, z + 2.9, z + 5.4, { ch: 0.8 }); boats(y, [-1, 9], 3.6, d(38) + 0.4, 9.5); boats(y, [16], 5.6, d(38), 8); lights(y, [30, 24], 4.6, d(38) + 2.8); lights(y, [-33], 3, z + 5.4); vents(y, [23, 5, -4], 3.4, d(38)); scuttles(y, -50, 40);
  return finish(y, [-77, 11, 3], { water: 60 });
}
function ironduke(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'Britain', side: RNG, rake: [-2, 3] }), z = d(0);
  y.tier(-2, 43, 8.4, 6, z, z + 2.7, { ch: 2.4, deck: true }); const t = bridge(y, 31, 42, 5, z + 2.7, 3); y.director(39, 0, t - 0.4, t + 2.2, 1.6, 2.6); tripod(y, 31, z + 2.6, 32, -5.5);
  y.funnel(21.5, z + 2.5, 26.5, 2.7, 2.2, 0, 1.3); y.funnel(7, z + 2.5, 26.5, 3.1, 2.4, 0, 1.3); y.tier(-37, -21, 5.4, 5.8, z, z + 2.8, { ch: 1.6, deck: true }); y.tier(-34, -25, 3.4, 3.4, z + 2.8, z + 5.3, { ch: 1 }); y.director(-31, 0, z + 5.3, z + 7.6, 1.3, 2); y.mast(-26, z + 5, 34, [[27, 3]], 0);
  boats(y, [3, 14], 5.6, z + 2.7, 11); boats(y, [-23], 7.6, z, 9.5); y.crane(0.5, 0, z + 2.6, 6, 10, 3, z + 13); lights(y, [27, 24], 4.4, z + 2.8); lights(y, [-28, -33], 3, z + 5.4); rafts(y, [34, 37], 7.2, z + 2.8); vents(y, [16, 12, 1], 3.4, z + 2.6); scuttles(y, -60, 50); void g; void p;
  return finish(y, [-91, 12, 3.4], { water: 74 });
}
function lion(c: ShipClass) {
  const { y, d } = lay(c, { paint: 'Britain', side: RNG, rake: [-2, 3.4] }), z = d(0);
  y.tier(1, 46, 7.6, 5.6, z, z + 2.7, { ch: 2.2, deck: true }); const t = bridge(y, 35, 45, 4.8, z + 2.7, 3); y.director(42, 0, t - 0.4, t + 2.2, 1.6, 2.6); tripod(y, 33.5, z + 2.6, 32, -5.5);
  y.funnel(24.5, z + 2.5, 27.5, 3, 2.3, 0, 1.3); y.funnel(8.5, z + 2.5, 27.5, 3.9, 2.4, 0, 1.3); y.funnel(-23.5, z, 27.5, 3.6, 2.4, 0, 1.3); y.tier(-47, -29, 6.4, 6.2, z, z + 2.7, { ch: 1.8, deck: true }); y.tier(-44, -35, 3.4, 3.4, z + 2.7, z + 5.3, { ch: 1 }); y.director(-40, 0, z + 5.3, z + 7.6, 1.3, 2); y.mast(-33, z + 2.7, 36, [[29, 3]], 0);
  boats(y, [3, 15], 5.4, z + 2.7, 11); boats(y, [-20, -28], 8.4, z, 9.5); lights(y, [30, 19], 4, z + 2.8); lights(y, [-36, -42], 2.8, z + 5.4); rafts(y, [38, 41], 6.8, z + 2.8); vents(y, [18, 14, 3], 3.4, z + 2.6); vents(y, [-19, -28], 3.6, z); scuttles(y, -70, 50);
  return finish(y, [-103, 12, 3.4], { water: 78 });
}
export function german(c: ShipClass, o: { block: [number, number]; aft: [number, number]; f: [number, number][]; wide: [number, number]; mast: [number, number]; water: number; boats: number[] }) {
  const { y, g, p, d } = lay(c, { paint: 'HSF', side: HSF, rake: [-1.5, 3] }), z = d(0), [a, b] = o.block;
  if (o.wide[1] > o.wide[0]) y.tier(o.wide[0], o.wide[1], 11.4, 9.6, z, z + 2.6, { ch: 3.4, deck: true }); else y.tier(a - 14, b, 6.6, 5.4, z, z + 2.6, { ch: 1.8, deck: true });
  y.tier(a, b, 5.4, 4.4, z + 2.6, z + 5.4, { ch: 1.4 }); g.cyl(b - 3.4, 0, z + 2.6, z + 9.4, 2.7, 2.5, p.steel, p.roof); y.director(b - 3.4, 0, z + 9.2, z + 11.4, 1.5, 3.2); y.tier(a + 0.6, b - 5.5, 4.6, 4.2, z + 5.4, z + 8, { ch: 1 }); y.coam([[a + 0.6, -5.4], [b - 5.5, -5], [b - 5.5, 5], [a + 0.6, 5.4]], z + 8, 1.1);
  for (const [x, r] of o.f) { y.funnel(x, z + 2.4, 24.5, r, r * 0.78, 0, 1.2); g.cyl(x, 0, z + 2.4, z + 7, r * 1.15, r * 0.95, p.steel, p.roof); two((s) => { y.light(x + r * 0.5, s * (r * 0.78 + 1.6), z + 11); g.box(x + r * 0.5, s * (r * 0.78 + 0.9), z + 10.8, 1.8, 2.6, 0.2, p.steel, p.roof); }); }
  pole(y, o.mast[0], z + 5, 41); pole(y, o.mast[1], z + 2, 38); y.tier(o.aft[0], o.aft[1], 5, 5, z, z + 2.6, { ch: 1.4, deck: true }); g.cyl(o.aft[0] + 4, 0, z + 2.6, z + 5.4, 1.9, 1.8, p.steel, p.roof); y.director(o.aft[0] + 4, 0, z + 5.2, z + 7.2, 1.2, 2.4);
  boats(y, o.boats, 6, z + 2.6, 10); vents(y, o.f.map(([x, r]) => x - r - 1.6), 3, z + 2.6); y.crane(o.f[1][0] + 5.5, 4.4, z + 2.4, 5.5, o.f[1][0] + 12, 7, z + 10); scuttles(y, -60, 50);
  return finish(y, [-c.L * 0.48, 12, 3.4], { water: o.water });
}
const konig = (c: ShipClass) => german(c, { block: [26, 38], aft: [-37, -25], f: [[18, 2.7], [-17, 2.9]], wide: [3.5, 39], mast: [27, -28], water: 70, boats: [9, 14] });
const seydlitz = (c: ShipClass) => german(c, { block: [42, 56], aft: [-38, -22], f: [[31, 3.1], [-13.5, 3.4]], wide: [24, 57], mast: [43, -24], water: 78, boats: [27, 36] });
const derfflinger = (c: ShipClass) => german(c, { block: [33, 46], aft: [-35, -21], f: [[23, 3.1], [-4, 3.2]], wide: [-10, 47], mast: [34, -23], water: 82, boats: [6, 13] });

function southampton(c: ShipClass) {
  const { y, d } = lay(c, { paint: 'Britain', side: RNG, rake: [-1, 2.5] }), z = d(0);
  y.tier(33, 44, 3.2, 2.6, z, z + 2.6, { ch: 1 }); const t = bridge(y, 34, 42, 2.8, z + 2.6, 1, 2.6); y.light(38, 0, t + 1.2); tripod(y, 31, z, 23, -3.4);
  for (const [x, r] of [[24.5, 1.5], [13, 1.8], [1.5, 1.8], [-10, 1.6]]) { y.tier(x - r - 1, x + r + 1, 2.8, 2.8, z, z + 1.4, { ch: 0.8 }); y.funnel(x, z + 1.2, 20.5, r, r * 0.82, 0, 0.9); }
  y.tier(-39, -31, 2.6, 2.6, d(-35), d(-35) + 2.5, { ch: 0.8 }); y.light(-36, 0, d(-35) + 2.5); y.mast(-29, d(-29), 30, [[24, 2.6]], 0); boats(y, [18.5, 7], 5.2, z, 8); boats(y, [-16], 5, z, 8); vents(y, [19, 7.5, -4.4], 2.5, z);
  return finish(y, [-66, 9, 2.6], { water: 58 });
}
function frankfurt(c: ShipClass) {
  const { y, d } = lay(c, { paint: 'HSF', side: HSFL, rake: [-1, 2.5] }), z = d(0), zf = d(38);
  y.tier(33, 46, 3.4, 2.8, zf, zf + 2.5, { ch: 1.1 }); const t = bridge(y, 34, 43, 3, zf + 2.5, 1, 2.5); y.director(39, 0, t, t + 1.6, 0.9, 1.6); pole(y, 32.5, zf, 34);
  for (const [x, r] of [[23, 1.7], [10.5, 1.8], [-2, 1.7]]) { y.tier(x - r - 1.4, x + r + 1.4, 3, 3, z, z + 1.6, { ch: 0.8 }); y.funnel(x, z + 1.4, 19.5, r, r * 0.85, 0, 0.9); two((s) => y.light(x + 4.8, s * 1.6, z + 6)); }
  pole(y, -17, z, 32); y.tier(-50, -32, 3, 3.4, z, z + 2.6, { ch: 1, deck: true }); boats(y, [17, 4], 5, z, 8); boats(y, [-10], 5, z, 8); vents(y, [16.6, 4.2, -8], 2.4, z);
  return finish(y, [-69, 9, 2.6], { water: 62 });
}
function onslow(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'Britain', side: hex(0x4d5457), rake: [-0.6, 1.6] }), z = d(0);
  y.tier(20.5, 26.8, 2.4, 1.9, d(23), d(23) + 2.2, { ch: 0.7 }); const t = bridge(y, 21.4, 26.2, 2.3, d(23) + 2.2, 0); y.light(20.6, 0, t + 1.1); y.mast(18.8, d(18), 20, [[15.6, 2.2]], 0);
  for (const [x, h] of [[13.5, 10.6], [6.8, 9.6], [-3.6, 9.6]]) { g.box(x, 0, z, 4.6, 2.6, 0.9, y.p.steel, y.p.roof); y.funnel(x, z + 0.8, h, 1.05, 0.85, 0, 0.7); } y.light(-13.8, 0, z + 1.6); g.cyl(-13.8, 0, z, z + 1.6, 0.9, 0.8, y.p.steel, y.p.roof); y.mast(-24, z, 12, [], 0);
  boats(y, [10], 3, z, 6); vents(y, [10.2, 3.6, -0.6], 1.5, z, 0.35); return finish(y, [-39.5, 5.6, 1.7], { n: 26 });
}
function v29(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'HSF', side: hex(0x3a4043), rake: [-0.5, 1.5] }), z = d(0);
  y.tier(12, 15.6, 2.2, 1.9, z, z + 2.3, { ch: 0.6 }); y.tier(20.6, 24, 2, 1.6, d(22), d(22) + 2.2, { ch: 0.6 }); y.coam([[20.6, -2], [24, -1.6], [24, 1.6], [20.6, 2]], d(22) + 2.2, 1); y.mast(19.9, d(21), 19, [[14, 2]], 0);
  for (const [x, h] of [[8.6, 10], [1.2, 9.4]]) { g.box(x, 0, z, 5.4, 2.9, 0.9, y.p.steel, y.p.roof); y.funnel(x, z + 0.8, h, 1.35, 1.05, 0, 0.7); } y.light(-18, 0, z + 1.6); g.cyl(-18, 0, z, z + 1.6, 0.8, 0.7, y.p.steel, y.p.roof); y.mast(-27, z, 14, [], 0);
  boats(y, [5], 3, z, 5.6); vents(y, [5, -1.6], 1.7, z, 0.35); return finish(y, [-37, 5.4, 1.7], { n: 24 });
}
export const HULLS_WW1: Record<string, Entry> = {
  dreadnought: { f: dreadnought, paint: 'Britain', funnels: [[26, 0, 24], [1.5, 0, 23]] }, ironduke: { f: ironduke, paint: 'Britain', funnels: [[21.5, 0, 26.5], [7, 0, 26.5]] }, lion: { f: lion, paint: 'Britain', funnels: [[24.5, 0, 27.5], [8.5, 0, 27.5], [-23.5, 0, 27.5]] },
  konig: { f: konig, paint: 'HSF', funnels: [[18, 0, 24.5], [-17, 0, 24.5]] }, seydlitz: { f: seydlitz, paint: 'HSF', funnels: [[31, 0, 24.5], [-13.5, 0, 24.5]] }, derfflinger: { f: derfflinger, paint: 'HSF', funnels: [[23, 0, 24.5], [-4, 0, 24.5]] },
  southampton: { f: southampton, paint: 'Britain', funnels: [[24.5, 0, 20.5], [13, 0, 20.5], [1.5, 0, 20.5], [-10, 0, 20.5]] }, frankfurt: { f: frankfurt, paint: 'HSF', funnels: [[23, 0, 19.5], [10.5, 0, 19.5], [-2, 0, 19.5]] },
  onslow: { f: onslow, paint: 'Britain', funnels: [[13.5, 0, 10.6], [6.8, 0, 9.6], [-3.6, 0, 9.6]] }, v29: { f: v29, paint: 'HSF', funnels: [[8.6, 0, 10], [1.2, 0, 9.4]] },
};
