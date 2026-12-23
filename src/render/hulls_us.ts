import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { heliDeck, line } from './hulls_mod.ts';
import { DK, WHITE, ladder, pipe, platform, sym, trim } from './fittings.ts';
import { block, bracket, bubble, bulwark, cans, deckNet, gig, fitOn, glass, hullNo, louvre, onWall, rollDoor, slope, stackGT, truss, two, usn, whip, wings, yard } from './kit_us.ts';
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
  g.tube([-2.4, 0, 27], [-2.4, 0, 44.6], 0.3, 0.13, S, 8); platform(y, -1.2, 0, 33.6, 4, 3.4); platform(y, -0.8, 0, 36.8, 3.4, 2.4); pipe(g, [0.6, 0, 36.8], [-2.4, 0, 34.8], 0.09, S); bubble(y, 0, 0, 37, 0.95);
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

/** Arleigh Burke: flush sides, an eight-sided tower with the four radar faces on its corners, a raked mast and two stacks on the centre line. Flight IIA has hangars and a deck carried level to the stern. */
export function arleighburke(c: ShipClass): Yard {
  const iia = c.id === 'preble', { y, g, p, S, lite } = usn(c, { rake: [9.2, 1.4], flare: 1.45, steps: iia ? [] : [-49.6], rails: [iia ? -50 : -47, 74], keep: (w) => (w.startsWith('us5') ? -1.8 : 0) }), D = 6.1, half = Math.PI / 2, edge = (x: number, o: number): P2 => [x, y.hb(x) - o];
  if (!iia) wings(y, -49.4, 2.2, 4, 6.1, 1.2);
  // The hull side runs straight up into the first level from the bridge to the forward stack.
  const xs = [28.6, 24, 18, 12, 6.4], lo: P2[] = [[30.6, 6.4], ...xs.map((x) => edge(x, 0.02))], up: P2[] = [[30.2, 6], ...xs.map((x) => edge(x, 0.55))]; block(y, lo, D, 9.6, { top: up, trim: false }); block(y, [[34, 4.4], [33.2, 5.2], [29.6, 7.4]], D, 8.4, { top: [[33.8, 4.3], [33, 5], [29.6, 7.1]] }); block(y, [[6.6, 6.6], [-1.8, 6.6]], D, 9.6, { top: [[6.6, 6.4], [-1, 6.3]] });
  block(y, [[33.5, 2.6], [32.8, 3.3], [27.6, 3.7]], 8.4, 12.85, { top: [[33.1, 2.5], [32.5, 3.1], [27.6, 3.4]] }); block(y, [[17, 7.2], [8.4, 7.2]], 9.6, 11.4);
  // Tower: four fixed arrays on the cut corners, wheelhouse windows under the roof.
  const o: P2[] = [[29.3, 3.9], [24.9, 8.3], [18.8, 8.3], [14.4, 3.9]], t: P2[] = [[28.1, 3.1], [24.2, 7], [19.3, 7], [15.4, 3.1]], z0 = 9.6, z1 = 17; g.prism(sym(o), z0, z1, S, p.roof, K.DECK, sym(t)); const am = iia ? 2.3 : 0;
  two((s) => { const m = (q: P2): P2 => [q[0], q[1] * s]; onWall(y, 'spy1', m(o[0]), m(o[1]), z0, m(t[0]), m(t[1]), z1, 13.2, 3.7); if (!iia) onWall(y, 'spy1', m(o[2]), m(o[3]), z0, m(t[2]), m(t[3]), z1, 13.2, 3.7); });
  if (iia) { const a: P2[] = [[19.4, 6.8], [15.2, 2.8]], b: P2[] = [[19.2, 6.4], [15.8, 2.8]], q = (h: P2[]): P2[] => [[22, 6.8], ...h]; g.prism(sym(q(a)), z1, z1 + am, S, p.roof, K.DECK, sym([[21.6, 6.4], ...b])); two((s) => { const m = (e: P2): P2 => [e[0], e[1] * s]; onWall(y, 'spy1', m(o[2]), m(o[3]), z0, m(t[2]), m(t[3]), z1, 15.05, 3.7); }); }
  const at = (z: number) => sym(o.map(([x, w], i): P2 => [x + ((t[i][0] - x) * (z - z0)) / (z1 - z0), w + ((t[i][1] - w) * (z - z0)) / (z1 - z0)])); glass(y, at(15.8), 15.3, 21.6, 0.95, 1.12); const cat = sym(t.map(([x, w]): P2 => [21.8 + (x - 21.8) * 1.1, w * 1.1])); g.prism(cat, 16.85, 17.02, S, p.roof, K.DECK); y.coam(cat, 17.02, 0.95);
  two((s) => { g.prism([[25.6, s * 7], [21, s * 7], [21, s * 9], [24.6, s * 9]], 14.3, 14.45, S, p.roof, K.DECK); g.prism([[25.6, s * 7], [25.5, s * 6.9], [24.5, s * 8.9], [24.6, s * 9]], 14.45, 15.4, S, lite); g.prism([[24.6, s * 9], [24.6, s * 8.9], [21, s * 8.9], [21, s * 9]], 14.45, 15.4, S, lite); pipe(g, [23.6, s * 8.6, 14.3], [23.6, s * 7.6, 12.2], 0.12, S); pipe(g, [21.6, s * 8.6, 14.3], [21.6, s * 7.6, 12.2], 0.12, S); bracket(y, 21.6, s * 9.1, 10.9, 3, 1.8, 21.6, 1.4, s * 8); y.fit('slq32', 21.6, s * 9.1, 10.9, s * half); });
  // Forward illuminator on its post, then the raked mast: a tapering column on two after legs.
  g.cyl(22.8, 0, z1, 20.6, 1.1, 0.8, S, p.roof, K.STEEL, 0.8, 14); g.cyl(22.8, 0, 20.4, 20.65, 1.5, 1.5, S, p.roof, K.STEEL, 1, 16); y.fit('spg62', 22.8, 0, 20.65);
  const mx = (z: number) => 20.4 - (z - 17) * 0.316, zm = z1; g.tube([mx(zm), 0, zm], [mx(35.6), 0, 35.6], 0.72, 0.36, S, 12); g.tube([mx(35.6), 0, 35.6], [mx(42), 0, 42], 0.22, 0.12, S, 8); two((s) => g.tube([14.9, s * 2.6, iia ? z1 + am : 15.6], [mx(29.4), s * 0.3, 29.4], 0.36, 0.26, S, 9));
  for (const [z, a, b, w] of [[23.4, 1.4, 3, 3], [29.4, 2, 4.4, 2.6], [33.2, 1.4, 1.6, 3.4], [35.8, 1.2, 1.6, 2]] as const) { const x = mx(z); platform(y, x + (b - a) / 2, 0, z - 0.18, a + b, w); if (b > 2) pipe(g, [x + b - 0.3, 0, z - 0.15], [mx(z - 3), 0, z - 3], 0.1, S); }
  y.fit('sps67', mx(29.4) + 3.3, 0, 29.4); y.fit('sps64', mx(23.4) + 2.2, 0, 23.4); bubble(y, mx(35.8) + 0.9, 0, 35.8, 0.62); y.fit('urn20', mx(42), 0, 42);
  for (const [z, w, n] of [[26.6, 5, 3], [31.6, 6.6, 4], [34.4, 3.6, 2]]) { const x = mx(z); two((s) => { g.tube([x, 0, z], [x - 0.9, s * w, z + 0.4], 0.15, 0.09, S, 6); pipe(g, [mx(z - 1.8), 0, z - 1.8], [x - 0.55, s * w * 0.6, z + 0.2], 0.07, S, 5); for (let i = 0; i < n; i++) { const k = 1 - i * 0.24; g.cyl(x - 0.9 * k, s * w * k, z + 0.4 * k - (i % 2 ? 1 : 0), z + 0.4 * k + (i % 2 ? 0 : 1.2), 0.12, 0.12, i % 2 ? S : WHITE, S, K.STEEL, 1, 8); } }); }
  // Two stacks, sloped all round, with their black pipes cut off just above the casing.
  const stack = (x0: number, x1: number, z: number, w: number) => { const q = (a: number, b: number, h: number): P2[] => sym([[b, h], [a, h]]), T = 17.7; g.prism(q(x0, x1, w), z, T - 0.5, S, S, K.STEEL, q(x0 + 1.3, x1 - 0.9, w - 1.3)); g.prism(q(x0 + 1.3, x1 - 0.9, w - 1.3), T - 0.5, T, hex(0x1b1d1f), hex(0x101113), K.DARK); const m = (x0 + x1) / 2 + 0.2; for (const k of [-2.3, 0, 2.1]) two((s) => { const r = k > 1 ? 0.72 : 1; g.cyl(m + k, s * 1.2, T - 0.05, 19.6, r, r, hex(0x1b1d1f), null, K.DARK, 1, 16); g.cyl(m + k, s * 1.2, 19.3, 19.35, r * 0.98, r * 0.98, DK, hex(0x060607), K.DARK, 1, 16); }); two((s) => { for (const k of [-2.4, 0, 2.2]) louvre(y, m + k, s * (w - 0.42), z + 2.3, 1.7, 1.6); }); };
  block(y, [[11, 5.4], [-0.2, 5.4]], 9.6, 11.4, { trim: false }); stack(0.4, 10.8, 11.4, 4.2);
  // After house: boats under its starboard side, two illuminators stepping up to the after stack.
  block(y, [[-6, 6], [-29.4, 6]], D, 9.2, { step: 4 }); block(y, [[-6.4, 7.4], [-29.2, 7.4]], 9.2, 11.3, { rail: true }); block(y, [[-6.8, 5.6], [-24.2, 5.6]], 11.3, 13.7, { lean: 0.2 }); block(y, [[-13, 3.6], [-20.2, 3.6]], 13.7, 16.2, { lean: 0.2 }); stack(-15.6, -6.6, 13.65, 3.9);
  two((s) => { for (const x of [-28.6, -21.4, -13.4, -7]) pipe(g, [x, s * 7.2, D], [x, s * 7.2, 9.2], 0.13, S); }); g.cyl(-22, 0, 13.7, 14.4, 1, 0.9, S, p.roof); y.fit('spg62', -22, 0, 14.4, Math.PI); g.cyl(-18.6, 0, 16.2, 17, 1, 0.9, S, p.roof); y.fit('spg62', -18.6, 0, 17, Math.PI);
  for (const x of [-25.2, -16.6]) { y.boat(x, -8.4, D + 0.45, 6.8, 2.3); g.box(x, -8.4, D, 4.6, 1.4, 0.45, S, p.roof); } y.crane(-21, -7.9, D, 4.6, -15.4, -8.4, D + 5.6); cans(y, -27.4, 8.3, D, 5); cans(y, -17, 8.3, D, 4);
  g.tube([-6.8, 0, 13.7], [-6.8, 0, 27.4], 0.22, 0.07, S, 6); g.box(-4, 5.6, D, 0.7, 0.7, 5.8, S, lite); g.box(-4, -5.6, D, 0.7, 0.7, 5.8, S, lite); g.tube([-1.4, 0, 9.6], [-3, 0, 19.6], 0.1, 0.05, S, 5);
  two((s) => { for (const x of [12.6, 10.4]) y.fit(iia ? 'nulka' : 'srboc', x, s * 6.2, 11.4, s * half); y.fit('srboc', 14.8, s * 6.2, 11.4, s * half); whip(y, 9.4, s * 8.4, 9.6, 9.5, s); whip(y, -28.4, s * 6.8, 11.3, 9, s); y.light(19.6, s * 5.8, z1); cans(y, 1, s * 7.2, D, 3); }); y.fit('wsc3', 25.4, 4.2, z1, half); y.fit('wsc3', 25.4, -4.2, z1, -half); y.fit('wsc6', -25.8, 4.6, 11.3);
  if (iia) {
    // Twin hangars either side of the after launcher, whose 64 cells lie flush with the hangar roof.
    const h: P2[] = [edge(-29.4, 0.3), edge(-40, 0.3), edge(-49.8, 0.3)], ht = h.map(([x, w]): P2 => [x < -49 ? x + 0.3 : x, w - 0.75]); block(y, h, D, 11.9, { top: ht, trim: false }); trim(y, sym(h), D + 0.1, 9, { ports: false, step: 5, lean: 0.35 }); two((s) => { rollDoor(y, -49.82, s * 4.4, 6.32, 5.2, 5); g.box(-41, s * (y.hb(-41) - 0.85), 9.4, 6, 0.2, 1.4, DK, S, K.SLAT); }); block(y, [[-45.6, 2], [-49.6, 2]], 11.9, 13.1, { trim: false }); g.box(-38.6, 0, 11.8, 9.7, 7.3, 0.28, S, p.roof, K.DECK); g.box(-49.9, 0, 6.3, 0.3, 1.2, 5.6, lite, S);
  } else { g.box(-49.7, 0, 4, 0.16, 5, 1.9, shade(S, 0.72), S, K.SLAT); }
  const f = y.z(-62) + (iia ? 0.1 : 0.06), px = -61; heliDeck(y, px, f, 5.6); two((s) => { line(g, [-74, s * 6.6], [-51.4, s * 7.8], f, 0.2); line(g, [-70, s * 6], [-54, -s * 6], f, 0.14); }); deckNet(y, -75.6, iia ? -51 : -53, f, (x) => y.hb(x));
  y.anchors(60, 69.5, 1, 1.1, 0.65); hullNo(y, iia ? '88' : '51', iia ? 62.6 : 61.6, 5.6, 2.7); hullNo(y, iia ? '88' : '51', -73.4, 2.3, 1.1, false); y.clutter(35, 72, 22, [[40.2, 0, 8], [48.6, 0, 8], [65, 0, 6]]); y.flag('USA', mx(36), 38.6, 2.4); return y;
}

/** Oliver Hazard Perry: one long slab of deckhouse, flush with the side round the hangars and stepped in forward of the funnel. */
export function perry(c: ShipClass): Yard {
  const { y, g, p, S, lite } = usn(c, { rake: [9, 1], flare: 1.4, rails: [-42, 46], keep: () => 0 }), half = Math.PI / 2, D = 4.3, R = 9.95, side = (x: number): P2 => [x, y.hb(x) - 0.02]; bulwark(y, 46.5, 67.4, 1.55);
  block(y, [side(-21.8), side(-28), side(-35), side(-42.3)], D - 0.2, R, { trim: false }); trim(y, sym([side(-21.8), side(-42.3)]), D + 0.2, 7.2, { ports: false, step: 5 }); block(y, [[3.2, 5.5], [-21.9, 5.5]], D - 0.1, R, { step: 4 }); block(y, [[26, 4.6], [22.4, 5.5], [3, 5.5]], D, 10.5, { step: 4 });
  // Wheelhouse with its wings carried out on struts to the ship's side.
  const br: P2[] = [[28.2, 3.7], [27.4, 4.5], [20.6, 4.7]]; block(y, [[27.6, 3.6], [26.8, 4.3], [20.6, 4.6]], 5.2, 10.5, { rail: false }); block(y, br, 10.5, 13.3, { trim: false }); glass(y, sym(br), 11.75, 23, 0.85, 1.05);
  two((s) => { g.prism([[28, s * 4], [28, s * 6.5], [24, s * 6.9], [22.6, s * 5.4], [22.6, s * 4.4]], 10.4, 10.56, S, p.roof, K.DECK); g.prism([[28, s * 4.2], [28, s * 6.5], [27.9, s * 6.5], [27.9, s * 4.2]], 10.56, 11.6, S, lite); g.prism([[28, s * 6.5], [24, s * 6.9], [24, s * 6.8], [28, s * 6.4]], 10.56, 11.6, S, lite); for (const x of [27.4, 24.6]) pipe(g, [x, s * 6.3, 10.4], [x, s * 4.6, 7.4], 0.12, S); });
  // Mk 92 egg on its open pedestal over the wheelhouse; the second tracker amidships.
  truss(y, [20.6, 23.4, 1.3], 13.3, [21, 23, 0.95], 16.2, 2, 0.12); platform(y, 22, 0, 16.1, 3.4, 3.2); y.fit('mk92', 22, 0, 16.3); truss(y, [-7, -4.4, 1.2], R, [-6.7, -4.7, 1], 12, 2, 0.12); platform(y, -5.7, 0, 11.9, 3, 3); y.fit('spg60', -5.7, 0, 12.1, Math.PI);
  // Foremast with the long-range search radar, mainmast with the surface radar and wide yards.
  truss(y, [13.1, 16.3, 1.4], 10.5, [13.4, 15.6, 1.1], 19.9, 6); platform(y, 14.8, 0, 19.8, 4.8, 3.8); y.fit('sps49', 14.6, 0, 20); truss(y, [2.9, 7.8, 2.4], 10.5, [2.9, 5, 0.9], 24.4, 7); truss(y, [2.9, 5, 0.9], 24.4, [2.9, 4.8, 0.9], 27.9, 2, 0.13); platform(y, 3.9, 0, 24.4, 6.4, 5); platform(y, 4.2, 0, 27.8, 6.6, 3.6); y.fit('sps55', 6.2, 0, 28); two((s) => { bubble(y, 1.4, s * 1.6, 24.6, 0.55); pipe(g, [3.6, s * 0.9, 25.8], [3.6, s * 6.2, 28.2], 0.12, S); });
  g.tube([3.7, 0, 27.8], [3.7, 0, 33.4], 0.3, 0.14, S, 8); yard(y, 3.6, 28.3, 6.6, 4); yard(y, 3.7, 31.2, 2.6, 2); y.fit('urn20', 3.7, 0, 33.4);
  // Low funnel in the roof between uptake louvres, hangar doors, decoys and aerials.
  g.prism(sym([[-22.6, 2.8], [-28.4, 2.8]]), R - 0.05, 12.1, S, p.roof, K.STEEL, sym([[-22.9, 2.2], [-27.6, 2.2]])); g.prism(sym([[-22.8, 2.35], [-27.8, 2.35]]), 12.1, 12.3, hex(0x1b1d1f), hex(0x101113), K.DARK); for (const x of [-26.5, -25, -23.8]) two((s) => { g.cyl(x, s * 0.95, 12.2, 12.95, 0.6, 0.6, hex(0x1b1d1f), null, K.DARK, 1, 14); g.cyl(x, s * 0.95, 12.75, 12.8, 0.58, 0.58, DK, hex(0x060607), K.DARK, 1, 14); });
  two((s) => { const w = (x: number) => s * y.hb(x); louvre(y, -23, w(-23), 7.4, 2, 1.8); louvre(y, -25.3, w(-25.3), 7.4, 2, 1.8); louvre(y, -27.5, w(-27.5), 7.4, 1.8, 1.8); rollDoor(y, -42.36, s * 3.1, y.z(-42.4) + 0.05, 5.2, 4.5); bracket(y, 0.6, s * 6.3, 10.6, 2.6, 1.8, 0.6, 2.2, s * 5.5); y.fit('slq32', 0.6, s * 6.3, 10.6, s * half); for (const x of [9.4, 11.2]) y.fit('srboc', x, s * 4.6, 10.5, s * half); cans(y, 13, s * 6, 5.1, 4); cans(y, -18.8, s * 6.1, D + 0.1, 3); whip(y, -41.6, s * 6, R, 11, s); whip(y, -30.4, s * 6, R, 10, s); whip(y, 27.6, s * 3, 13.3, 10); ladder(y, 17.4, s * 6, 5.1, 10.4); });
  y.fit('wsc3', -9.8, 4.4, R, half); y.fit('wsc3', -34, -4.4, R, -half); gig(y, -12.6, 1, 6.2, 6.4, 6.4, D); g.box(-37.6, 0, R - 0.02, 0.1, 9, 0.12, S); g.cyl(-39.6, 0, R - 0.05, R + 0.3, 1.9, 1.8, S, p.roof, K.STEEL, 1, 18); g.cyl(-14.6, 0, R - 0.05, R + 0.12, 2.3, 2.3, S, p.roof, K.STEEL, 1, 20); g.cyl(37.6, 0, 5.6, 6.65, 2.5, 2.5, S, p.roof, K.STEEL, 1, 22);
  const f = y.z(-53) + 0.06; heliDeck(y, -53, f, 5.6); two((s) => { line(g, [-65, s * 4.6], [-43, s * 5.8], f, 0.18); line(g, [-60, s * 5], [-46, -s * 5], f, 0.14); }); deckNet(y, -66, -42.6, f, (x) => y.hb(x));
  y.anchors(54, 61, 0.9, 1, 0.55); hullNo(y, '58', 51.6, 5, 2.5); hullNo(y, '58', -63.8, 2.2, 1, false); y.clutter(30, 60, 14, [[37.6, 0, 6], [57, 0, 6]]); y.flag('USA', 3.2, 29.8, 2); return y;
}

export const HULLS_US: Record<string, Entry> = {
  bunkerhill: { f: bunkerhill, paint: 'usn80', funnels: [[13.4, 3.2, 25.6], [-19, -3.4, 23.2]] },
  arleighburke: { f: arleighburke, paint: 'usn80', funnels: [[5.6, 0, 19.8], [-11, 0, 19.8]] }, preble: { f: arleighburke, paint: 'usn80', funnels: [[5.6, 0, 19.8], [-11, 0, 19.8]] },
  perry: { f: perry, paint: 'usn80', funnels: [[-25.2, 0, 13]] },
  spruance: { f: spruance, paint: 'usn80', funnels: [[13.2, 3.2, 22], [-19, -3.2, 22]] },
};
