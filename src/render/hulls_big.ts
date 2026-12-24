import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { hullAt } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, mountsBase } from './yard.ts';
import { plane } from './planes.ts';
import { DK, GLASS, WHITE, around, house, ladder, mesh, openRail, pipe, platform, sym, trim } from './fittings.ts';
import { kirov } from './hulls_soviet.ts';
import { circle, crt, digits, dish, heliDeck, line, panel, whip, lattice } from './hulls_mod.ts';

const BOOT = hex(0x1b1d1f), RED = hex(0x6a3029), both = (f: (s: number) => void) => { f(1); f(-1); };
const box = (x0: number, x1: number, a: number, b: number, ch = 1): P2[] => sym([[x1, Math.max(0.2, b - ch)], [x1 - ch, b], [x0 + ch, a], [x0, a - ch]]);
const side = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Life-raft canisters in a row on their racks. */
const cans = (y: Yard, x: number, yy: number, z: number, n: number) => { for (let i = 0; i < n; i++) { y.g.tube([x + i * 1.75, yy, z + 0.75], [x + i * 1.75 + 1.35, yy, z + 0.75], 0.42, 0.42, WHITE, 10); y.g.box(x + i * 1.75 + 0.67, yy, z, 0.9, 0.7, 0.36, y.p.steel); } };

/** Iowa as she came back in 1984: the wartime hull and guns under a new forest of electronics. */
export function iowa84(c: ShipClass) {
  const p = { ...PAINT.usn80, roof: hex(0x50585e) }, y = new Yard(c, p, hex(0x8a7c66), K.TEAK), g = y.g, S = p.steel, lite = shade(S, 1.1);
  y.deckAt = (x) => (x > 107 ? [shade(p.roof, 1), K.DECK] : [y.deck, y.deckKind]); y.hull(hex(0x7f888d), BOOT, RED, 0.9, 6.5, 2.5, 1.8, [3.2, 2.6]); y.rails(-132, 130, 2.6); mountsBase(y, (w) => (w === 'us16_50' ? -5.7 : w === 'us5_38t' ? -2.2 : w === 'phalanx' ? -1.6 : 0));
  // 01 and 02 levels, with the 5-inch mounts stepped along the sides.
  house(y, sym([[31, 4.6], [28, 8.2], [16.5, 8.8], [15, 14.2], [-3, 14.2], [-5, 11.2], [-22.5, 11.2], [-24.5, 14.2], [-35, 14.2], [-37, 10.4], [-53, 9.4], [-56, 6]]), 6.4, 9.4, { roof: p.roof });
  house(y, sym([[28, 3.6], [25.5, 7], [6.5, 7.4], [5, 12.2], [-4, 12.2], [-6, 9.2], [-8.4, 9.2], [-9.4, 13], [-23, 13], [-24.5, 8.4], [-37.4, 8.4], [-39, 11.6], [-53.4, 9.4], [-54.4, 6]]), 9.4, 12.2, { roof: p.roof });
  both((s) => { for (let i = 0; i < 4; i++) pipe(g, [-10.5 - i * 3.8, s * 12.4, 12.1], [-10.5 - i * 3.8, s * 11.2, 9.5], 0.12, S); for (const x of [-41, -46, -51]) pipe(g, [x, s * 10.6, 12.1], [x, s * 9.4, 9.6], 0.12, S); });
  // 03 level round the stacks, and the forward block up to the bridge.
  house(y, sym([[26.4, 3], [24, 5.8], [-10, 5.4], [-11, 5.4], [-24, 5.4], [-25, 10.8], [-34.6, 10.8], [-36, 5]]), 12.2, 15, { roof: p.roof }); both((s) => { for (const x of [-26, -30, -34]) pipe(g, [x, s * 10.4, 15], [x, s * 8.2, 12.4], 0.12, S); });
  house(y, sym([[20.5, 4.6], [18, 5.6], [2, 5.4], [0.8, 4.4]]), 15, 17.6, { roof: p.roof, rail: 'none' });
  // Armoured conning tower, standing clear of the enclosed bridge that wraps round it.
  g.cyl(23, 0, 9, 21.6, 2.9, 2.75, S, p.roof, K.STEEL, 1, 24); for (let i = -3; i <= 3; i++) g.box(23 + Math.cos(i * 0.4) * 2.8, Math.sin(i * 0.4) * 2.72, 19.4, 0.2, 0.6, 0.16, DK, DK, K.DARK, i * 0.4);
  const br = sym([[27.6, 1.6], [26.6, 4], [24, 5.6], [18.6, 8.6], [16.6, 8.6], [15, 5.6], [2.4, 5.2]]); house(y, br, 17.6, 20.4, { roof: p.roof, rail: 'solid', ports: false }); around(br.filter(([x]) => x > 14), 1.15, (x, yy, a) => { if (Math.cos(a) > -0.5) g.box(x + Math.cos(a) * 0.02, yy + Math.sin(a) * 0.02, 18.9, 0.1, 0.9, 0.85, GLASS, GLASS, K.GLASS, a); });
  g.cyl(23, 0, 20.4, 22.3, 2.2, 2, S, p.roof, K.STEEL, 0.94, 20); y.director(18, 0, 20.4, 26.4, 1.9, 2.5, true);
  both((s) => { g.cyl(21, s * 6.6, 17.4, 19, 1.7, 1.7, S, p.roof); pipe(g, [21, s * 6.9, 17.6], [21, s * 5, 15], 0.2, S); ladder(y, 13, s * 6, 15, 17.6); ladder(y, 8, s * 6.6, 12.2, 15); ladder(y, 28.6, s * 6, 6.5, 9.4, -1); });
  // The tall fire-control tower: narrow, with a flared lookout deck and air-defense level.
  house(y, sym([[14.4, 2.6], [13.2, 3.8], [4, 4], [3, 3]]), 20.4, 25.4, { lean: 0.35, roof: p.roof, rail: 'none' }); house(y, sym([[15.6, 2.4], [13.4, 5.2], [4, 5.4], [2, 3.6]]), 25.4, 26, { rail: 'solid', bare: true }); around(sym([[14, 2.2], [13, 3.4], [6, 3.6]]), 1.2, (x, yy, a) => { if (x > 7) g.box(x + Math.cos(a) * 0.05, yy + Math.sin(a) * 0.05, 23.6, 0.12, 0.85, 0.75, GLASS, GLASS, K.GLASS, a); });
  both((s) => { for (const x of [5, 9, 13]) pipe(g, [x, s * 5, 25.4], [x, s * 3.8, 23.4], 0.13, S); });
  g.cyl(8.4, 0, 26, 32.4, 2.7, 2.7, S, p.roof, K.STEEL, 0.84, 22); g.ring(8.4, 0, 29.4, 30.3, 3.3, 0.1, S); g.cyl(8.4, 0, 29.3, 29.45, 3.3, 3.3, S, p.roof, K.GRATE, 1, 22); y.director(8.4, 0, 31.8, 35.8, 2.5, 4.1, true); g.box(8.9, 0, 35.8, 0.7, 3.4, 0.9, S, lite);
  // SLQ-32 jammers on the bridge wings, satellite dishes, whip aerials.
  both((s) => { g.box(8, s * 6.6, 20.6, 3.6, 2.2, 0.3, S, p.roof); g.box(8, s * 6.9, 20.9, 2.4, 1.6, 2.6, S, lite); g.box(8, s * 7.72, 21.4, 2, 0.1, 1.6, DK, DK, K.DARK); pipe(g, [8, s * 7.4, 20.6], [8, s * 5.2, 18.4], 0.16, S); dish(y, 14.2, s * 6.6, 20.4, 0.95, s * 0.7, 1.1); dish(y, 4.2, s * 5, 26, 0.7, s * 1.2, 0.7); whip(y, 26, s * 4.4, 20.4, 10, s * 1.4); whip(y, 3, s * 6.6, 17.6, 11, s * 2); crt(y, 1.4, s * 6.6, 12.2); crt(y, 1.4, s * 8.4, 12.2); y.light(16.4, s * 7.6, 20.4); });
  // Foremast: a stout pole on splayed legs, carrying the SPS-49, the surface radar and TACAN.
  g.tube([1.4, 0, 20], [1.4, 0, 46], 0.75, 0.42, S, 12); both((s) => { g.tube([4.6, s * 3, 26], [1.6, 0, 40.5], 0.42, 0.34, S, 8); g.tube([-0.4, s * 2.6, 17.6], [1.3, 0, 33], 0.42, 0.34, S, 8); }); platform(y, 3.2, 0, 39.6, 6.6, 5); platform(y, 1.4, 0, 44.4, 3.4, 3.4); platform(y, -0.4, 0, 33.6, 4, 6.6);
  for (const [z, w] of [[37, 6.4], [42.6, 4.4]]) { g.tube([1.4, -w, z], [1.4, w, z], 0.16, 0.16, S, 6); both((s) => { pipe(g, [1.4, s * w * 0.9, z], [1.4, 0, z + 1.8], 0.06, S, 4); g.cyl(1.4, s * w, z, z + 1.7, 0.16, 0.12, lite); g.cyl(1.4, s * w * 0.6, z - 1.1, z, 0.22, 0.22, lite); }); }
  mesh(y, 4.6, 0, 40, 7.3, 4.2, { cut: 0.45, bow: 1.1, tilt: 0.1 }); g.cyl(1.4, 0, 46, 47.4, 1, 1, lite, lite, K.STEEL, 0.9, 16); g.cyl(1.4, 0, 47.4, 48.1, 0.6, 0.6, S, S); g.tube([1.4, 0, 48], [1.4, 0, 52], 0.08, 0.04, p.dark, 4); panel(y, -1.6, 0, 34.6, 3.2, 0.8, 0.05);
  // Two raked stacks with their caps, uptake trunks and steam pipes.
  y.funnel(-4.2, 12, 28, 4.7, 3.3, 1.2, 1.9); y.funnel(-29.5, 12, 26.4, 4.7, 3.3, 1.2, 1.9); for (const [x, t] of [[-4.2, 28], [-29.5, 26.4]]) { g.cyl(x - 0.3, 0, 12, 18.4, 5.6, 4.1, S, p.roof, K.STEEL, 0.94, 26); both((s) => { for (const d of [-2.6, 0, 2.6]) pipe(g, [x + d - 0.4, s * 3.5, 18.4], [x + d - 1.1, s * 3.35, t - 1.6], 0.15, lite); g.box(x - 1, s * 3.6, 22.2, 3.4, 1, 0.16, S, p.roof, K.GRATE); g.cyl(x + 0.6, s * 4.9, 15, 16.6, 0.6, 0.6, S, DK, K.DARK, 1.25, 12); g.cyl(x - 2.4, s * 4.9, 15, 16.6, 0.6, 0.6, S, DK, K.DARK, 1.25, 12); }); }
  // Secondary directors abreast the fore stack, and the mast on the after stack.
  both((s) => { y.director(-9.6, s * 7.4, 12.2, 20.4, 1.9, 2.2, true); g.cyl(-9.6, s * 7.4, 12.2, 15.4, 2.1, 2.1, S, p.roof, K.STEEL, 0.75, 16); }); g.tube([-35, 0, 15], [-35, 0, 38], 0.42, 0.18, S, 9); both((s) => g.tube([-33, s * 2.6, 26], [-35, 0, 33], 0.2, 0.16, S, 6)); g.tube([-35, -4, 34], [-35, 4, 34], 0.1, 0.1, S, 5); platform(y, -35.2, 0, 29, 3, 4.6); both((s) => { dome(g, -35.4, s * 1.5, 29.2, 0.8, 1.3, WHITE); whip(y, -36, s * 3.6, 29, 7, s); });
  // After fire-control tower.
  g.cyl(-43.5, 0, 12.2, 22, 3.6, 3.6, S, p.roof, K.STEEL, 0.56, 22); platform(y, -43.5, 0, 17.4, 6.6, 6.6); y.director(-43.5, 0, 21.4, 25.4, 2.3, 4, true); g.box(-43.9, 0, 25.4, 0.7, 3.2, 0.9, S, lite); y.director(-51.6, 0, 12.2, 18.2, 1.9, 2.4, true);
  // Phalanx platforms, refuelling posts, boats and rafts.
  both((s) => { g.tube([-14.8, s * 12.2, 12.2], [-14.8, s * 12.2, 17], 0.24, 0.18, S, 7); y.boat(-7, s * 10.9, 10.2, 7.8, 2.4); y.crane(-23.6, s * 11.4, 12.2, 5.2, -16.4, s * 11.6, 18); cans(y, 17.6, s * 8, 9.4, 4); cans(y, -53, s * 8.6, 12.2, 3); cans(y, -8, s * 13.4, 9.4 - 3, 3); g.box(-37.6, s * 7, 12.2, 1.6, 1.4, 1.5, S, lite); y.light(-24.4, s * 6, 15); });
  // Quarterdeck helicopter spot, the stern crane, and the big discone aerial on the bow.
  heliDeck(y, -112, 6.5, 7.4, hex(0xd4d1c4)); circle(g, -112, 0, 6.5, 1.2, 0.22, hex(0xd4d1c4)); g.cyl(-133.3, 0, 6.3, 10.5, 0.6, 0.6, S); g.tube([-133.3, 0, 10.3], [-126.6, 0, 13.4], 0.3, 0.14, S, 6);
  const bz = y.z(118.6); g.tube([118.6, 0, bz], [118.6, 0, bz + 9.2], 0.3, 0.2, S, 8); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283, b = a + 0.5236, r = (k: number, t: number, z: number): V3 => [118.6 + Math.cos(t) * k, Math.sin(t) * k, bz + z]; pipe(g, r(2.9, a, 5.2), r(0.35, a, 9), 0.035, lite, 4); pipe(g, r(2.9, a, 5.2), r(0.5, a, 1.4), 0.035, lite, 4); pipe(g, r(2.9, a, 5.2), r(2.9, b, 5.2), 0.05, lite, 4); }
  y.iowaBow(true); digits(g, '61', 126, 0, 11.35, 3, WHITE); y.clutter(-128, 128, 110, [[59.5, 0, 22], [39, 0, 20], [-64, 0, 22], [-20, 0, 46], [15, 0, 24], [-112, 0, 14], [111, 0, 9], [118.6, 0, 3], [-128, 0, 5]]); y.flag('USA', -34.6, 35, 3.2); return y;
}

const SOVDECK = hex(0x74483c);

/** Pennant number painted on the ship's side, reading the right way round from either beam. */
function sideNo(y: Yard, text: string, x: number, z: number, h: number) {
  const seg: Record<string, string> = { D: 'abcdef', F: 'aefg', '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }, w = h * 0.6, t = h * 0.16, ink = hex(0x15171a);
  both((s) => [...text].forEach((ch, i) => { const cx = x - s * (i - (text.length - 1) / 2) * (w + h * 0.28), bar = (u: number, v: number, l: number, k: number) => { const X = cx - s * u, a = hullAt(y.c, X), b = hullAt(y.c, X, true), Z = z + v, f = Math.min(1, Z / a.z); y.g.box(X, s * (b.hb + (a.hb - b.hb) * f + 0.03), Z - k / 2, l, 0.1, k, ink, ink, K.CANVAS); };
    for (const q of seg[ch]) { if (q === 'a') bar(0, h / 2 - t / 2, w, t); else if (q === 'd') bar(0, -h / 2 + t / 2, w, t); else if (q === 'g') bar(0, 0, w, t); else bar((q === 'b' || q === 'c' ? 1 : -1) * (w / 2 - t / 2), (q === 'b' || q === 'f' ? 1 : -1) * h / 4, t, h / 2); } }));
}
/** Type 45, proportioned from the side and top elevations: a flush block out to the ship's side, and the tower that lifts Sampson. */
export function daring(c: ShipClass) {
  const p = { ...PAINT.rn80, steel: hex(0xa3aaac), roof: hex(0x474b4d) }, y = new Yard(c, p, hex(0x474b4d), K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.08), blk = hex(0x191b1d), Z = y.z(0), z1 = 10.5;
  y.hull(hex(0xa0a7a9), BOOT, hex(0x7a2f22), 0.12, 8, 0.8); y.rails(27, 73, 2.4); mountsBase(y, (w) => (w === 'phalanx' ? -0.8 : 0));
  const lean = (pts: P2[], z0: number, zt: number, top: P2[], roof = p.roof) => g.prism(pts, z0, zt, S, roof, K.DECK, top);
  // The long block is a continuation of the hull sides, leaning in; the hangar rises from its after end.
  const deck = sym([[26.2, 8.4], [25.6, 9.5], [10, 10.15], [-20, 10.15], [-23.4, 10.1]]), roof = sym([[24.4, 7.6], [23.6, 8.7], [10, 9.4], [-20, 9.4], [-23.4, 9.3]]); lean(deck, Z - 0.1, z1, roof); trim(y, deck, Z, z1, { lean: 0.6, step: 4.6, ports: false }); openRail(y, sym([[8, 9.35], [-22.6, 9.25]]), z1);
  const h0 = sym([[-23.4, 10.1], [-36, 10], [-46.4, 9.5]]), h1 = sym([[-24.6, 8.6], [-36, 8.4], [-45, 8]]); lean(h0, Z - 0.1, 13.7, h1); openRail(y, sym([[-33, 8.3], [-44.8, 7.9]]), 13.7);
  g.box(-45.3, 0, Z - 0.1, 1.9, 10.2, 5.7, S, S); g.box(-46.2, 0, Z + 0.1, 0.5, 9.4, 5.2, shade(S, 0.72), S, K.SLAT); g.box(-45.6, 5.9, Z + 0.1, 0.9, 1.1, 2.1, shade(S, 0.8)); g.box(-45.5, 0, 14.6, 1.8, 3, 1.3, S, lite); g.box(-46.1, 0, 14.9, 0.7, 2.6, 0.7, GLASS, GLASS, K.GLASS);
  // Boat bays closed by roller shutters.
  both((s) => { for (let i = 0; i < 6; i++) g.box(-38.3, s * (9.72 - i * 0.125), Z + 0.5 + i * 0.8, 9.4, 0.3, 0.7, shade(S, i % 2 ? 0.78 : 0.86), S, K.SLAT); for (const x of [-43.2, -33.4]) g.box(x, s * 9.55, Z + 0.3, 0.3, 0.5, 5, lite); g.box(2.6, s * 9.86, Z + 0.9, 9, 0.3, 1.5, shade(S, 0.78), S, K.SLAT); });
  // Long-range radar on its own tower, with the after uptakes behind it.
  lean(box(-33.2, -24.8, 6.6, 6.6, 0.6), 13.7, 16.4, box(-32.4, -26, 5.4, 5.4, 0.6)); lean(box(-38, -32.2, 3.4, 3.4, 0.4), 13.7, 18.4, box(-37.2, -32.6, 2.8, 2.8, 0.4), blk); for (const x of [-36.3, -33.7]) both((s) => g.cyl(x, s * 1.3, 18.4, 18.9, 0.95, 0.95, blk, hex(0x0a0a0b), K.DARK, 1, 14)); both((s) => g.box(-35, s * 3.2, 15, 3.6, 0.14, 2, shade(S, 0.5), S, K.SLAT));
  lean(box(-31, -25.2, 2.6, 2.6, 0.5), 16.4, 22.6, box(-29.8, -26.4, 1.7, 1.7, 0.4)); g.cyl(-28.1, 0, 22.6, 23.4, 1.3, 1.1, blk); y.fit('smartl', -28.1, 0, 23.4);
  // Communications mast: grey foot, black shaft, three sets of spreaders.
  house(y, box(-22, -13.4, 4.3, 4.3, 0.6), z1, 13.2, { lean: 0.3 }); lean(box(-21.6, -18, 3.2, 3.2, 0.4), 13.2, 15.2, box(-21, -18.4, 2.8, 2.8, 0.4)); lean(box(-17.4, -13.6, 1.9, 1.9, 0.3), 13.2, 17.8, box(-17, -14, 1.55, 1.55, 0.3)); g.prism(box(-17, -14, 1.55, 1.55, 0.3), 17.8, 24, blk, blk, K.STEEL, box(-16.2, -14.8, 0.75, 0.75, 0.2)); g.tube([-15.5, 0, 24], [-15.5, 0, 34.8], 0.34, 0.2, blk, 8); g.tube([-15.5, 0, 34.8], [-15.5, 0, 40.6], 0.14, 0.06, blk, 5);
  for (const z of [26, 28.8, 31.6]) { g.tube([-15.5, -2.4, z], [-15.5, 2.4, z], 0.09, 0.09, blk, 5); g.tube([-17.1, 0, z], [-13.9, 0, z], 0.09, 0.09, blk, 5); both((s) => { g.cyl(-15.5, s * 2.3, z - 0.5, z + 0.8, 0.13, 0.13, blk); g.cyl(-15.5 + s * 1.5, 0, z - 0.5, z + 0.8, 0.13, 0.13, blk); }); } platform(y, -15.5, 0, 23.2, 4.4, 5); y.fit('uat', -15.5, 0, 34.6);
  // Forward uptake block, set on a low house with the cooling gear round it.
  house(y, sym([[11, 4.6], [-4.8, 4.9], [-6.4, 4]]), z1, 13, { lean: 0.2 }); const fun = (x0: number, x1: number, w: number): P2[] => sym([[x1, w * 0.8], [x0, w]]); lean(fun(-6, 2.6, 3.7), 13, 19.2, fun(-5.2, 1.6, 3.1), blk); for (const x of [-3.6, -0.6]) both((s) => g.cyl(x, s * 1.3, 19.2, 19.8, 1.05, 1.05, blk, hex(0x0a0a0b), K.DARK, 1, 16)); both((s) => { g.box(-1.6, s * 3.5, 14.2, 5, 0.16, 2.2, shade(S, 0.5), S, K.SLAT); g.box(-1.7, s * 3.32, 17.2, 1, 0.12, 0.9, DK, DK, K.DARK); }); g.tube([-6.4, 0, 13], [-7, 0, 21], 0.16, 0.12, S, 6); g.cyl(-7, 0, 21, 21.8, 0.5, 0.4, lite);
  // Bridge: a wide faceted front with one band of windows right round it.
  const br = sym([[25.4, 4.2], [22.6, 8.6], [11.4, 9.2]]), bt = sym([[23.4, 3.8], [21, 7.6], [11.8, 8.2]]); lean(br, z1 - 0.1, 14.2, bt); const mid = (k: number) => br.map(([a, b], i): P2 => [a + (bt[i][0] - a) * k, b + (bt[i][1] - b) * k]); around(mid(0.62).filter(([x]) => x > 0), 1.45, (x, yy, a) => { if (Math.cos(a) > -0.4) g.box(x + Math.cos(a) * 0.04, yy + Math.sin(a) * 0.04, 12.45, 0.14, 1.25, 0.95, GLASS, GLASS, K.GLASS, a); }); openRail(y, bt, 14.2);
  // The tower: four sloping faces, black after side against the funnel smoke, and the ball on top.
  const T = (k: number, e = 0): P2[] => { const x0 = 11.2 + 2.8 * k - e, x1 = 20.2 - 2.2 * k + e, w = 4.2 - 2.1 * k + e; return box(x0, x1, w, w, 0.9 - 0.4 * k); }; lean(box(8.6, 13, 3.4, 3.4, 0.5), 13, 17.4, box(9.8, 13, 2.9, 2.9, 0.5)); g.prism(T(0), 14.1, 34, S, p.roof, K.STEEL, T(1));
  g.quad([14 - 0.06, -1.5, 33.9], [11.2 - 0.06, -3, 17], [11.2 - 0.06, 3, 17], [14 - 0.06, 1.5, 33.9], blk, K.STEEL); g.quad([14 - 0.06, 1.5, 33.9], [11.2 - 0.06, 3, 17], [11.2 - 0.06, -3, 17], [14 - 0.06, -1.5, 33.9], blk, K.STEEL);
  both((s) => { for (const [z, k] of [[18, 0.2], [25.6, 0.58], [30, 0.8]]) g.box(15.8, s * (4.2 - 2.1 * k + 0.02), z, 1.1, 0.14, 1.7, shade(S, 0.78)); g.cyl(15.6, s * 4.1, 20.2, 21.6, 0.9, 1, S, p.roof); y.fit('scot', 15.6, s * 4.1, 21.6); pipe(g, [15.6, s * 4.4, 20.2], [15.6, s * 3.6, 17.6], 0.2, S); });
  platform(y, 21.4, 0, 21.8, 5.6, 3); platform(y, 10.4, 0, 21.8, 4, 2.4); platform(y, 16, 0, 33.8, 6, 5.6); both((s) => { g.tube([15.8, s * 2.6, 28.4], [15.8, s * 7, 28.9], 0.16, 0.1, S, 5); for (const q of [4.6, 6.8]) g.cyl(15.8, s * q, 28.5, 30, 0.17, 0.14, lite); g.box(18.8, s * 1.7, 28, 1, 0.9, 1.1, S, lite); }); y.fit('t1048', 22.6, 0, 22); y.fit('t1048', 9.8, 0, 22, Math.PI);
  g.cyl(16.1, 0, 34, 34.7, 1.7, 1.4, S, p.roof, K.STEEL, 0.9, 18); y.fit('sampson', 16.1, 0, 34.6);
  // Directors, satellite domes, decoy launchers and light guns' platforms.
  both((s) => { g.cyl(20.4, s * 6, 14.2, 15.4, 0.5, 0.4, S, S, K.STEEL, 1, 16); y.fit('gsa9', 20.4, s * 6, 15.4); y.fit('seagnat', 8.6, s * 7.4, z1, s * 1.2); y.fit('seagnat', 6.2, s * 7.4, z1, s * 1.2); whip(y, -20, s * 6.6, 13.2 - 2.7, 12, s * 1.6); whip(y, -42.6, s * 6.8, 13.7, 9, s * 1.4); whip(y, 12.6, s * 7.4, 14.2, 8, s); cans(y, -21.4, s * 8.6, z1, 4); cans(y, 27.4, s * 8.4, y.z(28), 2); g.cyl(-9.3, s * 9, z1 - 1.6, z1 + 0.05, 1.3, 2.1, S, p.roof, K.STEEL, 1, 18); openRail(y, sym([[-7.6, 10.6], [-11, 10.6]]).filter((q) => q[1] * s > 0), z1); g.box(-24.4, s * 6, 13.7, 2, 1.4, 1.8, S, lite); y.boat(-11.8, s * 6.4, z1 + 0.5, 6.6, 2.1); });
  // Silo coaming, breakwater and the working gear forward.
  const vz = y.z(37); lean(sym([[42.4, 3.9], [31.8, 4.8]]), vz - 0.3, vz + 2.86, sym([[42.1, 3.7], [32.1, 4.6]])); trim(y, sym([[42.4, 3.9], [31.8, 4.8]]), vz, vz + 2.8, { step: 3, ports: false }); g.box(28.6, 0, y.z(28), 0.3, 9, 1.9, S, lite); y.breakwater(56.4, 3.4, 1.1); y.anchors(62, 70.6, 1.1, 1.3, 0.6); circle(g, 51.4, 0, y.z(51) + 0.09, 6.3, 0.12, hex(0xb59a3c));
  // Flight deck, its lines and the deck letters.
  const fz = y.z(-62) + 0.05, W = hex(0xd8dad6), L = (a: P2, b: P2, w = 0.2) => line(g, a, b, fz, w, W); L([-63.6, -9.2], [-63.6, 9.2], 0.3); L([-63.6, 0], [-47.6, 0], 0.3); circle(g, -66.8, 0, fz, 3.2, 0.26, W); g.box(-66.8, 0, fz - 0.03, 2.8, 2.8, 0.05, DK, shade(p.roof, 0.7)); circle(g, -58.2, 0, fz, 0.6, 0.6, W); both((s) => { L([-60.4, s * 2], [-55.4, s * 6]); L([-55.4, s * 2], [-50.6, s * 6]); L([-58.8, s * 6], [-58.8, s * 9]); for (let x = -74; x < -47; x += 3.6) g.box(x, s * (y.hb(x) + 0.55), fz - 0.12, 3.4, 1, 0.06, S, shade(p.roof, 0.9), K.GRATE); }); for (let k = -2; k <= 2; k++) g.box(-76.5, k * 3.5, fz - 0.12, 1, 3.3, 0.06, S, shade(p.roof, 0.9), K.GRATE); digits(g, '0', -74.2, 2.7, fz, 1.6, W);
  sideNo(y, 'D32', 23.6, 5.9, 1.7); y.clutter(27, 72, 34, [[37, 0, 8], [29.5, 0, 6], [51, 0, 7], [57, 0, 4]]); y.flag('Britain', -15.6, 38, 2.2); return y;
}

/** Pegasus, from her profile and plan: the radar egg on its trestle, exhaust trunk aft, Harpoon racks fixed at the stern pointing forward and out. */
export function pegasus(c: ShipClass) {
  const p = { ...PAINT.usn80, roof: hex(0x3f4548) }, y = new Yard(c, p, hex(0x43494c), K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.1), low = hex(0x565d61), D = 2.35; y.hullKind = K.CANVAS; y.hull(hex(0x868f94), hex(0x1d2022), hex(0x6d7478), 0.12, 2.9, 0.2); y.rails(-19.6, 18.6, 1.7);
  // Long low house, tapering aft, with the wheelhouse across its forward end.
  const h = sym([[7.6, 2.1], [6.9, 2.9], [-4.4, 2.95], [-10.2, 1.9]]); house(y, h, D, 4.65, { lean: 0.12, rail: 'none', ports: false }); openRail(y, sym([[2.6, 2.7], [-4.4, 2.75], [-10, 1.75]]), 4.65);
  const w0 = sym([[7.3, 1.8], [6.4, 2.75], [3.1, 2.75]]), w1 = sym([[6.7, 1.7], [5.9, 2.5], [3.3, 2.5]]); g.prism(w0, 4.65, 7.1, S, p.roof, K.DECK, w1); const wm = w0.map(([a, b], i): P2 => [a + (w1[i][0] - a) * 0.72, b + (w1[i][1] - b) * 0.72]); around(wm, 0.92, (x, yy, a) => { if (Math.cos(a) > -0.3) g.box(x + Math.cos(a) * 0.03, yy + Math.sin(a) * 0.03, 6.12, 0.08, 0.78, 0.62, GLASS, GLASS, K.GLASS, a); }); g.box(2.5, 0.2, 4.65, 1.2, 3.6, 2.1, S, p.roof); y.light(4.6, 1.5, 7.1);
  // Mk 92 egg on four splayed legs, the navigation radar on its arm.
  for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { g.tube([a * 1.35, b * 1.2, 4.65], [a * 0.5, b * 0.5, 7.5], 0.09, 0.07, S, 5); g.tube([a * 0.95, b * 0.87, 6], [a * 0.95, -b * 0.87, 6], 0.05, 0.05, S, 4); g.tube([a * 0.95, b * 0.87, 6], [-a * 0.95, b * 0.87, 6], 0.05, 0.05, S, 4); } g.cyl(0, 0, 7.45, 7.75, 0.8, 0.8, S, p.roof); g.cyl(0, 0, 7.7, 9.3, 0.75, 0.75, WHITE, null, K.CANVAS, 1.66, 22); dome(g, 0, 0, 9.3, 1.25, 1.65, WHITE, 22); g.cyl(0, 0, 9.24, 9.36, 1.27, 1.27, shade(WHITE, 0.6), null, K.STEEL, 1, 22);
  g.tube([0.5, 0, 7.5], [2.2, 0, 7.8], 0.08, 0.07, S, 5); y.turn('search', 2.2, 0, 7.8, 1.9, () => { y.g.cyl(2.2, 0, 7.8, 8.15, 0.2, 0.2, S); y.g.box(2.2, 0, 8.15, 0.28, 1.95, 0.22, WHITE, WHITE, K.CANVAS); });
  // Pole mast stayed by a raking pair, a tall whip abaft the wheelhouse.
  g.tube([-4.1, 0, 4.65], [-4.1, 0, 15.4], 0.15, 0.08, S, 8); both((s) => { g.tube([-6.3, s * 1.2, 4.65], [-4.15, 0, 12], 0.06, 0.05, S, 5); g.tube([-6.3, s * 1.2, 4.65], [-5.9, 0, 7.9], 0.05, 0.05, S, 4); }); g.tube([-4.1, -2, 15.4], [-4.1, 2, 15.4], 0.08, 0.08, S, 5); g.box(-4.1, 0, 15.4, 0.35, 0.5, 0.35, lite); for (const s of [-1.9, 1.9]) g.cyl(-4.1, s, 15.4, 15.75, 0.1, 0.1, lite); g.cyl(-4.1, 0, 12.4, 12.9, 0.24, 0.24, lite); whip(y, 2.9, 0.6, 6.7, 9);
  // Gas-turbine exhaust, intake house, vents and lockers on the after deck.
  g.box(-11.6, 0, D - 0.05, 3, 2.5, 0.55, S, p.roof, K.GRATE); g.cyl(-11.8, 0, D + 0.4, 5.2, 0.78, 0.78, shade(S, 0.62), null, K.STEEL, 1.12, 20); g.cyl(-11.8, 0, 5.05, 5.24, 0.89, 0.89, DK, hex(0x08080a), K.DARK, 1, 20); g.prism(box(-16.4, -13.9, 1.15, 1.15, 0.25), D - 0.05, 4.2, S, p.roof, K.STEEL, box(-16.1, -14, 1, 1, 0.25)); both((s) => { g.box(-15.1, s * 1.1, 2.9, 1.5, 0.08, 0.8, DK, DK, K.SLAT); g.cyl(-13.2, s * 0.9, D, D + 1, 0.24, 0.24, S, p.roof); g.box(-18.8, s * 3, D, 0.7, 0.6, 0.6, S, lite); }); g.box(-13, 0, D, 0.9, 0.7, 1.1, S, lite); g.box(-17.5, 0, D, 1.2, 1.7, 0.7, S, p.roof);
  // Rafts, chaff mortars and gear along the house.
  both((s) => { crt(y, -8.9, s * 1.05, 4.65); g.box(-5.4, s * 3, 2.7, 1.9, 0.28, 1.7, shade(S, 0.55), S, K.GRATE); y.g.tube([-3.2, s * 3.25, 2.95], [-1.9, s * 3.25, 2.95], 0.32, 0.32, WHITE, 10); g.box(-1.2, s * 2.98, 2.5, 0.8, 0.1, 1.6, shade(S, 0.75)); g.box(8.2, s * 1.5, y.z(8), 0.6, 1.1, 0.6, S, lite); g.box(14.2, s * 1.4, y.z(14), 0.7, 0.6, 0.35, S, lite); g.tube([-10.6, s * 4.3, 1.4], [-13.4, s * 4.3, 1.1], 0.16, 0.16, lite, 7); });
  // Foils lowered: one steerable strut forward, a broad portal aft joined by the main foil.
  g.prism([[13.2, 0], [14, 0.22], [15.4, 0.1], [15.4, -0.1], [14, -0.22]], -5.2, 2, S, p.roof, K.STEEL, [[13.8, 0], [14.6, 0.24], [15.8, 0.1], [15.8, -0.1], [14.6, -0.24]]); g.prism([[15.6, 0], [15, 4.2], [14, 4.2], [13.4, 0], [14, -4.2], [15, -4.2]], -5.45, -5.2, low, low); g.tube([11.8, 0, -5.3], [15.9, 0, -5.3], 0.34, 0.26, low, 10);
  both((s) => { const Y = s * 4.35; g.prism([[-10.7, Y], [-11.6, Y + 0.24], [-13.9, Y + 0.12], [-13.9, Y - 0.12], [-11.6, Y - 0.24]], -5.3, 0.2, S, p.roof); g.prism([[-12, Y], [-12.6, Y + 0.24], [-14.1, Y + 0.12], [-14.1, Y - 0.12], [-12.6, Y - 0.24]], 0.2, 2.2, S, p.roof); g.tube([-15, Y, -5.4], [-10.1, Y, -5.4], 0.42, 0.34, low, 10); }); g.prism([[-11.7, 7.4], [-13.9, 7.4], [-13.9, -7.4], [-11.7, -7.4]], -5.6, -5.32, low, low);
  sideNo(y, '1', 14.6, 1.7, 1.1); y.flag('USA', -4.3, 11, 1); return y;
}

/** A flat eight-sided radar face lying on the sloping wall between two bottom corners and two top corners. */
function arrayFace(g: Yard['g'], a: V3, b: V3, ta: V3, tb: V3, v: number, r: number, col: V3) {
  const at = (u: number, w: number): V3 => [0, 1, 2].map((i) => (a[i] * (1 - u) + b[i] * u) * (1 - w) + (ta[i] * (1 - u) + tb[i] * u) * w) as V3, L = Math.hypot(b[0] - a[0], b[1] - a[1]), H = ta[2] - a[2], m = at(0.5, v), nx = b[1] - a[1], ny = a[0] - b[0], k = Math.sign(nx * (m[0] - 21.7) + ny * m[1]) || 1;
  const ring = (R: number, o: number) => Array.from({ length: 8 }, (_, i): V3 => { const t = i * 0.7854 + 0.3927, q = at(0.5 + (Math.cos(t) * R) / L, v + (Math.sin(t) * R) / H); return [q[0] + (k * nx * o) / L, q[1] + (k * ny * o) / L, q[2]]; });
  for (const [R, o, c] of [[r * 1.1, 0.06, shade(col, 1.5)], [r, 0.12, col]] as const) { const q = ring(R, o); for (let i = 1; i < 7; i++) { g.tri(q[0], q[i], q[i + 1], c, K.CANVAS); g.tri(q[0], q[i + 1], q[i], c, K.CANVAS); } }
}
/** Gas-turbine uptakes: a sloped casing with louvres and a cluster of dark pipes. */
function uptake(y: Yard, x: number, yy: number, z0: number, z1: number, l: number, w: number, n: number) {
  const g = y.g, S = y.p.steel, q = (a: number, b: number): P2[] => [[x - a, yy - b], [x + a, yy - b], [x + a, yy + b], [x - a, yy + b]], blk = hex(0x1b1d1f); g.prism(q(l, w), z0, z1, S, shade(y.p.roof, 0.6), K.STEEL, q(l * 0.9, w * 0.84)); g.prism(q(l * 0.93, w * 0.87), z1 - 0.5, z1 + 0.05, blk, blk, K.DARK);
  for (let i = 0; i < n; i++) for (const s of [1, -1]) g.cyl(x + (i - (n - 1) / 2) * ((l * 1.6) / n), yy + s * w * 0.4, z1, z1 + 0.8, Math.min(0.75, w * 0.34), Math.min(0.75, w * 0.34), blk, hex(0x0a0a0b), K.DARK, 1, 14); both((s) => { for (const d of [-0.45, 0.45]) g.box(x + d * l, yy + s * w * 0.95, z0 + (z1 - z0) * 0.32, l * 0.72, w * 0.12, (z1 - z0) * 0.34, shade(S, 0.5), S, K.SLAT); });
}
/** Arleigh Burke: the wide sloped block with four fixed arrays, raked tripod mast, two uptakes and a flight deck one level down. */
export function arleighburke(c: ShipClass) {
  const p = { ...PAINT.usn80, roof: hex(0x50585c) }, y = new Yard(c, p, hex(0x4b5357), K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.1), Z = y.z(0), A = Z + 2.9, W = Z + 12, iia = c.id === 'preble', no = iia ? '88' : '51'; y.hull(hex(0x848e93), BOOT, RED, 0.3, 8, 1); y.rails(36, 74, 2.3); mountsBase(y, (w) => (w === 'phalanx' ? -0.6 : 0));
  const lean = (o: P2[], z0: number, z1: number, t: P2[], roof = p.roof) => g.prism(o, z0, z1, S, roof, K.DECK, t);
  // First level, nearly the full beam, then the bridge block with its cut corners.
  const lo = sym([[33.6, 4.4], [29.4, 8.7], [-1.5, 9]]), lt = sym([[32.8, 4.2], [28.9, 8.2], [-1.5, 8.5]]); lean(lo, Z - 0.1, A, lt); trim(y, lo, Z, A, { lean: 0.3, step: 5, ports: false }); openRail(y, sym([[11, 8.3], [-1.2, 8.3]]), A);
  const o = sym([[31, 3.7], [26.4, 8.1], [17, 8.1], [12.6, 4.2]]), t = sym([[28.8, 3.1], [24.9, 6.5], [17.6, 6.5], [14.4, 3.7]]), up = (q: P2[], z: number) => q.map(([a, d]): V3 => [a, d, z]), lo3 = up(o, A), hi3 = up(t, W); lean(o, A, W, t);
  const n = o.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n, dx = Math.abs(o[i][0] - o[j][0]), dy = Math.abs(o[i][1] - o[j][1]); if (dx > 2 && dy > 2 && o[i][1] * o[j][1] > 0) arrayFace(g, lo3[i], lo3[j], hi3[i], hi3[j], 0.42, 1.95, hex(0x5d666a)); }
  const band = (k: number) => o.map(([a, d], i): P2 => [a + (t[i][0] - a) * k, d + (t[i][1] - d) * k]); around(band(0.84), 1.25, (x, yy, a) => { if (x > 19) g.box(x + Math.cos(a) * 0.05, yy + Math.sin(a) * 0.05, A + (W - A) * 0.79, 0.14, 1.02, 0.9, GLASS, GLASS, K.GLASS, a); }); openRail(y, t, W); both((s) => { platform(y, 23, s * 7.4, A + 6.3, 3, 1.8); g.box(20, s * 7.7, A + 0.1, 1, 0.5, 2, shade(S, 0.8)); });
  // Roof gear and illuminators: one forward, two aft.
  house(y, box(16.4, 24.4, 3.2, 3.2, 0.6), W, W + 1.8, { lean: 0.2, rail: 'none', ports: false }); dish(y, 22.6, 0, W + 1.8, 1.15, 0, 1); both((s) => { dome(g, 18.2, s * 4.9, W, 1, 1.7, WHITE); g.box(26, s * 3.6, W, 1, 1, 1.3, S, lite); g.tube([25, s * 2, W], [25, s * 2, W + 1.4], 0.12, 0.1, S, 5); });
  // Raked tripod mast with three yards and its electronics.
  const m0: V3 = [19, 0, W + 1.6], m1: V3 = [10.6, 0, 43], mx = (z: number) => m0[0] + ((m1[0] - m0[0]) * (z - m0[2])) / (m1[2] - m0[2]); g.tube(m0, m1, 0.85, 0.22, S, 12); both((s) => g.tube([12.2, s * 3, W - 3], [mx(33), s * 0.35, 33], 0.42, 0.26, S, 9));
  for (const [z, w, d] of [[27, 4.6, 2.4], [31.6, 6.4, 2.2], [36, 4.4, 1.8]]) { platform(y, mx(z), 0, z, d, 2.6); both((s) => { g.tube([mx(z), 0, z], [mx(z) - 0.8, s * w, z + 0.6], 0.16, 0.09, S, 6); g.tube([mx(z - 2), 0, z - 2], [mx(z) - 0.5, s * w * 0.6, z + 0.35], 0.09, 0.07, S, 5); for (const k of [0.45, 0.72, 0.98]) g.cyl(mx(z) - 0.8 * k, s * w * k, z + 0.6 * k, z + 0.6 * k + 1.1, 0.13, 0.1, lite); }); } y.turn('search', mx(36) + 1.2, 0, 36.2, 2.4, () => { const X = mx(36) + 1.2; y.g.cyl(X, 0, 36.2, 36.8, 0.3, 0.3, S); y.g.box(X, 0, 36.8, 0.4, 2.7, 0.7, lite, lite, K.GRATE); }); y.turn('search', mx(31.6) + 1.6, 0, 31.8, 1.8, () => { const X = mx(31.6) + 1.6; y.g.cyl(X, 0, 31.8, 32.3, 0.2, 0.2, S); y.g.box(X, 0, 32.3, 0.3, 2, 0.24, WHITE, WHITE, K.CANVAS); }); g.cyl(m1[0], 0, 42.8, 44.4, 0.6, 0.6, lite, lite, K.CANVAS, 0.8, 14); both((s) => g.box(16, s * 5.9, W - 2.6, 2.2, 1.2, 1.9, S, lite));
  // Uptakes, the waist between them with boats and torpedo reload gear, and the after house.
  house(y, box(-2.2, 12, 6.4, 6.4, 0.8), A, A + 3, { lean: 0.3 }); uptake(y, 4.7, 0, A + 3, 21, 5.4, 3.8, 3); house(y, box(-27.6, -8, 6.6, 6.6, 0.8), Z, Z + 5.8, { lean: 0.35 }); uptake(y, -14.6, 0, Z + 5.8, 21, 5.6, 3.8, 3); house(y, box(-27.4, -20.6, 3.8, 3.8, 0.6), Z + 5.8, Z + 8.6, { lean: 0.2 }); dish(y, -22, 0, Z + 8.6, 1.15, Math.PI, 0.9); g.cyl(-27.6, 0, Z + 5.7, Z + 6.2, 2.1, 2.1, S, p.roof, K.STEEL, 1, 20); dish(y, -25.4, 0, Z + 8.6, 1.05, Math.PI, 0.2);
  g.tube([-8.6, 0, Z + 5.8], [-8.6, 0, 31], 0.2, 0.06, S, 6); y.crane(-5.6, 5.4, Z, 5, -7.6, 7.4, Z + 7.6); both((s) => { y.boat(-4.8, s * 7.4, Z + 0.7, 7, 2.2); cans(y, -26, s * 7.9, Z, 5); crt(y, -9.6, s * 5, Z + 5.8); crt(y, -11.4, s * 5.2, Z + 5.8); whip(y, 9.6, s * 6, A + 3, 9, s * 1.4); whip(y, -26, s * 5.8, Z + 5.8, 9, s * 1.4); g.box(-1, s * 5.4, A + 3, 1.6, 1.4, 1.6, S, lite); });
  // After magazine deck around the 61 cells; the helicopter deck a level lower. Flight IIA has twin hangars there with the cells on their roof.
  if (iia) { const h = sym([[-27.4, 8.5], [-49.8, 8.1]]), H = Z + 6, ht = sym([[-27.6, 7.7], [-49.4, 7.3]]); lean(h, Z - 0.4, H, ht); openRail(y, ht, H); trim(y, h, Z, H, { lean: 0.7, step: 4.6, ports: false }); both((s) => { const x = -49.7, z = y.z(-50) + 0.1; g.box(x, s * 4.4, z, 0.16, 5.2, 5, shade(S, 0.72), S, K.SLAT); g.box(-47.6, s * 5.4, H, 2.6, 2.2, 1.5, S, lite); g.box(-31, s * 6, H, 2.2, 1.4, 1.3, S, lite); g.box(-41, s * 7.95, Z + 1.4, 5, 0.3, 2.2, shade(S, 0.6), S, K.SLAT); }); g.box(-49.7, 0, y.z(-50) + 0.1, 0.18, 1.6, 6.4, lite, S); }
  else {
    const v = sym([[-27.6, 8.3], [-45.8, 8]]), vt = sym([[-27.8, 8], [-45.4, 7.7]]); lean(v, Z - 0.2, A + 0.05, vt); trim(y, v, Z, A, { step: 4.6, ports: false }); openRail(y, sym([[-29.6, 7.8], [-45.2, 7.5]]), A + 0.05); g.box(-46, 0, y.z(-50) + 0.1, 0.3, 5.4, 4, shade(S, 0.75), S, K.SLAT);
  }
  const f = y.z(-62) + 0.06, wl = hex(0xd8dad6); circle(g, -61, 0, f, 5.6, 0.26, wl); line(g, [-68.5, 0], [-50, 0], f, 0.26, wl); line(g, [-61, -7], [-61, 7], f, 0.26, wl); both((s) => { line(g, [-68.5, s * 6.8], [-50, s * 7.6], f, 0.2, wl); for (let x = -70; x < -48; x += 3.6) g.box(x, s * (y.hb(x) + 0.55), f - 0.12, 3.4, 1, 0.06, S, shade(p.roof, 0.9), K.GRATE); });
  g.box(39, 0, y.z(38) - 0.05, 0.3, 0.3, 0.1, S); y.breakwater(47.6, 3.4, 1); y.anchors(62, 71, 1.1, 1.3, 0.6); sideNo(y, no, 64, 7.2, 2.3); sideNo(y, no, -72, 3.4, 1.3); y.clutter(36, 73, 34, [[41.5, 0, 7], [54, 0, 7], [47.6, 0, 4]]); y.flag('USA', 12.4, 38, 2.4); return y;
}
/** Spruance: two tall slab-sided blocks, uptakes offset to port and starboard, and two heavily loaded lattice masts. */
export function spruance(c: ShipClass) {
  const p = { ...PAINT.usn80, roof: hex(0x50585c) }, y = new Yard(c, p, hex(0x4b5357), K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.1), Z = 7.4, B = Z + 5.6, C = Z + 11; y.hull(hex(0x848e93), BOOT, RED, 0.3, 7, 0.8); y.rails(-84, 84, 2.1); mountsBase(y, (w) => (w === 'us5_54' ? -2 : w === 'phalanx' ? -0.6 : w === 'ssparrow' ? -2.2 : 0));
  house(y, box(-3, 34, 7.2, 6.6, 1), Z, B, { lean: 0.1 }); house(y, box(6, 33.4, 6.6, 6, 1), B, C, { lean: 0.15 }); const br = sym([[33.8, 4.2], [32.6, 6.2], [24.6, 6.4]]); g.prism(br, C - 3, C + 0.1, S, p.roof, K.DECK); around(br, 1.15, (x, yy, a) => { if (Math.cos(a) > -0.3) g.box(x + Math.cos(a) * 0.05, yy + Math.sin(a) * 0.05, C - 1.7, 0.12, 0.95, 0.95, GLASS, GLASS, K.GLASS, a); }); openRail(y, br, C + 0.1); house(y, box(21, 30, 3.6, 3.6, 0.6), C, C + 2.4, { lean: 0.15 });
  house(y, box(-31, -7.4, 7.3, 7.3, 1), Z, B, { lean: 0.1 }); house(y, box(-30.4, -9, 6.8, 6.8, 1), B, C, { lean: 0.15 }); house(y, box(-7.4, -3, 5, 5, 0.4), Z, Z + 2.8, { lean: 0 }); g.box(-31.05, 0, 9.7, 0.14, 11, 5.6, shade(S, 0.72), S, K.SLAT); house(y, box(-51, -31, 7.5, 7.3, 0.8), Z - 0.2, 9.5, { rail: 'none', ports: false });
  uptake(y, 13.4, 2.6, C - 0.1, 22.6, 4.8, 3, 3); uptake(y, -19.4, -2.6, C - 0.1, 22.6, 4.8, 3, 3);
  // Foremast: gunnery radars in an egg and on a platform, then the yards.
  const loaded = (x: number, z0: number, z1: number, a: number, tb: number) => { lattice(y, x, 0, z0, z1, a, tb, 5); for (const k of [0.45, 0.75, 1]) { const z = z0 + (z1 - z0) * k; platform(y, x, 0, z, 3.4, 3.4); both((s) => { g.tube([x, 0, z], [x, s * (3.2 + k * 2), z + 0.3], 0.13, 0.08, S, 5); for (const q of [0.6, 1]) g.cyl(x, s * (3.2 + k * 2) * q, z + 0.2, z + 1.3, 0.14, 0.1, lite); g.box(x - 1, s * 1.5, z + 0.1, 0.8, 0.8, 1, S, lite); }); } };
  loaded(26.6, C + 2.4, 33, 2.2, 1.1); y.mast(26.2, 33, 43, [[36, 3.4], [39.4, 2]], 0); platform(y, 29.4, 0, 26.6, 4, 3); dome(g, 30, 0, 27, 1.35, 2.5, WHITE, 20); y.turn('search', 28.6, 0, 31.2, 2.2, () => { y.g.cyl(28.6, 0, 31.2, 31.8, 0.24, 0.24, S); y.g.box(28.6, 0, 31.8, 0.5, 2.8, 0.8, lite, lite, K.GRATE); }); dish(y, 23, 0, C + 2.4, 1.3, 0, 1);
  // Mainmast carries the air-search mattress.
  loaded(-5.2, Z + 2.8, 30, 2.4, 1.3); y.mast(-6.4, 30, 42, [[34.6, 4.2], [38.4, 2.4]], 0); panel(y, -4, 0, 30.8, 5.6, 3.2, 0.2, 0.3); platform(y, -2.2, 0, 24, 3, 3.4); dome(g, -2, 0, 24.2, 0.9, 1.6, WHITE);
  heliDeck(y, -42.5, 9.54, 6.2); g.box(-61, 0, 7.2, 6.4, 8, 2.1, S, p.roof); g.box(-70, 0, 4.4, 3, 7.6, 0.3, S, p.roof);
  both((s) => { y.boat(1.8, s * 8, 7.8, 7.4, 2.2); crt(y, 20, s * 5, C); crt(y, 17.8, s * 5, C); g.box(9, s * 6.9, B + 1.4, 2.8, 0.5, 2.2, S, lite); dome(g, -12, s * 5.2, C, 0.85, 1.4, WHITE); whip(y, 7.4, s * 5.6, C, 11, s * 1.4); whip(y, -29, s * 6, C, 11, s * 1.4); cans(y, -26, s * 7.75, Z + 0.1, 5); cans(y, 22, s * 7.4, Z + 0.3, 4); platform(y, 27, s * 7, C - 3, 3, 1.8); g.box(29.6, s * 6.7, B + 0.2, 2, 0.4, 1.6, S, lite); for (let i = 0; i < 3; i++) g.box(-24 + i * 5, s * 6.95, B + 1.2, 3, 0.14, 2.4, shade(S, 0.5), S, K.SLAT); for (const x of [-49, -44, -39, -34]) g.box(x, s * 7.9, 9.3, 4.6, 1.1, 0.1, S, p.roof, K.GRATE); });
  sideNo(y, '963', 68, 5.6, 2.5); y.anchors(70, 80, 0.9, 1.3, 0.7); y.breakwater(62, 2.6, 0.9); y.clutter(-83, 82, 40, [[54.5, 0, 8], [40.5, 0, 9], [-73, 0, 8], [16, 0, 20], [-20, 0, 17], [0, 0, 14], [-42, 0, 14], [-61, 0, 8], [-65, 6, 5], [-65, -6, 5], [74, 0, 6]]); y.flag('USA', -8.4, 35, 2.4); return y;
}

export const HULLS_BIG: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  arleighburke: { f: arleighburke, paint: 'usn80', funnels: [[4.7, 0, 21.8], [-14.6, 0, 21.8]] }, spruance: { f: spruance, paint: 'usn80', funnels: [[13.4, 2.6, 23.4], [-19.4, -2.6, 23.4]] }, pegasus: { f: pegasus, paint: 'usn80', funnels: [[-11.8, 0, 5.4]] }, iowa84: { f: iowa84, paint: 'usn80', funnels: [[-5.4, 0, 28.5], [-30.7, 0, 27]] }, kirov: { f: kirov, paint: 'ussr', funnels: [[-23, 0, 40]] }, daring: { f: daring, paint: 'rn80', funnels: [[-2, 0, 20], [-35, 0, 19]] },
};
