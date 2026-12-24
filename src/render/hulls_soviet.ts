/** Kirov, the nuclear cruiser: launchers along the forecastle, a great slab tower with the uptakes in its back, missile directors fore and aft of it. */
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { circle, heliDeck, line, whip } from './hulls_mod.ts';
import { house, ladder, openRail, pipe, platform, sym } from './fittings.ts';
import { cans, glaze, rect, slab, tower4 } from './hulls_escort.ts';
import { DK, two } from './kit.ts';
import { DECK, ROOF, SIDE, anchor, arm, hullNo, patch, ports, shelf, strake } from './soviet_kit.ts';
import { Yard, mountsBase } from './yard.ts';

/** Plated tower tapering between two rectangles [after x, forward x, half-width], with louvres and access doors. */
function taper(y: Yard, a: [number, number, number], z0: number, b: [number, number, number], z1: number) {
  const { g, p } = y, S = p.steel; g.prism(rect(a[0], a[1], -a[2], a[2]), z0, z1, S, p.roof, K.STEEL, rect(b[0], b[1], -b[2], b[2])); const n = Math.floor((z1 - z0) / 3.4);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, z = z0 + (z1 - z0) * t, m = (k: number) => a[k] + (b[k] - a[k]) * t, c = (m(0) + m(1)) / 2, l = m(1) - m(0); two((s) => { g.box(c + l * 0.22, s * (m(2) + 0.02), z - 0.5, 0.8, 0.12, 1.5, shade(S, 0.75)); if (l > 5) g.box(c - l * 0.22, s * (m(2) + 0.02), z, 1.2, 0.1, 0.6, shade(S, 0.5), S, K.SLAT); }); }
}

/** Kirov: launchers along the long forecastle, then the huge slab tower with the uptakes in its back, laid out from side and plan views. */
export function kirov(c: ShipClass) {
  const p = { ...PAINT.ussr, roof: hex(0x5f4238) }, y = new Yard(c, p, DECK, K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.1), green = hex(0x4d5a50), side = (x0: number, x1: number, a: number, b: number) => rect(x0, x1, a, b);
  y.paint = 'ussr'; y.hull(SIDE, hex(0x1b1d1f), hex(0x6a3029), 0.4, 15, 4, 1.3); y.rails(-124, 122, 2.6); mountsBase(y, (w) => (w === 'ru100_59' ? -1.2 : w === 'ak630' ? -1.2 : w === 'san4' ? -1.4 : w === 'rbu6000' || w === 'rbu1000' ? -1.3 : 0));
  // Main deckhouse with boats and torpedo tubes along the sides; its after end carries the second gun.
  house(y, sym([[25.6, 3.8], [23.8, 6.6], [21.8, 7.8], [20.4, 12.6], [6.6, 13.2], [5, 9.2], [-26.4, 9.2], [-28, 9.8], [-56.6, 9], [-65, 5.4], [-73, 4.6]]), 9.5, 12.6, { lean: 0.25, roof: ROOF });
  house(y, sym([[25, 3.4], [23, 5.8], [16, 7.2], [-27, 7.8], [-57, 6.6], [-65, 3.4]]), 12.6, 16.2, { lean: 0.3 });
  // Low house before the bridge, its tall middle part carrying the forward gun directors.
  house(y, slab(15.4, 24.6, 4.8, 4), 16.2, 19.4, { lean: 0.2, roof: ROOF }); house(y, slab(18.8, 24, 2.6, 2.4), 19.4, 21.7, { lean: 0.2 }); g.tube([20, 0, 21.7], [20, 0, 26], 0.2, 0.1, S, 6); y.fit('eyebowl', 22.2, 0, 21.7, 0);
  // Forward block: two rows of windows, open bridge wings out to the ship's side, step up at the back.
  const b1 = sym([[15.4, 3], [14, 5.4], [11, 7.2], [-9.5, 7.4]]), b2 = sym([[13.8, 2.6], [12.4, 5], [9.6, 6.6], [-9.5, 6.8]]); house(y, b1, 16.2, 20.6, { roof: ROOF, rail: 'none' }); house(y, b2, 20.6, 26, { lean: 0.15, ports: false }); glaze(y, b2, 21.7, 3, 0.9, 1.15); glaze(y, b2, 24.5, 1, 1, 1.15); house(y, slab(-9.5, -2, 5.2, 5.2), 26, 28.3, { lean: 0.2 });
  house(y, sym([[9.6, 5], [9, 10.4], [4.4, 10.4], [3, 5]]), 20.6, 20.95, { rail: 'solid', bare: true }); house(y, sym([[7.4, 5], [7, 8.4], [3.6, 8.4], [3, 5]]), 23.3, 23.6, { rail: 'solid', bare: true }); two((s) => { pipe(g, [6.6, s * 9.8, 20.6], [6.6, s * 7.3, 17.4], 0.2, S); y.light(6.6, s * 9.4, 20.95); ladder(y, -4, s * 7.6, 12.6, 16.2); ladder(y, 0, s * 7.3, 16.2, 20.6); });
  g.cyl(2, 0, 25.9, 26.8, 2.4, 2.2, S, S, K.STEEL, 1, 24); g.cyl(2, 0, 26.6, 26.8, 3, 3, S, ROOF, K.DECK, 1, 28); y.fit('topdome', 2, 0, 26.8, 0);
  // The great tower.
  taper(y, [-24.4, -9.4, 5.6], 16.2, [-21.6, -11.2, 3.8], 35.2); g.prism(side(-21.2, -11, -3.5, 3.5), 35.2, 41.2, S, p.roof, K.STEEL, side(-20.8, -11.4, -3.2, 3.2));
  // Swell at the back of the tower holding the boiler uptakes, black on its sloping after face.
  { const W = 2.6, q: [number, number][] = [[-21.6, 32], [-24.2, 35.4], [-22.2, 40.4], [-20.6, 41.2]], P = (i: number, s: number): V3 => [q[i][0], s * W, q[i][1]]; for (let i = 0; i < 3; i++) g.quad(P(i, 1), P(i, -1), P(i + 1, -1), P(i + 1, 1), i === 1 ? DK : S, i === 1 ? K.DARK : K.STEEL); g.tri(P(0, 1), P(1, 1), P(2, 1), S, K.STEEL); g.tri(P(0, 1), P(2, 1), P(3, 1), S, K.STEEL); g.tri(P(0, -1), P(2, -1), P(1, -1), S, K.STEEL); g.tri(P(0, -1), P(3, -1), P(2, -1), S, K.STEEL); for (const v of [-1.3, 1.3]) g.box(-23.1, v, 37, 0.5, 1.9, 2.2, hex(0x08080a), DK, K.DARK); }
  platform(y, -18, 0, 19.7, 8.4, 12.4); platform(y, -15, 0, 27.3, 8.4, 11); platform(y, -16.2, 0, 35.2, 12.8, 10.4); platform(y, -14.8, 0, 41.2, 14.6, 7.4); for (const v of [-2.4, 2.4]) pipe(g, [-7.8, v, 41.2], [-11.4, v, 38], 0.18, S);
  two((s) => { for (const [x, z] of [[-15.6, 30.2], [-15.6, 27.6], [-16.8, 23.4], [-16.8, 20.8]]) { const w = 5.6 - (z - 16.2) * 0.095; shelf(y, x, s * (w - 0.3), s * (w + 1.5), z, 2); y.fit('sideglobe', x, s * (w + 0.8), z, (s * Math.PI) / 2); } });
  two((s) => { for (const [x, yy, z] of [[-20, 4.2, 35.4], [-13.4, 4.4, 35.4], [-12.4, 4.8, 27.5], [-18.4, 4.8, 27.5]]) y.fit('bellseries', x, s * yy, z, (s * Math.PI) / 2); y.fit('rumtub', -14.5, s * 5.4, 19.9, (s * Math.PI) / 2); g.cyl(-20, s * 2.2, 41.4, 42.6, 0.9, 0.9, shade(S, 0.6), S, K.CANVAS, 1, 14); g.cyl(-8.6, s * 2, 41.4, 42.4, 0.9, 0.9, shade(S, 0.6), S, K.CANVAS, 1, 14); g.box(-11.2, s * 3.6, 32.4, 1.6, 1.4, 2.8, lite, S); pipe(g, [-15, s * 5, 27.3], [-15, s * 4.2, 25], 0.18, S); });
  // Lattice bracket forward with the landing-approach dish.
  for (const v of [-1, 1]) { pipe(g, [-11.4, v, 33.8], [-7.2, v * 0.6, 34.6], 0.12, S); pipe(g, [-11.2, v, 32], [-7.2, v * 0.6, 34.6], 0.12, S); } pipe(g, [-7.2, 0, 34.6], [-7.2, 0, 36.8], 0.2, S); g.cyl(-7.2, 0, 36.6, 36.85, 0.45, 0.45, S, S); y.fit('flyscreen', -7.2, 0, 36.8, 0);
  taper(y, [-16.4, -13.2, 1.6], 41.3, [-15.8, -13.8, 1], 48.6); platform(y, -14.8, 0, 46.6, 3.6, 3.6); two((s) => { g.tube([-14.8, s * 1, 45.6], [-14.8, s * 6.4, 46.2], 0.14, 0.1, S, 5); g.cyl(-14.8, s * 6.2, 46, 47.6, 0.2, 0.16, lite); g.cyl(-14.8, s * 4, 46, 47.2, 0.28, 0.28, lite); }); y.fit('toppair', -14.8, 0, 48.6, 0);
  // After superstructure: gun director at its end, second Top Dome, pyramid mast with Top Steer and a raked lattice beside it.
  house(y, slab(-59, -35, 5.8, 6), 16.2, 19, { lean: 0.2, roof: ROOF }); house(y, slab(-64.6, -59.4, 2.8, 3), 16.2, 20.4, { lean: 0.2 }); g.cyl(-61.6, 0, 20.3, 21.2, 1.1, 0.9, S, S, K.STEEL, 1, 18); y.fit('kitescreech', -61.6, 0, 21.2, Math.PI); house(y, slab(-56.2, -49, 3.6, 3.6), 19, 22.5, { lean: 0.2, rail: 'none' }); g.cyl(-52.8, 0, 22.4, 23.3, 2.4, 2.2, S, S, K.STEEL, 1, 24); g.cyl(-52.8, 0, 23.1, 23.3, 3, 3, S, ROOF, K.DECK, 1, 28); y.fit('topdome', -52.8, 0, 23.3, Math.PI);
  taper(y, [-48, -38.8, 3.8], 19, [-44.6, -42.4, 1.1], 33.4); g.prism(side(-44.6, -42.4, -1.1, 1.1), 33.4, 35.8, S, p.roof, K.STEEL, side(-44, -43, -0.6, 0.6)); platform(y, -43.5, 0, 22.4, 8.6, 9); platform(y, -43.5, 0, 25.5, 7, 7.4); platform(y, -43.5, 0, 28.7, 5.4, 5.6); y.fit('topsteer', -43.5, 0, 35.8, 0); two((s) => { y.fit('bellseries', -45.4, s * 3.4, 22.6, (s * Math.PI) / 2); y.fit('bellseries', -41.6, s * 3.4, 22.6, (s * Math.PI) / 2); y.fit('bellthump', -43.5, s * 2.7, 25.7, (s * Math.PI) / 2); });
  g.box(-43.2, 0, 31.9, 12, 1.4, 0.3, S, p.roof, K.GRATE); g.tube([-49, 0, 32], [-49, 0, 36.6], 0.12, 0.06, S, 5); tower4(y, [-40, -38, 1], 19, [-37.6, -36.4, 0.6], 34.6, 8, 0.16); tower4(y, [-37.6, -36.4, 0.6], 34.6, [-37.2, -36.8, 0.2], 39.6, 3, 0.1); g.box(-37, 0, 39.8, 6.2, 0.4, 0.35, S, S); arm(y, -37, 33.4, 3.6);
  // Eye Bowls for the Metel, Pop Groups for the Osa, Bass Tilts for the Gatlings.
  two((s) => { y.fit('eyebowl', 10.4, s * 3.4, 26, 0); g.cyl(12.6, s * 9.6, 12.6, 14.4, 1.5, 1.4, S, p.roof); y.fit('popgroup', 12.6, s * 9.6, 14.4, s * 0.4); for (const [x, v, z] of [[17, 3.6, 19.4], [17.6, 5.6, 16.2], [-62, 3.6, 16.2]]) g.cyl(x, s * v, z - 0.1, z + 0.9, 0.75, 0.65, S, ROOF, K.STEEL, 1, 14); y.fit('basstilt', 17, s * 3.6, 20.3, s * 0.5); y.fit('basstilt', 17.6, s * 5.6, 17.1, s * 1.2); y.fit('basstilt', -57, s * 4.6, 19, Math.PI - s * 0.6); y.fit('basstilt', -62, s * 3.6, 17.1, Math.PI - s * 1.2); });
  // Satellite domes, boats in their bays, cranes, decoy launchers, rafts, whips.
  two((s) => { g.cyl(-10.6, s * 11.6, 9.5, 12.8, 1.1, 1, S, p.roof); y.fit('punchbowl', -10.6, s * 11.6, 12.8, 0); g.box(-10.6, s * 10.4, 9.5, 5.4, 2.6, 3, S, p.roof); y.boat(-1, s * 11.9, 10.4, 9.6, 2.9, true); y.boat(-20, s * 11.9, 10.4, 10.6, 3, true); for (const [a, b] of [[-1, 9.6], [-20, 10.6]]) for (const d of [-0.34, 0.34]) { g.box(a + b * d, s * 11.6, 9.4, 0.4, 2, 1.1, S); pipe(g, [a + b * d, s * 9.4, 9.6], [a + b * d, s * 9.8, 13.6], 0.16, S); pipe(g, [a + b * d, s * 9.8, 13.6], [a + b * d, s * 12, 13.9], 0.13, S); }
    y.crane(-30, s * 8.4, 12.6, 4.4, -41, s * 8.6, 16.8); y.fit('pk2', 19.4, s * 9.6, 12.6, s * 1.2); y.fit('pk2', -31.6, s * 6, 16.2, s * 1.6); cans(y, 7.2, s * 13.2, 9.5, 5); cans(y, -56, s * 8.2, 12.6, 4); whip(y, 12, s * 6.2, 20.6, 13, s * 2.5); whip(y, -29, s * 6.6, 16.2, 13, s * 3); whip(y, -34, s * 6.6, 16.2, 13, s * 3);
    patch(y, -54, -42, 4.6, 6.8, s, 1.3, shade(SIDE, 0.72), { out: 0.07 }); for (const x of [-54, -50, -46, -42]) patch(y, x - 0.12, x + 0.12, 4.5, 6.9, s, 1.3, DK, { out: 0.1 });
    house(y, s > 0 ? side(30.8, 44, 9.4, 13.2) : side(30.8, 44, -13.2, -9.4), 9.5, 11.3, { roof: ROOF, ports: false, rail: 'none' }); house(y, s > 0 ? side(-101.4, -88.6, 7.4, 11.2) : side(-101.4, -88.6, -11.2, -7.4), 7.1, 9.3, { roof: ROOF, ports: false, rail: 'none' }); });
  // Missile deck.
  house(y, sym([[90.4, 3], [88.6, 5.6], [79.6, 5.6]]), y.z(80) - 0.4, y.z(88) + 1.7, { roof: ROOF, ports: false, rail: 'none' }); two((s) => { line(g, [66, s * 9.2], [46, s * 9], 9.62, 0.24, shade(S, 0.55)); line(g, [-66, s * 11.2], [-86, s * 10.6], 9.56, 0.24, shade(S, 0.55)); }); two((s) => { g.box(84, s * 5.62, y.z(84) + 0.2, 6, 0.1, 1.3, shade(S, 0.75), S, K.GRATE); });
  // Quarterdeck: helicopter spot, lift to the hangar below, towed-sonar door in the stern.
  g.cyl(-111.5, 0, 7.1, 7.16, 6.6, 6.6, green, hex(0x5a3a33), K.DECK, 1, 8); heliDeck(y, -111.5, 7.2, 6, hex(0xd8d6cc)); circle(g, -111.5, 0, 7.2, 1.6, 0.2, hex(0xd8d6cc)); g.box(-94, 0, 7.12, 12.4, 6.2, 0.05, DK, shade(ROOF, 0.85)); g.box(-123, 0, 7, 5.4, 11.6, 1.3, S, ROOF); g.box(-125.9, 0, 3.2, 0.5, 6, 3.4, shade(S, 0.8), S); openRail(y, side(-88.2, -87.8, -12, 12), 9.5);
  hullNo(y, '181', 72, 7.4, 3.6, 1.3); strake(y, [[-118, 4.7], [-86, 4.7], [-82, 7], [62, 7]], 1.3, false, 0.12); ports(y, -110, -56, 5.8, 1.3, 3.4); ports(y, -38, 60, 5.6, 1.3, 3.4); anchor(y, 117, 12, 1.3, false, 1.3); y.anchors(106, 118, 1.7, 2.2, 0.9); y.breakwater(69.4, 8, 1.3); y.clutter(-122, 118, 90, [[39, 0, 14], [59.5, 0, 12], [78, 0, 8], [89, 0, 7], [101, 0, 4], [-20, 0, 54], [-78, 0, 9], [-111, 0, 12], [-94, 0, 9], [-122, 0, 7]]); y.flag('USSR', -49, 35.4, 2.4); return y;
}
