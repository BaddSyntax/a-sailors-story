import { DRESS, lay } from './airmarks.ts';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';

export type Mark = 'star' | 'cross' | 'sun' | 'roundel' | 'red' | 'argentina' | 'lowvis';
export function insignia(g: Geo, x: number, y: number, z: number, r: number, mark: Mark) {
  if (DRESS.as) { lay(g, DRESS.as, r, [0, 0, 1], (u, v, h) => [x + u, y + v, z + h]); return; } DRESS.used.push(mark);
  const w = hex(0xd9d9d2);
  if (mark === 'star') { g.box(x, y, z, r * 0.62, r * 4, 0.012, w, w, K.CANVAS); g.cyl(x, y, z, z + 0.016, r, r, hex(0x24325a), hex(0x24325a), K.CANVAS, 1, 16); const p: P2[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, k = i % 2 ? 0.38 : 0.95; p.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]); } g.prism(p, z, z + 0.024, w, w, K.CANVAS); }
  else if (mark === 'red') { const star = (k0: number, z0: number, c: V3) => { const p: P2[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, k = (i % 2 ? 0.4 : 1) * k0 * r; p.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); } g.prism(p, z, z0, c, c, K.CANVAS); }; star(1.45, z + 0.012, w); star(1.2, z + 0.024, hex(0xb3262a)); }
  else if (mark === 'cross') { const b = hex(0x1b1b1b); g.box(x, y, z, r * 2, r * 0.7, 0.01, w, w, K.CANVAS); g.box(x, y, z, r * 0.7, r * 2, 0.01, w, w, K.CANVAS); g.box(x, y, z + 0.01, r * 2, r * 0.36, 0.01, b, b, K.CANVAS); g.box(x, y, z + 0.01, r * 0.36, r * 2, 0.01, b, b, K.CANVAS); }
  else { const rings: [number, number][] = mark === 'sun' ? [[1, 0xa8262a]] : mark === 'argentina' ? [[1, 0x6fa3cf], [0.66, 0xd9d9d2], [0.34, 0x6fa3cf]] : mark === 'lowvis' ? [[1, 0x3d5688], [0.42, 0xa84448]] : [[1.2, 0xc9b23a], [1, 0x24325a], [0.62, 0xd9d9d2], [0.36, 0xa8262a]]; rings.forEach(([k, c], i) => g.cyl(x, y, z, z + 0.012 + i * 0.006, r * k, r * k, hex(c), hex(c), K.CANVAS, 1, 16)); }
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
/** For tools/looseair.mjs: when this is a list, every surface notes its innermost rib and the triangles it is made of. */
export const ROOTS: { log: { a: V3; b: V3; t: number; up: V3; from: number; to: number; g: Geo }[] | null } = { log: null };
/** Aerofoil surface: rounded leading edge, sharp trailing edge and a hinge line for the flaps. `up` is the thickness direction. */
export function foil(g: Geo, secs: { a: V3; b: V3; t: number; up?: V3 }[], up: V3, top: V3, low: V3, hinge = true, lead?: V3) {
  const from0 = g.p.length;
  const rows = secs.map((s) => { const u = s.up ?? up, at = (f: number, h: number): V3 => [0, 1, 2].map((i) => s.a[i] + (s.b[i] - s.a[i]) * f + u[i] * s.t * 0.5 * h) as V3; return [...CH.map(([f, h]) => at(f, h)), ...CH.slice(1).reverse().map(([f, h]) => at(f, -h * 0.7))]; });
  g.skin(rows, (_, k) => { const upper = k < 6, seg = upper ? k : 12 - k, c = upper ? top : low; return hinge && seg === 4 ? shade(c, 0.45) : seg === 0 ? lead ?? shade(c, 1.12) : seg === 5 ? shade(c, 0.94) : c; }, K.CANVAS);
  const e = rows[rows.length - 1]; for (let k = 1; k < e.length - 1; k++) g.tri(e[0], e[k], e[k + 1], top, K.CANVAS);
  if (ROOTS.log) ROOTS.log.push({ a: secs[0].a, b: secs[0].b, t: secs[0].t, up: secs[0].up ?? up, from: from0, to: g.p.length, g });
}
/** Spanwise interpolation, used to cut a wing at its fold. */
export const cutAt = (w: Sec[], y: number): Sec => { for (let i = 0; i < w.length - 1; i++) if (y <= w[i + 1][2]) { const f = (y - w[i][2]) / (w[i + 1][2] - w[i][2]); return w[i].map((v, j) => v + (w[i + 1][j] - v) * f) as Sec; } return w[w.length - 1]; };
/** up: hinged upward. back: turned on edge and laid along the body. swing: swept back flat, as biplanes do it. `lift` raises panels laid along the body, or the tips of those swung back. */
export type Fold = { y: number; how: 'up' | 'back' | 'swing'; ang?: number; lift?: number; /** metres closer to the body */ near?: number };
/** Where a point of the outer panel of wing `w` comes to lie when it swings back about the rear spar. */
export const swung = (w: Sec[], fold: Fold, s: number) => { const h = cutAt(w, fold.y), hs = h[1] + (h[0] - h[1]) * 0.3 + (fold.near ?? 0), up = fold.lift ? fold.lift / (w[w.length - 1][2] - fold.y) : 0; return (x: number, y: number, z: number): V3 => [h[1] - 0.04 - (y - fold.y), s * (fold.y + x - hs), z + up * (y - fold.y)]; };
/** Pivot of a wing that swings: x (nose forward), y, degrees from the drawn position to all the way back, the rib where the fixed root ends, and the angle for parking if that is further still. */
export interface Swing { x: number; y: number; a: number; cut: number; park?: number }
/** Fixed root and moving panel of a swing wing. The panel starts inside the root, so that no gap opens when it moves. */
export const parted = (w: Sec[], v: Swing): [Sec[], Sec[]] => { const h = cutAt(w, v.cut), c = Math.abs(h[0] - h[1]), d = Math.min(c * 0.3, v.cut * 0.4), i = cutAt(w, v.cut - d); return [[...w.filter((q) => q[2] < v.cut - 0.02), h], [[h[0] - Math.sign(h[0] - h[1]) * c * 0.22, h[1] + Math.sign(h[0] - h[1]) * c * 0.06, v.cut - d, i[3], h[4] * 0.8], [h[0], h[1], h[2], h[3], h[4] * 0.96], ...w.filter((q) => q[2] > v.cut + 0.02)]]; };
/** Hangs the panels and what they carry on their pivots: as moving parts in flight, else in place (or all the way back when stowed). `q` is drawn as if the wing were spread. */
export function pivoted(g: Geo, q: Geo, v: Swing, state: string, ride?: [number, number]) {
  const a = ((state === 'folded' ? v.park ?? v.a : v.a) * Math.PI) / 180;
  for (const s of [1, -1]) {
    const t = new Geo(); for (let i = 0; i < q.p.length; i += 9) if ((q.p[i + 1] + q.p[i + 4] + q.p[i + 7]) * s > 0) { for (let j = i; j < i + 9; j++) { t.p.push(q.p[j]); t.n.push(q.n[j]); t.c.push(q.c[j]); } for (let j = i / 3; j < i / 3 + 3; j++) t.k.push(q.k[j]); }
    if (!t.p.length) continue; const r: [number, number] | undefined = ride && [ride[0], s * ride[1]];
    if (state === 'flying') { g.movers.push({ g: t, x: 0, y: 0, z: 0, axis: 'z', rate: 0, blades: 0, r: 0, wing: { x: v.x, y: s * v.y, a: s * a, ride: r } }); continue; }
    if (state === 'folded') { const [dx, dy, c, n] = swayed({ x: v.x, y: s * v.y, a: s * a, ride: r }, 1); for (let i = 0; i < t.p.length; i += 3) { const [x, y] = [t.p[i], t.p[i + 1]], [u, w] = [t.n[i], t.n[i + 1]]; t.p[i] = dx + x * c - y * n; t.p[i + 1] = dy + x * n + y * c; t.n[i] = u * c - w * n; t.n[i + 1] = u * n + w * c; } }
    g.add(t);
  }
}
/** Shift, cosine and sine for a wing panel at the share `k` of its travel. */
export const swayed = (w: NonNullable<Geo['movers'][number]['wing']>, k: number): [number, number, number, number] => { const c = Math.cos(w.a * k), n = Math.sin(w.a * k); if (w.ride) { const x = w.ride[0] - w.x, y = w.ride[1] - w.y; return [x * c - y * n - x, x * n + y * c - y, 1, 0]; } return [w.x - (w.x * c - w.y * n), w.y - (w.x * n + w.y * c), c, n]; };
export function wings(g: Geo, w: Sec[], top: V3, low: V3, folded: boolean, fold?: Fold, lead?: V3) {
  mirror((s) => {
    const flat = (q: Sec) => ({ a: [q[0], s * q[2], q[3]] as V3, b: [q[1], s * q[2], q[3]] as V3, t: q[4] });
    if (!folded || !fold) { foil(g, w.map(flat), [0, 0, 1], top, low, true, lead); return; }
    const h = cutAt(w, fold.y), inner = [...w.filter((q) => q[2] < fold.y - 0.02), h], outer = [h, ...w.filter((q) => q[2] > fold.y + 0.02)]; foil(g, inner.map(flat), [0, 0, 1], top, low, true, lead);
    if (fold.how === 'up') { const a = ((fold.ang ?? 95) + (s > 0 ? 3 : 0)) * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), M = (x: number, y: number, z: number): V3 => [x, s * (fold.y + (y - fold.y) * c - (z - h[3]) * n), h[3] + 0.08 + (y - fold.y) * n + (z - h[3]) * c]; foil(g, outer.map((q) => ({ a: M(q[0], q[2], q[3]), b: M(q[1], q[2], q[3]), t: q[4] })), [0, -s * n, c], top, low, true, lead); }
    else if (fold.how === 'swing') { const M = swung(w, fold, s); foil(g, outer.map((q) => ({ a: M(q[0], q[2], q[3]), b: M(q[1], q[2], q[3]), t: q[4] })), [0, 0, 1], top, low, true, lead); }
    else { const hx = h[1] + (h[0] - h[1]) * 0.6, M = (x: number, y: number): V3 => [hx - 0.35 - (y - fold.y) * 0.985, s * (fold.y + 0.22 + (y - fold.y) * 0.03), h[3] + 0.2 + (fold.lift ?? 0) - (x - hx) * 0.96]; foil(g, outer.map((q) => ({ a: M(q[0], q[2]), b: M(q[1], q[2]), t: q[4] })), [0, s, 0], low, top, true, lead); }
  });
}

/* ---------- Skin look-ups, glass, cockpits, propellers and engines, shared by every aircraft file ---------- */
/** Point and half-width lookups on a lofted body, for laying glass, markings and doors on its skin. */
export function onBody(st: St[], side = 1) {
  const S = smooth(st, 3, side), dir = Math.sign(S[S.length - 1][0] - S[0][0]);
  const at = (x: number): number[] => { let i = 0; while (i < S.length - 2 && (x - S[i + 1][0]) * dir > 0) i++; const f = Math.max(0, Math.min(1, (x - S[i][0]) / (S[i + 1][0] - S[i][0]))); return S[i].map((v, j) => v + (S[i + 1][j] - v) * f); };
  return {
    at, /** a = 0 at the port side, quarter turn at the top */ ring(x: number, a: number, e = 0): V3 { const [, w, t, b, n, yc] = at(x), c = Math.cos(a), s = Math.sin(a), p = 2 / n; return [x, yc + (w + e) * Math.sign(c) * Math.pow(Math.abs(c), p), (t + b) / 2 + ((t - b) / 2 + e) * Math.sign(s) * Math.pow(Math.abs(s), p)]; },
    flank(x: number, z: number, s: number, e = 0): V3 { const [, w, t, b, n, yc] = at(x), q = Math.min(0.995, Math.abs((z - (t + b) / 2) / ((t - b) / 2))); return [x, yc + s * (w * Math.pow(1 - Math.pow(q, n), 1 / n) + e), z]; },
  };
}
export type Skin = ReturnType<typeof onBody>;
/** Body skin with a hollow, dark inside. */
export const SHELL = 4.5;
/** Ways of reading a point of a skin as flat coordinates, for `glaze`: from the side (x, z), from above (x, y), from ahead (y, z), or unrolled round a lofted body (x, angle: 0 port, 1.57 top, 3.14 starboard). */
export const SIDE = (p: V3): P2 => [p[0], p[2]], TOP = (p: V3): P2 => [p[0], p[1]], FRONT = (p: V3): P2 => [p[1], p[2]];
export const round = (b: Skin) => (p: V3): P2 => { const [, w, t, z, n, yc] = b.at(p[0]), Y = (p[1] - yc) / (w || 1e-6), Z = (p[2] - (t + z) / 2) / ((t - z) / 2 || 1e-6), a = Math.atan2(Math.sign(Z) * Math.pow(Math.abs(Z), n / 2), Math.sign(Y) * Math.pow(Math.abs(Y), n / 2)); return [p[0], a < -1.5708 ? a + 6.28319 : a]; };
const TOL = 4e-4, near = (d: number) => (Math.abs(d) < TOL ? 0 : d);
interface Vx { p: V3; n: V3; q: P2 }
/** A window outline with its corners cut back by `r` metres, each turned in two steps. */
export const rounded = (q: P2[], r: number): P2[] => q.flatMap((p, i) => { const a = q[(i + 3) % 4], b = q[(i + 1) % 4], to = (v: P2): P2 => { const l = Math.hypot(v[0] - p[0], v[1] - p[1]) || 1; return [p[0] + ((v[0] - p[0]) / l) * r, p[1] + ((v[1] - p[1]) / l) * r]; }, u = to(a), v = to(b); return [u, [(u[0] + v[0]) * 0.355 + p[0] * 0.29, (u[1] + v[1]) * 0.355 + p[1] * 0.29], v] as P2[]; });
/** Glass of windows in the side of a body, a little lighter than that of cockpits, for there is only darkness behind it. */
const PORT = hex(0x3a4b54);
/**
 * Side windows (seen with SIDE) get rounded corners, `corner` as a share of the shorter edge, and a frame in a darker shade of the paint round them; black squares looked like stickers.
 * Cut a window out of a skin: the part of `g` inside the convex outline `poly` becomes glass that lies exactly in the surface
 * (or is taken away with `cut`). Everything drawn in `g` before the call counts as skin, so give a body its own Geo, glaze it, then add it.
 * s: 1 port only, -1 starboard only. ok: which triangles may be cut, by their middle. rim: half width of the seal or frame round the pane.
 */
export function glaze(g: Geo, map: (p: V3) => P2, poly: P2[], o: { s?: number; ok?: (m: V3) => boolean; cut?: boolean; col?: V3; rim?: number; rimCol?: V3; /** set with `round`: leaves alone what crosses the belly line */ seam?: boolean; corner?: number } = {}) {
  const flank = map === SIDE && !o.cut; if (flank && poly.length === 4) { const e = poly.map((p, i) => Math.hypot(p[0] - poly[(i + 1) % 4][0], p[1] - poly[(i + 1) % 4][1])), c = o.corner ?? 0.26; if (c && Math.min(...e) > 0.08) poly = rounded(poly, Math.min(...e) * c); }
  let area = 0; const N = poly.length; for (let i = 0; i < N; i++) { const a = poly[i], b = poly[(i + 1) % N]; area += a[0] * b[1] - b[0] * a[1]; } const pl = area < 0 ? [...poly].reverse() : poly, t = new Geo(), glass = o.col ?? (flank ? PORT : GLASS), rim = o.rim ?? (flank ? 0.017 : 0.014);
  const E = pl.map((a, i) => { const b = pl[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return (q: P2) => ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) / l; }), v3 = (l: number[], i: number): V3 => [l[i], l[i + 1], l[i + 2]];
  const fan = (l: Vx[], c: V3, k: number) => { for (let i = 1; i < l.length - 1; i++) { const a = l[0].p, b = l[i].p, d = l[i + 1].p, x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; if (Math.hypot(x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]) > 2e-6) t.tri(a, b, d, c, k, l[0].n, l[i].n, l[i + 1].n); } };
  for (let i = 0; i < g.p.length; i += 9) {
    const k0 = g.k[i / 3], k = k0 === K.CANVAS ? SHELL : k0, c = v3(g.c, i), V = [0, 3, 6].map((j): Vx => ({ p: v3(g.p, i + j), n: v3(g.n, i + j), q: [0, 0] })), whole = () => fan(V, c, k), m: V3 = [0, 1, 2].map((j) => (V[0].p[j] + V[1].p[j] + V[2].p[j]) / 3) as V3;
    if (k > 9.5 || (o.s && m[1] * o.s <= 0.001) || (o.ok && !o.ok(m))) { whole(); continue; } for (const v of V) v.q = map(v.p); if (o.seam && Math.max(V[0].q[1], V[1].q[1], V[2].q[1]) - Math.min(V[0].q[1], V[1].q[1], V[2].q[1]) > 3) { whole(); continue; } if (E.some((e) => V.every((v) => e(v.q) <= TOL))) { whole(); continue; }
    let inside = V; const out: Vx[][] = [];
    for (const e of E) { const a: Vx[] = [], b: Vx[] = []; inside.forEach((u, j) => { const w = inside[(j + 1) % inside.length], du = near(e(u.q)), dw = near(e(w.q)); if (!du) { a.push(u); b.push(u); return; } (du > 0 ? a : b).push(u); if (du * dw < 0) { const f = du / (du - dw), mix = (x: number[], y: number[]) => x.map((z, r) => z + (y[r] - z) * f), x: Vx = { p: mix(u.p, w.p) as V3, n: mix(u.n, w.n) as V3, q: mix(u.q, w.q) as P2 }; a.push(x); b.push(x); } }); if (inside.some((u) => near(e(u.q)) < 0)) out.push(b); inside = a; if (a.length < 3 || !a.some((u) => near(e(u.q)) > 0)) { inside = []; break; } }
    if (inside.length < 3) { whole(); continue; } for (const l of out) fan(l, c, k); if (!o.cut) fan(inside, glass, K.GLASS);
    if (rim > 0) inside.forEach((u, j) => { const w = inside[(j + 1) % inside.length]; if (!E.some((e) => !near(e(u.q)) && !near(e(w.q)))) return; const d = [w.p[0] - u.p[0], w.p[1] - u.p[1], w.p[2] - u.p[2]], l = Math.hypot(...d); if (l < 0.004) return; const x = [u.n[1] * d[2] - u.n[2] * d[1], u.n[2] * d[0] - u.n[0] * d[2], u.n[0] * d[1] - u.n[1] * d[0]], P = (v: Vx, h: number): V3 => [0, 1, 2].map((r) => v.p[r] + v.n[r] * 0.008 + (x[r] / l) * h) as V3; t.quad(P(u, -rim), P(w, -rim), P(w, rim), P(u, rim), o.rimCol ?? (flank ? shade(c, 0.6) : DK), K.CANVAS); });
  }
  g.p = t.p; g.n = t.n; g.c = t.c; g.k = t.k;
}
/** Take out of `g` the triangles that lie on this body between two stations, so that they can be worked on alone and put back. */
export function lift(g: Geo, b: Skin, x0: number, x1: number): Geo {
  const t = new Geo(), q = new Geo(), lo = Math.min(x0, x1), hi = Math.max(x0, x1), on = (x: number, y: number, z: number) => { const [, w, a, c, n, yc] = b.at(x), v = Math.pow(Math.abs((y - yc) / (w || 1e-6)), n) + Math.pow(Math.abs((z - (a + c) / 2) / ((a - c) / 2 || 1e-6)), n); return v > 0.8 && v < 1.25; };
  for (let i = 0; i < g.p.length; i += 9) { const p = g.p, a = Math.min(p[i], p[i + 3], p[i + 6]), z = Math.max(p[i], p[i + 3], p[i + 6]), r = a < hi && z > lo && g.k[i / 3] < 9.5 && [0, 3, 6].every((j) => on(p[i + j], p[i + j + 1], p[i + j + 2])) ? t : q; for (let j = 0; j < 9; j++) { r.p.push(p[i + j]); r.n.push(g.n[i + j]); r.c.push(g.c[i + j]); } for (let j = 0; j < 3; j++) r.k.push(g.k[i / 3 + j]); }
  g.p = q.p; g.n = q.n; g.c = q.c; g.k = q.k; return t;
}
/** Panes of a greenhouse, blister or flush cockpit, unrolled round the body: each row is x from, x to and the angles of the bars that divide it (first and last are the sills). `gap` is the width of the metal between panes. */
export type Row = [number, number, number[]];
export function panes(g: Geo, st: St[], rows: Row[], o: { gap?: number; col?: V3; rim?: number; rimCol?: V3; ok?: (m: V3) => boolean } = {}) {
  const b = onBody(st), m = round(b), e = (o.gap ?? 0.05) / 2, xs = rows.flatMap((r) => [r[0], r[1]]), whole = g, L = lift(g, b, Math.min(...xs), Math.max(...xs)); g = L; for (const [x0, x1, a] of rows) { const d = Math.sign(x1 - x0), r = b.at((x0 + x1) / 2), k = e / Math.max(0.12, (r[1] + (r[2] - r[3]) / 2) / 2); for (let i = 0; i < a.length - 1; i++) glaze(g, m, [[x0 + d * e, a[i] + k], [x1 - d * e, a[i] + k], [x1 - d * e, a[i + 1] - k], [x0 + d * e, a[i + 1] - k]], { col: o.col, rim: o.rim ?? 0, rimCol: o.rimCol, ok: o.ok, seam: true }); } whole.add(L);
}
/** Seated airman in his seat. (x, y) is his back, z the seat pan; the top of the head is 0.92 above it. */
export function crew(g: Geo, x: number, y: number, z: number, o: { helmet?: number; suit?: number; seat?: number; back?: number; k?: number } = {}) {
  const k = o.k ?? 1, suit = hex(o.suit ?? 0x747a5c), seat = hex(o.seat ?? 0x2a2e30), hat = hex(o.helmet ?? 0xe6e6e0), t = new Geo(); t.box(-0.12, 0, 0, 0.09, 0.42, o.back ?? 0.82, seat, seat, K.CANVAS); t.box(0.14, 0, -0.08, 0.46, 0.42, 0.1, seat, seat, K.CANVAS);
  t.prism([[-0.07, -0.21], [0.13, -0.17], [0.13, 0.17], [-0.07, 0.21]], 0.02, 0.56, suit, shade(suit, 1.15), K.CANVAS, [[-0.07, -0.23], [0.09, -0.16], [0.09, 0.16], [-0.07, 0.23]], K.CANVAS); mirror((s) => t.tube([0.02, s * 0.23, 0.48], [0.34, s * 0.16, 0.22], 0.055, 0.045, suit, 5, K.CANVAS));
  loft(t, [[0.17, 0.05, 0.7, 0.66], [0.13, 0.1, 0.8, 0.6], [0.04, 0.135, 0.9, 0.58], [-0.07, 0.125, 0.89, 0.62], [-0.13, 0.05, 0.8, 0.7]], (q, up) => (q > 0.07 && up < 0.45 ? hex(0x24282a) : hat), { seg: 10, sub: 1 }); g.add(t, x, y, z, 0, k);
}
/** Instrument panel under its hood: face at x, width w, from z0 up to z1. */
export function dash(g: Geo, x: number, w: number, z0: number, z1: number, d = 0.45) { const c = hex(0x15181a); g.prism([[x, -w / 2], [x + d, -w * 0.36], [x + d, w * 0.36], [x, w / 2]], z0, z1, c, hex(0x23282a), K.CANVAS); for (let i = 0; i < 4; i++) g.box(x - 0.012, (i - 1.5) * w * 0.22, z1 - 0.14, 0.01, w * 0.12, 0.09, hex(0x7f8a86), hex(0x7f8a86), K.CANVAS); }
/** Dark floor or bulkhead inside a body: a section at x, or a deck at height z between two stations. */
export const bulkhead = (g: Geo, st: St[], x: number, c = hex(0x1c2123)) => { const b = onBody(st), n = 14, [, w, t, z, , y] = b.at(x), e = -Math.max(0.02, w * 0.06), m: V3 = [x, y, (t + z) / 2]; for (let i = 0; i < n; i++) g.tri(m, b.ring(x, (i / n) * 6.2832, e), b.ring(x, ((i + 1) / n) * 6.2832, e), c, K.CANVAS); };
export const cabinFloor = (g: Geo, st: St[], x0: number, x1: number, z: number, c = hex(0x23292b)) => { const b = onBody(st), n = 4; for (let i = 0; i < n; i++) { const X = (k: number) => x0 + ((x1 - x0) * k) / n; g.quad(b.flank(X(i), z, 1, -0.02), b.flank(X(i), z, -1, -0.02), b.flank(X(i + 1), z, -1, -0.02), b.flank(X(i + 1), z, 1, -0.02), c, K.CANVAS); } };
/** Lead the sides of a canopy shell straight down into the body where its lower half would curve in above the deck and leave a dark gap. */
function skirt(t: Geo, C: Skin, B: Skin) {
  for (let i = 0; i < t.p.length; i += 3) {
    const [, w, u, d] = C.at(t.p[i]), y = t.p[i + 1], a = Math.abs(y), [, W, U, D, n] = B.at(t.p[i]); if (t.p[i + 2] > (u + d) / 2 - 0.004 || a < w * 0.3 || w > W * 0.98) continue;
    const z = (U + D) / 2 + ((U - D) / 2) * Math.pow(1 - Math.pow(w / W, n), 1 / n) - 0.05; if (z > (u + d) / 2) continue; t.p[i + 1] = Math.sign(y) * w; t.p[i + 2] = Math.min(t.p[i + 2], z); t.n[i] = 0; t.n[i + 1] = Math.sign(y); t.n[i + 2] = 0;
  }
}
/** A raised canopy: its own shell in paint, with panes let into it, and the opening under it cut out of the body. `body` must hold only skin at this point. */
export function canopy(g: Geo, body: Geo, st: St[], rows: Row[], o: { paint: V3; /** the upper part, if painted otherwise */ roof?: V3; glass?: V3; gap?: number; seg?: number; sub?: number; floor: number; inset?: number; from?: number; to?: number; on?: St[] }) {
  const t = new Geo(), B = onBody(st), a = o.from ?? rows[0][0], z = o.to ?? rows[rows.length - 1][1], k = o.inset ?? 0.84; loft(t, st, (_, up) => (o.roof && up > -0.2 ? o.roof : o.paint), { seg: o.seg ?? 20, sub: o.sub ?? 3 }); if (o.on) skirt(t, B, onBody(o.on)); panes(t, st, rows, { gap: o.gap, col: o.glass, rim: 0.011, rimCol: hex(0x15181a) });
  for (let i = 0; i < 4; i++) { const p = a + ((z - a) * i) / 4, q = a + ((z - a) * (i + 1)) / 4, W = (x: number) => Math.max(0.05, B.at(x)[1] * k); glaze(body, TOP, [[p, -W(p)], [q, -W(q)], [q, W(q)], [p, W(p)]], { cut: true, rim: 0, ok: (m) => m[2] > o.floor }); g.quad([p, -W(p) - 0.12, o.floor], [q, -W(q) - 0.12, o.floor], [q, W(q) + 0.12, o.floor], [p, W(p) + 0.12, o.floor], hex(0x1c2123), K.CANVAS); }
  g.add(t);
}
/** Rounded closing stations ahead of a blunt first one, so that a nose is not left open. A nose that still widens fast is closed on the same curve, without a step. */
export const nosed = (st: St[], l = 0.12): St[] => { const [x, w, t, b, n, y] = st[0], d = Math.sign(x - st[1][0]), m = (t + b) / 2, h = (t - b) / 2, r = (f: number, k: number): St => [x + d * l * f, w * k, m + h * k, m - h * k, n, y], s = noseSlope(st); if (s > 0.6) { l = Math.min(0.3, (w + h) / 4 / s); return [r(1, 0.04), r(0.84, 0.4), r(0.44, 0.75), ...st]; } return [r(1, 0.04), r(0.86, 0.5), r(0.5, 0.86), ...st]; };
/** How fast the first stretch of a body widens. */
export const noseSlope = ([a, b]: St[]): number => (b[1] - a[1] + (b[2] - b[3] - a[2] + a[3]) / 2) / 2 / Math.max(0.01, Math.abs(b[0] - a[0]));
/** Round off a nose given as a point and one station behind it: two more stations on a parabola between them. */
export const blunt = (st: St[]): St[] => { const [a, b] = st, m = (f: number): St => { const k = Math.sqrt(f); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k, b[4], b[5]]; }; return [a, m(0.08), m(0.35), ...st.slice(1)]; };
/** The usual raised cockpit from a few numbers: glass from the first row to the last, a man in each seat with his head just under the glass, and his panel ahead of him. seats: x, y. */
/** A windscreen stands on a broad foot. Tables taken from side views run it out to a point, which looks like a soap bubble: here it gets the width a real one has, without a change to its outline from the side. */
export function windscreen(st: St[], rows: Row[], on?: St[]): St[] {
  const f = rows[0], B = onBody(st), wF = B.at(f[1])[1], x0 = st[0][0], len = Math.abs(f[1] - x0); if (len < 0.25 || len > 2.6 || st[0][1] > wF * 0.45 || Math.abs(f[0] - x0) > 0.4) return st; const D = on && onBody(on), d = Math.sign(f[1] - x0);
  const at = (x: number): St => { const [, w, t, b, n, y] = B.at(x), u = Math.min(1, Math.abs(x - x0) / len), want = wF * (0.56 + 0.44 * Math.pow(u, 0.75)); return [x, Math.max(w, Math.min(want, D ? D.at(x)[1] * 0.97 : want)), t, b, Math.max(n, 2.35), y]; };
  return [...[0, 0.12, 0.35, 0.65, 1].map((u) => at(x0 + d * len * u)), ...st.filter((q) => (q[0] - f[1]) * d > 0.04)];
}
export function office(g: Geo, body: Geo, st: St[], rows: Row[], seats: P2[], o: { paint: V3; roof?: V3; glass?: V3; gap?: number; seg?: number; sub?: number; helmet?: number; suit?: number; head?: number; from?: number; to?: number; inset?: number; on?: St[] }) {
  st = windscreen(st, rows, o.on); const B = onBody(st), tops = seats.map(([x]) => B.at(x)[2]), low = Math.min(...tops) - 0.98 - (o.head ?? 0.07); canopy(g, body, st, rows, { ...o, floor: low - 0.06 });
  seats.forEach(([x, y], i) => { const z = tops[i] - 0.93 - (o.head ?? 0.07); crew(g, x, y, z, o); if (y >= 0) { const q = Math.min(x + 0.62, Math.max(...st.map((v) => v[0])) - 0.34), f = B.at(q + 0.32), top = Math.min(z + 0.52, f[2] - 0.07, B.at(q)[2] - 0.07); if (q > x + 0.3 && top > z + 0.12) dash(g, q, Math.min(1.5, B.at(q)[1] * 1.55, f[1] * 2.1), z + 0.05, top, 0.32); } });
}
/** Propeller blade: narrow root, broad middle, rounded tip, twisted along its length. `w` is the widest chord as a part of the radius, `hand` -1 turns the other way. */
export function blades(g: Geo, x: number, y: number, z: number, R: number, n: number, a0: number, tipCol = 0xb59a3c, w = 0.12, hand = 1, shape: [number, number, number][] = [[0.08, 0.45, 1.2], [0.3, 0.85, 0.9], [0.55, 1, 0.6], [0.8, 0.85, 0.42], [0.93, 0.62, 0.36], [1, 0.2, 0.34]]) {
  const col = hex(0x24282b), end = hex(tipCol), M = shape.length - 1;
  for (let i = 0; i < n; i++) { const a = a0 + (i * 6.2832) / n, c = Math.cos(a), s = Math.sin(a), e = shape.map(([f, k, tw]) => { const q = w * R * 0.75 * k, dx = Math.sin(tw) * q, dt = Math.cos(tw) * q * hand, r = f * R; return [[x + dx, y + c * r - s * dt, z + s * r + c * dt], [x - dx, y + c * r + s * dt, z + s * r - c * dt]] as [V3, V3]; }); for (let k = 0; k < M; k++) g.quad(e[k][0], e[k][1], e[k + 1][1], e[k + 1][0], k === M - 1 ? end : col, K.CANVAS); }
}
/** Broad square-ended blades of the turboprops. */
export const PADDLE: [number, number, number][] = [[0.08, 0.5, 1.25], [0.2, 0.62, 1.05], [0.45, 0.98, 0.72], [0.75, 1, 0.48], [0.92, 0.95, 0.4], [1, 0.82, 0.38]];
/** A propeller on the x axis with its spinner. Turning in flight and on the run, fixed when parked. */
export function airscrew(g: Geo, state: string, x: number, y: number, z: number, R: number, n: number, o: { w?: number; tips?: number; hub?: number; len?: number; hand?: number; paddle?: boolean; col?: V3; a0?: number } = {}) {
  const h = o.hub ?? R * 0.12, l = o.len ?? h * 1.7, c = o.col ?? hex(0x2b3033); if (h > 0) loft(g, [[x + l * 0.7, 0.01, z + 0.01, z - 0.01, 2, y], [x + l * 0.55, h * 0.5, z + h * 0.5, z - h * 0.5, 2, y], [x + l * 0.15, h * 0.92, z + h * 0.92, z - h * 0.92, 2, y], [x - l * 0.3, h, z + h, z - h, 2, y]], () => c, { seg: 12, sub: 2 });
  const shape = o.paddle ? PADDLE : undefined, w = o.w ?? (o.paddle ? 0.17 : 0.12), a0 = o.a0 ?? (n === 4 ? 0.785 : 1.5708), hand = o.hand ?? 1; if (state === 'flying' || state === 'run') { const t = new Geo(); blades(t, 0, 0, 0, R, n, a0, o.tips, w, hand, shape); g.movers.push({ g: t, x, y, z, axis: 'x', rate: 60 * hand, blades: n, r: R }); } else blades(g, x, y, z, R, n, a0, o.tips, w, hand, shape);
}
/** Set an aircraft down on three points: turn everything round (x, z) until `a` (radians) nose up, then slide it so that it covers the same stretch of deck as before. Propellers lean with it. */
/** While on, aircraft on their wheels stay level, as in the air with the wheels down. */
export const LEVEL = { on: false };
export function squat(g: Geo, x: number, z: number, a: number) { if (LEVEL.on && a < 1) return; const c = Math.cos(a), s = Math.sin(a), P = g.p, N = g.n, o = x + s * 1.95; for (let i = 0; i < P.length; i += 3) { const u = P[i] - x, v = P[i + 2] - z; P[i] = o + u * c - v * s; P[i + 2] = z + u * s + v * c; const p = N[i], q = N[i + 2]; N[i] = p * c - q * s; N[i + 2] = p * s + q * c; } for (const m of g.movers) { const u = m.x - x, v = m.z - z; m.x = o + u * c - v * s; m.z = z + u * s + v * c; m.pitch = a; } }
/** One landing gear leg with its wheel or pair of wheels: `a` is where the leg leaves the aircraft, (x, y) the axle, `z` the ground. `drag` adds a bracing strut from the point given. */
export function leg(g: Geo, a: V3, x: number, y: number, z: number, r: number, o: { w?: number; twin?: number; thick?: number; drag?: V3; col?: V3; hub?: V3; tandem?: number; fork?: boolean } = {}) {
  const c = o.col ?? hex(0xc9ccc8), t = o.thick ?? 0.08, w = o.w ?? r * 0.42, hub = o.hub ?? hex(0xa9afb0), top: V3 = [x, y, z + r], knee: V3 = [top[0] + (a[0] - top[0]) * 0.45, top[1] + (a[1] - top[1]) * 0.45, top[2] + (a[2] - top[2]) * 0.45];
  g.tube(a, knee, t * 1.3, t * 1.3, c, 8, K.CANVAS, false); g.tube(knee, top, t * 0.85, t * 0.85, shade(c, 1.1), 7, K.CANVAS); if (o.drag) g.tube(o.drag, [top[0] + (a[0] - top[0]) * 0.4, top[1] + (a[1] - top[1]) * 0.4, top[2] + (a[2] - top[2]) * 0.4], t * 0.5, t * 0.5, c, 5, K.CANVAS, false);
  for (const dx of o.tandem ? [o.tandem / 2, -o.tandem / 2] : [0]) for (const dy of o.twin ? [o.twin / 2, -o.twin / 2] : [0]) { const X = x + dx, Y = y + dy; g.tube([X, Y - w / 2, z + r], [X, Y + w / 2, z + r], r, r, hex(0x16181a), 14, K.CANVAS); for (const s of [1, -1]) { g.tube([X, Y + s * w * 0.3, z + r], [X, Y + s * (w / 2 + 0.012), z + r], r * 0.62, r * 0.5, hub, 10, K.CANVAS); } } if (o.twin) g.tube([x, y - o.twin / 2, z + r], [x, y + o.twin / 2, z + r], t * 0.7, t * 0.7, c, 6, K.CANVAS, false); if (o.tandem) g.tube([x - o.tandem / 2, y, z + r], [x + o.tandem / 2, y, z + r], t * 0.8, t * 0.8, c, 6, K.CANVAS, false);
}
