import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { Paint } from './mounts.ts';

/** Shared parts for radars, directors and electronics: dishes, frames, horns, domes, pedestals. All face +x. */
export interface GearModel { base: Geo; top: Geo | null; tz: number }
export type GearMaker = (p: Paint) => GearModel;
export interface DishOpt { /** width and height, m */ w: number; h: number; /** middle of the reflector */ x?: number; y?: number; z: number; /** how far the side edges curl forward, m */ d?: number; /** same for top and bottom; follows from d if left out */ dv?: number; /** outline: 2 oval, 4 rounded, 0 square */ n?: number; /** lean back, rad */ t?: number; N?: number; M?: number; kind?: number; col?: V3; /** upright and level stiffeners behind */ ribs?: number; bars?: number; rim?: number; rib?: number; /** which way it looks, rad */ a?: number; /** how much of the lower corners is cut away, 0 to 1 */ cut?: number }
export type At = (u: number, v: number, off?: number) => V3;
export const WHITE = hex(0xb9bdbb), BLACK = hex(0x1b1d1f), GREY = hex(0x5c6266), TAN = hex(0x9a917c), RUST = hex(0x6d3a30), GLASS = hex(0x2b3a44), RED = hex(0x8a2c26), GREEN = hex(0x2f7048), AMBER = hex(0xb07a2a);

export class Kit {
  g = new Geo(); p: Paint; s: V3; l: V3; m: V3; d: V3; r: V3;
  constructor(p: Paint) { this.p = p; this.s = p.steel; this.l = shade(p.steel, 1.18); this.m = shade(p.steel, 0.72); this.d = p.dark; this.r = p.roof; }
  cyl(z0: number, z1: number, r: number, o: { x?: number; y?: number; k?: number; ry?: number; col?: V3; seg?: number } = {}) { this.g.cyl(o.x ?? 0, o.y ?? 0, z0, z1, r, o.ry ?? r, o.col ?? this.s, shade(o.col ?? this.r, 1.05), K.STEEL, o.k ?? 1, o.seg ?? (r > 0.9 ? 24 : r > 0.4 ? 16 : 10)); }
  box(x: number, y: number, z0: number, l: number, w: number, h: number, col = this.s, a = 0, kind: number = K.STEEL) { this.g.box(x, y, z0, l, w, h, col, shade(col, 1.12), kind, a); }
  /** Box given by its middle, leaned back by `t` and turned by `a`. */
  slab(x: number, y: number, z: number, l: number, w: number, h: number, t = 0, col: V3 = this.s, kind: number = K.STEEL, a = 0, face = col) {
    const ct = Math.cos(t), st = Math.sin(t), ca = Math.cos(a), sa = Math.sin(a), q = (i: number, j: number, k: number): V3 => { const X = (i * l) / 2, Y = (j * w) / 2, Z = (k * h) / 2, x1 = X * ct - Z * st, z1 = X * st + Z * ct; return [x + x1 * ca - Y * sa, y + x1 * sa + Y * ca, z + z1]; }, g = this.g;
    g.quad(q(1, -1, -1), q(1, 1, -1), q(1, 1, 1), q(1, -1, 1), face, kind); g.quad(q(-1, 1, -1), q(-1, -1, -1), q(-1, -1, 1), q(-1, 1, 1), shade(col, 0.9), kind === K.GRATE ? K.STEEL : kind); if (kind > 10 && l < 0.1) return;
    const e = kind > 10 ? kind : K.STEEL; g.quad(q(-1, 1, -1), q(-1, 1, 1), q(1, 1, 1), q(1, 1, -1), col, e); g.quad(q(-1, -1, -1), q(1, -1, -1), q(1, -1, 1), q(-1, -1, 1), col, e); g.quad(q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1), shade(col, 1.1), e); g.quad(q(-1, -1, -1), q(-1, 1, -1), q(1, 1, -1), q(1, -1, -1), shade(col, 0.8), e);
  }
  rod(a: V3, b: V3, r = 0.05, r2 = r, seg = r > 0.14 ? 8 : r > 0.06 ? 4 : 3, col = this.s, cap = r > 0.08) { this.g.tube(a, b, r, r2, col, seg, K.STEEL, cap); }
  path(q: V3[], r = 0.05, col = this.s, shut = false, seg = r > 0.06 ? 4 : 3) { for (let i = 0; i < q.length - (shut ? 0 : 1); i++) this.g.tube(q[i], q[(i + 1) % q.length], r, r, col, seg, K.STEEL, false); }
  /** Round body lying between two points, closed at both ends; `nose` domes the far end. */
  drum(a: V3, b: V3, r: number, o: { r2?: number; seg?: number; nose?: number; col?: V3; face?: V3; kind?: number } = {}) {
    const seg = o.seg ?? 18, r2 = o.r2 ?? r, col = o.col ?? this.s, face = o.face ?? this.l, dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz), n: V3 = [dx / L, dy / L, dz / L], up: V3 = Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
    let s: V3 = [n[1] * up[2] - n[2] * up[1], n[2] * up[0] - n[0] * up[2], n[0] * up[1] - n[1] * up[0]]; const sl = Math.hypot(...s); s = [s[0] / sl, s[1] / sl, s[2] / sl]; const t: V3 = [s[1] * n[2] - s[2] * n[1], s[2] * n[0] - s[0] * n[2], s[0] * n[1] - s[1] * n[0]];
    const ring = (c: V3, q: number, f: number): V3[] => Array.from({ length: seg }, (_, i) => { const w = (i / seg) * 6.28319, u = Math.cos(w) * q, v = Math.sin(w) * q; return [c[0] + n[0] * f + s[0] * u + t[0] * v, c[1] + n[1] * f + s[1] * u + t[1] * v, c[2] + n[2] * f + s[2] * u + t[2] * v]; });
    this.g.skin([ring(a, r, 0), ring(b, r2, 0)], () => col, o.kind ?? K.STEEL); this.g.skin([ring(a, r, 0), ring(a, 0.001, 0)], () => shade(col, 0.85), K.STEEL); const e = o.nose ?? 0;
    this.g.skin(e ? [0, 0.35, 0.65, 0.88, 1].map((k) => ring(b, Math.max(0.001, r2 * Math.cos(k * 1.5708)), e * Math.sin(k * 1.5708))) : [ring(b, r2, 0), ring(b, 0.001, 0)], () => face, K.STEEL);
  }
  /** Dome or ball. `cut` 0 is a full ball, 1 a half; `h` stretches it upwards. */
  ball(z: number, r: number, o: { x?: number; y?: number; h?: number; cut?: number; col?: V3; ry?: number; seg?: number; n?: number } = {}) {
    const seg = o.seg ?? 20, M = o.n ?? 9, a0 = -1.5708 * (1 - (o.cut ?? 0)) + 0.02, h = o.h ?? r, ry = o.ry ?? r, x = o.x ?? 0, y = o.y ?? 0, col = o.col ?? this.l;
    this.g.skin(Array.from({ length: M + 1 }, (_, i) => { const a = a0 + ((1.57 - a0) * i) / M, c = Math.max(0.0005, Math.cos(a)); return Array.from({ length: seg }, (_, k): V3 => { const w = (k / seg) * 6.28319; return [x + Math.cos(w) * r * c, y + Math.sin(w) * ry * c, z + Math.sin(a) * h]; }); }), () => col, K.STEEL);
  }
  /** Curved reflector. Gives back a function from (u, v) in -1..1 to the point on it. */
  dish(o: DishOpt): At {
    const { w, h, z } = o, X = o.x ?? 0, Y = o.y ?? 0, n = o.n ?? 2, N = o.N ?? 12, M = o.M ?? 6, d = o.d ?? w * 0.14, dv = o.dv ?? d * (h / w) ** 2, t = o.t ?? 0, ct = Math.cos(t), st = Math.sin(t), ca = Math.cos(o.a ?? 0), sa = Math.sin(o.a ?? 0), col = o.col ?? this.m, rm = o.rim ?? 0.05;
    const k = (v: number) => (n ? Math.pow(Math.max(0, 1 - Math.pow(Math.abs(v), n)), 1 / n) : 1) * (o.cut && v < 0 ? 1 - o.cut * v * v : 1);
    const at: At = (u, v, off = 0) => { const kv = k(v), dx = d * (u * kv) ** 2 + dv * v * v + off, dz = (v * h) / 2, y1 = (u * kv * w) / 2, x1 = dx * ct - dz * st, z1 = dx * st + dz * ct; return [X + x1 * ca - y1 * sa, Y + x1 * sa + y1 * ca, z + z1]; };
    const V = (j: number) => { const q = (j / M) * 2 - 1; return n ? Math.sin(q * 1.5708) * (n > 2 ? 0.985 : 1) : q; }, U = (i: number) => (i / N) * 2 - 1;
    this.g.skin(Array.from({ length: M + 1 }, (_, j) => Array.from({ length: N + 1 }, (_, i) => at(U(i), V(j)))), () => col, o.kind ?? K.STEEL, false);
    const lite = shade(this.s, 1.05); if (rm) for (const s of [1, -1]) { if (n !== 2) for (let i = 0; i < N; i++) this.rod(at(U(i), V(s > 0 ? M : 0)), at(U(i + 1), V(s > 0 ? M : 0)), rm, rm, 3, lite, false); for (let j = 0; j < M; j++) this.rod(at(s, V(j)), at(s, V(j + 1)), rm, rm, 3, lite, false); }
    const r = o.rib ?? 0.035; for (let i = 0; i < (o.ribs ?? 0); i++) { const u = ((i + 0.5) / o.ribs!) * 2 - 1; for (let j = 0, e = M > 5 ? 2 : 1; j < M; j += e) this.rod(at(u, V(j), -r), at(u, V(Math.min(M, j + e)), -r), r, r, 3, lite, false); } for (let j = 0; j < (o.bars ?? 0); j++) { const v = ((j + 0.5) / o.bars!) * 2 - 1; for (let i = 0; i < N; i += 2) this.rod(at(U(i), v, -r), at(U(Math.min(N, i + 2)), v, -r), r, r, 3, lite, false); } return at;
  }
  /** Round solid dish with a deep rim, back shell and a feed on struts. */
  bowl(x: number, y: number, z: number, r: number, o: { d?: number; feed?: number; col?: V3; t?: number; legs?: number; horn?: number; back?: number; kind?: number; a?: number } = {}) {
    const d = o.d ?? r * 0.3, at = this.dish({ x, y, z, w: r * 2, h: r * 2, d, t: o.t, n: 2, N: r > 0.8 ? 12 : 8, M: r > 0.8 ? 8 : 6, col: o.col ?? shade(this.l, 1.05), rim: r * 0.045, kind: o.kind, a: o.a }), f = o.feed ?? r * 0.85, F = at(0, 0, f), c = Math.cos(o.a ?? 0), s = Math.sin(o.a ?? 0), hr = o.horn ?? r * 0.1;
    if (o.back !== 0) this.drum(at(0, 0, -(o.back ?? r * 0.35)), at(0, 0, -0.01), r * 0.3, { r2: r * 0.52, seg: 14 }); const L = o.legs ?? 3; for (let i = 0; i < L; i++) { const w = (i / L) * 6.2832 + 1.5708, u = Math.cos(w) * 0.8, v = Math.sin(w) * 0.8; this.rod(at(u / Math.sqrt(1 - v * v), v), F, r * 0.02 + 0.01, r * 0.02 + 0.01, 3, this.s, false); } if (!L) this.rod(at(0, 0), F, r * 0.05); this.drum(F, [F[0] - Math.cos(o.t ?? 0) * r * 0.16 * c, F[1] - r * 0.16 * s, F[2] - Math.sin(o.t ?? 0) * r * 0.16], hr, { r2: hr * 1.2, seg: 8 }); return at;
  }
  /** Cheese aerial: a curved back wall between two level plates, open in front. */
  cheese(w: number, h: number, z: number, d: number, o: { x?: number; t?: number; feed?: boolean; a?: number } = {}) {
    const N = 14, x0 = o.x ?? 0, ct = Math.cos(o.t ?? 0), st = Math.sin(o.t ?? 0), ca = Math.cos(o.a ?? 0), sa = Math.sin(o.a ?? 0), q = (i: number, s: number): V3 => { const u = (i / N) * 2 - 1, X = d * u * u, Z = (s * h) / 2, x = X * ct - Z * st, y = (u * w) / 2; return [x0 + x * ca - y * sa, x * sa + y * ca, z + X * st + Z * ct]; }, m = (s: number): V3 => { const X = d, Z = (s * h) / 2; return [x0 + (X * ct - Z * st) * ca, (X * ct - Z * st) * sa, z + X * st + Z * ct]; };
    this.g.skin([-1, 1].map((s) => Array.from({ length: N + 1 }, (_, i) => q(i, s))), () => this.s, K.STEEL, false); for (const s of [1, -1]) { for (let i = 0; i < N; i++) this.g.tri(m(s), q(i, s), q(i + 1, s), shade(this.s, s > 0 ? 1.12 : 0.8), K.STEEL); this.rod(q(0, s), q(N, s), 0.03); } for (const i of [0, N]) this.rod(q(i, -1), q(i, 1), 0.03);
    if (o.feed !== false) { const a = m(-1), b = m(1); this.rod([a[0], a[1], a[2] - 0.1], [b[0], b[1], b[2] + 0.1], Math.max(0.05, w * 0.025), undefined, 6); }
  }
  /** Boom from under the dish out to a horn that looks back at it. */
  horn(z0: number, f: V3, w: number, h: number, x0 = 0, l = 0.45, t = 0) { this.path([[x0, 0, z0], [f[0] * 0.72 + x0 * 0.28, 0, z0 + (f[2] - z0) * 0.12], f], Math.max(0.04, w * 0.07)); this.slab(f[0], f[1], f[2], l, w, h, t, this.s); }
  /** Pedestal with a motor housing on it; ends at z1. */
  ped(z1: number, r: number, z0 = 0) { this.cyl(z0, z0 + (z1 - z0) * 0.25, r * 1.25); this.cyl(z0 + (z1 - z0) * 0.25, z1, r, { k: 0.85 }); if (r > 0.25) this.box(-r * 0.95, 0, z0 + (z1 - z0) * 0.3, r * 0.6, r * 0.9, (z1 - z0) * 0.4, this.m); }
  /** Turntable with two arms holding a level axle at height z. */
  yoke(w: number, z: number, l = 0.5, th = 0.16) { this.cyl(0, 0.18, Math.max(l * 0.6, w * 0.42)); for (const s of [1, -1]) { const y = (s * w) / 2; this.g.prism([[-l / 2, y - th / 2], [l / 2, y - th / 2], [l / 2, y + th / 2], [-l / 2, y + th / 2]], 0.1, z + l * 0.35, this.s, this.l, K.STEEL, [[-l * 0.32, y - th / 2], [l * 0.32, y - th / 2], [l * 0.32, y + th / 2], [-l * 0.32, y + th / 2]]); this.drum([0, y - s * th, z], [0, y + s * th * 0.9, z], l * 0.3, { seg: 10 }); } this.box(0, 0, 0.1, l, w, 0.2); }
  /** Little rods standing on a surface, for dipole arrays. */
  dipoles(at: (u: number, v: number) => V3, nu: number, nv: number, len: number, up = false, r = 0.025, stem = 0.12) { for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = at(((i + 0.5) / nu) * 2 - 1, ((j + 0.5) / nv) * 2 - 1), a: V3 = [q[0] + stem, q[1], q[2]]; this.rod(q, a, r, r, 3, this.l, false); this.rod(up ? [a[0], a[1], a[2] - len / 2] : [a[0], a[1] - len / 2, a[2]], up ? [a[0], a[1], a[2] + len / 2] : [a[0], a[1] + len / 2, a[2]], r, r, 3, this.l, false); } }
  /** Yagi: boom along +x with cross rods. */
  yagi(x: number, y: number, z: number, l: number, n: number, e: number, up = false, r = 0.03) { this.rod([x, y, z], [x + l, y, z], r * 1.4); for (let i = 0; i < n; i++) { const X = x + (l * i) / (n - 1), q = (e / 2) * (1 - (0.25 * i) / n); this.rod(up ? [X, y, z - q] : [X, y - q, z], up ? [X, y, z + q] : [X, y + q, z], r, r, 3, this.l, false); } }
  /** Square lattice girder. */
  truss(a: V3, b: V3, w: number, n: number, r = 0.035, col = this.s, flat = false) {
    const hz = Math.abs(b[2] - a[2]) < Math.hypot(b[0] - a[0], b[1] - a[1]), k = w / 2, c: V3[] = hz ? (Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? [[0, k, k], [0, -k, k], [0, -k, -k], [0, k, -k]] : [[k, 0, k], [-k, 0, k], [-k, 0, -k], [k, 0, -k]]) : [[k, k, 0], [-k, k, 0], [-k, -k, 0], [k, -k, 0]];
    const q = (i: number, t: number): V3 => { const e = c[i % 4]; return [a[0] + (b[0] - a[0]) * t + e[0], a[1] + (b[1] - a[1]) * t + e[1], a[2] + (b[2] - a[2]) * t + e[2]]; }; for (let i = 0; i < 4; i++) { this.rod(q(i, 0), q(i, 1), r, r, 4, col, false); if (flat && i % 2) continue; for (let j = 0; j < n; j++) this.rod(q(i + (j % 2), j / n), q(i + 1 - (j % 2), (j + 1) / n), r * 0.7, r * 0.7, 3, col, false); }
  }
  /** Rangefinder tube across the ship with hooded end boxes. */
  arms(z: number, w: number, r: number, x = 0, hood = r * 2.6) { this.rod([x, -w / 2 + hood * 0.3, z], [x, w / 2 - hood * 0.3, z], r, r, 12); for (const s of [1, -1]) { const y = s * (w / 2 - hood * 0.35); this.box(x, y, z - hood / 2, hood * 1.1, hood * 0.7, hood, this.s); this.box(x + hood * 0.56, y, z - hood * 0.25, 0.06, hood * 0.42, hood * 0.5, this.d, 0, K.GLASS); } }
  /** Closed house with sloped front: half outline listed front to back, roof drawn in by `lean`. */
  house(half: P2[], z0: number, z1: number, lean = 0.12, col = this.s, front = lean) { const o = half.concat([...half].reverse().map(([a, b]): P2 => [a, -b])); this.g.prism(o, z0, z1, col, shade(this.r, 1.08), K.STEEL, o.map(([a, b]): P2 => [a - (a > 0 ? front : -lean), b - Math.sign(b) * Math.min(lean, Math.abs(b))])); }
  /** Side outline [x, z] carried across from y0 to y1, both ends closed. */
  wall(q: P2[], y0: number, y1: number, col = this.s, side = col) {
    const n = q.length, cx = q.reduce((a, e) => a + e[0], 0) / n, cz = q.reduce((a, e) => a + e[1], 0) / n; for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; this.g.quad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], col, K.STEEL); for (const y of [y0, y1]) this.g.tri([cx, y, cz], [a[0], y, a[1]], [b[0], y, b[1]], side, K.STEEL); }
  }
  /** Front outline [y, z] carried from x0 forward to x1; `k` draws the front face in, `back` the after one. */
  plate(q: P2[], x0: number, x1: number, col = this.s, face = col, k = 1, back = 1) {
    const n = q.length, cy = q.reduce((a, e) => a + e[0], 0) / n, cz = q.reduce((a, e) => a + e[1], 0) / n, R = (x: number, f: number): V3[] => q.map(([y, z]) => [x, cy + (y - cy) * f, cz + (z - cz) * f]), xm = (x0 + x1) / 2, rows = k < 1 || back < 1 ? [R(x0, back), R(xm, 1), R(x1, k)] : [R(x0, 1), R(x1, 1)];
    this.g.skin(rows, () => col, K.STEEL); for (const [r, x, c] of [[rows[0], x0, shade(col, 0.85)], [rows[rows.length - 1], x1, face]] as [V3[], number, V3][]) for (let i = 0; i < n; i++) this.g.tri([x, cy, cz], r[i], r[(i + 1) % n], c, K.STEEL);
  }
  /** Round body of changing width: [radius, height] pairs from the bottom up. */
  turn(q: P2[], col = this.s, o: { x?: number; y?: number; ry?: number; seg?: number; kind?: number } = {}) { const n = o.seg ?? 20, x = o.x ?? 0, y = o.y ?? 0, e = o.ry ?? 1; this.g.skin([[0.001, q[0][1]] as P2, ...q, [0.001, q[q.length - 1][1]] as P2].map(([r, z]) => Array.from({ length: n }, (_, k): V3 => { const w = (k / n) * 6.28319; return [x + Math.cos(w) * r, y + Math.sin(w) * r * e, z]; })), () => col, o.kind ?? K.STEEL); }
  /** Rail round a platform: posts and two wires along the given corners. */
  rail(q: P2[], z: number, h = 0.9, shut = true) { for (const [x, y] of q) this.rod([x, y, z], [x, y, z + h], 0.025, 0.025, 3, this.l, false); for (const f of [0.5, 1]) this.path(q.map(([x, y]): V3 => [x, y, z + h * f]), 0.02, this.l, shut, 3); }
  /** Points joined to a hub. */
  spokes(q: V3[], hub: V3, r = 0.03, col = this.s) { for (const e of q) this.rod(e, hub, r, r, 3, col, false); }
  /** Streamlined underwater dome hanging below z = 0. */
  pod(l: number, w: number, h: number, o: { x?: number; neck?: number; col?: V3; blunt?: number } = {}) {
    const x0 = o.x ?? 0, col = o.col ?? RUST, N = 16, S = 18, b = o.blunt ?? 0.32, rows: V3[][] = []; for (let i = 0; i <= N; i++) { const t = 0.5 - 0.5 * Math.cos((i / N) * Math.PI), k = Math.max(0.001, t < b ? Math.sqrt(Math.max(0, 1 - ((b - t) / b) ** 2)) : Math.pow(Math.max(0, 1 - ((t - b) / (1 - b)) ** 2), 0.8)); rows.push(Array.from({ length: S }, (_, j): V3 => { const a = (j / S) * 6.28319; return [x0 + l * (0.5 - t), Math.cos(a) * (w / 2) * k, -h / 2 + Math.sin(a) * (h / 2) * Math.pow(k, 0.7)]; })); }
    this.g.skin(rows, () => col, K.STEEL); const n = o.neck ?? 0.35; if (n) { const q: P2[] = []; for (let i = 0; i <= 8; i++) { const t = i / 8; q.push([x0 + l * (0.36 - t * 0.72), w * n * 0.5 * Math.sqrt(Math.max(0.01, Math.sin(Math.PI * (0.08 + t * 0.88))))]); } const e = q.concat([...q].reverse().map(([a, y]): P2 => [a, -y])); this.g.prism(e, -h * 0.45, 0.05, col, col); }
  }
}
/** Make a model from a builder that fills the fixed part and the turning part and gives back the pivot height. */
export const M = (f: (b: Kit, t: Kit) => number | void): GearMaker => (p) => { const b = new Kit(p), t = new Kit(p), tz = f(b, t) ?? 0; return { base: b.g, top: t.g.p.length ? t.g : null, tz }; };
/** Satellite aerial or radar hidden in a dome on a collar. */
/** The same model drawn larger or smaller as a whole. */
export const sized = (k: number, f: GearMaker): GearMaker => (p) => { const m = f(p); for (const g of [m.base, m.top]) if (g) for (let i = 0; i < g.p.length; i++) g.p[i] *= k; return { ...m, tz: m.tz * k }; };
export const dome = (r: number, z: number, col?: V3, base = 0.8, h = r) => M((b) => { b.cyl(0, z - r * 0.45, r * base * 0.8); b.cyl(z - r * 0.45, z - r * 0.25, r * base * 1.02); b.ball(z, r, { col: col ?? shade(WHITE, 1.05), cut: 0.25, h }); });
