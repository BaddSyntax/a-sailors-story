import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { Geo } from './geo.ts';
import { PAINT } from './mounts.ts';
import { hullAt } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { GEARS } from '../sim/gear.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { Yard } from './yard.ts';

/* Building slip for the big-gun era. Every deck, house and platform is remembered as a floor, so guns, boats and
   directors are given a proper seat on whatever stands under them. Outlines are listed for the port side, bow to stern. */
export const DK = hex(0x17191b), PANE = hex(0x26333a), WIRE = hex(0x3a3f42), CANVAS = hex(0x8b8570), WOODB = hex(0x7a6a50);
export const sym = (h: P2[]): P2[] => [...h.map(([a, b]): P2 => [a, -b]), ...[...h].reverse()].filter((q, i, o) => { const r = o[(i + 1) % o.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > 1e-3; });
/** Box with chamfered corners: aft end, fore end, half-widths aft and forward, chamfers aft and forward. */
export const oct = (x0: number, x1: number, h0: number, h1 = h0, c0 = 0.8, c1 = c0): P2[] => sym([[x1, Math.max(0.05, h1 - c1)], [x1 - c1, h1], [x0 + c0, h0], [x0, Math.max(0.05, h0 - c0)]]);
/** House with a rounded front of length `f` and a rounded back of length `b`. */
export const oval = (x0: number, x1: number, h0: number, h1 = h0, f = h1, b = 0, n = 6): P2[] => { const o: P2[] = []; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; o.push([x1 - f + f * Math.cos(a), h1 * Math.sin(a)]); } if (b) for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; o.push([x0 + b - b * Math.sin(a), h0 * Math.cos(a)]); } else o.push([x0, h0]); return sym(o); };
export const disc = (x: number, y: number, rx: number, ry = rx, n = 20): P2[] => Array.from({ length: n }, (_, i): P2 => [x + Math.cos((i / n) * 6.28319) * rx, y + Math.sin((i / n) * 6.28319) * ry]);
export const at = (p: P2[], dx: number, dy: number): P2[] => p.map(([a, b]): P2 => [a + dx, b + dy]);
export const scale = (p: P2[], k: number, kx = k): P2[] => { const c = mid(p); return p.map(([a, b]): P2 => [c[0] + (a - c[0]) * kx, c[1] + (b - c[1]) * k]); };
const mid = (p: P2[]): P2 => [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length];
const ccw = (p: P2[]) => { let a = 0; p.forEach((q, i) => { const r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1]; }); return a < 0 ? [...p].reverse() : p; };
const inside = (p: P2[], x: number, y: number) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const lerp = (t: P2[], z: number) => { if (z <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (z <= t[i][0]) { const a = t[i - 1], b = t[i]; return a[1] + ((b[1] - a[1]) * (z - a[0])) / (b[0] - a[0] || 1); } return t[t.length - 1][1]; };

export interface Shell {
  side: V3; boot?: V3; bottom?: V3; /** width of the painted waterway along the deck edge */ margin?: number;
  /** stem and stern in profile: [height, metres inboard of the end of the deck], from the keel up */ stem: P2[]; stern: P2[];
  /** hollowness of the bow sections */ flare?: number; /** squareness of the midship section */ full?: number; /** thickness of an armour strake standing proud: from, to, bottom, top, m */ belt?: [number, number, number, number, number]; bootZ?: [number, number];
}
export interface House { /** deck laid on top: planks, steel or a colour */ top?: 'wood' | 'steel' | V3; rail?: 'open' | 'solid' | 'none'; wall?: number; /** window rows: height above the floor, and how far round from ahead, degrees */ win?: [number, number][]; winH?: number; ports?: number; doors?: boolean; lean?: number; plain?: boolean; col?: V3 }
export interface Stack { x: number; z0: number; z1: number; /** half length and half width */ l: number; w: number; rake?: number; /** the top slopes up toward the bow by this much per metre */ tilt?: number; taper?: number; cap?: 'flat' | 'cowl' | 'hood' | 'dome'; capH?: number; pipes?: number; bands?: number[]; square?: number; y?: number; col?: V3 }

export class Slip extends Yard {
  override exact = true; floors: { p: P2[]; z: number }[] = []; dy = 0; o!: Shell; wood: V3; woodKind = K.TEAK as number;
  constructor(c: ShipClass, paint: string, o: { deck?: V3; kind?: number; wood?: V3 } = {}) { super(c, PAINT[paint], o.deck ?? shade(PAINT[paint].roof, 0.85), o.kind ?? K.DECK); this.wood = o.wood ?? this.deck; if (o.wood) { this.deck = o.wood; this.deckKind = K.TEAK; } else this.woodKind = this.deckKind; }

  // ---- Hull ---------------------------------------------------------------------------------
  private shift(x: number, z: number) { const L = this.c.L, o = this.o, f = lerp(o.stem, z), a = lerp(o.stern, z), Rf = Math.max(L * 0.13, 2.2 * Math.max(...o.stem.map((q) => q[1]))), Ra = Math.max(L * 0.1, 2.2 * Math.max(...o.stern.map((q) => q[1]))), u = Math.max(0, (x - L / 2 + Rf) / Rf), v = Math.max(0, (-x - L / 2 + Ra) / Ra); return -f * u * u + a * v * v; }
  /** Half-breadth of the hull at station x and height z. */
  private breadth(x: number, z: number) {
    const c = this.c, d = hullAt(c, x), w = hullAt(c, x, true).hb, o = this.o;
    if (z >= 0.5) { const h = Math.min(1, (z - 0.5) / Math.max(0.5, d.z - 0.5)), fl = 1 + ((o.flare ?? 1.6) - 1) * Math.min(1, Math.max(0, (x / c.L - 0.05) / 0.2)); return w + (d.hb - w) * Math.pow(h, fl); }
    if (z >= -0.6) return w; const D = Math.max(0.7, this.keel(x)), k = Math.min(1, (-z - 0.6) / Math.max(0.1, D - 0.6)), n = 1.6 + ((o.full ?? 6) - 1.6) * Math.pow((w * 2) / c.B, 3); return w * Math.pow(Math.max(0, 1 - Math.pow(k, n)), 1 / n);
  }
  /** Where the plating is at (x, z), port side, and the way it faces. */
  skinAt(x: number, z: number) { let q = x; for (let i = 0; i < 4; i++) q = x - this.shift(q, z); const L = this.c.L * 0.4999, f = (a: number) => this.breadth(Math.max(-L, Math.min(L, a)), z), y = f(q); return { y, ang: Math.atan2(1, -(f(q + 0.8) - f(q - 0.8)) / 1.6) }; }
  shell(o: Shell) {
    this.o = o; const { c, g } = this, L = c.L, T = c.T, xs: number[] = [], H = c.hull; this.rakeB = lerp(o.stem, 0);
    for (let i = 0; i < H.length; i++) { const a = (H[i][0] - 0.5) * L; if (i) { const b = (H[i - 1][0] - 0.5) * L, n = Math.ceil((a - b) / (L / 56)); for (let k = 1; k < n; k++) xs.push(b + ((a - b) * k) / n); } xs.push(Math.max(-L * 0.499999, Math.min(L * 0.499999, a))); }
    const boot = o.boot ?? hex(0x1b1d1f), bottom = o.bottom ?? hex(0x6a3029), [b0, b1] = o.bootZ ?? [-0.6, 0.55], under = [1, 0.96, 0.86, 0.7, 0.5, 0.28, 0.1], N = xs.length;
    const ring = (x: number, s: number): V3[] => { const D = Math.max(0.7, this.keel(x)), zt = hullAt(c, x).z, P = (z: number): V3 => [x + this.shift(x, z), s * this.breadth(x, z), z], r: V3[] = [[x + this.shift(x, -D), 0, -D]]; for (const k of under) { const w = hullAt(c, x, true).hb, n = 1.6 + ((o.full ?? 6) - 1.6) * Math.pow((w * 2) / c.B, 3), z = -0.6 - (D - 0.6) * k; r.push([x + this.shift(x, z), s * w * Math.pow(Math.max(0, 1 - Math.pow(k, n)), 1 / n), z]); } r.push(P(b0), P(b1)); for (const h of [0.2, 0.42, 0.64, 0.84, 1]) r.push(P(b1 + (zt - b1) * h)); return r; };
    const cut = [0]; for (let i = 1; i < N; i++) if (xs[i] - xs[i - 1] < 0.06 && Math.abs(this.z(xs[i]) - this.z(xs[i - 1])) > 0.3) cut.push(i); cut.push(N);
    const nk = under.length + 1; const col = (_: number, k: number) => (k < nk ? bottom : k === nk ? boot : o.side);
    for (const s of [1, -1]) for (let j = 0; j + 1 < cut.length; j++) g.skin(xs.slice(cut[j], cut[j + 1]).map((x) => ring(x, s)), col, K.HULL, false);
    // Flat ends: transoms, and the bulkhead at each step in the deck.
    const end = (x: number, d: number) => { const a = ring(x, 1), b = ring(x, -1); if (a[a.length - 1][1] < 0.25) return; for (let k = 0; k + 1 < a.length; k++) { if (d > 0) g.quad(b[k], a[k], a[k + 1], b[k + 1], col(0, k), K.HULL); else g.quad(a[k], b[k], b[k + 1], a[k + 1], col(0, k), K.HULL); } }; end(xs[0], -1); end(xs[N - 1], 1);
    for (let j = 1; j + 1 < cut.length; j++) { const a = xs[cut[j] - 1], b = xs[cut[j]], za = this.z(a), zb = this.z(b), w = Math.min(this.hb(a), this.hb(b)), lo = Math.min(za, zb), hi = Math.max(za, zb), x = (a + b) / 2; if (zb > za) g.quad([x, w, lo], [x, -w, lo], [x, -w, hi], [x, w, hi], this.p.steel, K.STEEL); else g.quad([x, -w, lo], [x, w, lo], [x, w, hi], [x, -w, hi], this.p.steel, K.STEEL); const n = Math.floor(w / 1.8); for (let i = -n; i <= n; i++) this.pane(x + (zb > za ? -0.02 : 0.02), i * 1.7, lo + 0.25, i % 3 ? 0.36 : 0.8, i % 3 ? 0.36 : 1.8, zb > za ? Math.PI : 0, i % 3 ? DK : shade(this.p.steel, 0.7), i % 3 ? 1.1 : 0); }
    for (let i = 0; i + 1 < N; i++) {
      if (cut.includes(i + 1)) continue; const a = xs[i], b = xs[i + 1], A = hullAt(c, a), B = hullAt(c, b), m = o.margin ?? 0.5, [dc, dk] = this.deckAt?.((a + b) / 2) ?? [this.deck, this.deckKind], e = shade(this.p.roof, 0.9);
      for (const s of [1, -1]) { const q = (p: V3, r: V3, t: V3, u: V3, cl: V3, k: number) => (s > 0 ? g.quad(p, r, t, u, cl, k) : g.quad(u, t, r, p, cl, k)), ia = Math.max(0, A.hb - m), ib = Math.max(0, B.hb - m); q([a, 0, A.z], [b, 0, B.z], [b, s * ib, B.z], [a, s * ia, A.z], dc, dk); q([a, s * ia, A.z], [b, s * ib, B.z], [b, s * B.hb, B.z], [a, s * A.hb, A.z], e, K.DECK); g.tube([a, s * (A.hb - 0.05), A.z + 0.03], [b, s * (B.hb - 0.05), B.z + 0.03], 0.07, 0.07, shade(o.side, 1.2), 4, K.STEEL, false); }
    }
    if (o.belt) { const [x0, x1, z0, z1, t] = o.belt, n = Math.ceil((x1 - x0) / 6), rows: V3[][] = []; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, zz = [z0, z0 + 0.05, z1, z1 + 0.15], k = i === 0 || i === n ? 0 : 1; rows.push(zz.map((z, j): V3 => [x, this.skinAt(x, z).y + (j === 0 || j === 3 ? 0 : t * k), z])); } for (const s of [1, -1]) g.skin(rows.map((r) => r.map(([a, b, d]): V3 => [a, s * b, d])), (_, k) => (k === 1 && z0 < 0.5 ? o.side : o.side), K.HULL, false); }
    void T;
  }
  /** A swelling along the side: anti-torpedo bulge or blister. */
  bulge(x0: number, x1: number, z0: number, z1: number, t: number, wet = true) { const rows: V3[][] = [], n = 26; for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, k = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u * 2 - 1), 3)), 0.6), r: V3[] = []; for (let j = 0; j <= 6; j++) { const z = z0 + ((z1 - z0) * j) / 6; r.push([x, this.skinAt(x, z).y - 0.12 + (t + 0.12) * k * Math.pow(Math.sin((j / 6) * Math.PI), 0.55), z]); } rows.push(r); } const o = this.o; for (const s of [1, -1]) this.g.skin(rows.map((r) => r.map(([a, b, d]): V3 => [a, s * b, d])), (_, k) => { const z = z0 + ((z1 - z0) * (k + 0.5)) / 6; return z < -0.6 ? o.bottom ?? hex(0x6a3029) : wet && z < 0.6 ? o.boot ?? hex(0x1b1d1f) : o.side; }, K.HULL, false); }
  /** Row of scuttles along both sides of the hull. */
  scuttles(x0: number, x1: number, z: number, step = 2.6, skip: [number, number][] = []) { for (let x = x0; x < x1; x += step) { if (skip.some(([a, b]) => x > a && x < b)) continue; const q = this.skinAt(x, z); for (const s of [1, -1]) this.pane(x + Math.cos(q.ang) * 0.03, s * (q.y + 0.03), z, 0.36, 0.36, s * q.ang, DK, 0); } }
  /** A flat panel on a wall: middle of its foot, width, height, the way it faces. */
  pane(x: number, y: number, z: number, w: number, h: number, ang: number, col: V3, up = 0, kind: number = K.DARK) { const c = -Math.sin(ang) * w / 2, s = Math.cos(ang) * w / 2; this.g.quad([x - c, y - s, z + up], [x + c, y + s, z + up], [x + c, y + s, z + up + h], [x - c, y - s, z + up + h], col, kind); }
  /** Anchor hove up against the hawsepipe. */
  anchor(x: number, z: number, both = true, k = 1) { const q = this.skinAt(x, z), a = new Geo(), r = hex(0x33302e), l = shade(r, 1.5); a.tube([-0.05, 0, 0.3], [0.12, 0, 0.3], 0.7 * k, 0.6 * k, this.p.steel, 12); a.tube([0.12, 0, 0.3], [0.14, 0, 0.3], 0.45 * k, 0.45 * k, DK, 10, K.DARK); a.box(0.18, 0, -1.4 * k, 0.26 * k, 0.3 * k, 1.8 * k, r, l); a.box(0.2, 0, -1.7 * k, 0.45 * k, 1.9 * k, 0.4 * k, r, l); for (const s of [1, -1]) a.box(0.25, s * 0.8 * k, -1.5 * k, 0.3 * k, 0.4 * k, 1.1 * k, r, l); for (const s of both ? [1, -1] : [1]) this.g.add(a, x, s * q.y, z, s * q.ang); }
  /** Cables, cable holders and compressors on the forecastle. */
  cables(xc: number, xh: number, yc: number, yh: number, r = 0.8, centre = false) { const g = this.g, p = this.p, rust = hex(0x3a3330), run = (ya: number, yb: number) => { const n = Math.floor((xh - xc) / 0.6); for (let i = 0; i < n; i++) { const t = i / n, x = xc + (xh - xc) * t; g.box(x, ya + (yb - ya) * t, this.z(x), 0.5, i % 2 ? 0.34 : 0.16, 0.15, rust, shade(rust, 1.5)); } g.cyl(xc, ya, this.z(xc) - 0.1, this.z(xc) + 0.75, r, r, p.steel, shade(p.roof, 1.2), K.STEEL, 0.72, 14); g.cyl(xc, ya, this.z(xc) + 0.75, this.z(xc) + 0.95, r * 0.9, r * 0.9, p.steel, p.dark, K.STEEL, 1, 14); g.cyl(xh, yb, this.z(xh) - 0.1, this.z(xh) + 0.2, 0.6, 0.45, p.steel, DK, K.DARK, 1, 12); const xm = xc + (xh - xc) * 0.35; g.box(xm, ya + (yb - ya) * 0.35, this.z(xm), 0.9, 0.9, 0.4, p.steel, shade(p.roof, 1.1)); }; run(yc, yh); run(-yc, -yh); if (centre) run(0, 0); }

  // ---- Decks and houses ---------------------------------------------------------------------
  /** Highest deck at (x, y) that is not above `max`. */
  floor(x: number, y: number, max = 99) { let z = -9; const h = hullAt(this.c, x); if (Math.abs(y) <= h.hb && h.z <= max) z = h.z; for (const f of this.floors) if (f.z > z && f.z <= max && inside(f.p, x, y)) z = f.z; return z; }
  mark(p: P2[], z: number) { this.floors.push({ p: at(p, 0, this.dy), z }); }
  /** Work on something off the centreline, such as a carrier's island. */
  aside(dy: number, f: () => void) { this.dy = dy; this.offset(dy, f); this.dy = 0; }
  rail(pts: P2[], z: number, solid: number | false = false) {
    const p = ccw(pts), c = mid(p), g = this.g, col = shade(this.p.steel, 1.12);
    if (solid) { const s = this.p.steel; p.forEach((a, i) => { const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = (q: P2): P2 => { const dx = q[0] - c[0], dy = q[1] - c[1], m = Math.hypot(dx, dy) || 1; return [q[0] - (dx / m) * 0.12, q[1] - (dy / m) * 0.12]; }, A = k(a), B = k(b); void l; g.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + solid], [a[0], a[1], z + solid], s, K.STEEL); g.quad([B[0], B[1], z], [A[0], A[1], z], [A[0], A[1], z + solid], [B[0], B[1], z + solid], shade(s, 0.8), K.STEEL); g.quad([a[0], a[1], z + solid], [b[0], b[1], z + solid], [B[0], B[1], z + solid], [A[0], A[1], z + solid], shade(s, 1.2), K.STEEL); }); return; }
    p.forEach((a0, i) => { const f = (q: P2): P2 => { const dx = q[0] - c[0], dy = q[1] - c[1], m = Math.hypot(dx, dy) || 1; return [q[0] - (dx / m) * 0.12, q[1] - (dy / m) * 0.12]; }, a = f(a0), b = f(p[(i + 1) % p.length]), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 2.4)); for (const h of [0.55, 1.05]) g.tube([a[0], a[1], z + h], [b[0], b[1], z + h], 0.03, 0.03, col, 3, K.STEEL, false); if (l > 0.9 || i % 2) for (let j = 0; j < n; j++) { const t = j / n, X = a[0] + (b[0] - a[0]) * t, Y = a[1] + (b[1] - a[1]) * t; g.tube([X, Y, z], [X, Y, z + 1.05], 0.035, 0.035, col, 3, K.STEEL, false); } });
  }
  private roofOf(t: House['top']): [V3, number] { return t === 'wood' ? [this.wood, this.woodKind] : Array.isArray(t) ? [t, K.DECK] : [this.p.roof, K.DECK]; }
  /** A house or a deck of the superstructure, from z0 up to z1. */
  house(pts: P2[], z0: number, z1: number, o: House = {}) {
    const g = this.g, c = mid(pts), lean = o.lean ?? 0, top = lean ? pts.map(([a, b]): P2 => { const dx = a - c[0], dy = b - c[1]; return [a - Math.sign(dx) * Math.min(Math.abs(dx), lean), b - Math.sign(dy) * Math.min(Math.abs(dy), lean)]; }) : pts, [rc, rk] = this.roofOf(o.top), st = o.col ?? this.p.steel, h = z1 - z0; g.prism(pts, z0, z1, st, rc, rk, top); this.mark(top, z1);
    top.forEach((a, i) => { const b = top[(i + 1) % top.length]; g.tube([a[0], a[1], z1 - 0.05], [b[0], b[1], z1 - 0.05], 0.08, 0.08, shade(st, 1.12), 3, K.STEEL, false); });
    if (o.rail !== 'none') this.rail(top, z1, o.rail === 'solid' ? o.wall ?? 1.1 : false);
    if (o.plain) return; const q = ccw(pts), rows = o.win ?? [];
    q.forEach((a, i) => { const b = q[(i + 1) % q.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(-(b[0] - a[0]), b[1] - a[1]), nx = Math.cos(ang), ny = Math.sin(ang), put = (t: number, z: number, w: number, hh: number, cl: V3, kind: number = K.DARK) => { const e = 0.03 - lean * ((z - z0) / h); this.pane(a[0] + (b[0] - a[0]) * t + nx * e, a[1] + (b[1] - a[1]) * t + ny * e, z, w, hh, ang, cl, 0, kind); };
      for (const [zz, arc] of rows) if (Math.abs(ang) * 57.3 <= arc + 0.01) { const n = Math.max(1, Math.round(l / 1.0)), w = (l / n) * 0.76; if (l > 0.4) for (let k = 0; k < n; k++) put((k + 0.5) / n, z0 + zz, w, o.winH ?? 0.75, PANE, K.GLASS); }
      if (h < 1.7 || l < 2.2) return; const n = Math.floor(l / (o.ports ?? 2.7)), clash = rows.some(([zz, arc]) => Math.abs(ang) * 57.3 <= arc && zz < 2);
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, j = (k * 5 + i * 3 + Math.round(z0 * 2)) % 7; if (j === 2 && o.doors !== false) { put(t, z0 + 0.25, 0.86, Math.min(1.8, h - 0.4), shade(st, 0.55), K.STEEL); put(t, z0 + 0.33, 0.7, Math.min(1.62, h - 0.6), shade(st, 0.86), K.STEEL); } else if (j === 5) { const X = a[0] + (b[0] - a[0]) * t + nx * 0.28, Y = a[1] + (b[1] - a[1]) * t + ny * 0.28; g.box(X, Y, z0, 0.6, 1.2, 0.8, shade(st, 1.02), shade(st, 1.15), K.STEEL, ang); } else if (!clash) put(t, z0 + h * 0.56, 0.34, 0.34, DK); }
    });
  }
  /** Platform or bridge wing: a thin deck with a bulwark or rails. `prop` gives feet for struts below it. */
  plat(pts: P2[], z: number, o: { rail?: 'open' | 'solid' | 'none'; wall?: number; t?: number; top?: House['top']; grate?: boolean; prop?: V3[] } = {}) { const [rc, rk] = this.roofOf(o.top); this.g.prism(pts, z - (o.t ?? 0.22), z, this.p.steel, rc, o.grate ? K.GRATE : rk); this.under(pts, z - (o.t ?? 0.22)); this.mark(pts, z); if (o.rail !== 'none') this.rail(pts, z, (o.rail ?? 'solid') === 'solid' ? o.wall ?? 1.05 : false); if (o.prop) { const c = mid(pts); for (const f of o.prop) { const q = pts.reduce((a, b) => (Math.hypot(b[0] - f[0], b[1] - f[1]) < Math.hypot(a[0] - f[0], a[1] - f[1]) ? b : a), c); this.g.tube(f, [q[0], q[1], z - 0.1], 0.14, 0.14, shade(this.p.steel, 0.9), 5); } } }
  /** Underside of a deck that shows from below. */
  under(pts: P2[], z: number) { const q = ccw(pts), c = mid(q), col = shade(this.p.steel, 0.6); q.forEach((a, i) => { const b = q[(i + 1) % q.length]; this.g.tri([c[0], c[1], z], [b[0], b[1], z], [a[0], a[1], z], col, K.STEEL); }); }

  // ---- Funnels and masts --------------------------------------------------------------------
  stack(o: Stack) {
    const { g, p } = this, st = o.col ?? p.steel, blk = hex(0x17181a), rake = o.rake ?? 0, tp = o.taper ?? 1, tilt = o.tilt ?? 0, ch = o.capH ?? 1.6, N = 30, y0 = o.y ?? 0, sq = o.square ?? 2, H = o.z1 - o.z0;
    const ring = (f: number, k = 1, dx = 0, dz = 0): V3[] => { const s = 1 + (tp - 1) * f, cx = o.x - rake * f + dx; return Array.from({ length: N }, (_, i): V3 => { const a = (i / N) * 6.28319, c = Math.cos(a), s2 = Math.sin(a), X = Math.sign(c) * Math.pow(Math.abs(c), 2 / sq) * o.l * s * k, Y = Math.sign(s2) * Math.pow(Math.abs(s2), 2 / sq) * o.w * s * k; return [cx + X, y0 + Y, o.z0 + H * f + tilt * X * Math.pow(f, 4) + dz]; }); }, fc = 1 - ch / H;
    g.skin([ring(0), ring(0.33), ring(0.66), ring(fc)], () => st);
    for (const b of o.bands ?? [0.4, 0.75]) g.skin([ring(b, 1.03), ring(b, 1.03, 0, 0.16)], () => shade(st, 1.12));
    if (o.cap === 'cowl') { // Rounded hood carried up and aft over the mouth, as on the Iowas.
      g.skin([ring(fc, 1.05), ring(fc, 1.05, 0, 0.35)], () => shade(st, 1.1)); const q = (k: number): V3[] => ring(1, 1 - 0.2 * k * k, -0.3 * k, 0).map(([a, b, z]): V3 => { const u = (a - o.x + rake) / o.l; return [a, b, z - ch + (ch + 0.1) * Math.pow(k, 0.9) * (1.02 + 0.55 * Math.max(-0.8, u) - 0.5 * Math.max(0, u) ** 3)]; }); g.skin([q(0), q(0.4), q(0.75), q(1)], () => blk); const r = q(1), c: V3 = [o.x - rake - 0.3, y0, r.reduce((a, b) => a + b[2], 0) / N - 0.4]; r.forEach((a, i) => g.tri(c, a, r[(i + 1) % N], hex(0x08080a), K.DARK)); for (let i = -2; i <= 2; i++) { const a = r[Math.round(N / 4 + i * 2)], b = r[(N - Math.round(N / 4 + i * 2)) % N]; g.tube(a, b, 0.08, 0.08, shade(blk, 2.2), 4); }
    } else {
      const top = o.cap === 'dome' ? 0.98 : 1.03; g.skin([ring(fc, 1.03), ring(1, top)], () => blk); const r = ring(1, 0.93, 0, 0), r2 = ring(1, 0.9, 0, -1.1); g.skin([ring(1, top), r], () => shade(blk, 2)); r2.forEach((a, i) => { const j = (i + 1) % N; g.quad(r[i], r[j], r2[j], a, hex(0x0c0c0d), K.DARK); }); const c: V3 = [o.x - rake, y0, o.z1 - 1.1]; r2.forEach((a, i) => g.tri(c, a, r2[(i + 1) % N], hex(0x050506), K.DARK));
      if (o.cap === 'dome') for (let i = 0; i < N / 2; i += 2) { const a = r[i], b = r[(N - i) % N]; if (Math.abs(a[1] - b[1]) < 0.3) continue; const m: V3 = [a[0], y0, (a[2] + b[2]) / 2 + o.w * 0.45]; g.tube(a, m, 0.07, 0.07, shade(blk, 2.4), 4, K.STEEL, false); g.tube(m, b, 0.07, 0.07, shade(blk, 2.4), 4, K.STEEL, false); } if (o.cap === 'dome') g.tube([o.x - rake - o.l * 0.9, y0, o.z1 + o.w * 0.2 - tilt * o.l], [o.x - rake + o.l * 0.9, y0, o.z1 + o.w * 0.2 + tilt * o.l], 0.09, 0.09, shade(blk, 2.4), 4, K.STEEL, false); else for (const i of [3, 6, 9, 12]) g.tube(r[i], r[N - i], 0.08, 0.08, shade(blk, 2.2), 4, K.STEEL, false);
      if (o.cap === 'hood') { const w = ring(fc, 1.16, 0, -0.1), v = ring(fc, 1.22, 0, 0.5); g.skin([ring(fc, 1), w, v], () => shade(st, 1.05)); }
    }
    for (let i = 0; i < (o.pipes ?? 2); i++) for (const s of [1, -1]) { const u = i ? -0.62 : 0.78, w = Math.sqrt(1 - u * u) * 1.06 * s; g.tube([o.x + o.l * u, y0 + o.w * w, o.z0], [o.x - rake + o.l * u * tp, y0 + o.w * w * tp, o.z1 + 0.35 + tilt * o.l * u], 0.15, 0.15, shade(st, 0.95), 6); }
    const b = ring(0); this.floors.push({ p: b.map((q): P2 => [q[0], q[1] + this.dy]), z: o.z0 });
  }
  pole(x: number, y: number, z0: number, z1: number, r0 = 0.32, r1 = 0.1, x1 = x) { this.g.tube([x, y, z0], [x1, y, z1], r0, r1, shade(this.p.steel, 0.92), 8); }
  /** Ensign flying from a gaff on the mast at xm. */
  ensign(xm: number, z: number, s: number, out = 2.4) { this.g.tube([xm, 0, z - s * 0.5], [xm - out, 0, z + s * 0.45], 0.09, 0.05, shade(this.p.steel, 0.92), 5); this.flag(this.c.nation, xm - out, z, s); }
  yard(x: number, z: number, w: number, r = 0.08, y = 0) { const c = shade(this.p.steel, 0.9); this.g.tube([x, y, z], [x, y - w, z], r, r * 0.55, c, 5); this.g.tube([x, y, z], [x, y + w, z], r, r * 0.55, c, 5); }
  /** Two raking legs meeting a mast at height zt. */
  legs(x: number, zt: number, dx: number, dy: number, z0: number, r = 0.3, y = 0) { for (const s of [1, -1]) this.g.tube([x + dx, y + s * dy, z0], [x, y + s * 0.15, zt], r, r * 0.8, shade(this.p.steel, 0.92), 8); }
  wire(a: V3, b: V3, r = 0.022) { this.g.tube(a, b, r, r, WIRE, 3, K.STEEL, false); }
  /** Wireless aerials between two yards. */
  aerial(xa: number, za: number, wa: number, xb: number, zb: number, wb: number) { for (const s of [1, 0.45, -0.45, -1]) this.wire([xa, s * wa, za], [xb, s * wb, zb]); }
  stays(x: number, z: number, to: [number, number, number][]) { for (const [a, b, c] of to) for (const s of b ? [1, -1] : [1]) this.wire([x, 0, z], [a, s * b, c]); }

  // ---- Fittings -----------------------------------------------------------------------------
  /** Boat of length l lying along x: 'open' pulling boat, 'cover' the same under canvas, 'cabin' motor boat, 'lcvp' landing craft. */
  craft(x: number, y: number, z: number, l: number, kind: 'open' | 'cover' | 'cabin' | 'whaler' = 'cover', col = shade(this.p.steel, 1.05)) {
    const g = this.g, w = l * (kind === 'whaler' ? 0.11 : 0.135), h = l * 0.1 + 0.15, rows: V3[][] = [], n = 8; for (let i = 0; i <= n; i++) { const u = i / n, X = x - l / 2 + l * u, b = w * Math.pow(Math.max(0.0001, u < 0.5 ? (kind === 'whaler' ? Math.sin(Math.PI * Math.max(0.02, u)) : 0.72 + 0.56 * u) : Math.cos((u - 0.5) * Math.PI * 0.985)), 0.62), sh = h + h * 0.55 * Math.pow(Math.abs(u * 2 - 1), 2.2), k = z + h * 0.7 * Math.pow(Math.max(0, u * 2 - 1.25) / 0.75, 2); rows.push([[X, y - b, z + sh], [X, y - b * 0.86, k + sh * 0.42], [X, y - b * 0.3, k + 0.04], [X, y + b * 0.3, k + 0.04], [X, y + b * 0.86, k + sh * 0.42], [X, y + b, z + sh]]); }
    g.skin(rows, () => col, K.CANVAS, false); const inC = kind === 'open' || kind === 'whaler' ? WOODB : kind === 'cover' ? CANVAS : shade(this.p.roof, 1.1), lift = kind === 'cover' ? h * 0.35 : kind === 'cabin' ? 0 : -h * 0.3; rows.forEach((r, i) => { if (!i) return; const q = rows[i - 1]; const a = q[5], b = r[5], c: V3 = [r[0][0], y, r[0][2] + lift], d: V3 = [q[0][0], y, q[0][2] + lift]; g.quad(d, c, b, a, inC, K.CANVAS); g.quad(q[0], r[0], c, d, inC, K.CANVAS); }); const t = rows[0]; g.quad(t[0], t[5], t[4], t[1], col, K.CANVAS); g.quad(t[1], t[4], t[3], t[2], col, K.CANVAS);
    if (kind === 'open' || kind === 'whaler') for (const u of [-0.25, 0, 0.22]) g.box(x + l * u, y, z + h * 0.92, 0.3, w * 1.7, 0.06, shade(WOODB, 1.3)); if (kind === 'cabin') { g.box(x + l * 0.08, y, z + h, l * 0.34, w * 1.25, h * 0.75, shade(col, 1.08), shade(this.p.roof, 1.15)); for (const s of [1, -1]) for (const u of [0, 0.08, 0.16]) this.pane(x + l * u, y + s * (w * 0.625 + 0.02), z + h * 1.25, l * 0.05, h * 0.3, s * Math.PI / 2, PANE); g.box(x - l * 0.24, y, z + h * 0.95, l * 0.24, w * 1.1, 0.12, DK, WOODB); }
    for (const u of [-0.27, 0.25]) { const f = this.floor(x + l * u, y + this.dy, z + 0.3); if (f > -5 && z - f < 1.2) g.box(x + l * u, y, f, 0.28, w * 1.1, z + 0.12 - f, this.p.steel); }
  }
  /** Pair of radial davits holding a boat outboard on side s. */
  davit(x: number, y: number, z: number, l: number, s: number, kind: 'open' | 'cover' | 'whaler' | 'cabin' = 'whaler') { this.craft(x, y, z, l, kind); const c = shade(this.p.steel, 0.95); for (const d of [0.36, -0.36]) { const X = x + l * d, yi = y - s * l * 0.2, f = this.floor(X, yi, z + 1); const b = f > -5 ? f : z - 0.5, t = z + l * 0.1 + 2.1; this.g.tube([X, yi, b], [X, yi, t - 0.7], 0.12, 0.1, c, 6); this.g.tube([X, yi, t - 0.7], [X, yi + s * 0.6, t], 0.1, 0.09, c, 6); this.g.tube([X, yi + s * 0.6, t], [X, y, t - 0.05], 0.09, 0.07, c, 6); this.wire([X, y, t - 0.05], [X, y, z + l * 0.12], 0.04); } }
  /** Cowl ventilator facing `ang`, or a mushroom vent. */
  cowl(x: number, y: number, h = 2.2, r = 0.45, ang = 0, z = this.floor(x, y)) { const g = this.g, c = Math.cos(ang), s = Math.sin(ang); g.cyl(x, y, z, z + h, r, r, this.p.steel, null, K.STEEL, 1, 10); g.tube([x - c * r * 0.9, y - s * r * 0.9, z + h - 0.05], [x + c * r * 1.3, y + s * r * 1.3, z + h + 0.35], r * 1.05, r * 1.45, this.p.steel, 10); g.tube([x + c * r * 1.3, y + s * r * 1.3, z + h + 0.35], [x + c * r * 1.34, y + s * r * 1.34, z + h + 0.36], r * 1.25, r * 1.25, DK, 10, K.DARK); }
  shroom(x: number, y: number, h = 1.1, r = 0.4, z = this.floor(x, y)) { this.g.cyl(x, y, z, z + h, r * 0.7, r * 0.7, this.p.steel, null, K.STEEL, 1, 9); this.g.cyl(x, y, z + h, z + h + 0.35, r * 1.25, r * 1.25, this.p.steel, shade(this.p.roof, 1.15), K.STEEL, 0.55, 10); }
  /** Catalogue gear on a pedestal of radius r standing on whatever is below. */
  seat(id: string, x: number, y: number, z: number, r = 1.2, face = 0) { const f = this.floor(x, y + this.dy, z + 0.05); if (f > -5 && z - f > 0.03) this.g.cyl(x, y, f, z, r, r * 0.96, this.p.steel, this.p.roof, K.STEEL, 1, 16); this.fit(id, x, y, z, face); if (!GEARS[id]) throw new Error(id); }
  lamp(x: number, y: number, z: number, r = 0.9) { const f = this.floor(x, y + this.dy, z + 0.05); if (f > -5 && z - f > 0.03) this.g.cyl(x, y, f, z, r, r, this.p.steel, this.p.roof, K.STEEL, 1, 12); this.light(x, y, z); }
  rafts(xs: number[], y: number, z?: number, rot = 0) { for (const x of xs) for (const s of [1, -1]) this.raft(x, s * y, z ?? this.floor(x, s * y), rot); }
  /** Seats for every gun: barbettes `bar`, shielded `tub`s, or a low `ring`. Radius in metres. Heights come from the class data; what stands below comes from the floors. */
  arm(t: Record<string, ['bar' | 'tub' | 'ring' | 'none', number]>, skip: (x: number, y: number) => boolean = () => false) {
    const { g, p } = this; for (const m of this.c.mounts) { if (m.z < 0) continue; const [k, r] = t[m.w] ?? ['ring', WEAPONS[m.w].size * 0.45]; if (k === 'none') continue; if (skip(m.x, m.y)) continue; const j = this.c.mounts.findIndex((q) => WEAPONS[q.w].kind === 'gun' && WEAPONS[q.w].size > 4 && q.z > 0 && m.z > q.z + 2 && m.z < q.z + 6 && Math.hypot(q.x - m.x, q.y - m.y) < WEAPONS[q.w].size * 0.9 && WEAPONS[m.w].size <= 3); if (j >= 0) { const q = this.c.mounts[j], G = new Geo(), X = m.x - q.x, Y = m.y - q.y, h = m.z - q.z; G.cyl(X, Y, h - 0.5, h, r, r, p.steel, p.roof, K.DECK, 1, 20); if (k === 'tub') G.ring(X, Y, h - 0.1, h + 1.1, r, 0.1, p.steel, 20); this.spins.push({ x: q.x, y: q.y, z: q.z, g: G, kind: 'ride', rate: 0, face: 0, rest: 0, on: j }); continue; } const f = this.floor(m.x, m.y, m.z + 0.05), gap = m.z - f, seg = r > 3 ? 30 : r > 1.6 ? 22 : 14; if (f < -5) continue;
      if (k === 'bar') { if (gap > 0.02) g.cyl(m.x, m.y, f - 0.3, m.z, r, r, p.steel, p.roof, K.STEEL, 1, seg); }
      else if (k === 'ring') { if (gap > 0.02) g.cyl(m.x, m.y, f - 0.1, m.z, r, r, p.steel, p.roof, K.DECK, 1, seg); }
      else { if (gap > 1.3) { g.cyl(m.x, m.y, m.z - 0.3, m.z, r, r, p.steel, p.roof, K.DECK, 1, seg); g.cyl(m.x, m.y, m.z - 0.9, m.z - 0.3, r * 0.5, r * 0.5, p.steel, null, K.STEEL, 1.9, seg); g.cyl(m.x, m.y, f - 0.1, m.z - 0.85, r * 0.5, r * 0.5, p.steel, null, K.STEEL, 1, seg); } else if (gap > 0.02) g.cyl(m.x, m.y, f - 0.1, m.z, r, r, p.steel, p.roof, K.DECK, 1, seg); g.ring(m.x, m.y, Math.max(f, m.z - 0.3), m.z + 1.1, r, 0.1, p.steel, seg); } }
  }
  /** Hatches, vents, lockers and bollards on open deck, kept clear of houses and guns. */
  dress(x0: number, x1: number, n: number, keep: [number, number, number][] = []) {
    const { g, p, r } = this, free = (x: number, y: number, q: number) => { const z = this.z(x); return this.floor(x, y) <= z + 0.01 && [[q, 0], [-q, 0], [0, q], [0, -q]].every(([a, b]) => this.floor(x + a, y + b) <= z + 0.4) && !this.c.mounts.some((m) => m.z > 0 && Math.hypot(m.x - x, m.y - y) < WEAPONS[m.w].size * 1.15 + q) && !keep.some(([a, b, k]) => Math.hypot(a - x, b - y) < k + q); }, s1 = (x1 - x0) / n;
    for (let i = 0; i < n; i++) { const x = x0 + s1 * (i + r.range(0.2, 0.8)), m = this.hb(x) - 1.6; if (m < 0.8) continue; const k = r.next(), y = k < 0.25 ? 0 : m * (r.chance(0.5) ? r.range(0.8, 0.95) : r.range(0.35, 0.6)), z = this.z(x); for (const s of y ? [1, -1] : [1]) { if (!free(x, s * y, 0.9)) continue; if (k < 0.25) { g.box(x, 0, z - 0.1, 1.9, 1.5, 0.45, p.steel, shade(p.roof, 1.1)); } else if (k < 0.45) g.box(x, s * y, z - 0.05, 1.1, 0.9, 0.3, p.steel, shade(p.roof, 1.15)); else if (k < 0.75) this.shroom(x, s * y, 0.7, 0.36, z - 0.05); else { g.tube([x, s * y - 0.6, z + 0.55], [x, s * y + 0.6, z + 0.55], 0.42, 0.42, hex(0x57503f), 9); for (const q of [-0.62, 0.62]) g.box(x, s * y + q, z - 0.05, 0.5, 0.08, 1.05, p.steel); } } }
    for (let x = x0; x < x1; x += 13) for (const s of [1, -1]) { const y = s * (this.hb(x) - 0.65); if (Math.abs(y) < 0.6 || !free(x, y, 0.3)) continue; for (const d of [-0.42, 0.42]) g.cyl(x + d, y, this.z(x) - 0.05, this.z(x) + 0.5, 0.18, 0.18, p.dark, shade(p.roof, 0.8), K.STEEL, 1, 8); }
  }
}
