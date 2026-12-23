import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { HEAVY } from './planes_heavy.ts';

export type Mark = 'star' | 'cross' | 'sun' | 'roundel' | 'red';
export function insignia(g: Geo, x: number, y: number, z: number, r: number, mark: Mark) {
  const w = hex(0xd9d9d2);
  if (mark === 'star') { g.box(x, y, z, r * 0.62, r * 4, 0.012, w, w, K.CANVAS); g.cyl(x, y, z, z + 0.016, r, r, hex(0x24325a), hex(0x24325a), K.CANVAS, 1, 16); const p: P2[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, k = i % 2 ? 0.38 : 0.95; p.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]); } g.prism(p, z, z + 0.024, w, w, K.CANVAS); }
  else if (mark === 'red') { const star = (k0: number, z0: number, c: V3) => { const p: P2[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, k = (i % 2 ? 0.4 : 1) * k0 * r; p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } g.prism(p, z, z0, c, c, K.CANVAS); }; star(1.45, z + 0.012, w); star(1.2, z + 0.024, hex(0xb3262a)); }
  else if (mark === 'cross') { const b = hex(0x1b1b1b); g.box(x, y, z, r * 2, r * 0.7, 0.01, w, w, K.CANVAS); g.box(x, y, z, r * 0.7, r * 2, 0.01, w, w, K.CANVAS); g.box(x, y, z + 0.01, r * 2, r * 0.36, 0.01, b, b, K.CANVAS); g.box(x, y, z + 0.01, r * 0.36, r * 2, 0.01, b, b, K.CANVAS); }
  else { const rings: [number, number][] = mark === 'sun' ? [[1, 0xa8262a]] : [[1.2, 0xc9b23a], [1, 0x24325a], [0.62, 0xd9d9d2], [0.36, 0xa8262a]]; rings.forEach(([k, c], i) => g.cyl(x, y, z, z + 0.012 + i * 0.006, r * k, r * k, hex(c), hex(c), K.CANVAS, 1, 16)); }
}

/** National marking laid flat on a wing that slopes up or down towards the tip. */
function badge(g: Geo, wing: Sec[], x: number, y: number, side: number, r: number, mark: Mark) {
  const a = cutAt(wing, Math.max(0.1, y - r * 2)), b = cutAt(wing, y + r * 2), m = cutAt(wing, y), sl = ((b[3] + b[4] * 0.5) - (a[3] + a[4] * 0.5)) / (b[2] - a[2]), t = new Geo(); insignia(t, 0, 0, 0.02, r, mark);
  for (let i = 0; i < t.p.length; i += 3) t.p[i + 2] += t.p[i + 1] * side * sl; g.add(t, x, y * side, m[3] + m[4] * 0.5);
}
const DK = hex(0x1b1f23), GLASS = hex(0x24343d), WHITE = hex(0xd4d5d0);
/** Body station: x, half width, top, bottom, squareness (2 = ellipse, larger = boxier), centre line y. */
export type St = [number, number, number, number, number?, number?];
/** Wing station: leading edge x, trailing edge x, y, z, thickness. */
export type Sec = [number, number, number, number, number];
const mirror = (f: (s: number) => void) => { f(1); f(-1); };
/** Smooth body through a list of stations. The colour callback gets x and how far up the side (-1 belly to 1 spine). */
function loft(g: Geo, st: St[], col: (x: number, up: number) => V3, o: { seg?: number; sub?: number; kind?: number; side?: number; cap?: V3 } = {}) {
  const seg = o.seg ?? 20, sub = o.sub ?? 3, side = o.side ?? 1, S: number[][] = [], full = st.map((q) => [q[0], q[1], q[2], q[3], q[4] ?? 2, (q[5] ?? 0) * side]);
  for (let i = 0; i < full.length - 1; i++) { const p0 = full[Math.max(0, i - 1)], p1 = full[i], p2 = full[i + 1], p3 = full[Math.min(full.length - 1, i + 2)]; for (let k = 0; k < sub; k++) { const t = k / sub; S.push(p1.map((_, j) => { if (j === 0) return p1[0] + (p2[0] - p1[0]) * t; const d = p2[0] - p1[0] || 1e-6, m1 = ((p2[j] - p0[j]) / ((p2[0] - p0[0]) || 1e-6)) * d, m2 = ((p3[j] - p1[j]) / ((p3[0] - p1[0]) || 1e-6)) * d, a = t * t, b = a * t; const lo = Math.min(p1[j], p2[j]), hi = Math.max(p1[j], p2[j]); return Math.max(lo, Math.min(hi, (2 * b - 3 * a + 1) * p1[j] + (b - 2 * a + t) * m1 + (3 * a - 2 * b) * p2[j] + (b - a) * m2)); })); } } S.push(full[full.length - 1]);
  const rows = S.map(([x, w, zt, zb, n, yc]) => Array.from({ length: seg }, (_, i): V3 => { const a = ((i + 0.5) / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), e = 2 / n; return [x, yc + w * Math.sign(c) * Math.pow(Math.abs(c), e), (zt + zb) / 2 + ((zt - zb) / 2) * Math.sign(s) * Math.pow(Math.abs(s), e)]; }));
  g.skin(rows, (i, k) => col((S[i][0] + S[i + 1][0]) / 2, Math.sin(((k + 1) / seg) * Math.PI * 2)), o.kind ?? K.CANVAS);
  if (o.cap) for (const r of [rows[0], rows[rows.length - 1]]) { const m = r.reduce((a, q): V3 => [a[0] + q[0] / seg, a[1] + q[1] / seg, a[2] + q[2] / seg], [0, 0, 0] as V3), dir = r === rows[0] ? 1 : -1; for (let i = 0; i < seg; i++) { const a = r[i], b = r[(i + 1) % seg]; if (dir * (rows[0][0][0] - rows[rows.length - 1][0][0]) > 0) g.tri(m, a, b, o.cap, K.DARK); else g.tri(m, b, a, o.cap, K.DARK); } }
}
const CH: [number, number][] = [[0, 0], [0.03, 0.42], [0.12, 0.78], [0.35, 1], [0.71, 0.55], [0.735, 0.5], [1, 0.04]];
/** Aerofoil surface: rounded leading edge, sharp trailing edge and a hinge line for the flaps. `up` is the thickness direction. */
function foil(g: Geo, secs: { a: V3; b: V3; t: number; up?: V3 }[], up: V3, top: V3, low: V3, hinge = true, lead?: V3) {
  const rows = secs.map((s) => { const u = s.up ?? up, at = (f: number, h: number): V3 => [0, 1, 2].map((i) => s.a[i] + (s.b[i] - s.a[i]) * f + u[i] * s.t * 0.5 * h) as V3; return [...CH.map(([f, h]) => at(f, h)), ...CH.slice(1).reverse().map(([f, h]) => at(f, -h * 0.7))]; });
  g.skin(rows, (_, k) => { const upper = k < 6, seg = upper ? k : 12 - k, c = upper ? top : low; return hinge && seg === 4 ? shade(c, 0.45) : seg === 0 ? lead ?? shade(c, 1.12) : seg === 5 ? shade(c, 0.94) : c; }, K.CANVAS);
  const e = rows[rows.length - 1]; for (let k = 1; k < e.length - 1; k++) g.tri(e[0], e[k], e[k + 1], top, K.CANVAS);
}
/** Spanwise interpolation, used to cut a wing at its fold. */
const cutAt = (w: Sec[], y: number): Sec => { for (let i = 0; i < w.length - 1; i++) if (y <= w[i + 1][2]) { const f = (y - w[i][2]) / (w[i + 1][2] - w[i][2]); return w[i].map((v, j) => v + (w[i + 1][j] - v) * f) as Sec; } return w[w.length - 1]; };
type Fold = { y: number; how: 'up' | 'back'; ang?: number };
function wings(g: Geo, w: Sec[], top: V3, low: V3, folded: boolean, fold?: Fold, lead?: V3) {
  mirror((s) => {
    const flat = (q: Sec) => ({ a: [q[0], s * q[2], q[3]] as V3, b: [q[1], s * q[2], q[3]] as V3, t: q[4] });
    if (!folded || !fold) { foil(g, w.map(flat), [0, 0, 1], top, low, true, lead); return; }
    const h = cutAt(w, fold.y), inner = [...w.filter((q) => q[2] < fold.y - 0.02), h], outer = [h, ...w.filter((q) => q[2] > fold.y + 0.02)]; foil(g, inner.map(flat), [0, 0, 1], top, low, true, lead);
    if (fold.how === 'up') { const a = ((fold.ang ?? 95) + (s > 0 ? 3 : 0)) * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), M = (x: number, y: number, z: number): V3 => [x, s * (fold.y + (y - fold.y) * c - (z - h[3]) * n), h[3] + 0.08 + (y - fold.y) * n + (z - h[3]) * c]; foil(g, outer.map((q) => ({ a: M(q[0], q[2], q[3]), b: M(q[1], q[2], q[3]), t: q[4] })), [0, -s * n, c], top, low, true, lead); }
    else { const hx = h[1] + (h[0] - h[1]) * 0.6, M = (x: number, y: number): V3 => [hx - 0.35 - (y - fold.y) * 0.985, s * (fold.y + 0.22 + (y - fold.y) * 0.03), h[3] + 0.2 - (x - hx) * 0.96]; foil(g, outer.map((q) => ({ a: M(q[0], q[2]), b: M(q[1], q[2]), t: q[4] })), [0, s, 0], low, top, true, lead); }
  });
}

/** Everything that makes one jet: body stations, lifting surfaces, nacelles, nozzles, colours. */
export interface Jet {
  /** national marking, a star if left out */ sign?: Mark; top: number; low: number; body: St[]; radome?: [number, number]; canopy: St[]; frames: number[]; wing: Sec[]; swept?: Sec[]; tail: Sec[]; fold?: Fold; mark: [number, number, number];
  fins: { y: number; root: [number, number, number]; tip: [number, number, number]; cant?: number; t?: number; col?: number; band?: number }[];
  nac?: { st: St[]; dark?: boolean }[]; intake?: [number, number, number, number, number, number, number]; noz?: [number, number, number, number, number][]; stores?: [number, number, number, number, number, number][]; extra?: (g: Geo, c: { top: V3; low: V3 }, state: string) => void;
}
function jet(o: Jet, state: string): Geo {
  const g = new Geo(), top = hex(o.top), low = hex(o.low), folded = state === 'folded', seg = state === 'flying' ? 24 : 14, sub = state === 'flying' ? 3 : 2;
  const skin = (x: number, up: number): V3 => (o.radome && x > o.radome[0] ? hex(o.radome[1]) : up < -0.35 ? low : top);
  loft(g, o.body, skin, { seg, sub });
  // Canopy: a smooth glass blister with metal frames and a sill.
  loft(g, o.canopy, (_, up) => (up < 0.05 ? top : GLASS), { seg, sub, kind: K.GLASS });
  const cx = (x: number): number[] => { const c = o.canopy; for (let i = 0; i < c.length - 1; i++) if (x <= c[i][0] && x >= c[i + 1][0]) { const f = (c[i][0] - x) / (c[i][0] - c[i + 1][0]); return [1, 2, 3].map((j) => c[i][j]! + (c[i + 1][j]! - c[i][j]!) * f); } return [0, 0, 0]; };
  for (const x of o.frames) { const [w, zt, zb] = cx(x), pts = Array.from({ length: 11 }, (_, i): V3 => { const a = (i / 10) * Math.PI; return [x, Math.cos(a) * w * 1.02, (zt + zb) / 2 + Math.sin(a) * ((zt - zb) / 2) * 1.03]; }); for (let i = 0; i < 10; i++) g.tube(pts[i], pts[i + 1], 0.045, 0.045, top, 5, K.CANVAS, false); }
  for (const n of o.nac ?? []) mirror((s) => loft(g, n.st, skin, { seg, sub, side: s, cap: DK }));
  if (o.intake) { const [xt, xb, y0, y1, zt, zb, len] = o.intake; mirror((s) => { const q = (x: number, y: number, z: number): V3 => [x, s * y, z], a = q(xt, y0, zt), b = q(xt, y1, zt), c = q(xb, y1, zb), d = q(xb, y0, zb), i = 0.09; for (const [p, r] of [[a, b], [b, c], [c, d], [d, a]] as [V3, V3][]) { g.tube(p, r, 0.07, 0.07, shade(top, 1.1), 5, K.CANVAS, false); const p2: V3 = [p[0] - len, p[1], p[2]], r2: V3 = [r[0] - len, r[1], r[2]]; g.quad(p, r, r2, p2, p === c ? low : top, K.CANVAS); g.quad(p2, r2, r, p, shade(low, 0.5), K.DARK); } const e = q(xt - 0.5, y0 + i, zt - i), f = q(xt - 0.5, y1 - i, zt - i), h = q(xb - 0.5, y1 - i, zb + i), k = q(xb - 0.5, y0 + i, zb + i); g.quad(e, f, h, k, DK, K.DARK); g.quad(k, h, f, e, DK, K.DARK); }); }
  wings(g, folded && o.swept ? o.swept : o.wing, shade(top, 1.03), low, folded, o.swept ? undefined : o.fold, shade(top, 1.18)); wings(g, o.tail, top, low, false);
  for (const f of o.fins) for (const s of f.y ? [1, -1] : [1]) {
    const c = f.col === undefined ? top : hex(f.col), cant = Math.tan(((f.cant ?? 0) * Math.PI) / 180), at = (k: number): { a: V3; b: V3; t: number } => { const m = (i: number) => f.root[i] + (f.tip[i] - f.root[i]) * k, y = s * (f.y + (m(2) - f.root[2]) * cant); return { a: [m(0), y, m(2)], b: [m(1), y, m(2)], t: (f.t ?? 0.24) * (1 - 0.55 * k) }; };
    if (f.band === undefined) foil(g, [at(0), at(0.5), at(0.94), at(1)], [0, 1, 0], c, c); else { foil(g, [at(0), at(0.78)], [0, 1, 0], c, c); foil(g, [at(0.78), at(0.92)], [0, 1, 0], hex(f.band), hex(f.band)); foil(g, [at(0.92), at(1)], [0, 1, 0], c, c); }
  }
  for (const [x0, x1, y, z, r] of o.noz ?? []) for (const s of y ? [1, -1] : [1]) { const n = 14, pet = hex(0x3b3a39); g.skin([[x0, r], [x0 - (x0 - x1) * 0.5, r * 1.02], [x1, r * 0.8]].map(([x, q]) => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 6.2832; return [x, s * y + Math.cos(a) * q, z + Math.sin(a) * q]; })), (_, k) => shade(pet, k % 2 ? 1 : 1.35), K.STEEL); const ring = (x: number, q: number) => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 6.2832; return [x, s * y + Math.cos(a) * q, z + Math.sin(a) * q]; }), A = ring(x1 + 0.02, r * 0.78), B = ring(x1 + 0.6, r * 0.6); for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.quad(A[i], A[j], B[j], B[i], hex(0x1a1614), K.DARK); g.quad(B[i], B[j], A[j], A[i], hex(0x1a1614), K.DARK); g.tri([x1 + 0.6, s * y, z], B[i], B[j], hex(0x0c0a09), K.DARK); g.tri([x1 + 0.6, s * y, z], B[j], B[i], hex(0x0c0a09), K.DARK); } }
  // Weapons and tanks: x, y, z, length, radius, colour.
  for (const [x, y, z, l, r, c] of o.stores ?? []) for (const s of y ? [1, -1] : [1]) { if (folded && o.fold && y > o.fold.y) continue; const cl = hex(c); loft(g, [[x + l / 2, 0.01, z, z], [x + l * 0.38, r * 0.75, z + r * 0.75, z - r * 0.75], [x + l * 0.25, r, z + r, z - r], [x - l * 0.35, r, z + r, z - r], [x - l / 2, r * 0.5, z + r * 0.5, z - r * 0.5]].map(([a, b, c2, d]): St => [a, b, c2, d, 2, y]), () => cl, { seg: 8, sub: 1, side: s, cap: DK }); if (r < 0.25) for (const a of [0.785, 2.356]) g.prism([[x - l * 0.34, 0], [x - l * 0.48, 1], [x - l * 0.48, -1]].map(([X, k]): P2 => [X, s * y + k * r * 2.6 * Math.cos(a) * (a > 1 ? -1 : 1)]), z - 0.01, z + 0.01, cl, cl, K.CANVAS); }
  if (!folded) { const [, y] = o.mark, q = cutAt(o.wing, y); badge(g, o.wing, q[0] + (q[1] - q[0]) * 0.42, y, 1, o.sign ? o.mark[2] : 0.45, o.sign ?? 'star'); if (o.sign && o.sign !== 'star') badge(g, o.wing, q[0] + (q[1] - q[0]) * 0.42, y, -1, o.mark[2], o.sign); }
  o.extra?.(g, { top, low }, state); return g;
}
const GULL = 0xa3aaac, BELLY = 0xd5d7d3, LOWVIS = 0x8a949a, LOWV2 = 0xa2abb0;
const w = (xl: number, xt: number, y: number, z: number, t: number): Sec => [xl, xt, y, z, t];
const JETS: Record<string, Jet> = {
  // Traced from a public three-view: 19.1 m long, 19.5 m span at 20 degrees of sweep, 75 when parked.
  f14: {
    top: GULL, low: BELLY, radome: [7.9, 0xbdb79f], mark: [-2.9, 7.0, 0.55],
    body: [[9.54, 0.02, -0.52, -0.56], [9.0, 0.2, -0.36, -0.74], [8.0, 0.42, -0.1, -0.93], [6.8, 0.62, 0.2, -1.02], [5.6, 0.74, 0.48, -1.04], [4.2, 0.82, 0.62, -1.02, 2.2], [2.8, 0.84, 0.72, -0.9, 2.3], [1, 0.76, 0.78, -0.5, 2.2], [-2, 0.62, 0.76, -0.1], [-5, 0.45, 0.7, 0], [-7.6, 0.32, 0.5, 0.05], [-9.3, 0.16, 0.36, 0.12]],
    canopy: [[6.1, 0.05, 0.42, 0.3], [5.7, 0.36, 0.72, 0.2], [5.1, 0.52, 1.05, 0.15], [4.2, 0.57, 1.24, 0.15], [3.2, 0.55, 1.2, 0.2], [2.2, 0.44, 1.04, 0.3], [1.2, 0.25, 0.86, 0.4], [0.6, 0.06, 0.76, 0.5]], frames: [5.25, 3.75, 2.0],
    // The broad flat back between the engines is the Tomcat's signature.
    nac: [
      { st: [[2.6, 1.0, 0.44, 0.1, 5, 0.75], [1, 1.32, 0.5, -0.05, 5, 0.85], [-1.5, 1.6, 0.56, -0.1, 5, 0.75], [-4.5, 1.6, 0.58, -0.08, 5, 0.75], [-6.6, 1.5, 0.5, -0.05, 5, 0.72], [-7.8, 1.25, 0.38, 0, 4, 0.7], [-8.4, 1.0, 0.3, 0.06, 4, 0.6]] },
      { st: [[0.6, 0.42, 0.4, -1.02, 4.5, 1.32], [-1.2, 0.56, 0.46, -1.06, 3.4, 1.42], [-3.5, 0.7, 0.52, -1.04, 2.6, 1.46], [-5.8, 0.76, 0.55, -0.98, 2.2, 1.42], [-7.4, 0.73, 0.52, -0.9, 2, 1.38], [-8.3, 0.66, 0.46, -0.84, 2, 1.38]], dark: true },
    ],
    intake: [3.15, 1.5, 0.94, 1.72, 0.42, -1.0, 1.3], noz: [[-8.2, -9.35, 1.38, -0.19, 0.64]],
    wing: [w(3.0, -4.3, 1.6, 0.36, 0.2), w(0.9, -4.35, 2.45, 0.38, 0.42), w(-1.24, -4.38, 3.4, 0.4, 0.38), w(-2.55, -4.5, 7.2, 0.42, 0.24), w(-3.25, -4.62, 9.3, 0.44, 0.15), w(-3.75, -4.66, 9.7, 0.44, 0.08)],
    swept: [w(3.0, -5.2, 1.6, 0.36, 0.2), w(0.9, -5.9, 2.45, 0.38, 0.4), w(-1.24, -7.0, 3.35, 0.4, 0.38), w(-5.0, -8.6, 4.3, 0.42, 0.24), w(-8.0, -9.3, 5.0, 0.43, 0.13), w(-9.0, -9.45, 5.15, 0.43, 0.07)],
    tail: [w(-5.6, -8.35, 2.0, -0.12, 0.2), w(-6.0, -9.2, 2.7, -0.12, 0.18), w(-8.3, -9.52, 4.75, -0.12, 0.09), w(-8.75, -9.5, 4.98, -0.12, 0.05)],
    fins: [{ y: 1.55, root: [-5.5, -8.85, 0.45], tip: [-8.35, -9.5, 3.3], cant: 5, col: 0x1d1f22, band: 0xc9a63a }, { y: 1.62, root: [-4.3, -7.2, -0.85], tip: [-5, -6.9, -1.5], cant: -12, t: 0.1 }],
    stores: [[2.0, 0.42, -1.18, 3.98, 0.19, 0xdcdcd4], [-1.7, 0.42, -0.72, 3.98, 0.19, 0xdcdcd4], [1.2, 2.35, -0.35, 3.66, 0.1, 0xd6d6cf]],
    extra: (g, c) => {
      // Gold trim, glove seals, spine, beaver tail, chin pod, black walkways and engine access panels.
      loft(g, [[7.6, 0.13, -0.95, -1.24], [7.1, 0.2, -0.95, -1.36], [5.9, 0.16, -0.95, -1.3]], () => c.low, { seg: 10, sub: 1, cap: DK }); g.tube([9.5, 0, -0.54], [10.2, 0, -0.55], 0.025, 0.012, DK, 5);
      loft(g, [[-7.2, 0.52, 0.42, -0.05, 4], [-8.6, 0.44, 0.3, 0.02, 4], [-9.6, 0.34, 0.2, 0.08, 4]], () => shade(c.top, 0.9), { seg: 12, sub: 1, cap: DK });
      mirror((s) => { const gold = hex(0xc9a63a); for (let i = 0; i < 8; i++) { const x = 6.9 - i * 0.55, h = [0.6, 0.655, 0.71, 0.75, 0.782, 0.808, 0.822, 0.83][i]; g.box(x, s * h, -0.2 - i * 0.015, 0.56, 0.06, 0.16, gold, gold, K.CANVAS, -s * 0.08); } g.box(-2.6, s * 1.62, 0.562, 5.2, 0.05, 0.02, shade(c.top, 0.5), shade(c.top, 0.5), K.CANVAS); g.box(-1.5, s * 2.42, 0.6, 2.2, 0.07, 0.03, DK, shade(c.top, 0.55), K.CANVAS); g.box(1.9, s * 1.32, 0.5, 1.0, 0.55, 0.02, DK, shade(c.top, 0.42), K.DARK); g.box(-6.2, s * 1.1, 0.545, 1.7, 0.1, 0.03, c.top, shade(c.top, 1.2), K.CANVAS); g.tube([-9.0, s * 1.78, 3.25], [-9.55, s * 1.78, 3.25], 0.06, 0.03, WHITE, 5); });
    },
  },
  fa18: {
    top: LOWVIS, low: LOWV2, radome: [7.35, 0x7d878d], mark: [-1.0, 4.3, 0.42],
    body: [[8.55, 0.02, -0.28, -0.32], [8, 0.2, -0.1, -0.5], [7.2, 0.38, 0.12, -0.68], [6, 0.56, 0.36, -0.82], [4.5, 0.66, 0.5, -0.88], [2.5, 0.72, 0.72, -0.9, 2.3], [0, 0.95, 0.72, -0.92, 2.6], [-3, 1.02, 0.6, -0.88, 2.8], [-5.6, 1.02, 0.42, -0.74, 2.8], [-7.2, 0.95, 0.28, -0.6, 2.8]],
    canopy: [[6.3, 0.05, 0.34, 0.2], [5.8, 0.34, 0.66, 0.1], [5, 0.47, 1.02, 0.1], [4.1, 0.49, 1.14, 0.15], [3.1, 0.42, 1.02, 0.25], [2.1, 0.12, 0.8, 0.4]], frames: [5.2, 3.1],
    nac: [{ st: [[1.75, 0.36, 0.1, -0.82, 3, 1.05], [0, 0.45, 0.2, -0.86, 3, 0.98], [-3.5, 0.5, 0.25, -0.86, 2.6, 0.72], [-6.6, 0.5, 0.2, -0.74, 2, 0.52]], dark: true }], noz: [[-7.0, -8.3, 0.52, -0.26, 0.49]],
    wing: [w(5.3, -2.6, 0.55, 0.32, 0.1), w(3.6, -2.7, 1.05, 0.32, 0.16), w(1.9, -2.75, 1.5, 0.32, 0.26), w(1.2, -2.8, 1.75, 0.32, 0.26), w(-0.75, -2.62, 5.5, 0.24, 0.12), w(-0.95, -2.6, 5.72, 0.24, 0.06)], fold: { y: 4.1, how: 'up', ang: 98 },
    tail: [w(-4.9, -7.3, 1.0, -0.12, 0.18), w(-5.6, -8.0, 1.6, -0.14, 0.15), w(-7.3, -8.55, 3.3, -0.2, 0.06)],
    fins: [{ y: 1.0, root: [-2.5, -5.4, 0.35], tip: [-4.9, -6.35, 3.05], cant: 20 }], stores: [[-0.9, 5.82, 0.24, 2.9, 0.065, 0xd2d3ce], [0.4, 0, -1.25, 5.2, 0.38, LOWV2], [-0.3, 2.9, -0.35, 3.66, 0.1, 0xd6d6cf]],
    extra: (g, c) => { mirror((s) => { g.box(0.6, s * 0.92, 0.52, 2.4, 0.1, 0.05, c.top, shade(c.top, 0.6), K.CANVAS); g.box(3.4, s * 0.98, 0.42, 2.4, 0.5, 0.012, DK, shade(c.top, 0.72), K.CANVAS, -s * 0.22); }); },
  },
  a6: {
    top: GULL, low: BELLY, radome: [6.9, 0xc8c4b2], mark: [-0.7, 5.4, 0.42],
    body: [[8.35, 0.08, -0.2, -0.35], [8.15, 0.45, 0.16, -0.68], [7.6, 0.78, 0.46, -0.98], [6.8, 0.98, 0.66, -1.12], [5.4, 1.08, 0.82, -1.16], [3, 1.06, 0.92, -1.1], [0.5, 0.9, 0.92, -0.85], [-2.5, 0.64, 0.84, -0.48], [-5.5, 0.42, 0.74, -0.12], [-7.7, 0.18, 0.62, 0.16], [-8.4, 0.06, 0.5, 0.3]],
    canopy: [[6.7, 0.1, 0.6, 0.4], [6.2, 0.56, 1.02, 0.3], [5.5, 0.74, 1.42, 0.3], [4.6, 0.76, 1.55, 0.35], [3.6, 0.66, 1.42, 0.45], [2.5, 0.3, 1.08, 0.6]], frames: [5.6, 4.0],
    nac: [{ st: [[4.4, 0.4, 0.05, -0.95, 2.6, 1.22], [3, 0.52, 0.1, -1.12, 2.4, 1.22], [0.5, 0.5, 0.02, -1.08, 2.2, 1.15], [-1.4, 0.36, -0.15, -0.85, 2, 1.02]], dark: true }],
    wing: [w(3.3, -2.0, 0.8, 0.3, 0.55), w(2.5, -2.0, 1.4, 0.3, 0.5), w(1.0, -2.05, 4, 0.28, 0.36), w(-0.75, -2.25, 7.75, 0.26, 0.2), w(-1.1, -2.2, 8.08, 0.26, 0.1)], fold: { y: 3.9, how: 'up', ang: 108 },
    tail: [w(-5.7, -7.7, 0.2, 0.5, 0.22), w(-6.95, -8.2, 2.9, 0.5, 0.12), w(-7.2, -8.15, 3.1, 0.5, 0.06)], fins: [{ y: 0, root: [-4.4, -7.7, 0.62], tip: [-7.0, -8.4, 3.55], col: 0xa3aaac, band: 0x3c5a78 }],
    stores: [[0.3, 2.5, -0.35, 3.8, 0.2, 0x5c6350], [0.1, 3.5, -0.35, 3.8, 0.2, 0x5c6350], [0.7, 0, -1.5, 5.2, 0.34, 0xd2d3ce]],
    extra: (g, c) => { g.tube([6.9, 0, 0.62], [6.75, 0, 1.15], 0.07, 0.06, c.top, 6); g.tube([6.75, 0, 1.15], [7.7, 0, 1.35], 0.06, 0.04, WHITE, 6); mirror((s) => { g.box(-1.0, s * 5.8, 0.4, 0.14, 3.6, 0.03, DK, shade(c.top, 0.55), K.CANVAS, -s * 0.24); g.box(-1.65, s * 7.9, 0.26, 1.0, 0.1, 0.1, c.top, c.top, K.CANVAS); }); },
  },
  ea6: {
    top: GULL, low: BELLY, radome: [8.1, 0xc8c4b2], mark: [-1.6, 5.4, 0.42],
    body: [[9.1, 0.08, -0.2, -0.35], [8.9, 0.45, 0.16, -0.68], [8.4, 0.78, 0.46, -0.98], [7.6, 0.98, 0.66, -1.12], [6.2, 1.08, 0.82, -1.16], [2.5, 1.06, 0.92, -1.1], [-0.4, 0.9, 0.92, -0.85], [-3.4, 0.64, 0.84, -0.48], [-6.4, 0.42, 0.74, -0.12], [-8.5, 0.18, 0.62, 0.16], [-9.0, 0.06, 0.5, 0.3]],
    canopy: [[7.5, 0.1, 0.6, 0.4], [7, 0.56, 1.02, 0.3], [6.3, 0.74, 1.42, 0.3], [5.2, 0.76, 1.52, 0.35], [4.2, 0.75, 1.5, 0.4], [3.1, 0.68, 1.42, 0.45], [2, 0.3, 1.08, 0.6]], frames: [6.4, 5, 4.6, 3.0],
    nac: [{ st: [[3.6, 0.4, 0.05, -0.95, 2.6, 1.22], [2.2, 0.52, 0.1, -1.12, 2.4, 1.22], [-0.3, 0.5, 0.02, -1.08, 2.2, 1.15], [-2.2, 0.36, -0.15, -0.85, 2, 1.02]], dark: true }],
    wing: [w(2.5, -2.8, 0.8, 0.3, 0.55), w(1.7, -2.8, 1.4, 0.3, 0.5), w(0.2, -2.85, 4, 0.28, 0.36), w(-1.55, -3.05, 7.75, 0.26, 0.2), w(-1.9, -3.0, 8.08, 0.26, 0.1)], fold: { y: 3.9, how: 'up', ang: 108 },
    tail: [w(-6.5, -8.5, 0.2, 0.5, 0.22), w(-7.75, -9.0, 2.9, 0.5, 0.12), w(-8, -8.95, 3.1, 0.5, 0.06)], fins: [{ y: 0, root: [-5.2, -8.5, 0.62], tip: [-7.6, -9.0, 3.2] }],
    stores: [[-0.5, 2.5, -0.4, 4.2, 0.3, 0xc9cbc6], [-0.7, 4.2, -0.4, 4.2, 0.3, 0xc9cbc6], [0, 0, -1.55, 4.2, 0.3, 0xc9cbc6]],
    extra: (g, c) => { loft(g, [[-6.9, 0.05, 3.5, 3.4], [-7.3, 0.28, 3.75, 3.15], [-8.6, 0.28, 3.75, 3.15], [-9.4, 0.12, 3.6, 3.3]], () => shade(c.low, 1.03), { seg: 12, sub: 2, cap: DK }); g.tube([7.6, 0.2, 0.62], [7.55, 0.2, 1.15], 0.07, 0.06, c.top, 6); g.tube([7.55, 0.2, 1.15], [8.6, 0.32, 1.35], 0.06, 0.04, WHITE, 6); },
  },
  sharrier: {
    top: 0x4a5560, low: 0xc6c9c6, radome: [6.5, 0x23282c], mark: [-1.4, 2.7, 0.5], sign: 'roundel',
    body: [[7.2, 0.06, 0.06, -0.06], [6.8, 0.26, 0.26, -0.3], [6.0, 0.42, 0.44, -0.52], [4.6, 0.56, 0.62, -0.74], [2.9, 0.74, 0.74, -0.86, 2.3], [1.4, 0.98, 0.84, -0.9, 2.6], [-0.6, 0.96, 0.84, -0.86, 2.5], [-2.8, 0.66, 0.66, -0.6], [-5, 0.36, 0.46, -0.2], [-7.1, 0.12, 0.28, 0.02]],
    canopy: [[5.5, 0.08, 0.6, 0.4], [5.0, 0.34, 0.98, 0.35], [4.3, 0.44, 1.26, 0.4], [3.6, 0.42, 1.24, 0.45], [2.8, 0.2, 0.92, 0.55]], frames: [4.75, 3.2], intake: [2.7, 2.5, 0.62, 1.3, 0.56, -0.6, 1.6],
    wing: [w(1.9, -1.9, 0.6, 0.78, 0.36), w(0.7, -2.0, 1.9, 0.62, 0.24), w(-0.9, -2.5, 3.5, 0.32, 0.13), w(-1.4, -2.5, 3.84, 0.27, 0.06)], tail: [w(-4.7, -6.5, 0.3, 0.36, 0.16), w(-5.9, -7.0, 2.1, -0.06, 0.07)], fins: [{ y: 0, root: [-3.9, -6.5, 0.4], tip: [-6.0, -7.0, 2.25] }],
    noz: [[1.0, 0.5, 1.02, -0.25, 0.3], [-1.3, -1.8, 0.96, -0.2, 0.3]], stores: [[0.1, 2.0, 0.1, 3.0, 0.2, 0x4a5560], [0.2, 2.95, 0.02, 2.85, 0.064, 0xd6d6cf]],
  },
  yak38: {
    top: 0x3f5a72, low: 0x5f7a6a, mark: [-2.4, 2.5, 0.42], sign: 'red',
    body: [[7.7, 0.06, 0.06, -0.06], [7.1, 0.28, 0.28, -0.3], [6.0, 0.48, 0.52, -0.56], [4.2, 0.66, 0.74, -0.78, 2.3], [1.5, 0.8, 0.86, -0.82, 2.6], [-1.5, 0.78, 0.84, -0.8, 2.5], [-4.4, 0.6, 0.68, -0.56], [-7.2, 0.28, 0.4, -0.12], [-7.7, 0.1, 0.3, 0]],
    canopy: [[6.0, 0.08, 0.6, 0.4], [5.5, 0.34, 0.98, 0.4], [4.8, 0.4, 1.18, 0.4], [4.1, 0.36, 1.12, 0.45], [3.2, 0.12, 0.84, 0.6]], frames: [5.2, 4.3], intake: [3.5, 3.3, 0.66, 1.18, 0.5, -0.6, 1.8],
    wing: [w(0.6, -3.0, 0.6, 0.12, 0.3), w(-0.7, -3.1, 2.2, 0.04, 0.2), w(-1.7, -3.3, 3.4, -0.04, 0.12), w(-2, -3.3, 3.64, -0.06, 0.06)], fold: { y: 2.3, how: 'up', ang: 92 }, tail: [w(-5.6, -7.2, 0.3, 0.36, 0.16), w(-6.8, -7.8, 1.9, 0.44, 0.07)], fins: [{ y: 0, root: [-4.4, -7.3, 0.5], tip: [-6.9, -8.1, 2.8] }],
    noz: [[-2.6, -3.3, 0.72, -0.5, 0.36]], stores: [[-1.0, 1.7, -0.28, 3.4, 0.14, 0xb8bcb6]],
    extra: (g, c) => { g.box(2.9, 0, 0.84, 2.0, 0.9, 0.06, shade(c.top, 0.8), DK, K.GRATE); },
  },
  a7: {
    top: GULL, low: BELLY, radome: [6.35, 0x3a3f42], mark: [-1.5, 4.2, 0.92],
    body: [[7.05, 0.1, 0.12, -0.05], [6.8, 0.3, 0.36, -0.3], [6.4, 0.46, 0.5, -0.78, 2.3], [5.4, 0.62, 0.72, -1.04, 2.5], [3.5, 0.74, 0.86, -1.12, 2.7], [0.5, 0.78, 0.92, -1.1, 2.7], [-2.5, 0.76, 0.86, -0.98, 2.5], [-5, 0.64, 0.72, -0.72, 2.2], [-6.6, 0.52, 0.54, -0.48]],
    canopy: [[5.6, 0.08, 0.72, 0.5], [5.2, 0.36, 1.02, 0.4], [4.6, 0.46, 1.32, 0.4], [3.8, 0.46, 1.38, 0.45], [2.9, 0.36, 1.22, 0.5], [1.8, 0.1, 0.95, 0.6]], frames: [4.7, 3.1], noz: [[-6.5, -7.1, 0, 0.03, 0.5]],
    wing: [w(2.7, -2.0, 0.5, 0.82, 0.42), w(2.2, -2.05, 1.1, 0.82, 0.4), w(0.5, -2.2, 3.6, 0.74, 0.26), w(-0.75, -2.35, 5.6, 0.68, 0.16), w(-1.1, -2.35, 5.9, 0.68, 0.08)], fold: { y: 3.65, how: 'up', ang: 96 },
    tail: [w(-3.7, -6.1, 0.5, 0.05, 0.2), w(-5.55, -6.75, 2.55, 0.16, 0.1), w(-5.8, -6.75, 2.76, 0.17, 0.05)], fins: [{ y: 0, root: [-2.0, -6.3, 0.78], tip: [-5.1, -6.7, 3.35], col: 0xa3aaac, band: 0x8e2f2a }],
    stores: [[0.2, 2.3, 0.05, 2.5, 0.17, 0x5c6350], [0.1, 3.1, 0.02, 2.5, 0.17, 0x5c6350], [2.4, 0.95, -0.2, 2.85, 0.064, 0xd6d6cf]],
    extra: (g, c) => { const n = 12, r = (k: number, x: number): V3[] => Array.from({ length: n }, (_, i): V3 => { const a = (i / n) * 6.2832; return [x, Math.cos(a) * 0.42 * k, -0.45 + Math.sin(a) * 0.3 * k]; }), A = r(1.1, 6.72), B = r(0.8, 6.5); for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.tube(A[i], A[j], 0.06, 0.06, shade(c.top, 1.1), 5, K.CANVAS, false); g.tri([6.55, 0, -0.45], A[i], A[j], DK, K.DARK); g.tri([6.55, 0, -0.45], A[j], A[i], DK, K.DARK); } void B; },
  },
  e2: {
    top: GULL, low: BELLY, mark: [0.6, 8.6, 1.25],
    body: [[8.7, 0.06, -0.05, -0.2], [8.4, 0.48, 0.34, -0.6], [7.7, 0.82, 0.66, -0.94], [6.6, 1.0, 0.9, -1.1], [4, 1.06, 1.0, -1.14], [0, 1.06, 1.0, -1.12], [-3, 0.92, 0.98, -0.84], [-6, 0.56, 0.88, -0.2], [-8.3, 0.22, 0.76, 0.3]],
    canopy: [[7.8, 0.3, 0.74, 0.4], [7.4, 0.66, 1.08, 0.4], [6.8, 0.8, 1.26, 0.45], [6, 0.74, 1.16, 0.5], [5.2, 0.4, 1.02, 0.7]], frames: [7.35, 6.7], fold: { y: 4.0, how: 'back' },
    wing: [w(2.5, -1.1, 0.6, 0.98, 0.5), w(2.45, -1.1, 3.8, 1.02, 0.46), w(1.75, -0.45, 11.9, 1.22, 0.2), w(1.5, -0.3, 12.28, 1.22, 0.1)],
    tail: [w(-6.6, -8.3, 0.1, 0.8, 0.2), w(-6.8, -8.3, 2, 1.1, 0.17), w(-7.0, -8.3, 4.0, 1.42, 0.13)], fins: [{ y: 4.0, root: [-6.9, -8.5, 0.55], tip: [-7.4, -8.5, 2.6], t: 0.15 }, { y: 1.95, root: [-6.9, -8.4, 1.1], tip: [-7.3, -8.4, 2.55], t: 0.15 }],
    nac: [{ st: [[4.4, 0.3, 0.72, 0.1, 2, 3.25], [3.6, 0.48, 0.98, -0.25, 2.2, 3.25], [2, 0.52, 1.08, -0.42, 2.2, 3.25], [-0.4, 0.42, 0.98, -0.2, 2, 3.25], [-2.0, 0.22, 0.62, 0.1, 2, 3.25]], dark: true }],
    extra: (g, c, state) => {
      const x = -1.2, r = 3.66; for (const [a, b] of [[0.6, 0.75], [-0.6, 0.75], [0.6, -0.75], [-0.6, -0.75]]) g.tube([x + a, b, 0.9], [x + a * 0.6, b * 0.5, 2.2], 0.09, 0.09, c.top, 6);
      const prof: [number, number][] = [[0.02, 2.62], [r * 0.45, 2.6], [r * 0.8, 2.52], [r * 0.97, 2.38], [r, 2.28], [r * 0.96, 2.18], [r * 0.75, 2.06], [0.02, 1.98]]; g.skin(prof.map(([q, z]) => Array.from({ length: 36 }, (_, i): V3 => { const a = (i / 36) * 6.2832; return [x + Math.cos(a) * q, Math.sin(a) * q, z]; })), (i) => (i < 4 ? shade(c.top, 1.05) : c.low), K.CANVAS); g.box(x, 0, 2.6, 0.95, r * 1.1, 0.035, DK, shade(c.top, 0.72), K.CANVAS);
      mirror((s) => { const y = s * 3.25; loft(g, [[5.15, 0.02, 0.42, 0.4, 2, 3.25], [4.8, 0.22, 0.63, 0.19, 2, 3.25], [4.35, 0.3, 0.71, 0.11, 2, 3.25]], () => DK, { seg: 10, sub: 1, side: s }); if (state === 'flying') g.cyl(4.7, y, 0.4, 0.43, 0.14, 2.05, hex(0x3a3f42), hex(0x4c5254), K.GRATE, 1, 18); else for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.5; g.tube([4.7, y, 0.41], [4.7, y + Math.cos(a) * 2.05, 0.41 + Math.sin(a) * 2.05], 0.15, 0.12, DK, 5); } });
    },
  },
  s3: {
    top: GULL, low: BELLY, radome: [7.3, 0xc8c4b2], mark: [-0.6, 7.2, 1.2],
    body: [[8.15, 0.05, -0.2, -0.32], [7.8, 0.44, 0.2, -0.72], [7.1, 0.82, 0.56, -1.05], [6, 1.06, 0.84, -1.24, 2.2], [3.5, 1.12, 1.02, -1.28, 2.4], [-1, 1.12, 1.02, -1.24, 2.4], [-3.8, 0.88, 0.98, -0.8, 2.2], [-6.4, 0.48, 0.86, -0.05], [-8.1, 0.16, 0.7, 0.35]],
    canopy: [[7.1, 0.2, 0.62, 0.4], [6.6, 0.68, 1.0, 0.3], [5.9, 0.88, 1.24, 0.35], [5.0, 0.84, 1.24, 0.5], [4, 0.5, 1.08, 0.7]], frames: [6.3, 5.6, 4.9], fold: { y: 4.6, how: 'up', ang: 150 },
    wing: [w(2.3, -2.2, 0.7, 0.96, 0.6), w(2.1, -2.2, 1.4, 0.96, 0.56), w(1.1, -2.1, 4.8, 0.98, 0.42), w(-0.2, -1.85, 10.1, 1.02, 0.2), w(-0.6, -1.8, 10.45, 1.02, 0.1)],
    tail: [w(-5.3, -7.6, 0.3, 0.82, 0.24), w(-6.7, -7.95, 3.85, 0.86, 0.12), w(-7, -7.9, 4.1, 0.86, 0.06)], fins: [{ y: 0, root: [-3.6, -7.8, 0.9], tip: [-6.4, -8.1, 4.4], t: 0.34 }],
    nac: [{ st: [[2.7, 0.62, 0.42, -0.86, 2, 2.45], [2.2, 0.74, 0.54, -0.98, 2, 2.45], [0.8, 0.78, 0.58, -1.02, 2, 2.45], [-0.8, 0.6, 0.4, -0.84, 2, 2.45], [-1.7, 0.36, 0.14, -0.58, 2, 2.45]], dark: true }],
    extra: (g, c) => mirror((s) => { g.box(0.4, s * 2.45, 0.5, 1.8, 0.2, 0.4, c.top, c.top, K.CANVAS); }),
  },
};

/** Propeller aircraft. Stations are generated from a handful of measurements. Metres. */
interface Prop { len: number; span: number; chord: number; tip: number; body: number; tail: number; nose: 'radial' | 'inline'; col: V3; mid?: V3; belly: V3; canopy: [number, number]; fold: 'back' | 'up' | 'none'; foldAt: number; gull?: boolean; high?: number; round?: number; mark: Mark; floats?: 'one' | 'two' | 'boat'; razor?: boolean; blades?: number; cowl?: V3; spats?: boolean; /** biplane with open cockpits and fixed wheels */ bi?: boolean }
function propPlane(o: Prop, state: string): Geo {
  const g = new Geo(), folded = state === 'folded', flying = state === 'flying', L = o.len, n = L * 0.4, b = o.body, h = o.span / 2, wx = L * 0.13, seg = flying ? 20 : 14, sub = flying ? 3 : 2, boat = o.floats === 'boat', mid = o.mid ?? o.col;
  const skin = (_: number, up: number): V3 => (up > 0.35 ? o.col : up > -0.45 ? mid : o.belly);
  if (boat) loft(g, [[n + 0.9, 0.06, 0.1, -0.1], [n + 0.4, 0.5, 0.42, -0.55], [n - 0.8, 0.72, 0.62, -0.95, 2.4], [0.6, 0.76, 0.6, -1.05, 2.6], [-1.4, 0.6, 0.55, -0.8, 2.4], [-3.4, 0.34, 0.6, -0.05], [-L * 0.55, 0.12, 0.72, 0.42]], skin, { seg, sub });
  else loft(g, [[n - 0.95, b * 0.96, b * 0.95, -b * 1.0], [n * 0.45, b * 0.93, b * 1.06, -b * 1.12, 2.2], [0.6, b * 0.86, b * 1.12, -b * 1.1, 2.2], [-L * 0.14, b * 0.68, b * 1.02, -b * 0.82], [-L * 0.32, b * 0.42, b * 0.78, -b * 0.36], [-L * 0.48, b * 0.2, b * 0.6, 0], [-L * 0.57, 0.04, b * 0.42, b * 0.24]], skin, { seg, sub });
  if (o.nose === 'radial') {
    // Ring cowl with a dark face, cylinders behind it, cowl flaps and exhaust stains.
    loft(g, [[n, b * 0.84, b * 0.84, -b * 0.86], [n - 0.1, b * 0.99, b * 0.99, -b * 1.02], [n - 0.5, b * 1.08, b * 1.08, -b * 1.12], [n - 1.15, b * 1.04, b * 1.04, -b * 1.08]], o.cowl ? () => o.cowl! : skin, { seg, sub: 2 }); g.cyl(n - 1.15, 0, 0, 0.001, 0.01, 0.01, DK);
    for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.2832; g.tube([n - 0.18, Math.cos(a) * b * 0.25, Math.sin(a) * b * 0.25], [n - 0.18, Math.cos(a) * b * 0.8, Math.sin(a) * b * 0.8], 0.09, 0.09, hex(0x4a4c4c), 5); } g.tube([n - 0.32, 0, 0], [n - 0.3, 0, 0], b * 0.95, b * 0.95, DK, 16, K.DARK); g.tube([n - 0.3, 0, 0], [n + 0.12, 0, 0], b * 0.3, b * 0.2, hex(0x6a6d6d), 10);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832 + 0.13; if (Math.sin(a) < -0.7) continue; g.tube([n - 1.12, Math.cos(a) * b * 1.05, Math.sin(a) * b * 1.05], [n - 1.42, Math.cos(a) * b * 1.13, Math.sin(a) * b * 1.13], 0.07, 0.05, shade(o.col, 0.75), 4, K.CANVAS); }
    mirror((s) => { g.tube([n - 1.2, s * b * 0.92, -b * 0.5], [n - 1.7, s * b * 0.98, -b * 0.55], 0.1, 0.08, DK, 7, K.DARK); });
  }
  else if (!boat) { loft(g, [[n + 0.1, b * 0.3, b * 0.3, -b * 0.3], [n - 0.1, b * 0.5, b * 0.52, -b * 0.7], [n - 1, b * 0.8, b * 0.84, -b * 1.05, 2.3], [n - 2.2, b * 0.95, b * 1.02, -b * 1.12, 2.2]], skin, { seg, sub: 2 }); loft(g, [[wx - 0.4, 0.1, -b * 1.05, -b * 1.2], [wx + 0.6, 0.42, -b, -b * 1.72], [wx + 1.4, 0.4, -b, -b * 1.72], [wx + 1.5, 0.36, -b, -b * 1.66]].reverse() as St[], () => o.belly, { seg: 12, sub: 1, cap: DK }); mirror((s) => { for (let i = 0; i < 6; i++) g.tube([n - 0.8 - i * 0.28, s * b * 0.74, b * 0.34], [n - 0.95 - i * 0.28, s * b * 0.92, b * 0.38], 0.05, 0.05, DK, 5, K.DARK); }); }
  if (o.bi) {
    for (const [x, r] of [[0.9, 0.42], [-0.6, 0.4], [-1.9, 0.36]]) { g.cyl(x, 0, b * 0.95, b * 1.1, r, r * 0.95, shade(o.col, 0.9), hex(0x2a2620), K.CANVAS, 1, 14); g.box(x + r, 0, b * 1.08, 0.05, 0.5, 0.24, GLASS, GLASS, K.GLASS); }
    const zl = -b * 0.7, zh = b * 2.15, up = (yy: number): V3 => [wx + 0.5, yy, zh], lo = (yy: number): V3 => [wx + 0.15, yy, zl]; mirror((s) => { for (const yy of [1.1, 4.7]) for (const dx of [0.75, -0.75]) { const a = lo(s * yy), c = up(s * yy); g.tube([a[0] + dx, a[1], a[2]], [c[0] + dx, c[1], c[2]], 0.055, 0.055, mid, 5, K.CANVAS); } g.tube(lo(s * 1.1), up(s * 4.7), 0.02, 0.02, DK, 4); g.tube(up(s * 1.1), lo(s * 4.7), 0.02, 0.02, DK, 4); g.tube([wx + 0.6, s * 0.6, -b], [wx + 0.6, s * 1.5, -b - 1], 0.1, 0.08, mid, 6, K.CANVAS); g.tube([wx + 0.6, s * 1.42, -b - 1], [wx + 0.6, s * 1.66, -b - 1], 0.4, 0.4, DK, 12, K.DARK); });
  }
  // Greenhouse canopy with close-set frames.
  if (!boat && !o.bi) { const [c0, c1] = o.canopy, l = c1 - c0, zt = b * (o.razor ? 1.75 : 1.62), cw = b * 0.6; loft(g, [[c1 + 0.45, 0.08, b * 1.04, b * 0.7], [c1 + 0.05, cw * 0.86, zt * 0.93, b * 0.6], [c1 - l * 0.3, cw, zt, b * 0.55], [c0 + l * 0.25, cw * 0.94, zt * 0.96, b * 0.55], [c0, cw * 0.55, b * 1.18, b * 0.55]], () => hex(0x4b626c), { seg, sub: 2, kind: K.GLASS }); const f = Math.max(2, Math.round(l / 0.6)); for (let i = 0; i <= f; i++) { const x = c1 - (l * 0.88 * i) / f, q = 1 - 0.07 * i / f, W = cw * (i ? q : 0.87), Z = zt * (i ? q : 0.935), m = (Z + b * 0.55) / 2, r = (Z - b * 0.55) / 2; for (let k = 0; k < 8; k++) { const p = (j: number): V3 => { const a = (j / 8) * Math.PI; return [x, Math.cos(a) * W * 1.03, m + Math.sin(a) * r * 1.04]; }; g.tube(p(k), p(k + 1), 0.034, 0.034, shade(o.col, 1.5), 4, K.CANVAS, false); } } mirror((s) => g.tube([c1, s * cw * 0.72, zt * 0.86], [c0 + l * 0.2, s * cw * 0.72, zt * 0.84], 0.022, 0.022, o.col, 4, K.CANVAS, false)); }
  // Wings, with rounded tips and dihedral outboard; the Corsair gets its cranked gull.
  const zw = boat ? 1.75 : o.high ?? -b * 0.5, ch = (y: number) => o.chord + (o.tip - o.chord) * Math.pow(y / h, 1.15), rd = o.round ?? 0.9, sec = (y: number): Sec => { const k = y > h * rd ? Math.sqrt(Math.max(0.04, 1 - Math.pow((y - h * rd) / (h * (1.001 - rd)), 2))) : 1, c = ch(y) * k, z = o.gull ? (y < 2 ? zw - (y - 0.4) * 0.34 : zw - 0.54 + (y - 2) * 0.17) : zw + Math.max(0, y - h * 0.25) * 0.075; return [wx + c * 0.42 - ch(y) * (1 - k) * 0.08, wx - c * 0.58 - ch(y) * (1 - k) * 0.02, y, z, ch(y) * 0.145 * (0.4 + 0.6 * k)]; };
  const ys = [o.bi ? 0.02 : b * 0.4, ...(o.gull ? [1.2, 2] : [h * 0.25]), h * 0.5, h * 0.75, h * rd, h * (rd + (1 - rd) * 0.5), h * (rd + (1 - rd) * 0.85), h * 0.999], W = ys.map(sec); wings(g, W, o.col, o.belly, folded && o.fold !== 'none', { y: h * o.foldAt, how: o.fold === 'back' ? 'back' : 'up', ang: 98 });
  if (o.bi) wings(g, W.map((q): Sec => [q[0] - 0.35, q[1] - 0.35, q[2], -b * 0.7 + q[2] * 0.03, q[4]]), o.col, o.belly, folded && o.fold !== 'none', { y: h * o.foldAt, how: 'back' });
  if (boat) { const low: Sec[] = W.map((q) => [q[0] - 0.15, q[1] - 0.15, q[2], q[3] - 1.9, q[4]]); wings(g, low, o.col, o.belly, false); mirror((s) => { for (const y of [2.2, 5.3]) for (const d of [0.55, -0.6]) g.tube([wx + d - 0.1, s * y, zw - 1.75], [wx + d, s * y, zw + 0.1], 0.05, 0.05, mid, 5); loft(g, [[1.9, 0.04, -0.75, -0.8, 2, 4.9], [1.3, 0.28, -0.5, -1.02, 2, 4.9], [-0.6, 0.08, -0.55, -0.75, 2, 4.9]], () => o.belly, { seg: 10, sub: 2, side: s }); }); loft(g, [[2.0, 0.42, 1.55, 0.75], [1.2, 0.56, 1.7, 0.6], [-0.4, 0.42, 1.5, 0.75], [-1.3, 0.12, 1.2, 1.0]], () => mid, { seg: 14, sub: 2, cap: DK }); loft(g, [[3.9, 0.45, 0.7, 0.3, 3], [3.4, 0.6, 1.16, 0.3, 3], [2.2, 0.62, 1.2, 0.3, 3], [1.6, 0.4, 0.8, 0.3, 3]], () => GLASS, { seg: 14, sub: 1, kind: K.GLASS }); for (const x of [3.3, 2.75, 2.2]) g.box(x, 0, 1.17, 0.07, 1.1, 0.03, o.col, o.col, K.CANVAS); }
  const t = o.tail / 2, tx = -L * 0.44, tz = boat ? 1.75 : b * 0.42; wings(g, [w(tx, tx - L * 0.13, 0.05, tz, 0.16), w(tx - 0.1, tx - L * 0.13, t * 0.5, tz, 0.13), w(tx - 0.28, tx - L * 0.125, t * 0.85, tz, 0.09), w(tx - 0.6, tx - L * 0.105, t, tz, 0.05)], o.col, o.belly, false);
  const fz = b * 0.3 + (boat ? 0.3 : 0), ft = fz + (boat ? 2 : L * 0.155); foil(g, [{ a: [-L * 0.36, 0, fz], b: [-L * 0.575, 0, fz], t: 0.18 }, { a: [-L * 0.44, 0, fz + (ft - fz) * 0.45], b: [-L * 0.585, 0, fz + (ft - fz) * 0.45], t: 0.14 }, { a: [-L * 0.475, 0, fz + (ft - fz) * 0.85], b: [-L * 0.575, 0, fz + (ft - fz) * 0.85], t: 0.09 }, { a: [-L * 0.51, 0, ft], b: [-L * 0.555, 0, ft], t: 0.05 }], [0, 1, 0], mid, mid);
  if (o.spats) mirror((s) => { loft(g, [[wx + 1.1, 0.05, -1.05, -1.15, 2, 1.75], [wx + 0.6, 0.2, -0.75, -1.5, 2, 1.75], [wx - 0.2, 0.17, -0.75, -1.4, 2, 1.75], [wx - 0.9, 0.04, -0.9, -1.0, 2, 1.75]], () => mid, { seg: 10, sub: 2, side: s }); g.tube([wx + 0.2, s * 1.75, zw], [wx + 0.2, s * 1.75, -0.9], 0.2, 0.18, mid, 7, K.CANVAS); });
  if (o.floats === 'one') { loft(g, [[n + 0.6, 0.05, -1.55, -1.65], [n - 0.2, 0.36, -1.4, -1.95], [0.5, 0.46, -1.38, -2.1], [-2.2, 0.32, -1.42, -1.85], [-4.0, 0.08, -1.5, -1.6]], () => mid, { seg: 12, sub: 2 }); for (const x of [1.6, -0.6]) g.tube([x, 0, -b], [x, 0, -1.5], 0.16, 0.2, mid, 7, K.CANVAS); mirror((s) => loft(g, [[1.6, 0.04, -0.95, -1.0, 2, h * 0.72], [1.1, 0.16, -0.82, -1.12, 2, h * 0.72], [-0.5, 0.05, -0.88, -1.0, 2, h * 0.72]], () => mid, { seg: 8, sub: 2, side: s })); }
  if (o.floats === 'two') mirror((s) => { loft(g, [[n + 0.3, 0.05, -1.75, -1.85, 2, 1.75], [n - 0.6, 0.38, -1.55, -2.15, 2, 1.75], [0.3, 0.42, -1.55, -2.25, 2, 1.75], [-2.8, 0.1, -1.65, -1.85, 2, 1.75]], () => mid, { seg: 12, sub: 2, side: s }); for (const x of [2.0, 0.2]) { g.tube([x, s * b * 0.7, -b * 0.6], [x, s * 1.75, -1.6], 0.08, 0.1, mid, 6, K.CANVAS); g.tube([x - 0.6, s * 2.1, zw], [x, s * 1.75, -1.6], 0.06, 0.06, mid, 6, K.CANVAS); } });
  const px = boat ? -1.5 : n + 0.28, pz = boat ? 1.1 : 0, R = L * (boat ? 0.12 : 0.18); if (!boat) loft(g, [[px + 0.32, 0.02, 0.02, -0.02], [px + 0.12, 0.17, 0.17, -0.17], [px - 0.2, 0.2, 0.2, -0.2]], () => shade(DK, 1.6), { seg: 10, sub: 2 });
  if (flying) { g.cyl(px, 0, pz - 0.02, pz, 0.1, R, hex(0x3a3f42), hex(0x4c5254), K.GRATE, 1, 18); mirror((s) => g.box(px, s * R * 0.96, pz, 0.12, R * 0.07, 0.02, hex(0xb59a3c), hex(0xb59a3c), K.CANVAS)); }
  else for (let i = 0; i < (o.blades ?? 3); i++) { const a = (i * 6.2832) / (o.blades ?? 3) + 0.4, q = (r: number): V3 => [px, Math.cos(a) * r, pz + Math.sin(a) * r]; g.tube(q(0), q(R * 0.92), 0.13, 0.1, DK, 5); g.tube(q(R * 0.92), q(R), 0.1, 0.05, hex(0xb59a3c), 5); }
  if (!folded) { const y = h * 0.68, q = sec(y), both = o.mark !== 'star'; for (const s of both ? [1, -1] : [1]) badge(g, W, q[0] + (q[1] - q[0]) * 0.42, y, s, Math.min(0.75, ch(y) * 0.36), o.mark); }
  return g;
}
const BLUE = hex(0x2b3d54), MID = hex(0x4d6780), GREY = hex(0xaab3b6), W0 = hex(0xc9cdcb);
const SPEC: Record<string, Prop> = {
  hellcat: { len: 10.2, span: 13.06, chord: 3.1, tip: 1.9, body: 0.78, tail: 5.6, nose: 'radial', col: BLUE, mid: MID, belly: W0, canopy: [-0.7, 1.0], fold: 'back', foldAt: 0.3, mark: 'star' },
  helldiver: { len: 11.2, span: 15.16, chord: 3.4, tip: 1.9, body: 0.8, tail: 6.0, nose: 'radial', col: BLUE, mid: MID, belly: W0, canopy: [-2.6, 1.5], fold: 'up', foldAt: 0.42, mark: 'star', blades: 4 },
  avenger: { len: 12.2, span: 16.5, chord: 3.9, tip: 2.1, body: 0.95, tail: 6.6, nose: 'radial', col: BLUE, mid: MID, belly: W0, canopy: [-2.8, 1.9], fold: 'back', foldAt: 0.3, mark: 'star' },
  wildcat: { len: 8.8, span: 11.6, chord: 2.6, tip: 1.7, body: 0.74, tail: 4.2, nose: 'radial', col: hex(0x4c6275), belly: W0, canopy: [-0.9, 0.8], fold: 'back', foldAt: 0.32, high: 0.05, mark: 'star', round: 0.95 },
  dauntless: { len: 10.1, span: 12.66, chord: 3.0, tip: 1.6, body: 0.72, tail: 5.5, nose: 'radial', col: hex(0x4c6275), belly: W0, canopy: [-2.7, 1.1], fold: 'none', foldAt: 1, mark: 'star' },
  swordfish: { len: 10.9, span: 13.9, chord: 1.95, tip: 1.85, body: 0.66, tail: 4.2, nose: 'radial', col: hex(0x59635a), mid: hex(0x7f8b8d), belly: hex(0x9fb0b4), canopy: [0, 1], fold: 'back', foldAt: 0.2, high: 1.42, mark: 'roundel', bi: true, round: 0.94 },
  fulmar: { len: 12.2, span: 14.1, chord: 3.0, tip: 1.6, body: 0.72, tail: 5.0, nose: 'inline', col: hex(0x59635a), belly: hex(0xa4b2b4), canopy: [-2.9, 1.0], fold: 'back', foldAt: 0.28, mark: 'roundel' },
  corsair: { len: 10.2, span: 12.5, chord: 3.0, tip: 1.9, body: 0.75, tail: 5.0, nose: 'radial', col: BLUE, mid: MID, belly: W0, canopy: [-1.7, -0.1], fold: 'up', foldAt: 0.42, gull: true, mark: 'star' },
  zero: { len: 9.06, span: 12, chord: 2.75, tip: 1.5, body: 0.64, tail: 4.5, nose: 'radial', col: hex(0x9fa394), belly: hex(0xa9ada0), canopy: [-1.7, 0.9], fold: 'none', foldAt: 1, mark: 'sun', cowl: hex(0x22252b), round: 0.86 },
  val: { len: 10.2, span: 14.4, chord: 3.2, tip: 1.7, body: 0.72, tail: 5, nose: 'radial', col: hex(0x3f4f3c), belly: hex(0xa5aaa0), canopy: [-2.6, 1.2], fold: 'up', foldAt: 0.76, mark: 'sun', cowl: hex(0x22252b), round: 0.72, spats: true },
  kate: { len: 10.3, span: 15.5, chord: 3.4, tip: 1.8, body: 0.72, tail: 5.4, nose: 'radial', col: hex(0x3b4b38), belly: hex(0xa0a59c), canopy: [-3.0, 1.2], fold: 'up', foldAt: 0.42, mark: 'sun', cowl: hex(0x2a3029), round: 0.82 },
  ar196: { len: 11.0, span: 12.4, chord: 2.6, tip: 2.1, body: 0.7, tail: 4.4, nose: 'radial', col: hex(0x46543f), belly: hex(0x9fb4bb), canopy: [-2.5, 1.1], fold: 'none', foldAt: 1, mark: 'cross', floats: 'two' },
  walrus: { len: 11.5, span: 14.0, chord: 1.9, tip: 1.7, body: 0.75, tail: 4.6, nose: 'inline', col: hex(0x57635c), belly: hex(0xa7b2b4), canopy: [1.0, 3.2], fold: 'none', foldAt: 1, mark: 'roundel', floats: 'boat', blades: 4 },
  kingfisher: { len: 10.2, span: 10.95, chord: 2.0, tip: 1.6, body: 0.62, tail: 3.8, nose: 'radial', col: hex(0x3a4d60), mid: MID, belly: GREY, canopy: [-2.0, 1.4], fold: 'none', foldAt: 1, mark: 'star', floats: 'one' },
};

interface Helo { len: number; w: number; rotor: number; blades: number; col: number; boom: number; coax?: boolean; fold: boolean; mark: number; radome?: boolean; sponson?: boolean }
function helo(o: Helo, state: string): Geo {
  const g = new Geo(), c = hex(o.col), lite = shade(c, 1.08), L = o.len, nose = L * 0.42, cab = L * 0.55, wd = o.w, tail = -L * 0.58, seg = state === 'flying' ? 20 : 14, body = (_: number, up: number) => (up < -0.4 ? shade(c, 1.15) : c), rx = nose - cab * 0.5;
  const end: St[] = o.coax ? [[tail + 1.6, wd * 0.4, wd * 0.5, -wd * 0.1], [tail, wd * 0.2, wd * 0.4, wd * 0.05]] : [[nose - cab * 1.25, wd * 0.36, wd * 0.62, -wd * 0.02], [tail + 0.6, 0.2, o.boom + 0.24, o.boom - 0.2], [tail, 0.1, o.boom + 0.15, o.boom - 0.1]];
  loft(g, [[nose, wd * 0.22, -wd * 0.12, -wd * 0.5], [nose - 0.45, wd * 0.66, wd * 0.3, -wd * 0.86, 2.4], [nose - 1.3, wd * 0.95, wd * 0.86, -wd, 2.8], [nose - cab * 0.4, wd, wd * 0.96, -wd, 3.4], [nose - cab * 0.8, wd * 0.95, wd * 0.95, -wd * 0.92, 3.2], [nose - cab * 1.02, wd * 0.68, wd * 0.84, -wd * 0.45, 2.6], ...end], body, { seg, sub: 2 });
  // Cockpit glass, wrapping round the nose, with pillars.
  loft(g, [[nose - 0.22, wd * 0.4, wd * 0.12, -wd * 0.2, 2.4], [nose - 0.6, wd * 0.8, wd * 0.52, -wd * 0.12, 2.8], [nose - 1.2, wd * 0.99, wd * 0.84, -wd * 0.05, 3.2], [nose - 1.95, wd * 1.012, wd * 0.88, wd * 0.05, 3.6]], () => GLASS, { seg, sub: 1, kind: K.GLASS }); for (const y of [0, wd * 0.6, -wd * 0.6]) g.tube([nose - 0.2, y * 0.6, wd * 0.12], [nose - 1.25, y, wd * 0.88], 0.05, 0.05, c, 5, K.CANVAS); g.box(nose - 1.5, 0, wd * 0.86, 0.6, wd * 1.5, 0.05, c, lite, K.CANVAS);
  // Engines and gearbox on the roof, cabin door and windows, exhausts.
  loft(g, [[rx + 1.8, wd * 0.5, wd * 1.1, wd * 0.8, 3], [rx + 1.1, wd * 0.74, wd * 1.42, wd * 0.8, 3], [rx - 0.6, wd * 0.72, wd * 1.5, wd * 0.8, 3], [rx - 2.2, wd * 0.34, wd * 1.05, wd * 0.7, 2.4]], () => c, { seg, sub: 2 });
  mirror((s) => { g.tube([rx + 1.75, s * wd * 0.42, wd * 1.12], [rx + 1.55, s * wd * 0.42, wd * 1.12], 0.24, 0.24, DK, 10, K.DARK); g.tube([rx - 1.0, s * wd * 0.6, wd * 1.15], [rx - 1.5, s * wd * 0.88, wd * 1.2], 0.2, 0.22, DK, 10, K.DARK); for (const d of [0.9, 0, -0.9]) g.box(rx + d, s * wd * 0.995, wd * 0.12, 0.5, 0.05, 0.42, GLASS, GLASS, K.GLASS); if (o.sponson) loft(g, [[rx + 0.9, 0.1, -0.75, -0.9, 2, wd + 0.72], [rx + 0.4, 0.42, -0.42, -1.2, 2, wd + 0.72], [rx - 1.2, 0.36, -0.5, -1.15, 2, wd + 0.72], [rx - 1.9, 0.08, -0.7, -0.9, 2, wd + 0.72]], () => c, { seg: 12, sub: 2, side: s }); else g.tube([rx + 0.9, s * wd * 0.9, -wd * 0.7], [rx + 0.7, s * (wd + 0.45), -wd * 1.15], 0.07, 0.07, c, 6, K.CANVAS); });
  if (o.coax) { wings(g, [w(tail + 1.2, tail + 0.1, 0.1, 0.35, 0.12), w(tail + 1.2, tail + 0.1, 1.8, 0.35, 0.1)], lite, c, false); mirror((s) => foil(g, [{ a: [tail + 1.4, s * 1.8, -0.35], b: [tail - 0.2, s * 1.8, -0.35], t: 0.12 }, { a: [tail + 1.1, s * 1.8, 1.45], b: [tail - 0.2, s * 1.8, 1.45], t: 0.1 }], [0, 1, 0], c, c)); }
  else { foil(g, [{ a: [tail + 1.5, 0, o.boom], b: [tail - 0.2, 0, o.boom], t: 0.24 }, { a: [tail + 0.5, 0, o.boom + 1.8], b: [tail - 0.6, 0, o.boom + 1.8], t: 0.16 }], [0, 1, 0], c, c); wings(g, [w(tail + 1.0, tail - 0.1, 0.05, o.boom + 0.1, 0.12), w(tail + 0.8, tail - 0.1, 2.0, o.boom + 0.1, 0.07)], lite, c, false); g.cyl(tail - 0.15, -0.28, o.boom + 0.2, o.boom + 3, 0.02, 0.02, DK); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.4; g.tube([tail - 0.15, -0.28, o.boom + 1.6], [tail - 0.15 + Math.cos(a) * 1.45, -0.28, o.boom + 1.6 + Math.sin(a) * 1.45], 0.1, 0.07, DK, 4); } }
  if (o.radome) loft(g, [[nose - 0.3, 0.1, -wd * 0.9, -wd * 1.1], [nose - 0.9, 0.7, -wd * 0.8, -wd * 1.32], [nose - 1.7, 0.7, -wd * 0.8, -wd * 1.32], [nose - 2.2, 0.1, -wd * 0.9, -wd * 1.05]], () => shade(c, 0.7), { seg: 14, sub: 2 }); insignia(g, nose - cab * 0.98, 0, wd * 0.88, 0.42, o.mark === 2 ? 'roundel' : o.mark ? 'red' : 'star');
  if (state !== 'flying') { const zs = o.coax ? [1.95, 2.95] : [2.0]; g.cyl(rx, 0, 0.9, zs[zs.length - 1] + 0.15, 0.24, 0.2, DK, DK); for (const z of zs) for (let i = 0; i < o.blades; i++) { const a = o.fold ? Math.PI + (i - (o.blades - 1) / 2) * 0.1 : (i / o.blades) * 6.283; g.prism([[0.4, -0.2], [o.rotor * 0.98, -0.2], [o.rotor * 0.98, 0.2], [0.4, 0.2]].map(([x, yy]): P2 => [rx + x * Math.cos(a) - yy * Math.sin(a), x * Math.sin(a) + yy * Math.cos(a)]), z, z + 0.06, DK, hex(0x33393c), K.CANVAS); } }
  return g;
}
/** Turning rotor, drawn as its own mesh so it can spin. */
export function rotor(id: string): Geo | null { const o = HELOS[id]; if (!o) return null; const g = new Geo(); for (const [z, off] of o.coax ? [[1.95, 0], [2.95, 0.5]] : [[2.0, 0]]) for (let i = 0; i < o.blades; i++) { const a = ((i + off) / o.blades) * 6.283; g.prism([[0.3, -0.22], [o.rotor, -0.26], [o.rotor, 0.26], [0.3, 0.22]].map(([x, yy]): P2 => [x * Math.cos(a) - yy * Math.sin(a), x * Math.sin(a) + yy * Math.cos(a)]), z, z + 0.05, hex(0x2c3134), hex(0x3a4043), K.CANVAS); } g.cyl(0, 0, 0.9, 2, 0.28, 0.22, hex(0x24292c), hex(0x24292c)); return g; }
export const rotorX = (id: string) => { const o = HELOS[id]; return o ? o.len * 0.42 - o.len * 0.275 : 0; };
const HELOS: Record<string, Helo> = {
  sh3: { len: 16.7, w: 1.15, rotor: 9.45, blades: 5, col: 0x8d9599, boom: 1.0, fold: true, mark: 0, sponson: true },
  sh60: { len: 15.3, w: 1.15, rotor: 8.2, blades: 4, col: 0x767f85, boom: 0.8, fold: true, mark: 0, radome: true },
  lynx: { len: 11.9, w: 0.95, rotor: 6.4, blades: 4, col: 0x4a5860, boom: 0.8, fold: true, mark: 2 }, seaking: { len: 16.7, w: 1.15, rotor: 9.45, blades: 5, col: 0x4a5a6a, boom: 1.0, fold: true, mark: 2, sponson: true }, sh2: { len: 12.3, w: 0.98, rotor: 6.7, blades: 4, col: 0x767f85, boom: 0.8, fold: true, mark: 0, radome: true },
  ka27: { len: 11.3, w: 1.2, rotor: 7.95, blades: 3, col: 0x7f949c, boom: 0.3, coax: true, fold: true, mark: 1, radome: true },
  ka25: { len: 9.8, w: 1.1, rotor: 7.85, blades: 3, col: 0x7b9097, boom: 0.3, coax: true, fold: true, mark: 1, radome: true },
};
/** Painted metal with panel lines, exhaust grime and a little wear. */
export function planeMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.08, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float kind;varying float vK;varying vec3 vP;varying vec3 vPN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vPN=normal;vK=kind;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vK;varying vec3 vP;varying vec3 vPN;float ph(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float pn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ph(i),ph(i+vec2(1,0)),f.x),mix(ph(i+vec2(0,1)),ph(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if(vK<9.5){float px=max(fwidth(vP.x),fwidth(vP.y)),n=1.-smoothstep(.05,.22,px);vec2 q=vP.xy/vec2(1.35,.95);q.x+=floor(q.y)*.37;float l=min(smoothstep(0.,.018+px*.6,.5-abs(fract(q.x)-.5)),smoothstep(0.,.025+px*.8,.5-abs(fract(q.y)-.5)));
      diffuseColor.rgb*=mix(1.,mix(.72,1.,l),n*.8)*(.9+.2*ph(floor(q)))*(.84+.32*pn(vP.xy*vec2(.35,1.6)));
      float soot=smoothstep(.45,.9,pn(vec2(vP.x*.25,vP.y*3.)))*smoothstep(1.,-5.,vP.x)*smoothstep(1.8,.2,abs(vP.y));diffuseColor.rgb*=1.-.3*soot;}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif(vK>9.5){roughnessFactor=.12;}');
  }; return m;
}
const cache = new Map<string, Geo>();
/** state: parked on deck, folded for stowage, or flying with a turning propeller. */
export function plane(id: string, state: 'parked' | 'folded' | 'flying'): Geo {
  const k = id + state; let g = cache.get(k); if (!g) { g = JETS[id] || HEAVY[id] ? jet(JETS[id] ?? HEAVY[id], state) : HELOS[id] ? helo(HELOS[id], state) : propPlane(SPEC[id], state); cache.set(k, g); } return g;
}
/** A missile, nose forward, centred on its middle. */
export function missileGeo(len: number, dia: number, id = ''): Geo {
  const k = `m${id}${len}/${dia}`; let g = cache.get(k); if (g) return g; g = new Geo(); const L = len / 2, r = dia / 2, big = dia > 0.6, body = hex(id.startsWith('ss') || id.startsWith('sa') ? 0x8f9896 : 0xd9dad5), dk = hex(0x3a3f42);
  g.tube([-L, 0, 0], [L * 0.72, 0, 0], r, r, body, 10, K.CANVAS); g.tube([L * 0.72, 0, 0], [L, 0, 0], r, r * 0.12, big ? dk : body, 10, K.CANVAS); g.tube([-L - 0.02, 0, 0], [-L, 0, 0], r * 0.7, r * 0.7, dk, 10, K.DARK); const f = big ? 2.4 : 2.6;
  for (const s of [1, -1]) { g.prism([[L * 0.1, s * r * 0.6], [-L * 0.12, s * r * f * (big ? 1.5 : 1)], [-L * 0.28, s * r * f * (big ? 1.5 : 1)], [-L * 0.3, s * r * 0.6]], -0.02, 0.03, body, body, K.CANVAS); g.prism([[-L * 0.72, s * r * 0.6], [-L * 0.86, s * r * f], [-L, s * r * f], [-L, s * r * 0.6]], -0.02, 0.03, body, body, K.CANVAS); g.box(-L * 0.86, 0, s > 0 ? r * 0.8 : -r * f, len * 0.12, 0.04, r * (f - 0.8), body, body, K.CANVAS); }
  cache.set(k, g); return g;
}
