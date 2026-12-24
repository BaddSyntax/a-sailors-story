import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { decksIn, openRail, trim } from './fittings.ts';
import { PAINT } from './mounts.ts';
import { headOf } from './directors.ts';
import type { Head } from './directors.ts';
import type { Paint } from './mounts.ts';
import { hullAt } from '../sim/ships.ts';
import type { SailLine } from './boatwaves.ts';
import { gearModel } from './gearkit.ts';
import { GEARS } from '../sim/gear.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Rng } from '../sim/math.ts';
import { FLAGS } from './flags.ts';

/** A part that turns: a search aerial going round, or a director that follows its target. */
export interface Spin { x: number; y: number; z: number; g: Geo; kind: 'search' | 'track' | 'prop' | 'cat' | 'crane' | /** goes round with the turret it stands on */ 'ride'; on?: number; rate: number; /** catapult: length. Crane: reach, and height of the tip above the pivot */ l?: number; up?: number; /** way it looks as built, and where it rests, rad from the bow */ face: number; rest: number; /** set from the catalogue, and its tipping part */ gear?: string; tip?: Head }

/** Kit of ship fittings shared by every class, so new ships are mostly a list of parts. */
export class Yard {
  /** drawn with every aerial she carried: nothing is added at the masthead */ exact = false;
  g = new Geo(); r: Rng; c: ShipClass; p: Paint; deckKind: number; deck: V3; /** optional deck colour along the ship */ deckAt?: (x: number) => [V3, number]; hullKind = K.HULL as number; spins: Spin[] = []; /** catalogue gear aboard */ fitted: { id: string; x: number; y: number; z: number }[] = []; /** deck breaks to keep sharp, m from amidships */ steps: number[] = []; /** hollow of the bow sections as built */ flareB = 1; /** reversed bow whose foot, not its deck, ends at the stated length */ tuck = false; /** submarines: where the sea breaks on the tower */ sail?: SailLine; /** key of the paint scheme */ paint: string;
  constructor(c: ShipClass, p: Paint, deck: V3, deckKind: number) { this.c = c; this.p = p; this.deck = deck; this.deckKind = deckKind; this.r = new Rng(c.L * 1000); this.paint = Object.keys(PAINT).find((k) => PAINT[k] === p) ?? 'USA'; }
  /** half breadth of the drawn bottom at a height below the water, where the hull was not drawn to the common form */ bilgeY?: (x: number, z: number) => number;
  z(x: number) { return hullAt(this.c, x).z; }
  hb(x: number) { return hullAt(this.c, x).hb; }
  /** half-beam at the waterline */ wl(x: number) { return hullAt(this.c, x, true).hb; }
  /** how far the stem slopes back, m */ rakeB = 4; /** shape of a stem with a rounded nose: 1 is straight, more is hollow */ stem = 2.4;
  /** Depth of the hull below water: full amidships, cut away aft to clear the propellers. */
  keel(x: number) { const c = this.c, ak = c.type === 'AK', u = Math.max(0, Math.min(1, (-x / c.L - (ak ? 0.44 : 0.3)) / (ak ? 0.06 : 0.2))); return c.T * (1 - 0.74 * Math.pow(u, 1.5)); }

  /** `flare` above 1 hollows the bow sections; `nose` [length, half width] rounds the deck off at the stem. */
  hull(side: V3, boot: V3, bottom: V3, margin = 0.7, rakeBow = 4, rakeStern = 2, flare = 1, nose?: [number, number]) {
    const { c, g } = this; let N = 96; this.rakeB = rakeBow; const st: { x: number; d: number; w: number; z: number }[] = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, t = u < 0.12 ? u * u / 0.12 * 0.5 + u * 0.5 : u > 0.88 ? 1 - ((1 - u) * (1 - u) / 0.12 * 0.5 + (1 - u) * 0.5) : u, x = (t - 0.5) * c.L * 0.99999;
      const a = hullAt(c, x), b = hullAt(c, x, true); st.push({ x, d: Math.max(0.03, a.hb), w: Math.max(0.0, b.hb), z: a.z });
    }
    this.flareB = flare; if (this.steps.length) { for (const q of this.steps) for (const x of [q - 0.26, q + 0.26]) { const h = hullAt(c, x); st.push({ x, d: h.hb, w: hullAt(c, x, true).hb, z: h.z }); } st.sort((a, b) => a.x - b.x); N = st.length - 1; }
    // Smooth the piecewise-linear stations so the outline reads as a fair curve.
    for (let k = 0; k < 5; k++) for (const f of ['d', 'w', 'z'] as const) { const o = st.map((s) => s[f]); for (let i = 1; i < N; i++) if (!this.steps.length || f !== 'z' || Math.abs(o[i + 1] - o[i - 1]) < 0.7) st[i][f] = (o[i - 1] + 2 * o[i] + o[i + 1]) / 4; }
    const T = c.T;
    if (nose) {
      const [nl, nw] = nose, x0 = c.L / 2 - nl, end = st[N], k0 = st.findIndex((s) => s.x > x0), base = st[k0 - 1], keep = st.slice(0, k0); st.length = 0; st.push(...keep);
      for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI / 2, f = Math.sin(a), x = x0 + nl * f * 0.9999, u = (x - base.x) / (end.x - base.x); st.push({ x, d: Math.max(0.03, nw * Math.pow(Math.cos(a), 0.8)), w: base.w * (1 - u), z: base.z + (end.z - base.z) * u }); }
      for (let k = k0 - 5; k < k0; k++) { const t = (k - (k0 - 6)) / 6; st[k].d = st[k].d * (1 - t) + Math.max(st[k].d, nw) * t; } N = st.length - 1;
    }
    const rings: V3[][][] = [[], []];
    for (let i = 0; i < N; i++) {
      const a = st[i], b = st[i + 1], full = (s: typeof a) => s.w * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s.x / c.L) * 2, 4)), 0.8);
      for (const s of [1, -1]) {
        const q = (A: V3, B: V3, C: V3, D: V3, col: V3, k: number) => (s > 0 ? g.quad(A, B, C, D, col, k) : g.quad(D, C, B, A, col, k));
        // Stem and stern slope in below the deck edge; the forefoot is cut away further down.
        const X = (o: typeof a, z: number) => { const e = 1 - z / o.z, u = Math.max(0, o.x / c.L * 2 - 0.72) / 0.28, v = Math.max(0, -o.x / c.L * 2 - 0.78) / 0.22, ds = nose ? (z < 0 ? 1 : 1 - Math.pow(z / o.z, this.stem)) : z < 0 ? 1 + 0.5 * (-z / T) : e, dn = z < 0 ? 1 + 0.5 * (-z / T) : e; return o.x - rakeBow * (this.tuck ? ds - 1.5 : ds) * u * u + rakeStern * dn * (z < 0 ? 1.8 : 1) * v * v; };
        const fl = 1 + (flare - 1) * Math.min(1, Math.max(0, (a.x / c.L - 0.08) / 0.2)), up = (o: typeof a, h: number): V3 => { const z = 0.5 + (o.z - 0.5) * h; return [X(o, z), s * (o.w + (o.d - o.w) * Math.pow(0.06 + 0.94 * h, fl)), z]; };
        const ring = (o: typeof a): V3[] => { const p = (y: number, z: number): V3 => [X(o, z), y, z]; const D = Math.max(0.6, this.keel(o.x)); return [p(0, -D), p(s * full(o) * 0.82, -D * 0.96), p(s * (full(o) * 0.5 + o.w * 0.5), -D * 0.45), p(s * o.w, -0.4), up(o, 0), up(o, 0.25), up(o, 0.5), up(o, 0.75), up(o, 1)]; };
        rings[s > 0 ? 0 : 1].push(ring(a)); if (i === N - 1) rings[s > 0 ? 0 : 1].push(ring(b));
        // Deck: planked centre with a painted steel waterway along the edge.
        const ma = Math.max(0, a.d - margin), mb = Math.max(0, b.d - margin);
        const [dc, dk] = this.deckAt?.((a.x + b.x) / 2) ?? [this.deck, this.deckKind];
        const ax = this.tuck ? X(a, a.z) : a.x, bx = this.tuck ? X(b, b.z) : b.x; q([ax, 0, a.z], [bx, 0, b.z], [bx, s * mb, b.z], [ax, s * ma, a.z], dc, dk);
        q([ax, s * ma, a.z], [bx, s * mb, b.z], [bx, s * b.d, b.z], [ax, s * a.d, a.z], shade(this.p.roof, 0.85), K.DECK);
        g.tube([ax, s * (a.d - 0.06), a.z + 0.05], [bx, s * (b.d - 0.06), b.z + 0.05], 0.07, 0.07, shade(side, 1.25), 4, K.STEEL, false);
      }
    }
    for (const r of rings) g.skin(r, (_, k) => (k < 3 ? bottom : k === 3 ? boot : side), this.hullKind, false);
    const t = st[0]; if (t.d > 0.5) for (const s of [1, -1]) { const A: V3 = [t.x, 0, t.z], B: V3 = [t.x, s * t.d, t.z], C: V3 = [t.x + rakeStern, s * t.w, 0], D: V3 = [t.x + rakeStern, 0, 0]; if (s > 0) g.quad(D, A, B, C, side, this.hullKind); else g.quad(C, B, A, D, side, this.hullKind); }
  }
  rails(x0: number, x1: number, step = 2.4) {
    for (const s of [1, -1]) for (let x = x0; x < x1; x += step) { const y = s * (this.hb(x) - 0.15), z = this.z(x), x2 = Math.min(x1, x + step); this.g.tube([x, y, z], [x, y, z + 1.05], 0.045, 0.045, shade(this.p.steel, 1.15), 4); this.g.tube([x, y, z + 1.05], [x2, s * (this.hb(x2) - 0.15), this.z(x2) + 1.05], 0.035, 0.035, shade(this.p.steel, 1.2), 4, K.STEEL, false); }
  }
  /** Superstructure tier with chamfered corners; hw may differ fore and aft. */
  tier(x0: number, x1: number, h0: number, h1: number, z0: number, z1: number, o: { ch?: number; deck?: boolean; y?: number; both?: boolean; rail?: boolean; kind?: number; col?: V3 } = {}) {
    const ch = o.ch ?? 1, y = o.y ?? 0, late = this.c.year >= 1950, red = this.c.nation === 'USSR' || this.c.nation === 'Russia', roof = o.col ?? (o.deck ? this.deck : !late ? this.p.roof : red ? hex(0x60463d) : shade(this.p.roof, 0.72)), kd = o.kind ?? (o.deck ? this.deckKind : K.DECK);
    for (const s of o.both ? [1, -1] : [1]) {
      const pts: P2[] = [[x0 + ch, -h0], [x1 - ch, -h1], [x1, -h1 + ch], [x1, h1 - ch], [x1 - ch, h1], [x0 + ch, h0], [x0, h0 - ch], [x0, -h0 + ch]].map(([a, b]): P2 => [a, b + y * s]);
      this.g.prism(pts, z0, z1, this.p.steel, roof, kd);
      if (o.rail !== false && z1 - z0 > 1.5) { if (late) openRail(this, pts, z1); else this.coam(pts, z1, 0.75); }
      if (z1 - z0 > 1.9) trim(this, pts, z0, z1, { ports: late, step: late ? 2.7 : 4.6 }); if (late) continue;
      // Portholes and doors along the sides.
      for (let x = x0 + 1.6; x < x1 - 1.4; x += 2.3) { const f = (x - x0) / (x1 - x0), h = h0 + (h1 - h0) * f; const D = decksIn(z1 - z0), dh = (z1 - z0) / D; for (const q of [1, -1]) for (let d = 0; d < D; d++) this.g.box(x, s * y + q * (h + 0.01), z0 + d * dh + Math.min(1.5, dh * 0.55), 0.35, 0.04, 0.35, this.p.dark, this.p.dark, K.DARK); }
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
    const { p } = this; this.g.cyl(x, y, z0, z1 - r * 0.9, r * 0.8, r * 0.8, p.steel, p.roof);
    this.turn('track', x, y, z1, r, () => { const { g } = this; g.cyl(x, y, z1 - r * 0.9, z1, r, r, p.steel, shade(p.roof, 1.1), K.STEEL, 0.86);
    g.tube([x, y - arm, z1 - r * 0.45], [x, y + arm, z1 - r * 0.45], 0.36, 0.36, shade(p.steel, 1.05), 8); for (const s of [1, -1]) g.box(x + 0.05, y + s * arm, z1 - r * 0.45 - 0.45, 0.95, 0.5, 0.9, p.steel, shade(p.roof, 0.9));
    if (dish) { g.box(x + r * 0.35, y, z1, 0.4, r * 1.7, 1.2, shade(p.steel, 0.8), shade(p.steel, 1.2), K.GRATE); }
    g.cyl(x - r * 0.25, y, z1, z1 + 0.25, 0.4, 0.4, p.steel, shade(p.roof, 0.7)); }, 0, x < -8 && this.c.type !== 'CV' ? Math.PI : 0);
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
  /** The Iowa class forecastle: bare steel ahead of the windlasses, chains, hawsepipes and a rounded, railed stem. */
  iowaBow(modern: boolean) {
    const { g, p } = this, tip = this.c.L / 2, rust = hex(0x3a3330), lite = shade(p.steel, 1.2); this.anchors(107, 129.5, 1.9, 1.25, 1.0);
    for (const s of [1, -1]) {
      g.box(103.5, s * 2, this.z(103.5), 2.6, 1.7, 0.9, p.steel, shade(p.roof, 1.15)); g.cyl(113, s * 3.4, this.z(113), this.z(113) + 0.7, 0.35, 0.35, p.steel, lite); g.cyl(120, s * 2.6, this.z(120), this.z(120) + 0.5, 0.3, 0.3, p.dark, lite);
      g.tube([126.4, s * 1.5, 8.9], [127.7, s * 2.62, 8.4], 0.85, 0.95, p.steel, 14); g.tube([127.5, s * 2.5, 8.45], [127.8, s * 2.7, 8.37], 0.62, 0.62, p.dark, 12, K.DARK); g.box(127.7, s * 2.95, 6.7, 0.35, 0.35, 1.7, rust); g.box(127.7, s * 2.85, 6.3, 2.2, 0.5, 0.55, rust, shade(rust, 1.4)); for (const d of [-0.9, 0.9]) g.box(127.7 + d, s * 2.95, 6.7, 0.35, 0.5, 1.0, rust, shade(rust, 1.4));
      let a: V3 | null = null; for (let i = 0; i <= 8; i++) { const t = (i / 8) * Math.PI / 2, x = tip - 3.2 + 3.05 * Math.sin(t), y = s * 2.45 * Math.pow(Math.cos(t), 0.8), z = this.z(x), b: V3 = [x, y, z + 1.05]; g.tube([x, y, z], b, 0.045, 0.045, lite, 4); if (a) { g.tube(a, b, 0.035, 0.035, lite, 4, K.STEEL, false); if (modern) g.quad([a[0], a[1], a[2] - 1.05], [x, y, z], b, a, p.steel, K.STEEL); } a = b; }
    }
    g.tube([tip - 1.2, 0, 10.7], [tip + 0.12, 0, 10.75], 0.42, 0.5, p.steel, 14); g.tube([tip + 0.1, 0, 10.75], [tip + 0.14, 0, 10.75], 0.3, 0.3, p.dark, 12, K.DARK); g.tube([tip - 2.2, 0, 11.2], [tip - 1.7, 0, 16.5], 0.07, 0.04, lite, 5);
    for (let i = -7; i < 7; i++) { const q = (j: number, r: number): P2 => { const a = (j / 7) * 0.62; return [59 + Math.cos(a) * r, Math.sin(a) * r]; }, a = q(i, 21), b = q(i + 1, 21); g.prism([a, b, q(i + 1, 21.25), q(i, 21.25)], this.z(76) - 0.4, this.z(79) + 1.35, p.steel, lite); }
    g.box(116, 0, this.z(116), 1.8, 1.4, 0.35, p.steel, shade(p.roof, 1.2));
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
  /** Build a part in place, but on its own turntable at (x, y). Aerials sharing a mast share the turntable. */
  turn(kind: Spin['kind'], x: number, y: number, z: number, w: number, f: () => void, face = 0, rest = face) {
    const g = this.g, t = new Geo(); this.g = t; f(); this.g = g; let s = this.spins.find((q) => q.kind === kind && kind === 'search' && Math.abs(q.x - x) < 1.6 && Math.abs(q.y - y) < 0.5 && Math.abs(q.z - z) < 1.5);
    if (!s) this.spins.push((s = { x, y, z, g: new Geo(), kind, rate: w > 6 ? 0.75 : w > 3 ? 1.2 : 2, face, rest })); s.g.add(t, -s.x, -s.y, -s.z);
  }
  /** Fit a radar, director or other electronics from the catalogue in sim/gear.ts, standing on (x, y, z). `face` is where it looks at rest, rad from the bow, to port. */
  fit(id: string, x: number, y: number, z: number, face = 0) {
    const m = gearModel(id, this.paint), d = GEARS[id]; this.fitted.push({ id, x, y, z }); this.g.add(m.base, x, y, z, face);
    if (m.top) { const g = new Geo(); g.add(m.top); const track = d.move === 'track'; this.spins.push({ gear: id, tip: track ? headOf(id, m) ?? undefined : undefined, x, y, z: z + m.tz, g, kind: d.move === 'spin' ? 'search' : 'track', rate: d.w > 6 ? 0.75 : d.w > 3 ? 1.2 : 2, face: 0, rest: face }); }
  }
  /** Run a few build steps shifted sideways, for islands and other off-centre structures. */
  offset(dy: number, f: () => void) { const g = this.g, t = new Geo(), n = this.spins.length, f0 = this.fitted.length; this.g = t; f(); this.g = g; g.add(t, 0, dy, 0); for (const s of this.spins.slice(n)) s.y += dy; for (const q of this.fitted.slice(f0)) q.y += dy; }
  catapult(x: number, y: number, z: number, l: number, rot: number) { const { p } = this, g = new Geo(); this.g.cyl(x, y, z - 0.6, z, 1.6, 1.6, p.steel, p.roof); g.box(0, 0, 0, l, 1.7, 1, p.steel, shade(p.roof, 1.1), K.GRATE); for (const d of [0.55, -0.55]) g.box(0, d, 1, l, 0.16, 0.13, p.dark, shade(p.steel, 1.3), K.STEEL); this.spins.push({ x, y, z, g, kind: 'cat', rate: 0, face: 0, rest: rot, l }); }
  crane(x: number, y: number, z: number, h: number, tx: number, ty: number, tz: number) { const { g, p } = this; g.cyl(x, y, z, z + h, 0.7, 0.7, p.steel, p.roof); const l = Math.hypot(tx - x, ty - y), up = tz - z - h * 0.8, b = new Geo(); b.tube([0, 0, 0], [l, 0, up], 0.32, 0.14, shade(p.steel, 1.12), 6); b.tube([0, 0, h * 0.2], [l, 0, up], 0.05, 0.05, p.dark, 4); this.spins.push({ x, y, z: z + h * 0.8, g: b, kind: 'crane', rate: 0, face: 0, rest: Math.atan2(ty - y, tx - x), l, up }); }
  /** Cargo hatch with coaming and tarpaulin. */
  hatch(x: number, z: number, l: number, w: number) { const { g, p } = this; g.box(x, 0, z, l, w, 1, p.steel, shade(p.steel, 1.15)); g.box(x, 0, z + 1, l - 0.4, w - 0.4, 0.14, p.dark, hex(0x6f6a58), K.CANVAS); for (let i = 1; i < 5; i++) g.box(x - l / 2 + (l * i) / 5, 0, z + 1.14, 0.14, w - 0.4, 0.05, p.dark, hex(0x4d493d)); for (const s of [1, -1]) g.box(x, s * (w / 2 - 0.5), z + 1.14, l - 0.5, 0.12, 0.06, p.dark, hex(0x4d493d)); }
  /** Mast or king-post pair with cargo booms lowered over the hatches fore and aft. */
  derricks(x: number, z: number, h: number, yp: number, reach: number[]) { const { g, p } = this, m = shade(p.steel, 1.05); for (const s of yp ? [1, -1] : [0]) g.tube([x, s * yp, z], [x, s * yp, z + h], 0.42, 0.26, m, 8); if (yp) g.tube([x, -yp, z + h * 0.92], [x, yp, z + h * 0.92], 0.24, 0.24, m, 6); g.box(x, 0, z, 2.2, Math.max(4, yp * 2 + 1.6), 1.8, p.steel, p.roof); for (const r of reach) for (const s of [1, -1]) { g.tube([x + Math.sign(r) * 0.9, s * Math.max(1.4, yp), z + 2], [x + r, s * 1.9, z + 3.6], 0.2, 0.13, shade(m, 1.12), 6); g.tube([x, s * yp, z + h * 0.95], [x + r * 0.9, s * 1.9, z + 3.7], 0.035, 0.035, p.dark, 4, K.STEEL, false); } }
  /** Quads of thin rope and winch clutter beside the hatches. */
  winches(x: number, z: number, y: number) { const { g, p } = this; for (const s of [1, -1]) { g.box(x, s * y, z, 1.3, 1.5, 0.5, p.steel, shade(p.roof, 0.9)); g.tube([x, s * y - 0.8, z + 0.8], [x, s * y + 0.8, z + 0.8], 0.36, 0.36, hex(0x4a3a30), 8); } }
  /** Balkenkreuz recognition marking painted on the deck. */
  cross(x: number, size: number, kind: number) { const z = Math.max(this.z(x - size / 2), this.z(x + size / 2)) + 0.05, w = hex(0xc9c7bd), b = hex(0x1c1c1c); const bar = (l: number, t: number, col: V3, dz: number) => { this.g.box(x, 0, z + dz, l, t, 0.02, col, col, kind); this.g.box(x, 0, z + dz, t, l, 0.021, col, col, kind); }; bar(size, size * 0.34, w, 0); bar(size, size * 0.2, b, 0.03); }
  flag(nation: string, x: number, z: number, s: number) {
    const g = this.g, q = (a: number, b: number, l: number, h: number, col: V3, d: number) => { const f = (u: number, v: number): V3 => [x - 0.2 - u * s, (v - 0.5) * s * 0.45 + d, z + (v - 0.5) * s * 0.42 + d]; g.quad(f(a + l, b), f(a, b), f(a, b + h), f(a + l, b + h), col, K.CANVAS); g.quad(f(a + l, b + h), f(a, b + h), f(a, b), f(a + l, b), col, K.CANVAS); };
    g.tube([x, 0, z - s * 1.4], [x, 0, z + s * 0.4], 0.07, 0.05, this.p.steel, 5);
    const old = FLAGS[nation + (this.c.year < 1918 ? '-old' : this.c.year < 1950 ? '-mid' : '')] ?? FLAGS[nation]; if (old) { old.forEach(([a, b, l, h, c], i) => q(a * 1.6, b, l * 1.6, h, hex(c), i * 0.012)); return; }
    if (nation === 'China') { q(0, 0, 1.6, 1, hex(0xb8262a), 0); q(0, 0, 1.6, 0.4, hex(0xd6d4cb), 0.02); q(0, 0.1, 1.6, 0.1, hex(0x2f5a9a), 0.03); q(0.16, 0.62, 0.22, 0.22, hex(0xe0b83a), 0.03); }
    else if (nation === 'Netherlands') { q(0, 0.67, 1.6, 0.33, hex(0xa82a2c), 0); q(0, 0.33, 1.6, 0.34, hex(0xd8d6cc), 0); q(0, 0, 1.6, 0.33, hex(0x264a86), 0); }
    else if (nation === 'Russia') { q(0, 0, 1.6, 1, hex(0xd8d6cc), 0); for (let i = 0; i < 9; i++) { q(0.02 + i * 0.172, i * 0.108, 0.18, 0.12, hex(0x2b4f95), 0.02); q(0.02 + i * 0.172, 0.88 - i * 0.108, 0.18, 0.12, hex(0x2b4f95), 0.02); } }
    else if (nation === 'USA') { for (let i = 0; i < 7; i++) q(0, i / 7, 1.6, 1 / 7, i % 2 ? hex(0xd8d4c8) : hex(0x9c2a2e), 0); q(0, 0.46, 0.65, 0.54, hex(0x25345e), 0.02); }
    else if (nation === 'Britain') { const w = hex(0xd8d4c8), r = hex(0xa32a2c), u = hex(0x26345f); q(0, 0, 1.6, 1, w, 0); q(0, 0.42, 1.6, 0.16, r, 0.02); q(0.72, 0, 0.16, 1, r, 0.02); q(0, 0.58, 0.72, 0.42, u, 0.02); q(0, 0.74, 0.72, 0.1, w, 0.03); q(0.31, 0.58, 0.1, 0.42, w, 0.03); q(0, 0.765, 0.72, 0.05, r, 0.04); q(0.335, 0.58, 0.05, 0.42, r, 0.04); }
    else if (nation === 'USSR') { q(0, 0, 1.6, 1, hex(0xd6d4cb), 0); q(0, 0, 1.6, 0.2, hex(0x5b86ad), 0.02); q(0.2, 0.42, 0.34, 0.36, hex(0xa8262a), 0.02); q(0.92, 0.4, 0.34, 0.4, hex(0xa8262a), 0.02); }
    else if (nation === 'Japan') { const r = hex(0xb02a28); q(0, 0, 1.6, 1, hex(0xdcd8cc), 0); q(0.5, 0.3, 0.5, 0.4, r, 0.02); q(0.58, 0.2, 0.34, 0.6, r, 0.02); q(0, 0.45, 1.6, 0.1, r, 0.02); q(0.71, 0, 0.09, 1, r, 0.02); }
    else if (nation === 'Germany' && this.c.year > 1950) { q(0, 0, 1.6, 1, hex(0xc9a23a), 0); q(0, 0.34, 1.6, 0.33, hex(0xa3262a), 0.02); q(0, 0.67, 1.6, 0.33, hex(0x191919), 0.02); }
    else { q(0, 0, 1.6, 1, hex(0xd9d6cb), 0); q(0, 0.41, 1.6, 0.18, hex(0x191919), 0.02); q(0.52, 0, 0.18, 1, hex(0x191919), 0.02); q(0.49, 0.33, 0.24, 0.34, hex(0x191919), 0.03); }
  }
}

export function mountsBase(y: Yard, tubs: (w: string) => number) {
  // Everything a mount stands on: barbettes and splinter tubs.
  for (const m of y.c.mounts) {
    if (m.z < 0) continue; const dz = y.z(m.x), t = tubs(m.w);
    if (t > 0) y.tub(m.x, m.y, Math.min(m.z - 0.3, dz), m.z, t);
    else if (t < 0) y.g.cyl(m.x, m.y, Math.min(dz - 0.5, m.z - 0.4), m.z, -t, -t, y.p.steel, y.p.roof, K.STEEL, 1, 28);
  }
}

