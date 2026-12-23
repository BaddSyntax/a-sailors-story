import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { glaze, slab } from './hulls_escort.ts';
import { sovremennyy, udaloy } from './hulls_soviet.ts';
import { dome } from './mounts_mod.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, mountsBase } from './yard.ts';
import { plane } from './planes.ts';
import { mesh } from './fittings.ts';
import { DECKS, JBD } from '../sim/deck.ts';

const BOOT = hex(0x1b1d1f), RED = hex(0x6a3029), WHITE = hex(0xc3c7c5), DK = hex(0x17191b), GLASS = hex(0x27343b);
const both = (f: (s: number) => void) => { f(1); f(-1); };
const flat = (pts: P2[], z: number): V3[] => pts.map(([a, b]) => [a, b, z]);
/** Painted line on a deck. */
export const line = (g: Geo, a: P2, b: P2, z: number, w: number, col: V3 = WHITE) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w / 2, ny = (dx / l) * w / 2; const [p, q, r, s] = flat([[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]], z); g.quad(p, q, r, s, col, K.CANVAS); };
export const circle = (g: Geo, x: number, y: number, z: number, r: number, w: number, col: V3 = WHITE) => { for (let i = 0; i < 36; i++) { const a = (i / 36) * 6.2832, b = ((i + 1) / 36) * 6.2832, q = (t: number, k: number): V3 => [x + Math.cos(t) * k, y + Math.sin(t) * k, z]; g.quad(q(a, r - w), q(a, r), q(b, r), q(b, r - w), col, K.CANVAS); } };
/** Open lattice tower with cross-bracing, tapering from half-width w0 to w1. */
export function lattice(y: Yard, x: number, yy: number, z0: number, z1: number, w0: number, w1: number, n = 4, lean = 0, col = shade(y.p.steel, 0.95)) {
  const g = y.g, at = (k: number, sx: number, sy: number): V3 => { const w = w0 + (w1 - w0) * k; return [x + lean * k + sx * w, yy + sy * w, z0 + (z1 - z0) * k]; }, C = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (const [a, b] of C) g.tube(at(0, a, b), at(1, a, b), 0.16, 0.13, col, 5, K.STEEL, false);
  for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const [a, b] = C[j], [c, d] = C[(j + 1) % 4], k = i / n, l = (i + 1) / n; g.tube(at(k, a, b), at(l, c, d), 0.07, 0.07, col, 4, K.STEEL, false); g.tube(at(l, a, b), at(l, c, d), 0.08, 0.08, col, 4, K.STEEL, false); }
  g.box(x + lean, yy, z1, w1 * 2.6, w1 * 2.6, 0.2, col, shade(col, 1.1), K.GRATE);
}
/** Enclosed tapering mast. */
export const tower = (y: Yard, x: number, yy: number, z0: number, z1: number, a0: number, b0: number, a1: number, b1: number) => { const q = (a: number, b: number): P2[] => [[x - a, yy - b], [x + a, yy - b], [x + a, yy + b], [x - a, yy + b]]; y.g.prism(q(a0, b0), z0, z1, y.p.steel, y.p.roof, K.STEEL, q(a1, b1)); };
/** Tracking radar on a pedestal: dish facing along `rot`. */
export function dish(y: Yard, x: number, yy: number, z: number, r: number, rot = 0, ped = 1.2) { const p = y.p, c = Math.cos(rot), s = Math.sin(rot); y.g.cyl(x, yy, z, z + ped, r * 0.45, r * 0.38, p.steel, p.roof); y.turn('track', x, yy, z + ped, r, () => { const g = y.g; g.box(x, yy, z + ped, r * 0.8, r * 1.1, r * 0.8, p.steel, shade(p.roof, 1.2), K.STEEL, rot); g.tube([x + c * r * 0.35, yy + s * r * 0.35, z + ped + r * 0.6], [x + c * r * 0.8, yy + s * r * 0.8, z + ped + r * 0.68], r * 0.4, r, WHITE, 16); g.tube([x + c * r * 0.8, yy + s * r * 0.8, z + ped + r * 0.68], [x + c * r * 1.5, yy + s * r * 1.5, z + ped + r * 0.8], 0.07, 0.05, p.dark, 4); }, rot); }
/** Flat search aerial tilted back, facing `rot`. */
export function panel(y: Yard, x: number, yy: number, z: number, w: number, h: number, tilt = 0.25, rot = 0, col = shade(y.p.steel, 0.62)) { const long = w / h > 1.5; mesh(y, x, yy, z - 0.7, w, h, { rot, col, tilt: Math.abs(tilt), bow: w * (long ? 0.13 : 0.04), cut: long ? 0.35 : 0.06, horn: long, back: 0.25 }); }
export const whip = (y: Yard, x: number, yy: number, z: number, h: number, lean = 0) => y.g.tube([x, yy, z], [x, yy + lean, z + h], 0.07, 0.03, y.p.dark, 4);
/** Bridge windows as a dark band round the front of a tier. */
export const windows = (y: Yard, x0: number, x1: number, hw: number, z: number, h = 0.75) => { const g = y.g; g.box(x1 + 0.02, 0, z, 0.06, hw * 1.85, h, GLASS, GLASS, K.DARK); both((s) => g.box((x0 + x1) / 2, s * (hw + 0.02), z, x1 - x0 - 0.8, 0.06, h, GLASS, GLASS, K.DARK)); for (let i = -3; i <= 3; i++) g.box(x1 + 0.06, i * hw * 0.26, z, 0.05, 0.1, h, y.p.steel, y.p.steel); };
export const pit = (y: Yard, x: number, yy: number, z: number, r: number) => { y.g.cyl(x, yy, z, z + 0.9, r, r, DK, null, K.DARK, 1, 16); y.g.cyl(x, yy, z + 0.9, z + 0.95, r * 0.86, r * 0.86, hex(0x0a0a0b), hex(0x08080a), K.DARK, 1, 16); };
export function heliDeck(y: Yard, x: number, z: number, r: number, col: V3 = WHITE) { const g = y.g; circle(g, x, 0, z, r, 0.25, col); line(g, [x - r * 1.5, 0], [x + r * 1.3, 0], z, 0.22, col); line(g, [x, -r], [x, r], z, 0.18, col); }
export function crt(y: Yard, x: number, yy: number, z: number) { y.g.box(x, yy, z, 1.3, 1.3, 0.9, y.p.steel, shade(y.p.roof, 1.1)); for (let i = 0; i < 6; i++) y.g.tube([x - 0.45 + (i % 3) * 0.45, yy - 0.2, z + 0.8], [x - 0.45 + (i % 3) * 0.45, yy + (i > 2 ? 0.7 : -0.7), z + 1.7], 0.09, 0.09, y.p.dark, 6); }
const boats = (y: Yard, x: number, yy: number, z: number, l = 8) => { y.boat(x, yy, z + 0.3, l, 2.3, true); both((s) => y.g.tube([x + s * l * 0.33, yy * 0.86, z], [x + s * l * 0.33, yy, z + 2.6], 0.14, 0.11, y.p.steel, 5)); };
/** Hull number painted on the deck edge plating. */
export function digits(g: Geo, d: string, x: number, yy: number, z: number, h: number, col: V3) { const w = h * 0.55, t = h * 0.15, seg: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }; [...d].forEach((c, i) => { const cy = yy - (i - (d.length - 1) / 2) * (w + h * 0.24), bar = (dx: number, dy: number, l: number, b: number) => g.box(x + dx, cy + dy, z, l, b, 0.02, col, col, K.CANVAS); for (const s of seg[c]) { if (s === 'a') bar(h / 2 - t / 2, 0, t, w); else if (s === 'd') bar(-h / 2 + t / 2, 0, t, w); else if (s === 'g') bar(0, 0, t, w); else if (s === 'b') bar(h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'c') bar(-h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'e') bar(-h / 4, w / 2 - t / 2, h / 2, t); else bar(h / 4, w / 2 - t / 2, h / 2, t); } }); }

/** Hull number on the side of an island, the right way round from either beam. `at` gives y of the wall at x; its sign is the side. */
export function sideDigits(g: Geo, d: string, x: number, at: (x: number) => number, z: number, h: number, col: V3) {
  const w = h * 0.56, t = h * 0.16, sd = Math.sign(at(x)), seg: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' };
  [...d].forEach((c, i) => { const o = (i - (d.length - 1) / 2) * (w + h * 0.24), bar = (u0: number, u1: number, z0: number, z1: number) => { const P = (u: number, v: number): V3 => { const X = x - sd * (o + u), Y = at(X); return [X, Y + sd * 0.07, z + v]; }; if (sd > 0) g.quad(P(u1, z0), P(u0, z0), P(u0, z1), P(u1, z1), col, K.CANVAS); else g.quad(P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1), col, K.CANVAS); }, a = w / 2, m = h / 2;
    for (const q of seg[c]) { if (q === 'a') bar(-a, a, h - t, h); else if (q === 'd') bar(-a, a, 0, t); else if (q === 'g') bar(0 - a, a, m - t / 2, m + t / 2); else if (q === 'b') bar(a - t, a, m, h); else if (q === 'c') bar(a - t, a, 0, m); else if (q === 'e') bar(-a, -a + t, 0, m); else bar(-a, -a + t, m, h); } });
}
/** Catapult tracks, the pits of their blast deflectors and the sheaves of the arresting wires, from the deck rules. */
export function catapults(g: Geo, id: string) {
  const s = DECKS[id], Z = s.z;
  for (const t of s.launch) { if (!t.cat) continue; const C = Math.cos(t.r), N = Math.sin(t.r), q = (d: number, w: number): P2 => [t.x + C * d - N * w, t.y + N * d + C * w], a = q(4.5, 0), b = q(t.run - 1, 0); line(g, a, b, Z + 0.016, 2.6, hex(0x565b5e)); line(g, a, b, Z + 0.02, 1.3, hex(0x2c2f31)); line(g, a, b, Z + 0.03, 0.22, hex(0x86898a)); line(g, q(-JBD.d - JBD.l / 2, -JBD.w / 2 - 0.2), q(-JBD.d - JBD.l / 2, JBD.w / 2 + 0.2), Z + 0.012, JBD.l + 0.4, DK); }
  const l = s.land, C = Math.cos(l.r), N = Math.sin(l.r); for (const d of s.wires ?? []) for (const k of [1, -1]) g.box(l.x + C * d - N * k * 17.4, l.y + N * d + C * k * 17.4, Z, 1.4, 0.8, 0.15, DK, hex(0x5c6163), K.STEEL, l.r);
}

function nimitz(c: ShipClass) {
  const p = PAINT.usn80, y = new Yard(c, p, hex(0x4e5559), K.DECK), g = y.g, Z = 20, deck = hex(0x43484b), pale = hex(0xb9bcb8);
  y.hull(hex(0x7d868b), BOOT, RED, 0.5, 14, 4); y.tier(-160, 118, 18.5, 18.5, 11, 17.6, { ch: 3, rail: false }); y.tier(118, 146, 14, 9, 12, 17.6, { ch: 2, rail: false });
  // Flight deck outline taken from the deck plan: angled deck to port, four lifts on the edges.
  const out: P2[] = [[-165, -16.5], [-154, -17], [-147, -24], [-120, -26.5], [-118, -33.2], [-91, -35], [-36, -36], [66, -36.8], [90, -18.9], [166, -13.4], [166, 13.4], [92, 20.4], [62, 43.4], [32, 43.6], [12, 39.2], [-93, 41], [-95, 43], [-125, 43.4], [-131, 23.8], [-165, 21]];
  g.prism(out, 17.4, Z, shade(p.steel, 0.9), deck, K.FLIGHT); const under: P2[] = [[-126, 20], [-122, 41], [60, 41.5], [88, 20]]; g.prism(under, 13.5, 17.4, shade(p.steel, 0.8), p.roof, K.STEEL, under.map(([a, b]): P2 => [a, b])); g.prism([[-117, -20], [-117, -31], [64, -34], [86, -19]], 13.5, 17.4, shade(p.steel, 0.8), p.roof);
  // Lifts and catapults where the deck rules have them. Blast deflectors, wires and tractors move, so the deck layer draws those.
  const lift = (x0: number, x1: number, y0: number, y1: number) => { const s = Math.sign(y0); for (const [a, b] of [[[x0, y0], [x1, y0]], [[x0, y0], [x0, y1]], [[x1, y0], [x1 + 2.5, y1 - s * 6]], [[x1 + 2.5, y1 - s * 6], [x1 + 2.5, y1]]] as [P2, P2][]) { line(g, a, b, Z + 0.02, 0.28, DK); line(g, a, b, Z + 0.015, 0.8, hex(0x8b7a35)); } };
  lift(9, 33, -19.2, -36.3); lift(-37.5, -14.5, -18.4, -35.6); lift(-118, -95.5, -17, -34.4); lift(-122, -96.5, 26, 43); catapults(g, c.id);
  const A0: P2 = [-162, -3.4], ang = 0.158, along = (d: number, w: number): P2 => [A0[0] + Math.cos(ang) * d - Math.sin(ang) * w, A0[1] + Math.sin(ang) * d + Math.cos(ang) * w];
  for (let d = 4; d < 222; d += 9) line(g, along(d, 0), along(d + 5, 0), Z + 0.02, 0.5, hex(0xc9a83c)); both((s) => line(g, along(2, s * 12.2), along(228, s * 12.2), Z + 0.02, 0.45, pale)); line(g, along(2, -12.2), along(2, 12.2), Z + 0.02, 0.6, pale); both((s) => line(g, along(0, s * 15.5), along(228, s * 15), Z + 0.018, 0.3, hex(0xb08a30)));
  digits(g, '68', 148, 0, Z + 0.02, 11, pale); for (let x = 70; x < 162; x += 8) line(g, [x, -1.5], [x + 4, -1.4], Z + 0.02, 0.35, pale);
  // Catwalks and sponsons.
  for (let i = 0; i < out.length - 1; i++) { const [a, b] = out[i], [d, e] = out[i + 1]; if (Math.abs(a - d) < 12 || i === 9) continue; const n = Math.hypot(d - a, e - b), nx = (e - b) / n, ny = -(d - a) / n; g.prism([[a, b], [d, e], [d + nx * 1.6, e + ny * 1.6], [a + nx * 1.6, b + ny * 1.6]], 18, 18.3, p.steel, p.roof, K.GRATE); g.prism([[a + nx * 1.5, b + ny * 1.5], [d + nx * 1.5, e + ny * 1.5], [d + nx * 1.65, e + ny * 1.65], [a + nx * 1.65, b + ny * 1.65]], 18.3, 19.2, p.steel, shade(p.steel, 1.2)); }
  for (const m of c.mounts) { g.cyl(m.x, m.y, m.z - 0.8, m.z, m.w === 'ssparrow' ? 4.4 : 2.8, m.w === 'ssparrow' ? 3.6 : 2.8, p.steel, p.roof, K.DECK); g.box(m.x, m.y * 0.86, m.z - 1.4, 6, Math.abs(m.y) * 0.3, 1.3, p.steel, p.roof); if (m.w === 'ssparrow') dish(y, m.x + 5.4, m.y * 1.01, m.z - 0.6, 0.9, -Math.sign(-m.y) * 1.2); }
  // Island, with the separate mast behind it.
  y.offset(-27.5, () => {
    const g = y.g;
    y.tier(-70, -45.5, 5, 4.4, Z, 27, { ch: 1 }); y.tier(-70.5, -45, 5.6, 5, 27, 30.5, { ch: 1.2 }); y.tier(-66, -44.5, 5.8, 5.6, 30.5, 33.6, { ch: 1.2 }); windows(y, -58, -44.6, 5.5, 32); y.tier(-64, -44.8, 5.4, 5.2, 33.6, 36.8, { ch: 1.2 }); windows(y, -57, -44.9, 5.1, 35); glaze(y, slab(-64, -44.7, 5.5, 5.3, 1.2), 35.4, -61, 0.95, 1.25); glaze(y, slab(-66, -44.4, 5.9, 5.7, 1.2), 32.2, -57, 0.9, 1.25); g.box(-69, 6, 33, 5, 3.4, 3.4, p.steel, p.roof); g.box(-69.2, 7.75, 34.6, 4.4, 0.08, 1.2, GLASS, GLASS, K.DARK);
    both((s) => sideDigits(g, '68', -57.4, (x) => s * (5 - (0.6 * (x + 70)) / 24.5), 21.5, 4.8, WHITE)); panel(y, -50, -2.2, 38.5, 5, 5.4, 0.25, 0.4); g.tube([-59, 0, 36.8], [-59, 0, 60], 0.6, 0.25, p.steel, 8); both((s) => g.tube([-63, s * 2.6, 36.8], [-59, 0, 48], 0.32, 0.26, p.steel, 6)); y.mast(-59, 50, 62, [[53, 5.6], [57, 4]], 0); g.box(-58, 0, 46, 4, 5, 0.3, p.steel, p.roof, K.GRATE); panel(y, -56.6, 0, 47, 4.2, 2, 0.2, -0.3); both((s) => { dome(g, -66, s * 3.4, 36.8, 1.2, 1.4, WHITE); whip(y, -46, s * 4.8, 36.8, 9); g.box(-53, s * 4.4, 36.8, 2.2, 1.2, 1.6, p.steel, p.roof); });
    lattice(y, -80.5, 0, Z, 40, 1.9, 1.0, 5); panel(y, -80.5, 0, 41, 12.5, 4.6, 0.12, 0.9); g.tube([-80.5, 0, 46], [-80.5, 0, 50], 0.16, 0.08, p.steel, 5); y.flag('USA', -64, 52, 3.4);
  });
  return y;
}

function longbeach(c: ShipClass) {
  const p = PAINT.usn80, y = new Yard(c, p, hex(0x535b60), K.DECK), g = y.g;
  y.hull(hex(0x7f888d), BOOT, RED, 0.4, 7, 3); y.rails(-106, 106, 2.3); mountsBase(y, (w) => (w === 'phalanx' ? -1.7 : w === 'sm2er' ? -2.3 : 0));
  y.tier(43, 75, 6.6, 4.4, 6.3, 9.9, { ch: 1.6 }); y.tier(33, 48, 6.4, 5.4, 6.3, 12.4, { ch: 1.4 }); y.tier(33, 41, 4.4, 4.2, 12.4, 14.8, { ch: 1 }); dish(y, 37, 0, 14.8, 1.8, 0, 4.2); dish(y, 43.6, 0, 12.4, 1.8, 0, 3.4);
  // The block bridge.
  y.tier(1, 34, 8.4, 6.6, 6.3, 9.6, { ch: 1.4 }); y.tier(-1, 28, 6.6, 6.4, 9.6, 14.2, { ch: 1.2 }); g.prism([[4.4, -5.6], [22.6, -5.6], [22.6, 5.6], [4.4, 5.6]], 14.2, 18, p.steel, p.roof); g.prism([[3.6, -7.6], [23.4, -7.6], [23.4, 7.6], [3.6, 7.6]], 18, 29.4, shade(p.steel, 1.04), p.roof, K.STEEL); y.tier(16, 25.4, 8.6, 7.8, 17, 19.6, { ch: 1 }); windows(y, 18, 25.3, 7.8, 18.2); both((s) => { g.box(13.5, s * 7.65, 20.2, 17.6, 0.12, 8.2, shade(p.steel, 0.93), p.roof); g.box(8.6, s * 7.72, 20.6, 7.6, 0.1, 7.2, shade(p.steel, 1.1), p.roof); }); g.box(23.46, 0, 20.4, 0.12, 13.4, 7.8, shade(p.steel, 0.92), p.roof);
  y.coam([[3.6, -7.6], [23.4, -7.6], [23.4, 7.6], [3.6, 7.6]], 29.4, 1); y.tier(6, 20.6, 4.4, 4.2, 29.4, 32, { ch: 1 }); dish(y, 18.8, 0, 32, 1.7, 0, 3); dish(y, 13, 0, 32, 1.7, 0, 5.4); lattice(y, 8.4, 0, 32, 46, 1.7, 0.9, 3); panel(y, 8.8, 0, 47, 5, 5.2, 0.3); y.mast(6.6, 42, 56, [[45, 4.4], [51, 2.6]], 0);
  // Low midships run, ASROC, then the after group.
  y.tier(-40, 0, 7.4, 7.4, 6.3, 9.8, { ch: 1.6 }); y.tier(-66, -40, 7.6, 7.8, 6.3, 10.2, { ch: 1.6 }); y.tier(-62, -40, 5.2, 5.6, 10.2, 14.3, { ch: 1.4 }); y.tier(-52, -41, 3.6, 3.6, 14.3, 18.6, { ch: 1 }); lattice(y, -45, 0, 18.6, 31, 1.7, 0.9, 3); panel(y, -44.6, 0, 32, 7.4, 4.3, 0.2, 0.5); y.mast(-46.4, 26, 40, [[31, 3.4]], 0); g.box(-9.5, 0, 9.8, 1.4, 1.4, 6.5, p.steel, p.roof);
  both((s) => { boats(y, 10, s * 9.2, 6.4, 9); boats(y, -24, s * 5, 9.8, 8); boats(y, -49, s * 8.8, 6.4, 7.5); crt(y, -31, s * 5.6, 9.8); crt(y, 28.6, s * 5.2, 9.6); dome(g, -34, s * 3.4, 9.8, 1, 1.2, WHITE); g.box(2, s * 8.4, 9.6, 1.8, 1.4, 2.4, p.steel, p.roof); whip(y, 48, s * 4.8, 12.4, 11); whip(y, -38, s * 6.2, 9.8, 11); y.raft(30, s * 7.4, 9.8); for (let i = 0; i < 6; i++) g.tube([-13 + i * 1.8, s * 6.6, 10.3], [-11.9 + i * 1.8, s * 6.6, 10.3], 0.4, 0.4, WHITE, 10); });
  heliDeck(y, -94, 6.36, 6); digits(g, '9', 101, 0, 9.62, 3, WHITE); y.anchors(88, 100, 1.2, 1.6, 0.8); y.breakwater(86, 4, 1);
  y.clutter(-104, 104, 46, [[79, 0, 9], [52, 0, 12], [15, 0, 32], [-30, 0, 34], [-94, 0, 11], [-80, 4, 6], [-80, -4, 6], [-69, 4, 6], [-69, -4, 6], [94, 0, 7]]); y.flag('USA', -47.4, 36, 2.8); return y;
}


export const masts = (y: Yard, list: [number, number, number, number][], z: number) => { for (const [x, yy, r, h] of list) { y.g.tube([x, yy, z], [x, yy, z + h], r, r * 0.75, shade(y.p.steel, 1.35), 9); y.g.tube([x, yy, z + h], [x, yy, z + h + 0.5], r * 0.6, r * 0.45, y.p.dark, 7); } };
const SOVDECK = hex(0x74483c);
function nanuchka(c: ShipClass) {
  const p = PAINT.ussr, y = new Yard(c, p, SOVDECK, K.DECK), g = y.g;
  y.hull(hex(0x8697a0), BOOT, RED, 0.15, 3.6, 0.6); y.rails(-29, 28, 1.8); mountsBase(y, (w) => (w === 'san4' ? -2.4 : w === 'ru57t' ? -2 : 0));
  y.tier(-20, 14, 3.1, 2.6, 2.9, 5.2, { ch: 0.7 }); y.tier(-4.6, 13.2, 2.8, 2.2, 5.2, 7.5, { ch: 0.8 }); windows(y, 7, 13.1, 2.2, 6.1, 0.65); y.tier(-3.4, 6.4, 2.1, 1.9, 7.5, 9.6, { ch: 0.6 }); g.cyl(0.9, 0, 9.4, 10.4, 1.5, 1.5, p.steel, p.roof); dome(g, 0.9, 0, 10.4, 1.65, 3.6, shade(WHITE, 1.04), 22); g.cyl(5.4, 0, 7.5, 9.4, 0.9, 0.85, p.steel, p.roof); dish(y, 5.4, 0, 9.2, 0.95, 0, 0.6);
  lattice(y, -3.2, 0, 7.5, 17, 1, 0.45, 5); y.mast(-3.2, 16, 21, [[17.4, 2.2], [13.6, 2.6]], 0); g.box(-2.4, 0, 18.3, 0.4, 3, 0.5, WHITE, WHITE, K.CANVAS); both((s) => { panel(y, -3.8, s * 1.8, 14.2, 1.8, 0.9, 0.2, 0.3 * s); dome(g, -7.6, s * 1.6, 5.2, 0.55, 0.7, WHITE); });
  g.cyl(-18.4, 0, 5.2, 7.2, 0.8, 0.7, p.steel, p.roof); g.cyl(-18.4, 0, 7.2, 8.4, 0.95, 0.95, WHITE, WHITE, K.CANVAS, 0.85); g.box(-11.4, 0, 5.2, 5.4, 3.4, 0.9, p.steel, shade(p.roof, 0.9)); for (const x of [-13, -11.4, -9.8]) g.box(x, 0, 6.1, 0.9, 2.8, 0.1, DK, DK, K.GRATE); both((s) => { crt(y, -16.4, s * 2.2, 5.2); y.raft(-8.6, s * 4.4, 3); y.raft(-13, s * 4.4, 3); whip(y, -10, s * 2.6, 5.2, 8); whip(y, 11, s * 1.7, 7.5, 7); for (const x of [-24, -18, -12]) g.tube([x, s * 5.6, 1.1], [x, s * 5.9, 1.05], 0.35, 0.35, DK, 10, K.DARK); }); boats(y, -14.6, 4.2, 3, 4.6); y.light(8, 1.6, 7.5);
  y.anchors(21, 25.5, 0.7, 0.9, 0.45); y.clutter(-28, 26, 16, [[18.2, 0, 4], [5.6, 4.3, 7], [5.6, -4.3, 7], [-4, 0, 17], [-24.2, 0, 4]]); y.flag('USSR', -4.6, 15.6, 1.3); return y;
}


type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
export const FLEET_MOD: Record<string, Entry> = {
  nimitz: { f: nimitz, paint: 'usn80', funnels: [] }, longbeach: { f: longbeach, paint: 'usn80', funnels: [] },
  sovremennyy: { f: sovremennyy, paint: 'ussr', funnels: [[-13.8, 0, 17.4]] },
  udaloy: { f: udaloy, paint: 'ussr', funnels: [[-0.8, 2.7, 17.6], [-0.8, -2.7, 17.6], [-21.3, 2.7, 16.6], [-21.3, -2.7, 16.6]] }, nanuchka: { f: nanuchka, paint: 'ussr', funnels: [[-27, 0, 1.2]] },
};
