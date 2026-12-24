import { K, hex, shade } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DK, Slip, disc, oct, oval, sym, waist } from './slip.ts';
import type { Shell } from './slip.ts';
import { ARMS, HSF, RED, RNG, basis, bridge, plate, ports, swan, top, tower, two } from './refit_ww1.ts';
import type { Entry } from './refit_ww1.ts';

/* Cruisers and torpedo craft of 1906 to 1918. */
const LINO = hex(0x6d5140), BLACK = hex(0x2c3133);
const steelDeck = (c: ShipClass, paint: string, col = LINO) => new Slip(c, paint, { deck: col, kind: K.DECK });
/** Slim raked mast of a cruiser, with a lookout's nest and yards. */
function spar(y: Slip, x: number, z0: number, x1: number, z1: number, nest: number, yards: number[], r = 0.32) { const at = (z: number) => x + ((x1 - x) * (z - z0)) / (z1 - z0); y.pole(x, 0, z0, z1, r, 0.08, x1); if (nest) { const X = at(nest); y.g.cyl(X, 0, nest - 0.7, nest, 0.3, 0.85, y.p.steel, null, K.STEEL, 1, 10); y.plat(disc(X, 0, 0.9, 0.9, 12), nest, { rail: 'solid', wall: 1 }); } yards.forEach((z, i) => y.yard(at(z), z, 3 - i * 0.9, 0.08)); two((s) => { y.wire([at(z1 * 0.8), 0, z1 * 0.8], [x - 5, s * (y.hb(x - 5) - 0.3), y.z(x - 5)]); }); }
const stern = (y: Slip, x: number) => { y.pole(x, 0, y.z(x + 1), y.z(x + 1) + 4, 0.08, 0.05); y.ensign(x, y.z(x + 1) + 3, 2, 1.1); };
const ram = (T: number, k = 1): Shell['stem'] => [[-T, 3.4 * k], [-T * 0.6, 0.9 * k], [-1.6, 0], [0.4, 0.4 * k], [7, 1.6 * k]];

function southampton(c: ShipClass) {
  const y = plate(c, 'Britain'); y.shell({ side: RNG, bottom: RED, margin: 0.4, flare: 1.5, full: 4.5, belt: [-46, 50, 0.56, 2.6, 0.06], stem: ram(c.T, 0.8), stern: [[-c.T, 8], [-2, 3.4], [0, 0.9], [4.2, 0]] });
  y.rails(-69, -29, 2.3); y.rails(-27, 69, 2.3); y.scuttles(-64, 62, 2.9, 2.6); y.scuttles(-26, 64, 5.3, 2.8); const d = y.z(0);
  y.house(oct(29.6, 37, 2.6, 2.4, 0.8, 1), d, 9, { ports: 2.4 }); tower(y, 38, y.z(38), 9.2, 1.4, 1.5); bridge(y, 30, 36.6, 2.7, 5, 11.6, { house: 3.6, under: 9 }); y.house(oct(30.6, 35, 1.9, 1.9, 0.5), 9, 11.4, {}); y.seat('brrange9', 35.4, 0, 12.8, 0.35);
  y.pole(29.2, 0, d, 21, 0.4, 0.34); y.legs(29.2, 18.4, -3.4, 2, d, 0.24); top(y, 29.2, 21, 1.4, 1.6); y.lamp(30.2, 0, 21, 0.3); y.pole(28.6, 0, 21, 39, 0.17, 0.06); y.yard(28.6, 33, 3.2); y.yard(28.6, 27, 2.2);
  for (const [x, l] of [[23.4, 1.55], [13.8, 1.9], [4, 1.9], [-4.4, 1.55]] as const) { y.house(oct(x - l - 1.1, x + l + 1.1, 2.2, 2.2, 0.6), d, 7.6, { rail: 'none', plain: true }); y.stack({ x, z0: 7.6, z1: 17.4, l, w: 1.25, rake: 1.25, cap: 'dome', capH: 0.5, bands: [0.82], pipes: 1 }); }
  spar(y, -29.6, y.z(-29.6), -33, 37, 0, [30, 25]); y.aerial(28.6, 33, 3, -32.4, 30, 2.8);
  y.house(oct(-42.4, -35.6, 2.4, 2.4, 0.7), y.z(-39), 6.7, { ports: 2.3 }); y.lamp(-39.4, 0, 7.1, 0.5); basis(y, -36.8, 0, 6.7, 2.4);
  two((s) => { y.lamp(8.8, s * 2.6, 8.6, 0.5); y.davit(19.4, s * 6.2, d + 1.2, 8, s, 'whaler'); y.davit(9.8, s * 6.3, d + 1.2, 8.6, s, 'cover'); y.davit(-5.4, s * 6.4, d + 1.2, 8, s, 'cover'); y.craft(-15.4, s * 3.6, d + 0.45, 9, 'cabin'); y.craft(-22.4, s * 3, d + 0.45, 7.6, 'open'); for (const x of [18.6, 9, -0.6, -8.4]) y.cowl(x, s * 1.7, 2.2, 0.42, 0, d); }); y.g.tube([-29.4, 0, 8], [-20.6, 0, 14], 0.16, 0.1, y.p.steel, 6);
  y.arm(ARMS); y.cables(54, 67, 1.1, 0.8, 0.6); y.anchor(65.4, 5.6, true, 0.75); y.breakwater(53, 3.2, 0.8); y.dress(-64, 50, 40); stern(y, -67.6); return y;
}

function frankfurt(c: ShipClass) {
  const y = steelDeck(c, 'HSF'); y.shell({ side: HSF, bottom: RED, margin: 0.35, flare: 1.4, full: 4.5, belt: [-52, 63, 0.56, 1.9, 0.06], stem: [[-c.T, 5.4], [-2.8, 2.8], [0, 2], [7.6, 0]], stern: [[-c.T, 8], [-2, 3.2], [0, 1.4], [4, 0]] });
  y.rails(-71.6, 27, 2.3); y.rails(28, 72, 2.3); y.scuttles(-66, 64, 2.6, 2.7); y.scuttles(30, 66, 5.2, 2.8); const d = y.z(0), f = y.z(34); const { g, p } = y;
  // Long deckhouse amidships and the after house that carries the superfiring gun.
  y.house(sym(waist([[27.4, 3.4], [-11, 3.2], [-12, 2.4]], [10.6, 6.6, 0.9])), d, 6.2, { ports: 2.8 }); y.plat(oct(6.5, 10.7, 3.3, 3.3, 0.1), 6.2, { rail: 'none' }); y.house(oct(-50.6, -26.6, 2.6, 3.2, 1.2), y.z(-40), 6.55, { ports: 2.4 });
  y.house(oct(25.4, 34.4, 2.8, 2.5, 0.8, 1), f, 9.3, { ports: 2.4 }); tower(y, 37.8, f, 9.2, 1.7, 1.6); basis(y, 37.8, 0, 9.2, 3); y.house(oct(26, 33.6, 2.4, 2.2, 0.6, 0.8), 9.3, 11.8, { win: [[1.1, 125]] }); y.plat(sym([[35.6, 1.6], [34.6, 3], [33.6, 5.2], [31.6, 5.2], [31, 3], [25.6, 3]]), 11.9, { rail: 'solid', prop: [[32.6, 3.6, f], [32.6, -3.6, f]] });
  spar(y, 26.8, 11.9, 25, 40, 28.8, [33.6]); y.plat(oct(24.8, 28.4, 2, 2, 0.6), 14.6, { rail: 'solid', wall: 0.8, prop: [[25.4, 1.4, 11.9], [25.4, -1.4, 11.9], [27.8, 1.4, 11.9], [27.8, -1.4, 11.9]] }); two((s) => y.lamp(26.6, s * 1.4, 14.6, 0.35));
  for (const x of [16.4, 4.4, -7.2]) { g.prism(oct(x - 3, x + 3, 2.3, 2.3, 0.6), 6.2, 7.4, p.steel, p.roof, K.DECK, oct(x - 2.3, x + 2.3, 1.8, 1.8, 0.5)); y.mark(oct(x - 2.3, x + 2.3, 1.8, 1.8, 0.5), 7.4); y.stack({ x, z0: 7.4, z1: 17.6, l: 1.95, w: 1.45, rake: 0.9, cap: 'flat', capH: 0.4, bands: [0.25, 0.5, 0.75], pipes: 1 }); }
  y.house(oct(-31.6, -26.8, 2, 2, 0.6), 6.55, 9.4, {}); y.plat(oct(-32, -26.2, 2.7, 2.7, 0.8), 9.6, { rail: 'solid' }); y.house(oct(-31, -27.4, 1.4, 1.4, 0.4), 9.6, 11.9, { rail: 'none' }); y.plat(oct(-31.4, -27, 2.1, 2.1, 0.6), 12, { rail: 'solid', wall: 0.8 }); two((s) => y.lamp(-29.2, s * 1.4, 12, 0.35)); spar(y, -29.2, 12, -30.4, 40, 28.8, [33.6]); y.aerial(25.4, 33.6, 2.8, -30.1, 33.6, 2.8);
  two((s) => { y.davit(16, s * 6, d + 1.5, 8, s, 'whaler'); y.davit(-7, s * 5.9, d + 1.5, 8, s, 'cover'); y.craft(-16.4, s * 2.6, d + 0.5, 8.6, s > 0 ? 'cabin' : 'open'); for (const x of [22.4, 10.4, -1.2]) y.cowl(x, s * 1.9, 2, 0.45, 0, 6.2); });
  y.arm(ARMS); y.cables(57, 69.6, 1.1, 0.8, 0.6); y.anchor(67, 5.4, true, 0.75); y.breakwater(55, 3, 0.8); y.dress(-68, 52, 34); stern(y, -70.4); return y;
}

function bremse(c: ShipClass) {
  const y = steelDeck(c, 'HSF'); y.shell({ side: HSF, bottom: RED, margin: 0.35, flare: 1.4, full: 4.5, belt: [-36, 62, 0.56, 1.7, 0.06], stem: [[-c.T, 5], [-3, 3.2], [0, 2.8], [3, 2.4], [5.6, 1.2], [7.6, 0]], stern: [[-c.T, 9], [-2, 4], [0, 2.4], [3.9, 0]] });
  y.rails(-69, 24, 2.3); y.rails(25, 69.6, 2.3); y.scuttles(-64, 62, 2.5, 2.7); y.scuttles(28, 62, 5.4, 2.8); const d = y.z(0), f = y.z(30); const { g, p } = y;
  y.house(sym(waist([[24, 3], [-19, 3], [-20, 2.2]], [19.6, 15.6, 0.4])), d, 6.5, { ports: 2.6 }); y.plat(oct(15.5, 19.7, 3, 3, 0.1), 6.5, { rail: 'none' }); y.house(oct(-47.4, -21, 2.6, 3, 1.2), y.z(-35), 6.5, { ports: 2.4 });
  y.house(oct(24.8, 34.6, 2.7, 2.4, 0.8, 1), f, 9.8, { ports: 2.4 }); y.house(oct(25.4, 33.4, 2.2, 2.2, 0.6, 0.9), 9.8, 12.2, { win: [[1.1, 125]] }); y.plat(sym([[34.4, 1.6], [33.6, 3], [32.6, 5], [30.6, 5], [30, 3], [24.6, 3]]), 12.3, { rail: 'solid', prop: [[31.6, 3.6, f], [31.6, -3.6, f]] }); tower(y, 36.8, f, 9.8, 1.6, 1.5); basis(y, 36.8, 0, 9.8, 3);
  spar(y, 29.9, 12.3, 27.4, 42, 24, [33, 37]); y.plat(oct(24.4, 27, 1.7, 1.7, 0.5), 15.4, { rail: 'solid', wall: 0.8, prop: [[25, 1.2, 12.3], [25, -1.2, 12.3], [26.4, 1.2, 12.3], [26.4, -1.2, 12.3]] }); y.lamp(25.6, 0, 15.4, 0.4);
  // Three slim funnels at a marked rake, to pass for a British light cruiser.
  for (const x of [22.4, 10.6, -1.8]) { y.house(oct(x - 2.2, x + 2.2, 2, 2, 0.5), 6.5, 7.3, { rail: 'none', plain: true }); y.stack({ x, z0: 7.3, z1: 17.8, l: 1.75, w: 1.35, rake: 1.6, cap: 'flat', capH: 0.4, bands: [0.35, 0.65], pipes: 1 }); }
  g.cyl(-29, 0, 6.5, 12.2, 0.8, 0.7, p.steel, p.roof, K.STEEL, 1, 14); y.plat(oct(-31.6, -27, 2.4, 2.4, 0.7), 9, { rail: 'solid' }); y.plat(oct(-30.6, -27.4, 1.8, 1.8, 0.6), 12.2, { rail: 'solid', wall: 0.8 }); y.lamp(-29, 0, 12.2, 0.4); y.pole(-27.2, 0, 12.2, 26, 0.16, 0.06); y.yard(-27.2, 23.6, 2.2); y.aerial(28.1, 33, 2.2, -27.2, 23.6, 2);
  two((s) => { y.davit(4.4, s * 5.6, d + 1.5, 7.6, s, 'whaler'); y.craft(-7.6, s * 4.4, d + 0.5, 8, s > 0 ? 'cabin' : 'open'); y.craft(-26, s * 4.4, y.z(-26) + 0.5, 7.6, 'cover'); for (const x of [18.6, 6.4, -6]) y.cowl(x, s * 1.8, 1.9, 0.42, 0, 6.5); for (const o of [1.15, 1.95]) for (let x = -67; x < -22; x += 3) { const q = (X: number): [number, number, number] => [X, s * (o - 0.05 + (Math.min(5.6, y.hb(X)) - 3.05) * Math.min(1, Math.max(0, (X + 56) / 12))), y.z(X) + 0.06]; g.tube(q(x), q(x + 3), 0.06, 0.06, shade(p.roof, 0.7), 4); } });
  y.arm(ARMS); y.cables(52, 66.6, 1.1, 0.8, 0.6); y.anchor(63.6, 5.2, true, 0.75); y.breakwater(50, 3, 0.8); y.dress(-40, 48, 26); stern(y, -68); return y;
}

function emden(c: ShipClass) {
  const y = plate(c, 'HSF'); y.shell({ side: HSF, bottom: hex(0x5c332c), margin: 0.35, flare: 1.4, full: 4, stem: [[-c.T, 3], [-3.2, 0.6], [-1.6, 0], [0.6, 0.5], [3, 1.3], [5.9, 1.4]], stern: [[-c.T, 7], [-2, 2.8], [0, 0.8], [2.4, 0.1], [5.6, 1.2]] });
  y.rails(-57.8, -34, 2.3); y.rails(28, 57.6, 2.3); y.scuttles(-52, 54, 2.1, 2.6); y.scuttles(29, 54, 4.2, 2.8); y.scuttles(-55, -35, 4.2, 2.8, [[-47, -41]]); const d = y.z(0), f = y.z(40), a = y.z(-40), { g, p } = y;
  // Bulwark along the waist, cut away before each gun.
  const gap = [0.5, 23, -29]; for (let x = -32.6; x < 26.4; x += 1.1) { if (gap.some((q) => Math.abs(x + 0.55 - q) < 2.4)) continue; two((s) => { const A = s * y.hb(x), B = s * y.hb(x + 1.1); g.quad([x, A, d], [x + 1.1, B, d], [x + 1.1, B, d + 1.35], [x, A, d + 1.35], HSF, K.HULL); g.quad([x + 1.1, B, d], [x, A, d], [x, A, d + 1.35], [x + 1.1, B, d + 1.35], HSF, K.HULL); }); }
  y.house(sym([[21, 2.4], [-22, 2.4], [-23, 1.8]]), d, 5.4, { ports: 2.6, top: 'wood' });
  y.house(oct(27.6, 35, 2.4, 2.2, 0.7, 0.9), f, 7.9, { ports: 2.2 }); bridge(y, 28, 35.2, 2.4, 4.6, 10, { house: 3.4, under: 7.9 }); tower(y, 33.4, 7.9, 10, 1.2, 1.2); spar(y, 28.7, 7.9, 27.4, 41, 22.8, [34, 29], 0.34); y.plat(disc(29.8, 0, 1.4, 1.2, 14), 16.8, { rail: 'solid', wall: 0.8, prop: [[28.6, 0, 14.6]] }); y.lamp(29.9, 0, 16.8, 0.4);
  for (const x of [14.8, 4.7, -6]) { y.house(oct(x - 2.2, x + 2.2, 1.9, 1.9, 0.5), 5.4, 6.3, { rail: 'none', plain: true }); y.stack({ x, z0: 6.3, z1: 17.4, l: 1.7, w: 1.3, rake: 0.4, cap: 'flat', capH: 0.5, bands: [0.2, 0.4, 0.6, 0.8], pipes: 1 }); }
  y.house(oct(-31.4, -27, 1.6, 1.6, 0.5), d, 7.6, { rail: 'open' }); spar(y, -28.6, 7.6, -29.2, 41, 0, [34, 29], 0.34); g.cyl(-28.8, 0, 12.4, 13.4, 0.4, 2, p.steel, null, K.STEEL, 1, 14); y.plat(oval(-31, -26.4, 1.9, 1.9, 1.4, 1.4), 13.5, { rail: 'solid', wall: 0.8 }); two((s) => { y.lamp(-28.7 + s * 1.3, 0, 13.5, 0.4); }); y.aerial(27.6, 34, 2.7, -29.1, 34, 2.7);
  y.house(oct(-41, -35, 1.9, 1.9, 0.6), a, 7.4, { ports: 2.2 }); basis(y, -18.8, 0, 6.6, 2); g.cyl(-18.8, 0, 5.4, 6.6, 0.7, 0.6, p.steel, p.roof, K.STEEL, 1, 12);
  two((s) => { y.davit(-37.6, s * 5.4, a + 1.2, 7.6, s, 'whaler'); y.davit(-15.4, s * 5.7, d + 2.1, 8, s, 'cover'); y.davit(9, s * 5.7, d + 2.1, 8.4, s, 'cover'); y.davit(-7.2, s * 5.8, d + 2.1, 7.6, s, 'open'); for (const x of [19.4, 9.8, -0.6, -11.4]) y.cowl(x, s * 1.5, 1.9, 0.42, 0, 5.4); });
  y.arm(ARMS); y.cables(45, 56, 1, 0.7, 0.55); y.anchor(53.4, 4, true, 0.7); y.breakwater(43.4, 2.8, 0.7); y.dress(-55, 40, 22); stern(y, -56.6); return y;
}

function gneisenau14(c: ShipClass) {
  const y = plate(c, 'HSF'); y.shell({ side: HSF, bottom: hex(0x5c332c), margin: 0.5, flare: 1.35, full: 7, belt: [-46, 50, 0.56, 2.9, 0.14], stem: [[-c.T, 4.4], [-4.6, 0.4], [-2.8, 0], [0, 0.9], [4.4, 2.6], [8.6, 1.8]], stern: [[-c.T, 11], [-4, 5], [0, 1.2], [3, 0.4], [5.7, 1.5]] });
  ports(y, 'de15_45c', 3.8, 1.7); y.rails(-70.8, 22.6, 2.4); y.rails(24.4, 70.6, 2.4); y.scuttles(-66, 64, 3.9, 2.8, [[-16, 21]]); y.scuttles(26, 66, 6.8, 2.8); y.scuttles(-62, 60, 1.7, 3); const d = y.z(0), { g, p } = y;
  // Central battery with a 21 cm gun at each corner, the after house and the bridge block.
  y.house(sym([[24, 8.6], [16.6, 9.3], [-11.6, 9.3], [-16.6, 5.6]]), d, 8.35, { top: 'wood', ports: 2.8 }); for (const m of c.mounts) if (m.w === 'de21_40c') { const s = Math.sign(m.y); for (const k of [-1, 1]) y.pane(m.x + k * 2, s * 9.36, m.z + 0.4, 2, 1.7, s * Math.PI / 2, shade(HSF, 0.42), 0, K.STEEL); }
  y.house(oct(-37.4, -15.8, 4.4, 5, 1.4), d, 8.35, { ports: 2.6, top: 'wood' });
  y.house(oct(22.4, 34.8, 4.2, 3.8, 1, 1.4), 8.1, 11.2, { ports: 2.6 }); tower(y, 32.4, 11.2, 13.6, 2, 2.1); basis(y, 32.4, 0, 13.6, 2.6); y.house(oct(23, 29.4, 2.8, 2.8, 0.8), 11.2, 13.4, { win: [[1, 120]] }); y.plat(sym([[31, 2], [30, 6.4], [27.6, 6.4], [27, 3.4], [22, 3.4]]), 13.5, { rail: 'solid', prop: [[28.8, 5.6, 8.35], [28.8, -5.6, 8.35]] });
  const mast = (x: number, z0: number, plats: [number, number][]) => { y.pole(x, 0, z0, 28, 0.75, 0.42); for (const [z, r] of plats) { g.cyl(x, 0, z - 0.9, z - 0.2, 0.7, r * 0.8, p.steel, null, K.STEEL, 1, 16); y.plat(disc(x, 0, r, r, 18), z, { rail: 'solid', wall: 1 }); } top(y, x, 28.4, 1.5, 1.5); y.pole(x - 0.4, 0, 28.4, 47, 0.2, 0.07); y.yard(x - 0.4, 34, 4.2); y.yard(x - 0.4, 42.4, 2.4); two((s) => { for (const q of [-7, -4]) y.wire([x, 0, 27.4], [x + q, s * (y.hb(x + q) - 0.6), y.z(x + q)]); }); };
  mast(28, 13.5, [[17.6, 2.1], [20.6, 1.7]]); mast(-27, 8.35, [[16, 2.1], [18.6, 1.7]]); two((s) => { y.lamp(28.4, s * 1.3, 20.6, 0.35); y.lamp(-27.6, s * 1.3, 18.6, 0.35); }); y.aerial(27.6, 42.4, 2.2, -27.4, 42.4, 2.2);
  for (const x of [17.8, 8.4, -1.3, -11]) { g.cyl(x, 0, 8.35, 15.4, 2, 2, p.steel, p.roof, K.STEEL, 1, 24); g.cyl(x, 0, 15.2, 15.5, 2.1, 2.1, p.steel, p.roof, K.STEEL, 1, 24); y.mark(disc(x, 0, 2, 2, 16), 15.4); y.stack({ x, z0: 15.4, z1: 22.4, l: 1.65, w: 1.65, cap: 'flat', capH: 0.9, bands: [0.35, 0.65], pipes: 0 }); y.g.tube([x + 2.2, 0, 8.35], [x + 1.95, 0, 22.8], 0.13, 0.13, p.steel, 6); }
  swan(y, 3.6, 4.6, 8.35, 8.6, 7); y.house(oct(-34.6, -30.4, 1.9, 1.9, 0.6), 8.35, 10.4, {}); basis(y, -32.4, 0, 10.4, 2.4);
  two((s) => { y.craft(14, s * 5, 8.9, 9.6, 'cover'); y.craft(-6.4, s * 5, 8.9, 9.4, 'open'); y.craft(-20.6, s * 3.6, 8.9, 9.6, s > 0 ? 'cabin' : 'open'); y.davit(-24, s * 8.6, d + 1, 8, s, 'whaler'); for (const x of [13, 3.6, -6.2]) y.cowl(x, s * 1.4, 2.6, 0.5, 0, 8.35); y.lamp(1.8, s * 2.2, 11.6, 0.35); y.lamp(5.4, s * 2.2, 11.6, 0.35);
    // Light guns in sponsons near the bow and stern.
    for (const [x, z] of [[61, 6.1], [-57.6, 3.7], [-63, 3.7]] as const) { const q = y.skinAt(x, z), f = Math.sign(x); g.cyl(x, s * (q.y - 0.55), z - 0.2, z + 1.7, 1.15, 1.15, HSF, shade(HSF, 1.1), K.STEEL, 1, 18); y.pane(x + f * 0.62, s * (q.y + 0.46), z + 0.35, 0.8, 0.9, s * (Math.PI / 2 - f * 0.55), DK); g.tube([x + f * 0.3, s * (q.y + 0.2), z + 0.8], [x + f * 1.7, s * (q.y + 2.1), z + 0.9], 0.11, 0.07, p.steel, 7); } });
  y.arm(ARMS); y.cables(50, 67.6, 1.4, 0.9, 0.75); y.anchor(63.4, 5, true, 0.9); y.breakwater(47.6, 5, 0.9); y.dress(-68, 46, 32); stern(y, -68.6); return y;
}

function onslow(c: ShipClass) {
  const y = steelDeck(c, 'Britain', hex(0x3e4345)), { g, p } = y, side = hex(0x4d5457); y.shell({ side, bottom: RED, margin: 0.2, flare: 1.5, full: 2.6, stem: [[-c.T, 2], [-1.6, 0.4], [0, 0.4], [5.6, 0]], stern: [[-c.T, 6], [-1.4, 3], [0, 0.7], [2.4, 0]] });
  y.rails(-41, 20, 2); y.rails(21.2, 41, 2); y.scuttles(-36, -20, 1.6, 2); y.scuttles(22, 38, 3.6, 2); y.scuttles(22, 38, 1.8, 2.2); const d = y.z(0), f = y.z(22);
  y.house(oct(20.9, 25.4, 1.9, 1.5, 0.6, 0.8), f, f + 2.15, { win: [[1.05, 100]], ports: 1.8 }); const b = f + 2.2; y.plat(sym([[25.7, 1], [25, 2.6], [22.8, 2.6], [22.2, 1.9], [20, 1.9]]), b, { rail: 'solid', wall: 1.05, t: 0.12 }); y.lamp(21, 0, b + 0.8, 0.35); y.g.box(24.3, 0, b, 0.6, 1, 1.05, p.steel, p.roof); spar(y, 19.3, d, 17.2, 19.8, 0, [15.8, 13.2], 0.18);
  const F = (x: number, l: number, zt: number, rake: number) => { y.house(oct(x - l - 0.9, x + l + 0.9, 1.35, 1.35, 0.4), d, d + 0.95, { rail: 'none', plain: true }); y.stack({ x, z0: d + 0.95, z1: zt, l, w: 0.85, rake, cap: 'flat', capH: 0.8, bands: [0.55], pipes: 1 }); };
  F(16.4, 0.85, 10.8, 0.95); F(8.4, 1.4, 9.2, 0.6); F(-3.9, 1.15, 9.2, 0.6);
  // Midship gun on its bandstand, light platform between the tubes.
  g.cyl(2.2, 0, d, 4.2, 0.7, 0.7, p.steel, p.roof, K.STEEL, 1, 12); y.plat(disc(2.2, 0, 1.75, 1.75, 16), 4.3, { rail: 'open' }); g.cyl(-14.6, 0, d, 4.2, 0.45, 0.45, p.steel, p.roof, K.STEEL, 1, 10); y.plat(disc(-14.6, 0, 1, 1, 12), 4.3, { rail: 'open' }); y.lamp(-14.6, 0, 4.3, 0.3);
  y.house(oct(-28.6, -23.4, 1.3, 1.4, 0.4), y.z(-26), 4.1, { ports: 1.7 }); y.pole(-23.4, 0, 4.1, 12, 0.1, 0.05); y.aerial(17.6, 15.8, 1.9, -23.4, 11.6, 0.8); two((s) => { y.davit(12.4, s * 3.2, d + 1.1, 5.6, s, s > 0 ? 'whaler' : 'cover'); y.cowl(12.6, s * 0.9, 1.5, 0.3); y.cowl(5.2, s * 0.9, 1.5, 0.3); y.cowl(-0.8, s * 0.9, 1.4, 0.3); y.rafts([-6.8], 2.4); }); y.shroom(-36.8, 0, 0.7, 0.35);
  y.arm(ARMS); y.cables(31.6, 37.2, 0.6, 0.35, 0.22); y.anchor(38.6, 4.1, true, 0.4); y.dress(-39, 18, 14, [[-26, 0, 3]]); stern(y, -40.4); return y;
}

function v29(c: ShipClass) {
  const y = steelDeck(c, 'HSF', hex(0x3b4042)), { p } = y; y.shell({ side: BLACK, bottom: RED, margin: 0.2, flare: 1.4, full: 2.6, stem: [[-c.T, 2], [-1.6, 0.8], [0, 0.7], [4.6, 0]], stern: [[-c.T, 5], [-1.4, 2.4], [0, 0.8], [1.2, 0.4], [2.3, 0]] });
  y.rails(-38.6, 25.8, 2); y.rails(27, 38.6, 2); y.scuttles(-34, -8, 1.4, 1.8); y.scuttles(28, 35, 2.9, 2); const d = y.z(0);
  // Bridge and wheelhouse stand well abaft the short forecastle, over the well with the bow tubes.
  y.house(oct(11.6, 18, 1.8, 1.7, 0.6), d, 4.5, { win: [[1.3, 95]], ports: 1.8 }); tower(y, 16.8, 4.5, 5.6, 0.95, 1.05); y.plat(sym([[18.6, 1], [18, 2.5], [15.4, 2.5], [14.8, 1.8], [12.6, 1.8]]), 5.7, { rail: 'solid', wall: 1, t: 0.12, prop: [[17.6, 1.8, 2.4], [17.6, -1.8, 2.4]] }); y.lamp(15.6, 1, 6, 0.3); spar(y, 14.4, 5.7, 14.4, 19.4, 13.6, [16.4], 0.16);
  const F = (x: number, l: number) => { y.house(oct(x - l - 1, x + l + 1, 1.5, 1.5, 0.4), d, d + 0.95, { rail: 'none', plain: true }); y.stack({ x, z0: d + 0.95, z1: 8.7, l, w: 1, rake: 0.25, cap: 'flat', capH: 0.5, bands: [0.35, 0.7], pipes: 1 }); }; F(8.8, 1.45); F(-1.9, 1.25);
  y.house(oct(-16.6, -12.4, 1.4, 1.5, 0.4), y.z(-14), 3.8, { rail: 'open', ports: 1.8 }); y.house(oct(-26.9, -24.6, 1.2, 1.2, 0.4), y.z(-26), 4.1, { ports: 1.4 }); y.lamp(-25.4, 0, 4.4, 0.35); basis(y, -26.2, 0, 4.1, 1.4); y.pole(-24.2, 0, y.z(-24), 21, 0.15, 0.05); y.yard(-24.2, 17.6, 1.6); y.aerial(14.4, 16.4, 1.8, -24.2, 17.6, 1.5); y.g.tube([-24.2, 0, 13], [-27.4, 0, 16.4], 0.06, 0.04, p.steel, 5);
  two((s) => { y.davit(3.4, s * 3, d + 1.2, 5.4, s, s > 0 ? 'whaler' : 'cover'); y.cowl(5.4, s * 0.9, 1.7, 0.36); y.cowl(1.6, s * 0.9, 1.7, 0.36); y.cowl(-4.6, s * 1, 1.5, 0.34); y.cowl(12.3, s * 1.2, 1, 0.3, 0, 4.5); }); y.shroom(-34.4, 0, 0.7, 0.35);
  y.arm(ARMS); y.cables(31, 35, 0.6, 0.35, 0.22); y.anchor(35.4, 2.9, true, 0.4); y.dress(-37, 24, 14, [[-14, 0, 3], [-26, 0, 2.4]]); stern(y, -38); return y;
}
const e = (f: Entry['f'], paint: string, funnels: Entry['funnels']): Entry => ({ f, paint, funnels });
export const REFIT_WW1B: Record<string, Entry> = {
  southampton: e(southampton, 'Britain', [[22.2, 0, 17.4], [12.6, 0, 17.4], [2.8, 0, 17.4], [-5.6, 0, 17.4]]), frankfurt: e(frankfurt, 'HSF', [[15.5, 0, 17.6], [3.5, 0, 17.6], [-8.1, 0, 17.6]]), bremse: e(bremse, 'HSF', [[20.8, 0, 17.8], [9, 0, 17.8], [-3.4, 0, 17.8]]),
  emden: e(emden, 'HSF', [[14.4, 0, 17.4], [4.3, 0, 17.4], [-6.4, 0, 17.4]]), gneisenau14: e(gneisenau14, 'HSF', [[17.8, 0, 22.4], [8.4, 0, 22.4], [-1.3, 0, 22.4], [-11, 0, 22.4]]), onslow: e(onslow, 'Britain', [[15.4, 0, 10.8], [7.8, 0, 9.2], [-4.5, 0, 9.2]]), v29: e(v29, 'HSF', [[8.5, 0, 8.7], [-2.2, 0, 8.7]]),
};
