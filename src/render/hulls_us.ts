import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { heliDeck, line } from './hulls_mod.ts';
import { DK, WHITE, ladder, pipe, platform, sym, trim } from './fittings.ts';
import { block, bracket, bulwark, cans, deckNet, gig, fitOn, glass, hullNo, louvre, rollDoor, slope, stackGT, truss, two, usn, whip, wings, yard } from './kit_us.ts';
import type { Yard } from './yard.ts';
import type { Entry } from './kit.ts';

/* American destroyers and frigates of the turbine age, each measured from its side elevation. */

/** Spruance with the 61-cell launcher: two slab-sided blocks, uptakes to port forward and to starboard aft, two lattice masts. */
export function spruance(c: ShipClass): Yard {
  const { y, g, p, S, lite } = usn(c, { rake: [9, 0.9], flare: 1.35, steps: [-61.4], rails: [-84, 82] }), Z = 7.15, R = 15.7;
  // Hull sides carried aft past the break in the deck.
  wings(y, -61.2, 6, 4.4, 7.2);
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

/** Ticonderoga with vertical launchers: two blocks carrying the fixed radar faces, forward and starboard on one, aft and port on the other. */
export function bunkerhill(c: ShipClass): Yard {
  const { y, g, p, S, lite } = usn(c, { rake: [9, 0.4], flare: 1.35, steps: [-62.2], rails: [-85, 50] }), Z = 6.95, port = Math.PI / 2; wings(y, -62, 5.4, 4.4, 7.1); bulwark(y, 50, 85.4, 1.15);
  // Forward block, out to the ship's side: plumb to the bridge deck level, then leaning in, with the pilothouse set back on top.
  block(y, [[35.2, 6.4], [34, 7.6], [24.3, 7.9]], Z, 13.3, { rail: false }); slope(y, sym([[35.2, 6.4], [34, 7.6], [24.3, 7.9]]), 13.3, 19, sym([[33.4, 5.1], [32.3, 6.1], [24.3, 6.3]])); fitOn(y, 'spy1', 34.9, 0, 14.35, 0, 0.3); fitOn(y, 'spy1', 29.4, -7.45, 14.35, -port, 0.27);
  const br: P2[] = [[32.1, 3.4], [31.2, 4.5], [25.2, 4.7]]; block(y, br, 19, 21.4, { trim: false }); glass(y, sym(br), 20, 25.6); two((s) => { g.prism([[26, s * 4.5], [30.6, s * 4.5], [30.6, s * 6.3], [26, s * 6.3]], 18.95, 19.1, S, p.roof, K.DECK); g.prism([[30.5, s * 4.4], [30.6, s * 4.4], [30.6, s * 6.3], [30.5, s * 6.3]], 19.1, 20.1, S, lite); g.prism([[26, s * 6.2], [30.6, s * 6.2], [30.6, s * 6.3], [26, s * 6.3]], 19.1, 20.1, S, lite); g.cyl(26.4, s * 2.5, 21.4, 22.9, 0.7, 0.6, S, p.roof); y.fit('spg62', 26.4, s * 2.5, 22.9); whip(y, 31, s * 3.2, 21.4, 8, s * 1.5); });
  // House between the blocks, in two steps, with the uptakes to port and a close-in gun each side.
  block(y, [[24.3, 7.7], [19.6, 7.7]], Z, 10.4, { rail: false }); block(y, [[19.6, 7.5], [1.8, 7.5]], Z, 13.2); block(y, [[24.3, 6.2], [5, 6.2]], 10.4, 16); two((s) => { g.prism([[1.9, s * 3.7], [5.2, s * 3.7], [5.2, s * 7.1], [1.9, s * 7.1]], 13.1, 15.95, S, p.roof, K.DECK); louvre(y, 16.6, s * 6.24, 13.5, 3.4, 1.9); for (const x of [2.6, 10.6]) g.box(x, s * 7.52, 7.3, 2, 0.2, 1.4, DK, S, K.DARK); });
  stackGT(y, 9.4, 18.4, 3.2, 2.6, 15.9, 21.3, [[11, 0.6], [13.1, 1], [15.8, 1]], 25.5, 1.1); for (const x of [10.7, 12.1]) g.box(x, 5.62, 16.7, 1, 0.3, 3, DK, S, K.DARK); g.box(15.3, 5.62, 16.7, 4, 0.3, 1.6, DK, S, K.DARK); for (const x of [10.7, 12.1]) g.box(x, 0.78, 16.7, 1, 0.3, 3, DK, S, K.DARK);
  // Foremast behind the bridge.
  truss(y, [20, 24.1, 1.9], 16, [20, 23.6, 1.3], 26.1, 5); platform(y, 22.5, 0, 26, 5.4, 4); y.fit('spq9', 23.5, 0, 26.2); g.tube([20, 0, 16], [20, 0, 33], 0.24, 0.1, S, 8); platform(y, 21.4, 0, 29.3, 3, 2); pipe(g, [22.6, 0, 29.3], [20, 0, 27.6], 0.1, S); y.fit('sps55', 21.9, 0, 29.5); yard(y, 20, 28.6, 5, 3); yard(y, 20, 31.6, 2.6, 2);
  // Mainmast: upright pair forward carried down to the deck, raking pair aft, the long-range search radar on its own bracket.
  block(y, [[1.8, 5], [-14.4, 5]], Z, 13.3); truss(y, [-7.4, -2.4, 2.6], 13.3, [-6.2, -2.4, 1.5], 27.4, 6, 0.22); two((s) => { pipe(g, [-6.2, s * 1.5, 27.4], [-2.6, s * 0.4, 33.7], 0.17, S); pipe(g, [-2.4, s * 1.5, 27.4], [-2.4, s * 0.4, 33.7], 0.17, S); for (const k of [0.35, 0.7]) { const z = 27.4 + 6.3 * k, w = 1.5 - 1.1 * k; pipe(g, [-6.2 + 3.6 * k, s * w, z], [-2.4, s * w, z], 0.08, S, 4); pipe(g, [-6.2 + 3.6 * (k - 0.35), s * (1.5 - 1.1 * (k - 0.35)), z - 2.2], [-2.4, s * w, z], 0.08, S, 4); } });
  platform(y, -7, 0, 27.3, 9.6, 4.2); two((s) => { pipe(g, [-10.6, s * 1.5, 27.3], [-6.9, s * 1.9, 21.6], 0.16, S); pipe(g, [-8.6, s * 1.5, 27.3], [-6.6, s * 1.7, 24.6], 0.1, S); }); y.fit('sps49', -10.3, 0, 27.5, Math.PI);
  g.tube([-2.4, 0, 27], [-2.4, 0, 44.6], 0.3, 0.13, S, 8); platform(y, -1.2, 0, 33.6, 4, 3.4); platform(y, -0.8, 0, 36.8, 3.4, 2.4); pipe(g, [0.6, 0, 36.8], [-2.4, 0, 34.8], 0.09, S); g.cyl(0, 0, 37, 37.4, 0.6, 0.6, S, S); for (let i = 0; i < 6; i++) { const r = (k: number) => 0.95 * Math.sin(0.45 + (k / 6) * 2.69), h = (k: number) => 38.2 - 0.95 * Math.cos(0.45 + (k / 6) * 2.69); g.cyl(0, 0, h(i), h(i + 1), r(i), r(i), WHITE, i === 5 ? WHITE : null, K.CANVAS, r(i + 1) / r(i), 14); }
  yard(y, -2.4, 34.6, 6.2, 4); yard(y, -2.4, 39.6, 3.2, 2); y.fit('urn20', -2.4, 0, 44.6);
  // Boat decks either side of the mast.
  two((s) => { g.prism([[-14.4, s * 4.9], [-6.6, s * 4.9], [-6.6, s * 8], [-14.4, s * 8]], 9.7, 9.9, S, p.roof, K.DECK); for (const x of [-13.8, -10.4, -7]) pipe(g, [x, s * 7.7, 7], [x, s * 7.7, 9.7], 0.14, S); gig(y, -10.4, s, 6.7, 9.9, 7.4); ladder(y, -5.6, s * 5.6, 7.1, 13.2); });
  // After block: hangar below, radar faces above, funnels to starboard.
  block(y, [[-14.4, 7.4], [-30.4, 7.4]], Z, 16, { step: 5 }); two((s) => rollDoor(y, -30.45, s * 3.4, 9.7, 5.4, 4.4)); louvre(y, -18.6, 7.44, 11.4, 5, 2.8); louvre(y, -18.6, -7.44, 11.4, 5, 2.8);
  const a0: P2[] = [[-29.2, 6.4], [-29.2, -6], [-24, -6], [-24, -0.4], [-18.4, -0.4], [-18.4, 6.4]], a1: P2[] = [[-27.3, 5], [-27.3, -4.8], [-24.2, -4.8], [-24.2, -0.4], [-19, -0.4], [-19, 5]]; slope(y, a0, 16, 22.2, a1); fitOn(y, 'spy1', -28.95, 0.2, 17.1, Math.PI, 0.3); fitOn(y, 'spy1', -23.6, 6.2, 17.1, port, 0.22);
  y.fit('spg62', -25, 1.4, 22.2, Math.PI); g.cyl(-21, 2.2, 22.2, 24.4, 1, 0.9, S, p.roof); y.fit('spg62', -21, 2.2, 24.4, Math.PI); stackGT(y, -23, -14.7, -3.4, 2.5, 15.9, 19.8, [[-21.3, 0.95], [-18.3, 0.95], [-16.1, 0.6]], 23.1, 1.1); for (const x of [-21.4, -19.9, -18, -16.4]) g.box(x, -5.78, 16.5, 1, 0.3, 1.7, DK, S, K.DARK);
  // Raised flight deck on its low house; torpedo rooms open through the ship's side below it.
  block(y, [[-30.4, 6.9], [-51.2, 6.7]], Z, 9.5, { rail: false }); g.prism(sym([[-30.4, 7.8], [-50.6, 7.8], [-51.8, 6.8]]), 9.46, 9.7, S, p.roof, K.DECK); heliDeck(y, -42, 9.72, 5.6); two((s) => { line(g, [-50.6, s * 7.4], [-30.8, s * 7.4], 9.72, 0.18); line(g, [-50, s * 5.6], [-34, -s * 5.6], 9.72, 0.14); g.box(-43.5, s * (y.hb(-43.5) - 0.02), 4.8, 1.9, 0.12, 1.5, shade(S, 0.62), S); for (let i = 0; i < 5; i++) pipe(g, [-49 + i * 4, s * 7.7, 9.5], [-49 + i * 4, s * 7.5, 7], 0.1, S); }); deckNet(y, -50.6, -31, 9.7, () => 7.8);
  two((s) => { bracket(y, 8.6, s * 8, 13.2, 3, 1.6, 8.6, 2.2, s * 7.4); y.fit('slq32', 8.6, s * 8, 13.2, s * port); for (const x of [22.6, 7]) y.fit('srboc', x, s * 5.2, 16, s * port); cans(y, 11.4, s * 7, 13.2, 3); cans(y, -28.6, s * 7.8, 7.05, 5); whip(y, 6.4, s * 5.8, 16, 11, s); whip(y, -15, s * 6.8, 16, 11, s); }); y.fit('wsc3', 8, -4.4, 16, -port); y.fit('wsc3', -16, 5.6, 16, port); y.light(24.9, 5.6, 19); y.light(24.9, -5.6, 19);
  y.anchors(70, 79, 0.9, 1.1, 0.7); hullNo(y, '52', 69.6, 6.2, 3); hullNo(y, '52', -80, 2.4, 1.1, false); y.clutter(-84, 84, 34, [[52.6, 0, 8], [41.4, 0, 9], [-73.4, 0, 8], [16, 0, 22], [-20, 0, 18], [0, 0, 14], [-42, 0, 14], [-57.4, 0, 9], [-83, 0, 5], [75, 0, 7]]); y.flag('USA', -2.9, 41.4, 2.4); return y;
}

export const HULLS_US: Record<string, Entry> = {
  bunkerhill: { f: bunkerhill, paint: 'usn80', funnels: [[13.4, 3.2, 25.6], [-19, -3.4, 23.2]] },
  spruance: { f: spruance, paint: 'usn80', funnels: [[13.2, 3.2, 22], [-19, -3.2, 22]] },
};
