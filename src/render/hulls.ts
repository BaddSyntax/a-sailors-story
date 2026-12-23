import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { Paint } from './mounts.ts';
import { hullAt } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Rng } from '../sim/math.ts';

/** Kit of ship fittings shared by every class, so new ships are mostly a list of parts. */
export class Yard {
  g = new Geo(); r: Rng; c: ShipClass; p: Paint; deckKind: number; deck: V3;
  constructor(c: ShipClass, p: Paint, deck: V3, deckKind: number) { this.c = c; this.p = p; this.deck = deck; this.deckKind = deckKind; this.r = new Rng(c.L * 1000); }
  z(x: number) { return hullAt(this.c, x).z; }
  hb(x: number) { return hullAt(this.c, x).hb; }

  hull(side: V3, boot: V3, bottom: V3, margin = 0.7, rakeBow = 4, rakeStern = 2) {
    const { c, g } = this, N = 96, st: { x: number; d: number; w: number; z: number }[] = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, t = u < 0.12 ? u * u / 0.12 * 0.5 + u * 0.5 : u > 0.88 ? 1 - ((1 - u) * (1 - u) / 0.12 * 0.5 + (1 - u) * 0.5) : u, x = (t - 0.5) * c.L * 0.99999;
      const a = hullAt(c, x), b = hullAt(c, x, true); st.push({ x, d: Math.max(0.03, a.hb), w: Math.max(0.0, b.hb), z: a.z });
    }
    // Smooth the piecewise-linear stations so the outline reads as a fair curve.
    for (let k = 0; k < 5; k++) for (const f of ['d', 'w', 'z'] as const) { const o = st.map((s) => s[f]); for (let i = 1; i < N; i++) st[i][f] = (o[i - 1] + 2 * o[i] + o[i + 1]) / 4; }
    const T = c.T;
    for (let i = 0; i < N; i++) {
      const a = st[i], b = st[i + 1], full = (s: typeof a) => s.w * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s.x / c.L) * 2, 4)), 0.8);
      for (const s of [1, -1]) {
        const q = (A: V3, B: V3, C: V3, D: V3, col: V3, k: number) => (s > 0 ? g.quad(A, B, C, D, col, k) : g.quad(D, C, B, A, col, k));
        // Stem and stern slope in below the deck edge; the forefoot is cut away further down.
        const X = (o: typeof a, z: number) => { const e = 1 - z / o.z, u = Math.max(0, o.x / c.L * 2 - 0.72) / 0.28, v = Math.max(0, -o.x / c.L * 2 - 0.78) / 0.22, dn = z < 0 ? 1 + 0.5 * (-z / T) : e; return o.x - rakeBow * dn * u * u + rakeStern * dn * (z < 0 ? 1.8 : 1) * v * v; };
        const ring = (o: typeof a): V3[] => { const p = (y: number, z: number): V3 => [X(o, z), y, z]; return [p(0, -T), p(s * full(o) * 0.82, -T * 0.96), p(s * (full(o) * 0.5 + o.w * 0.5), -T * 0.45), p(s * o.w, -0.4), p(s * (o.w + (o.d - o.w) * 0.1), 0.6), p(s * (o.w + (o.d - o.w) * 0.5), 0.6 + (o.z - 0.6) * 0.55), p(s * o.d, o.z)]; };
        const A = ring(a), B = ring(b), cols = [bottom, bottom, bottom, boot, side, side];
        for (let k = 0; k < 6; k++) q(B[k], A[k], A[k + 1], B[k + 1], cols[k], K.HULL);
        // Deck: planked centre with a painted steel waterway along the edge.
        const ma = Math.max(0, a.d - margin), mb = Math.max(0, b.d - margin);
        q([a.x, 0, a.z], [b.x, 0, b.z], [b.x, s * mb, b.z], [a.x, s * ma, a.z], this.deck, this.deckKind);
        q([a.x, s * ma, a.z], [b.x, s * mb, b.z], [b.x, s * b.d, b.z], [a.x, s * a.d, a.z], shade(this.p.roof, 0.85), K.DECK);
        g.tube([a.x, s * (a.d - 0.06), a.z + 0.05], [b.x, s * (b.d - 0.06), b.z + 0.05], 0.07, 0.07, shade(side, 1.25), 4, K.STEEL, false);
      }
    }
    const t = st[0]; if (t.d > 0.5) for (const s of [1, -1]) { const A: V3 = [t.x, 0, t.z], B: V3 = [t.x, s * t.d, t.z], C: V3 = [t.x + rakeStern, s * t.w, 0], D: V3 = [t.x + rakeStern, 0, 0]; if (s > 0) g.quad(D, A, B, C, side, K.HULL); else g.quad(C, B, A, D, side, K.HULL); }
  }
  rails(x0: number, x1: number, step = 2.4) {
    for (const s of [1, -1]) for (let x = x0; x < x1; x += step) { const y = s * (this.hb(x) - 0.15), z = this.z(x), x2 = Math.min(x1, x + step); this.g.tube([x, y, z], [x, y, z + 1.05], 0.045, 0.045, shade(this.p.steel, 1.15), 4); this.g.tube([x, y, z + 1.05], [x2, s * (this.hb(x2) - 0.15), this.z(x2) + 1.05], 0.035, 0.035, shade(this.p.steel, 1.2), 4, K.STEEL, false); }
  }
  /** Superstructure tier with chamfered corners; hw may differ fore and aft. */
  tier(x0: number, x1: number, h0: number, h1: number, z0: number, z1: number, o: { ch?: number; deck?: boolean; y?: number; both?: boolean; rail?: boolean; kind?: number; col?: V3 } = {}) {
    const ch = o.ch ?? 1, y = o.y ?? 0, roof = o.col ?? (o.deck ? this.deck : this.p.roof), kd = o.kind ?? (o.deck ? this.deckKind : K.DECK);
    for (const s of o.both ? [1, -1] : [1]) {
      const pts: P2[] = [[x0 + ch, -h0], [x1 - ch, -h1], [x1, -h1 + ch], [x1, h1 - ch], [x1 - ch, h1], [x0 + ch, h0], [x0, h0 - ch], [x0, -h0 + ch]].map(([a, b]): P2 => [a, b + y * s]);
      this.g.prism(pts, z0, z1, this.p.steel, roof, kd);
      if (o.rail !== false && z1 - z0 > 1.5) this.coam(pts, z1, 0.75);
      // Portholes and doors along the sides.
      for (let x = x0 + 1.6; x < x1 - 1.4; x += 2.3) { const f = (x - x0) / (x1 - x0), h = h0 + (h1 - h0) * f; for (const q of [1, -1]) this.g.box(x, s * y + q * (h + 0.01), z0 + (z1 - z0) * 0.55, 0.35, 0.04, 0.35, this.p.dark, this.p.dark, K.DARK); }
    }
  }
  /** Bulwark round a deck edge. */
  coam(pts: P2[], z: number, h: number) {
    const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cy = pts.reduce((a, q) => a + q[1], 0) / pts.length, col = shade(this.p.steel, 1.2);
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], k = (q: P2): P2 => { const dx = q[0] - cx, dy = q[1] - cy, l = Math.hypot(dx, dy) || 1; return [q[0] - (dx / l) * 0.14, q[1] - (dy / l) * 0.14]; }; const A = k(a), B = k(b);
      this.g.quad([A[0], A[1], z + h], [a[0], a[1], z + h], [b[0], b[1], z + h], [B[0], B[1], z + h], col, K.STEEL); this.g.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + h], [a[0], a[1], z + h], this.p.steel, K.STEEL); this.g.quad([B[0], B[1], z], [A[0], A[1], z], [A[0], A[1], z + h], [B[0], B[1], z + h], shade(this.p.steel, 0.8), K.STEEL); });
  }
  funnel(x: number, z0: number, z1: number, rx: number, ry: number, rake = 0, cap = 1.2) {
    const { g, p } = this, blk = hex(0x17181a), sx = -rake;
    g.cyl(x, 0, z0, z1, rx, ry, p.steel, null, K.STEEL, 0.97, 28, sx); g.cyl(x + sx, 0, z1 - cap, z1, rx * 1.03, ry * 1.03, blk, null, K.DARK, 1, 28);
    for (const f of [0.35, 0.7]) g.cyl(x + sx * f, 0, z0 + (z1 - z0) * f, z0 + (z1 - z0) * f + 0.18, rx * 1.05, ry * 1.05, shade(p.steel, 1.1), shade(p.steel, 1.1), K.STEEL, 1, 28);
    g.cyl(x + sx, 0, z1 - 1.6, z1 - 1.5, rx * 0.95, ry * 0.95, hex(0x0a0a0b), hex(0x08080a), K.DARK, 1, 28);
    for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.2832, b = ((i + 1) / 28) * 6.2832, q = (t: number, k: number): V3 => [x + sx + Math.cos(t) * rx * k, Math.sin(t) * ry * k, z1]; g.quad(q(a, 0.9), q(a, 1.03), q(b, 1.03), q(b, 0.9), shade(blk, 2.2), K.STEEL); }
    for (let i = -2; i <= 2; i++) { const k = Math.sqrt(1 - (i / 3) ** 2); g.tube([x + sx + (i / 3) * rx, -ry * k * 0.95, z1 - 0.1], [x + sx + (i / 3) * rx, ry * k * 0.95, z1 - 0.1], 0.09, 0.09, shade(blk, 2.4), 4); }
    g.tube([x + sx - rx * 0.95, 0, z1 - 0.1], [x + sx + rx * 0.95, 0, z1 - 0.1], 0.12, 0.12, shade(blk, 2.4), 4);
    for (const s of [1, -1]) g.tube([x + rx * 1.12 * 0.9, s * ry * 0.45, z0], [x + sx + rx * 1.02, s * ry * 0.45, z1 + 0.8], 0.16, 0.16, shade(p.steel, 0.9), 6);
  }
  mast(x: number, z0: number, z1: number, yards: [number, number][], tripod = 0) {
    const { g, p } = this, col = shade(p.steel, 0.9);
    g.tube([x, 0, z0], [x, 0, z1], 0.32, 0.12, col, 8);
    if (tripod) for (const s of [1, -1]) g.tube([x - tripod, s * tripod * 0.6, z0], [x, 0, z0 + (z1 - z0) * 0.6], 0.22, 0.18, col, 6);
    for (const [z, w] of yards) g.tube([x, -w, z], [x, w, z], 0.09, 0.09, col, 5);
  }
  /** Gun director or rangefinder tower. */
  director(x: number, y: number, z0: number, z1: number, r: number, arm: number, dish = false) {
    const { g, p } = this;
    g.cyl(x, y, z0, z1 - r * 0.9, r * 0.8, r * 0.8, p.steel, p.roof); g.cyl(x, y, z1 - r * 0.9, z1, r, r, p.steel, shade(p.roof, 1.1), K.STEEL, 0.86);
    g.tube([x, y - arm, z1 - r * 0.45], [x, y + arm, z1 - r * 0.45], 0.36, 0.36, shade(p.steel, 1.05), 8); for (const s of [1, -1]) g.box(x + 0.05, y + s * arm, z1 - r * 0.45 - 0.45, 0.95, 0.5, 0.9, p.steel, shade(p.roof, 0.9));
    if (dish) { g.box(x + r * 0.35, y, z1, 0.4, r * 1.7, 1.2, shade(p.steel, 0.8), shade(p.steel, 1.2), K.GRATE); }
    g.cyl(x - r * 0.25, y, z1, z1 + 0.25, 0.4, 0.4, p.steel, shade(p.roof, 0.7));
  }
  tub(x: number, y: number, z0: number, z1: number, r: number) { this.g.cyl(x, y, z0, z1, r * 0.92, r * 0.92, this.p.steel, this.p.roof, K.DECK); this.g.ring(x, y, z1 - 0.1, z1 + 1.05, r, 0.12, this.p.steel); }
  boat(x: number, y: number, z: number, l: number, w: number, cover = true) {
    const { g } = this, out: P2[] = []; for (let i = 0; i <= 8; i++) { const t = i / 8; out.push([x - l / 2 + l * t, y - (w / 2) * Math.pow(Math.sin(Math.PI * (0.12 + t * 0.88)), 0.6)]); } for (let i = 8; i >= 0; i--) out.push([out[i][0], 2 * y - out[i][1]]);
    const inn = out.map(([a, b]): P2 => [x + (a - x) * 0.9, y + (b - y) * 0.78]), wh = hex(0xa9a79c);
    g.prism(out, z, z + 0.95, wh, shade(wh, 1.1)); g.prism(inn, z + 0.95, z + (cover ? 1.25 : 0.97), hex(0x8a8168), cover ? hex(0x857d66) : hex(0x6e5a3e), K.CANVAS, cover ? inn.map(([a, b]): P2 => [x + (a - x) * 0.86, y + (b - y) * 0.35]) : undefined);
    g.box(x - l * 0.25, y, z - 0.35, 0.25, w * 0.9, 0.4, this.p.dark); g.box(x + l * 0.25, y, z - 0.35, 0.25, w * 0.9, 0.4, this.p.dark);
  }
  raft(x: number, y: number, z: number, rot = 0) { const c = hex(0x79756a), l = 2.1, w = 1.2; for (const s of [1, -1]) { this.g.box(x + Math.cos(rot + 1.5708) * s * w * 0.4, y + Math.sin(rot + 1.5708) * s * w * 0.4, z, l, 0.32, 0.45, c, shade(c, 1.15), K.CANVAS, rot); this.g.box(x + Math.cos(rot) * s * l * 0.42, y + Math.sin(rot) * s * l * 0.42, z, 0.32, w, 0.45, c, shade(c, 1.15), K.CANVAS, rot); } this.g.box(x, y, z, l * 0.8, w * 0.7, 0.12, this.p.dark, shade(c, 0.45), K.GRATE, rot); }
  light(x: number, y: number, z: number) { const { g, p } = this; g.cyl(x, y, z, z + 0.7, 0.35, 0.35, p.steel); g.tube([x - 0.45, y, z + 1.05], [x + 0.5, y, z + 1.05], 0.55, 0.6, p.steel, 12); g.tube([x + 0.49, y, z + 1.05], [x + 0.53, y, z + 1.05], 0.5, 0.5, hex(0xcfd8dc), 12); }
  /** Anchor gear: chains, capstans, hawse pipes. */
  anchors(x0: number, x1: number, y0: number, y1: number, cap: number) {
    const { g, p } = this, rust = hex(0x3a3330);
    for (const s of [1, -1]) {
      const n = Math.floor((x1 - x0) / 0.55); for (let i = 0; i < n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = s * (y0 + (y1 - y0) * t); g.box(x, y, this.z(x), 0.46, i % 2 ? 0.34 : 0.16, 0.16, rust, shade(rust, 1.5)); }
      g.cyl(x0, s * y0, this.z(x0), this.z(x0) + 1.1, cap, cap, p.steel, shade(p.roof, 1.2), K.STEEL, 0.7); g.cyl(x0, s * y0, this.z(x0) + 1.1, this.z(x0) + 1.3, cap * 0.9, cap * 0.9, p.steel, p.dark);
      g.cyl(x1, s * y1, this.z(x1), this.z(x1) + 0.25, 0.6, 0.45, p.steel, p.dark, K.DARK);
    }
  }
  breakwater(x: number, reach: number, h = 1.2) { for (const s of [1, -1]) { const y = s * (this.hb(x - reach) - 1.2), a: V3 = [x, 0, 0], b: V3 = [x - reach, y, 0]; const z0 = this.z(x), n = Math.hypot(reach, y), nx = Math.abs(y) / n, ny = (s * reach) / n; this.g.prism([[a[0], a[1]], [b[0], b[1]], [b[0] - nx * 0.22, b[1] - ny * 0.22], [a[0] - 0.24, a[1]]], z0 - 0.4, z0 + h, this.p.steel, shade(this.p.steel, 1.3)); } }
  /** Scatter hatches, lockers, vents and bollards on clear deck. `clear` lists occupied circles. */
  clutter(x0: number, x1: number, n: number, clear: [number, number, number][]) {
    const { g, p, r } = this;
    const step = (x1 - x0) / Math.max(4, n / 3);
    for (let x = x0 + step; x < x1; x += step * r.range(0.7, 1.3)) {
      const m = this.hb(x) - 1.9; if (m < 1) continue; const k = r.next(), y = k < 0.3 ? 0 : m * (r.chance(0.5) ? 0.9 : r.range(0.35, 0.6)), z = this.z(x);
      for (const s of y ? [1, -1] : [1]) {
        if (clear.some(([a, b, q]) => Math.hypot(a - x, b - s * y) < q)) continue;
        if (k < 0.3) { g.box(x, 0, z, 2.2, 1.7, 0.3, p.steel, shade(p.roof, 1.15)); g.box(x, 0, z + 0.3, 1.9, 1.4, 0.05, p.roof, shade(p.roof, 0.95)); }
        else if (k < 0.55) g.box(x, s * y, z, 1.3, 1.0, 0.3, p.steel, shade(p.roof, 1.2)); else if (k < 0.8) g.cyl(x, s * y, z, z + 0.8, 0.36, 0.36, p.steel, shade(p.roof, 1.25)); else g.box(x, s * y, z, 2.0, 0.55, 0.6, p.steel, shade(p.roof, 1.15));
      }
    }
    for (let x = x0; x < x1; x += 14) for (const s of [1, -1]) { const y = s * (this.hb(x) - 0.55); if (Math.abs(y) < 0.5) continue; for (const d of [-0.45, 0.45]) g.cyl(x + d, y, this.z(x), this.z(x) + 0.55, 0.2, 0.2, p.dark, shade(p.roof, 0.7)); }
  }
  /** Balkenkreuz recognition marking painted on the deck. */
  cross(x: number, size: number, kind: number) { const z = Math.max(this.z(x - size / 2), this.z(x + size / 2)) + 0.05, w = hex(0xc9c7bd), b = hex(0x1c1c1c); const bar = (l: number, t: number, col: V3, dz: number) => { this.g.box(x, 0, z + dz, l, t, 0.02, col, col, kind); this.g.box(x, 0, z + dz, t, l, 0.021, col, col, kind); }; bar(size, size * 0.34, w, 0); bar(size, size * 0.2, b, 0.03); }
  flag(nation: string, x: number, z: number, s: number) {
    const g = this.g, q = (a: number, b: number, l: number, h: number, col: V3, d: number) => { const f = (u: number, v: number): V3 => [x - 0.2 - u * s, (v - 0.5) * s * 0.45 + d, z + (v - 0.5) * s * 0.42 + d]; g.quad(f(a + l, b), f(a, b), f(a, b + h), f(a + l, b + h), col, K.CANVAS); g.quad(f(a + l, b + h), f(a, b + h), f(a, b), f(a + l, b), col, K.CANVAS); };
    g.tube([x, 0, z - s * 1.4], [x, 0, z + s * 0.4], 0.07, 0.05, this.p.steel, 5);
    if (nation === 'USA') { for (let i = 0; i < 7; i++) q(0, i / 7, 1.6, 1 / 7, i % 2 ? hex(0xd8d4c8) : hex(0x9c2a2e), 0); q(0, 0.46, 0.65, 0.54, hex(0x25345e), 0.02); }
    else { q(0, 0, 1.6, 1, hex(0xd9d6cb), 0); q(0, 0.41, 1.6, 0.18, hex(0x191919), 0.02); q(0.52, 0, 0.18, 1, hex(0x191919), 0.02); q(0.49, 0.33, 0.24, 0.34, hex(0x191919), 0.03); }
  }
}

function kingfisher(col: V3, belly: V3) {
  const g = new Geo(), dk = hex(0x20262c);
  g.tube([-4.6, 0, 0], [3.6, 0, 0.1], 0.3, 0.62, col, 10); g.tube([3.6, 0, 0.1], [4.5, 0, 0.1], 0.66, 0.6, belly, 12); g.box(4.55, 0, 0, 0.08, 2.6, 0.12, dk);
  g.prism([[2.1, 5.45], [1.7, 5.5], [0.4, 5.3], [0.2, 0], [0.4, -5.3], [1.7, -5.5], [2.1, -5.45], [2.4, 0]], 0.05, 0.22, belly, col); g.prism([[-3.6, 1.9], [-4.7, 1.8], [-4.8, 0], [-4.7, -1.8], [-3.6, -1.9], [-3.3, 0]], 0.1, 0.2, belly, col); g.box(-4.4, 0, 0.1, 1.2, 0.1, 1.3, col);
  g.tube([-1.6, 0, 0.62], [1.5, 0, 0.72], 0.32, 0.36, hex(0x5d7079), 8); g.tube([-3.4, 0, -1.7], [4.2, 0, -1.6], 0.3, 0.42, belly, 8); g.tube([1, 0, -1.6], [1, 0, 0], 0.12, 0.12, dk); 
  for (const s of [1, -1]) { g.cyl(1.0, s * 3.9, 0.24, 0.25, 0.75, 0.75, hex(0x25345e), hex(0x25345e), K.CANVAS, 1, 14); g.box(1.0, s * 3.9, 0.255, 0.45, 1.9, 0.01, hex(0xd8d8d0), hex(0xd8d8d0), K.CANVAS); }
  return g;
}

function mountsBase(y: Yard, tubs: (w: string) => number) {
  // Everything a mount stands on: barbettes and splinter tubs.
  for (const m of y.c.mounts) {
    if (m.z < 0) continue; const dz = y.z(m.x), t = tubs(m.w);
    if (t > 0) y.tub(m.x, m.y, Math.min(m.z - 0.3, dz), m.z, t);
    else if (t < 0) y.g.cyl(m.x, m.y, Math.min(dz - 0.5, m.z - 0.4), m.z, -t, -t, y.p.steel, y.p.roof, K.STEEL, 1, 28);
  }
}

function iowa(c: ShipClass) {
  const p = PAINT.USA, y = new Yard(c, p, hex(0x8a7c66), K.TEAK), g = y.g;
  y.hull(hex(0x6a7784), hex(0x1a1c1f), hex(0x6e322b), 0.9, 8, 2.5); y.rails(-132, 130, 2.6);
  mountsBase(y, (w) => (w === 'us16_50' ? -5.7 : w === 'us40q' ? 2.9 : w === 'us5_38t' ? -2.2 : 0));
  y.tier(-56, 31, 9.6, 8.2, 6.4, 9.4, { ch: 2.5 }); y.tier(-37, 16, 14.2, 14.2, 6.4, 9.4, { ch: 3 }); y.tier(-51, 28, 7.6, 7.2, 9.4, 12.2, { ch: 2 }); y.tier(-26, 6, 11.9, 11.9, 9.4, 12.2, { ch: 2 });
  y.tier(-36, 26, 5.6, 6, 12.2, 15.0, { ch: 2 }); y.tier(-10, 20, 5, 5, 15, 17.6, { ch: 1.6 });
  // Armored conning tower, bridge wings and the tall forward tower.
  g.cyl(23, 0, 9, 21, 2.9, 2.7, p.steel, p.roof, K.STEEL, 1, 24); y.tier(14, 27, 8.2, 5.4, 17.6, 20, { ch: 2.6 }); y.tier(3, 14.5, 4.2, 3.4, 17.6, 25, { ch: 1.2 }); y.tier(4, 13.5, 4.8, 4.2, 25, 25.6, { ch: 1.4, rail: false }); y.coam([[4, -4.8], [13.5, -4.2], [13.5, 4.2], [4, 4.8]], 25.6, 0.9);
  g.cyl(8.4, 0, 25, 32, 2.6, 2.6, p.steel, p.roof, K.STEEL, 0.85, 20); y.director(8.4, 0, 31.4, 35.4, 2.4, 4.1, true);
  y.funnel(-4.2, 12, 28, 4.6, 3.3, 1.2, 1.6); y.funnel(-29.5, 12, 26, 4.6, 3.3, 1.2, 1.6);
  y.mast(1.6, 25, 46, [[36, 5.2], [40, 3]], 0); g.cyl(1.6, 0, 41.5, 41.8, 2.7, 2.7, shade(p.steel, 0.8), shade(p.steel, 1.2), K.GRATE, 1, 24); g.tube([1.6, 0, 41.8], [2.5, 0, 42.6], 0.12, 0.05, p.steel);
  y.mast(-34.6, 14, 38, [[33, 3.6]], 0);
  y.director(18, 0, 20, 25.4, 1.9, 2.4, true); y.director(-49.5, 0, 12.2, 18.6, 1.9, 2.4, true); for (const s of [1, -1]) y.director(-10, s * 8.3, 12.2, 19.6, 1.9, 2.2, true);
  g.cyl(-43.5, 0, 12.2, 21.5, 3.6, 3.6, p.steel, p.roof, K.STEEL, 0.55, 20); y.director(-43.5, 0, 21, 25, 2.2, 4, true);
  for (const s of [1, -1]) { y.light(-3.8, s * 5.2, 21); y.light(-28.5, s * 5.2, 19.5); y.boat(-17, s * 7.8, 12.5, 8.5, 2.4); for (let i = 0; i < 4; i++) y.raft(-41 + i * 2.6, s * 6.4, 12.4); for (let i = 0; i < 3; i++) y.raft(18 + i * 2.6, s * 8.6, 9.6); }
  for (const s of [1, -1]) { g.box(-120.5, s * 6.2, 6.6, 20.5, 1.7, 1.1, p.steel, shade(p.roof, 1.1), K.GRATE, s * 0.06); for (const d of [0.55, -0.55]) g.box(-120.5, s * 6.2 + d, 7.7, 20.5, 0.16, 0.14, p.dark, shade(p.steel, 1.3), K.STEEL, s * 0.06); g.cyl(-120.5, s * 6.2, 6.3, 6.7, 1.9, 1.9, p.steel, p.roof); g.add(kingfisher(hex(0x3d5063), hex(0x9aa3a8)), -118, s * 6.2, 9.8, s * 0.06); }
  g.cyl(-133.3, 0, 6.3, 10.5, 0.7, 0.7, p.steel); g.tube([-133.3, 0, 10.3], [-124.5, 0, 14.6], 0.35, 0.15, shade(p.steel, 1.1), 6); g.tube([-133.3, 0, 7.5], [-126, 0, 13.8], 0.12, 0.12, p.steel, 5);
  y.anchors(98, 124, 1.5, 1.9, 1); y.breakwater(84, 8, 1.4);
  y.clutter(-128, 128, 95, [[59.5, 0, 22], [39, 0, 20], [-64, 0, 22], [-20, 0, 46], [15, 0, 24], [-120, 6, 11], [-120, -6, 11], [111, 0, 9], [-128, 0, 5]]);
  y.flag('USA', -33.6, 35, 3.2);
  return y;
}

function bismarck(c: ShipClass) {
  const p = PAINT.Germany, y = new Yard(c, p, hex(0x94826a), K.TEAK), g = y.g;
  y.hull(hex(0x878e91), hex(0x1b1c1e), hex(0x5a2b27), 0.9, 6, 4); y.rails(-122, 121, 2.5);
  mountsBase(y, (w) => (w === 'de38_52' ? -5.0 : w === 'de15_55' ? -2.4 : w === 'de37' ? 2.0 : 0));
  y.tier(-51, 40, 10.6, 9.6, 5.8, 9.2, { ch: 3, deck: true }); y.tier(-47, 21, 15.2, 14.6, 5.8, 9.2, { ch: 4.5, deck: true });
  y.tier(-45, -11, 6.4, 7.6, 9.2, 12, { ch: 2 }); y.tier(-41, -28, 4.8, 4.8, 12, 14.6, { ch: 1.6 }); y.tier(4, 36, 7.4, 6.6, 9.2, 12.4, { ch: 2.4 }); y.tier(5, 31, 6.4, 5.4, 12.4, 15.6, { ch: 2.2 }); y.tier(7, 28, 5.2, 4.6, 15.6, 18.6, { ch: 1.8 });
  // Tower foremast with admiral's bridge wings, conning tower and domed directors.
  y.tier(8, 19, 3.8, 3.4, 18.6, 26, { ch: 1.4 }); y.tier(17, 20, 11, 11, 18.6, 19, { ch: 0.8, rail: false }); y.tier(9, 18, 4.8, 4.6, 26, 26.5, { ch: 1.4, rail: false }); y.coam([[9, -4.8], [18, -4.6], [18, 4.6], [9, 4.8]], 26.5, 0.9);
  y.director(13.5, 0, 26, 32.4, 2.3, 5.3, true); g.cyl(26, 0, 15, 20.4, 2.7, 2.4, p.steel, p.roof, K.STEEL, 1, 22); y.director(26, 0, 20, 23.6, 1.9, 3.6, true);
  g.cyl(-38, 0, 14.4, 18, 2.4, 2.4, p.steel, p.roof); y.director(-38, 0, 17.6, 21.4, 2.1, 5.2, true);
  for (const s of [1, -1]) { y.director(17, s * 6.7, 12.4, 18, 1.8, 2.3); g.cyl(17, s * 6.7, 18, 19.4, 1.8, 1.8, p.steel, shade(p.roof, 1.3), K.STEEL, 0.4, 18); }
  y.director(-26.5, 0, 14, 19.4, 1.8, 2.2); y.director(-47, 0, 12, 16.4, 1.7, 2.2);
  y.funnel(-2.5, 9.2, 25.4, 5.4, 3.9, 0, 1.5);
  // Hangars either side of the funnel, the athwartships catapult, cranes and boats.
  for (const s of [1, -1]) { y.tier(-9.6, 3.4, 3, 3, 9.2, 14.4, { ch: 0.4, y: 7.4 * s, rail: false }); y.light(-2.5, s * 5.2, 18); y.light(4.6, s * 5.2, 18.6); g.cyl(-10.8, s * 11.4, 9.2, 13, 0.9, 0.9, p.steel); g.tube([-10.8, s * 11.4, 13], [-20.5, s * 9.6, 16], 0.35, 0.15, shade(p.steel, 1.1), 6); y.boat(-15.5, s * 6.4, 13, 11, 2.9); y.boat(-26.5, s * 8.9, 9.8, 9, 2.6); y.boat(3.5, s * 9.6, 14.7, 10, 2.6); for (let i = 0; i < 3; i++) y.raft(30 + i * 2.4, s * 8.2, 9.4); }
  g.box(-13, 0, 9.2, 2.2, 32, 1.1, p.steel, shade(p.roof, 1.1), K.GRATE); for (const d of [0.6, -0.6]) g.box(-13 + d, 0, 10.3, 0.16, 32, 0.12, p.dark, shade(p.steel, 1.3));
  g.add(kingfisher(hex(0x4a5548), hex(0x9fb0b6)), -13, 4, 12.6, Math.PI / 2, 1);
  y.mast(6.6, 18, 44, [[35, 4]], 0); y.mast(-21.8, 12, 47, [[30, 5.4], [37, 3]], 4); g.tube([-21.8, 0, 28], [-31.5, 0, 38], 0.13, 0.09, p.steel, 5);
  y.anchors(94, 112, 1.6, 2.6, 1); y.breakwater(86, 7, 1.2); y.breakwater(98, 4, 0.9);
  y.cross(103.5, 10, K.TEAK); y.cross(-104, 11, K.TEAK);
  y.clutter(-116, 116, 80, [[69, 0, 21], [50, 0, 20], [-57, 0, 20], [-75, 0, 21], [-14, 0, 40], [18, 0, 32], [103, 0, 12], [-104, 0, 9]]);
  y.flag('Germany', -22.8, 40, 3.2);
  return y;
}

function fletcher(c: ShipClass) {
  const p = { ...PAINT.USA, roof: hex(0x687583) }, y = new Yard(c, p, hex(0x75828f), K.DECK), g = y.g;
  y.hull(hex(0x6a7784), hex(0x1a1c1f), hex(0x5c2a25), 0.35, 1.8, 0.4); y.rails(-52, 54, 1.9);
  mountsBase(y, (w) => (w === 'us5_38s' ? -1.75 : w === 'us40t' ? 2.1 : w === 'us20' ? 1.25 : w === 'mk15' ? -1.5 : 0));
  y.tier(-34.5, 33, 2.9, 3.3, 3.0, 5.8, { ch: 0.8 }); y.tier(12, 28, 4.5, 4.2, 3.4, 5.9, { ch: 1.2 }); y.tier(-18, -2.5, 3.5, 3.5, 3, 5.6, { ch: 0.8 });
  y.tier(13.5, 27.4, 3.5, 3.2, 5.8, 8.4, { ch: 1 }); y.tier(15.5, 24.4, 3.1, 2.9, 8.4, 11, { ch: 1 }); y.tier(16.2, 25, 4.3, 3.2, 11, 11.4, { ch: 1.2, rail: false }); y.coam([[16.2, -4.3], [23.4, -4.3], [25, -2.4], [25, 2.4], [23.4, 4.3], [16.2, 4.3]], 11.4, 1); g.cyl(22.2, 0, 11.3, 13.4, 1.3, 1.3, p.steel, p.roof);
  y.director(19.6, 0, 11.4, 16, 1.75, 2.1, true); y.tier(-28.5, -23.4, 2.1, 2.1, 5.8, 8.4, { ch: 0.7 });
  y.funnel(8.8, 5.6, 14.8, 2.1, 1.45, 0.7, 0.9); y.funnel(-5.6, 5.4, 14.2, 2.1, 1.45, 0.7, 0.9);
  y.mast(14.3, 8, 29, [[21, 3.4], [25, 1.8]], 0); g.box(14.3, 0, 26, 0.35, 2.6, 1.5, shade(p.steel, 0.9), shade(p.steel, 1.3), K.GRATE); g.box(14.3, 0, 29, 0.3, 1.1, 0.5, p.steel, shade(p.steel, 1.4));
  for (const s of [1, -1]) { y.light(-3.4, s * 2.3, 9); y.boat(9.6, s * 4.3, 6.3, 7.6, 2.0); y.raft(4.6, s * 3.6, 4.0, 0); y.raft(-15, s * 4.3, 3.2); y.raft(-24.5, s * 3.9, 3.2); y.raft(-34.8, s * 3.7, 3.2); for (let i = 0; i < 3; i++) g.cyl(-6 - i * 1.2, s * 2.7, 5.6, 6.7, 0.32, 0.32, p.steel, shade(p.roof, 1.3)); g.tube([-54.5, s * 1.4, 3.2], [-52.2, s * 1.4, 3.2], 0.45, 0.45, hex(0x8a8d8a), 10); }
  y.anchors(44, 50.5, 0.8, 0.9, 0.55); y.breakwater(42.5, 1.6, 0.8);
  y.clutter(-50, 50, 26, [[37.6, 0, 7], [30, 0, 7], [2.4, 0, 6], [-11.3, 0, 6], [-31, 0, 6], [-39.3, 0, 7], [18, 0, 11], [-20, 0, 7], [47, 0, 3]]);
  y.flag('USA', 13.4, 23, 1.7);
  return y;
}

function typeVII(c: ShipClass) {
  const p = PAINT.uboat, y = new Yard(c, p, hex(0x55524b), K.SLAT), g = y.g;
  y.hull(hex(0x6b7377), hex(0x4b5154), hex(0x2f3335), 0.18, 2.6, 2);
  // Saddle tanks bulging either side of the pressure hull.
  for (const s of [1, -1]) { const n = 24; for (let i = 0; i < n; i++) { const f = (t: number) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1), 2.6)), 0.7), a = i / n, b = (i + 1) / n, X = (t: number) => -21 + 43 * t; g.tube([X(a), s * 1.7, -0.75], [X(b), s * 1.7, -0.75], 0.25 + 1.12 * f(a), 0.25 + 1.12 * f(b), hex(0x5c6467), 10, K.HULL, false); } }
  const tower: P2[] = [[5.2, 0], [4.8, 0.75], [3.4, 1.15], [0.6, 1.25], [-0.2, 1.1]], t = [...tower, ...tower.slice(1).map(([a, b]): P2 => [a, -b]).reverse()];
  g.prism(t, 1.4, 4.6, p.steel, hex(0x4b453b), K.SLAT); y.coam(t, 4.6, 1.15); y.tier(-3.2, 0.2, 1.6, 1.3, 4.2, 4.6, { ch: 0.8, rail: false, kind: K.SLAT, col: hex(0x4b453b) }); g.ring(-1.4, 0, 4.6, 5.5, 1.75, 0.06, shade(p.steel, 1.1), 16, 1.2, 5.08);
  g.tube([2.2, 0, 4.6], [2.2, 0, 7.4], 0.16, 0.1, p.dark, 8); g.tube([1.4, 0.05, 4.6], [1.4, 0.05, 6.6], 0.16, 0.12, p.steel, 8); g.box(3.7, 0, 4.6, 0.5, 0.5, 1.2, p.steel, p.dark); g.cyl(2.9, -0.55, 4.6, 4.75, 0.36, 0.36, p.dark, shade(p.steel, 1.1));
  for (const x of [-22, -13.5, -7, 12, 21]) { g.cyl(x, 0, y.z(x), y.z(x) + 0.12, 0.45, 0.45, p.steel, shade(p.roof, 1.1)); }
  for (const s of [1, -1]) { for (let x = -26; x < 28; x += 9) for (const d of [-0.25, 0.25]) g.cyl(x + d, s * (y.hb(x) - 0.25), y.z(x), y.z(x) + 0.3, 0.1, 0.1, p.dark, p.steel); g.tube([5.5, s * 0.4, 5.6], [32, s * 0.05, 2.7], 0.03, 0.03, p.dark, 4); g.tube([-3, s * 0.9, 5.2], [-32.5, s * 0.05, 1.2], 0.03, 0.03, p.dark, 4); g.prism([[27.5, s * 0.8], [29.5, s * 0.8], [29.2, s * 2.4], [28.1, s * 2.4]], -1.4, -1.2, hex(0x3b4042), hex(0x3b4042)); g.prism([[-29.5, s * 0.4], [-27.5, s * 0.6], [-27.8, s * 2.7], [-29, s * 2.7]], -2.2, -2, hex(0x3b4042), hex(0x3b4042)); }
  g.tube([31, 0, 2.3], [33.2, 0, 3.3], 0.06, 0.06, p.dark, 5); y.flag('Germany', -3.2, 6.6, 0.8);
  return y;
}

export interface HullModel { geo: Geo; paint: string; funnels: V3[] }
const BUILD: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  iowa: { f: iowa, paint: 'USA', funnels: [[-5.4, 0, 28.5], [-30.7, 0, 26.5]] }, bismarck: { f: bismarck, paint: 'Germany', funnels: [[-2.5, 0, 26]] },
  fletcher: { f: fletcher, paint: 'USA', funnels: [[8.1, 0, 15], [-6.3, 0, 14.4]] }, typeVII: { f: typeVII, paint: 'uboat', funnels: [[-30, 0, 0.4]] },
};
export const buildHull = (c: ShipClass): HullModel => { const b = BUILD[c.id]; return { geo: b.f(c).g, paint: b.paint, funnels: b.funnels }; };
