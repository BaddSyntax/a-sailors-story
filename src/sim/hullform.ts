import { deckZ, linesOf, stationsAt, stepsOf } from './shipplan.ts';
import type { Plan } from './shipplan.ts';

/* The body of a planned ship: how far out her skin lies at every point below the deck. Length, beam,
   draught, profile and deck line come from the plan. What books do not give is how full she is under
   water, so that is worked out: one figure, from very fine (-1) to very full (1), settles the bilge,
   the V of the end sections and the ends of the waterline together, and is chosen so that the drawn
   body floats at the tonnage in the book. */

export type P3 = [number, number, number];
export interface Station { t: number; x: number; /** half beam at the deck and at the waterline, height of the deck */ d: number; w: number; z: number; /** beside a step in the deck: height of the lower side */ low?: number }
/** Shares of a full rectangle that a section fills: amidships, at the bow and at the stern, for the finest and the fullest hull of the kind. */
const FILL: Record<string, [number, number, number, number, number, number]> = {
  bb: [0.86, 0.99, 0.4, 0.9, 0.48, 0.94], pre: [0.8, 0.985, 0.42, 0.86, 0.45, 0.88], cr: [0.78, 0.985, 0.4, 0.92, 0.46, 0.96],
  dd: [0.72, 0.985, 0.4, 0.92, 0.5, 0.96], mod: [0.7, 0.97, 0.4, 0.84, 0.5, 0.92], tub: [0.8, 0.99, 0.45, 0.92, 0.5, 0.94], box: [0.86, 0.995, 0.4, 0.97, 0.45, 0.97],
};
/** Exponent of the superellipse that fills a given share of its rectangle: 1 is a V, 2 a semicircle, 6 a box with rounded bilges. */
const SHARE: number[] = []; for (let i = 0; i <= 80; i++) { const n = 0.7 * Math.pow(24, i / 80); let a = 0; for (let k = 0; k < 200; k++) a += Math.pow(1 - Math.pow((k + 0.5) / 200, n), 1 / n) / 200; SHARE.push(a); }
const power = (c: number) => { let i = 1; while (i < 80 && SHARE[i] < c) i++; const f = Math.max(0, Math.min(1, (c - SHARE[i - 1]) / (SHARE[i] - SHARE[i - 1]))); return 0.7 * Math.pow(24, (i - 1 + f) / 80); };
/** Depth of the hull below water: full amidships, cut away aft to clear the propellers. */
const keelAt = (L: number, T: number, x: number, from = 0.3) => { const u = Math.max(0, Math.min(1, (-x / L - from) / (0.5 - from))); return T * (1 - 0.74 * Math.pow(u, 1.5)); };
const ROWS = 7, SIN = Array.from({ length: ROWS }, (_, i) => Math.sin(((ROWS - i) / ROWS) * Math.PI / 2));

export class HullForm {
  st: Station[] = []; cuts: number[]; /** -1 fine to 1 full */ s: number; plan: Plan; o: ReturnType<typeof linesOf>; private hollow: number; /** catamaran: middle line of each hull, half its width at the waterline over that of the whole, thickness of the struts */ ty = 0; private tk = 0; private slim = 1;
  constructor(p: Plan, s: number) {
    const o = linesOf(p), L = p.dim[0], cuts = (this.cuts = stepsOf(o.z)), N = 84, E = 0.0004, ts: [number, number][] = [], a = stationsAt(p, s); this.plan = p; this.s = s; this.o = o; this.hollow = o.bow === 'clipper' || o.bow === 'raked' ? 1.5 : 1; if (o.twin) { this.tk = o.twin[0] / 2; this.ty = (p.dim[1] / 2) * (1 - this.tk); this.slim = o.twin[2] ?? 1; }
    for (let i = 0; i <= N; i++) { const u = i / N, t = 0.5 - 0.5 * Math.cos(Math.PI * u) * (0.72 + 0.28 * Math.cos(Math.PI * u) ** 2); if (!cuts.some((q) => Math.abs(q - t) < 0.004)) ts.push([t, 1]); } for (const q of cuts) ts.push([q - E, -1], [q + E, 1]); ts.sort((m, n) => m[0] - n[0]);
    let i = 1; for (const [t, k] of ts) { const near = cuts.find((q) => Math.abs(q - t) < E * 1.5), x = (Math.min(0.99999, Math.max(0.00001, near ?? t)) - 0.5) * L; while (i < a.length - 1 && a[i][0] < t) i++; const A = a[i - 1], B = a[i], f = Math.max(0, Math.min(1, (t - A[0]) / (B[0] - A[0] || 1))), q = (j: number) => ((A[j] + (B[j] - A[j]) * f) * p.dim[1]) / 2; this.st.push({ t, x, d: Math.max(0.03, q(1)), w: Math.max(0.0, q(2)), z: deckZ(o.z, near ?? t, k) }); }
    // Fair the widths; heights keep their steps.
    const st = this.st; for (let k = 0; k < 4; k++) for (const f of ['d', 'w'] as const) { let was = st[0][f]; for (let j = 1; j < st.length - 1; j++) { const v = st[j][f]; st[j][f] = (was + 2 * v + st[j + 1][f]) / 4; was = v; } }
    for (let j = 1; j < st.length; j++) if (st[j].x === st[j - 1].x) { st[j].low = st[j - 1].low = Math.min(st[j].z, st[j - 1].z); for (const f of ['d', 'w'] as const) st[j][f] = st[j - 1][f] = (st[j][f] + st[j - 1][f]) / 2; } // both sides of a step meet
    if (o.tri) for (const q of st) q.w *= o.tri[0];
  }
  /** Shift of the stem (towards the stern) at a height, m. */
  stem(z: number) {
    const o = this.o, rk = o.rake, zb = deckZ(o.z, 1), h = Math.max(0, Math.min(1, z / zb)), u = -z / this.plan.dim[2]; if (o.bow === 'ram') return z >= 0 ? rk * (0.55 + 0.45 * h) : u < 0.5 ? rk * 0.55 * Math.pow(1 - u / 0.5, 1.6) : rk * 1.4 * Math.pow((u - 0.5) / 0.5, 1.7);
    if (o.bow === 'plumb') return z >= 0 ? rk * (1 - h) : rk * (1 + 0.5 * u); if (o.bow === 'clipper') return z >= 0 ? rk * Math.pow(1 - h, 0.55) : rk * (1 + 0.45 * u); if (o.bow === 'spoon') return z >= 0 ? rk * (1 - Math.pow(h, 1.4)) : rk * (1 + 1.4 * u);
    return z >= 0 ? rk * (1 - h) : rk * (1 + (o.bow === 'bulb' ? -0.1 : 0.5) * u);
  }
  /** Shift of the stern (towards the bow) at a height, m. */
  tail(z: number) { const o = this.o, ov = o.over, zs = deckZ(o.z, 0), h = Math.max(0, Math.min(1, z / zs)), u = -z / this.plan.dim[2]; if (o.stern === 'transom') return z >= 0 ? ov * (1 - h) : ov * (1 + 2 * u); if (o.stern === 'counter') return z >= 0 ? ov * Math.pow(1 - h, 0.7) : ov * (1 + 1.4 * u); if (o.stern === 'cruiser') return z >= 0 ? ov * 0.45 * (h > 0.35 ? Math.pow((h - 0.35) / 0.65, 1.5) : 0) + ov * 0.12 : ov * (0.12 + 1.6 * u); return z >= 0 ? ov * 0.4 : ov * (0.4 + 1.6 * u); }
  X(s: { x: number }, z: number) { if (this.o.disc) return s.x * this.round(z); const L = this.plan.dim[0], u = Math.max(0, (s.x / L) * 2 - 0.7) / 0.3, v = Math.max(0, (-s.x / L) * 2 - 0.76) / 0.24; return s.x - (u ? this.stem(z) * u * u : 0) + (v ? this.tail(z) * v * v : 0); }
  /** A round hull is a circle at every depth, smaller toward its flat bottom: radius as a share of that at the waterline. */
  private round(z: number) { return z >= 0 ? 1 : this.out(this.shape(0), -z / this.plan.dim[2]); }
  keel(x: number) { if (this.o.disc) return this.plan.dim[2]; return Math.max(0.5, keelAt(this.plan.dim[0], this.plan.dim[2], x, this.o.form === 'box' ? 0.4 : 0.3)); }
  /** Exponent of the section at x. */
  shape(x: number) { if (this.o.disc) x = 0; const f = FILL[this.o.form], q = (this.s + 1) / 2, mix = (i: number) => f[i] + (f[i + 1] - f[i]) * q, r = x / this.plan.dim[0], u = Math.max(0, Math.min(1, (Math.abs(r) - 0.06) / 0.44)), k = Math.pow(u, 1.4), m = mix(0); return power(m + (mix(r > 0 ? 2 : 4) - m) * k); }
  /** Half breadth below water at a station, as a share of its waterline: u is the depth as a share of the keel's. */
  private out(n: number, u: number) { return Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, u), n)), 1 / n); }
  /** Distance of the skin from the middle line of one hull of a catamaran at a depth, share of the keel's; a sunken body under a strut when she is a SWATH. */
  private arm(s: { x: number; w: number }, u: number) { const w = s.w * this.tk; if (this.slim === 1) return w * this.out(this.shape(s.x), u); const v = (u - 0.7) / 0.3, r = 1 + 0.45 * this.s; return Math.max(w * this.slim, Math.abs(v) < 1 ? w * r * Math.sqrt(1 - v * v) : 0) * (u >= 1 ? 0 : 1); }
  /** Inner side of one hull of a catamaran, from the keel to the underside of the deck between the hulls. */
  inner(s: Station, q: number): P3[] { const r = this.ring(s, 1).slice(0, ROWS + 2).map(([x, y, z]): P3 => [x, q * (2 * this.ty - y), z]), n = s.w * this.tk * this.slim, z = this.o.twin![1]; r.push([this.X(s, z), q * (this.ty - n), z]); return r; }
  /** One side of a section from the keel to the deck edge. The first ROWS + 1 points lie below the boot stripe. */
  ring(s: Station, q: number): P3[] {
    const D = this.keel(s.x), n = this.shape(s.x), u0 = Math.min(0.5, 0.4 / D), L = this.plan.dim[0], fl = 1 + (this.hollow - 1) * Math.min(1, Math.max(0, (s.x / L - 0.1) / 0.2)), P = (y: number, z: number): P3 => [this.X(s, z), q * y, z], r: P3[] = [], tw = this.o.twin;
    if (tw) { const O = this.ty + s.w * this.tk * this.slim; for (let i = 0; i <= ROWS; i++) { const u = i < ROWS ? u0 + (1 - u0) * Math.pow(SIN[i], this.slim < 1 ? 1 : 2 / n) : u0; r.push(P(this.ty + this.arm(s, u), -D * u)); } for (const h of [0, 0.2, 0.4, 0.6, 0.8, 1]) { const z = 0.5 + (s.z - 0.5) * h; r.push(P(O + (Math.max(s.d, 0.03) - O) * Math.min(1, Math.max(0, (z - 0.5) / Math.max(0.5, tw[1] - 0.5))), z)); } return r; }
   
    for (let i = 0; i < ROWS; i++) { const u = u0 + (1 - u0) * Math.pow(SIN[i], 2 / n); r.push(P(s.w * this.out(n, u), -D * u)); } r.push(P(s.w * this.out(n, u0), -D * u0));
    if (this.o.tri) { const h = this.o.tri[1], a = Math.min(s.w * 1.12, s.d), k = h + 0.8; for (const [y, z] of [[s.w, 0.5], [(s.w + a) / 2, h - 0.6], [a, h], [s.d, k], [s.d, (k + s.z) / 2], [s.d, s.z]]) r.push(P(y, z)); return r; }
    for (const h of [0, 0.2, 0.4, 0.6, 0.8, 1]) { const z = 0.5 + (s.z - 0.5) * h, e = s.low === undefined ? h : Math.min(1, (z - 0.5) / Math.max(0.1, s.low - 0.5)); r.push(P(s.w + (s.d - s.w) * Math.pow(e, fl), z)); } return r;
  }
  private wide(x: number) { let i = 1; const st = this.st; while (i < st.length - 1 && st[i].x < x) i++; const a = st[i - 1], b = st[i]; return a.w + (b.w - a.w) * Math.max(0, Math.min(1, (x - a.x) / (b.x - a.x || 1))); }
  /** Half breadth at a height below the waterline. */
  half(x: number, z: number) { if (this.o.disc) { const r = this.round(z) * this.plan.dim[1] * 0.4925; return Math.sqrt(Math.max(0, r * r - x * x)); } if (this.o.twin) return this.ty + this.arm({ x, w: this.wide(x) }, Math.max(0, -z) / this.keel(x)); return this.wide(x) * this.out(this.shape(x), Math.max(0, -z) / this.keel(x)); }
  /** Turn of the bilge at x: half breadth and height. */
  bilge(x: number): [number, number] { const k = Math.pow(0.5, 1 / this.shape(x)); return [this.wide(x) * k, -this.keel(x) * k]; }
  /** Side hulls of a trimaran: rings from the after to the fore end, keel to deck underside, for one side. */
  amas(q: number): P3[][] {
    const [, h, f, t, b] = this.o.tri!, [L, B, T] = this.plan.dim, x0 = (f / 100 - 0.5) * L, x1 = (t / 100 - 0.5) * L, y = B / 2 - b / 2 - 0.35, D = T * 0.62, out: P3[][] = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24, w = (b / 2) * (u < 0.5 ? 1 : Math.max(0.02, 1 - Math.pow((u - 0.5) / 0.5, 2.2))), r: P3[] = [], lean = (z: number) => (u > 0.6 ? ((h + 0.7 - z) / (h + 0.7 + D)) * -((u - 0.6) / 0.4) * 5 : 0); for (const [k, z] of [[0, -D], [0.55, -D * 0.8], [0.9, -D * 0.4], [1, -0.4], [1, 0.5], [1, h + 0.7]]) r.push([x0 + (x1 - x0) * u + lean(z), q * (y + w * k), z]); for (let j = r.length - 1; j >= 1; j--) r.push([r[j][0], q * 2 * y - r[j][1], r[j][2]]); r.push([...r[0]] as P3); out.push(r); } return out;
  }
  /** Tonnes of sea water the drawn body pushes aside. */
  tonnes() {
    let v = 0, last: P3[] | null = null; for (const s of this.st) { const r = this.ring(s, 1).slice(0, ROWS + 2), m = r[ROWS], e = r[ROWS + 1], k = -m[2] / (e[2] - m[2]); r[ROWS + 1] = [m[0] + (e[0] - m[0]) * k, m[1] + (e[1] - m[1]) * k, 0]; if (this.o.twin) for (const c of r) c[1] = 2 * (c[1] - this.ty); // both sides of each hull
      if (last) for (let i = 0; i <= ROWS; i++) { const a = last[i], b = last[i + 1], c = r[i], d = r[i + 1]; v += ((a[1] + b[1] + c[1] + d[1]) / 4) * ((c[0] + d[0] - a[0] - b[0]) / 2) * ((b[2] + d[2] - a[2] - c[2]) / 2); } last = r; }
    if (this.o.tri) { const [, , f, t, b] = this.o.tri, [L, , T] = this.plan.dim; v += ((t - f) / 100) * L * b * T * 0.62 * 0.6; }
    return v * 2 * 1.025;
  }
}
const FORMS = new WeakMap<Plan, HullForm>();
/** The body that floats at the book's full tonnage, or as near as the kind of ship allows. */
export function formOf(p: Plan): HullForm {
  let f = FORMS.get(p); if (f) return f; const want = p.t[1]; let lo = -1, hi = 1; const a = new HullForm(p, lo), b = new HullForm(p, hi); let ta = a.tonnes(), tb = b.tonnes();
  if (ta >= want) f = a; else if (tb <= want) f = b; else for (let i = 0; i < 12; i++) { const g = (want - ta) / (tb - ta), s = lo + (hi - lo) * Math.min(0.95, Math.max(0.05, g)); f = new HullForm(p, s); const t = f.tonnes(); if (Math.abs(t / want - 1) < 0.002) break; if (t < want) { lo = s; ta = t; } else { hi = s; tb = t; } }
  FORMS.set(p, f!); return f!;
}
