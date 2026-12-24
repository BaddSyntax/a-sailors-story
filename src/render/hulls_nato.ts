import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { crt, dish, heliDeck, pit, whip } from './hulls_mod.ts';
import { house, ladder, mesh, openRail, pipe, platform } from './fittings.ts';
import { ball, bulwark, cans, doorsAft, glaze, nets, rect, sideNo, slab, tower4 } from './hulls_escort.ts';
import { DK, WHITE, finish, lay, two } from './kit.ts';
import type { Yard } from './yard.ts';

/* European escorts, each laid out from its own side elevation. */
const RN = hex(0x89939a), RND = hex(0x46534c), BUND = hex(0x87908f), INK = hex(0x16181a), PALE = hex(0xdadcd8);
const oval = (x: number, a: number, b: number): P2[] => Array.from({ length: 20 }, (_, i) => { const t = (i / 20) * 6.2832, C = Math.cos(t), D = Math.sin(t); return [x + a * Math.sign(C) * Math.abs(C) ** 0.75, b * Math.sign(D) * Math.abs(D) ** 0.75] as P2; });
/** Smooth funnel or mast between two ovals, its top edge slanting from aft to forward, the last `cap` metres black. */
export const stack = (y: Yard, a: [number, number, number], z0: number, t: [number, number, number], za: number, zf: number, cap = 0, n = 0.75) => {
  const g = y.g, N = 32, S = y.p.steel, at = (o: [number, number, number], i: number): P2 => { const u = (i / N) * 6.28319, C = Math.cos(u), D = Math.sin(u); return [(o[0] + o[1]) / 2 + ((o[1] - o[0]) / 2) * Math.sign(C) * Math.abs(C) ** n, o[2] * Math.sign(D) * Math.abs(D) ** n]; };
  const ring = (k: number, low: number): V3[] => Array.from({ length: N }, (_, i) => { const p = at(a, i), q = at(t, i), x = p[0] + (q[0] - p[0]) * k, top = za + ((zf - za) * (q[0] - t[0])) / (t[1] - t[0]) - low; return [x, p[1] + (q[1] - p[1]) * k, z0 + (top - z0) * (k === 0 ? 0 : 1)]; });
  const h = (za + zf) / 2 - z0, kc = 1 - cap / h; g.skin([ring(0, 0), ring(kc, cap)], () => S, K.STEEL); if (cap) g.skin([ring(kc, cap), ring(1, 0)], () => DK, K.DARK);
  const r = ring(1, 0.02), m: V3 = [(t[0] + t[1]) / 2, 0, (za + zf) / 2 - 0.02]; for (let i = 0; i < N; i++) g.tri(m, r[i], r[(i + 1) % N], cap ? hex(0x0c0c0d) : y.p.roof, cap ? K.DARK : K.STEEL);
};
/** Superstructure carried up flush with the hull side. */
const flush = (y: Yard, x0: number, x1: number, z1: number, lean = 0.15) => { const n = 14, pts: P2[] = []; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; pts.push([x, y.hb(x) - 0.02]); } for (let i = n; i >= 0; i--) pts.push([pts[i][0], -pts[i][1]]); y.g.prism(pts, Math.min(y.z(x0), y.z(x1)) - 0.5, z1, y.p.steel, y.p.roof, K.DECK, pts.map(([a, b]): P2 => [a, b - Math.sign(b) * lean])); openRail(y, [[x0, y.hb(x0) - lean], [x1, y.hb(x1) - lean], [x1, lean - y.hb(x1)], [x0, lean - y.hb(x0)]], z1); };
/** Boat hung in its davits outboard of a deck. */
export const davits = (y: Yard, x: number, yy: number, deck: number, z: number, l: number, w = 2.2) => two((s) => { y.boat(x, s * yy, z, l, w); for (const k of [-0.34, 0.34]) { pipe(y.g, [x + l * k, s * (yy - w * 0.62), deck], [x + l * k, s * (yy - w * 0.5), z + 1.9], 0.15, y.p.steel, 8); pipe(y.g, [x + l * k, s * (yy - w * 0.5), z + 1.9], [x + l * k, s * yy, z + 2.3], 0.13, y.p.steel, 8); y.g.tube([x + l * k, s * yy, z + 2.25], [x + l * k, s * yy, z + 0.9], 0.03, 0.03, DK, 4, K.STEEL, false); } });
const arm = (y: Yard, x: number, z: number, w: number) => { const g = y.g, c = shade(y.p.steel, 0.95); g.tube([x, -w, z], [x, w, z], 0.12, 0.12, c, 6); two((s) => { g.cyl(x, s * w, z, z + 1.2, 0.14, 0.12, WHITE); pipe(g, [x, s * w * 0.8, z], [x, 0, z + 1.4], 0.05, c, 4); }); };
/** Type 42: a white dome before the bridge mast and another on the hangar, one broad upright funnel, black-topped mainmast aft. */
export function exeter(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'rn80', side: RN, deck: RND, rake: [3.4, 2], flare: 1.4 }), S = p.steel, z = d(0);
  // One deck of superstructure from the bridge to the mainmast, a second under the bridge.
  house(y, slab(-23.4, 24.8, 5.4, 4.9, 1.2), z - 0.3, 7.9); house(y, slab(-0.4, 24.6, 5.3, 4.8, 1.2), 7.9, 10.2, { ports: false }); const br = slab(3.4, 25, 5.1, 4.6, 1.2); house(y, br, 10.2, 12.5, { bare: true, ports: false, lean: 0.1 }); glaze(y, br, 11.2, 18.6, 0.85, 1.05);
  two((s) => { g.box(21.6, s * 5.5, 10, 3.6, 1.6, 0.2, S, p.roof); openRail(y, rect(19.8, 23.4, s > 0 ? 4.9 : -6.3, s > 0 ? 6.3 : -4.9), 10.2); y.light(21, s * 5.8, 10.2); y.fit('corvus', 7, s * 4.9 - s * 1.1, 12.5, s * 1.57); ladder(y, 12, s * 5.5, z, 7.9); y.fit('t670', 13, s * 3.9, 12.5, s * 1.57); });
  y.fit('t909', 17.2, 0, 12.5); g.cyl(7.7, 0, 12.4, 14.8, 1.35, 1.05, S, p.roof, K.STEEL, 1, 20); y.fit('t1022', 7.7, 0, 14.8);
  // Foremast at the back of the bridge, satellite domes either side of its foot.
  stack(y, [-0.6, 2.4, 1.3], 10.1, [0, 1.8, 0.7], 24.2, 24.2, 6); platform(y, 1.6, 0, 24.2, 4.4, 2.8); y.fit('t1006', 3, 0, 24.4); arm(y, 0.9, 22.4, 4.2); g.tube([0.6, 0, 24.2], [0.2, 0, 33.6], 0.22, 0.09, S, 10); y.fit('uaa1', 0.42, 0, 28.6); y.fit('ffo', 0.2, 0, 33.4); two((s) => { g.cyl(2.2, s * 4.2, 10.1, 12.6, 0.75, 0.6, S, p.roof, K.STEEL, 1, 16); y.fit('scot', 2.2, s * 4.2, 12.6); });
  // Funnel amidships, with the big intakes before it and boats abreast.
  stack(y, [-14.6, -4.8, 3.3], 7.8, [-13.6, -5.8, 2.5], 14.9, 15.2, 0.9); for (const [x, v] of [[-11.8, 0.9], [-11.8, -0.9], [-9.4, 0], [-7.4, 0.9], [-7.4, -0.9]]) pit(y, x, v, 14.75, 0.62); two((s) => { g.box(-9.6, s * 2.95, 10.2, 4.2, 0.5, 1.9, S, S); g.box(-9.6, s * 3.22, 10.35, 3.8, 0.06, 1.6, DK, DK, K.SLAT); g.box(-3.1, s * 2, 7.8, 2.6, 2.4, 2.4, S, p.roof); g.box(-3.1, s * 3.22, 8.1, 2.2, 0.08, 1.8, DK, DK, K.SLAT); g.box(-16.6, s * 1.9, 7.8, 1.7, 2.8, 1.9, S, p.roof); g.box(-16.6, s * 3.32, 8.05, 1.4, 0.08, 1.4, DK, DK, K.SLAT); }); davits(y, -9.8, 6.4, 7.9, 8.3, 6.8);
  // Mainmast: a plated tower, its upper half black, stepping in to the target-indication aerial.
  stack(y, [-23.2, -19.4, 1.9], z - 0.2, [-22.6, -20.2, 1.15], 17.6, 17.6, 0); g.prism(oval(-21.4, 1.2, 1.15), 17.6, 23.2, DK, DK, K.DARK); platform(y, -21.4, 0, 23.1, 3.4, 3); stack(y, [-22.3, -20.5, 0.9], 23.2, [-21.7, -21.1, 0.32], 26.2, 26.2, 2.9); platform(y, -21.4, 0, 26.1, 2.2, 2.2); y.fit('t992', -21.4, 0, 26.3); arm(y, -21.4, 21.4, 3.8); pipe(g, [-22.4, 0, 17.4], [-26.6, 0, 21.2], 0.11, S); pipe(g, [-22.4, 0, 20.4], [-26.4, 0, 21.1], 0.06, S);
  // Hangar with the after dome standing on its forward end.
  house(y, slab(-44, -25, 5.4, 5.4, 0.6), z - 0.3, 9.7); doorsAft(y, -44.06, 0, z, 6, 3.9); g.prism(slab(-33, -27.4, 3, 3, 1), 9.7, 10.7, S, p.roof, K.DECK); y.fit('t909', -30.2, 0, 10.7, Math.PI); two((s) => { whip(y, -41, s * 4.6, 9.7, 9); whip(y, -15.4, s * 4.8, 7.9, 12); whip(y, 14.4, s * 4.3, 12.5, 10); cans(y, -40.6, s * 5.9, z, 5); ladder(y, -24.4, s * 3, z, 7.9, 1); g.box(-36.4, s * 5.45, 7.4, 6, 0.1, 0.7, DK, S, K.SLAT); });
  heliDeck(y, -53, d(-53) + 0.05, 5.2); nets(y, -62, -46, d(-53)); sideNo(y, 'D89', 33, 3, 2.3, INK); return finish(y, [-21.4, 22, 2.1], { water: 48, keep: [[-53, 0, 9]] });
}

/** County: long flush superstructure, two raked-topped funnels and two plated masts, with the girder launcher of Sea Slug alone on the quarterdeck. */
export function antrim(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'rn80', side: RN, deck: RND, rake: [3.8, 0.8], flare: 1.4 }), S = p.steel, z = d(0);
  // Main block from the bridge to the hangar, a second level under the bridge, missile house before it.
  house(y, slab(-18.6, 42.4, 6.4, 5, 1.2), z - 0.3, 10.7); house(y, slab(12.8, 40.4, 6, 4.9, 1.2), 10.7, 13.8); house(y, slab(43, 51.6, 3.8, 3.4, 0.6), d(43) - 0.4, 10.1, { ports: false }); house(y, slab(-18.4, -5, 5.2, 5.2, 0.8), 10.7, 12.2, { bare: true });
  const br = slab(31.4, 39.8, 5.4, 4.4, 1.4); house(y, br, 13.8, 16, { bare: true, ports: false, lean: 0.1 }); glaze(y, br, 14.7, 33, 0.85, 1.05); two((s) => { g.box(35.4, s * 5.8, 13.6, 3.6, 1.6, 0.2, S, p.roof); openRail(y, rect(33.6, 37.2, s > 0 ? 5 : -6.6, s > 0 ? 6.6 : -5), 13.8); y.light(35, s * 6, 13.8); });
  g.cyl(33.6, 0, 16, 17, 1.3, 1.2, S, p.roof, K.STEEL, 1, 20); y.fit('mrs3', 33.6, 0, 17);
  // Foremast: plated tower on its own house, crossed yards, then a pole to the target-indication aerial.
  house(y, slab(20.6, 27.4, 2.6, 2.6, 0.6), 13.8, 17, { rail: 'none', bare: true }); stack(y, [21.8, 26.2, 1.7], 17, [22.8, 25, 1], 23, 23); platform(y, 23.9, 0, 22.9, 3.4, 3.2); g.tube([23.9, -7, 22.7], [23.9, 7, 22.7], 0.15, 0.15, S, 8); g.tube([20.2, 0, 22.7], [27.6, 0, 22.7], 0.13, 0.13, S, 8); two((s) => { g.cyl(23.9, s * 6.9, 21.9, 24.2, 0.18, 0.18, WHITE); pipe(g, [23.9, s * 5, 22.7], [23.9, s * 0.8, 20.6], 0.11, S); }); platform(y, 26.2, 0, 19.8, 2.6, 2.4); y.fit('t1006', 26.4, 0, 20); g.cyl(23.9, 0, 23, 26, 0.62, 0.5, S, S, K.STEEL, 1, 16); platform(y, 23.9, 0, 26, 2.2, 2.2); g.cyl(23.9, 0, 26, 30.6, 0.42, 0.3, DK, DK, K.DARK, 1, 14); y.fit('uaa1', 23.9, 0, 28); y.fit('t992', 23.9, 0, 30.4);
  // Funnels with their tops sloping up towards the bow.
  stack(y, [9.2, 17, 2.5], 10.6, [11.4, 16.8, 2.1], 17.2, 18.5, 1); for (const x of [12.8, 14.6]) pit(y, x, 0, 17 + (x - 11.4) * 0.24, 0.75); g.box(8.4, 0, 10.7, 2.4, 4, 2, S, p.roof); two((s) => g.box(8.4, s * 2.04, 11, 1.8, 0.06, 1.3, DK, DK, K.SLAT)); stack(y, [-15.2, -8.4, 2.6], 12.1, [-14.4, -8.8, 2.1], 15.9, 16.9, 0.9); for (const x of [-13, -10.8]) pit(y, x, 0, 15.6 + (x + 14.4) * 0.18, 0.78);
  // Mainmast: a tall house, a plated tower and the double bedstead; the height finder looks aft beside it.
  house(y, slab(-4.4, 1.6, 2.6, 2.6, 0.6), 10.7, 16.8, { ports: false }); stack(y, [-1.6, 1.4, 1.5], 16.8, [-1.2, 1, 1], 22.9, 22.9); platform(y, -0.1, 0, 22.8, 5, 3); two((s) => pipe(g, [-2.4, s * 0.8, 22.8], [-1, s * 0.8, 20.2], 0.11, S)); y.fit('t965m', -0.1, 0, 23); y.fit('t278', -3.1, 0, 16.8, Math.PI); arm(y, -0.1, 20.6, 3.6);
  // Hangar, and the great guidance aerial on its tower at the after end.
  house(y, slab(-26.6, -18.4, 4.8, 4.8, 0.6), z - 0.3, 13.2, { ports: false }); g.prism([[-29.8, -4.4], [-26.4, -4.8], [-26.4, 4.8], [-29.8, 4.4]], z - 0.3, 11.6, S, p.roof, K.DECK); house(y, slab(-36.4, -28.8, 4.4, 4.4, 0.6), z - 0.3, 11.6); doorsAft(y, -36.46, 0, z, 6, 3.1); g.cyl(-32, 0, 11.6, 12.4, 2.1, 1.9, S, p.roof, K.STEEL, 1, 24); y.fit('t901', -32, 0, 12.4, Math.PI); g.tube([-26, 0, 13.2], [-26, 0, 16.6], 0.24, 0.2, S, 10); two((s) => { for (let i = 0; i < 4; i++) g.box(-19.6, s * 4.86, 9 + i * 1, 1.4, 0.1, 0.7, DK, S, K.DARK); });
  davits(y, -11.6, 7, 10.7, 10.9, 8, 2.4); davits(y, -0.2, 7, 10.7, 10.9, 7.4, 2.3); davits(y, 8.6, 7, 10.7, 10.9, 6.4, 2.2);
  two((s) => { y.fit('corvus', 18.6, s * 4.6, 13.8, s * 1.57); cans(y, 15, s * 6.6, d(17), 5); whip(y, 29, s * 4.4, 13.8, 11); whip(y, 38, s * 3, 16, 9); whip(y, -20, s * 4.2, 13.2, 11); whip(y, 45, s * 3, 10.1, 12); ladder(y, 22, s * 6.2, d(22), 10.7); g.box(20, s * 6.35, 9.4, 26, 0.05, 0.08, shade(S, 0.8)); });
  heliDeck(y, -45.4, d(-46) + 0.05, 5); nets(y, -53, -37, d(-46)); sideNo(y, 'D18', 38, 4.6, 2.8, INK); return finish(y, [-1.4, 22, 2.3], { water: 67, keep: [[-46, 0, 9]] });
}

/** Bremen: hangar carried up flush with the hull, wide funnel under a black wedge, tall black lattice mast before it, the missile-control "egg" on a tripod behind the bridge. */
export function bremen(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'rn80', side: BUND, deck: hex(0x525a57), rake: [5.4, 2], flare: 1.4 }), S = p.steel, z = d(0);
  // Bridge block, stepped down to the Sea Sparrow deck.
  house(y, slab(13.4, 27.2, 5.8, 5.2, 0.8), d(13) - 0.3, 11, { ports: false }); house(y, slab(14.4, 23, 4.8, 4.8, 0.8), 11, 13.3, { ports: false }); house(y, slab(26, 31, 5.2, 4.4, 1), d(27) - 0.4, 10.3, { rail: 'none', ports: false }); house(y, slab(28.6, 38.4, 4, 3.4, 0.8), d(30) - 0.4, 8.75); const br = slab(22.6, 30, 5, 4.2, 1.4); house(y, br, 10.6, 13.9, { bare: true, ports: false }); glaze(y, br, 12.6, 24, 0.85, 1.05); two((s) => { g.box(25.6, s * 5.4, 11.2, 3.6, 1.6, 0.2, S, p.roof); openRail(y, rect(23.8, 27.4, s > 0 ? 4.8 : -6.2, s > 0 ? 6.2 : -4.8), 11.4); y.light(25, s * 5.7, 11.4); });
  // Fire-control egg on its tripod drum.
  tower4(y, [14.4, 19.4, 2.2], 13.3, [15.7, 18.1, 1], 17, 2, 0.17); g.cyl(16.9, 0, 17, 19.2, 1.5, 1.5, S, p.roof, K.STEEL, 1, 24); g.cyl(16.9, 0, 19.2, 20, 0.8, 0.8, S, p.roof, K.STEEL, 1, 20); y.fit('wm25', 16.9, 0, 20); g.tube([20.8, 0, 13.3], [20.8, 0, 16.4], 0.16, 0.12, S, 10); g.tube([22.6, 0, 13.3], [22.6, 0, 21], 0.2, 0.12, S, 10);
  // House amidships, sloping off forward of the funnel.
  house(y, slab(-9, 7.4, 5.4, 5.4, 0.8), z - 0.3, 7.7); g.prism(rect(-1.8, 7.2, -4, 4), 7.7, 11.2, S, p.roof, K.STEEL, [[-1.8, -4], [2.4, -4], [2.4, 4], [-1.8, 4]]); two((s) => { for (let i = 0; i < 4; i++) g.box(-0.6 + i * 1.1, s * 4.03, 8.2, 0.8, 0.08, 1.8, DK, S, K.SLAT); });
  const mast = { ...p, steel: hex(0x26292b) }, keep = y.p; y.p = mast; tower4(y, [-1.7, 1.9, 1.9], 11, [0.3, 1.7, 0.8], 28, 9, 0.18); platform(y, 1.6, 0, 23.6, 4.6, 4); platform(y, 1.4, 0, 28, 3, 3); arm(y, 1, 19.6, 5.2); arm(y, 1, 23.4, 4); y.p = keep; y.fit('satnato', 1, 0, 28.2); y.fit('n3rm20', 2.2, 0, 23.8); g.tube([0.2, 0, 28], [0.2, 0, 33], 0.14, 0.07, mast.steel, 8);
  // Funnel: broad and upright, the black cap spreading outboard and aft.
  stack(y, [-9.2, -1.6, 4.3], 7.6, [-9, -1.6, 4.4], 13.4, 13.6, 0, 0.35); g.prism(slab(-9, -1.6, 4.4, 4.4, 0.7), 13.4, 14.5, DK, hex(0x0a0a0b), K.DARK, slab(-10.6, -1.6, 5.4, 5.4, 0.7)); two((s) => { for (const x of [-8, -4.6]) pit(y, x, s * 3, 14.2, 1.1); g.cyl(7, s * 3.2, z - 0.1, 13.6, 0.42, 0.42, S, S, K.STEEL, 1, 14); g.cyl(7, s * 3.2, 11.6, 13.8, 0.46, 0.46, DK, DK, K.DARK, 1, 14); g.cyl(-16.6, s * 3, 7.5, 12.3, 0.45, 0.45, S, S, K.STEEL, 1, 14); g.cyl(-16.6, s * 3, 10.4, 12.5, 0.49, 0.49, DK, DK, K.DARK, 1, 14); }); davits(y, -3, 6.6, 7.7, 8.4, 8.2, 2.3);
  // Hangar for two helicopters, flush with the hull; air-search radar at its forward end.
  flush(y, -38.5, -20.6, 10.7); flush(y, -20.7, -15.4, 7.6); two((s) => { doorsAft(y, -38.56, s * 3, z - 0.4, 5, 4.6); g.prism([[-15.5, s * (y.hb(-15) - 0.1)], [-13, s * (y.hb(-13) - 0.1)], [-13, s * (y.hb(-13) - 0.3)], [-15.5, s * (y.hb(-15) - 0.3)]], z - 0.2, 6.4, S, S); y.fit('srboc', -18.6, s * 4.8, 7.6, s * 1.57); });
  y.p = mast; tower4(y, [-23.6, -18.9, 1.8], 10.7, [-22.4, -20, 1.1], 14.6, 2, 0.17); y.p = keep; g.prism(slab(-23, -19.4, 1.8, 1.8, 0.4), 14.6, 15.4, DK, DK, K.DARK); y.fit('da08', -21.2, 0, 15.4); y.fit('satnato', -35, 3.8, 10.7); y.fit('satnato', -35, -3.8, 10.7);
  two((s) => { whip(y, -31.4, s * 5.4, 10.7, 9); whip(y, -27.6, s * 5.4, 10.7, 9); whip(y, -9.6, s * 5, 7.7, 11); whip(y, 28.8, s * 3.6, 13.9, 8); cans(y, 13.6, s * 6.3, d(15), 4); y.fit('fl1800', 19, s * 5.4, 11, s * 1.57); });
  heliDeck(y, -50, d(-50) + 0.05, 5.4); nets(y, -62, -41, d(-51)); bulwark(y, 48, 59, 0.8, BUND); sideNo(y, 'F207', 33, 3.6, 2.4, PALE); return finish(y, [-0.6, 24, 2.1], { water: 51, keep: [[-50, 0, 9], [10.2, 0, 5]] });
}

/** Broadsword (Type 22): no gun, Exocets sunk in a well on the bow, Sea Wolf fore and aft, one big slab-sided funnel, flight deck a level below the rest. */
export function broadsword(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'rn80', side: RN, deck: RND, rake: [3.6, 1], flare: 1.4 }), S = p.steel, z = d(-10);
  // Bridge block: one long low deck, a second set back from the sides, the wheelhouse across its front.
  house(y, slab(3.8, 30.6, 6.2, 5, 1.4), z - 0.3, 8.9); house(y, slab(10.6, 30, 5.2, 4.7, 1.4), 8.9, 11.2, { ports: false }); const br = slab(19.4, 30.2, 5.8, 4.7, 1.4); house(y, br, 9, 11.4, { bare: true, ports: false, lean: 0.1 }); glaze(y, br, 10.2, 21, 0.85, 1.05); house(y, slab(37.4, 40.3, 2.4, 2.4, 0.4), 5.5, 8, { rail: 'none', bare: true });
  two((s) => { g.box(24, s * 6.3, 8.9, 3.8, 1.6, 0.2, S, p.roof); openRail(y, rect(22.2, 25.8, s > 0 ? 5.6 : -7.1, s > 0 ? 7.1 : -5.6), 9.1); y.light(24, s * 6.5, 9.1); });
  g.cyl(15.6, 0, 11.2, 12.2, 1.6, 1.4, S, p.roof, K.STEEL, 1, 22); y.fit('t910', 15.6, 0, 12.2);
  // Foremast: tall plated tube with the twin-faced search radar.
  stack(y, [6.8, 10.2, 1.5], 8.8, [7.2, 9.4, 1], 21.6, 21.6); platform(y, 8.2, 0, 21.5, 3.2, 3.2); g.cyl(8.2, 0, 21.6, 23.8, 0.7, 0.6, S, S, K.STEEL, 1, 18); y.fit('t967', 8.2, 0, 23.8); platform(y, 10.6, 0, 16.6, 3, 2.6); y.fit('t1006', 10.9, 0, 16.8); arm(y, 8.2, 21, 4.8); arm(y, 8.2, 18.6, 3.4); y.fit('uaa1', 6.6, 0, 21.7);
  // House with the satellite domes between mast and funnel.
  house(y, slab(-2.8, 5.4, 5, 5, 0.8), z - 0.3, 11); two((s) => { g.cyl(-1.4, s * 3.7, 11, 13, 0.7, 0.62, S, p.roof, K.STEEL, 1, 16); y.fit('satnato', -1.4, s * 3.7, 13); whip(y, 3.2, s * 4.2, 11, 12); y.fit('corvus', 2.6, s * 3, 11, s * 1.57); });
  house(y, slab(-28.4, -2.4, 5.2, 5.2, 0.8), z - 0.3, 6.7, { bare: true, rail: 'none' }); stack(y, [-15.4, -4.4, 3.7], z - 0.2, [-14.4, -5.6, 2.9], 16.4, 16.8, 0.35, 0.55); for (const [x, l] of [[-12, 1.8], [-8, 3]]) { g.prism(slab(x - l / 2, x + l / 2, 1.7, 1.7, 0.5), 16.4, 17.7, DK, hex(0x0a0a0b), K.DARK); two((s) => pit(y, x, s * 0.8, 16.9, 0.62)); }
  two((s) => { g.prism([[-9.2, s * 2.9], [-6, s * 2.9], [-6, s * 3.12], [-9.2, s * 3.12]], 14, 16, DK, DK, K.DARK); for (let i = 0; i < 4; i++) g.box(-13.4 + i * 1.7, s * 3.62, 8, 1.2, 0.3, 1.5, DK, S, K.SLAT); }); davits(y, -7.8, 6.6, z, 7.9, 6.8);
  // Mainmast, its foot buttressed forward, with a bracket for the aft-looking aerials.
  stack(y, [-22.2, -17, 1.6], z - 0.2, [-21.6, -18.6, 1.3], 12, 12, 0, 0.5); stack(y, [-21.6, -19.2, 1.2], 12, [-21.4, -19.4, 0.8], 21.6, 21.6, 0, 0.5); platform(y, -22.4, 0, 21.5, 6, 2.8); two((s) => pipe(g, [-25, s * 1, 21.5], [-21.4, s * 0.7, 18.6], 0.1, S)); g.tube([-21.2, 0, 21.6], [-21.2, 0, 30.6], 0.2, 0.08, S, 10); y.fit('ffo', -21.2, 0, 28.2); arm(y, -20.4, 19.6, 4.2); g.cyl(-21.6, 0, 16.6, 18.4, 0.9, 0.9, S, S, K.STEEL, 1, 16);
  // Double hangar in two heights, Sea Wolf on the after roof and its tracker on the forward one.
  { const a = slab(-46.3, -28, 6.2, 6.2, 0.6); house(y, a, 3.9, 8.9, { rail: 'none' }); openRail(y, rect(-46.2, -36.8, -6.1, 6.1), 8.9); } house(y, slab(-36.6, -28, 5.4, 5.4, 0.6), 8.9, 11.1, { ports: false }); two((s) => { doorsAft(y, -46.36, s * 3.1, 4.15, 5.2, 4.2); cans(y, -45, s * 6.6, 6.5, 4); g.box(-42, s * 6.6, 6.3, 7.4, 1, 0.16, S, p.roof); for (const x of [-45, -39]) pipe(g, [x, s * 6.2, 5.4], [x, s * 7, 6.3], 0.07, S); });
  g.cyl(-32.3, 0, 11.1, 12.2, 1.6, 1.4, S, p.roof, K.STEEL, 1, 22); y.fit('t910', -32.3, 0, 12.2, Math.PI); g.cyl(-42.3, 0, 8.8, 9, 1.8, 1.8, S, p.roof, K.STEEL, 1, 22); pipe(g, [-27.8, 0, 10.6], [-23.4, 0, 7.4], 0.25, S, 10);
  two((s) => { whip(y, -29, s * 4.6, 11.1, 9); whip(y, 12.4, s * 4.6, 11.2, 9); ladder(y, 13, s * 6.2, d(13), 8.9); cans(y, 18, s * 6.3, d(20), 4); y.fit('t670', 12, s * 4.2, 11.2, s * 1.57); });
  heliDeck(y, -55.6, d(-56) + 0.05, 5.4); nets(y, -64, -47, d(-56)); sideNo(y, 'F88', 34, 3.6, 2.5, INK); return finish(y, [-21, 23, 2.2], { water: 0, keep: [[-55, 0, 9], [44, 0, 7]] });
}

/** Leander, Ikara conversion: round missile well before the bridge, one long deckhouse, upright funnel with a domed black cap, solid masts, raised forecastle. */
export function leander(c: ShipClass) {
  const { y, g, p, d } = lay(c, { paint: 'rn80', side: RN, deck: RND, rake: [2.4, 0.8], flare: 1.4 }), S = p.steel, z = d(0);
  // Zareba round the Ikara launcher, with the assembly room between it and the bridge.
  g.ring(29, 0, d(29) - 0.3, d(29) + 1.5, 3.9, 0.12, S, 40); for (let i = 0; i < 20; i++) { const a = i * 0.314; g.box(29 + Math.cos(a) * 4.02, Math.sin(a) * 4.02, d(29) - 0.1, 0.2, 0.08, 1.5, S, S, K.STEEL, a); } house(y, slab(20.6, 24.9, 3.6, 3.2, 0.5), z - 0.2, 7.2, { bare: true });
  house(y, slab(-23.4, 21, 4.7, 4.3, 1.2), z - 0.3, 6.8); house(y, slab(-23.3, -9, 4.4, 4.4, 0.6), 6.8, 9.1, { ports: false }); house(y, slab(3.4, 20.8, 4.6, 4.2, 1.2), 6.8, 9.4, { ports: false, rail: 'none' }); const br = slab(12.6, 21, 4.8, 4.1, 1.2); house(y, br, 9.2, 11, { bare: true }); glaze(y, br, 9.6, 14, 0.85, 0.95); house(y, slab(3.4, 13, 3.6, 3.6, 0.6), 9.4, 10.5, { bare: true });
  two((s) => { g.box(17, s * 5, 9.1, 3.2, 1.4, 0.16, S, p.roof); openRail(y, rect(15.4, 18.6, s > 0 ? 4.5 : -5.7, s > 0 ? 5.7 : -4.5), 9.26); y.light(17, s * 5.2, 9.26); for (let i = 0; i < 7; i++) g.box(5.4 + i * 1.7, s * 4.62, 7.1, 1.1, 0.1, 0.8, shade(S, 0.7), S); });
  g.cyl(15.3, 0, 11, 11.6, 1.3, 1.2, S, p.roof, K.STEEL, 1, 20); y.fit('mrs3', 15.3, 0, 11.6);
  // Foremast: plated and tapering, the cheese aerial on top and the navigation set on a bracket.
  stack(y, [6.6, 9.8, 1.5], 10.4, [7.2, 9.2, 0.9], 21.6, 21.6); platform(y, 8.4, 0, 21.5, 4.4, 3); y.fit('t993', 8.7, 0, 21.7); platform(y, 11, 0, 15.8, 3, 2.4); y.fit('t1006', 11.2, 0, 16); g.tube([6.4, 0, 21.6], [6.4, 0, 26.6], 0.16, 0.08, S, 10); y.fit('ffo', 6.4, 0, 25.4); arm(y, 8.2, 20.4, 4.4); arm(y, 8.2, 17.8, 3); y.fit('uaa1', 6.4, 0, 23.5);
  // Funnel and boats.
  stack(y, [-4.4, 0.4, 2.1], 6.7, [-4.2, 0.2, 1.93], 13.9, 13.9); stack(y, [-4.25, 0.25, 1.95], 13.9, [-3.95, 0, 1.75], 15.1, 15.1, 1.19); stack(y, [-3.95, 0, 1.75], 15.1, [-3.2, -0.7, 1.05], 15.9, 15.9, 0.79); for (const x of [-2.6, -1.2]) pit(y, x, 0, 15.3, 0.6); davits(y, -5, 5.6, 6.8, 7.2, 7.4, 2);
  // Mainmast on the hangar.
  g.box(-10.6, 0, 9.1, 3, 4.4, 2.4, S, p.roof); stack(y, [-15.2, -12.4, 1.2], 9, [-14.6, -13.2, 0.6], 16.7, 16.7); platform(y, -13.9, 0, 16.6, 2.4, 2.4); g.tube([-13.9, 0, 16.6], [-13.9, 0, 22], 0.17, 0.07, S, 10); arm(y, -13.9, 15, 3.2); two((s) => { y.fit('satnato', -10.6, s * 1.2, 11.5); });
  doorsAft(y, -23.46, 0, z, 6, 4); two((s) => { y.fit('corvus', -7.6, s * 3.2, 6.8, s * 1.57); cans(y, -21.6, s * 5.1, z, 4); cans(y, 4, s * 5.2, z, 3); whip(y, -22.8, s * 4.2, 9.1, 10); whip(y, -9.6, s * 4, 9.1, 11); whip(y, 3.8, s * 3.2, 10.5, 12); whip(y, 19.6, s * 3.2, 11, 9); ladder(y, 9, s * 5, z, 6.8); g.box(-19.5, s * 2.8, 9, 2.4, 2.4, 0.1, S, p.roof); });
  // Mortar well on the quarterdeck.
  { const zz = d(-50); two((s) => g.box(-50, s * 2.8, zz, 6.4, 0.14, 1.1, S, p.roof)); g.box(-46.8, 0, zz, 0.14, 5.6, 1.1, S, p.roof); }
  heliDeck(y, -32, d(-32) + 0.05, 4.6); nets(y, -41, -25, d(-32)); sideNo(y, 'F109', 26, 2.6, 1.9, INK); return finish(y, [-14.4, 16, 2], { water: 38.5, keep: [[-32, 0, 7], [-50, 0, 5]] });
}

/** Leahy: double-ended missile cruiser with two "macks", funnels and masts in one, each throwing its smoke out sideways. */
export function leahy(c: ShipClass) {
  const USN = hex(0x868f93), { y, g, p, d } = lay(c, { paint: 'usn80', side: USN, deck: hex(0x4c5459), rake: [9, 1.6], flare: 1.4 }), S = p.steel, z = d(0);
  house(y, slab(-44, 37, 6.8, 5.2, 1.8), z - 0.2, z + 2.8); house(y, slab(5, 35.6, 5.8, 4.8, 1.4), z + 2.8, z + 5.4, { rail: 'none' }); const br = slab(18, 35, 6, 4.6, 1.8); house(y, br, z + 5.4, z + 8, { bare: true, ports: false }); glaze(y, br, z + 7, 24, 0.9, 1.15); house(y, slab(4, 24, 4.6, 4.6, 1), z + 5.4, z + 10.6);
  const spg = (x: number, zz: number, rot: number) => { const q0 = Math.cos(rot); g.cyl(x, 0, zz, zz + 2, 1.9, 1.4, S, p.roof, K.STEEL, 1, 18); y.turn('track', x, 0, zz + 2, 2, () => { const q = y.g; q.box(x, 0, zz + 2, 1.8, 2.6, 2.1, S, shade(S, 1.1)); q.tube([x + q0 * 0.7, 0, zz + 3.4], [x + q0 * 1.5, 0, zz + 3.6], 0.5, 1.5, shade(S, 1.1), 20); q.tube([x + q0 * 1.5, 0, zz + 3.6], [x + q0 * 2.9, 0, zz + 3.9], 0.12, 0.1, S, 6); q.tube([x - q0 * 1.2, 0, zz + 3], [x - q0 * 0.6, 0, zz + 3.2], 0.7, 0.8, S, 12); }, rot); }; spg(28, z + 8, 0); spg(21.4, z + 10.6, 0); house(y, slab(-41, -29.6, 3.6), z + 2.8, z + 5.2); spg(-38.8, z + 5.2, Math.PI); house(y, slab(-34.4, -29.6, 2.8), z + 5.2, z + 8); spg(-32, z + 8, Math.PI);
  // Macks.
  for (const [x, big] of [[7.4, true], [-17.4, false]] as const) { g.prism(oval(x, 4.2, 3.1), z + 2.8, z + 14, S, p.roof, K.STEEL, oval(x, 2.9, 2.3)); g.prism(oval(x, 3.2, 2.6), z + 14, z + 14.3, S, p.roof, K.GRATE); two((s) => { g.tube([x - 1.2, s * 1.2, z + 11.6], [x - 3, s * 3.1, z + 14.6], 0.95, 0.85, S, 14); g.tube([x - 2.8, s * 2.9, z + 14.25], [x - 3.2, s * 3.3, z + 14.9], 0.92, 0.9, DK, 14, K.DARK); for (let i = 0; i < 3; i++) g.box(x - 0.8 + i * 1, s * 2.62, z + 9.4, 0.6, 0.3, 2, shade(S, 0.5), S, K.SLAT); }); g.prism(oval(x, 1.5, 1.2), z + 14.3, z + 19.4, S, p.roof, K.STEEL, oval(x, 1.1, 0.9)); platform(y, x + 0.4, 0, z + 19.4, 5.4, 4.6); two((s) => pipe(g, [x + 2.6, s * 1.8, z + 19.4], [x + 1, s * 0.8, z + 16.4], 0.15, S)); g.cyl(x + 1, 0, z + 19.6, z + 20.6, 0.7, 0.6, S, S); if (big) y.turn('search', x + 1, 0, z + 20.6, 4, () => { y.g.prism(rect(x + 0.7, x + 1.3, -2.6, 2.6), z + 20.8, z + 24.6, shade(S, 0.6), S, K.GRATE, rect(x + 0.1, x + 0.7, -2.6, 2.6)); y.g.box(x + 0.4, 0, z + 24.8, 0.4, 2.8, 0.4, WHITE, WHITE, K.CANVAS); }); else mesh(y, x + 1, 0, z + 20.2, 6.8, 3.2, { bow: 1.1, cut: 0.4, tilt: 0.12 });
    tower4(y, [x - 2.4, x - 1.2, 0.8], z + 19.4, [x - 2, x - 1.4, 0.4], z + 29, 5, 0.13); arm(y, x - 1.7, z + 26, 4.2); arm(y, x - 1.7, z + 22.8, 5); g.tube([x - 1.7, 0, z + 29], [x - 1.7, 0, z + (big ? 34 : 32)], 0.2, 0.08, S, 6); if (big) g.cyl(x - 1.7, 0, z + 31, z + 32.4, 0.55, 0.55, WHITE, WHITE, K.CANVAS); }
  two((s) => { y.boat(-8.6, s * 6.8, z + 3, 8.4, 2.4); for (const x of [-11.8, -5.4]) pipe(g, [x, s * 6.2, z + 2.8], [x, s * 7.2, z + 6], 0.17, S); crt(y, 0.4, s * 4.2, z + 2.8); whip(y, 11, s * 4.2, z + 10.6, 9); whip(y, -26, s * 5, z + 2.8, 11); y.light(26, s * 5, z + 8); cans(y, 12, s * 7, z, 5); cans(y, -28, s * 6.9, z, 4); ladder(y, 16, s * 6.4, z + 2.8, z + 5.4); dish(y, 32, s * 2.8, z + 8, 0.7, s * 0.5, 0.9); });
  heliDeck(y, -71, d(-71) + 0.05, 5); bulwark(y, 66, 79, 1.2, USN); sideNo(y, '16', 62, 5.2, 2.9, PALE); return finish(y, [-19.4, z + 27, 2.3], { water: 63, keep: [[-71, 0, 8]] });
}
