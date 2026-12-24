/** Warships of the present day, proportioned from side and top elevations: flush sides, closed masts, fixed arrays. */
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { dome } from './mounts_mod.ts';
import { crt, dish, heliDeck, lattice, panel, whip } from './hulls_mod.ts';
import { DK, WHITE, finish, lay, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { GLASS, around, house, openRail, platform, sym } from './fittings.ts';
import { ball, canisters, net } from './hulls_cw.ts';
import { sideNo } from './hulls_escort.ts';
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
  four((rot, c, s) => { face(y, x + c * w, s * w, m, rot, r * 1.18, 24, shade(S, 0.72), slope); y.fit('apar', x + c * (w - 0.02), s * (w - 0.02), m - r, rot); }); platform(y, x, 0, z1 - 0.1, neck * 2 + 2, neck * 2 + 2.4); two((s) => { g.tube([x, s * neck, z1 - 1.4], [x, s * (neck + 3), z1 - 0.8], 0.13, 0.1, S, 5); for (const k of [1.4, 2.8]) g.cyl(x, s * (neck + k), z1 - 0.9, z1 + 0.4, 0.14, 0.1, WHITE); });
  g.cyl(x, 0, z2, z2 + 0.5, head * 0.4, head * 0.4, S, y.p.roof, K.STEEL, 1, 16); pole(y, x, z2, z2 + 6.4, [[z2 + 1.8, 1.7], [z2 + 3.4, 1]]); g.cyl(x, 0, z2 + 4.4, z2 + 6, 0.42, 0.42, WHITE, WHITE, K.CANVAS, 0.9, 12);
}

/** F124: flush block amidships, APAR tower forward, SMART-L on its own pedestal over the hangar. */
export function sachsen(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'bund', side: hex(0x868f91), deck: hex(0x4b5457), rake: [8, 1.4] }), S = y.p.steel, R = 10.9;
  const roof = flush(y, -43, 25, 5.7, R, { k: 0.28, t: 0.55, f: 0.2, a: 0.9 }); openRail(y, roof, R); flush(y, 25, 39.6, 7, 11.6, { k: 0.5, t: 0.8, f: 1, cut: 1.4, rail: true }); flush(y, 38.8, 46.8, 7.4, 9.3, { k: 1.8, t: 0.3, f: 0.5, cut: 1 });
  // Bridge above the forward block, its windows wrapping round.
  const br = sym([[29, 3.2], [27.4, 6], [20, 6.6]]); house(y, br, 11.5, 14.6, { lean: 0.3 }); glass(y, br, 13, 21); y.fit('msp500', 26.4, 0, 14.6); two((s) => { y.fit('satnato', 22.6, s * 4, 14.6); g.box(23.4, s * 6.9, 11.4, 3.4, 1.8, 0.2, S, y.p.roof); openRail(y, [[21.7, s * 6], [25.1, s * 6], [25.1, s * 7.8], [21.7, s * 7.8]], 11.6); }); y.fit('t1006', 24.4, 0, 14.6);
  // Tower and head.
  g.prism(quad(15.4, 0, 6.2, 5.4), R, 17, S, y.p.roof, K.STEEL, quad(14.6, 0, 4.9, 4)); openRail(y, quad(14.6, 0, 4.7, 3.9), 17); apar(y, 13.8, 17, 21.6, 28.2, [3.4, 3], 2.2, 3, 1.35); two((s) => { y.fit('satnato', 10.6, s * 5, R); y.fit('fl1800', 17, s * 3.3, 17, s * 1.57); }); y.fit('sirius', 16.6, 0, 17);
  // Funnel, pole mast, waist and the search radar.
  uptake(y, -8.8, R, 17.4, 4, 3.6, 2, 0.4); pole(y, -3, R, 22, [[18.6, 2.6], [20.6, 1.6]]); house(y, quad(-26, 0, 5.4, 5), R, 13.6, { lean: 0.3 }); g.prism(oct(-25.4, 2.6), 13.6, 19, S, y.p.roof, K.STEEL, oct(-25.4, 1.6)); g.cyl(-25.4, 0, 18.9, 19.5, 1.5, 1.3, S, y.p.roof, K.STEEL, 1, 22); y.fit('smartl', -25.4, 0, 19.5);
  for (const [x, l, h] of [[-16, 8, 2.2], [0, 13, 1.8]]) inset(y, x, 8.1, l, h, y.hb(x) - 0.38, x < -10 ? DK : shade(S, 0.62), K.CANVAS); two((s) => { y.boat(0, s * (y.hb(0) - 0.7), 8, 6.6, 1.9, true); y.fit('srboc', 7.4, s * 5.9, R, s * 1.2); y.fit('srboc', 13.2, s * 6.2, R, s * 1.2); whip(y, -31, s * 6.4, R, 9, s); whip(y, 30, s * 4.4, 11.6, 12, s); g.box(-34, s * 6, R, 3, 1.4, 1.3, S, y.p.roof); g.box(-2.6, s * 6.4, R, 2, 1.2, 1.2, S, y.p.roof); });
  canisters(y, [9, 7.4, -28, -29.6], 7.2, R); for (const s of [1, -1]) door(y, -42.8, s * 3.7, d(-43) + 0.1, 5.4, 4.8); aft(y, -57, 5.8, -43.6); sideNo(y, 'F219', 32, 4.6, 2.3, PALE); return finish(y, [-42, 13.9, 2.2], { water: 58, keep: [[-57, 0, 10]] });
}
/** LCF: high slab sides broken by the boat bay amidships. */
export function dezeven(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'bund', side: hex(0x8f9895), deck: hex(0x48534f), rake: [9, 1.8] }), S = y.p.steel, W = 8.4;
  const hr = flush(y, -42, -16, 5.6, 12.2, { t: 0.85, f: 1.6, a: 1.2 }); openRail(y, hr, 12.2); flush(y, -17, 9, 6, W, { t: 0.2, f: 0, a: 0, rail: true });
  const fb = flush(y, 7, 35, 6.6, 14.7, { k: 0.3, t: 0.95, f: 5, a: 1.4, cut: 3 }); openRail(y, fb, 14.7); const br = sym([[30.6, 2.6], [28.8, 5.9], [20.6, 6.3]]); house(y, br, 14.6, 17.2, { lean: 0.35 }); glass(y, br, 15.6, 21.4);
  g.prism(sym([[37, 2.4], [36.2, 3.4], [29, 3.8]]), 7, 12.2, S, y.p.roof, K.DECK, sym([[36.6, 2.1], [35.8, 3], [29, 3.4]])); openRail(y, sym([[36.5, 2.2], [35.7, 3], [32.2, 3.2]]), 12.2);
  // Mast tower with the round satellite covers low on its shoulders.
  g.prism(quad(13, 0, 6, 4.8), 14.6, 17.4, S, y.p.roof, K.STEEL, quad(12.6, 0, 5, 3.9)); apar(y, 12, 17.4, 22.2, 28, [3.3, 3], 2.3, 3, 1.35); two((s) => { g.cyl(11, s * 4.9, 14.6, 17.4, 0.9, 0.8, S, y.p.roof, K.STEEL, 1, 18); y.fit('satnato', 11, s * 4.9, 17.4); y.fit('sabre', 22, s * 4.2, 17.2, s * 1.57); }); g.box(18.6, 0, 14.6, 2.2, 3, 4.6, S, y.p.roof); y.fit('sirius', 18.6, 0, 19.2); y.fit('scout', 27, 0, 17.2);
  // House in the waist, funnel, hangar roof and the search radar.
  house(y, quad(-6.6, 0, 7.2, 4.8), W, 13.2, { lean: 0.3 }); uptake(y, -5.4, 13.2, 17.6, 3.2, 3.1, 2, 0.2); house(y, quad(-27.6, 0, 9.4, 5.4), 12.2, 14, { lean: 0.3 }); g.prism(oct(-30, 3), 14, 17.4, S, y.p.roof, K.STEEL, oct(-30, 1.8)); g.cyl(-30, 0, 17.3, 17.9, 1.6, 1.4, S, y.p.roof, K.STEEL, 1, 22); y.fit('smartl', -30, 0, 17.9); g.prism(quad(-18.4, 0, 1.3, 1.6), 12.2, 15.8, S, BLK, K.STEEL, quad(-18.4, 0, 1, 1.3));
  launch(y, -9.6, 7.2, W, 7); two((s) => { whip(y, -20.6, s * 4.8, 14, 9, s); whip(y, -13.4, s * 4.4, 13.2, 8, s * 3); whip(y, -1, s * 4, 13.2, 10, s * 2); y.fit('srboc', 15.4, s * 5.2, 14.7, s * 1.2); y.fit('srboc', 18, s * 5.2, 14.7, s * 1.2); g.box(-36.4, s * 5.6, 12.2, 2.6, 1.4, 1.2, S, y.p.roof); for (const x of [-32, -28.4, -24.8]) g.box(x, s * (y.hb(x) - 0.62), 10.3, 2.4, 0.12, 1.1, shade(S, 0.7), S); });
  canisters(y, [-23, -24.6, 22, 23.6], 6.9, 12.2); g.box(-41.4, 0, d(-42) - 0.1, 1.3, 8.4, 5.9, S, S); door(y, -42.08, 0, d(-42) + 0.05, 7.4, 5.4); aft(y, -57, 5.8, -42.6); sideNo(y, 'F802', 49, 4.8, 2.4, PALE); return finish(y, [9.9, 27.3, 2.2], { water: 57, keep: [[-57, 0, 10]] });
}
/** Project 22350: a low flush hull, one big pyramid with four dark arrays, everything else kept down. */
export function gorshkov(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: hex(0x8b9aa1), deck: hex(0x5f4840), rake: [9, 1.6] }), S = y.p.steel;
  const h = flush(y, -47, -26.6, 5, 11, { t: 0.8, f: 1, a: 0.8 }), w = flush(y, -27.4, -6, 5.6, 9.3, { t: 0.5, f: 0, a: 0 }), b = flush(y, -7, 14, 6.2, 12.7, { t: 1.2, f: 2.6, a: 0.6, cut: 3.2 }); openRail(y, h, 11); openRail(y, w, 9.3);
  const cap = sym([[12.6, 2.4], [10.2, 5.8], [-5.8, 6.4]]); house(y, cap, 12.6, 14.4, { lean: 0.5, rail: 'none', ports: false }); glass(y, cap, 12.95, -1, 0.95); openRail(y, b, 12.7);
  // The tower: four leaning walls, each with a tall array, and a ball on the top.
  const X = -1.6, z0 = 14.2, z1 = 23.6, A = 5, B = 1.9; g.prism(quad(X, 0, 6, 5.2), z0, 15.6, S, y.p.roof, K.STEEL, quad(X, 0, A, 4.6)); g.prism(oct(X, A, 4.6), 15.6, z1, S, y.p.roof, K.STEEL, oct(X, B)); g.cyl(X, 0, z1, z1 + 0.6, 1.4, 1.2, S, y.p.roof, K.STEEL, 1, 18); dome(g, X, 0, z1 + 0.5, 1.6, 2.8, WHITE, 24);
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2, u: V3 = [-Math.sin(a), Math.cos(a), 0], at = (z: number, k: number, o: number): V3 => { const t = (z - 15.6) / (z1 - 15.6), r = (A * 0.96 + (B - A * 0.96) * t) * 1.0 + o; return [X + Math.cos(a) * r + u[0] * k, Math.sin(a) * r + u[1] * k, z]; }; for (const [m, o, col] of [[1, 0.07, shade(S, 0.65)], [0.84, 0.12, BLUE]] as const) { const q = [at(16.6, -1.15 * m, o), at(16.6, 1.15 * m, o), at(21.8, 0.8 * m, o), at(21.8, -0.8 * m, o)]; g.quad(q[0], q[1], q[2], q[3], col, K.CANVAS); } }
  g.tube([-5.4, 0, z0], [-5.4, 0, 33], 0.42, 0.16, S, 10); g.cyl(-5.4, 0, 25.4, 26.8, 0.75, 0.75, WHITE, WHITE, K.CANVAS, 1, 14); for (const [z, k] of [[28.6, 2.2], [31, 1.4]]) g.tube([-5.4, -k, z], [-5.4, k, z], 0.09, 0.09, S, 5); g.tube([-5.4, 0, 21], [X, 0, 21], 0.24, 0.24, S, 6); platform(y, 3.4, 0, 19, 2.4, 2.4); bar(y, 3.8, 0, 19.1, 1.4); two((s) => { g.tube([X, s * 2.6, 18.6], [X, s * 6, 19.2], 0.16, 0.1, S, 6); dome(g, X, s * 5.8, 19.2, 0.55, 0.9, WHITE); });
  // Monument dome over the bridge, funnel, hangar roof.
  dome(g, 8, 0, 14.3, 2.1, 3.2, WHITE, 26); uptake(y, -17.2, 9.3, 13, 3.2, 3.6, 2, 0.2); house(y, quad(-21.6, 0, 1.2, 3), 9.3, 11.2, { lean: 0.2, ports: false, rail: 'none' }); dome(g, -29.6, 0, 11, 0.9, 2.2, WHITE); g.box(-35, 0, 11, 4, 4.4, 0.7, S, y.p.roof); for (const x of [-16.4]) { inset(y, x, 6.2, 11.6, 2.7, y.hb(x) - 0.24, DK, K.DARK); two((s) => y.boat(x, s * (y.hb(x) - 0.6), 6.2, 8, 2, true)); }
  two((s) => { whip(y, -31.6, s * 5.4, 11, 10, s); whip(y, 4.6, s * 5.6, 14.4, 11, s); g.box(-38, s * 5.6, 11, 2, 1.4, 1.4, S, y.p.roof); crt(y, -10, s * 5.4, 9.3); g.box(12.4, s * 1.8, 14.4, 0.9, 0.9, 1.2, S, y.p.roof); }); canisters(y, [-24.4, -26], 6.2, 9.3);
  door(y, -46.7, 0, d(-47) + 0.1, 6.6, 5.3); aft(y, -56, 5.2, -47.6); sideNo(y, '454', 40, 5, 2.6, PALE); return finish(y, [-45, 14.8, 2], { water: 53, keep: [[-56, 0, 9], [23, 0, 9]], n: 34 });
}
/** Project 11540: long low hull, a stepped bridge with a pylon, and a lattice mainmast with the Fregat aerial over the hangar. */
export function neustrashimy(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'ussr', side: hex(0x8697a0), deck: hex(0x74483c), rake: [9, 1.2] }), S = y.p.steel, Z = d(0);
  // Forward island: three stepped decks, square windows in rows as on the ship.
  const f1 = flush(y, 5.4, 27, 5.8, 9.2, { k: 0.9, t: 0.35, f: 0.6, cut: 2.4 }); openRail(y, f1, 9.2); const f2 = sym([[24.6, 2.8], [22.8, 5.2], [6.4, 5.5]]); house(y, f2, 9.1, 11.8, { lean: 0.15, glass: 10.2, ports: false }); const f3 = sym([[23, 2.6], [21.6, 4.9], [12.6, 5.2]]); house(y, f3, 11.7, 14.2, { lean: 0.15, ports: false }); glass(y, f3, 12.7, 13); house(y, quad(29.4, 0, 2.6, 3.2), d(29.4) - 0.2, d(29.4) + 2.9, { lean: 0.15 });
  dish(y, 20, 0, 14.2, 1.35, 0, 1.3); two((s) => { g.box(18, s * 3.6, 14.2, 1, 1, 1.4, S, y.p.roof); platform(y, 20.6, s * 5.9, 11.6, 3, 1.8); });
  // Foremast pylon with cross-trees and a pair of navigation radars.
  g.prism(quad(11.6, 0, 4, 2.6), 11.7, 16.6, S, y.p.roof, K.STEEL, quad(11, 0, 2.2, 1.7)); g.prism(quad(11, 0, 1.6, 1.3), 16.6, 21, S, y.p.roof, K.STEEL, quad(10.6, 0, 0.8, 0.7)); for (const [z, w] of [[16.6, 5.4], [18.9, 3.8]]) { platform(y, 11, 0, z, 4.2, 4.4); two((s) => { g.tube([11, s * 1.4, z], [10.6, s * w, z + 0.4], 0.17, 0.12, S, 6); dome(g, 10.6, s * w, z + 0.4, 0.55, 1, WHITE); g.cyl(10.8, s * w * 0.66, z + 0.2, z + 1.4, 0.2, 0.16, WHITE); }); } bar(y, 13, 0, 16.8, 1.6); bar(y, 11.6, 0, 21.1, 1.4); pole(y, 7.4, 14, 23.4, [[20.8, 1.4]]); g.tube([7.4, 0, 16.4], [10, 0, 16.4], 0.2, 0.2, S, 6);
  // First funnel behind the bridge, the open waist with its boats and Uran racks.
  uptake(y, 3.2, Z + 0.1, 15.2, 2.7, 2.9, 2, 0.1); house(y, quad(-2.4, 0, 6.6, 3.4), Z - 0.1, Z + 2.9, { lean: 0.1 }); two((s) => { y.boat(3.6, s * 6.4, Z + 1.2, 7.4, 2.3); y.g.tube([1, s * 5, Z], [1, s * 6.4, Z + 3.6], 0.15, 0.12, S, 6); y.g.tube([6.2, s * 5, Z], [6.2, s * 6.4, Z + 3.6], 0.15, 0.12, S, 6); });
  // After island: second funnel built into it, lattice mast above, then the hangar.
  const a1 = flush(y, -34, -8.4, 5.6, 9.6, { k: 0.5, t: 0.4, f: 0.4, a: 0.6 }); openRail(y, a1, 9.6); house(y, quad(-16.6, 0, 7, 4.5), 9.5, 11.4, { lean: 0.2 }); uptake(y, -18.2, 11.3, 14.3, 3, 2.7, 2); lattice(y, -11.8, 0, 11.3, 21.6, 2.5, 1.2, 5, 0); for (const [z, w] of [[16.4, 4.6], [21.6, 3]]) { platform(y, -11.8, 0, z, 4, 4); two((s) => { g.tube([-11.8, s * 1.4, z], [-12.2, s * w, z + 0.4], 0.15, 0.1, S, 6); dome(g, -12.2, s * w, z + 0.4, 0.5, 0.9, WHITE); }); } panel(y, -11.8, 0, 23, 4.6, 3.6, 0.25, 0); pole(y, -16, 15, 27, [[24.6, 1.6]]); g.tube([-16, 0, 20.6], [-12.4, 0, 20.6], 0.2, 0.2, S, 6); dish(y, -8.6, 0, 16.6, 0.9, 0, 0.4);
  g.cyl(-27.4, 0, 9.6, 11.2, 1.9, 1.7, S, y.p.roof, K.STEEL, 1, 20); dome(g, -27.4, 0, 11, 1.8, 2.8, WHITE, 24); for (let x = -31; x < -9; x += 3.1) inset(y, x, 7.3, 0.5, 0.5, y.hb(x) - 0.72, GLASS, K.GLASS); inset(y, -13.4, 6.6, 6, 2.2, y.hb(-13.4) - 0.68, shade(S, 0.5), K.SLAT);
  two((s) => { whip(y, -24.4, s * 4.4, 9.6, 12, s); whip(y, -20.6, s * 4, 11.4, 11, s); whip(y, 21, s * 4, 14.2, 7, s); whip(y, 23, s * 2.6, 14.2, 7, s * 0.6); crt(y, -30.6, s * 3.6, 9.6); crt(y, 25.4, s * 3.8, 9.2); });
  door(y, -33.6, 0, d(-34) + 0.1, 6.4, 3.6); aft(y, -45.6, 5.4, -34.6); g.box(-61, 0, d(-61) + 0.02, 5, 6, 0.06, DK, S); sideNo(y, '712', 42, 4.6, 2.6, PALE); return finish(y, [-33, 13.6, 2], { water: 51, keep: [[-45.6, 0, 9]] });
}
/** Type 055: flush from the bridge to the hangar, arrays let into the cut corners, a closed mast above and two broad uptakes. */
export function nanchang(c: ShipClass) {
  const { y, g, d } = lay(c, { paint: 'plan', side: hex(0x969fa2), deck: hex(0x59636a), rake: [10, 1.6] }), S = y.p.steel, R = 12.6;
  const mid = flush(y, -37, 12, 6.8, R, { t: 0.9, f: 0, a: 0 }), hg = flush(y, -58, -36, 6, 13.4, { t: 1, f: 1.2, a: 1 }); openRail(y, mid, R); openRail(y, hg, 13.4); flush(y, 38.6, 46.4, 7.6, d(43) + 3.4, { k: 2, t: 0.5, f: 0.8, cut: 1.6 });
  // Bridge block with cut corners, arrays fore and aft of the wings.
  const lo = sym([[40.4, 3.4], [34.6, 9], [17, 9.4], [11, 4.6]]), hi = sym([[36.6, 2.6], [32, 6.9], [18.6, 7], [14, 3.4]]), z0 = 7.2, z1 = 20.4; g.prism(lo, z0, z1, S, y.p.roof, K.DECK, hi); openRail(y, hi, z1);
  const mix = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], ring = (z: number) => lo.map((p, i) => mix(p, hi[i], (z - z0) / (z1 - z0))); glass(y, ring(18.8), 18.2, 19, 1.05);
  for (const [i, j] of [[0, 1], [2, 3], [4, 5], [6, 7]]) { const p = (z: number, t: number, o: number): V3 => { const r = ring(z), q = mix(r[i], r[j], t), dx = r[j][0] - r[i][0], dy = r[j][1] - r[i][1], l = Math.hypot(dx, dy), cx = (r[i][0] + r[j][0]) / 2 - 26, cy = (r[i][1] + r[j][1]) / 2, k = dy * cx - dx * cy > 0 ? 1 : -1; return [q[0] + (k * dy * o) / l, q[1] - (k * dx * o) / l, z]; }, box = (m: number, o: number, col: V3) => { const h = 2.3 * m, w = 0.36 * m, q = [p(14.6 - h, 0.5 - w, o), p(14.6 - h, 0.5 + w, o), p(14.6 + h, 0.5 + w, o), p(14.6 + h, 0.5 - w, o)]; g.quad(q[0], q[1], q[2], q[3], col, K.CANVAS); g.quad(q[3], q[2], q[1], q[0], col, K.CANVAS); }; box(1.08, 0.06, shade(S, 0.7)); box(0.98, 0.12, hex(0x7f898c)); }
  // Closed mast: a broad pyramid, arrays on each face, a short pole.
  const M = 23.6; g.prism(quad(M, 0, 6.6, 5), z1, 23, S, y.p.roof, K.STEEL, quad(M, 0, 5.4, 4.1)); g.prism(oct(M, 4.4, 4), 23, 31.4, S, y.p.roof, K.STEEL, oct(M, 2.1)); g.prism(oct(M, 2.1), 31.4, 34.4, shade(S, 0.92), y.p.roof, K.STEEL, oct(M, 1.5)); four((rot, a, b) => { const r = 3.75, sl = (4.4 - 2.1) / 8.4; face(y, M + a * r, b * r * 0.95, 25.8, rot, 1.35, 4, ARR, sl); face(y, M + a * (r - 1), b * (r - 1), 29.2, rot, 0.95, 4, ARR, sl); }); pole(y, M, 34.4, 41, [[36.2, 2.4], [38.2, 1.5]]); two((s) => { g.tube([M, s * 2.6, 30], [M, s * 6.2, 30.8], 0.18, 0.12, S, 6); dome(g, M, s * 6, 30.8, 0.6, 1, WHITE); }); bar(y, 31, 0, 20.6, 1.7);
  // Uptakes, boat doors, satellite covers.
  uptake(y, 4, R, 20.2, 5.4, 4.6, 2, -0.6); uptake(y, -12.4, R, 19.4, 5.4, 4.6, 2, -0.6); g.box(-4.2, 0, R, 4.4, 6, 2, S, y.p.roof); for (const x of [-4, 8]) inset(y, x, 8.6, 8, 2.8, y.hb(x) - 0.42, shade(S, 0.66), K.CANVAS); two((s) => { ball(y, -18.8, s * 5.6, R, 1.5); ball(y, 15.4, s * 6.8, z1 - 7.8, 1.1); dome(g, 20.4, s * 5.2, z1, 1, 1.8, WHITE); crt(y, 10, s * 6.6, R); crt(y, -36, s * 7, R); whip(y, 12.4, s * 7, R, 12, s * 1.4); whip(y, -56, s * 6.6, 13.4, 9, s * 1.2); g.box(-44, s * 6, 13.4, 3, 1.6, 1.3, S, y.p.roof); }); canisters(y, [-20.6, -22.2, -33, -34.6], 8, R);
  for (const s of [1, -1]) door(y, -57.6, s * 4, d(-58) + 0.1, 5.8, 5.6); aft(y, -72, 6.4, -58.8); sideNo(y, '101', 58, 5.4, 3, PALE); return finish(y, [-55, 18, 2.6], { water: 74, keep: [[-72, 0, 11]] });
}

export const HULLS_LATE: Record<string, Entry> = {
  preble: { f: arleighburke, paint: 'usn80', funnels: [[4.7, 0, 21.4], [-14.6, 0, 21.4]] }, sachsen: { f: sachsen, paint: 'bund', funnels: [[-8.6, 0, 18]] }, dezeven: { f: dezeven, paint: 'bund', funnels: [[-5.2, 0, 18.2]] }, gorshkov: { f: gorshkov, paint: 'ussr', funnels: [[-17, 0, 13.6]] },
  neustrashimy: { f: neustrashimy, paint: 'ussr', funnels: [[3.3, 0, 15.8], [-18.2, 0, 14.9]] }, nanchang: { f: nanchang, paint: 'plan', funnels: [[3.4, 0, 20.8], [-13, 0, 20]] },
};
