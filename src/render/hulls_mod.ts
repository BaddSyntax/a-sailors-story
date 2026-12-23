import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import type { ShipClass } from '../sim/ships.ts';
import { SUBS } from '../sim/ships_mod.ts';
import { Yard, mountsBase } from './yard.ts';
import { plane } from './planes.ts';

const BOOT = hex(0x1b1d1f), RED = hex(0x6a3029), WHITE = hex(0xc3c7c5), DK = hex(0x17191b), GLASS = hex(0x27343b);
const both = (f: (s: number) => void) => { f(1); f(-1); };
const flat = (pts: P2[], z: number): V3[] => pts.map(([a, b]) => [a, b, z]);
/** Painted line on a deck. */
const line = (g: Geo, a: P2, b: P2, z: number, w: number, col: V3 = WHITE) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w / 2, ny = (dx / l) * w / 2; const [p, q, r, s] = flat([[a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny], [a[0] + nx, a[1] + ny]], z); g.quad(p, q, r, s, col, K.CANVAS); };
const circle = (g: Geo, x: number, y: number, z: number, r: number, w: number, col: V3 = WHITE) => { for (let i = 0; i < 36; i++) { const a = (i / 36) * 6.2832, b = ((i + 1) / 36) * 6.2832, q = (t: number, k: number): V3 => [x + Math.cos(t) * k, y + Math.sin(t) * k, z]; g.quad(q(a, r - w), q(a, r), q(b, r), q(b, r - w), col, K.CANVAS); } };
/** Open lattice tower with cross-bracing, tapering from half-width w0 to w1. */
function lattice(y: Yard, x: number, yy: number, z0: number, z1: number, w0: number, w1: number, n = 4, lean = 0, col = shade(y.p.steel, 0.95)) {
  const g = y.g, at = (k: number, sx: number, sy: number): V3 => { const w = w0 + (w1 - w0) * k; return [x + lean * k + sx * w, yy + sy * w, z0 + (z1 - z0) * k]; }, C = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (const [a, b] of C) g.tube(at(0, a, b), at(1, a, b), 0.16, 0.13, col, 5, K.STEEL, false);
  for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const [a, b] = C[j], [c, d] = C[(j + 1) % 4], k = i / n, l = (i + 1) / n; g.tube(at(k, a, b), at(l, c, d), 0.07, 0.07, col, 4, K.STEEL, false); g.tube(at(l, a, b), at(l, c, d), 0.08, 0.08, col, 4, K.STEEL, false); }
  g.box(x + lean, yy, z1, w1 * 2.6, w1 * 2.6, 0.2, col, shade(col, 1.1), K.GRATE);
}
/** Enclosed tapering mast. */
const tower = (y: Yard, x: number, yy: number, z0: number, z1: number, a0: number, b0: number, a1: number, b1: number) => { const q = (a: number, b: number): P2[] => [[x - a, yy - b], [x + a, yy - b], [x + a, yy + b], [x - a, yy + b]]; y.g.prism(q(a0, b0), z0, z1, y.p.steel, y.p.roof, K.STEEL, q(a1, b1)); };
/** Tracking radar on a pedestal: dish facing along `rot`. */
function dish(y: Yard, x: number, yy: number, z: number, r: number, rot = 0, ped = 1.2) { const g = y.g, p = y.p, c = Math.cos(rot), s = Math.sin(rot); g.cyl(x, yy, z, z + ped, r * 0.45, r * 0.38, p.steel, p.roof); g.box(x, yy, z + ped, r * 0.8, r * 1.1, r * 0.8, p.steel, shade(p.roof, 1.2), K.STEEL, rot); g.tube([x + c * r * 0.35, yy + s * r * 0.35, z + ped + r * 0.6], [x + c * r * 0.8, yy + s * r * 0.8, z + ped + r * 0.68], r * 0.4, r, WHITE, 16); g.tube([x + c * r * 0.8, yy + s * r * 0.8, z + ped + r * 0.68], [x + c * r * 1.5, yy + s * r * 1.5, z + ped + r * 0.8], 0.07, 0.05, p.dark, 4); }
/** Flat search aerial tilted back, facing `rot`. */
function panel(y: Yard, x: number, yy: number, z: number, w: number, h: number, tilt = 0.25, rot = 0, col = shade(y.p.steel, 0.85)) { const g = y.g, c = Math.cos(rot), s = Math.sin(rot), q = (u: number, v: number, d: number): V3 => { const X = -v * h * tilt + d; return [x + X * c - u * w / 2 * s, yy + X * s + u * w / 2 * c, z + v * h]; }; g.cyl(x, yy, z - 0.7, z + 0.2, 0.3, 0.3, y.p.steel); g.quad(q(-1, 0, 0), q(1, 0, 0), q(1, 1, 0), q(-1, 1, 0), col, K.GRATE); g.quad(q(1, 0, -0.35), q(-1, 0, -0.35), q(-1, 1, -0.35), q(1, 1, -0.35), shade(col, 0.8), K.GRATE); g.quad(q(-1, 1, 0), q(1, 1, 0), q(1, 1, -0.35), q(-1, 1, -0.35), shade(col, 1.35), K.STEEL); }
const whip = (y: Yard, x: number, yy: number, z: number, h: number, lean = 0) => y.g.tube([x, yy, z], [x, yy + lean, z + h], 0.07, 0.03, y.p.dark, 4);
/** Bridge windows as a dark band round the front of a tier. */
const windows = (y: Yard, x0: number, x1: number, hw: number, z: number, h = 0.75) => { const g = y.g; g.box(x1 + 0.02, 0, z, 0.06, hw * 1.85, h, GLASS, GLASS, K.DARK); both((s) => g.box((x0 + x1) / 2, s * (hw + 0.02), z, x1 - x0 - 0.8, 0.06, h, GLASS, GLASS, K.DARK)); for (let i = -3; i <= 3; i++) g.box(x1 + 0.06, i * hw * 0.26, z, 0.05, 0.1, h, y.p.steel, y.p.steel); };
const pit = (y: Yard, x: number, yy: number, z: number, r: number) => { y.g.cyl(x, yy, z, z + 0.9, r, r, DK, null, K.DARK, 1, 16); y.g.cyl(x, yy, z + 0.9, z + 0.95, r * 0.86, r * 0.86, hex(0x0a0a0b), hex(0x08080a), K.DARK, 1, 16); };
function heliDeck(y: Yard, x: number, z: number, r: number, col: V3 = WHITE) { const g = y.g; circle(g, x, 0, z, r, 0.25, col); line(g, [x - r * 1.5, 0], [x + r * 1.3, 0], z, 0.22, col); line(g, [x, -r], [x, r], z, 0.18, col); }
function crt(y: Yard, x: number, yy: number, z: number) { y.g.box(x, yy, z, 1.3, 1.3, 0.9, y.p.steel, shade(y.p.roof, 1.1)); for (let i = 0; i < 6; i++) y.g.tube([x - 0.45 + (i % 3) * 0.45, yy - 0.2, z + 0.8], [x - 0.45 + (i % 3) * 0.45, yy + (i > 2 ? 0.7 : -0.7), z + 1.7], 0.09, 0.09, y.p.dark, 6); }
const boats = (y: Yard, x: number, yy: number, z: number, l = 8) => { y.boat(x, yy, z + 0.3, l, 2.3, true); both((s) => y.g.tube([x + s * l * 0.33, yy * 0.86, z], [x + s * l * 0.33, yy, z + 2.6], 0.14, 0.11, y.p.steel, 5)); };
/** Hull number painted on the deck edge plating. */
function digits(g: Geo, d: string, x: number, yy: number, z: number, h: number, col: V3) { const w = h * 0.55, t = h * 0.15, seg: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }; [...d].forEach((c, i) => { const cy = yy - (i - (d.length - 1) / 2) * (w + h * 0.24), bar = (dx: number, dy: number, l: number, b: number) => g.box(x + dx, cy + dy, z, l, b, 0.02, col, col, K.CANVAS); for (const s of seg[c]) { if (s === 'a') bar(h / 2 - t / 2, 0, t, w); else if (s === 'd') bar(-h / 2 + t / 2, 0, t, w); else if (s === 'g') bar(0, 0, t, w); else if (s === 'b') bar(h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'c') bar(-h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'e') bar(-h / 4, w / 2 - t / 2, h / 2, t); else bar(h / 4, w / 2 - t / 2, h / 2, t); } }); }

function iowa84(c: ShipClass) {
  const p = PAINT.usn80, y = new Yard(c, p, hex(0x8a7c66), K.TEAK), g = y.g;
  y.deckAt = (x) => (x > 107 ? [shade(p.roof, 1), K.DECK] : [y.deck, y.deckKind]); y.hull(hex(0x7f888d), BOOT, RED, 0.9, 6.5, 2.5, 1.8, [3.2, 2.6]); y.rails(-132, 130, 2.6); mountsBase(y, (w) => (w === 'us16_50' ? -5.7 : w === 'us5_38t' ? -2.2 : w === 'phalanx' ? -1.6 : 0));
  y.tier(-56, 31, 9.6, 8.2, 6.4, 9.4, { ch: 2.5 }); y.tier(-37, 16, 14.2, 14.2, 6.4, 9.4, { ch: 3 }); y.tier(-54, 28, 7.6, 7.2, 9.4, 12.2, { ch: 2 }); y.tier(-26, 6, 12.2, 11.9, 9.4, 12.2, { ch: 2 });
  y.tier(-36, 26, 5.6, 6, 12.2, 15.0, { ch: 2 }); y.tier(-34, -22, 10.6, 10.6, 12.2, 15, { ch: 1.5 }); y.tier(-10, 20, 5, 5, 15, 17.6, { ch: 1.6 });
  g.cyl(23, 0, 9, 21, 2.9, 2.7, p.steel, p.roof, K.STEEL, 1, 24); y.tier(12, 27.5, 8.4, 6, 17.6, 20.4, { ch: 2.6 }); windows(y, 17, 27.4, 5.6, 18.9); y.tier(3, 14.5, 5, 4.4, 17.6, 25, { ch: 1.2 }); y.tier(4, 13.5, 5.2, 4.6, 25, 25.6, { ch: 1.4, rail: false }); y.coam([[4, -5.2], [13.5, -4.6], [13.5, 4.6], [4, 5.2]], 25.6, 0.9);
  g.cyl(8.4, 0, 25, 32, 2.6, 2.6, p.steel, p.roof, K.STEEL, 0.85, 20); y.director(8.4, 0, 31.4, 35.4, 2.4, 4.1, true);
  y.funnel(-4.2, 12, 28, 4.6, 3.3, 1.2, 1.6); y.funnel(-29.5, 12, 26, 4.6, 3.3, 1.2, 1.6);
  // The heavy 1980s foremast and its big SPS-49 aerial, tripod aft for the electronic gear.
  g.tube([1.2, 0, 25], [1.2, 0, 50], 0.5, 0.2, p.steel, 8); both((s) => g.tube([5, s * 2.6, 25], [1.2, 0, 41], 0.3, 0.24, p.steel, 6)); y.mast(1.2, 40, 50, [[43, 5.2], [47, 3]], 0); panel(y, 3.2, 0, 42, 7.3, 4.3, 0.2); g.box(1.6, 0, 41, 4.4, 4, 0.25, p.steel, p.roof, K.GRATE); y.mast(-34.6, 14, 34, [[30, 3]], 2);
  y.director(18, 0, 20.4, 25.4, 1.9, 2.4, true); y.director(-46, 0, 12.2, 18.6, 1.9, 2.4, true); both((s) => y.director(-10, s * 8.3, 12.2, 19.6, 1.9, 2.2, true));
  g.cyl(-43.5, 0, 12.2, 21.5, 3.6, 3.6, p.steel, p.roof, K.STEEL, 0.55, 20); y.director(-43.5, 0, 21, 25, 2.2, 4, true);
  both((s) => { dome(g, 6, s * 6.4, 21, 1.1, 1.3, WHITE); g.box(3, s * 6.2, 17.6, 2.4, 1.6, 3.2, p.steel, p.roof); g.box(10, s * 6, 21, 1.6, 1.4, 2, p.steel, shade(p.roof, 1.2)); crt(y, -4, s * 10.4, 12.2); crt(y, -7, s * 10.4, 12.2); boats(y, 21, s * 9.6, 9.4, 9); for (let i = 0; i < 5; i++) g.tube([-34 + i * 1.6, s * 9.9, 9.9], [-33 + i * 1.6, s * 9.9, 9.9], 0.42, 0.42, WHITE, 10); whip(y, 26, s * 5, 20.4, 10); });
  // Helicopter spot on the fantail, where the catapults stood.
  heliDeck(y, -112, 6.5, 7, hex(0xc9c6ba)); g.cyl(-133.3, 0, 6.3, 10.5, 0.6, 0.6, p.steel); g.tube([-133.3, 0, 10.3], [-127, 0, 13], 0.3, 0.14, p.steel, 6);
  y.iowaBow(true); digits(g, '61', 126, 0, 11.35, 3, WHITE);
  y.clutter(-128, 128, 80, [[59.5, 0, 22], [39, 0, 20], [-64, 0, 22], [-20, 0, 46], [15, 0, 24], [-112, 0, 14], [111, 0, 9], [-128, 0, 5]]); y.flag('USA', -33.6, 31, 3.2); return y;
}

function nimitz(c: ShipClass) {
  const p = PAINT.usn80, y = new Yard(c, p, hex(0x4e5559), K.DECK), g = y.g, Z = 20, deck = hex(0x43484b), pale = hex(0xb9bcb8);
  y.hull(hex(0x7d868b), BOOT, RED, 0.5, 14, 4); y.tier(-160, 118, 18.5, 18.5, 11, 17.6, { ch: 3, rail: false }); y.tier(118, 146, 14, 9, 12, 17.6, { ch: 2, rail: false });
  // Flight deck outline taken from the deck plan: angled deck to port, four lifts on the edges.
  const out: P2[] = [[-165, -16.5], [-154, -17], [-147, -24], [-120, -26.5], [-118, -33.2], [-91, -35], [-36, -36], [66, -36.8], [90, -18.9], [166, -13.4], [166, 13.4], [92, 20.4], [62, 43.4], [32, 43.6], [12, 39.2], [-93, 41], [-95, 43], [-125, 43.4], [-131, 23.8], [-165, 21]];
  g.prism(out, 17.4, Z, shade(p.steel, 0.9), deck, K.FLIGHT); const under: P2[] = [[-126, 20], [-122, 41], [60, 41.5], [88, 20]]; g.prism(under, 13.5, 17.4, shade(p.steel, 0.8), p.roof, K.STEEL, under.map(([a, b]): P2 => [a, b])); g.prism([[-117, -20], [-117, -31], [64, -34], [86, -19]], 13.5, 17.4, shade(p.steel, 0.8), p.roof);
  // Lifts, catapults, jet-blast deflectors, wires.
  const lift = (x0: number, x1: number, y0: number, y1: number) => { const s = Math.sign(y0); for (const [a, b] of [[[x0, y0], [x1, y0]], [[x0, y0], [x0, y1]], [[x1, y0], [x1 + 2.5, y1 - s * 6]], [[x1 + 2.5, y1 - s * 6], [x1 + 2.5, y1]]] as [P2, P2][]) { line(g, a, b, Z + 0.02, 0.28, DK); line(g, a, b, Z + 0.015, 0.8, hex(0x8b7a35)); } };
  lift(12, 36, -19.2, -36.3); lift(-35, -12, -18.4, -35.6); lift(-117, -92, -17, -34.4); lift(-122, -97, 26, 43);
  const cats: [P2, P2][] = [[[60, -15.8], [164, -8.2]], [[55, 5.8], [160, 7.7]], [[-37, 24.6], [66, 31.4]], [[-58, 36.4], [48, 34.8]]];
  cats.forEach(([a, b], i) => { line(g, a, b, Z + 0.02, 1.3, hex(0x2c2f31)); line(g, a, b, Z + 0.03, 0.22, hex(0x86898a)); const dx = (b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), dy = (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]); line(g, a, b, Z + 0.016, 2.6, hex(0x565b5e)); const q = (d: number, w: number): P2 => [a[0] - dx * d - dy * w, a[1] - dy * d + dx * w]; const J = [q(20, -5.4), q(16.4, -5.4), q(16.4, 5.4), q(20, 5.4)]; g.prism(J, Z, Z + 0.05, DK, hex(0x5f6365)); if (i === 0) { const [P, Q, R, S] = [...flat([J[1], J[2]], Z + 0.1), ...flat([q(18.6, 5.4), q(18.6, -5.4)], Z + 3.4)]; g.quad(P, Q, R, S, hex(0x7d8284), K.GRATE); } });
  const A0: P2 = [-162, -3.4], ang = 0.158, along = (d: number, w: number): P2 => [A0[0] + Math.cos(ang) * d - Math.sin(ang) * w, A0[1] + Math.sin(ang) * d + Math.cos(ang) * w];
  for (let d = 4; d < 222; d += 9) line(g, along(d, 0), along(d + 5, 0), Z + 0.02, 0.5, hex(0xc9a83c)); both((s) => line(g, along(2, s * 12.2), along(228, s * 12.2), Z + 0.02, 0.45, pale)); line(g, along(2, -12.2), along(2, 12.2), Z + 0.02, 0.6, pale); both((s) => line(g, along(0, s * 15.5), along(228, s * 15), Z + 0.018, 0.3, hex(0xb08a30)));
  for (let i = 0; i < 4; i++) { const d = 44 + i * 12.5; line(g, along(d, -17), along(d, 17), Z + 0.05, 0.12, hex(0x16181a)); both((s) => { const e = along(d, s * 17.4); g.box(e[0], e[1], Z, 1.4, 0.8, 0.15, DK, hex(0x5c6163)); }); }
  digits(g, '68', 148, 0, Z + 0.02, 11, pale); for (let x = 70; x < 162; x += 8) line(g, [x, -1.5], [x + 4, -1.4], Z + 0.02, 0.35, pale);
  // Catwalks and sponsons.
  for (let i = 0; i < out.length - 1; i++) { const [a, b] = out[i], [d, e] = out[i + 1]; if (Math.abs(a - d) < 12 || i === 9) continue; const n = Math.hypot(d - a, e - b), nx = (e - b) / n, ny = -(d - a) / n; g.prism([[a, b], [d, e], [d + nx * 1.6, e + ny * 1.6], [a + nx * 1.6, b + ny * 1.6]], 18, 18.3, p.steel, p.roof, K.GRATE); g.prism([[a + nx * 1.5, b + ny * 1.5], [d + nx * 1.5, e + ny * 1.5], [d + nx * 1.65, e + ny * 1.65], [a + nx * 1.65, b + ny * 1.65]], 18.3, 19.2, p.steel, shade(p.steel, 1.2)); }
  for (const m of c.mounts) { g.cyl(m.x, m.y, m.z - 0.8, m.z, m.w === 'ssparrow' ? 4.4 : 2.8, m.w === 'ssparrow' ? 3.6 : 2.8, p.steel, p.roof, K.DECK); g.box(m.x, m.y * 0.86, m.z - 1.4, 6, Math.abs(m.y) * 0.3, 1.3, p.steel, p.roof); if (m.w === 'ssparrow') dish(y, m.x + 5.4, m.y * 1.01, m.z - 0.6, 0.9, -Math.sign(-m.y) * 1.2); }
  // Island, with the separate mast behind it.
  y.offset(-27.5, () => {
    y.tier(-70, -45.5, 5, 4.4, Z, 27, { ch: 1 }); y.tier(-70.5, -45, 5.6, 5, 27, 30.5, { ch: 1.2 }); y.tier(-66, -44.5, 5.8, 5.6, 30.5, 33.6, { ch: 1.2 }); windows(y, -58, -44.6, 5.5, 32); y.tier(-64, -44.8, 5.4, 5.2, 33.6, 36.8, { ch: 1.2 }); windows(y, -57, -44.9, 5.1, 35); g.box(-69, 6, 33, 5, 3.4, 3.4, p.steel, p.roof); g.box(-69.2, 7.75, 34.6, 4.4, 0.08, 1.2, GLASS, GLASS, K.DARK);
    digits(g, '68', -56, 0, 36.85, 6, WHITE); panel(y, -50, -2.2, 38.5, 5, 5.4, 0.25, 0.4); g.tube([-59, 0, 36.8], [-59, 0, 60], 0.6, 0.25, p.steel, 8); both((s) => g.tube([-63, s * 2.6, 36.8], [-59, 0, 48], 0.32, 0.26, p.steel, 6)); y.mast(-59, 50, 62, [[53, 5.6], [57, 4]], 0); g.box(-58, 0, 46, 4, 5, 0.3, p.steel, p.roof, K.GRATE); panel(y, -56.6, 0, 47, 4.2, 2, 0.2, -0.3); both((s) => { dome(g, -66, s * 3.4, 36.8, 1.2, 1.4, WHITE); whip(y, -46, s * 4.8, 36.8, 9); g.box(-53, s * 4.4, 36.8, 2.2, 1.2, 1.6, p.steel, p.roof); });
    lattice(y, -80.5, 0, Z, 40, 1.9, 1.0, 5); panel(y, -80.5, 0, 41, 12.5, 4.6, 0.12, 0.9); g.tube([-80.5, 0, 46], [-80.5, 0, 50], 0.16, 0.08, p.steel, 5); y.flag('USA', -64, 52, 3.4);
  });
  // Deck park.
  const put = (id: string, x: number, yy: number, rot: number, st: 'parked' | 'folded' = 'folded') => { g.add(plane(id, st), x, yy, Z + 2.1, rot); g.tube([x + Math.cos(rot) * 4.6, yy + Math.sin(rot) * 4.6, Z], [x + Math.cos(rot) * 4.6, yy + Math.sin(rot) * 4.6, Z + 1.6], 0.22, 0.12, p.dark, 5); both((s) => g.tube([x - Math.cos(rot) * 1.5 - Math.sin(rot) * s * 1.9, yy - Math.sin(rot) * 1.5 + Math.cos(rot) * s * 1.9, Z], [x - Math.cos(rot) * 1.5 - Math.sin(rot) * s * 1.6, yy - Math.sin(rot) * 1.5 + Math.cos(rot) * s * 1.6, Z + 1.5], 0.4, 0.2, p.dark, 6)); };
  for (let i = 0; i < 7; i++) put(i % 3 === 2 ? 'a6' : 'a7', 74 + i * 9.4, -13.4 + i * 0.62 + (i > 5 ? 0.6 : 0), 1.0); for (let i = 0; i < 5; i++) put('f14', 44 - i * 13.5 - (i > 1 ? 4 : 0), -27.5, 1.95); for (let i = 0; i < 3; i++) put('f14', -96 - i * 13, -25.8 + i * 1.4, 1.15);
  for (let i = 0; i < 4; i++) put(i < 2 ? 'a6' : 's3', -128 - i * 9.6, -14.5 + (i > 2 ? 2 : 0), 0.95); put('e2', -79, -13.5, 0.2); put('ea6', -10, -24.5, 1.9); put('a7', 2, -25, 1.9); put('sh3', -42, -17, 0.15, 'parked'); for (let i = 0; i < 4; i++) put('a7', 82 + i * 9.2, 16.2 - i * 0.7, -1.05); put('f14', 40, 5.4, 0.018, 'parked');
  for (const [x, yy, r] of [[-30, -16, 0.2], [28, -17, 1.2], [52, -4, 0.4], [-68, -17.5, 0], [8, -14.5, -0.5]]) { g.box(x, yy, Z, 3.4, 1.7, 0.9, hex(0x9a8432), hex(0xc7a93d), K.CANVAS, r); g.box(x - 0.8, yy, Z + 0.9, 0.8, 1.2, 0.5, DK, hex(0x4a4a44), K.CANVAS, r); }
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

function spruance(c: ShipClass) {
  const p = PAINT.usn80, y = new Yard(c, p, hex(0x535b60), K.DECK), g = y.g;
  y.hull(hex(0x808a8f), BOOT, RED, 0.3, 7, 0.8); y.rails(-84, 84, 2.1); mountsBase(y, (w) => (w === 'us5_54' ? -2 : w === 'phalanx' ? -1.5 : w === 'ssparrow' ? -2.2 : 0));
  // Main block, broken amidships by the boat deck between the two offset stacks.
  y.tier(8, 35, 6.6, 5.6, 7.2, 12.8, { ch: 1 }); y.tier(8, 34, 6.2, 5.2, 12.8, 15.8, { ch: 1 }); windows(y, 25, 34, 5.2, 14.3); y.tier(24.5, 33, 5, 4.4, 15.8, 16.2, { ch: 0.8 }); y.tier(-8, 8, 5.6, 6, 7.2, 10.2, { ch: 0.8 }); y.tier(-29, -8, 6.6, 6.6, 7.2, 12.8, { ch: 1 }); y.tier(-29, -13, 6.2, 6.2, 12.8, 15.8, { ch: 1 }); y.tier(-51, -29, 7.4, 7.2, 7.2, 9.5, { ch: 0.8 }); y.tier(-33, -29, 6.6, 6.6, 9.5, 14.8, { ch: 0.5 });
  g.box(-33.05, 0, 9.6, 0.1, 10.6, 4.6, shade(p.roof, 1.3), p.roof); for (let i = 0; i < 6; i++) g.box(-33.1, 0, 9.9 + i * 0.75, 0.1, 10.4, 0.1, DK, DK);
  const stack = (x: number, yy: number) => { const q = (a: number, b: number): P2[] => [[x - a, yy - b], [x + a, yy - b], [x + a, yy + b], [x - a, yy + b]]; g.prism(q(4.6, 2.6), 15.7, 19.6, p.steel, shade(p.roof, 0.6), K.STEEL, q(4.1, 2.2)); for (const d of [-2.7, -0.9, 0.9, 2.7]) pit(y, x + d, yy, 19.5, 0.85); }; stack(13.4, 2.4); stack(-19.4, -2.4);
  lattice(y, 26.6, 0, 16, 30, 2.1, 1.1, 4); y.mast(25.6, 28, 45, [[36, 4.4], [31, 5.2], [41, 2]], 0); dome(g, 31.4, 0, 25.6, 1.35, 2.4, WHITE); g.box(30, 0, 25.2, 4.6, 3, 0.35, p.steel, p.roof, K.GRATE); dish(y, 22.4, 0, 16, 1.4, 0, 2.2);
  lattice(y, -4.6, 0, 10.2, 28, 2.3, 1.2, 5); panel(y, -3.4, 0, 28.8, 5.6, 3.4, 0.2, 0.3); y.mast(-6.8, 26, 42, [[36, 3.6], [31, 4.8]], 0); g.box(-2, 0, 22, 2.6, 5, 0.25, p.steel, p.roof, K.GRATE);
  heliDeck(y, -42.5, 9.54, 6.2); g.box(-61, 0, 7.2, 6.4, 8, 2.1, p.steel, p.roof); g.box(-70, 0, 4.4, 3, 7.6, 0.3, p.steel, p.roof); dish(y, -31, 4.4, 14.8, 0.8, 3.1, 0.7);
  both((s) => { boats(y, 3, s * 6.4, 7.4, 7.6); crt(y, 21, s * 5, 15.8); crt(y, 18.6, s * 5, 15.8); g.box(28.4, s * 5.4, 16, 2.4, 1.6, 2.6, p.steel, shade(p.roof, 1.15)); dome(g, -11, s * 4.4, 15.8 - 3, 0.8, 1.1, WHITE); whip(y, 9.6, s * 5.6, 15.8, 10); whip(y, -28, s * 5.6, 15.8, 9); for (let i = 0; i < 5; i++) g.tube([-28 + i * 1.7, s * 7.1, 7.8], [-26.9 + i * 1.7, s * 7.1, 7.8], 0.38, 0.38, WHITE, 10); for (const x of [-49, -44, -39, -34]) g.box(x, s * 7.9, 9.3, 4.6, 1.1, 0.1, p.steel, p.roof, K.GRATE); });
  digits(g, '963', 73, 0, 8.72, 2.6, WHITE); y.anchors(70, 80, 0.9, 1.3, 0.7); y.breakwater(62, 2.6, 0.9);
  y.clutter(-83, 82, 40, [[54.5, 0, 8], [40.5, 0, 9], [-73, 0, 8], [20, 0, 20], [-20, 0, 17], [0, 0, 14], [-42, 0, 14], [-61, 0, 8], [-65, 6, 5], [-65, -6, 5], [74, 0, 6]]); y.flag('USA', -8, 34, 2.4); return y;
}

function pegasus(c: ShipClass) {
  const p = PAINT.usn80, y = new Yard(c, p, hex(0x596166), K.DECK), g = y.g; y.hullKind = K.CANVAS; y.hull(hex(0x868f94), hex(0x33373a), hex(0x51565a), 0.12, 2.6, 0.2); y.rails(-19.6, 18, 1.7);
  y.tier(-7.4, 9.2, 3.1, 2.5, 2.5, 4.9, { ch: 0.7, rail: false }); y.tier(1.4, 8, 2.6, 2.1, 4.9, 6.7, { ch: 0.8, rail: false }); windows(y, 2.4, 7.9, 2.1, 5.5, 0.6); g.box(-4.2, 0, 4.9, 4.4, 3.6, 1.1, p.steel, p.roof); pit(y, -5.4, 0, 5.8, 0.95); both((s) => g.box(-2.6, s * 1.5, 5.0, 2.2, 0.5, 0.9, DK, DK, K.GRATE));
  dome(g, 4.4, 0, 6.7, 1.15, 2.1, WHITE); g.tube([1.2, 0, 6.7], [0.2, 0, 13], 0.24, 0.12, p.steel, 8); both((s) => g.tube([2, s * 1.2, 6.7], [0.6, 0, 10.4], 0.12, 0.1, p.steel, 5)); g.tube([0.4, -1.5, 11], [0.4, 1.5, 11], 0.07, 0.07, p.steel, 4); g.box(0.6, 0, 10.4, 0.35, 1.9, 0.35, WHITE, WHITE, K.CANVAS); crt(y, -9.4, 2.1, 2.5); crt(y, -9.4, -2.1, 2.5);
  // Foils: a single strut forward, a broad inverted pi aft.
  g.box(16.6, 0, -3.8, 0.9, 0.28, 6.4, p.steel, p.roof); g.prism([[17.3, 0], [16.9, 3.0], [16.1, 3.0], [15.9, 0], [16.1, -3.0], [16.9, -3.0]], -4, -3.8, hex(0x565d61), hex(0x565d61)); both((s) => g.box(-10.4, s * 4.4, -3.8, 1.3, 0.3, 6.6, p.steel, p.roof)); g.prism([[-9.6, 0], [-9.9, 7.2], [-10.8, 7.2], [-11.2, 0], [-10.8, -7.2], [-9.9, -7.2]], -4, -3.75, hex(0x565d61), hex(0x565d61));
  g.box(-12, 0, 2.4, 1.8, 2.2, 0.5, p.steel, shade(p.roof, 1.2)); y.light(6.2, 1.7, 6.6); g.cyl(16.6, 0, 3.4, 3.8, 0.5, 0.5, p.steel, p.roof); both((s) => { y.raft(-2, s * 3.3, 2.6); whip(y, 1.6, s * 2, 6.7, 6); }); digits(g, '1', 14.7, 0, 3.52, 1.2, WHITE); y.flag('USA', -0.4, 9.4, 1); return y;
}

/** Smooth body of revolution with the axis `axis` metres under water. */
function subBody(y: Yard, id: string, col: V3, low: V3) {
  const { c, g } = y, { axis, r } = SUBS[id], N = 72, M = 28, R = (t: number) => Math.max(0.05, (r(t) * c.B) / 2), X = (t: number) => (t - 0.5) * c.L;
  const nm = (t: number, a: number): V3 => { const e = 0.004, d = (R(Math.min(1, t + e)) - R(Math.max(0, t - e))) / (2 * e * c.L), l = Math.hypot(1, d); return [-d / l, Math.cos(a) / l, Math.sin(a) / l]; };
  for (let i = 0; i < N; i++) { const u = (k: number) => { const f = k / N; return f > 0.88 ? 1 - (1 - f) ** 1.6 * 0.12 ** -0.6 : f; }, t0 = u(i), t1 = u(i + 1); for (let j = 0; j < M; j++) { const a = (j / M) * 6.28319, b = ((j + 1) / M) * 6.28319, P = (t: number, q: number): V3 => [X(t), Math.cos(q) * R(t), Math.sin(q) * R(t) - axis], cl = Math.sin((a + b) / 2) * R(t0) - axis < -0.6 ? low : col; g.tri(P(t1, a), P(t1, b), P(t0, b), cl, K.CANVAS, nm(t1, a), nm(t1, b), nm(t0, b)); g.tri(P(t1, a), P(t0, b), P(t0, a), cl, K.CANVAS, nm(t1, a), nm(t0, b), nm(t0, a)); } }
}
/** Streamlined fin from an outline of (x, half-width), leaning in toward the top. */
function fin(y: Yard, pts: P2[], z0: number, z1: number, topK: number, topShift: number, steps = 6, col = y.p.steel) { const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, at = (k: number): P2[] => { const s = 1 - (1 - topK) * k * k; const h = pts.map(([a, b]): P2 => [cx + (a - cx) * s + topShift * k, b * Math.sqrt(Math.max(0.05, 1 - 0.75 * k * k * (1 - topK) * 2))]); return [...h, ...h.slice(1, -1).map(([a, b]): P2 => [a, -b]).reverse()]; }; for (let i = 0; i < steps; i++) y.g.prism(at(i / steps), z0 + ((z1 - z0) * i) / steps, z0 + ((z1 - z0) * (i + 1)) / steps, col, shade(col, 1.15), K.CANVAS, at((i + 1) / steps)); }
const masts = (y: Yard, list: [number, number, number, number][], z: number) => { for (const [x, yy, r, h] of list) { y.g.tube([x, yy, z], [x, yy, z + h], r, r * 0.75, shade(y.p.steel, 1.35), 9); y.g.tube([x, yy, z + h], [x, yy, z + h + 0.5], r * 0.6, r * 0.45, y.p.dark, 7); } };
const hatchRing = (y: Yard, x: number, z: number, r = 0.45) => { y.g.cyl(x, 0, z - 0.1, z + 0.05, r, r, y.p.steel, shade(y.p.steel, 1.5), K.CANVAS, 1, 16); };

function losangeles(c: ShipClass) {
  const p = PAINT.ssn, y = new Yard(c, p, p.steel, K.CANVAS), g = y.g, blk = hex(0x2a2e32); subBody(y, 'losangeles', blk, hex(0x33272a));
  fin(y, [[28.8, 0], [28.3, 0.55], [26.6, 0.98], [24.4, 1.08], [21.8, 0.8], [19.2, 0.08], [19, 0]], 1.6, 8.7, 0.94, 0, 4); g.box(24.5, 0, 8.7, 6.2, 1.25, 0.03, blk, shade(blk, 1.3), K.CANVAS); g.box(27.2, 0, 8.6, 1.5, 0.9, 0.16, DK, DK, K.DARK); both((s) => g.prism([[27.3, s * 0.8], [26.7, s * 5.6], [24.9, s * 5.6], [24.7, s * 0.8]], 6.1, 6.4, blk, shade(blk, 1.2), K.CANVAS));
  masts(y, [[25.6, 0, 0.2, 2.4], [24.7, 0.28, 0.15, 3.0], [23.8, 0, 0.24, 1.6], [22.8, -0.2, 0.15, 1.9]], 8.7); g.box(23.8, 0, 10.6, 0.3, 1.2, 0.4, shade(blk, 1.6), shade(blk, 1.9), K.CANVAS);
  // Cruciform stern with the towed-array fairing along the starboard side of the casing.
  g.prism([[-49.4, -0.2], [-49.4, 0.2], [-53.4, 0.16], [-53.4, -0.16]], -2, 4.6, blk, blk, K.CANVAS, [[-50.4, -0.12], [-50.4, 0.12], [-53.4, 0.12], [-53.4, -0.12]]); both((s) => g.prism([[-48.6, s * 1], [-50.6, s * 6], [-53, s * 6], [-53, s * 0.8]], -2.95, -2.6, hex(0x2b2527), blk, K.CANVAS)); g.tube([-48, -1.5, 1.45], [16, -1.9, 1.95], 0.24, 0.24, shade(blk, 1.15), 8, K.CANVAS);
  for (const x of [38.5, 33, 12, -8, -22]) hatchRing(y, x, y.z(x)); both((s) => { for (let x = -36; x < 40; x += 12.5) g.box(x, s * 0.75, y.z(x) - 0.12, 0.9, 0.16, 0.14, DK, shade(blk, 1.6), K.CANVAS); }); line(g, [36, 0.55], [-30, 0.55], 2.36, 0.05, shade(blk, 1.6)); y.flag('USA', 20.4, 9.8, 0.9); return y;
}
function charlie(c: ShipClass) {
  const p = PAINT.ussrsub, y = new Yard(c, p, p.steel, K.CANVAS), g = y.g, blk = hex(0x30363a); subBody(y, 'charlie', blk, hex(0x38302f));
  // Broad flat casing over the bow missile tubes, running aft along the hull.
  const hump: P2[] = [[43.5, 0], [42.4, 1.6], [39, 3.2], [35, 3.75], [24, 3.75], [18, 3.1], [12, 1.7], [-6, 1.35], [-30, 0.7], [-36, 0]]; const T = hump.map(([a, b]): P2 => [a * 0.985, Math.max(0, b - 0.5)]); g.prism([...hump, ...hump.slice(1, -1).map(([a, b]): P2 => [a, -b]).reverse()], 0.2, 2.72, blk, shade(blk, 1.12), K.CANVAS, [...T, ...T.slice(1, -1).map(([a, b]): P2 => [a, -b]).reverse()]);
  fin(y, [[14.8, 0], [14.2, 0.9], [12, 1.45], [8, 1.5], [3, 1.05], [-2.4, 0.1], [-2.8, 0]], 2.4, 7.3, 0.82, 1.1, 6); g.box(12.2, 0, 7.3, 2.1, 1, 0.14, DK, DK, K.DARK); masts(y, [[9.6, 0, 0.26, 2.6], [8, 0.2, 0.17, 3.2], [6.6, -0.1, 0.22, 2]], 7.2); g.box(9.6, 0, 9.8, 0.3, 1.3, 0.45, shade(blk, 1.5), shade(blk, 1.8), K.CANVAS);
  both((s) => { for (let x = -30; x < 20; x += 4.4) g.box(x, s * (y.hb(x) + 1.9), 1.1, 1.9, 0.12, 0.3, DK, DK, K.DARK); g.prism([[41.6, s * 2.6], [40.9, s * 6.6], [39.2, s * 6.6], [39, s * 3]], 0.5, 0.75, blk, shade(blk, 1.2), K.CANVAS); g.prism([[-40, s * 0.8], [-42.4, s * 5.6], [-45, s * 5.6], [-45, s * 0.6]], -1.8, -1.5, blk, blk, K.CANVAS); }); g.prism([[-41, -0.22], [-41, 0.22], [-45.6, 0.14], [-45.6, -0.14]], -1.4, 4.2, blk, shade(blk, 1.2), K.CANVAS, [[-42.6, -0.12], [-42.6, 0.12], [-45.6, 0.1], [-45.6, -0.1]]);
  for (const x of [20, -10, -24]) hatchRing(y, x, 2.75); y.flag('USSR', 1.8, 8.4, 0.9); return y;
}
function alfa(c: ShipClass) {
  const p = PAINT.ussrsub, y = new Yard(c, p, p.steel, K.CANVAS), g = y.g, blk = hex(0x343b3f); subBody(y, 'alfa', blk, hex(0x33302f));
  fin(y, [[21.5, 0], [20.6, 0.95], [18, 1.65], [13.5, 1.85], [8, 1.35], [2, 0.25], [0.6, 0]], 1.9, 6.2, 0.62, 2.2, 9); g.box(15.6, 0, 6.15, 1.6, 0.9, 0.12, DK, DK, K.DARK); both((s) => g.box(17.6, s * 0.52, 5.7, 1.2, 0.05, 0.35, GLASS, GLASS, K.DARK)); masts(y, [[13.6, 0, 0.22, 2.6], [12.4, 0.15, 0.15, 3.1]], 6.1);
  both((s) => { g.prism([[-33.4, s * 0.6], [-35.4, s * 4.8], [-37.4, s * 4.8], [-37.2, s * 0.5]], -2.3, -2.05, blk, blk, K.CANVAS); g.tube([-35.2, s * 4.8, -2.2], [-37.8, s * 4.8, -2.2], 0.3, 0.2, blk, 8, K.CANVAS); for (let x = -14; x < 32; x += 6) if (x < 0 || x > 22) g.box(x, s * 1.5, y.z(x) - 0.35, 1.3, 0.1, 0.18, DK, DK, K.DARK); }); g.prism([[-33.6, -0.18], [-33.6, 0.18], [-37.6, 0.13], [-37.6, -0.13]], -1.8, 4, blk, shade(blk, 1.2), K.CANVAS, [[-35, -0.1], [-35, 0.1], [-37.5, 0.1], [-37.5, -0.1]]); for (const x of [27, -8, -18]) hatchRing(y, x, y.z(x)); y.flag('USSR', 5.8, 6.6, 0.8); return y;
}

const SOVDECK = hex(0x74483c);
function kirov(c: ShipClass) {
  const p = PAINT.ussr, y = new Yard(c, p, SOVDECK, K.DECK), g = y.g, green = hex(0x4d5a50);
  y.deckAt = (x) => (x < -88 ? [green, K.DECK] : [SOVDECK, K.DECK]); y.hull(hex(0x8697a0), BOOT, RED, 0.4, 15, 4); y.rails(-124, 122, 2.6); mountsBase(y, (w) => (w === 'ru100_59' ? -2.6 : w === 'ak630' ? -1.3 : w === 'san4' ? -2.6 : w === 'rbu6000' || w === 'rbu1000' ? -1.6 : 0));
  // Long central block stepping up to the great pyramid.
  y.tier(-73, 49, 10.6, 9.4, 9.5, 13, { ch: 1.6 }); y.tier(-70, 36, 9.4, 9.8, 13, 15.6, { ch: 1.6 }); y.tier(-52, -20, 7, 7.4, 15.6, 18.6, { ch: 1.2 }); y.tier(-66, -52, 6.4, 6.4, 15.6, 17.4, { ch: 1 }); y.tier(-4, 31, 8.4, 6.6, 15.6, 19.2, { ch: 1.4 }); y.tier(-4, 24, 7.4, 6, 19.2, 22, { ch: 1.3 }); y.tier(6, 23, 8.4, 6, 22, 24.8, { ch: 1.6 }); windows(y, 10, 22.8, 6, 23.2);
  tower(y, -11, 0, 15.6, 32, 7, 5.6, 4.4, 3.4); tower(y, -11, 0, 32, 42, 4.2, 3.2, 2, 1.6); g.box(-11, 0, 32, 13, 10, 0.35, p.steel, p.roof, K.GRATE); g.box(-10, 0, 38.6, 10, 7, 0.3, p.steel, p.roof, K.GRATE); both((s) => { g.cyl(-17, s * 3.2, 32.3, 38.4, 1.5, 1.5, shade(p.steel, 1.08), p.roof, K.STEEL, 0.9); dome(g, -17, s * 3.2, 38.4, 1.4, 1.1, WHITE); dome(g, -4.6, s * 3.4, 32.3, 1.1, 1.2, WHITE); g.box(-11, s * 5.4, 26, 3.4, 2.2, 3.4, p.steel, p.roof); g.cyl(-11, s * 6.2, 22, 26, 1.0, 1.0, WHITE, WHITE, K.CANVAS); });
  g.tube([-11, 0, 42], [-11, 0, 57], 0.35, 0.12, p.steel, 8); panel(y, -8.8, 0, 43.5, 8.4, 9.2, 0.35); panel(y, -13.6, 0, 46.5, 6.4, 3, -0.2, Math.PI);
  const topDome = (x: number, z: number, rot: number) => { g.cyl(x, 0, z, z + 3.4, 2.3, 2.1, p.steel, p.roof); g.box(x, 0, z + 3.2, 3.4, 4.4, 2.6, p.steel, p.roof, K.STEEL, rot); dome(g, x + Math.cos(rot) * 0.6, 0, z + 5.6, 2.1, 2.7, shade(WHITE, 1.03)); both((s) => dome(g, x + Math.cos(rot) * 2, s * 1.4, z + 3.2, 0.7, 0.9, WHITE)); }; topDome(2.4, 22, 0); topDome(-46, 18.6, Math.PI);
  y.funnel(-26.6, 15.6, 26, 5, 4.2, 0.6, 1.2); lattice(y, -36.6, 0, 18.6, 34, 2.8, 1.2, 4); panel(y, -36.6, 0, 35.4, 6, 4.4, 0.3, 2.8); y.mast(-38, 30, 42, [[34, 5]], 0);
  both((s) => { dish(y, 26, s * 5, 19.2, 1.3, s * 0.4, 1.4); dish(y, 32.6, s * 5.8, 15.6, 1.0, s * 0.6, 1.2); dish(y, -54, s * 5.4, 17.4, 1.0, Math.PI - s * 0.6, 1.2); boats(y, -22, s * 11.2, 9.8, 10.5); boats(y, -8, s * 11.4, 9.8, 9); boats(y, 9, s * 11.2, 9.8, 8.6); crt(y, 17, s * 8.4, 15.6); y.crane(-30, s * 8.8, 15.6, 5, -18, s * 10.6, 21); y.light(14, s * 6.6, 22); whip(y, 20, s * 7.4, 19.2, 13); whip(y, -50, s * 6.8, 18.6, 10); for (let i = 0; i < 6; i++) g.tube([18 + i * 2, s * 10.2, 13.6], [19.3 + i * 2, s * 10.2, 13.6], 0.45, 0.45, WHITE, 10); g.box(-40, s * 13.4, 5.2, 12, 1.2, 2.9, DK, DK, K.DARK); });
  // Low helicopter deck with a lift to the hangar below it.
  heliDeck(y, -106, 7.18, 8, hex(0xc9b34a)); g.box(-93.5, 0, 7.12, 9, 6.4, 0.04, DK, shade(green, 0.8)); g.add(plane('ka27', 'folded'), -93.5, 0, 9.4, 0);
  g.box(49.4, 0, 9.5, 1, 18.6, 1.6, p.steel, shade(p.steel, 1.2)); y.anchors(108, 120, 1.7, 2.4, 1); y.breakwater(100, 6, 1.3); y.clutter(-122, 118, 54, [[62, 0, 17], [87.5, 0, 15], [106, 0, 8], [113, 0, 5], [-10, 0, 62], [-77, 0, 9], [-106, 0, 14], [-93, 0, 8]]); y.flag('USSR', -37.6, 37, 3); return y;
}
function sovremennyy(c: ShipClass) {
  const p = PAINT.ussr, y = new Yard(c, p, SOVDECK, K.DECK), g = y.g;
  y.hull(hex(0x8697a0), BOOT, RED, 0.3, 7.5, 1.4); y.rails(-76, 74, 2.1); mountsBase(y, (w) => (w === 'ru130_70' ? -2.8 : w === 'ak630' ? -1.2 : w === 'san7' ? -2.2 : w === 'rbu1000' ? -1.4 : 0));
  y.tier(29, 41, 4.8, 4, 6.4, 9.5, { ch: 1 }); y.tier(-6, 30, 5.6, 4.8, 4.2, 9.4, { ch: 1 }); y.tier(-2, 18, 5.8, 5.2, 9.4, 12.7, { ch: 1 }); y.tier(-0.5, 16.8, 4.8, 5.0, 12.7, 15.6, { ch: 1 }); windows(y, 9, 16.7, 4.9, 14); g.cyl(18.2, 0, 9.4, 13, 2.4, 2.4, p.steel, p.roof); dome(g, 18.2, 0, 13, 2.35, 3.6, shade(WHITE, 1.04), 24);
  tower(y, 2.4, 0, 15.6, 24, 2.4, 2, 1.2, 1); y.mast(2.4, 24, 34, [[26, 5], [29, 2.4]], 0); panel(y, 3.4, 0, 28.5, 5.6, 5, 0.35); panel(y, 0.6, 0, 27, 3.6, 2, -0.2, Math.PI);
  // Broad single funnel, after mast, telescopic hangar and the landing pad.
  y.tier(-22, -6, 5.2, 5.4, 4, 9.6, { ch: 1 }); y.funnel(-11, 9, 17.6, 4.4, 3.3, 0.6, 1.2); y.tier(-20.6, -15.4, 3.2, 3.2, 9.6, 14.6, { ch: 0.8 }); lattice(y, -17.8, 0, 14.6, 27, 1.8, 0.8, 4); y.mast(-17.8, 26, 36, [[30, 3.4]], 0);
  y.tier(-29, -20.6, 3.8, 3.8, 6.6, 11.8, { ch: 0.5, rail: false }); for (const x of [-27, -24.6, -22.4]) g.box(x, 0, 11.8, 0.25, 7.6, 0.18, p.steel, shade(p.roof, 1.3)); g.prism([[-44, -6.4], [-29, -6.6], [-29, 6.6], [-44, 6.4]], 6.2, 6.6, p.steel, hex(0x4f5c52), K.DECK); y.tier(-43, -21, 4.6, 4.8, 3.7, 6.2, { ch: 0.6, rail: false }); heliDeck(y, -36.6, 6.64, 5.4, hex(0xc9b34a)); y.tier(-54, -43.4, 4.6, 4.8, 3.7, 6.8, { ch: 0.8 });
  both((s) => { for (const [x, z] of [[24, 9.5], [9, 15.6], [6, 15.6]]) dish(y, x, s * 3.6, z, 0.9, s * 0.5, 1.2); dish(y, -20, s * 3.8, 9.6, 0.9, Math.PI - s * 0.6, 1.4); boats(y, -9, s * 6.6, 4.2, 8); dome(g, 12.6, s * 3.2, 15.6, 0.8, 1, WHITE); crt(y, -14.6, s * 4.6, 9.6); crt(y, 31.6, s * 3.6, 9.5); y.light(-13.6, s * 4.4, 9.8); whip(y, 12.6, s * 4.6, 15.6, 9); whip(y, -21, s * 4.6, 9.8, 13); for (let i = 0; i < 4; i++) g.tube([-40 + i * 1.8, s * 7.4, 4.2], [-38.8 + i * 1.8, s * 7.4, 4.2], 0.4, 0.4, WHITE, 10); }); dish(y, 14, 0, 15.6, 1.1, 0, 1.5);
  y.anchors(62, 71, 1, 1.4, 0.7); y.breakwater(58, 4, 1); y.clutter(-75, 72, 40, [[48, 0, 8], [35, 0, 9], [21, 7, 8], [21, -7, 8], [0, 0, 22], [-20, 0, 18], [-36, 0, 12], [-50, 0, 9], [-57.6, 0, 8], [66, 0, 5]]); y.flag('USSR', -18.8, 31, 2.2); return y;
}
function udaloy(c: ShipClass) {
  const p = PAINT.ussr, y = new Yard(c, p, SOVDECK, K.DECK), g = y.g;
  y.hull(hex(0x8697a0), BOOT, RED, 0.3, 8.5, 0.8); y.rails(-80, 78, 2.2); mountsBase(y, (w) => (w === 'ru100_59' ? -2.7 : w === 'ak630' ? -1.2 : w === 'rbu6000' ? -1.4 : 0));
  g.box(60, 0, 8, 7.4, 7.2, 1.0, p.steel, SOVDECK, K.DECK); g.box(-36.5, 0, 5.8, 7.4, 7, 3.2, p.steel, p.roof);
  y.tier(31, 42, 4.4, 3.6, 7, 10.6, { ch: 1 }); y.tier(5, 32, 5.2, 4.6, 6, 9.4, { ch: 1 }); y.tier(5, 27, 5.4, 4.8, 9.4, 12.6, { ch: 1 }); y.tier(5, 25.6, 6.4, 5, 12.6, 15.8, { ch: 1.4 }); windows(y, 15, 25.5, 5, 14.1); dish(y, 20.4, 0, 15.8, 1.2, 0, 1.4); tower(y, 14.6, 0, 15.8, 21.6, 1.7, 1.7, 0.8, 0.8); g.box(14.6, 0, 22.4, 1.2, 4, 1.2, shade(p.steel, 1.1), shade(p.steel, 1.3), K.GRATE);
  lattice(y, 6.2, 0, 15.8, 25, 2, 1, 3); panel(y, 6.2, 0, 26, 5, 2.4, 0.2); y.mast(4.8, 24, 32, [[25.5, 5]], 0);
  // Two pairs of side-by-side funnels.
  for (const [x, z] of [[1, 17.2], [-19.4, 15.8]]) both((s) => { y.offset(s * 2.5, () => y.funnel(x, 6, z, 2.5, 1.9, 0.4, 0.9)); }); y.tier(-4.4, 4.4, 5, 5, 6, 9.6, { ch: 0.8 }); y.tier(-26, -9, 5.4, 5.2, 5.8, 9, { ch: 1 }); y.tier(-17, -9.6, 3.6, 3.6, 9, 13.2, { ch: 0.8 });
  lattice(y, -13.2, 0, 13.2, 27, 2.5, 1.1, 5); panel(y, -13.2, 0, 28, 6, 2.6, 0.2, 0.7); panel(y, -13.6, 0, 28, 6, 2.6, 0.2, 3.84); y.mast(-16, 25, 34, [[28, 4]], 0);
  // Twin hangars side by side, sloping down to the pad.
  y.tier(-46, -39.5, 6.6, 6.4, 5.8, 12, { ch: 0.8 }); both((s) => { g.prism([[-61, s * 0.4], [-45.6, s * 0.4], [-45.6, s * 6.4], [-61, s * 6.4]].map(([a, b]): P2 => [a, b]), 5.8, 11, p.steel, p.roof, K.STEEL); for (let i = 0; i < 6; i++) g.box(-60 + i * 2.6, s * 3.4, 11, 0.2, 5.8, 0.14, p.steel, shade(p.roof, 1.3)); g.box(-61.05, s * 3.4, 6, 0.1, 4.8, 4.4, shade(p.steel, 0.7), p.roof); for (let i = 0; i < 5; i++) g.box(-61.1, s * 3.4, 6.4 + i * 0.85, 0.1, 4.8, 0.08, DK, DK); });
  g.prism([[-81, -6.6], [-63, -7.6], [-63, 7.6], [-81, 6.6]], 6.4, 6.9, p.steel, hex(0x4f5c52), K.DECK); heliDeck(y, -72, 6.94, 5.8, hex(0xc9b34a)); dish(y, -44, 0, 12, 1.1, Math.PI, 1.8);
  both((s) => { dish(y, 28.6, s * 3.4, 9.4, 1.2, s * 0.35, 1.3); boats(y, 6, s * 7.4, 6.2, 7.6); crt(y, 30, s * 3.6, 9.4); crt(y, -24.4, s * 4.4, 9); dome(g, 10, s * 3.8, 15.8, 0.8, 1, WHITE); y.light(23.4, s * 4.6, 15.8); y.crane(-23.4, s * 4.8, 9, 3.4, -15, s * 6.6, 13); whip(y, 22, s * 4.8, 15.8, 9); whip(y, -52, s * 6, 11.2, 9); dish(y, -8.6, s * 4, 9.4, 0.8, s * 1.2, 1); for (let i = 0; i < 5; i++) g.tube([10 + i * 1.8, s * 7.6, 6.8], [11.2 + i * 1.8, s * 7.6, 6.8], 0.4, 0.4, WHITE, 10); });
  y.anchors(66, 75, 1, 1.5, 0.8); y.breakwater(54, 4, 1); y.clutter(-80, 76, 40, [[60, 0, 7], [47, 0, 7], [38, 0, 8], [22, 7.6, 7], [22, -7.6, 7], [15, 0, 18], [-15, 0, 18], [-36, 0, 8], [-52, 0, 13], [-72, 0, 12], [-28, 7, 6], [-28, -7, 6]]); y.flag('USSR', -15.6, 30, 2.3); return y;
}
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
  iowa84: { f: iowa84, paint: 'usn80', funnels: [[-5.4, 0, 28.5], [-30.7, 0, 26.5]] }, nimitz: { f: nimitz, paint: 'usn80', funnels: [] }, longbeach: { f: longbeach, paint: 'usn80', funnels: [] }, spruance: { f: spruance, paint: 'usn80', funnels: [[13.4, 2.4, 20.6], [-19.4, -2.4, 20.6]] }, pegasus: { f: pegasus, paint: 'usn80', funnels: [[-5.4, 0, 6.8]] },
  losangeles: { f: losangeles, paint: 'ssn', funnels: [] }, charlie: { f: charlie, paint: 'ussrsub', funnels: [] }, alfa: { f: alfa, paint: 'ussrsub', funnels: [] }, kirov: { f: kirov, paint: 'ussr', funnels: [[-27.2, 0, 26]] }, sovremennyy: { f: sovremennyy, paint: 'ussr', funnels: [[-11.6, 0, 17.6]] },
  udaloy: { f: udaloy, paint: 'ussr', funnels: [[0.6, 2.5, 17.2], [0.6, -2.5, 17.2], [-19.8, 2.5, 15.8], [-19.8, -2.5, 15.8]] }, nanuchka: { f: nanuchka, paint: 'ussr', funnels: [[-27, 0, 1.2]] },
};
