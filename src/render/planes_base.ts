import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';

export type Mark = 'star' | 'cross' | 'sun' | 'roundel' | 'red';
export function insignia(g: Geo, x: number, y: number, z: number, r: number, mark: Mark) {
  const w = hex(0xd9d9d2);
  if (mark === 'star') { g.box(x, y, z, r * 0.62, r * 4, 0.012, w, w, K.CANVAS); g.cyl(x, y, z, z + 0.016, r, r, hex(0x24325a), hex(0x24325a), K.CANVAS, 1, 16); const p: P2[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, k = i % 2 ? 0.38 : 0.95; p.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]); } g.prism(p, z, z + 0.024, w, w, K.CANVAS); }
  else if (mark === 'red') { const star = (k0: number, z0: number, c: V3) => { const p: P2[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, k = (i % 2 ? 0.4 : 1) * k0 * r; p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } g.prism(p, z, z0, c, c, K.CANVAS); }; star(1.45, z + 0.012, w); star(1.2, z + 0.024, hex(0xb3262a)); }
  else if (mark === 'cross') { const b = hex(0x1b1b1b); g.box(x, y, z, r * 2, r * 0.7, 0.01, w, w, K.CANVAS); g.box(x, y, z, r * 0.7, r * 2, 0.01, w, w, K.CANVAS); g.box(x, y, z + 0.01, r * 2, r * 0.36, 0.01, b, b, K.CANVAS); g.box(x, y, z + 0.01, r * 0.36, r * 2, 0.01, b, b, K.CANVAS); }
  else { const rings: [number, number][] = mark === 'sun' ? [[1, 0xa8262a]] : [[1.2, 0xc9b23a], [1, 0x24325a], [0.62, 0xd9d9d2], [0.36, 0xa8262a]]; rings.forEach(([k, c], i) => g.cyl(x, y, z, z + 0.012 + i * 0.006, r * k, r * k, hex(c), hex(c), K.CANVAS, 1, 16)); }
}

/** National marking laid flat on a wing that slopes up or down towards the tip. */
export function badge(g: Geo, wing: Sec[], x: number, y: number, side: number, r: number, mark: Mark) {
  const a = cutAt(wing, Math.max(0.1, y - r * 2)), b = cutAt(wing, y + r * 2), m = cutAt(wing, y), sl = ((b[3] + b[4] * 0.5) - (a[3] + a[4] * 0.5)) / (b[2] - a[2]), t = new Geo(); insignia(t, 0, 0, 0.02, r, mark);
  for (let i = 0; i < t.p.length; i += 3) t.p[i + 2] += t.p[i + 1] * side * sl; g.add(t, x, y * side, m[3] + m[4] * 0.5);
}
export const DK = hex(0x1b1f23), GLASS = hex(0x24343d), WHITE = hex(0xd4d5d0);
/** Body station: x, half width, top, bottom, squareness (2 = ellipse, larger = boxier), centre line y. */
export type St = [number, number, number, number, number?, number?];
/** Wing station: leading edge x, trailing edge x, y, z, thickness. */
export type Sec = [number, number, number, number, number];
export const mirror = (f: (s: number) => void) => { f(1); f(-1); };
/** The stations a loft really uses: smoothed, with `sub` steps between each pair given. */
export function smooth(st: St[], sub = 3, side = 1): number[][] {
  const S: number[][] = [], full = st.map((q) => [q[0], q[1], q[2], q[3], q[4] ?? 2, (q[5] ?? 0) * side]);
  for (let i = 0; i < full.length - 1; i++) { const p0 = full[Math.max(0, i - 1)], p1 = full[i], p2 = full[i + 1], p3 = full[Math.min(full.length - 1, i + 2)]; for (let k = 0; k < sub; k++) { const t = k / sub; S.push(p1.map((_, j) => { if (j === 0) return p1[0] + (p2[0] - p1[0]) * t; const d = p2[0] - p1[0] || 1e-6, m1 = ((p2[j] - p0[j]) / ((p2[0] - p0[0]) || 1e-6)) * d, m2 = ((p3[j] - p1[j]) / ((p3[0] - p1[0]) || 1e-6)) * d, a = t * t, b = a * t; const lo = Math.min(p1[j], p2[j]), hi = Math.max(p1[j], p2[j]); return Math.max(lo, Math.min(hi, (2 * b - 3 * a + 1) * p1[j] + (b - 2 * a + t) * m1 + (3 * a - 2 * b) * p2[j] + (b - a) * m2)); })); } } S.push(full[full.length - 1]); return S;
}
/** Smooth body through a list of stations. The colour callback gets x and how far up the side (-1 belly to 1 spine). */
export function loft(g: Geo, st: St[], col: (x: number, up: number) => V3, o: { seg?: number; sub?: number; kind?: number; side?: number; cap?: V3 } = {}) {
  const seg = o.seg ?? 20, S = smooth(st, o.sub ?? 3, o.side ?? 1);
  const rows = S.map(([x, w, zt, zb, n, yc]) => Array.from({ length: seg }, (_, i): V3 => { const a = ((i + 0.5) / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 2 / n; return [x, yc + w * Math.sign(c) * Math.pow(Math.abs(c), e), (zt + zb) / 2 + ((zt - zb) / 2) * Math.sign(s) * Math.pow(Math.abs(s), e)]; }));
  g.skin(rows, (i, k) => col((S[i][0] + S[i + 1][0]) / 2, Math.sin(((k + 1) / seg) * Math.PI * 2)), o.kind ?? K.CANVAS);
  if (o.cap) for (const r of [rows[0], rows[rows.length - 1]]) { const m = r.reduce((a, q): V3 => [a[0] + q[0] / seg, a[1] + q[1] / seg, a[2] + q[2] / seg], [0, 0, 0] as V3), dir = r === rows[0] ? 1 : -1; for (let i = 0; i < seg; i++) { const a = r[i], b = r[(i + 1) % seg]; if (dir * (rows[0][0][0] - rows[rows.length - 1][0][0]) > 0) g.tri(m, a, b, o.cap, K.DARK); else g.tri(m, b, a, o.cap, K.DARK); } }
}
const CH: [number, number][] = [[0, 0], [0.03, 0.42], [0.12, 0.78], [0.35, 1], [0.71, 0.55], [0.735, 0.5], [1, 0.04]];
/** Aerofoil surface: rounded leading edge, sharp trailing edge and a hinge line for the flaps. `up` is the thickness direction. */
export function foil(g: Geo, secs: { a: V3; b: V3; t: number; up?: V3 }[], up: V3, top: V3, low: V3, hinge = true, lead?: V3) {
  const rows = secs.map((s) => { const u = s.up ?? up, at = (f: number, h: number): V3 => [0, 1, 2].map((i) => s.a[i] + (s.b[i] - s.a[i]) * f + u[i] * s.t * 0.5 * h) as V3; return [...CH.map(([f, h]) => at(f, h)), ...CH.slice(1).reverse().map(([f, h]) => at(f, -h * 0.7))]; });
  g.skin(rows, (_, k) => { const upper = k < 6, seg = upper ? k : 12 - k, c = upper ? top : low; return hinge && seg === 4 ? shade(c, 0.45) : seg === 0 ? lead ?? shade(c, 1.12) : seg === 5 ? shade(c, 0.94) : c; }, K.CANVAS);
  const e = rows[rows.length - 1]; for (let k = 1; k < e.length - 1; k++) g.tri(e[0], e[k], e[k + 1], top, K.CANVAS);
}
/** Spanwise interpolation, used to cut a wing at its fold. */
export const cutAt = (w: Sec[], y: number): Sec => { for (let i = 0; i < w.length - 1; i++) if (y <= w[i + 1][2]) { const f = (y - w[i][2]) / (w[i + 1][2] - w[i][2]); return w[i].map((v, j) => v + (w[i + 1][j] - v) * f) as Sec; } return w[w.length - 1]; };
export type Fold = { y: number; how: 'up' | 'back'; ang?: number };
export function wings(g: Geo, w: Sec[], top: V3, low: V3, folded: boolean, fold?: Fold, lead?: V3) {
  mirror((s) => {
    const flat = (q: Sec) => ({ a: [q[0], s * q[2], q[3]] as V3, b: [q[1], s * q[2], q[3]] as V3, t: q[4] });
    if (!folded || !fold) { foil(g, w.map(flat), [0, 0, 1], top, low, true, lead); return; }
    const h = cutAt(w, fold.y), inner = [...w.filter((q) => q[2] < fold.y - 0.02), h], outer = [h, ...w.filter((q) => q[2] > fold.y + 0.02)]; foil(g, inner.map(flat), [0, 0, 1], top, low, true, lead);
    if (fold.how === 'up') { const a = ((fold.ang ?? 95) + (s > 0 ? 3 : 0)) * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), M = (x: number, y: number, z: number): V3 => [x, s * (fold.y + (y - fold.y) * c - (z - h[3]) * n), h[3] + 0.08 + (y - fold.y) * n + (z - h[3]) * c]; foil(g, outer.map((q) => ({ a: M(q[0], q[2], q[3]), b: M(q[1], q[2], q[3]), t: q[4] })), [0, -s * n, c], top, low, true, lead); }
    else { const hx = h[1] + (h[0] - h[1]) * 0.6, M = (x: number, y: number): V3 => [hx - 0.35 - (y - fold.y) * 0.985, s * (fold.y + 0.22 + (y - fold.y) * 0.03), h[3] + 0.2 - (x - hx) * 0.96]; foil(g, outer.map((q) => ({ a: M(q[0], q[2]), b: M(q[1], q[2]), t: q[4] })), [0, s, 0], low, top, true, lead); }
  });
}
