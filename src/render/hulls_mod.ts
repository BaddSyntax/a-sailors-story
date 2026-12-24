import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { glaze, slab } from './hulls_escort.ts';
import { sovremennyy, udaloy } from './hulls_rus.ts';
import { nanuchka } from './hulls_rus3.ts';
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
export const windows = (y: Yard, x0: number, x1: number, hw: number, z: number, h = 0.75) => { const g = y.g; g.box(x1 + 0.02, 0, z, 0.06, hw * 1.85, h, GLASS, GLASS, K.DARK); both((s) => g.box((x0 + x1) / 2, s * (hw + 0.02), z, x1 - x0 - 0.8, 0.06, h, GLASS, GLASS, K.DARK)); const n = Math.round(hw * 1.85), m = Math.round(x1 - x0 - 0.8); for (let i = 0; i <= n; i++) g.box(x1 + 0.06, (i / n - 0.5) * hw * 1.85, z, 0.05, 0.16, h, y.p.steel, y.p.steel); for (let i = 0; i <= m; i++) both((s) => g.box(x0 + 0.4 + ((x1 - x0 - 0.8) * i) / m, s * (hw + 0.06), z, 0.16, 0.05, h, y.p.steel, y.p.steel)); };
export const pit = (y: Yard, x: number, yy: number, z: number, r: number) => { y.g.cyl(x, yy, z, z + 0.9, r, r, DK, null, K.DARK, 1, 16); y.g.cyl(x, yy, z + 0.9, z + 0.95, r * 0.86, r * 0.86, hex(0x0a0a0b), hex(0x08080a), K.DARK, 1, 16); };
export function heliDeck(y: Yard, x: number, z: number, r: number, col: V3 = WHITE) { const g = y.g; circle(g, x, 0, z, r, 0.25, col); line(g, [x - r * 1.5, 0], [x + r * 1.3, 0], z, 0.22, col); line(g, [x, -r], [x, r], z, 0.18, col); }
export function crt(y: Yard, x: number, yy: number, z: number) { y.g.box(x, yy, z, 1.3, 1.3, 0.9, y.p.steel, shade(y.p.roof, 1.1)); for (let i = 0; i < 6; i++) y.g.tube([x - 0.45 + (i % 3) * 0.45, yy - 0.2, z + 0.8], [x - 0.45 + (i % 3) * 0.45, yy + (i > 2 ? 0.7 : -0.7), z + 1.7], 0.09, 0.09, y.p.dark, 6); }
const boats = (y: Yard, x: number, yy: number, z: number, l = 8) => { y.boat(x, yy, z + 0.3, l, 2.3, true); both((s) => y.g.tube([x + s * l * 0.33, yy * 0.86, z], [x + s * l * 0.33, yy, z + 2.6], 0.14, 0.11, y.p.steel, 5)); };
/** Hull number painted on the deck edge plating. */
export function digits(g: Geo, d: string, x: number, yy: number, z: number, h: number, col: V3, /** 1 reads from astern, -1 from ahead */ way = 1) { const w = h * 0.55, t = h * 0.15, seg: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }; [...d].forEach((c, i) => { const cy = yy - way * (i - (d.length - 1) / 2) * (w + h * 0.24), bar = (dx: number, dy: number, l: number, b: number) => g.box(x + way * dx, cy + way * dy, z, l, b, 0.02, col, col, K.CANVAS); for (const s of seg[c]) { if (s === 'a') bar(h / 2 - t / 2, 0, t, w); else if (s === 'd') bar(-h / 2 + t / 2, 0, t, w); else if (s === 'g') bar(0, 0, t, w); else if (s === 'b') bar(h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'c') bar(-h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'e') bar(-h / 4, w / 2 - t / 2, h / 2, t); else bar(h / 4, w / 2 - t / 2, h / 2, t); } }); }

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
  const l = s.land, C = Math.cos(l.r), N = Math.sin(l.r); for (const d of s.wires ?? []) for (const k of [1, -1]) g.box(l.x + C * d - N * k * ((s.wireHalf ?? 17) + 0.4), l.y + N * d + C * k * ((s.wireHalf ?? 17) + 0.4), Z, 1.4, 0.8, 0.15, DK, hex(0x5c6163), K.STEEL, l.r);
}

export const masts = (y: Yard, list: [number, number, number, number][], z: number) => { for (const [x, yy, r, h] of list) { y.g.tube([x, yy, z], [x, yy, z + h], r, r * 0.75, shade(y.p.steel, 1.35), 9); y.g.tube([x, yy, z + h], [x, yy, z + h + 0.5], r * 0.6, r * 0.45, y.p.dark, 7); } };
const SOVDECK = hex(0x74483c);


type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
export const FLEET_MOD: Record<string, Entry> = {
  sovremennyy: { f: sovremennyy, paint: 'ussr', funnels: [[-11.8, 0, 17.4]] },
  udaloy: { f: udaloy, paint: 'ussr', funnels: [[-0.4, 3.2, 17.6], [-0.4, -3.2, 17.6], [-20.6, 3.2, 16], [-20.6, -3.2, 16]] }, nanuchka: { f: nanuchka, paint: 'ussr', funnels: [[-27, 0, 1.2]] },
};
