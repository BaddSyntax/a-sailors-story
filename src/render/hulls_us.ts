import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { heliDeck, line } from './hulls_mod.ts';
import { DK, WHITE, ladder, pipe, platform, sym, trim } from './fittings.ts';
import { block, bracket, cans, deckNet, gig, glass, hullNo, louvre, rollDoor, stackGT, truss, two, usn, whip, yard } from './kit_us.ts';
import type { Yard } from './yard.ts';
import type { Entry } from './kit.ts';

/* American destroyers and frigates of the turbine age, each measured from its side elevation. */

/** Spruance with the 61-cell launcher: two slab-sided blocks, uptakes to port forward and to starboard aft, two lattice masts. */
export function spruance(c: ShipClass): Yard {
  const { y, g, p, S, lite } = usn(c, { rake: [9, 0.9], flare: 1.35, steps: [-61.4], rails: [-84, 82] }), Z = 7.15, R = 15.7;
  // Hull sides carried aft past the break in the deck.
  two((s) => { const q = (x: number, z: number, o: number): V3 => [x, s * (y.hb(x) - o), z], n = 6; for (let i = 0; i < n; i++) { const a = -61.2 - i, b = a - 1, h = (x: number) => 4.4 + 2.8 * Math.min(1, Math.max(0, (x + 67.2) / 1.6)); const A = q(a, 4.3, 0), B = q(b, 4.3, 0), C = q(b, h(b), 0), D = q(a, h(a), 0), a2 = q(a, 4.3, 0.14), b2 = q(b, 4.3, 0.14), c2 = q(b, h(b), 0.14), d2 = q(a, h(a), 0.14), col = hex(0x868f93); if (s > 0) { g.quad(A, B, C, D, col, K.HULL); g.quad(b2, a2, d2, c2, col, K.STEEL); } else { g.quad(B, A, D, C, col, K.HULL); g.quad(a2, b2, c2, d2, col, K.STEEL); } } });
  // Forward block: full height from the bridge to the forward uptakes.
  block(y, [[23.6, 7.1], [6.4, 7.1]], Z, R, { trim: false }); trim(y, sym([[23.6, 7.1], [6.4, 7.1]]), 7.3, 10.2, { ports: false, step: 4 });
  block(y, [[34.7, 5.6], [33.9, 6.4], [23.2, 6.6]], Z, 13, { top: [[34, 5.4], [33.2, 6.2], [23.2, 6.6]], rail: false }); const br: P2[] = [[34.3, 5], [33.4, 6.1], [23, 6.3]]; block(y, br, 13, R, { trim: false }); glass(y, sym(br), 13.95, 27.6);
  two((s) => { const w: P2[] = [[26.6, s * 6.2], [33, s * 6.2], [33, s * 7.9], [27.4, s * 7.9]]; g.prism(w, 12.82, 13, S, p.roof, K.DECK); g.prism([[33, s * 6.2], [33, s * 7.9], [32.9, s * 7.9], [32.9, s * 6.2]], 13, 14.1, S, lite); g.prism([[27.4, s * 7.8], [33, s * 7.8], [33, s * 7.9], [27.4, s * 7.9]], 13, 14.1, S, lite); for (const x of [28, 30.4, 32.6]) pipe(g, [x, s * 7.7, 12.8], [x, s * 6.4, 10.8], 0.1, S); ladder(y, 24.6, s * 6.8, 10, 12.9); });
  // Midships house under the mainmast, and the boat deck on either side of it.
  block(y, [[6.5, 6.2], [-2.6, 6.2]], Z, 12.9); block(y, [[-2.6, 4.8], [-15.2, 4.8]], Z, 12.9); two((s) => { g.prism([[-15.2, s * 4.7], [-6.4, s * 4.7], [-6.4, s * 7.9], [-15.2, s * 7.9]], 9.6, 9.8, S, p.roof, K.DECK); for (const x of [-14.6, -10.8, -7]) pipe(g, [x, s * 7.6, 7.2], [x, s * 7.6, 9.6], 0.14, S); gig(y, -10.8, s, 6.6, 9.8, 7.4); });
  // After block with the hangar in it, opening onto the flight deck one level up.
  block(y, [[-15, 7.1], [-31, 7.1]], Z, R, { trim: false }); trim(y, sym([[-15, 7.1], [-31, 7.1]]), 7.3, 10.2, { ports: false, step: 4 }); rollDoor(y, -31.05, 0, 9.56, 6.4, 4.9);
  two((s) => { louvre(y, 14.6, s * 7.14, 11.4, 4.6, 2.9); louvre(y, 9.6, s * 7.14, 11.4, 3.2, 2.9); louvre(y, -18.4, s * 7.14, 11.4, 4.6, 2.9); louvre(y, -23.4, s * 7.14, 11.4, 3.2, 2.9); });
  stackGT(y, 8.8, 17.6, 3.2, 2.7, R - 0.05, 19.7, [[10.3, 0.55], [12.2, 0.85], [14.2, 0.85], [16.1, 0.75]], 21.8, 1.15); stackGT(y, -23.4, -14.9, -3.2, 2.7, R - 0.05, 19.7, [[-21.9, 0.85], [-19.9, 0.85], [-18, 0.85], [-16.2, 0.55]], 21.8, 1.15);
  // Foremast on the back of the bridge: gun-control radar in its dome on a forward bracket, surface search on the head.
  truss(y, [24.1, 29.4, 2], R, [25.2, 29.2, 1.3], 27.9, 5); platform(y, 28, 0, 27.8, 6.8, 4.4); y.fit('sps55', 30.2, 0, 28); bracket(y, 32, 0, 23.7, 3.8, 3.6, 29.4, 3); y.fit('spq9', 32, 0, 23.7); g.cyl(31.4, 0, R, 16.7, 0.9, 0.8, S, p.roof); y.fit('spg60', 31.4, 0, 16.7);
  g.tube([25, 0, 20], [25, 0, 41.4], 0.26, 0.08, S, 8); yard(y, 25, 33.4, 5.4, 3); yard(y, 25, 30.4, 3.4, 2); pipe(g, [23, 0, 33.4], [28.6, 0, 33.4], 0.1, S); pipe(g, [28.2, 0, 33.4], [25, 0, 31.6], 0.07, S); g.cyl(27.8, 0, 33.4, 34.6, 0.16, 0.16, WHITE);
  // Mainmast: air search forward, target acquisition aft for Sea Sparrow, homing beacon at the top.
  truss(y, [-7.9, -2.8, 2.1], 12.9, [-6.7, -3.2, 1.3], 25.2, 5); platform(y, -3.4, 0, 25.1, 6.6, 4); pipe(g, [-0.6, 1.2, 25.1], [-3.1, 1.2, 21], 0.12, S); pipe(g, [-0.6, -1.2, 25.1], [-3.1, -1.2, 21], 0.12, S); y.fit('sps40', -1.9, 0, 25.3); bracket(y, -9.6, 0, 21.3, 4.6, 3.4, -7.2, 4.6); y.fit('mk23tas', -10.1, 0, 21.3, Math.PI);
  g.tube([-6.7, 0, 18], [-6.7, 0, 37.4], 0.3, 0.14, S, 8); yard(y, -6.7, 32.6, 5.4, 3); yard(y, -6.7, 29.6, 3.2, 2); pipe(g, [-9.6, 0, 32.6], [-3.2, 0, 32.6], 0.1, S); pipe(g, [-3.6, 0, 32.6], [-6.7, 0, 30.8], 0.07, S); g.cyl(-6.7, 0, 35.6, 35.8, 0.9, 0.9, S, S, K.STEEL, 1, 12); y.fit('urn20', -6.7, 0, 37.4);
  // Sea Sparrow director, gun platforms, jammers, decoys and satellite aerials.
  g.cyl(-28.6, 0, R, 17.6, 0.75, 0.65, S, p.roof); platform(y, -28.6, 0, 17.5, 2.4, 2.4); y.fit('mk95', -28.6, 0, 17.7, Math.PI); for (const [x, s] of [[21.6, -1], [-26.2, 1]]) g.cyl(x, s * 4.8, R, R + 0.55, 1.5, 1.4, S, p.roof, K.STEEL, 1, 18);
  two((s) => { bracket(y, 20.2, s * 8, 13, 3, 1.8, 20.2, 2, s * 7.1); y.fit('slq32', 20.2, s * 8, 13, s * Math.PI / 2); for (const x of [5.4, 3.4]) y.fit('srboc', x, s * 5, 12.9, s * Math.PI / 2); whip(y, 7.2, s * 6.4, R, 10.6, s); whip(y, -30.2, s * 6.4, R, 11, s); whip(y, -1.8, s * 5.6, 12.9, 6); cans(y, -29.6, s * 7.6, 7.15, 4); cans(y, 16.2, s * 7.6, 7.15, 4); g.box(11, s * 7.3, 7.3, 2.8, 0.5, 1.5, DK, S, K.DARK); });
  y.fit('wsc3', 20.4, 4.8, R, Math.PI / 4); y.fit('wsc3', -13.4, -3.8, 12.9, -Math.PI * 0.75); y.light(22.6, 5.6, R); y.light(28.6, -5.2, R);
  // Flight deck on its own low house, clear of the main deck, with the torpedo rooms below.
  block(y, [[-31, 6.8], [-51, 6.6]], Z, 9.32, { rail: false }); g.prism(sym([[-31, 7.7], [-50, 7.7], [-51.4, 6.6]]), 9.3, 9.54, S, p.roof, K.DECK); heliDeck(y, -42.5, 9.56, 6); two((s) => line(g, [-50, s * 7.3], [-31.4, s * 7.3], 9.56, 0.18)); deckNet(y, -50.4, -31.4, 9.54, () => 7.7);
  two((s) => { for (let i = 0; i < 5; i++) pipe(g, [-49 + i * 4, s * 7.6, 9.3], [-49 + i * 4, s * 7.4, 7.2], 0.1, S); g.box(-44, s * (y.hb(-44) - 0.02), 4.7, 1.9, 0.12, 1.5, shade(S, 0.62), S); });
  y.anchors(70, 79.5, 0.9, 1.1, 0.7); for (let i = 0; i < 4; i++) g.tube([60.4 + i * 1.7, 2.6, y.z(61) + 0.5], [61.7 + i * 1.7, 2.6, y.z(61) + 0.5], 0.3, 0.3, WHITE, 8);
  hullNo(y, '963', 70, 6, 3); y.clutter(-84, 84, 36, [[54.5, 0, 8], [40.5, 0, 9], [-73, 0, 8], [16, 0, 20], [-20, 0, 17], [0, 0, 14], [-42, 0, 14], [-60.5, 0, 6], [75, 0, 7], [62, 0, 4]]); y.flag('USA', -7.2, 34.6, 2.2); return y;
}

export const HULLS_US: Record<string, Entry> = {
  spruance: { f: spruance, paint: 'usn80', funnels: [[13.2, 3.2, 22], [-19, -3.2, 22]] },
};
