import * as THREE from 'three';
import { Geo, K, hex } from './geo.ts';
import type { P2, V3 } from './geo.ts';

/* The kit that tanks, trucks and launchers are built from: running gear, plated and cast shapes, guns, racks, bodies and paint.
   +x is forward, +y to the left, z = 0 is the ground, metres. A vehicle is a short function that draws with a Pen; its paint is put on at the end. */

/** A colour and a surface. A plain number instead means the vehicle's own paint, that much lighter or darker. */
export interface Skin { c: V3; k: number }
export type Tint = number | Skin;
const PAINT = 99, s = (h: number, k = K.STEEL): Skin => ({ c: hex(h), k });
export const RUB = s(0x26282a), TRK = s(0x4a4743), GUNM = s(0x2c3033), GLASS = s(0x1c2a30, K.GLASS), DARK = s(0x101213, K.DARK), CLOTH = s(0x6b6749, K.CANVAS), WOOD = s(0x7a6040, K.TEAK), LAMP = s(0xd8dad0, K.GLOSS), RED = s(0xa02a20), WHITE = s(0xd6d8d2), OPTIC = s(0x3a5a66, K.GLOSS), ALU = s(0x9aa0a0), TAN = s(0xb09c76, K.CANVAS), OD = s(0x565a3c), GREY = s(0x8a9094), DRAB = s(0x6a6c50);

// ---------------------------------------------------------------- paint
/** `c`: colours, the first all over and the others in patches on it. pat: soft patches, bands from top to bottom, straight-edged splinters, or small spots. */
export interface Paint { c: number[]; pat?: 'blob' | 'band' | 'splinter' | 'spot'; /** size of a patch, m */ size?: number; /** share of each further colour, 0 to 1 */ part?: number; /** four-colour pattern worked out by the shader, 0 to 3 */ merdc?: number }
const h2 = (x: number, y: number) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
const vn = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v; };
type Vert = [V3, V3];
/** Paint is given as seen in daylight pictures; the lamps of the game are brighter. */
const SUN = 0.7;
/** Parts of the noise that spread each colour evenly from nose to tail. */
const SEED = [[0, 0], [629.3, 323.6], [977.1, 502.2], [11.4, 6.3]];
/** Above 0 where layer `i` covers. */
function field(p: Paint, i: number, q: V3): number {
  const S = p.size ?? 1.3, part = (p.part ?? 0.42) * (i > 1 ? 0.45 : 1), [sx, sy] = !p.pat || p.pat === 'blob' ? SEED[i] ?? SEED[1] : [i * 17.3, i * 9.1], u = (q[0] + q[2] * 0.4) / S + sx, v = (q[1] + q[2] * 0.75) / S + sy;
  if (p.pat === 'band') return Math.sin((u + 0.35 * Math.sin(v * 2.1 + i)) * 2.6 + i * 2.1) - 1 + part * 1.7;
  if (p.pat === 'splinter') { const a = Math.abs(((u * 0.9 + v * 0.45) % 1 + 1) % 1 - 0.5) + Math.abs(((u * 0.37 - v * 0.8 + 0.2 * i) % 1 + 1) % 1 - 0.5); return a - 0.98 + part; }
  if (p.pat === 'spot') return vn(u * 2.6, v * 2.6) - 1 + part * 0.86;
  return vn(u, v) * 0.75 + vn(u * 2.1 + 5, v * 2.1) * 0.25 - 0.73 + part * 0.46;
}
/** Puts the paint on: surfaces drawn in it are cut along the edges of the patches. */
function painted(g: Geo, p: Paint): Geo {
  const o = new Geo(), base = p.c.map((h): V3 => { const c = hex(h), m = (c[0] + c[1] + c[2]) / 3, q = (v: number) => (v * 0.86 + m * 0.14) * SUN; return [q(c[0]), q(c[1]), q(c[2])]; }), mul = (a: V3, k: number): V3 => [Math.min(1, a[0] * k), Math.min(1, a[1] * k), Math.min(1, a[2] * k)], n = p.c.length;
  const lerp = (a: Vert, b: Vert, t: number): Vert => [[0, 1, 2].map((j) => a[0][j] + (b[0][j] - a[0][j]) * t) as V3, [0, 1, 2].map((j) => a[1][j] + (b[1][j] - a[1][j]) * t) as V3], d = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const reach = (p.size ?? 1.3) * (p.pat === 'spot' ? 0.3 : 0.75);
  const put = (t: Vert[], i: number, tone: number, depth: number) => {
    if (i < 1) { o.tri(t[0][0], t[1][0], t[2][0], mul(base[0], tone), K.STEEL, t[0][1], t[1][1], t[2][1]); return; }
    const f = t.map((q) => field(p, i, q[0])), e = [d(t[0][0], t[1][0]), d(t[1][0], t[2][0]), d(t[2][0], t[0][0])], L = Math.max(...e), full = () => o.tri(t[0][0], t[1][0], t[2][0], mul(base[i], tone), K.STEEL, t[0][1], t[1][1], t[2][1]);
    const near = Math.min(Math.abs(f[0]), Math.abs(f[1]), Math.abs(f[2])); if (L < 0.9 || near > (L * (p.pat === 'spot' ? 2.4 : 0.75)) / (p.size ?? 1.3)) { if (f[0] + f[1] + f[2] > 0) full(); else put(t, i - 1, tone, depth); return; }
    if (L > reach && depth < 9) { const a = e.indexOf(L), b = (a + 1) % 3, c = (a + 2) % 3, m = lerp(t[a], t[b], 0.5); put([t[a], m, t[c]], i, tone, depth + 1); put([m, t[b], t[c]], i, tone, depth + 1); return; }
    { const [u, v] = [t[1], t[2]].map((q) => q[0].map((c, j) => c - t[0][0][j])), alt = Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / L; if (alt < 0.3) { if (f[0] + f[1] + f[2] > 0) full(); else put(t, i - 1, tone, depth); return; } }
    if (f[0] > 0 && f[1] > 0 && f[2] > 0) { full(); return; } if (f[0] <= 0 && f[1] <= 0 && f[2] <= 0) { put(t, i - 1, tone, 0); return; }
    const on: Vert[] = [], off: Vert[] = []; for (let a = 0; a < 3; a++) { const b = (a + 1) % 3; (f[a] > 0 ? on : off).push(t[a]); if (f[a] > 0 !== f[b] > 0) { const m = lerp(t[a], t[b], f[a] / (f[a] - f[b])); on.push(m); off.push(m); } }
    for (let a = 1; a < on.length - 1; a++) o.tri(on[0][0], on[a][0], on[a + 1][0], mul(base[i], tone), K.STEEL, on[0][1], on[a][1], on[a + 1][1]); for (let a = 1; a < off.length - 1; a++) put([off[0], off[a], off[a + 1]], i - 1, tone, 0);
  };
  for (let i = 0; i < g.k.length; i += 3) {
    const t = [0, 1, 2].map((j): Vert => { const q = (i + j) * 3; return [[g.p[q], g.p[q + 1], g.p[q + 2]], [g.n[q], g.n[q + 1], g.n[q + 2]]]; }), c: V3 = [g.c[i * 3], g.c[i * 3 + 1], g.c[i * 3 + 2]];
    if (g.k[i] !== PAINT) o.tri(t[0][0], t[1][0], t[2][0], c, g.k[i], t[0][1], t[1][1], t[2][1]); else if (p.merdc !== undefined) o.tri(t[0][0], t[1][0], t[2][0], mul(hex(0x4a5638), c[0]), 20 + p.merdc, t[0][1], t[1][1], t[2][1]); else put(t, n - 1, c[0], 0);
  }
  return o;
}

// ---------------------------------------------------------------- shapes
/** Half the width at each height or each station: one number, or pairs of [height, half width]. */
export type Width = number | P2[];
const along = (w: Width, v: number) => { if (typeof w === 'number') return w; if (v <= w[0][0]) return w[0][1]; for (let i = 1; i < w.length; i++) if (v <= w[i][0]) { const [a, p] = w[i - 1], [b, q] = w[i]; return p + ((q - p) * (v - a)) / (b - a || 1); } return w[w.length - 1][1]; };
const pairs = (f: number[]): P2[] => { const o: P2[] = []; for (let i = 0; i < f.length; i += 2) o.push([f[i], f[i + 1]]); return o; };
const area = (p: P2[]) => p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0);
const clip = (p: P2[], ax: 0 | 1, v: number, keep: 1 | -1): P2[] => { const o: P2[] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], da = (a[ax] - v) * keep, db = (b[ax] - v) * keep; if (da >= 0) o.push(a); if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return o; };
/** Half of a plan outline, from the front round to the back, shaped like an egg: front, back and widest half breadth. `e` 2 is an ellipse, more is boxier. */
export function egg(front: number, back: number, w: number, e = 2, mid = (front + back) / 2, n = 5): number[] {
  const o: number[] = [], P = (a: number) => Math.pow(Math.abs(a), 2 / e) * Math.sign(a); for (let i = 0; i <= n * 2; i++) { const a = (i / (n * 2)) * Math.PI, c = P(Math.cos(a)); o.push(mid + (c > 0 ? front - mid : mid - back) * c, w * P(Math.sin(a))); } return o;
}
export interface Gun {
  /** root of the barrel, and where the muzzle is */ x: number; to: number; y?: number; z: number; /** radius at the root and the muzzle */ r: number; r1?: number; /** elevation, degrees */ el?: number;
  /** fume extractor: how far along, half its length, radius */ ev?: [number, number, number]; /** thermal sleeve in lengths */ sl?: number; mz?: 'double' | 'single' | 'slot' | 'cone' | 'tee'; seg?: number; paint?: Tint;
}
export interface Track {
  /** inner edge, m out, and width */ y: number; w: number; /** road wheels */ x: number[]; r: number; /** drive wheel and idler: x, z, radius */ sp: [number, number, number]; id: [number, number, number]; /** return rollers */ ro?: number[]; roz?: number; ror?: number; /** thickness */ t?: number; /** holes in each wheel */ holes?: number; /** wheels without rubber */ steel?: boolean; /** wheels in two overlapping rows */ lap?: boolean; /** height of the axles, if not on the ground */ z?: number; /** a path of its own */ loop?: number[]; sag?: number; /** link length */ pitch?: number; /** solid wheels with a small hub */ hub?: number; seg?: number; /** paint of the wheels */ tone?: Tint; bare?: boolean;
}

/** Leaves out aerials and loose machine guns, so that a model can be measured. */
export const BARE = { on: false, mg: false };
export class Pen {
  g = new Geo();
  t(t: Tint): Skin { return typeof t === 'number' ? { c: [t, t, t], k: PAINT } : t; }
  face(p: V3[], t: Tint = 1) { const q = this.t(t); for (let i = 1; i < p.length - 1; i++) this.g.tri(p[0], p[i], p[i + 1], q.c, q.k); }
  box(x: number, y: number, z: number, l: number, w: number, h: number, t: Tint = 1, rot = 0) { const q = this.t(t), top = typeof t === 'number' ? this.t(t * 1.06) : q; this.g.box(x, y, z, l, w, h, q.c, top.c, q.k, rot); if (q.k !== K.GLASS && q.k !== K.DARK) for (let i = this.g.k.length - 30; i < this.g.k.length; i++) this.g.k[i] = q.k; return this; }
  /** The same on both sides. */
  box2(x: number, y: number, z: number, l: number, w: number, h: number, t: Tint = 1) { this.box(x, y, z, l, w, h, t); this.box(x, -y, z, l, w, h, t); return this; }
  tube(a: V3, b: V3, r: number, r1 = r, t: Tint = 1, seg = 8, cap = true) { const q = this.t(t); this.g.tube(a, b, r, r1, q.c, seg, q.k, cap); return this; }
  tube2(a: V3, b: V3, r: number, r1 = r, t: Tint = 1, seg = 8) { this.tube(a, b, r, r1, t, seg); this.tube([a[0], -a[1], a[2]], [b[0], -b[1], b[2]], r, r1, t, seg); return this; }
  /** Closed at both ends. */
  drum(a: V3, b: V3, r: number, t: Tint = 1, seg = 10) { const m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; this.tube(m, a, r, r, t, seg); this.tube(m, b, r, r, t, seg); return this; }
  cyl(x: number, y: number, z0: number, z1: number, r: number, t: Tint = 1, top = 1, seg = 12) { const q = this.t(t), n = this.g.k.length; this.g.cyl(x, y, z0, z1, r, r, q.c, q.c, q.k, top, seg); for (let i = n; i < this.g.k.length; i++) this.g.k[i] = q.k; return this; }
  dome(x: number, y: number, z: number, r: number, h: number, t: Tint = 1, seg = 12) { const rows: V3[][] = []; for (let i = 0; i <= 3; i++) { const a = (i / 3) * 1.5, k = Math.cos(a) * r; rows.push(Array.from({ length: seg }, (_, j): V3 => [x + Math.cos((j / seg) * 6.2832) * k, y + Math.sin((j / seg) * 6.2832) * k, z + Math.sin(a) * h])); } const q = this.t(t); this.g.skin(rows, () => q.c, q.k); return this; }
  /** A shape known by its side view (x, z pairs) and its half width by height and by station. `y`: its centre line, drawn on both sides if not 0. */
  slab(side: number[], w: Width, t: Tint = 1, y = 0, wx?: P2[]) {
    let p = pairs(side); if (area(p) < 0) p.reverse(); const W = (q: P2) => Math.min(along(w, q[1]), wx ? along(wx, q[0]) : 1e9), q = this.t(t);
    const zs = typeof w === 'number' ? [] : w.map((a) => a[0]), xs = wx ? wx.map((a) => a[0]) : [];
    let cells: P2[][] = [p]; const cut = (ax: 0 | 1, v: number) => { cells = cells.flatMap((c) => [clip(c, ax, v, 1), clip(c, ax, v, -1)]).filter((c) => c.length > 2 && Math.abs(area(c)) > 1e-7); }; for (const v of zs) cut(1, v); for (const v of xs) cut(0, v); if (p.length > 12) { const lo = Math.min(...p.map((a) => a[0])), hi = Math.max(...p.map((a) => a[0])), m = Math.round((hi - lo) / 1.2); for (let i = 1; i < m; i++) cut(0, lo + ((hi - lo) * i) / m); }
    for (const y0 of y ? [y, -y] : [0]) {
      const P = (a: P2, e: number): V3 => [a[0], y0 + e * W(a), a[1]];
      for (const c of cells) for (const f of THREE.ShapeUtils.triangulateShape(c.map((a) => new THREE.Vector2(a[0], a[1])), [])) { let [a, b, d] = f.map((i) => c[i]); if (area([a, b, d]) < 0) [b, d] = [d, b]; this.g.tri(P(a, -1), P(b, -1), P(d, -1), q.c, q.k); this.g.tri(P(a, 1), P(d, 1), P(b, 1), q.c, q.k); }
      p.forEach((a, i) => { const b = p[(i + 1) % p.length], ts = [0, 1]; for (const [ax, vs] of [[1, zs], [0, xs]] as const) for (const v of vs) { const f = (v - a[ax]) / (b[ax] - a[ax]); if (f > 0.001 && f < 0.999) ts.push(f); } ts.sort((m, n) => m - n); for (let j = 1; j < ts.length; j++) { const at = (f: number): P2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], c = at(ts[j - 1]), d = at(ts[j]); if (ts[j] - ts[j - 1] > 1e-6) this.g.quad(P(c, -1), P(c, 1), P(d, 1), P(d, -1), q.c, q.k); } });
    }
    return this;
  }
  /** Rings of the same number of points, each a height and half a plan outline from front to back. */
  loft(rings: [number, number[], number?][], t: Tint = 1, smooth = false, cap: Tint = typeof t === 'number' ? t * 1.06 : t) {
    const full = rings.map(([z, h, tip = 0]) => { const p = pairs(h), m = p.filter((q) => Math.abs(q[1]) > 1e-6).reverse().map(([a, b]): P2 => [a, -b]); return [...p, ...m].map(([x, y]): V3 => [x, y, z + tip * x]); }), n = Math.min(...full.map((r) => r.length)), q = this.t(t), e = this.t(cap); const R = full.map((r) => r.slice(0, n));
    if (smooth) this.g.skin(R, () => q.c, q.k); else for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < n; k++) { const j = (k + 1) % n; this.g.quad(R[i][k], R[i][j], R[i + 1][j], R[i + 1][k], q.c, q.k); }
    const top = R[R.length - 1], v = top.map((a) => new THREE.Vector2(a[0], a[1])); for (const f of THREE.ShapeUtils.triangulateShape(v, [])) { let [a, b, c] = f.map((i) => top[i]); if (area([[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]]) < 0) [b, c] = [c, b]; this.g.tri(a, b, c, e.c, e.k); } return this;
  }
  /** Draws something in axes of its own: moved, turned (degrees, left) and tipped up (degrees). */
  at(x: number, y: number, z: number, yaw: number, up: number, f: (k: Pen) => void) { const p = new Pen(); f(p); const m = new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationZ((yaw * Math.PI) / 180)).multiply(new THREE.Matrix4().makeRotationY((-up * Math.PI) / 180)); this.g.add(p.g.moved(m)); return this; }
  flat(p: V3, n: V3, f: (at: (a: number, b: number) => V3) => void) { const N = new THREE.Vector3(...n).normalize(), u = Math.abs(N.z) > 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(-N.y, N.x, 0).normalize(), v = new THREE.Vector3().crossVectors(N, u); f((a, b) => [p[0] + N.x * 0.012 + u.x * a + v.x * b, p[1] + N.y * 0.012 + u.y * a + v.y * b, p[2] + N.z * 0.012 + u.z * a + v.z * b]); }
  star(p: V3, n: V3, r: number, t: Tint = WHITE) { this.flat(p, n, (q) => { const P = Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.2832 + Math.PI / 2, k = i % 2 ? r * 0.39 : r; return q(Math.cos(a) * k, Math.sin(a) * k); }); const c = q(0, 0); for (let i = 0; i < 10; i++) this.face([c, P[i], P[(i + 1) % 10]], t); }); return this; }
  disc(p: V3, n: V3, r: number, t: Tint, seg = 14) { this.flat(p, n, (q) => { for (let i = 1; i < seg - 1; i++) this.face([q(r, 0), q(Math.cos((i / seg) * 6.2832) * r, Math.sin((i / seg) * 6.2832) * r), q(Math.cos(((i + 1) / seg) * 6.2832) * r, Math.sin(((i + 1) / seg) * 6.2832) * r)], t); }); return this; }
  cross(p: V3, n: V3, r: number, dark = true) { this.flat(p, n, (q) => { for (const [k, w, t] of [[r, r * 0.42, WHITE], ...(dark ? [[r * 0.98, r * 0.2, GUNM]] : [])] as [number, number, Tint][]) { const o = t === WHITE ? 0 : 1, e = (a: number, b: number): V3 => { const z = q(a, b); return o ? [z[0] + n[0] * 0.006, z[1] + n[1] * 0.006, z[2] + n[2] * 0.006] : z; }; this.face([e(-k, -w), e(k, -w), e(k, w), e(-k, w)], t); this.face([e(-w, -k), e(w, -k), e(w, k), e(-w, k)], t); } }); return this; }
  /** A flat patch between four corners, lifted off the surface a little by the caller. */
  pane(a: V3, b: V3, c: V3, d: V3, t: Tint = GLASS) { this.face([a, b, c, d], t); return this; }

  // ------------------------------------------------------------ running gear
  /** One wheel: tread, side wall, dished disc, hub and holes. `out`: the side that is seen. */
  wheel(x: number, y: number, z: number, r: number, w: number, o: { rim?: number; seg?: number; holes?: number; disc?: Tint; tyre?: Tint; dish?: number; hub?: number } = {}) {
    const sg = Math.sign(y) || 1, seg = o.seg ?? 14, y1 = y + (sg * w) / 2, y0 = y - (sg * w) / 2, rim = r * (o.rim ?? 0.82), tyre = this.t(o.tyre ?? RUB), disc = this.t(o.disc ?? 0.92), dish = y1 - sg * (o.dish ?? 0.05), hub = r * (o.hub ?? 0.24), C = (q: number, k: number, Y: number): V3 => [x + Math.cos(q) * k, Y, z + Math.sin(q) * k];
    for (let i = 0; i < seg; i++) { const a = (i / seg) * 6.2832, b = ((i + 1) / seg) * 6.2832, na: V3 = [Math.cos(a), 0, Math.sin(a)], nb: V3 = [Math.cos(b), 0, Math.sin(b)]; this.g.tri(C(a, r, y0), C(b, r, y0), C(b, r, y1), tyre.c, tyre.k, na, nb, nb); this.g.tri(C(a, r, y0), C(b, r, y1), C(a, r, y1), tyre.c, tyre.k, na, nb, na); this.g.quad(C(a, r, y1), C(b, r, y1), C(b, rim, y1), C(a, rim, y1), tyre.c, tyre.k); this.g.quad(C(a, rim, y1), C(b, rim, y1), C(b, hub, dish), C(a, hub, dish), disc.c, disc.k); }
    this.tube([x, dish - sg * 0.02, z], [x, y1 + sg * 0.03, z], hub, hub * 0.75, o.disc ?? 0.92, 6);
    if (o.holes) for (let i = 0; i < o.holes; i++) { const a = ((i + 0.5) / o.holes) * 6.2832, m = (rim * 0.94 + hub) / 2, e = Math.min(0.42 * (rim - hub), (m * 2.4) / o.holes), Y = y1 - sg * ((o.dish ?? 0.05) * (rim - m)) / (rim - hub) + sg * 0.008, c = Math.cos(a), d = Math.sin(a), Q = (u: number, v: number): V3 => [x + c * (m + u) - d * v, Y, z + d * (m + u) + c * v]; this.face([Q(-e, -e * 0.6), Q(e, -e * 0.9), Q(e, e * 0.9), Q(-e, e * 0.6)], DARK); }
    return this;
  }
  /** Tracks on both sides with all their wheels. */
  track(o: Track) {
    const t = o.t ?? 0.07, wz = o.z ?? o.r + t, seg = o.seg ?? (o.x.length > 7 ? 10 : o.x.length > 5 ? 12 : 14), circle = ([x, z, r]: [number, number, number]) => Array.from({ length: 16 }, (_, i): P2 => [x + Math.cos((i / 16) * 6.2832) * (r + t), z + Math.sin((i / 16) * 6.2832) * (r + t)]);
    let loop: P2[]; if (o.loop) loop = pairs(o.loop); else { const pts = [o.sp, o.id, ...o.x.filter((_, i) => i === 0 || i === o.x.length - 1).map((x): [number, number, number] => [x, wz, o.r])].flatMap(circle).sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = (l: P2[]) => { const h: P2[] = []; for (const p of l) { while (h.length > 1) { const a = h[h.length - 2], b = h[h.length - 1]; if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) <= 0) h.pop(); else break; } h.push(p); } h.pop(); return h; }; loop = [...half(pts), ...half([...pts].reverse())].map(([x, z]): P2 => [x, Math.max(0, z)]); } if (area(loop) < 0) loop.reverse();
    // The upper run hangs between its rollers, or rests on the wheels.
    const step = (o.pitch ?? 0.36) / 2, line: P2[] = []; loop.forEach((a, i) => { const b = loop[(i + 1) % loop.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), up = b[0] < a[0] && l > 0.7 && Math.abs(b[1] - a[1]) < l * 0.35, n = Math.max(1, Math.round(l / step)), rest = [b[0], ...[...(o.ro ?? [])].filter((x) => x > b[0] + 0.1 && x < a[0] - 0.1).sort((p, q) => p - q), a[0]]; for (let j = 0; j < n; j++) { const f = j / n, x = a[0] + (b[0] - a[0]) * f; let z = a[1] + (b[1] - a[1]) * f; if (up && !o.loop) { let k = 1; while (k < rest.length - 1 && rest[k] < x) k++; const L = rest[k] - rest[k - 1], u = (x - rest[k - 1]) / L; z -= (o.sag ?? 1) * Math.min(0.14, 0.016 * L * L) * 4 * u * (1 - u); if (!o.ro) for (const w of o.x) { const q = Math.abs(x - w); if (q < o.r * 0.7) z = Math.max(z, wz + Math.sqrt((o.r + t) ** 2 - q * q)); } } line.push([x, z]); } });
    // Even out the links.
    const N = line.length, len = line.map((a, i) => Math.hypot(line[(i + 1) % N][0] - a[0], line[(i + 1) % N][1] - a[1])), all = len.reduce((a, b) => a + b, 0), M = Math.round(all / step / 2) * 2, links: P2[] = []; { let i = 0, d = 0; for (let j = 0; j < M; j++) { const w = (j / M) * all; while (d + len[i] < w && i < N - 1) d += len[i++]; const f = (w - d) / (len[i] || 1), a = line[i], b = line[(i + 1) % N]; links.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); } }
    for (const e of [1, -1]) { const a = e * o.y, b = e * (o.y + o.w); links.forEach(([x0, z0], i) => { const [x1, z1] = links[(i + 1) % M], l = Math.hypot(x1 - x0, z1 - z0) || 1, nx = (z1 - z0) / l, nz = -(x1 - x0) / l, out = i % 2 ? t * 0.35 : 0, q = this.t(TRK), c: V3 = i % 2 ? [q.c[0] * 0.5, q.c[1] * 0.5, q.c[2] * 0.5] : q.c, P = (x: number, z: number, y: number, h: number): V3 => [x - nx * h, y, z - nz * h]; this.g.quad(P(x0, z0, a, out), P(x1, z1, a, out), P(x1, z1, b, out), P(x0, z0, b, out), c, K.STEEL); this.g.quad(P(x0, z0, b, out), P(x1, z1, b, out), P(x1, z1, b, t), P(x0, z0, b, t), c, K.STEEL); this.g.quad(P(x0, z0, a, t), P(x1, z1, a, t), P(x1, z1, b, t), P(x0, z0, b, t), [c[0] * 0.6, c[1] * 0.6, c[2] * 0.6], K.STEEL); });
      const y = e * (o.y + o.w / 2), W = o.w - 0.04, w = { seg, holes: o.holes, rim: o.steel ? 0.9 : 0.8, tyre: o.steel ? 0.8 : RUB, disc: o.tone ?? 0.92, hub: o.hub }; if (!o.bare) { o.x.forEach((x, i) => (o.lap ? this.wheel(x, e * (o.y + o.w * (i % 2 ? 0.3 : 0.72)), wz, o.r, o.w * 0.5, w) : this.wheel(x, y, wz, o.r, W, w))); for (const x of o.ro ?? []) this.wheel(x, y, o.roz ?? o.sp[1] + o.sp[2] - (o.ror ?? 0.12), o.ror ?? 0.12, W, { seg: 7, rim: 0.7, disc: o.tone ?? 0.92 }); }
      this.wheel(o.sp[0], y, o.sp[1], o.sp[2], W, { seg: 11, rim: 0.86, tyre: 0.7, holes: 6, disc: o.tone ?? 0.92 }); this.wheel(o.id[0], y, o.id[1], o.id[2], W, { seg: 11, rim: 0.84, tyre: 0.75, holes: o.holes ? 6 : 0, disc: o.tone ?? 0.92 }); }
    return this;
  }
  /** Tyred wheels on both sides at each station. `y`: the outer face. `twin`: which of them are double. */
  tyres(xs: number[], y: number, r: number, w: number, o: { twin?: number[]; holes?: number; rim?: number; disc?: Tint; seg?: number; dish?: number } = {}) { for (const [i, x] of xs.entries()) { const two = o.twin?.includes(i); for (const e of [1, -1]) { this.wheel(x, e * (y - w / 2), r, r, w, { rim: o.rim ?? 0.58, seg: o.seg ?? 16, holes: o.holes, disc: o.disc, dish: two ? 0.13 : (o.dish ?? 0.03), hub: 0.2 }); if (two) this.wheel(x, e * (y - w * 1.65), r, r, w, { rim: 0.58, seg: 10 }); } this.tube([x, -y + w, r], [x, y - w, r], 0.07, 0.07, 0.6, 6); } return this; }

  // ------------------------------------------------------------ arms and fittings
  gun(o: Gun) {
    const y = o.y ?? 0, l = o.to - o.x, r1 = o.r1 ?? o.r * 0.75, seg = o.seg ?? (o.r > 0.05 ? 12 : 7), t = o.paint ?? 1; this.at(o.x, y, o.z, 0, o.el ?? 0, (k) => {
      const at = (f: number) => o.r + (r1 - o.r) * f; k.tube([0, 0, 0], [l, 0, 0], o.r, r1, t, seg); if (o.sl) for (let i = 0; i < o.sl; i++) { const f = (i + 0.5) / o.sl; k.tube([l * f - 0.035, 0, 0], [l * f + 0.035, 0, 0], at(f) + 0.014, at(f) + 0.014, typeof t === 'number' ? t * 0.8 : t, seg); k.tube([l * f + 0.035, 0, 0], [l * f - 0.035, 0, 0], at(f) + 0.014, at(f) + 0.014, t, seg); }
      if (o.ev) { const [f, h, r] = o.ev, x = l * f; k.tube([x - h, 0, 0], [x - h * 0.75, 0, 0], at(f), r, t, seg, false); k.tube([x - h * 0.75, 0, 0], [x + h * 0.75, 0, 0], r, r, t, seg, false); k.tube([x + h * 0.75, 0, 0], [x + h, 0, 0], r, at(f), t, seg, false); }
      const m = r1; if (o.mz === 'double') { for (const x of [-4.6, -2.2]) k.tube([l + m * x, 0, 0], [l + m * (x + 1.7), 0, 0], m * 1.75, m * 1.75, t, seg); } else if (o.mz === 'single') k.tube([l - m * 3.4, 0, 0], [l, 0, 0], m * 1.7, m * 1.45, t, seg); else if (o.mz === 'slot') { k.tube([l - m * 5, 0, 0], [l, 0, 0], m * 1.4, m * 1.4, t, seg); for (let i = 0; i < 4; i++) for (const e of [1, -1]) k.box(l - m * (0.9 + i * 1.1), e * m * 1.3, -m * 0.7, m * 0.45, m * 0.3, m * 1.4, DARK); } else if (o.mz === 'cone') k.tube([l - m * 4, 0, 0], [l, 0, 0], m, m * 2, GUNM, seg); else if (o.mz === 'tee') { k.tube([l - m * 0.8, -m * 2.2, 0], [l - m * 0.8, m * 2.2, 0], m * 1.1, m * 1.1, t, seg); k.tube([l - m * 0.8, m * 2.2, 0], [l - m * 0.8, -m * 2.2, 0], m * 1.1, m * 1.1, t, seg); }
      k.tube([l - 0.004, 0, 0], [l + 0.004, 0, 0], m * 0.62, m * 0.62, DARK, seg);
    }); return this;
  }
  /** Machine gun on a pintle. */
  mg(x: number, y: number, z: number, l = 1.5, el = 2) { if (BARE.on && !BARE.mg) return this; return this.at(x, y, z, 0, 0, (k) => { k.box(0, 0, 0, 0.08, 0.08, 0.22, GUNM); k.at(0, 0, 0.27, 0, el, (q) => { q.box(-0.05, 0, -0.06, l * 0.36, 0.09, 0.13, GUNM); q.box(-0.02, 0.13, -0.08, 0.26, 0.14, 0.18, 0.9); q.tube([l * 0.12, 0, 0], [l * 0.75, 0, 0], 0.02, 0.016, GUNM, 6); }); }); }
  /** Weapon station worked from inside. */
  rws(x: number, y: number, z: number, cal = 0.026) { if (BARE.on && !BARE.mg) return this; return this.at(x, y, z, 0, 0, (q) => { q.cyl(0, 0, 0, 0.15, 0.32, 0.95); q.box(0, 0, 0.15, 0.32, 0.6, 0.34, 0.94); q.gun({ x: 0.1, to: 1.35, z: 0.42, r: cal, paint: GUNM }); q.box(-0.1, -0.35, 0.2, 0.5, 0.18, 0.28, 0.9); q.box(0.17, 0.2, 0.2, 0.02, 0.2, 0.22, OPTIC); }); }
  /** Something small that books leave out of the width and length. */
  extra(f: (k: Pen) => void) { if (!BARE.on || BARE.mg) f(this); return this; }
  /** Cupola with vision blocks and a lid. */
  cup(x: number, y: number, z: number, r: number, h: number, n = 6, t: Tint = 1) { this.cyl(x, y, z, z + h, r, t, 0.9, 12); for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832 + 0.26; this.box(x + Math.cos(a) * r * 0.97, y + Math.sin(a) * r * 0.97, z + h * 0.35, 0.06, 0.18, h * 0.4, GLASS, a); } this.cyl(x, y, z + h, z + h + 0.045, r * 0.74, 0.97, 0.9, 12); return this; }
  hatch(x: number, y: number, z: number, r: number, t: Tint = 0.96) { this.cyl(x, y, z, z + 0.05, r, t, 0.94, 12); this.box(x - r * 0.95, y, z, 0.1, r * 0.7, 0.07, 0.85); return this; }
  lid(x: number, y: number, z: number, l: number, w: number, t: Tint = 0.95) { this.box(x, y, z, l, w, 0.045, t); this.box(x - l * 0.46, y + w * 0.3, z + 0.02, 0.09, 0.1, 0.05, 0.8); this.box(x - l * 0.46, y - w * 0.3, z + 0.02, 0.09, 0.1, 0.05, 0.8); return this; }
  grille(x: number, y: number, z: number, l: number, w: number, across = false) { this.box(x, y, z, l, w, 0.03, 0.55); const n = Math.max(3, Math.round((across ? w : l) / 0.12)); for (let i = 0; i < n; i++) across ? this.box(x, y - w / 2 + (w * (i + 0.5)) / n, z + 0.03, l, (w / n) * 0.45, 0.02, 0.85) : this.box(x - l / 2 + (l * (i + 0.5)) / n, y, z + 0.03, (l / n) * 0.45, w, 0.02, 0.85); return this; }
  ant(x: number, y: number, z: number, h = 2.2) { if (BARE.on) return this; this.cyl(x, y, z, z + 0.12, 0.04, GUNM, 0.6, 6); this.tube([x, y, z + 0.1], [x - h * 0.06, y, z + h], 0.012, 0.007, GUNM, 4, false); return this; }
  lamp(x: number, y: number, z: number, r = 0.09) { this.tube([x - 0.1, y, z], [x, y, z], r, r, 0.8, 8); this.tube([x, y, z], [x + 0.012, y, z], r * 0.86, r * 0.8, LAMP, 8); this.disc([x + 0.004, y, z], [1, 0, 0], r * 0.84, LAMP, 8); return this; }
  lamp2(x: number, y: number, z: number, r = 0.09) { this.lamp(x, y, z, r); this.lamp(x, -y, z, r); return this; }
  tail2(x: number, y: number, z: number) { return this.box2(x, y, z, 0.05, 0.12, 0.08, RED); }
  /** Smoke tubes in a fan, both sides. */
  smoke(x: number, y: number, z: number, n = 4, r = 0.045) { for (const e of [1, -1]) for (let i = 0; i < n; i++) { const a = (0.25 + (i % 2) * 0.28) * e, X = x - Math.floor(i / 2) * r * 3.2; this.tube([X, e * y, z], [X + Math.cos(a) * 0.3, e * y + Math.sin(a) * 0.3, z + 0.16], r, r, 0.85, 7); } return this; }
  /** Side plates over the tracks: outer face at `y`, in `n` panels. */
  skirt(x0: number, x1: number, z0: number, z1: number, y: number, n: number, t = 0.04, tone: Tint = 0.97) { const l = (x1 - x0) / n; for (let i = 0; i < n; i++) this.box2(x0 + l * (i + 0.5), y - t / 2, z0, l - 0.025, t, z1 - z0, typeof tone === 'number' ? tone * (i % 2 ? 0.95 : 1.02) : tone); return this; }
  /** Explosive bricks laid in rows on a slope: from a corner, `u` along a row and `v` from row to row. */
  bricks(p: V3, u: V3, v: V3, nu: number, nv: number, h = 0.08, tone = 0.98) { const U = new THREE.Vector3(...u), V = new THREE.Vector3(...v), N = new THREE.Vector3().crossVectors(U, V).normalize().multiplyScalar(h), P = (a: number, b: number, c: number): V3 => [p[0] + (u[0] * a) / nu + (v[0] * b) / nv + N.x * c, p[1] + (u[1] * a) / nu + (v[1] * b) / nv + N.y * c, p[2] + (u[2] * a) / nu + (v[2] * b) / nv + N.z * c]; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i + 0.05, b = i + 0.95, c = j + 0.05, d = j + 0.95, k = tone * ((i + j) % 2 ? 0.96 : 1.03); this.face([P(a, c, 1), P(b, c, 1), P(b, d, 1), P(a, d, 1)], k * 1.03); this.face([P(a, c, 0), P(b, c, 0), P(b, c, 1), P(a, c, 1)], k * 0.92); this.face([P(b, d, 0), P(a, d, 0), P(a, d, 1), P(b, d, 1)], k * 0.92); this.face([P(b, c, 0), P(b, d, 0), P(b, d, 1), P(b, c, 1)], k * 0.92); this.face([P(a, d, 0), P(a, c, 0), P(a, c, 1), P(a, d, 1)], k * 0.92); } return this; }
  /** Open rack of bars round the back of a turret, filled with stowage. */
  basket(x0: number, x1: number, w: number, z0: number, z1: number, full = 0.7) { const c = 0.8; if (full) this.box((x0 + x1) / 2, 0, z0 + 0.02, (x1 - x0) * 0.9, w * 1.86, (z1 - z0) * full, CLOTH); for (const z of [z0, (z0 + z1) / 2, z1]) { this.tube([x0, -w, z], [x0, w, z], 0.018, 0.018, c, 4); this.tube2([x0, w, z], [x1, w, z], 0.018, 0.018, c, 4); } for (const y of [-1, -0.33, 0.33, 1]) this.tube([x0, w * y, z0], [x0, w * y, z1], 0.018, 0.018, c, 4); this.tube2([x1, w, z0], [x1, w, z1], 0.018, 0.018, c, 4); return this; }

  // ------------------------------------------------------------ trucks
  /** Frame rails with cross members and a fuel tank. */
  frame(x0: number, x1: number, z: number, tank = true) { this.box2((x0 + x1) / 2, 0.42, z - 0.12, x1 - x0, 0.09, 0.22, 0.6); for (let i = 0; i <= 4; i++) this.box(x0 + ((x1 - x0) * i) / 4, 0, z - 0.1, 0.1, 0.84, 0.16, 0.55); if (tank) this.drum([x0 + (x1 - x0) * 0.58, 0.72, z - 0.2], [x0 + (x1 - x0) * 0.42, 0.72, z - 0.2], 0.24, 0.8); return this; }
  /** Cab: from its back to the foot of the windscreen, floor to roof. `rake`: how far the screen leans back. `nose`: flat front below the screen. */
  cab(x0: number, x1: number, w: number, z0: number, z1: number, o: { rake?: number; sill?: number; soft?: boolean; back?: number; doors?: number; glass?: Tint; split?: boolean; lean?: number } = {}) {
    const sill = o.sill ?? z0 + (z1 - z0) * 0.52, rk = o.rake ?? 0.12, tw = w - (o.lean ?? 0.06), top = o.soft ? CLOTH : 1.03, wd: P2[] = [[z0, w], [sill, w], [z1, tw]], y = (z: number) => along(wd, z), eye = o.glass ?? GLASS;
    this.slab([x0, z0, x1, z0, x1, sill, x0, sill], wd); this.slab([x0, sill, x1, sill, x1 - rk, z1 - 0.06, x1 - rk - 0.1, z1, x0 + 0.06, z1, x0, z1 - 0.08], wd, top); const h0 = sill + 0.05, h1 = z1 - 0.14, sx = (z: number) => x1 - (rk * (z - sill)) / (z1 - 0.06 - sill) + 0.012;
    for (const [a, b] of o.split === false ? [[-1, 1]] : [[-1, -0.04], [0.04, 1]]) this.pane([sx(h0), a * (y(h0) - 0.1), h0], [sx(h0), b * (y(h0) - 0.1), h0], [sx(h1), b * (y(h1) - 0.1), h1], [sx(h1), a * (y(h1) - 0.1), h1], eye);
    const n = o.doors ?? 1, l = (x1 - rk - 0.1 - x0 - 0.08) / n; for (const e of [1, -1]) for (let i = 0; i < n; i++) { const a = x0 + 0.1 + i * l, b = a + l - 0.1, d = 0.012; this.pane([a, e * (y(h0) + d), h0], [b + (i === n - 1 ? 0.08 : 0), e * (y(h0) + d), h0], [b, e * (y(h1) + d), h1], [a, e * (y(h1) + d), h1], eye); this.box(a + (b - a) / 2, e * (w + 0.004), z0 + 0.05, b - a + 0.04, 0.012, sill - z0 - 0.08, 0.93); this.box(a + 0.08, e * (w + 0.02), sill - 0.16, 0.12, 0.02, 0.03, GUNM); }
    return this;
  }
  /** Engine cover ahead of the cab with its grille, wings over the front wheels, lamps and bumper. */
  bonnet(x0: number, x1: number, w: number, z0: number, z1: number, wing: number, r: number, wx: number, o: { slope?: number; bars?: boolean; bump?: number } = {}) { const sl = o.slope ?? 0.1; this.slab([x0, z0, x1, z0, x1, z1 - sl, x1 - 0.12, z1 - sl * 0.7, x0, z1], [[z0, w], [z1 - 0.25, w], [z1, w * 0.72]]); this.box(x1 + 0.01, 0, z0 + 0.06, 0.03, w * 1.5, z1 - sl - z0 - 0.2, 0.4); if (o.bars !== false) for (let i = -4; i <= 4; i++) this.box(x1 + 0.03, (i * w * 1.44) / 9, z0 + 0.06, 0.03, 0.03, z1 - sl - z0 - 0.2, 0.95); const y = (w + wing) / 2, ww = wing - w + 0.04, top = r * 2 + 0.12; this.slab([wx - r * 1.25, r * 1.1, wx - r * 0.95, top - 0.12, wx - r * 0.5, top, wx + r * 0.55, top, wx + r * 1.12, top - 0.2, wx + r * 1.2, top - 0.42, wx + r * 1.12, top - 0.42, wx + r * 1.02, top - 0.24, wx + r * 0.5, top - 0.06, wx - r * 0.45, top - 0.06, wx - r * 0.85, top - 0.16, wx - r * 1.15, r * 1.1], ww / 2, 0.98, y); this.lamp2(x1 + 0.08, (w + wing) / 2, top - 0.06, 0.11); if (o.bump) { this.box(x1 + 0.11, 0, o.bump, 0.12, wing * 1.8, 0.2, 0.85); this.box2(x1 - 0.2, 0.4, o.bump + 0.03, 0.6, 0.1, 0.16, 0.6); this.box(x1 - 0.12, 0, z0 - 0.2, 0.3, 0.9, 0.24, 0.55); } return this; }
  /** Load bed with stakes and sides, and a canvas tilt over bows if `tilt` gives its top. */
  bed(x0: number, x1: number, w: number, z: number, side: number, tilt = 0, cloth: Tint = CLOTH, wood = false) {
    const m = (x0 + x1) / 2, l = x1 - x0, t: Tint = wood ? WOOD : 1; this.box(m, 0, z, l, w * 2, 0.12, 0.75); this.box2(m, w - 0.03, z + 0.12, l, 0.05, side, t); this.box(x0 + 0.03, 0, z + 0.12, 0.05, w * 2 - 0.1, side, t); this.box(x1 - 0.03, 0, z + 0.12, 0.05, w * 2 - 0.1, side, t); const n = Math.max(3, Math.round(l / 0.9)); for (let i = 0; i <= n; i++) this.box2(x0 + 0.05 + ((l - 0.1) * i) / n, w + 0.005, z, 0.07, 0.05, side + 0.16, 0.85);
    if (tilt) { const a = z + side + 0.06, h = tilt - a, e = w - 0.02; this.slab([x0 + 0.02, a, x1 - 0.02, a, x1 - 0.02, tilt, x0 + 0.02, tilt], [[a, e], [a + h * 0.62, e * 0.97], [a + h * 0.88, e * 0.78], [tilt, e * 0.34]], cloth); for (let i = 1; i < n; i++) { const x = x0 + (l * i) / n; this.slab([x - 0.03, a, x + 0.03, a, x + 0.03, tilt + 0.02, x - 0.03, tilt + 0.02], [[a, e + 0.02], [a + h * 0.62, e * 0.97 + 0.02], [a + h * 0.88, e * 0.78 + 0.03], [tilt + 0.02, e * 0.34]], cloth); } this.box(x0 + 0.01, 0, a + 0.05, 0.03, w * 1.2, h * 0.7, DARK); } return this;
  }
  /** Closed box body with rounded edges and ribs. */
  van(x0: number, x1: number, w: number, z0: number, z1: number, o: { t?: Tint; ribs?: number; doors?: number } = {}) { const t = o.t ?? 1; this.slab([x0, z0, x1, z0, x1, z1 - 0.1, x1 - 0.1, z1, x0 + 0.1, z1, x0, z1 - 0.1], [[z0, w], [z1 - 0.12, w], [z1, w - 0.12]], t); for (let i = 1; i < (o.ribs ?? 0); i++) this.box2(x0 + ((x1 - x0) * i) / o.ribs!, w + 0.01, z0 + 0.05, 0.05, 0.02, z1 - z0 - 0.25, typeof t === 'number' ? t * 0.9 : t); for (const e of [1, -1]) for (let i = 0; i < (o.doors ?? 0); i++) this.box(x0 + ((x1 - x0) * (i + 0.5)) / o.doors!, e * (w + 0.008), z0 + 0.12, 0.75, 0.02, (z1 - z0) * 0.78, 0.92); this.box(x0 - 0.01, 0, z0 + 0.1, 0.02, w * 1.5, z1 - z0 - 0.3, typeof t === 'number' ? t * 0.94 : t); return this; }

  // ------------------------------------------------------------ missiles and radars
  /** A finned round along +x: tail at `x`, length, radius; fins as [station from the tail, span out from the body, root chord, sweep]. */
  round(x: number, y: number, z: number, l: number, r: number, fins: [number, number, number, number?][] = [], t: Tint = WHITE, o: { nose?: number; tip?: Tint; roll?: number } = {}) {
    const nz = o.nose ?? r * 5, a = x + l - nz, seg = 10; this.tube([x, y, z], [a, y, z], r, r, t, seg, false); this.tube([a, y, z], [a + nz * 0.55, y, z], r, r * 0.68, o.tip ?? t, seg, false); this.tube([a + nz * 0.55, y, z], [x + l, y, z], r * 0.68, 0.01, o.tip ?? t, seg, false); this.tube([x + 0.02, y, z], [x, y, z], r, r * 0.9, DARK, seg);
    for (const [f, sp, ch, sw = 0.4] of fins) for (let i = 0; i < 4; i++) { const q = i * 1.5708 + ((o.roll ?? 45) * Math.PI) / 180, c = Math.cos(q), d = Math.sin(q), P = (u: number, v: number): V3 => [x + f + u, y + c * v, z + d * v]; this.face([P(0, r * 0.9), P(ch, r * 0.9), P(ch * (1 - sw), r + sp), P(0, r + sp)], t); } return this;
  }
  /** Round canister along +x with end caps and bands. */
  can(x: number, y: number, z: number, l: number, r: number, t: Tint = 1, bands = 4, seg = 12) { this.tube([x, y, z], [x + l, y, z], r, r, t, seg); this.tube([x + l, y, z], [x, y, z], r, r, t, seg); for (let i = 0; i < bands; i++) { const q = x + (l * (i + 0.5)) / bands; this.tube([q - 0.04, y, z], [q + 0.04, y, z], r * 1.05, r * 1.05, typeof t === 'number' ? t * 0.85 : t, seg); } this.disc([x + l, y, z], [1, 0, 0], r * 0.88, 0.8, seg); return this; }
  /** Square canister along +x with ribs and end caps. */
  crate(x: number, y: number, z: number, l: number, w: number, h: number, t: Tint = 1, ribs = 5) { this.box(x + l / 2, y, z - h / 2, l, w, h, t); for (let i = 0; i < ribs; i++) this.box(x + (l * (i + 0.5)) / ribs, y, z - h / 2 - 0.02, 0.07, w + 0.04, h + 0.04, typeof t === 'number' ? t * 0.88 : t); this.box(x + l + 0.01, y, z - h * 0.43, 0.02, w * 0.86, h * 0.86, 0.75); return this; }
  /** Dish that looks along +x, hollow in front, with its feed. */
  dish(x: number, y: number, z: number, w: number, h: number, d = 0.25, t: Tint = 0.95) { const R = 3, S = 14, P = (i: number, j: number): V3 => { const k = i / R, a = (j / S) * 6.2832; return [x + d * k * k, y + (Math.cos(a) * w * k) / 2, z + (Math.sin(a) * h * k) / 2]; }, q = this.t(t); this.g.skin(Array.from({ length: R + 1 }, (_, i) => Array.from({ length: S }, (_, j) => P(i, j))), () => q.c, q.k); this.tube([x, y, z - h * 0.3], [x + Math.max(d, w * 0.32), y, z], 0.02, 0.02, 0.7, 5); this.box(x + Math.max(d, w * 0.32), y, z - 0.06, 0.1, 0.12, 0.12, 0.7); return this; }
  /** Flat aerial that looks along +x. */
  panel(x: number, y: number, z: number, w: number, h: number, t: Tint = 1, face: Tint = 0.85) { this.box(x - 0.08, y, z - h / 2, 0.16, w, h, t); this.box(x + 0.005, y, z - h * 0.45, 0.02, w * 0.92, h * 0.9, face); return this; }
  /** Outrigger with its foot on the ground, both sides. */
  jack(x: number, y: number, z: number) { if (BARE.on) return this; this.box2(x, y - 0.18, z - 0.08, 0.16, 0.5, 0.16, 0.7); for (const e of [1, -1]) { this.tube([x, e * y, z], [x, e * y, 0.06], 0.06, 0.05, 0.75, 7); this.cyl(x, e * y, 0, 0.07, 0.2, 0.6, 0.9, 8); } return this; }
}

/** One vehicle: its paint and how it is drawn. */
export interface Art {
  p: Paint; f: (k: Pen) => void; /** launcher raised or legs out, so that it stands higher than the height given for the road */ up?: boolean;
  /** board against the bow wave: hinge, the angle it is folded to, and its shape with the hinge at 0 */ vane?: { x: number; z: number; stow: number; f: (k: Pen) => void };
}
export function drawn(a: Art): { g: Geo; vane?: Geo } { const k = new Pen(); a.f(k); let v: Geo | undefined; if (a.vane) { const q = new Pen(); a.vane.f(q); v = painted(q.g, a.p); } return { g: painted(k.g, a.p), vane: v }; }

/** Paints by nation and time. Values are for the eye, a little lighter than the paint chip. */
export const PAINTS = {
  us42: { c: [0x5a5940] }, us50: { c: [0x515640] }, us65: { c: [0x545a42] }, merdc: { c: [0x4a5638], merdc: 0 }, merdcSand: { c: [0x4a5638], merdc: 2 }, natoUs: { c: [0x56603f, 0x6b5440, 0x2b2c2b], size: 1.5, part: 0.42 }, desert: { c: [0xbba884] },
  su35: { c: [0x5c6b3e] }, su41: { c: [0x56643c] }, su44: { c: [0x515d3a] }, su55: { c: [0x57613f] }, su80: { c: [0x55603f] }, ru90: { c: [0x566343, 0xa8966a, 0x2c2e2b], size: 1.6, part: 0.4 }, ruGreen: { c: [0x4f5a40] }, ruParade: { c: [0x5a6448] },
  de37: { c: [0x555a60] }, de41: { c: [0x50565c] }, deAfrica: { c: [0xb59c6a] }, de43: { c: [0xb7a472, 0x5e6a3e, 0x71483a], size: 1.1, part: 0.4 }, deYellow: { c: [0xb7a472] }, de55: { c: [0x50523e] }, de85: { c: [0x56603f, 0x6b5440, 0x2b2c2b], size: 1.5, part: 0.42 }, de18: { c: [0x6f7350, 0xa3803f, 0x6e4a34], size: 0.9, part: 0.42 },
  uk16: { c: [0x6b6247] }, uk40: { c: [0x4b5a3a, 0x33402e], pat: 'splinter', size: 2.4, part: 0.4 }, ukCaunter: { c: [0xc6b182, 0x93a294, 0x566668], pat: 'splinter', size: 2.6, part: 0.36 }, ukDesert: { c: [0xc3ab7c] }, uk44: { c: [0x53543a] }, uk55: { c: [0x46563c] }, uk72: { c: [0x52603c, 0x26292a], pat: 'band', size: 2.1, part: 0.42 }, uk03: { c: [0xb8a47c] },
  jp37: { c: [0x8c7f50, 0x5b6438, 0x6a4a34], size: 1, part: 0.42 }, jpNavy: { c: [0x5c6850] }, jp62: { c: [0x575b40] }, jp85: { c: [0x54603c, 0x6f5a42], size: 1.8, part: 0.5 },
  fr17: { c: [0x8a7a4e, 0x5a6640, 0x6a4a34], size: 0.8, part: 0.42 }, fr40: { c: [0x5a683f, 0x7e6242], pat: 'band', size: 1.5, part: 0.45 }, fr55: { c: [0x4c573f] }, fr85: { c: [0x56603f, 0x6b5440, 0x2b2c2b], size: 1.7, part: 0.42 }, it40: { c: [0xbaa06c] }, it40g: { c: [0xb7a068, 0x5c6a40], pat: 'spot', size: 1.4, part: 0.38 }, it60: { c: [0x50563f] }, it90: { c: [0x56603f, 0x6b5440, 0x2b2c2b], size: 1.6, part: 0.42 },
  cn60: { c: [0x53653f] }, cn90: { c: [0x586a44, 0xa7925f, 0x37402e], size: 1.4, part: 0.4 }, cnSea: { c: [0x7e97a4, 0xb4c2c8, 0x4b667a], size: 1.3, part: 0.42 }, cnDesert: { c: [0xb9a272, 0x8b7048, 0x5f6340], size: 1.4, part: 0.4 },
  il: { c: [0xa1967b] }, se60: { c: [0x4d5940] }, se85: { c: [0x5c6a42, 0x3a4636, 0x8c7c58, 0x2a2c2a], pat: 'splinter', size: 2.2, part: 0.34 }, nato: { c: [0x56603f, 0x6b5440, 0x2b2c2b], size: 1.6, part: 0.42 }, za: { c: [0x9c8a62] }, sand: { c: [0xbca678] }, in: { c: [0x5a6640, 0xb09c6c], pat: 'band', size: 2, part: 0.45 }, kr: { c: [0x55613f, 0x6e5642, 0x8f8560, 0x2b2c2b], size: 1.6, part: 0.36 }, olive: { c: [0x565c42] }, iran: { c: [0xbda67a, 0x6c7048], size: 1.6, part: 0.4 },
} satisfies Record<string, Paint>;
/** A cast turret: an egg-shaped plan scaled by height. `prof`: [share of the height, share of the plan]. */
export function cast(k: Pen, front: number, back: number, w: number, h: number, prof: P2[], e = 2.1, mid = 0, t: Tint = 1) { k.loft(prof.map(([f, q]): [number, number[]] => [h * f, egg(front * q, back * q, w * q, e, mid, 6)]), t, true); }
/** Small vehicle in side view that swims: the arches over its wheels are cut out of the lower edge. */
export function arches(xs: number[], x0: number, x1: number, low: number, r: number, cz: number, n = 6): number[] { const o: number[] = [x0, low], q = Math.asin(Math.max(-0.2, Math.min(0.95, (low - cz) / r))); for (const x of [...xs].sort((a, b) => a - b)) for (let i = 0; i <= n; i++) { const a = Math.PI - q - (i / n) * (Math.PI - 2 * q), px = x + Math.cos(a) * r; if (px > x0 + 0.01 && px < x1 - 0.01) o.push(px, cz + Math.sin(a) * r); } o.push(x1, low); return o; }
