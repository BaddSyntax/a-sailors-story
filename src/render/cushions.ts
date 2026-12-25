import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';

/* Pieces that hovercraft of every size share: the skirt, a hull drawn from stations, airscrews in rings, engine pods, fan intakes. */
export const RUB = hex(0x1d1f21), DARK = hex(0x14181a), PANE = hex(0x10171b);
export const both = (f: (s: number) => void) => { f(1); f(-1); };
/** Outline seen from above, with rounded corners: ends of the straight box, half width, then how long and how deep the corners are, fore and aft. */
export function plan(xa: number, xf: number, b: number, fx: number, fy: number, ax: number, ay: number, n = 8): P2[] {
  const o: P2[] = [], arc = (cx: number, cy: number, rx: number, ry: number, a0: number) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI / 2; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } };
  arc(xf - fx, b - fy, fx, fy, 0); arc(xa + ax, b - ay, ax, ay, Math.PI / 2); arc(xa + ax, -b + ay, ax, ay, Math.PI); arc(xf - fx, -b + fy, fx, fy, Math.PI * 1.5); return o;
}
/** The same outline drawn in by a distance on every side. */
export type Shape = (inset: number) => P2[];
export const shape = (xa: number, xf: number, b: number, fx: number, fy: number, ax = 1.2, ay = 1.2, n = 8): Shape => (i) => plan(xa + i, xf - i, b - i, Math.max(0.1, fx - i * 0.7), Math.max(0.1, fy - i * 0.7), Math.max(0.1, ax - i * 0.5), Math.max(0.1, ay - i * 0.5), n);
/** Closed skin through outlines at rising heights, with a lid. */
export function loft(g: Geo, rows: [P2[], number][], col: V3, roof: V3 | null = col, kRoof = K.STEEL, kind = K.STEEL) {
  g.skin(rows.map(([o, z]) => o.map(([x, y]): V3 => [x, y, z])), () => col, kind); const [t, z] = rows[rows.length - 1]; if (roof) g.prism(t, z - 0.02, z, roof, roof, kRoof);
}
/** Inflated bag with a row of fingers under it. */
export function skirt(g: Geo, s: Shape, z: number, finger = 1.1) {
  const q = (i: number, h: number): [P2[], number] => [s(i), h * z]; loft(g, [q(0.1 * z + 0.5, -0.06), q(0.5, 0.2), q(0.42, 0.34), q(0.1, 0.44), q(0, 0.62), q(0.1, 0.8), q(0.36, 0.93), q(0.75, 1)], RUB, RUB, K.CANVAS, K.CANVAS);
  const o = s(0.38); o.forEach((a, i) => { const b = o[(i + 1) % o.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / finger)); for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f; g.tube([x * 0.985, y * 0.975, -0.05 * z], [x, y, 0.42 * z], finger * 0.36, finger * 0.4, shade(RUB, 1.3), 6, K.CANVAS); } });
}
/** Stations of a slab-sided hull: x, half width and height of the lower edge, then of the deck edge. */
export type Station = [number, number, number, number, number, number];
export function shell(g: Geo, st: Station[], side: V3, deck: V3, kDeck = K.DECK, bow = side, stern = side) {
  for (let i = 0; i + 1 < st.length; i++) { const a = st[i], b = st[i + 1]; both((s) => { const A: V3 = [a[0], s * a[1], a[2]], B: V3 = [b[0], s * b[1], b[2]], C: V3 = [b[3], s * b[4], b[5]], D: V3 = [a[3], s * a[4], a[5]]; if (s > 0) g.quad(B, A, D, C, side, K.STEEL); else g.quad(A, B, C, D, side, K.STEEL); }); g.quad([a[3], -a[4], a[5]], [b[3], -b[4], b[5]], [b[3], b[4], b[5]], [a[3], a[4], a[5]], deck, kDeck); g.quad([a[0], a[1], a[2]], [b[0], b[1], b[2]], [b[0], -b[1], b[2]], [a[0], -a[1], a[2]], shade(side, 0.6), K.STEEL); }
  const f = st[st.length - 1], a = st[0]; g.quad([f[0], -f[1], f[2]], [f[0], f[1], f[2]], [f[3], f[4], f[5]], [f[3], -f[4], f[5]], bow, K.STEEL); g.quad([a[0], a[1], a[2]], [a[0], -a[1], a[2]], [a[3], -a[4], a[5]], [a[3], a[4], a[5]], stern, K.STEEL);
}
/** Ring round an airscrew: `x` its middle, `len` its length, wind coming in from ahead. */
export function ring(g: Geo, x: number, y: number, z: number, r: number, len: number, c: V3, thick = 0.3) {
  const N = 36, prof: [number, number][] = [[len / 2 - 0.1, r + 0.02], [len / 2 + thick * 0.35, r + thick * 0.5], [len / 2 - 0.1, r + thick], [len * 0.1, r + thick * 0.95], [-len / 2, r + thick * 0.35], [-len / 2, r + thick * 0.15], [0, r]];
  for (let i = 0; i < N; i++) { const a = (i / N) * 6.28319, b = ((i + 1) / N) * 6.28319, P = (t: number, k: number): V3 => [x + prof[k][0], y + Math.cos(t) * prof[k][1], z + Math.sin(t) * prof[k][1]]; prof.forEach((_, k) => { const m = (k + 1) % prof.length; g.quad(P(a, k), P(b, k), P(b, m), P(a, m), k === 5 || k === 6 ? shade(c, 0.6) : k < 2 ? shade(c, 1.15) : c, K.STEEL); }); }
}
/** Airscrew on its own axis. */
export function blades(r: number, n: number, c: V3, w = 0.12, tip?: V3): Geo {
  const f = new Geo(), hub = r * 0.13; for (let i = 0; i < n; i++) { const a = (i / n) * 6.28319, C = Math.cos(a), S = Math.sin(a), p = (k: number, u: number, x: number): V3 => [x, C * k - S * u, S * k + C * u], W = r * w, seg = (k0: number, w0: number, t0: number, k1: number, w1: number, t1: number, col: V3) => { const A = p(k0, -w0, t0), B = p(k1, -w1, t1), D = p(k1, w1, -t1), E = p(k0, w0, -t0); f.quad(A, B, D, E, col, K.STEEL); f.quad(E, D, B, A, col, K.STEEL); }; seg(hub, W * 0.5, W * 0.6, r * 0.45, W, W * 0.6, DARK); seg(r * 0.45, W, W * 0.6, r * 0.88, W * 0.85, W * 0.3, DARK); seg(r * 0.88, W * 0.85, W * 0.3, r, W * 0.6, W * 0.2, tip ?? DARK); }
  f.tube([hub * 1.1, 0, 0], [-hub * 1.2, 0, 0], hub, hub, shade(c, 0.7), 12); f.tube([hub * 1.1, 0, 0], [hub * 2.6, 0, 0], hub, hub * 0.25, shade(c, 0.8), 12); return f;
}
/** Streamlined body lying fore and aft. `nose` and `tail` are how blunt the ends are, 0 to 1. */
export function pod(g: Geo, x0: number, x1: number, y: number, z: number, r: number, c: V3, nose = 0.35, tail = 0.35, sq = 1) {
  const l = x1 - x0, at: [number, number][] = [[0, tail], [0.08, tail + (1 - tail) * 0.55], [0.25, 0.95], [0.5, 1], [0.75, 0.96], [0.9, nose + (1 - nose) * 0.62], [0.97, nose + (1 - nose) * 0.25], [1, nose * 0.6]];
  g.skin(at.map(([u, k]) => Array.from({ length: 14 }, (_, i): V3 => { const a = (i / 14) * 6.28319; return [x0 + l * u, y + Math.cos(a) * r * k, z + Math.sin(a) * r * k * sq]; })), () => c); both((s) => { const x = s > 0 ? x1 : x0, k = s > 0 ? nose * 0.6 : tail; g.tube([x - s * 0.05, y, z], [x + s * 0.02, y, z], r * k, r * k, shade(c, 0.6), 12, K.DARK); });
}
/** Upright slab of a leg or a fin: chord at foot and head, thickness. */
export function slab(g: Geo, xa0: number, xf0: number, z0: number, xa1: number, xf1: number, z1: number, y: number, t: number, c: V3, y1 = y) {
  const o = (a: number, f: number, v: number, k: number): P2[] => [[a, v - t * 0.3 * k], [a + (f - a) * 0.6, v - (t / 2) * k], [f, v - t * 0.12 * k], [f, v + t * 0.12 * k], [a + (f - a) * 0.6, v + (t / 2) * k], [a, v + t * 0.3 * k]]; g.prism(o(xa0, xf0, y, 1), z0, z1, c, shade(c, 1.1), K.STEEL, o(xa1, xf1, y1, 0.8));
}
/** Round intake of a lift fan let into a deck, with its vanes. */
export function intake(g: Geo, x: number, y: number, z: number, r: number, c: V3) {
  g.ring(x, y, z - 0.05, z + 0.28, r, 0.22, c, 28); g.cyl(x, y, z - 0.04, z + 0.03, r - 0.2, r - 0.2, DARK, DARK, K.DARK, 1, 28); for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.28319; g.tube([x + Math.cos(a) * r * 0.24, y + Math.sin(a) * r * 0.24, z + 0.14], [x + Math.cos(a + 0.3) * (r - 0.15), y + Math.sin(a + 0.3) * (r - 0.15), z + 0.14], 0.06, 0.06, shade(c, 0.85), 4); } g.cyl(x, y, z, z + 0.3, r * 0.26, r * 0.26, c, shade(c, 1.1), K.STEEL, 0.6, 14);
}
/** Band of windows along part of an outline between two heights. `from` and `to` pick its points; both sides are drawn. */
export function panes(g: Geo, o: P2[], z0: number, z1: number, keep: (x: number, y: number) => boolean, step = 0.95, lean = 0) {
  const c: P2 = [o.reduce((a, q) => a + q[0], 0) / o.length, 0]; let run = 0; o.forEach((a, i) => { const b = o[(i + 1) % o.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.02 || !keep((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) return; const nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, out = nx * ((a[0] + b[0]) / 2 - c[0]) + ny * ((a[1] + b[1]) / 2 - c[1]) >= 0 ? 0.035 : -0.035, n = l > step * 1.4 ? Math.round(l / step) : 1, gap = l > step * 0.5 ? 0.09 : 0.02; for (let k = 0; k < n; k++) { const P = (f: number, z: number, d: number): V3 => [a[0] + (b[0] - a[0]) * f + nx * (out + d), a[1] + (b[1] - a[1]) * f + ny * (out + d), z], u = (k + gap / (l / n)) / n, v = (k + 1 - gap / (l / n)) / n, d = -lean * Math.sign(out); g.quad(P(u, z0, 0), P(v, z0, 0), P(v, z1, d), P(u, z1, d), PANE, K.GLASS); g.quad(P(v, z0, 0), P(u, z0, 0), P(u, z1, d), P(v, z1, d), PANE, K.GLASS); } run += l; }); return run;
}
/** Guard rail along a line of points. */
export function rail(g: Geo, pts: V3[], c: V3, h = 1, step = 1.8) { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step)), P = (f: number, z: number): V3 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f + z]; for (let k = 0; k <= n; k++) g.tube(P(k / n, 0), P(k / n, h), 0.035, 0.03, c, 4); for (const z of [h * 0.5, h]) g.tube(P(0, z), P(1, z), 0.025, 0.025, c, 3, K.STEEL, false); } }
/** Pair of dark openings in a sloping side. */
export const vents = (g: Geo, x: number, y: number, z: number, n = 2, w = 0.7, h = 0.6) => { for (let i = 0; i < n; i++) both((s) => g.box(x + i * (w + 0.35), s * y, z, w, 0.16, h, DARK, DARK, K.SLAT)); };
