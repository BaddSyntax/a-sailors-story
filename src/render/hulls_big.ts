import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, mountsBase } from './yard.ts';
import { plane } from './planes.ts';
import { DK, GLASS, WHITE, around, house, ladder, mesh, openRail, pipe, platform, sym } from './fittings.ts';
import { circle, crt, digits, dish, heliDeck, line, panel, whip } from './hulls_mod.ts';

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
/** Kirov: launchers along the long forecastle, then the great pyramid with the uptakes behind it, laid out from the plan. */
export function kirov(c: ShipClass) {
  const p = { ...PAINT.ussr, roof: hex(0x5f4238) }, y = new Yard(c, p, SOVDECK, K.DECK), g = y.g, S = p.steel, lite = shade(S, 1.1), green = hex(0x4d5a50), roof2 = hex(0x6b483d);
  y.hull(hex(0x8697a0), BOOT, RED, 0.4, 15, 4); y.rails(-124, 122, 2.6); mountsBase(y, (w) => (w === 'ru100_59' ? -1.2 : w === 'ak630' ? -1.2 : w === 'san4' ? -1.4 : w === 'rbu6000' || w === 'rbu1000' ? -1.3 : 0));
  // Main deckhouse, full of boats and torpedo tubes along the sides; its after end carries the second gun.
  house(y, sym([[28, 3.4], [24.4, 7.4], [22, 7.8], [20.6, 12.6], [6.6, 13.2], [5, 9.2], [-26.4, 9.2], [-28, 9.8], [-56.6, 9], [-61, 5.4], [-73, 4.6]]), 9.5, 12.6, { lean: 0.25, roof: roof2 });
  house(y, sym([[22.6, 2.6], [19.6, 6], [9, 7.6], [-27, 7.4], [-28.6, 6.4], [-44, 6.6], [-57, 6.2], [-60.6, 2.8]]), 12.6, 15.6, { lean: 0.35 });
  house(y, sym([[18.4, 2.4], [15.6, 5.4], [8, 7.2], [-28, 6.8], [-30.4, 4.6]]), 15.6, 18.8, { lean: 0.4, roof: roof2 });
  house(y, sym([[16.4, 2], [13.8, 4.8], [7, 6.4], [-6, 6.2]]), 18.8, 21.8, { lean: 0.4 });
  // Navigating bridge with open wings out to the ship's side.
  const br = sym([[14.8, 2.2], [12.4, 5], [8.4, 6.2], [-4.6, 5.8]]); house(y, sym([[8, 5], [7.4, 9.6], [2.4, 9.6], [1, 5]]), 21.6, 21.95, { rail: 'solid', bare: true }); house(y, br, 21.8, 24.8, { lean: 0.2, roof: roof2, ports: false }); around(br.filter(([x]) => x > 0), 1.2, (x, yy, a) => { if (Math.cos(a) > -0.3) g.box(x - Math.cos(a) * 0.05, yy - Math.sin(a) * 0.05, 23.1, 0.1, 0.95, 0.95, GLASS, GLASS, K.GLASS, a); });
  both((s) => { pipe(g, [4.6, s * 9, 21.6], [4.6, s * 6.8, 18.9], 0.18, S); ladder(y, -2, s * 7.4, 12.6, 15.6); ladder(y, 0, s * 7.2, 15.6, 18.8); ladder(y, 24, s * 8.4, 9.6, 12.6, -1); y.light(6, s * 8.8, 21.95); });
  // Fort director, trained with its big radome; one forward on the bridge, one aft.
  const topDome = (x: number, z: number, rot: number) => { g.cyl(x, 0, z, z + 2.6, 2.5, 2.5, S, p.roof, K.STEEL, 0.9, 20); platform(y, x, 0, z + 2.5, 6.4, 6.4); y.turn('track', x, 0, z + 2.7, 3, () => { const q = y.g, d = Math.cos(rot); q.box(x - d * 0.6, 0, z + 2.7, 3, 4.6, 3.6, S, lite); q.box(x - d * 2.3, 0, z + 3.2, 1, 3, 2.2, S, lite); dome(q, x + d * 0.7, 0, z + 5, 2.35, 2.9, shade(WHITE, 1.04), 22); q.cyl(x + d * 0.7, 0, z + 3.6, z + 5, 2.1, 2.35, WHITE, null, K.CANVAS, 1.05, 22); for (const v of [-1.5, 0, 1.5]) q.tube([x + d * 0.9, v, z + 3.1], [x + d * 2.4, v, z + 3.1], 0.55, 0.42, WHITE, 12); }, rot); };
  topDome(1.6, 24.8, 0); g.cyl(-49.5, 0, 15.6, 18.4, 3.6, 3.4, S, p.roof, K.STEEL, 0.96, 20); topDome(-49.5, 18.4, Math.PI);
  // Two Eye Bowls for the Metel, two Pop Groups for the Osa, four Bass Tilts, one Kite Screech aft.
  both((s) => { dish(y, 9.6, s * 3.4, 24.8, 0.95, s * 0.2, 1.2); g.cyl(11.6, s * 6.4, 15.6, 17, 1.5, 1.4, S, p.roof); y.turn('track', 11.6, s * 6.4, 17, 1.5, () => { const q = y.g; q.box(11.4, s * 6.4, 17, 1.8, 2.2, 1.6, S, lite); q.tube([12.2, s * 6.4, 18], [13.2, s * 6.4, 18.2], 0.5, 1.05, WHITE, 16); q.box(11.4, s * 6.4, 18.8, 0.3, 2.6, 0.9, shade(S, 0.6), S, K.GRATE); }); for (const x of [18, -55]) { g.cyl(x, s * (x > 0 ? 4 : 5), 15.6, 16.6, 0.7, 0.6, S, p.roof); y.turn('track', x, s * (x > 0 ? 4 : 5), 16.6, 1, () => { const q = y.g, d = x > 0 ? 1 : -1; q.box(x, s * (x > 0 ? 4 : 5), 16.6, 1.1, 1.4, 1.1, S, lite); q.tube([x + d * 0.5, s * (x > 0 ? 4 : 5), 17.2], [x + d * 0.8, s * (x > 0 ? 4 : 5), 17.2], 0.62, 0.62, WHITE, 14); }, x > 0 ? 0 : Math.PI); } });
  dish(y, -57, 0, 15.6, 1.35, Math.PI, 1.6);
  // The pyramid: sloped tower in three stages, electronic-warfare domes on its shoulders, funnel uptakes built into the back.
  const stage = (x0: number, x1: number, w: number, X0: number, X1: number, W: number, z0: number, z1: number) => { g.prism([[x0, -w], [x1, -w], [x1, w], [x0, w]], z0, z1, S, p.roof, K.STEEL, [[X0, -W], [X1, -W], [X1, W], [X0, W]]); const n = Math.floor((z1 - z0) / 3.2); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, z = z0 + (z1 - z0) * t, h = w + (W - w) * t, f = x1 + (X1 - x1) * t; both((s) => { g.box((x0 + x1) / 2 + 1.4, s * (h + 0.02), z, 0.9, 0.14, 1.5, shade(S, 0.75)); g.box((x0 + x1) / 2 - 1.6, s * (h + 0.02), z + 0.5, 1.4, 0.12, 0.7, shade(S, 0.5), S, K.SLAT); }); g.box(f + 0.02, 0, z, 0.14, 1.6, 0.8, shade(S, 0.5), S, K.SLAT); } };
  stage(-20.5, -6, 5.8, -18, -8.4, 4.1, 18.8, 30); stage(-17.6, -8.8, 3.8, -16, -10.6, 2.5, 30, 39.6); stage(-15.4, -11, 2.1, -14.4, -11.8, 1.4, 39.6, 46.4);
  platform(y, -13, 0, 30, 12.6, 10.4); platform(y, -13.2, 0, 35, 10.4, 11.6); platform(y, -13.2, 0, 39.6, 8.4, 7.2); platform(y, -13.1, 0, 44, 5.4, 5.4);
  both((s) => { g.cyl(-13.2, s * 4.7, 35.2, 37.9, 1.5, 1.5, lite, null, K.STEEL, 1, 18); dome(g, -13.2, s * 4.7, 37.9, 1.5, 1.3, WHITE); for (const [x, z] of [[-9, 30.2], [-17, 30.2]]) { g.cyl(x, s * 4.4, z, z + 0.7, 0.8, 0.9, S); dome(g, x, s * 4.4, z + 0.7, 1.05, 1.5, WHITE); } for (const x of [-10.4, -13, -15.6]) { g.cyl(x, s * (5.9 - (x + 13) * 0.02), 23.4, 25.6, 0.85, 0.85, WHITE, WHITE, K.CANVAS, 0.9, 14); g.box(x, s * 5.4, 23.1, 2, 1.8, 0.25, S, p.roof); } g.tube([-13.1, s * 1.2, 43], [-13.1, s * 7.4, 43.6], 0.14, 0.1, S, 5); g.cyl(-13.1, s * 7.2, 43.4, 45.2, 0.2, 0.16, lite); g.cyl(-13.1, s * 4.6, 43.3, 44.6, 0.3, 0.3, lite); dome(g, -11.6, s * 3, 39.8, 0.7, 1, WHITE); });
  // Top Pair: the big Voskhod reflector back to back with the long-wave array.
  g.cyl(-13.1, 0, 46.4, 47.6, 1.3, 1.1, S, p.roof, K.STEEL, 0.9, 16); mesh(y, -13.1, 0, 47.4, 9, 7, { bow: 1.5, tilt: 0.22, cut: 0.2, back: -0.8, col: shade(S, 0.55) }); mesh(y, -13.1, 0, 47.4, 9.6, 4.6, { rot: Math.PI, bow: 0.9, tilt: 0.1, back: -0.9, horn: false, col: shade(S, 0.7) }); g.tube([-14.4, 0, 46], [-14.4, 1.9, 46.4], 0.1, 0.1, S, 4);
  // Uptakes.
  g.prism(side(-29, -20, -4.6, 4.6), 18.8, 28.4, S, p.roof, K.STEEL, side(-28, -20, -3.8, 3.8)); g.prism(side(-28.1, -20.4, -3.95, 3.95), 28.4, 30.2, DK, DK, K.DARK, side(-27.8, -20.6, -3.7, 3.7)); for (const x of [-26.2, -22.6]) both((s) => { g.cyl(x, s * 1.8, 30.2, 30.9, 1.35, 1.35, DK, hex(0x08080a), K.DARK, 1, 18); }); for (let i = 0; i < 4; i++) both((s) => g.box(-27 + i * 2, s * 4.5, 21, 1.4, 0.3, 2.6, shade(S, 0.5), S, K.SLAT));
  // After mast with its three-dimensional radar, yards and dishes.
  stage(-42.4, -33.8, 3.6, -40.2, -35.8, 2, 15.6, 27); stage(-39.6, -36.4, 1.6, -38.8, -37, 1, 27, 33.4); platform(y, -38, 0, 27, 7, 6.6); platform(y, -38, 0, 22, 8.4, 8); both((s) => { dome(g, -38, s * 3, 22.2, 0.9, 1.3, WHITE); g.cyl(-36, s * 2.4, 27.2, 28.6, 0.7, 0.7, lite); dome(g, -36, s * 2.4, 28.6, 0.7, 0.6, WHITE); g.tube([-38, 0, 31.4], [-38, s * 5.6, 32], 0.11, 0.08, S, 5); g.cyl(-38, s * 5.4, 31.8, 33.2, 0.18, 0.14, lite); }); g.cyl(-38, 0, 33.4, 34.2, 0.9, 0.8, S); mesh(y, -38, 0, 34, 6.4, 4.4, { bow: 0.25, tilt: 0.3, back: 0.6, horn: false }); mesh(y, -38, 0, 34, 7.2, 2.2, { rot: Math.PI, bow: 0.7, tilt: 0.1, back: 0.3 }); g.tube([-39.4, 0, 33], [-39.4, 0, 43], 0.13, 0.05, S, 5);
  // Satellite domes abreast the bridge, boats in their bays, cranes, decoy launchers, rafts.
  both((s) => { g.cyl(8.6, s * 9.8, 12.6, 14, 1.4, 1.2, S, p.roof); dome(g, 8.6, s * 9.8, 14.6, 1.95, 2.2, WHITE, 22); g.cyl(8.6, s * 9.8, 13.9, 14.6, 1.5, 1.95, WHITE, null, K.CANVAS, 1.3, 22); dome(g, 6.8, s * 12.4, 12.6, 0.75, 1.2, WHITE); g.cyl(-10.6, s * 11.6, 9.5, 12.8, 1.1, 1, S, p.roof); dome(g, -10.6, s * 11.6, 12.8, 1.35, 1.7, WHITE); g.box(-10.6, s * 10.4, 9.5, 5.4, 2.6, 3, S, p.roof);
    y.boat(-1, s * 11.9, 10.4, 9.6, 2.9, true); y.boat(-20, s * 11.9, 10.4, 10.6, 3, true); for (const [a, b] of [[-1, 9.6], [-20, 10.6]]) for (const d of [-0.34, 0.34]) { pipe(g, [a + b * d, s * 9.4, 9.6], [a + b * d, s * 9.8, 13.6], 0.16, S); pipe(g, [a + b * d, s * 9.8, 13.6], [a + b * d, s * 12, 13.9], 0.13, S); }
    y.crane(-30, s * 8.2, 12.6, 4.4, -41, s * 8.6, 16.4); crt(y, 16.4, s * 9.4, 12.6); crt(y, 20, s * 5.6, 12.6); for (const x of [-31, -34]) crt(y, x, s * 7.8, 12.6); cans(y, 7.2, s * 13.2, 9.5, 5); cans(y, -56, s * 8.2, 12.6, 4); whip(y, 12, s * 6, 18.8, 13, s * 2.5); whip(y, -29, s * 6, 18.8, 11, s * 3); whip(y, -56, s * 4.6, 15.6, 10, s * 3);
    // Doors over the torpedo tubes in the ship's side.
    g.box(-40, s * 13.62, 5.2, 12, 1.5, 3, DK, DK, K.DARK); for (const x of [-46.4, -33.6]) g.box(x, s * 14, 4.9, 0.4, 0.5, 3.5, lite);
    // Gun houses: sponsons for the Gatlings by the missile deck and on the quarterdeck.
    house(y, s > 0 ? side(30.6, 44, 9.4, 13.2) : side(30.6, 44, -13.2, -9.4), 9.5, 11.3, { roof: roof2, ports: false, rail: 'none' }); house(y, s > 0 ? side(-101.4, -88.6, 7.4, 11.2) : side(-101.4, -88.6, -11.2, -7.4), 7.1, 9.3, { roof: roof2, ports: false, rail: 'none' }); });
  // Missile deck: raised coamings, the Metel reload house, rails for the reload trolleys.
  house(y, sym([[94, 2.4], [92, 4.4], [85, 4.4]]), y.z(90), y.z(90) + 2, { roof: roof2, ports: false, rail: 'none' }); both((s) => { line(g, [72, s * 9.4], [30, s * 8.6], 9.62, 0.24, shade(S, 0.55)); line(g, [-60, s * 11.2], [-86, s * 10.6], 9.56, 0.24, shade(S, 0.55)); }); g.box(72.6, 0, 9.4, 1.2, 9, 0.7, S, lite);
  // Quarterdeck: helicopter spot, lift to the hangar below, and the towed-sonar door in the stern.
  g.cyl(-111.5, 0, 7.1, 7.16, 6.6, 6.6, green, hex(0x5a3a33), K.DECK, 1, 8); heliDeck(y, -111.5, 7.2, 6, hex(0xd8d6cc)); circle(g, -111.5, 0, 7.2, 1.6, 0.2, hex(0xd8d6cc)); g.box(-94, 0, 7.12, 12.4, 6.2, 0.05, DK, shade(roof2, 0.85)); g.add(plane('ka27', 'folded'), -94, 0, 9.35, 0); g.box(-123, 0, 7, 5.4, 11.6, 1.3, S, roof2); g.box(-125.9, 0, 3.2, 0.5, 6, 3.4, shade(S, 0.8), S); openRail(y, side(-88.2, -87.8, -12, 12), 9.5);
  y.anchors(106, 118, 1.7, 2.2, 0.9); y.breakwater(84, 10, 1.4); y.clutter(-122, 118, 90, [[39, 0, 14], [59.5, 0, 12], [78, 0, 8], [89, 0, 7], [101, 0, 4], [-20, 0, 54], [-78, 0, 9], [-111, 0, 12], [-94, 0, 9], [-122, 0, 7]]); y.flag('USSR', -39.4, 40, 3); return y;
}

export const HULLS_BIG: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  iowa84: { f: iowa84, paint: 'usn80', funnels: [[-5.4, 0, 28.5], [-30.7, 0, 27]] }, kirov: { f: kirov, paint: 'ussr', funnels: [[-24.4, 0, 31]] },
};
