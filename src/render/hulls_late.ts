/** Warships of the present day, proportioned from side and top elevations: flush sides, closed masts, fixed arrays. */
import { gearRow, spot } from './hulls_rus.ts';
import { PIT, ROOF, anchor, hullNo, louvre, patch, plan, shelf } from './soviet_kit.ts';
import { neustrashimy } from './hulls_rus3.ts';
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { dome } from './mounts_mod.ts';
import { crt, dish, heliDeck, lattice, panel, whip } from './hulls_mod.ts';
import { DK, WHITE, finish, lay, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { GLASS, around, house, ladder, openRail, platform, sym } from './fittings.ts';
import { ball, canisters, net } from './hulls_cw.ts';
import { doorsAft, glaze, sideNo, slab } from './hulls_escort.ts';
import { arleighburke } from './hulls_big.ts';
import type { Yard } from './yard.ts';

const PALE = hex(0xd6d9d6), BLK = hex(0x1b1e20), ARR = hex(0x596267), BLUE = hex(0x3b4a52);

/** Flat radar face, `rot` from the bow. */
export function face(y: Yard, x: number, yy: number, z: number, rot: number, r: number, n = 8, col = hex(0x6e777b), lean = 0) { const q: V3[] = Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832 + Math.PI / n, o = 0.12 - Math.sin(a) * r * lean; return [x - Math.sin(rot) * Math.cos(a) * r + Math.cos(rot) * o, yy + Math.cos(rot) * Math.cos(a) * r + Math.sin(rot) * o, z + Math.sin(a) * r]; }); for (let i = 1; i < n - 1; i++) y.g.tri(q[0], q[i], q[i + 1], col, K.CANVAS); }

interface Flush { /** inset from the ship's side at the foot and the top */ k?: number; t?: number; /** slope of the front and back walls */ f?: number; a?: number; /** cut corners at the front */ cut?: number; rail?: boolean; roof?: V3 }
/** Block that carries the ship's side straight up, leaning in, following the plan of the hull. Returns the roof outline. */
export function flush(y: Yard, x0: number, x1: number, z0: number, z1: number, o: Flush = {}): P2[] {
  const g = y.g, k = o.k ?? 0.06, t = o.t ?? 0.7, f = o.f ?? 0.5, a = o.a ?? 0.3, cut = o.cut ?? 0, n = Math.max(3, Math.ceil((x1 - x0) / 5)), lo: P2[] = [], hi: P2[] = [];
  const put = (x: number, w: number) => { const u = (x - x0) / (x1 - x0); lo.push([x, w]); hi.push([x0 + a + (x1 - f - x0 - a) * u, Math.max(0.4, w - t)]); }, b = x1 - cut;
  if (cut) put(x1, Math.max(1.2, y.hb(x1) - k - cut)); for (let i = 0; i <= n; i++) { const x = b - ((b - x0) * i) / n; put(x, y.hb(x) - k); }
  const L = sym(lo), H = sym(hi); g.prism(L, z0, z1, y.p.steel, o.roof ?? y.p.roof, K.DECK, H); H.forEach((p, i) => { const q = H[(i + 1) % H.length]; g.tube([p[0], p[1], z1 - 0.05], [q[0], q[1], z1 - 0.05], 0.08, 0.08, shade(y.p.steel, 1.12), 4, K.STEEL, false); }); if (o.rail) openRail(y, H, z1); return H;
}
/** Octagon about a centre line point. */
const oct = (x: number, a: number, b = a): P2[] => Array.from({ length: 8 }, (_, i) => { const q = ((i + 0.5) / 8) * 6.28319; return [x + Math.cos(q) * a * 1.08, Math.sin(q) * b * 1.08]; });
const four = (f: (rot: number, c: number, s: number) => void) => { for (let i = 0; i < 4; i++) { const r = (i * Math.PI) / 2; f(r, Math.round(Math.cos(r)), Math.round(Math.sin(r))); } };
/** Band of bridge windows round the front and sides of an outline. */
const glass = (y: Yard, pts: P2[], z: number, from: number, h = 0.95) => around(pts, 1.3, (x, yy, a) => { if (x > from && Math.cos(a) > -0.5) y.g.box(x + Math.cos(a) * 0.04, yy + Math.sin(a) * 0.04, z, 0.12, 1.08, h, GLASS, GLASS, K.GLASS, a); });
/** Door, louvre or shutter let into a flush side. */
const inset = (y: Yard, x: number, z: number, l: number, h: number, w: number, col: V3 = DK, k = K.CANVAS) => two((s) => y.g.box(x, s * w, z, l, 0.12, h, col, col, k));
const door = (y: Yard, x: number, yy: number, z: number, w: number, h: number) => { const g = y.g; g.box(x - 0.05, yy, z, 0.12, w, h, shade(y.p.steel, 0.74), y.p.steel); for (let i = 1; i < 7; i++) g.box(x - 0.12, yy, z + (i * h) / 7, 0.06, w, 0.07, DK, DK); };
/** Uptake casing: sloped box, black lip, round pipes. */
function uptake(y: Yard, x: number, z0: number, z1: number, l: number, w: number, n = 2, rake = 0) { const g = y.g, S = y.p.steel, m = z1 - 0.9; g.prism(quad(x, 0, l, w), z0, m, S, BLK, K.STEEL, quad(x + rake, 0, l * 0.86, w * 0.8)); g.prism(quad(x + rake, 0, l * 0.86, w * 0.8), m, z1, BLK, BLK, K.DARK, quad(x + rake, 0, l * 0.84, w * 0.76)); for (let i = 0; i < n; i++) two((s) => g.cyl(x + rake + (i - (n - 1) / 2) * ((l * 1.5) / n), s * w * 0.36, z1 - 0.1, z1 + 0.55, Math.min(0.8, w * 0.28), Math.min(0.8, w * 0.28), BLK, hex(0x08090a), K.DARK, 1, 14)); inset(y, x, z0 + (m - z0) * 0.35, l * 1.3, (m - z0) * 0.34, w * 0.93, shade(S, 0.5), K.SLAT); }
/** SMART-L and its relations: a long black slab on a turning post. */
function slabRadar(y: Yard, x: number, z: number, w: number, h: number) { y.turn('search', x, 0, z, w * 0.6, () => { const g = y.g; g.cyl(x, 0, z, z + 0.7, 1.1, 0.9, y.p.steel, y.p.roof, K.STEEL, 1, 18); g.prism([[x - 1, -w / 2], [x + 0.6, -w / 2], [x + 0.6, w / 2], [x - 1, w / 2]], z + 0.6, z + 0.6 + h, hex(0x2b3134), hex(0x3a4246), K.GRATE, [[x - 1.5, -w / 2 + 0.3], [x - 0.5, -w / 2 + 0.3], [x - 0.5, w / 2 - 0.3], [x - 1.5, w / 2 - 0.3]]); g.box(x - 0.5, 0, z + 0.5, 1.8, w * 0.34, 1, y.p.steel, y.p.roof); }); }
/** Small navigation radar bar. */
const bar = (y: Yard, x: number, yy: number, z: number, w = 1.5) => y.turn('search', x, yy, z, w, () => { y.g.cyl(x, yy, z, z + 0.45, 0.2, 0.2, y.p.steel, y.p.steel); y.g.box(x, yy, z + 0.45, 0.3, w * 2, 0.26, WHITE, WHITE, K.CANVAS); });
/** Pole with yards. */
const pole = (y: Yard, x: number, z0: number, z1: number, yards: [number, number][]) => { const g = y.g; g.tube([x, 0, z0], [x, 0, z1], 0.26, 0.1, y.p.steel, 8); for (const [z, w] of yards) { g.tube([x, -w, z], [x, w, z], 0.1, 0.1, y.p.steel, 5); two((s) => { for (const k of [0.5, 0.95]) g.cyl(x, s * w * k, z, z + 0.9, 0.12, 0.09, WHITE); }); } };
/** Boat on its cradle in an opening of the side, with a davit. */
const launch = (y: Yard, x: number, yy: number, z: number, l = 7) => two((s) => { y.boat(x, s * yy, z + 0.3, l, 2.3, true); y.g.tube([x - l * 0.4, s * (yy - 1.7), z], [x - l * 0.4, s * (yy - 1.2), z + 3.2], 0.16, 0.13, y.p.steel, 6); y.g.tube([x - l * 0.4, s * (yy - 1.2), z + 3.2], [x + l * 0.2, s * yy, z + 3.4], 0.13, 0.1, y.p.steel, 6); });
const aft = (y: Yard, x: number, r: number, x1: number) => { const z = y.z(x); heliDeck(y, x, z + 0.05, r); net(y, x - r * 1.5, x1 - 1, z); };

/** The four-sided APAR head: a tower that widens, then a tapering drum with a round face on each side. */
function apar(y: Yard, x: number, z0: number, z1: number, z2: number, foot: [number, number], neck: number, head: number, r: number) {
  const g = y.g, S = y.p.steel; g.prism(oct(x, foot[0], foot[1]), z0, z1, S, y.p.roof, K.STEEL, oct(x, neck)); g.prism(oct(x, neck), z1, z1 + 0.8, shade(S, 0.8), S, K.STEEL, oct(x, head)); g.prism(oct(x, head), z1 + 0.8, z2, S, y.p.roof, K.STEEL, oct(x, head * 0.66)); const m = (z1 + 0.8) * 0.42 + z2 * 0.58, slope = (head * 0.34) / (z2 - z1 - 0.8), w = head - slope * (m - z1 - 0.8);
  four((rot, c, s) => { face(y, x + c * w, s * w, m, rot, r * 1.18, 24, shade(S, 0.72), slope); face(y, x + c * (w + 0.05), s * (w + 0.05), m, rot, r, 24, ARR, slope); }); platform(y, x, 0, z1 - 0.1, neck * 2 + 2, neck * 2 + 2.4); two((s) => { g.tube([x, s * neck, z1 - 1.4], [x, s * (neck + 3), z1 - 0.8], 0.13, 0.1, S, 5); for (const k of [1.4, 2.8]) g.cyl(x, s * (neck + k), z1 - 0.9, z1 + 0.4, 0.14, 0.1, WHITE); });
  g.cyl(x, 0, z2, z2 + 0.5, head * 0.4, head * 0.4, S, y.p.roof, K.STEEL, 1, 16); pole(y, x, z2, z2 + 6.4, [[z2 + 1.8, 1.7], [z2 + 3.4, 1]]); g.cyl(x, 0, z2 + 4.4, z2 + 6, 0.42, 0.42, WHITE, WHITE, K.CANVAS, 0.9, 12);
}

/** F124: flush block amidships, APAR tower forward, SMART-L on its own pedestal over the hangar. */
export function sachsen(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'bund', side: hex(0x868f91), deck: hex(0x4b5457), rake: [8, 1.4] }), S = y.p.steel, R = 10.9;
  const roof = flush(y, -43, 25, 5.6, R, { t: 0.75, f: 0.2, a: 0.9 }); openRail(y, roof, R); flush(y, 25, 38, 7, 11.6, { k: 0.5, t: 0.8, f: 1.3, cut: 2.4, rail: true }); flush(y, 37.4, 45.4, 7.4, 9.3, { k: 1.8, t: 0.3, f: 0.5, cut: 1 });
  // Bridge above the forward block, its windows wrapping round.
  const br = sym([[29, 3.2], [27.4, 6], [20, 6.6]]); house(y, br, 11.5, 14.6, { lean: 0.3 }); glass(y, br, 13, 21); dome(g, 26, 0, 14.6, 0.8, 1.4, WHITE); two((s) => { dome(g, 23.6, s * 3.6, 14.6, 1, 1.9, WHITE); platform(y, 23.4, s * 7, 13.2, 3.4, 1.6); }); bar(y, 27, 2.4, 14.8, 1.2);
  // Tower and head.
  g.prism(quad(15.4, 0, 6.2, 5.4), R, 17, S, y.p.roof, K.STEEL, quad(14.6, 0, 4.9, 4)); openRail(y, quad(14.6, 0, 4.7, 3.9), 17); apar(y, 13.8, 17, 21.6, 28.2, [3.4, 3], 2.2, 3, 1.35); two((s) => { dome(g, 11.4, s * 4.7, R, 1.1, 2.2, WHITE); dome(g, 18.6, s * 2.9, 17, 0.7, 1.2, WHITE); }); dish(y, 19.6, 0, 17, 0.9, 0, 0.8);
  // Funnel, pole mast, waist and the search radar.
  uptake(y, -8.8, R, 17.4, 4, 3.6, 2, 0.4); pole(y, -3, R, 22, [[18.6, 2.6], [20.6, 1.6]]); house(y, quad(-26, 0, 5.4, 5), R, 13.6, { lean: 0.3 }); g.prism(oct(-25.4, 2.6), 13.6, 19, S, y.p.roof, K.STEEL, oct(-25.4, 1.6)); slabRadar(y, -25.4, 19, 8.4, 3.6);
  for (const [x, l, h] of [[-16, 8, 2.2], [0, 13, 1.8]]) inset(y, x, 8.1, l, h, y.hb(x) - 0.38, x < -10 ? DK : shade(S, 0.62), K.CANVAS); two((s) => { y.boat(0, s * (y.hb(0) - 0.7), 8, 6.6, 1.9, true); crt(y, 8, s * 5.6, R); crt(y, 20.8, s * 5.6, 11); whip(y, -31, s * 6.4, R, 9, s); whip(y, 30, s * 4.4, 11.6, 12, s); g.box(-34, s * 6, R, 3, 1.4, 1.3, S, y.p.roof); g.box(-2.6, s * 6.4, R, 2, 1.2, 1.2, S, y.p.roof); });
  canisters(y, [9, 7.4, -28, -29.6], 7.2, R); for (const s of [1, -1]) door(y, -42.8, s * 3.7, d(-43) + 0.1, 5.4, 4.8); aft(y, -57, 5.8, -43.6); sideNo(y, 'F219', 32, 4.6, 2.3, PALE); return finish(y, [-41, 15.4, 2.2], { water: 58, keep: [[-57, 0, 10]] });
}
/** LCF: high slab sides broken by the boat bay amidships. */
export function dezeven(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'bund', side: hex(0x8f9895), deck: hex(0x48534f), rake: [9, 1.8] }), S = y.p.steel, W = 8.4;
  const hr = flush(y, -42, -16, 5.6, 12.2, { t: 0.85, f: 1.6, a: 1.2 }); openRail(y, hr, 12.2); flush(y, -17, 9, 6, W, { t: 0.2, f: 0, a: 0, rail: true });
  const fb = flush(y, 7, 35, 6.6, 14.7, { t: 1.1, f: 5, a: 1.4, cut: 3 }); openRail(y, fb, 14.7); const br = sym([[30.6, 2.6], [28.8, 5.9], [20.6, 6.3]]); house(y, br, 14.6, 17.2, { lean: 0.35 }); glass(y, br, 15.6, 21.4);
  // Mast tower with the round satellite covers low on its shoulders.
  g.prism(quad(13, 0, 6, 4.8), 14.6, 17.4, S, y.p.roof, K.STEEL, quad(12.6, 0, 5, 3.9)); apar(y, 12, 17.4, 22.2, 28, [3.3, 3], 2.3, 3, 1.35); two((s) => { ball(y, 11, s * 4.7, 17.2, 1.55); dome(g, 24.4, s * 3.8, 17.2, 0.9, 1.6, WHITE); }); g.box(18.6, 0, 17.2, 2.2, 3, 2, S, y.p.roof); dish(y, 19, 0, 19.2, 0.85, 0, 0.6); bar(y, 27, 0, 17.3, 1.3);
  // House in the waist, funnel, hangar roof and the search radar.
  house(y, quad(-6.6, 0, 7.2, 4.8), W, 13.2, { lean: 0.3 }); uptake(y, -5.4, 13.2, 17.6, 3.2, 3.1, 2, 0.2); house(y, quad(-27.6, 0, 9.4, 5.4), 12.2, 14, { lean: 0.3 }); g.prism(oct(-30, 3), 14, 17.4, S, y.p.roof, K.STEEL, oct(-30, 1.8)); slabRadar(y, -30, 17.4, 8.4, 3.6); g.prism(quad(-18.4, 0, 1.3, 1.6), 12.2, 15.8, S, BLK, K.STEEL, quad(-18.4, 0, 1, 1.3));
  launch(y, -9.6, 7.2, W, 7); two((s) => { whip(y, -20.6, s * 4.8, 14, 9, s); whip(y, -13.4, s * 4.4, 13.2, 8, s * 3); whip(y, -1, s * 4, 13.2, 10, s * 2); crt(y, 9.4, s * 6, 14.7); crt(y, 17, s * 6.4, 14.7); g.box(-36.4, s * 5.6, 12.2, 2.6, 1.4, 1.2, S, y.p.roof); for (const x of [-32, -28.4, -24.8]) g.box(x, s * (y.hb(x) - 0.62), 10.3, 2.4, 0.12, 1.1, shade(S, 0.7), S); });
  canisters(y, [-23, -24.6, 22, 23.6], 6.9, 12.2); door(y, -41.6, 0, d(-42) + 0.1, 7.4, 5.4); aft(y, -57, 5.8, -42.6); sideNo(y, 'F802', 49, 4.8, 2.4, PALE); y.anchors(56, 64, 1, 1.2, 0.8); return finish(y, [-41, 14.6, 2.2], { water: 57, keep: [[-57, 0, 10]] });
}
/** Project 22350: a low flush hull, one big pyramid with four dark arrays, everything else kept down. */
/** Admiral Gorshkov: Redut and Kalibr hatches ahead of a sealed bridge block, faceted array tower with a ball on top, funnel in an open well, Palash mounts on the hangar. */
export function gorshkov(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: hex(0x8b9aa1), deck: hex(0x6c6a66), rake: [8.6, 1.2], flare: 1.4 }), S = y.p.steel, F = 1.4, W = shade(S, 1.08), GREY = hex(0x5a5955);
  y.stem = 0.8; anchor(y, 60, 6.4, F, false, 0.8); y.anchors(51.6, 60, 1.3, 0.9, 0.55); two((s) => { const a: P2 = [53.2, s * 0.4], b: P2 = [50, s * 3.4]; g.prism([a, b, [b[0] - 0.2, b[1]], [a[0] - 0.24, a[1]]], d(50) - 0.2, d(53) + 0.9, S, W); }); g.cyl(43, 0, d(42) - 0.3, d(43) + 0.25, 2.9, 2.9, S, GREY, K.DECK, 1, 26); g.prism(quad(30.4, 0, 9.4, 5.6), d(26) - 0.2, d(30.4) + 0.42, S, GREY, K.DECK);
  // Raised step with the big Kalibr hatches, then the bridge block, both flush with the side.
  const st = flush(y, 14, 25, 6.4, 9.6, { t: 0.5, f: 1, a: 0, k: 1 }), h = flush(y, -44, -29, 5, 11, { t: 0.7, f: 0, a: 0.6 }), e = flush(y, -30, -21.4, 5, 12.9, { t: 0.9, f: 1, a: 0.4 }), w = flush(y, -22.4, -3.8, 5.4, 9.3, { t: 0.5, f: 0, a: 0 }), b = flush(y, -4.4, 14.8, 6, 12.7, { t: 1.2, f: 1.6, a: 0.4, cut: 2.6 }); for (const [q, z] of [[st, 9.6], [h, 11], [e, 12.9], [w, 9.3], [b, 12.7]] as const) openRail(y, q, z);
  const cap = plan([[13, 2.6], [10.6, 5.9], [-3.6, 6.1]]); house(y, cap, 12.6, 15, { lean: 0.35, rail: 'none', ports: false, roof: ROOF }); glaze(y, cap, 13.3, 1, 0.95, 1.1); openRail(y, plan([[12.4, 2.3], [10.2, 5.4], [-3.4, 5.6]]), 15);
  // Array tower on its square foot.
  const X = 0, z0 = 14.9, z1 = 24.2, zf = 16.4, A = 4.8, B = 1.9; g.prism(quad(X, 0, 5.6, 5), z0, zf, S, y.p.roof, K.STEEL, quad(X, 0, A, 4.4)); g.prism(oct(X, A, 4.4), zf, z1, S, y.p.roof, K.STEEL, oct(X, B)); g.cyl(X, 0, z1 - 0.05, z1 + 0.6, 1.5, 1.3, S, y.p.roof, K.STEEL, 1, 20); y.fit('furke', X, 0, z1 + 0.6, 0);
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2, u: V3 = [-Math.sin(a), Math.cos(a), 0], at = (z: number, k: number, o: number): V3 => { const r = A * 0.96 + (B - A * 0.96) * ((z - zf) / (z1 - zf)) + o; return [X + Math.cos(a) * r + u[0] * k, Math.sin(a) * r + u[1] * k, z]; }; for (const [m, o, col] of [[1, 0.07, shade(S, 0.65)], [0.84, 0.12, BLUE]] as const) g.quad(at(17.3, -1.15 * m, o), at(17.3, 1.15 * m, o), at(22.4, 0.8 * m, o), at(22.4, -0.8 * m, o), col, K.CANVAS); }
  // Blade mast abaft the tower, its yards and warning aerials; gun director and dome on the bridge roof.
  g.prism([[-0.8, 0], [-2, 0.7], [-3.5, 0], [-2, -0.7]], 14.9, 26.6, S, ROOF, K.STEEL, [[-3.2, 0], [-3.7, 0.4], [-4.7, 0], [-3.7, -0.4]]); g.tube([-4.1, 0, 26.4], [-4.1, 0, 33.4], 0.3, 0.1, S, 8); for (const [z, k] of [[25.4, 3], [28.8, 2.2], [31, 1.4]]) { g.tube([-4.1, -k, z], [-4.1, k, z], 0.1, 0.1, S, 6); two((s) => g.tube([-4.1, s * k, z], [-4.1, s * k, z + 1], 0.06, 0.04, S, 5)); } g.cyl(-4.1, 0, 27.2, 28.2, 0.65, 0.65, S, S, K.STEEL, 1, 14); y.flag('Russia', -4.6, 29.4, 2);
  g.prism(slab(3.6, 7, 1.7, 1.4, 0.4), 14.9, 17, S, ROOF, K.STEEL, slab(4, 6.4, 1.3, 1.1, 0.3)); y.fit('puma', 5.2, 0, 17, 0); g.cyl(9.2, 0, 14.9, 15.2, 2.2, 2.2, S, S, K.STEEL, 1, 26); y.fit('monolit', 9.2, 0, 15.2, 0); two((s) => { shelf(y, 0, s * 4.4, s * 6.2, 15, 2.2); y.fit('winecask', 0.2, s * 5.4, 15, (s * Math.PI) / 2); y.fit('palmfrond', 11.4, s * 1.7, 16, 0); g.cyl(11.4, s * 1.7, 14.9, 16, 0.22, 0.18, S, S); whip(y, 8, s * 5.2, 15, 9); y.light(10, s * 4.4, 15); ladder(y, 6, s * 6.35, 12.7, 15, 1); });
  // Funnel in the well, boats behind openings in the side, decoy launchers beside the step.
  house(y, slab(-20.2, -11.4, 3.8, 3.8, 0.6), 9.2, 10.4, { rail: 'none', ports: false, roof: GREY }); g.prism(slab(-19.4, -12.2, 3.4, 3.4, 0.7), 10.3, 14, S, DK, K.DARK, slab(-18.8, -13, 2.8, 2.8, 0.5)); g.prism(slab(-18.9, -12.9, 2.9, 2.9, 0.5), 13.8, 14.7, DK, PIT, K.DARK, slab(-18.8, -13.1, 2.7, 2.7, 0.5)); for (const x of [-17.4, -14.4]) for (const v of [-1.4, 1.4]) g.cyl(x, v, 14.6, 15.1, 0.95, 0.95, DK, PIT, K.DARK, 0.85, 16); two((s) => { louvre(y, -18, -13.6, 11, 12.8, s * 3.3); y.fit('pk10', -6, s * 6, 9.3, s * 1.2); y.fit('pk10', -8, s * 6, 9.3, s * 1.2); g.box(-6.6, s * 3, 9.3, 2.4, 1.6, 1.3, S, GREY); });
  inset(y, -14.6, 6.2, 9.6, 2.7, y.hb(-14.6) - 0.26, DK, K.DARK); two((s) => { y.boat(-14.6, s * (y.hb(-14.6) - 0.7), 6.2, 7.6, 2, true); for (const x of [-19.2, -10]) g.tube([x, s * (y.hb(x) - 0.3), 8.8], [x, s * (y.hb(x) + 0.5), 8.4], 0.13, 0.1, S, 6); g.box(-1, s * (y.hb(-1) - 0.5), 6.6, 5, 0.12, 2.1, shade(S, 0.8), S); for (const x of [2, 5, 8]) g.box(x, s * (y.hb(x) - 0.88), 10.6, 0.8, 0.12, 0.7, DK, DK, K.GLASS); });
  // Satellite domes on the after block, Palash platforms and hangar.
  two((s) => { g.cyl(-26, s * 4.3, 12.8, 13.3, 1.1, 1.1, S, S, K.STEEL, 1, 18); y.fit('punchbowl', -26, s * 4.3, 13.3, 0); g.cyl(-40.4, s * 4.7, 10.9, 11.3, 1.9, 1.9, S, GREY, K.STEEL, 1, 22); whip(y, -29.6, s * 6.2, 11, 10); y.fit('pk10', -31.4, s * 5.4, 11, s * 1.6); }); house(y, slab(-43, -29.6, 1.9, 1.9, 0.3), 10.9, 11.8, { rail: 'none', ports: false, roof: GREY }); g.cyl(-32.4, 0, 11.7, 12.2, 1.1, 1.1, S, S, K.STEEL, 1, 18); y.fit('roundhouse', -32.4, 0, 12.2, Math.PI); y.fit('flyscreen', -42, 0, 11.8, Math.PI);
  doorsAft(y, -44, 0, d(-44) + 0.25, 6.6, 4.6); spot(y, plan([[-44.2, 6.9], [-66.6, 6.6]]), d(-60) - 0.1, d(-56) + 0.22, -58, 4.8, GREY); net(y, -65, -46, d(-56)); two((s) => patch(y, -66.4, -61.6, 2.4, 4.2, s, F, shade(S, 0.55))); g.box(-67.55, 0, 1.6, 0.1, 4.4, 2.8, shade(S, 0.62), S); gearRow(y, [28, 36, 40, 48], 0.8); hullNo(y, '454', 39, 5, 2.5, F); return y;
}
/** Type 055: flush from the bridge to the hangar, arrays let into the cut corners, a closed mast above and two broad uptakes. */
/** Closed launch cells that carry no weapon of their own in the game: one row of eight. */
const lids = (y: Yard, x: number, yy: number, z: number) => { const g = y.g; g.box(x, yy, z - 0.5, 10, 1.3, 0.72, y.p.steel, shade(y.p.roof, 0.9)); for (let i = 0; i < 8; i++) g.box(x + (i - 3.5) * 1.15, yy, z + 0.22, 0.95, 0.88, 0.1, shade(y.p.roof, 0.8), shade(y.p.roof, 1.12)); };
/** Type 055: enclosed forecastle, tall sealed bridge block with four big arrays, closed pyramid mast, two funnels, after cells ahead of a double hangar. */
export function nanchang(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'plan', side: hex(0x969fa2), deck: hex(0x59636a), rake: [10, 1.6], flare: 1.4 }), S = y.p.steel, R = 12.6, F = 1.4, T = y.p.roof;
  y.stem = 0.9; anchor(y, 80, 7.6, F, false, 0.9); y.anchors(71.6, 80.4, 1.3, 1, 0.6); two((s) => { const a: P2 = [73.6, s * 0.4], b: P2 = [70, s * 3.8]; g.prism([a, b, [b[0] - 0.2, b[1]], [a[0] - 0.24, a[1]]], d(70) - 0.2, d(73) + 0.9, S, shade(S, 1.08)); }); g.cyl(63, 0, d(62) - 0.3, d(63) + 0.2, 3.1, 3.1, S, T, K.DECK, 1, 28); lids(y, 50.6, -4.45, d(50.6) + 0.35);
  const mid = flush(y, -37, 12, 6.8, R, { t: 0.9, f: 0, a: 0 }), hg = flush(y, -58, -36, 6, 13.4, { t: 1, f: 1.2, a: 1 }); openRail(y, mid, R); openRail(y, hg, 13.4); flush(y, 37, 44.6, 7.6, d(43) + 3.4, { k: 2, t: 0.5, f: 0.8, cut: 1.6 }); g.cyl(41, 0, d(41) + 3.2, d(41) + 3.7, 1.9, 1.9, S, T, K.STEEL, 1, 24);
  // Bridge block with cut corners, an array on each corner face.
  const lo = sym([[39, 3.4], [33.4, 9], [17, 9.4], [11, 4.6]]), hi = sym([[35.4, 2.6], [31, 6.9], [18.6, 7], [14, 3.4]]), z0 = 7.2, z1 = 20.4; g.prism(lo, z0, z1, S, T, K.DECK, hi); openRail(y, hi, z1);
  const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], ring = (z: number) => lo.map((p, i) => mix(p, hi[i], (z - z0) / (z1 - z0))); glass(y, ring(18.8), 18.2, 19, 1.05); g.prism(ring(19.36), 19.3, 19.44, shade(S, 0.86), S, K.STEEL, ring(19.3));
  for (const [i, j] of [[0, 1], [2, 3], [4, 5], [6, 7]]) { const p = (z: number, t: number, o: number): V3 => { const r = ring(z), q = mix(r[i], r[j], t), dx = r[j][0] - r[i][0], dy = r[j][1] - r[i][1], l = Math.hypot(dx, dy), cx = (r[i][0] + r[j][0]) / 2 - 25, cy = (r[i][1] + r[j][1]) / 2, k = dy * cx - dx * cy > 0 ? 1 : -1; return [q[0] + (k * dy * o) / l, q[1] - (k * dx * o) / l, z]; }, box = (m: number, o: number, col: V3) => { const h = 2.3 * m, w = 0.36 * m, q = [p(14.6 - h, 0.5 - w, o), p(14.6 - h, 0.5 + w, o), p(14.6 + h, 0.5 + w, o), p(14.6 + h, 0.5 - w, o)]; g.quad(q[0], q[1], q[2], q[3], col, K.CANVAS); g.quad(q[3], q[2], q[1], q[0], col, K.CANVAS); }; box(1.08, 0.06, shade(S, 0.7)); box(0.98, 0.12, hex(0x7f898c)); }
  two((s) => { const v = (x: number, z: number) => { const q = (z - z0) / (z1 - z0); return s * (9 + ((x - 33.4) / -16.4) * 0.4 + (6.95 - 9.2) * q); }; for (const x of [21, 24, 27, 30]) for (const z of [10.4, 13]) g.box(x, v(x, z), z, 0.42, 0.2, 0.42, DK, DK, K.GLASS); g.box(19.4, v(19.4, 9), 7.9, 0.9, 0.5, 2, shade(S, 0.82), S); });
  // Closed mast: a broad pyramid, arrays on each face, a short pole.
  const M = 22.6; g.prism(quad(M, 0, 6.6, 5), z1 - 0.1, 23, S, T, K.STEEL, quad(M, 0, 5.4, 4.1)); g.prism(oct(M, 4.4, 4), 22.9, 31.4, S, T, K.STEEL, oct(M, 2.1)); g.prism(oct(M, 2.1), 31.3, 34.4, shade(S, 0.92), T, K.STEEL, oct(M, 1.5)); four((rot, a, b) => { const r = 3.75, sl = (4.4 - 2.1) / 8.4; face(y, M + a * r, b * r * 0.95, 25.8, rot, 1.35, 4, ARR, sl); face(y, M + a * (r - 1), b * (r - 1), 29.2, rot, 0.95, 4, ARR, sl); }); pole(y, M, 34.3, 41, [[36.2, 2.4], [38.2, 1.5]]); two((s) => { g.tube([M, s * 2.4, 29.8], [M, s * 5.4, 30.4], 0.18, 0.14, S, 6); platform(y, M, s * 5.6, 30.4, 1.3, 1.3); y.fit('cnesm', M, s * 5.6, 30.6, (s * Math.PI) / 2); });
  g.prism(slab(28.6, 31.4, 1.2, 1, 0.3), z1 - 0.1, 21.4, S, T); y.fit('t344', 30, 0, 21.4, 0); y.fit('palmfrond', 33, 0, 21.5, 0); g.cyl(33, 0, z1, 21.5, 0.24, 0.2, S, S);
  // Funnels with the deckhouse between them; boat doors, torpedo doors and domes.
  for (const [x, z] of [[4, 20.2], [-12.4, 19.4]]) { g.prism(slab(x - 5.2, x + 5, 4.4, 4.4, 1), R - 0.1, z - 1.2, S, BLK, K.DARK, slab(x - 4.6, x + 3.2, 3.5, 3.5, 0.8)); g.prism(slab(x - 4.7, x + 3.3, 3.6, 3.6, 0.8), z - 1.35, z, BLK, PIT, K.DARK, slab(x - 4.5, x + 3, 3.4, 3.4, 0.8)); for (const q of [-2.6, 1.2]) for (const v of [-1.7, 1.7]) g.cyl(x + q, v, z - 0.05, z + 0.5, 1.05, 1.05, BLK, PIT, K.DARK, 0.85, 16); two((s) => { const v = (zz: number) => s * (4.4 - (0.9 * (zz - R)) / (z - 1.2 - R)); g.quad(...([[x - 3.4, v(14) + s * 0.05, 14], [x + 3, v(14) + s * 0.05, 14], [x + 2.4, v(17) + s * 0.05, 17], [x - 3.2, v(17) + s * 0.05, 17]].slice() as [V3, V3, V3, V3]).sort(() => 0).map((q, i, a) => (s > 0 ? a[3 - i] : q)) as unknown as [V3, V3, V3, V3], shade(S, 0.55), K.SLAT); }); }
  house(y, slab(-7.4, -1.2, 3, 3, 0.4), R - 0.1, 14.8, { ports: false, rail: 'none', roof: T }); for (const x of [-4, 6.4]) inset(y, x, 8.6, 8, 2.8, y.hb(x) - 0.42, shade(S, 0.66), K.CANVAS); inset(y, -14.4, 8.6, 5, 2, y.hb(-14) - 0.4, shade(S, 0.72), K.CANVAS);
  two((s) => { g.cyl(-19.6, s * 6.4, R - 0.1, R + 0.7, 1.5, 1.3, S, S, K.STEEL, 1, 20); y.fit('cnsat', -19.6, s * 6.4, R + 0.7, 0); g.cyl(20.6, s * 4.9, z1 - 0.1, z1 + 0.4, 1.2, 1.1, S, S, K.STEEL, 1, 18); y.fit('cnsat', 20.6, s * 4.9, z1 + 0.4, 0); y.fit('t726', 10, s * 6.6, R, s * 1.1); y.fit('t726', -36, s * 7, R, s * 1.8); whip(y, 11.6, s * 7.2, R, 12, s * 1.4); whip(y, -56, s * 6.6, 13.4, 9, s * 1.2); lids(y, -28.6, s * 4.5, R); });
  // Hangar for two, launcher on its roof, landing control window between the doors.
  g.prism(slab(-46, -40, 3, 2.6, 0.5), 13.3, 14.7, S, T); g.cyl(-53, 0, 13.3, 13.8, 1.7, 1.7, S, T, K.STEEL, 1, 22); y.fit('roundhouse', -44, 0, 14.7, Math.PI); for (const s of [1, -1]) doorsAft(y, -57.95, s * 4, d(-58) + 0.15, 5.8, 5); g.box(-57.6, 0, 11.7, 0.9, 1.7, 1, S, S); g.box(-58.08, 0, 11.95, 0.08, 1.4, 0.55, DK, DK, K.GLASS);
  aft(y, -72, 6.4, -58.8); two((s) => { patch(y, -88, -82, 2.4, 4.4, s, F, shade(S, 0.6)); patch(y, -80, -77, 2.8, 4, s, F, shade(S, 0.72)); }); g.box(-90.05, 0, 1.6, 0.1, 5, 3.2, shade(S, 0.7), S); gearRow(y, [46, 58, 66], 0.9); hullNo(y, '101', 57, 5.6, 3, F); return y;
}

export const HULLS_LATE: Record<string, Entry> = {
  preble: { f: arleighburke, paint: 'usn80', funnels: [[4.7, 0, 21.4], [-14.6, 0, 21.4]] }, sachsen: { f: sachsen, paint: 'bund', funnels: [[-8.6, 0, 18]] }, dezeven: { f: dezeven, paint: 'bund', funnels: [[-5.2, 0, 18.2]] }, gorshkov: { f: gorshkov, paint: 'ussr', funnels: [[-17, 0, 13.6]] },
  neustrashimy: { f: neustrashimy, paint: 'ussr', funnels: [[4, 0, 13.8], [-16.6, 0, 12.8]] }, nanchang: { f: nanchang, paint: 'plan', funnels: [[3.4, 0, 20.8], [-13, 0, 20]] },
};
