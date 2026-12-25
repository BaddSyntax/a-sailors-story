import * as THREE from 'three';

export type P2 = [number, number];
export type V3 = [number, number, number];
/** Surface kinds understood by the ship shader. */
export const K = { STEEL: 0, TEAK: 1, DARK: 2, CANVAS: 3, GRATE: 4, DECK: 5, HULL: 6, SLAT: 7, BRASS: 8, FLIGHT: 9, GLASS: 10, /** see-through: open grid, level slats, fine wire */ MESH: 11, BARS: 12, WIRE: 13, /** polished paint, without rust or streaks */ GLOSS: 14 };

export const hex = (h: number): V3 => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const shade = (c: V3, k: number): V3 => [c[0] * k, c[1] * k, c[2] * k];

/** Collects flat-shaded triangles with a color and a surface kind. x bow, y port, z up. */
/** A part that turns, built round its own axis and placed on the aircraft. `rate` in rad/s; blades 0 for a radar dish. */
export interface Mover { g: Geo; x: number; y: number; z: number; axis: 'x' | 'y' | 'z'; rate: number; blades: number; r: number; /** the axis leans this far (radians) round the fore-and-aft line, as on a canted tail rotor */ tilt?: number; /** nose-up lean of the axis (radians), for an aircraft sitting on its tail wheel */ pitch?: number; /** a wing that swings back: its pivot, and the angle (radians) when it is all the way back. `ride` is the place of a store that goes with the wing but keeps pointing ahead. Drawn in the axes of the aircraft. */ wing?: { x: number; y: number; a: number; ride?: [number, number] }; /** an engine that tips over: its hinge, and the angle (radians) when it points ahead */ tip?: { x: number; z: number; a: number } }
export class Geo {
  movers: Mover[] = []; /** where in `p` pieces of deck paint begin, see deckpaint.ts */ paint: number[] = [];
  p: number[] = []; n: number[] = []; c: number[] = []; k: number[] = [];
  /** A copy, turned and moved by a matrix. */
  moved(m: { elements: ArrayLike<number> }): Geo { const o = new Geo(), e = m.elements; o.c = [...this.c]; o.k = [...this.k]; for (let i = 0; i < this.p.length; i += 3) { const a = this.p[i], b = this.p[i + 1], c = this.p[i + 2], u = this.n[i], v = this.n[i + 1], w = this.n[i + 2]; o.p.push(e[0] * a + e[4] * b + e[8] * c + e[12], e[1] * a + e[5] * b + e[9] * c + e[13], e[2] * a + e[6] * b + e[10] * c + e[14]); o.n.push(e[0] * u + e[4] * v + e[8] * w, e[1] * u + e[5] * v + e[9] * w, e[2] * u + e[6] * v + e[10] * w); } return o; }
  /** Takes out what was drawn since point `i` (an earlier `p.length`), as a model of its own. */
  since(i: number): Geo { const g = new Geo(); g.p = this.p.splice(i); g.n = this.n.splice(i); g.c = this.c.splice(i); g.k = this.k.splice(i / 3); return g; }

  tri(a: V3, b: V3, d: V3, col: V3, kind: number, na?: V3, nb?: V3, nd?: V3) {
    if (!na) {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z);
      if (l < 1e-9) return;
      na = nb = nd = [x / l, y / l, z / l];
    }
    this.p.push(...a, ...b, ...d); this.n.push(...na, ...nb!, ...nd!); for (let i = 0; i < 3; i++) { this.c.push(...col); this.k.push(kind); }
  }
  quad(a: V3, b: V3, c: V3, d: V3, col: V3, kind: number) { this.tri(a, b, c, col, kind); this.tri(a, c, d, col, kind); }

  /** Smooth surface through a grid of points; rows run along the body, each row goes round it. */
  skin(rows: V3[][], col: (i: number, k: number) => V3, kind: number | ((i: number, k: number) => number) = K.STEEL, closed = true) {
    const R = rows.length, M = rows[0].length, nr: V3[][] = rows.map((r) => r.map((): V3 => [0, 0, 0])), last = closed ? M : M - 1; let out = 0;
    const mid = rows.map((r) => r.reduce((a, q): V3 => [a[0] + q[0] / M, a[1] + q[1] / M, a[2] + q[2] / M], [0, 0, 0] as V3));
    for (let i = 0; i < R - 1; i++) for (let k = 0; k < last; k++) {
      const j = (k + 1) % M, a = rows[i][k], b = rows[i + 1][k], c = rows[i + 1][j], d = rows[i][j], ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
      const n: V3 = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; out += n[0] * (a[0] - mid[i][0]) + n[1] * (a[1] - mid[i][1]) + n[2] * (a[2] - mid[i][2]);
      for (const q of [nr[i][k], nr[i + 1][k], nr[i + 1][j], nr[i][j]]) { q[0] += n[0]; q[1] += n[1]; q[2] += n[2]; }
    }
    const f = out < 0 ? -1 : 1; for (const r of nr) for (const q of r) { const l = Math.hypot(q[0], q[1], q[2]) || 1; q[0] *= f / l; q[1] *= f / l; q[2] *= f / l; }
    const flat = (a: V3, b: V3, c: V3) => { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; return Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) < 1e-7; };
    const put = (a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3, cl: V3, kd: number) => { if (flat(a, b, c)) return; if (f > 0) this.tri(a, b, c, cl, kd, na, nb, nc); else this.tri(a, c, b, cl, kd, na, nc, nb); };
    for (let i = 0; i < R - 1; i++) for (let k = 0; k < last; k++) { const j = (k + 1) % M, cl = col(i, k), kd = typeof kind === 'number' ? kind : kind(i, k); put(rows[i][k], rows[i + 1][k], rows[i + 1][j], nr[i][k], nr[i + 1][k], nr[i + 1][j], cl, kd); put(rows[i][k], rows[i + 1][j], rows[i][j], nr[i][k], nr[i + 1][j], nr[i][j], cl, kd); }
  }
  /** Extrude a counter-clockwise outline. `top` optionally gives a different outline for the roof. */
  prism(pts: P2[], z0: number, z1: number, side: V3, roof: V3, kRoof = K.STEEL, top?: P2[], kSide = K.STEEL, slopeX = 0) {
    let area = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
    if (area < 0) { pts = [...pts].reverse(); if (top) top = [...top].reverse(); }
    const t = top ?? pts, n = pts.length, tz = (q: P2) => z1 + slopeX * q[0];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      this.quad([pts[i][0], pts[i][1], z0], [pts[j][0], pts[j][1], z0], [t[j][0], t[j][1], tz(t[j])], [t[i][0], t[i][1], tz(t[i])], side, kSide);
    }
    const v = t.map((q) => new THREE.Vector2(q[0], q[1]));
    for (const f of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [a, b, c] = f.map((i) => t[i]), cr = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      const q = (u: P2): V3 => [u[0], u[1], tz(u)];
      if (cr > 0) this.tri(q(a), q(b), q(c), roof, kRoof); else this.tri(q(a), q(c), q(b), roof, kRoof);
    }
  }
  box(x: number, y: number, z0: number, l: number, w: number, h: number, col: V3, roof = col, kind = K.STEEL, rot = 0) {
    const c = Math.cos(rot), s = Math.sin(rot), q = (a: number, b: number): P2 => [x + a * c - b * s, y + a * s + b * c];
    this.prism([q(-l / 2, -w / 2), q(l / 2, -w / 2), q(l / 2, w / 2), q(-l / 2, w / 2)], z0, z0 + h, col, roof, kind, undefined, kind === K.GLASS || kind === K.DARK ? kind : K.STEEL);
  }
  /** Elliptical cylinder or cone with smooth sides. */
  cyl(x: number, y: number, z0: number, z1: number, rx: number, ry: number, col: V3, roof: V3 | null = col, kind = K.STEEL, topScale = 1, seg = 20, shift = 0) {
    const at = (i: number, k: number): P2 => { const a = (i / seg) * Math.PI * 2; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; };
    for (let i = 0; i < seg; i++) {
      const a = at(i, 1), b = at(i + 1, 1), c = at(i + 1, topScale), d = at(i, topScale), a0 = ((i) / seg) * 6.28319, a1 = ((i + 1) / seg) * 6.28319, nz = (1 - topScale) * rx / Math.max(0.01, z1 - z0);
      const nm = (t: number): V3 => { const X = Math.cos(t), Y = Math.sin(t), l = Math.hypot(1, nz); return [X / l, Y / l, nz / l]; };
      this.tri([a[0], a[1], z0], [b[0], b[1], z0], [c[0] + shift, c[1], z1], col, K.STEEL, nm(a0), nm(a1), nm(a1));
      this.tri([a[0], a[1], z0], [c[0] + shift, c[1], z1], [d[0] + shift, d[1], z1], col, K.STEEL, nm(a0), nm(a1), nm(a0));
      if (roof) this.tri([x + shift, y, z1], [d[0] + shift, d[1], z1], [c[0] + shift, c[1], z1], roof, kind);
    }
  }
  /** Open-topped tub: a thin raised ring. */
  ring(x: number, y: number, z0: number, z1: number, r: number, t: number, col: V3, seg = 20, a0 = 0, a1 = Math.PI * 2) {
    for (let i = 0; i < seg; i++) {
      const u = a0 + ((a1 - a0) * i) / seg, v = a0 + ((a1 - a0) * (i + 1)) / seg, q = (a: number, k: number, z: number): V3 => [x + Math.cos(a) * k, y + Math.sin(a) * k, z];
      this.quad(q(u, r, z0), q(v, r, z0), q(v, r, z1), q(u, r, z1), col, K.STEEL);
      this.quad(q(v, r - t, z0), q(u, r - t, z0), q(u, r - t, z1), q(v, r - t, z1), shade(col, 0.8), K.STEEL);
      this.quad(q(u, r - t, z1), q(u, r, z1), q(v, r, z1), q(v, r - t, z1), shade(col, 1.15), K.STEEL);
    }
  }
  /** Tapered tube between two points. */
  tube(a: V3, b: V3, r0: number, r1: number, col: V3, seg = 6, kind = K.STEEL, cap = true) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new THREE.Vector3(0, 0, 1);
    if (Math.abs(d.z) > 0.95) u.set(1, 0, 0);
    const s = new THREE.Vector3().crossVectors(d, u).normalize(), t = new THREE.Vector3().crossVectors(s, d);
    const nm = (i: number): V3 => { const k = (i / seg) * Math.PI * 2, c = Math.cos(k), q = Math.sin(k); return [s.x * c + t.x * q, s.y * c + t.y * q, s.z * c + t.z * q]; };
    const at = (o: V3, n: V3, r: number): V3 => [o[0] + n[0] * r, o[1] + n[1] * r, o[2] + n[2] * r];
    for (let i = 0; i < seg; i++) {
      const n0 = nm(i), n1 = nm(i + 1), A = at(a, n0, r0), B = at(a, n1, r0), C = at(b, n1, r1), D = at(b, n0, r1);
      this.tri(A, C, B, col, kind, n0, n1, n1); this.tri(A, D, C, col, kind, n0, n0, n1);
      if (cap) this.tri(b, C, D, K.DARK === kind ? col : shade(col, 0.5), kind);
    }
  }
  add(o: Geo, x = 0, y = 0, z = 0, rot = 0, sc = 1) {
    const c = Math.cos(rot), s = Math.sin(rot);
    for (let i = 0; i < o.p.length; i += 3) {
      this.p.push(x + (o.p[i] * c - o.p[i + 1] * s) * sc, y + (o.p[i] * s + o.p[i + 1] * c) * sc, z + o.p[i + 2] * sc);
      this.n.push(o.n[i] * c - o.n[i + 1] * s, o.n[i] * s + o.n[i + 1] * c, o.n[i + 2]);
    }
    for (const v of o.c) this.c.push(v); for (const v of o.k) this.k.push(v);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('kind', new THREE.Float32BufferAttribute(this.k, 1));
    return g;
  }
}
