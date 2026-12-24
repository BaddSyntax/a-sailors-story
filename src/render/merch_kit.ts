import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { openRail, platform } from './fittings.ts';
import type { Yard } from './yard.ts';
import { BOX } from '../sim/cargo.ts';
import type { CargoPart } from '../sim/cargo.ts';
import type { Plan, Solid } from '../sim/shipplan.ts';
import type { HullForm } from '../sim/hullform.ts';

/* Fittings of merchant and supply ships: cabin blocks, hatches, containers, cranes, tank decks, gas domes, replenishment
   stations, ramps and lifeboats. The plans name them as parts of kind 'q'; how much room each takes is in sim/cargo.ts. */

const coat = (steel: number, roof: number) => ({ steel: hex(steel), roof: hex(roof), dark: hex(0x1b1a18) });
/** Upper works of merchant ships: white, buff, and the greys of ships taken up in war. */
for (const [k, v] of Object.entries({ merchant: coat(0xcfcfc8, 0xa9aba6), buff: coat(0xb79a68, 0x9a8259), haze: coat(0x8f979b, 0x6d757a), wargrey: coat(0x757d80, 0x626a6d) })) if (!PAINT[k]) PAINT[k] = v;

interface Sided extends Yard { skinY(x: number, z: number): [number, number] }
const PANE = hex(0x223440), GLOW = hex(0x3b5563), BLACK = hex(0x141617), ORANGE = hex(0xb8481c), DECKBOX = [0x7f2f28, 0x2b4a73, 0x8c8c86, 0x3a5b45, 0xa3562a, 0x5b3a33, 0x23626b, 0xb08a34, 0x6e2d3f, 0x44525e].map(hex);
const two = (f: (s: number) => void) => { f(1); f(-1); };
/** The same figure every time for the same place. */
const pick = (a: number, b: number, c = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
/** A light rail round an outline: one bar and few posts, for decks a hundred metres long. */
function rail(y: Yard, pts: P2[], z: number) { let l = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; l += Math.hypot(a[0] - b[0], a[1] - b[1]); }); if (l < 90) { openRail(y, pts, z); return; } const c = shade(y.p.steel, 1.1); pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], w = Math.hypot(a[0] - b[0], a[1] - b[1]); if (w < 0.1) return; for (const h of [0.6, 1.1]) y.g.tube([a[0], a[1], z + h], [b[0], b[1], z + h], 0.035, 0.035, c, 3, K.STEEL, false); const n = Math.round(w / 3.2); for (let j = 0; j < n; j++) { const t = j / n, X = a[0] + (b[0] - a[0]) * t, Y = a[1] + (b[1] - a[1]) * t; y.g.tube([X, Y, z], [X, Y, z + 1.1], 0.04, 0.04, c, 3, K.STEEL, false); } }); }
/** A flat piece on a wall from (ax, ay) to (bx, by), outward of it. */
function plate(y: Yard, a: P2, b: P2, u0: number, u1: number, z0: number, z1: number, out: number, col: V3, kind: number) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = dy / l, ny = -dx / l, P = (u: number, z: number): V3 => [a[0] + (dx * u) / l + nx * out, a[1] + (dy * u) / l + ny * out, z]; y.g.quad(P(u0, z0), P(u1, z0), P(u1, z1), P(u0, z1), col, kind); }
/** Outline of a house, counter-clockwise, with round ends where asked. */
function outline(s: Solid, r?: 1 | 2): P2[] {
  const o: P2[] = [], l = s.x1 - s.x0, arc = (x: number, w: number, d: number) => { const R = Math.min(w * 0.8, l * 0.4), n = 8; for (let i = 0; i <= n; i++) { const t = -Math.PI / 2 + (Math.PI * i) / n; o.push([x + d * (Math.cos(t) * R - R), s.y + d * Math.sin(t) * w]); } };
  if (r) arc(s.x1, s.h1, 1); else o.push([s.x1, s.y - s.h1], [s.x1, s.y + s.h1]); if (r === 2) arc(s.x0, s.h0, -1); else o.push([s.x0, s.y + s.h0], [s.x0, s.y - s.h0]); return o;
}
function house(y: Yard, s: Solid, o: NonNullable<CargoPart[4]>, last: boolean) {
  const { g, p } = y, pts = outline(s, o.r), h0 = o.h ?? 2.7, n = Math.max(1, Math.round((s.z1 - s.z0) / h0)), h = (s.z1 - s.z0) / n, look = o.look ?? 'win', col = o.col !== undefined ? hex(o.col) : p.steel, wall = shade(col, 1);
  let foot = s.z0; for (const [x, yy] of pts) { const u = y.z(x); if (Math.abs(yy) < y.hb(x) + 0.5 && u < foot && foot - u < 1.8) foot = u - 0.05; }
  g.prism(pts, foot, s.z1, wall, o.deck ? y.deck : p.roof, K.DECK);
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], w = Math.hypot(a[0] - b[0], a[1] - b[1]); if (w < 0.6) continue; const side = Math.abs(a[0] - b[0]) > w * 0.8;
    for (let k = 0; k < n; k++) { const z = s.z0 + h * k; if (k) plate(y, a, b, 0, w, z - 0.1, z + 0.06, 0.07, shade(col, 1.08), K.STEEL);
      if (look === 'bare') { if (k === 0 && w > 5) plate(y, a, b, w * 0.4, w * 0.4 + 0.9, z + 0.15, z + 2, 0.05, shade(col, 0.72), K.STEEL); continue; }
      if (look !== 'win' && side) { const step = look === 'prom' ? 3.4 : 3, m = Math.max(1, Math.floor(w / step)), e = w / m; for (let j = 0; j < m; j++) { const u = e * j + e * 0.07, v = e * (j + 1) - e * 0.07; if (look === 'prom') plate(y, a, b, u, v, z + h * 0.36, z + h * 0.86, 0.05, shade(PANE, 0.6), K.DARK); else { plate(y, a, b, u, v, z + 0.15, z + h * 0.88, 0.05, shade(PANE, 0.75), K.DARK); plate(y, a, b, u, v, z + 0.12, z + h * 0.42, 0.09, GLOW, K.GLASS); } } continue; }
      const m = Math.max(1, Math.floor(w / 2.4)), e = w / m; for (let j = 0; j < m; j++) { const c = e * (j + 0.5), d = (j * 3 + k * 5 + i) % 11 === 4 && side; if (d) plate(y, a, b, c - 0.42, c + 0.42, z + 0.15, z + 2, 0.05, shade(col, 0.72), K.STEEL); else plate(y, a, b, c - 0.34, c + 0.34, z + h * 0.44, z + h * 0.72, 0.05, PANE, K.GLASS); }
    }
  }
  if (last) rail(y, pts, s.z1);
}
/** Wheelhouse with a band of windows, wings out to the ship's side, compass platform above. */
function wheelhouse(y: Yard, s: Solid, o: NonNullable<CargoPart[4]>, B: number) {
  const { g, p } = y, W = Math.max(s.h1, (o.wing ?? 1) * B), z = s.z0, x1 = s.x1, wx = Math.min(4.2, (s.x1 - s.x0) * 0.6), col = o.col !== undefined ? hex(o.col) : p.steel, h = s.z1 - z, body: P2[] = o.open ? outline(s, o.r) : [[s.x0, -s.h0], [x1 - wx, -s.h1], [x1 - wx, -W], [x1 - 0.4, -W], [x1, -W + 1], [x1, W - 1], [x1 - 0.4, W], [x1 - wx, W], [x1 - wx, s.h1], [s.x0, s.h0]];
  if (o.open || W > s.h1 + 0.5) { const f: P2[] = [[x1 - wx, -W], [x1 + 0.3, -W], [x1 + 0.3, W], [x1 - wx, W]]; g.prism(f, z - 0.28, z, col, p.roof, K.DECK); g.quad([f[3][0], f[3][1], z - 0.28], [f[2][0], f[2][1], z - 0.28], [f[1][0], f[1][1], z - 0.28], [f[0][0], f[0][1], z - 0.28], shade(col, 0.7), K.STEEL); two((q) => { if (W - s.h1 > 2.5) g.tube([x1 - wx * 0.5, q * (W - 0.8), z - 0.2], [x1 - wx * 0.5, q * (s.h1 - 0.1), z - 3.4], 0.14, 0.14, col, 5); }); if (o.open) y.coam(f, z, 1.05); }
  g.prism(body, z, s.z1, col, p.roof, K.DECK); const n = body.length; for (let i = 0; i < n; i++) { const a = body[i], b = body[(i + 1) % n], w = Math.hypot(a[0] - b[0], a[1] - b[1]); if (w < 0.7) continue; const back = b[0] <= s.x0 + 0.1 && a[0] <= s.x0 + 0.1, m = Math.max(1, Math.round(w / 1.35)); if (back) continue; for (let j = 0; j < m; j++) plate(y, a, b, (w * (j + 0.08)) / m, (w * (j + 0.92)) / m, z + h * 0.42, z + h * 0.78, 0.05, PANE, K.GLASS); }
  rail(y, body, s.z1); g.box((s.x0 + x1) / 2, 0, s.z1, 0.6, 0.6, 1.2, p.steel, p.dark); y.light((s.x0 + x1) / 2 + 0.5, s.h0 * 0.6, s.z1);
}
/** Covered lifeboat in its falls. */
function shutBoat(y: Yard, x: number, Y: number, z: number, l: number) { const g = y.g, w = l * 0.36, s = Math.sign(Y) || 1, o = (k: number, m: number): P2[] => [[-0.5, -0.32], [-0.36, -0.5], [0.3, -0.5], [0.5, 0], [0.3, 0.5], [-0.36, 0.5], [-0.5, 0.32]].map(([a, b]): P2 => [x + a * l * k, Y + b * w * m]); g.prism(o(0.86, 0.55), z, z + l * 0.13, ORANGE, ORANGE, K.STEEL, o(1, 1)); g.prism(o(1, 1), z + l * 0.13, z + l * 0.3, ORANGE, shade(ORANGE, 1.15), K.STEEL, o(0.82, 0.62)); g.box(x - l * 0.22, Y, z + l * 0.3, l * 0.2, w * 0.4, l * 0.07, ORANGE); two((q) => { const u = x + q * l * 0.36; g.tube([u, Y - s * w * 0.75, z - 0.6], [u, Y - s * w * 0.62, z + l * 0.42], 0.16, 0.14, y.p.steel, 5); g.tube([u, Y - s * w * 0.62, z + l * 0.42], [u, Y, z + l * 0.46], 0.14, 0.1, y.p.steel, 5); g.tube([u, Y, z + l * 0.46], [u, Y, z + l * 0.28], 0.03, 0.03, y.p.dark, 3, K.STEEL, false); }); }
function derrick(y: Yard, x: number, z: number, o: NonNullable<CargoPart[4]>, B: number) {
  const { g, p } = y, col = o.col !== undefined ? hex(o.col) : shade(p.steel, 0.95), top = o.top ?? z + 14, Y = (o.y ?? 0) * B, H = top - z, up = ((o.up ?? 4) * Math.PI) / 180, k = Math.min(1, H / 16 + 0.25);
  g.box(x, 0, z - 0.1, 3.8, Math.max(4.4, Y * 2 + 2.4), 2.4, p.steel, p.roof, K.DECK); for (const s of Y ? [1, -1] : [0]) { g.tube([x, s * Y, z], [x, s * Y, top], 0.5 * k, 0.34 * k, col, 10); g.cyl(x, s * Y, top - 0.5, top - 0.3, 0.8 * k, 0.8 * k, col, col, K.STEEL, 1, 10); }
  if (Y) { g.box(x, 0, top - 1.5, 0.6 * k, Y * 2, 0.8 * k, col, col); } else g.box(x, 0, top - 0.8, 1.2 * k, Math.min(B * 0.9, 7), 0.3, col, col); if (o.tm) g.tube([x, 0, top - 1], [x, 0, o.tm], 0.2 * k, 0.07, col, 6);
  for (const e of o.to ?? []) two((s) => { const y0 = s * Math.max(1.5, Y), l = Math.abs(e), tip: V3 = [x + e * Math.cos(up), s * Math.max(1.4, Y * 0.8), z + 3 + l * Math.sin(up)], d = Math.sign(e); g.tube([x + d * 0.9, y0, z + 2.6], tip, 0.2 * k + 0.05, 0.12, shade(col, 1.06), 7); g.tube([x, s * Y, top - 0.4], tip, 0.03, 0.03, BLACK, 3, K.STEEL, false); g.tube([x, s * Y, top - 0.6], [x + d * l * 0.5, tip[1], z + 2.8 + l * 0.5 * Math.sin(up)], 0.025, 0.025, BLACK, 3, K.STEEL, false); g.box(x + d * 2.6, y0, z, 1.5, 1.6, 0.4, p.steel, p.roof); g.tube([x + d * 2.6, y0 - 0.9, z + 0.8], [x + d * 2.6, y0 + 0.9, z + 0.8], 0.42, 0.42, hex(0x3f3a35), 8); });
}
function deckCrane(y: Yard, x: number, Y: number, z: number, o: NonNullable<CargoPart[4]>, s: number) {
  const { g, p } = y, c = o.col !== undefined ? hex(o.col) : p.steel, top = o.top ?? z + 14, up = ((o.up ?? 2) * Math.PI) / 180; g.cyl(x, Y, z - 0.1, top - 4.4, 1.35, 1.35, c, null, K.STEEL, 1, 16); g.cyl(x, Y, top - 4.4, top - 4, 1.7, 1.7, shade(c, 1.1), shade(c, 1.1), K.STEEL, 1, 16); g.box(x, Y, top - 4, 3.2, 3.2, 3.4, c, shade(c, 0.9)); g.box(x, Y, top - 0.6, 1.4, 2.4, 0.9, shade(c, 0.85));
  for (const e of o.to ?? [20]) { const d = Math.sign(e), l = Math.abs(e), a: V3 = [x + d * 1.6, Y, top - 3.4], b: V3 = [x + d * (1.6 + l * Math.cos(up)), Y - s * Math.min(2, Math.abs(Y) * 0.2), top - 3.4 + l * Math.sin(up)]; two((q) => { g.tube([a[0], a[1] + q * 1.1, a[2]], [b[0], b[1] + q * 0.4, b[2]], 0.2, 0.16, c, 5); const n = Math.round(l / 3); for (let i = 0; i < n; i++) { const f = (v: number, r: number): V3 => [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v + r * (1.1 - 0.7 * v), a[2] + (b[2] - a[2]) * v]; if (q > 0) g.tube(f(i / n, i % 2 ? 1 : -1), f((i + 1) / n, i % 2 ? -1 : 1), 0.08, 0.08, c, 3, K.STEEL, false); } g.tube([x, Y + q * 0.6, top + 0.2], [b[0], b[1] + q * 0.2, b[2] + 0.2], 0.04, 0.04, BLACK, 3, K.STEEL, false); }); g.box(b[0], b[1], b[2] - 1.6, 0.7, 0.6, 1.4, hex(0xb39a2e)); g.box(x + d * 1.7, Y + 1.1, top - 3.2, 0.5, 0.9, 1.5, PANE, c, K.GLASS); }
}
/** Hatches with their covers. */
function hatches(y: Yard, x0: number, x1: number, yy: number, w: number, zs: (x: number) => number, o: NonNullable<CargoPart[4]>) {
  const { g, p } = y, n = o.n ?? 1, pitch = (x1 - x0) / n, gap = n > 1 ? Math.min(3.2, pitch * 0.16) : 0, h = o.h ?? 1.4, how = o.kind ?? 'steel', col = o.col !== undefined ? hex(o.col) : how === 'canvas' ? hex(0x5d5f4e) : shade(p.roof, 0.9), side = o.col !== undefined && how !== 'canvas' ? shade(col, 0.85) : p.steel;
  for (let i = 0; i < n; i++) { const a = x0 + pitch * i + gap / 2, b = a + pitch - gap, l = b - a, c = (a + b) / 2, z = Math.min(zs(a), zs(b)) - 0.05; g.box(c, yy, z, l, w * 2, h, side, side); const t = z + h;
    if (how === 'canvas') { g.box(c, yy, t, l - 0.2, w * 2 - 0.2, 0.18, shade(col, 0.8), col, K.CANVAS); const m = Math.max(2, Math.round(l / 2.2)); for (let j = 1; j < m; j++) g.box(a + (l * j) / m, yy, t + 0.18, 0.12, w * 2 - 0.3, 0.05, shade(col, 0.75)); for (const q of [0.3, -0.3]) g.box(c, yy + q * w * 2, t + 0.18, l - 0.4, 0.1, 0.06, shade(col, 0.6)); }
    else if (how === 'roll') { two((s) => { g.box(c, yy + s * w * 0.5, t, l + 0.5, w - 0.06, 0.7, shade(col, 0.9), col, K.DECK); const m = Math.max(2, Math.round(l / 3)); for (let j = 0; j <= m; j++) g.box(a + (l * j) / m, yy + s * w * 0.5, t + 0.7, 0.18, w - 0.2, 0.14, shade(col, 1.12)); }); for (const e of [a - 0.2, b + 0.2]) g.box(e, yy, z, 0.35, w * 4 > y.hb(c) * 3.4 ? w * 2 : w * 3.4, h + 0.2, side, side); }
    else { const m = Math.max(2, Math.round(l / 5)); for (let j = 0; j < m; j++) { const u = a + (l * (j + 0.5)) / m; g.box(u, yy, t, l / m - 0.12, w * 2 + 0.3, 0.55, shade(col, 0.88), col, K.DECK); g.box(u, yy, t + 0.55, 0.15, w * 2, 0.1, shade(col, 1.12)); } }
  }
}
/** Containers in their bays, each a colour of its own, with lashing bridges between the bays. */
function stacks(y: Yard, x0: number, x1: number, yy: number, w: number, z: number, o: NonNullable<CargoPart[4]>) {
  const { g, p } = y, n = o.n ?? 3, l = o.l ?? 12.2, bays = Math.max(1, Math.round((x1 - x0) / (l + 1.7))), pitch = (x1 - x0) / bays, rows = Math.max(1, Math.floor((w * 2 + 0.2) / (BOX.w + 0.12))), rw = BOX.w + 0.12, G = shade(p.steel, 0.75), z0 = z + 1.2, colour = (b: number, r: number, t: number) => shade(DECKBOX[Math.floor(pick(b, r, t) * 10)], 0.85 + 0.35 * pick(r, t, b)), high = (b: number, r: number) => (b < 0 || b >= bays || r < 0 || r >= rows ? 0 : o.rough ? Math.max(1, n - Math.floor(pick(b, 7, 3) * 2.4) - (pick(b, r, 9) > 0.72 ? 1 : 0)) : n);
  const at = (b: number) => { const c = x0 + pitch * (b + 0.5); return [c - l / 2, c + l / 2]; }, Y = (r: number) => yy + (r - (rows - 1) / 2) * rw;
  for (let b = 0; b < bays; b++) { const [a, e] = at(b); g.box((a + e) / 2, yy, z - 0.1, pitch - 0.8, rows * rw, 1.2, G, G); if (b) { const c = x0 + pitch * b; g.box(c, yy, z, 0.35, rows * rw, 1.2 + BOX.h * Math.min(2, n * 0.5), G, shade(G, 1.2), K.GRATE); }
    for (let r = 0; r < rows; r++) { const t = high(b, r), c0 = Y(r) - BOX.w / 2, c1 = Y(r) + BOX.w / 2, tz = z0 + t * BOX.h, tc = colour(b, r, t - 1); g.quad([a, c0, tz], [e, c0, tz], [e, c1, tz], [a, c1, tz], shade(tc, 1.05), K.STEEL);
      for (const s of [1, -1]) for (let k = high(b, r + s); k < t; k++) { const v = s > 0 ? c1 : c0, q = z0 + k * BOX.h + 0.04, u = q + BOX.h - 0.08, c = colour(b, r, k), A: V3 = [a, v, q], C: V3 = [e, v, q], D: V3 = [e, v, u], E: V3 = [a, v, u]; if (s > 0) g.quad(C, A, E, D, c, K.STEEL); else g.quad(A, C, D, E, c, K.STEEL); }
      for (const s of [1, -1]) { const near = b + s >= 0 && b + s < bays, from = near ? Math.max(0, t - 2) : 0; for (let k = from; k < t; k++) { const v = s > 0 ? e : a, q = z0 + k * BOX.h + 0.04, u = q + BOX.h - 0.08, c = shade(colour(b, r, k), 0.94); if (s > 0) g.quad([v, c0, q], [v, c1, q], [v, c1, u], [v, c0, u], c, K.STEEL); else g.quad([v, c1, q], [v, c0, q], [v, c0, u], [v, c1, u], c, K.STEEL); } }
    } }
}
function tankDeck(y: Yard, x0: number, x1: number, zs: (x: number) => number, o: NonNullable<CargoPart[4]>, B: number) {
  const { g, p } = y, mid = o.y ?? 0.5, xm = x0 + (x1 - x0) * mid, c = o.col !== undefined ? hex(o.col) : shade(p.steel, 0.8), n = o.n ?? 5, z = Math.max(zs(x0), zs(xm)), L = x1 - x0;
  for (let i = 0; i < n; i++) { const Y = (i - (n - 1) / 2) * 1.05; g.tube([x0, Y, z + 0.75], [x1, Y, Math.max(zs(x1), z) + 0.75], 0.26, 0.26, shade(c, i % 2 ? 0.85 : 1.1), 6); } for (let x = x0 + 3; x < x1; x += Math.max(6, L / 26)) g.box(x, 0, zs(x) - 0.05, 0.3, n * 1.05 + 0.8, 0.55, c, c);
  // Manifold: lines to both sides with their valves over a drip tray.
  const m = Math.max(3, Math.min(7, Math.round(L / 30))), hb = y.hb(xm) - 2.2, zm = zs(xm); for (let i = 0; i < m; i++) { const x = xm + (i - (m - 1) / 2) * 2; g.tube([x, -hb, zm + 1.5], [x, hb, zm + 1.5], 0.3, 0.3, c, 7); two((s) => { g.cyl(x, s * (hb - 1.4), zm + 1.5, zm + 2.4, 0.18, 0.4, BLACK, BLACK, K.STEEL, 1, 8); g.tube([x, s * hb, zm + 1.5], [x, s * (hb + 0.25), zm + 1.5], 0.45, 0.45, shade(c, 1.2), 8); }); } two((s) => g.box(xm, s * (hb - 0.4), zm - 0.05, m * 2 + 1.5, 2.4, 0.5, c, shade(c, 0.7), K.GRATE));
  // Lids and vents over the tanks.
  const t = Math.max(4, Math.round(L / 13)); for (let i = 0; i < t; i++) { const x = x0 + (L * (i + 0.5)) / t; if (Math.abs(x - xm) < m + 2) continue; for (const f of [0.38, 0.72]) two((s) => { const Y = s * f * y.hb(x); g.cyl(x + f, Y, zs(x) - 0.05, zs(x) + 0.75, 0.75, 0.75, c, shade(c, 1.15), K.STEEL, 1, 10); if (f < 0.5) g.tube([x - 2, Y, zs(x)], [x - 2, Y, zs(x) + 2.6], 0.12, 0.12, c, 5); }); g.box(x + L / t / 2, 0, zs(x) - 0.05, 0.25, y.hb(x) * 1.86, 0.12, shade(y.deck, 1.2), shade(y.deck, 1.2)); }
  if (o.walk) { const h = z + o.walk; g.box((x0 + x1) / 2, 0, h, L, 1.8, 0.18, c, p.roof, K.GRATE); two((s) => { for (const u of [0.55, 1.05]) g.tube([x0, s * 0.9, h + u], [x1, s * 0.9, h + u], 0.035, 0.035, p.steel, 3, K.STEEL, false); for (let x = x0 + 2; x < x1; x += 7) { g.tube([x, s * 0.9, zs(x) - 0.05], [x, s * 0.9, h + 1.05], 0.09, 0.07, p.steel, 4); } }); }
}
function dome(y: Yard, x: number, z: number, r: number, h: number, col: V3) { const g = y.g, n = 24, m = 8, base = Math.max(1, h - r); g.cyl(x, 0, z - 0.1, z + base, r * 1.02, r * 1.02, shade(col, 0.95), null, K.STEEL, 1, n); g.cyl(x, 0, z + base - 0.3, z + base, r * 1.07, r * 1.07, shade(col, 0.9), shade(col, 0.9), K.STEEL, 1, n); const rows: V3[][] = []; for (let i = 0; i <= m; i++) { const a = (i / m) * Math.PI / 2; rows.push(Array.from({ length: n }, (_, k): V3 => { const b = (k / n) * 6.2832, q = Math.max(0.02, Math.cos(a)); return [x + Math.cos(b) * r * q, Math.sin(b) * r * q, z + base + Math.sin(a) * r]; })); } g.skin(rows, () => col, K.STEEL); g.box(x, 0, z + h - 0.1, 3, 3, 1.3, shade(col, 0.9)); }
/** A post or braced tower on each side with a beam across, and hoses in loops under it on their saddles. */
function station(y: Yard, x: number, Y: number, z: number, o: NonNullable<CargoPart[4]>) {
  const { g, p } = y, top = o.top ?? z + 14, d = (o.d ?? 0) / 2, c = p.steel, hose = o.kind !== 'steel'; if (Y) g.box(x, 0, top - 1.3, Math.max(1.1, d * 2 + 0.6), Y * 2, 1, c, shade(c, 0.9)); if (o.tm) g.tube([x, 0, top - 0.6], [x, 0, o.tm], 0.24, 0.08, c, 6);
  two((s) => { if (!Y && s < 0) return; const yy = s * Y; if (d) { for (const e of [d, -d]) { g.tube([x + e, yy, z - 0.1], [x + e, yy, top], 0.42, 0.36, c, 8); } const n = Math.max(2, Math.round((top - z) / (d * 2.2))); for (let i = 0; i < n; i++) { const a = z + ((top - z) * i) / n, b = z + ((top - z) * (i + 1)) / n, e = i % 2 ? d : -d; g.tube([x + e, yy, a], [x - e, yy, b], 0.13, 0.13, c, 4, K.STEEL, false); g.tube([x - d, yy, b], [x + d, yy, b], 0.13, 0.13, c, 4, K.STEEL, false); } } else g.cyl(x, yy, z - 0.1, top, 0.7, 0.55, c, p.roof, K.STEEL, 1, 12);
    platform(y, x, yy, top - 0.1, d * 2 + 2.4, 2.4); const e = y.hb(x), k = s || 1; // arm out toward the ship's side
    if (o.to) for (const r of o.to) { const a: V3 = [x + Math.sign(r) * d, yy, top - 1], b: V3 = [x + r, k * Math.min(e - 0.6, Y + 3), top + 1]; g.tube(a, b, 0.26, 0.16, c, 6); g.tube([x, yy, top + 0.6], b, 0.04, 0.04, BLACK, 3, K.STEEL, false); if (hose) for (let i = 0; i < 3; i++) { const u = (t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], q = u(0.3 + i * 0.3), v = u(Math.min(1, 0.6 + i * 0.3 - 0.02)), low = Math.max(z + 2.5, top - 8 - i); g.tube(q, [(q[0] + v[0]) / 2 - 0.3, (q[1] + v[1]) / 2, low], 0.13, 0.13, BLACK, 5); g.tube([(q[0] + v[0]) / 2 - 0.3, (q[1] + v[1]) / 2, low], v, 0.13, 0.13, BLACK, 5); g.box(q[0], q[1], q[2] - 1, 0.5, 0.35, 0.9, hex(0x9c8a3a)); } }
    // Sliding block on its rail, winch at the foot.
    g.box(x + d + 0.5, yy + k * 0.5, z + 1, 0.16, 0.3, top - z - 2, shade(c, 0.7)); g.box(x + d + 0.65, yy + k * 0.5, z + (top - z) * 0.55, 0.5, 0.9, 1, hex(0x9c8a3a)); g.box(x - d - 2, yy, z - 0.05, 1.8, 2, 0.4, c); g.tube([x - d - 2, yy - 1, z + 0.9], [x - d - 2, yy + 1, z + 0.9], 0.55, 0.55, hex(0x3f3a35), 9); });
}
/** A strip along the ship's side, plain or cut into windows. */
function band(y: Sided, x0: number, x1: number, z0: number, z1: number, col: V3, gap?: number) { const g = y.g, n = Math.max(1, Math.round((x1 - x0) / (gap ?? 5))), f = gap ? Math.max(0.12, 0.5 - 0.35 / gap) : 0.5; if (gap && f > 0.4 && gap > 1.6) { /* windows no wider than tall */ } two((s) => { for (let i = 0; i < n; i++) { const c = x0 + ((x1 - x0) * (i + 0.5)) / n, e = gap ? Math.min(((x1 - x0) / n) * 0.36, Math.max(0.28, (z1 - z0) * 0.75)) : ((x1 - x0) / n) * 0.5, P = (x: number, z: number): V3 => { const [a, xx] = y.skinY(x, z); return [xx, s * (a + 0.05), z]; }, A = P(c - e, z0), C = P(c + e, z0), D = P(c + e, z1), E = P(c - e, z1); if (s < 0) g.quad(A, C, D, E, col, K.HULL); else g.quad(C, A, E, D, col, K.HULL); } }); }
function ramp(y: Sided, x0: number, x1: number, o: NonNullable<CargoPart[4]>, B: number) {
  const { g, p } = y, z = Array.isArray(o.z) ? o.z : [2, y.z(x0 + 2)], w = (o.w ?? 0.4) * B, Y = (o.y ?? 0) * B * (o.side ?? 1), c = o.col !== undefined ? hex(o.col) : shade(p.steel, 0.9), tip = o.top ?? z[1] + 6; // folded up over the transom, or lying along the side
  const X = Math.min(x0, y.skinY(-y.c.L / 2, z[0])[1]) - 0.4; g.box(X, Y, z[0], 0.7, w * 2, z[1] - z[0], c, shade(c, 1.1)); for (let i = 1; i < 6; i++) g.box(X - 0.4, Y, z[0] + ((z[1] - z[0]) * i) / 6, 0.3, w * 2, 0.35, shade(c, 0.8)); two((s) => { g.box(X - 0.4, Y + s * w * 0.92, z[0], 0.45, 0.5, z[1] - z[0], shade(c, 1.1)); g.tube([X + 6, Y + s * w, z[1]], [X + 5, Y + s * w, tip], 0.4, 0.35, p.steel, 7); g.tube([X + 5, Y + s * w, tip], [X - 0.4, Y + s * w, z[1] - 1], 0.05, 0.05, BLACK, 3, K.STEEL, false); }); g.tube([X + 5, Y - w, tip - 0.3], [X + 5, Y + w, tip - 0.3], 0.35, 0.35, p.steel, 7); void x1;
}
/** Swelling under the forefoot of a merchant ship. */
export function bulb(y: Yard, F: HullForm, col: V3) { const T = y.c.T, r = Math.min(T * 0.4, y.c.B * 0.17), l = y.c.L * 0.03, x = y.c.L / 2 - F.stem(-T * 0.6) - l * 0.3, rows: V3[][] = []; for (let i = 0; i <= 8; i++) { const u = -1.2 + (2.2 * i) / 8, q = Math.max(0.03, Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, u), 2)))) * (u < 0 ? 1 + u * 0.35 : 1); rows.push(Array.from({ length: 14 }, (_, k): V3 => { const a = (k / 14) * 6.2832; return [x + u * l, Math.cos(a) * r * 0.62 * q, -T * 0.97 + r + Math.sin(a) * r * q]; })); } y.g.skin(rows, () => col, K.HULL); }

/** Draws one part of kind 'q'. */
export function drawCargo(y: Yard, q: CargoPart, mine: Solid[], X: (v: number) => number, B: number, top: (x: number, y: number) => number, plan: Plan) {
  const [, k, a, b, o = {}] = q, x0 = X(a), x1 = X(b), S = y as Sided, zs = (x: number) => y.z(x); void plan;
  switch (k) {
    case 'house': { const walls = mine.filter((s) => !s.glass), w = mine.find((s) => s.glass); walls.forEach((s) => house(y, s, o, true)); if (w) wheelhouse(y, w, o, B); break; }
    case 'hatch': for (const s of mine) hatches(y, s.x0, s.x1, s.y, s.h0, (x) => top(x, s.y), o); break;
    case 'stack': for (const s of mine) stacks(y, s.x0, s.x1, s.y, Math.min(s.h0, s.h1), s.z0, o); break;
    case 'derrick': derrick(y, x0, top(x0, 0), o, B); break;
    case 'crane': for (const s of mine) deckCrane(y, x0, s.y, s.z0, o, Math.sign(s.y)); break;
    case 'tank': tankDeck(y, x0, x1, zs, o, B); break;
    case 'dome': for (const s of mine) dome(y, (s.x0 + s.x1) / 2, s.z0, Math.min(s.h0, (s.x1 - s.x0) / 2), s.z1 - s.z0, o.col !== undefined ? hex(o.col) : hex(0xc9c6bb)); break;
    case 'ras': station(y, x0, (o.y ?? 0) * B, top(x0, (o.y ?? 0) * B), o); break;
    case 'ramp': ramp(S, x0, x1, o, B); break;
    case 'pad': for (const s of mine) { const g = y.g, n = Math.max(1, Math.round((x1 - x0) / 9)); g.prism(outline(s), s.z0, s.z1, y.p.steel, shade(y.deck, 0.85), K.DECK); g.quad([s.x0, s.y + s.h0, s.z0], [s.x1, s.y + s.h1, s.z0], [s.x1, s.y - s.h1, s.z0], [s.x0, s.y - s.h0, s.z0], shade(y.p.steel, 0.6), K.STEEL); for (let i = 0; i <= n; i++) { const x = s.x0 + 0.8 + ((s.x1 - s.x0 - 1.6) * i) / n; two((e) => { const v = s.y + e * Math.min(s.h0, s.h1) * 0.85, z = Math.min(s.z0, top(x, Math.min(Math.abs(v), y.hb(x) - 0.5) * Math.sign(v))); if (s.z0 - z > 0.6 || z === s.z0) g.tube([x, v, Math.min(z, zs(x)) - 0.05], [x, v, s.z0], 0.28, 0.28, y.p.steel, 6); }); } rail(y, outline(s), s.z1 - 0.9); } break;
    case 'band': { const z = Array.isArray(o.z) ? o.z : [o.z ?? 2, (o.z ?? 2) + (o.h ?? 1)]; band(S, x0, x1, z[0], z[1], hex(o.col ?? 0x16191b), o.gap); break; }
    case 'boats': { const n = o.n ?? 4, l = o.l ?? 8.5, Y = (o.y ?? 0.9) * B; for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * (i + 0.5)) / n; for (const s of o.side ? [o.side] : [1, -1]) { const z = o.z !== undefined && !Array.isArray(o.z) ? o.z : top(x, s * Math.min(Y, y.hb(x) - 0.5)) + 1.2; if (o.shut) shutBoat(y, x, s * Y, z, l); else { y.boat(x, s * Y, z, l, l * 0.3); two((e) => { const u = x + e * l * 0.34; y.g.tube([u, s * (Y - l * 0.2), z - 1.1], [u, s * (Y - l * 0.1), z + 2], 0.15, 0.13, y.p.steel, 5); y.g.tube([u, s * (Y - l * 0.1), z + 2], [u, s * Y, z + 2.3], 0.13, 0.1, y.p.steel, 5); y.g.tube([u, s * Y, z + 2.3], [u, s * Y, z + 0.9], 0.03, 0.03, y.p.dark, 3, K.STEEL, false); }); } } } break; }
    case 'vents': for (const s of mine) { const n = o.n ?? 6, c = o.col !== undefined ? hex(o.col) : y.p.steel; for (let i = 0; i < n; i++) { const x = s.x0 + ((s.x1 - s.x0) * (i + 0.5)) / n, z = top(x, s.y); y.g.box(x, s.y, z - 0.05, Math.min(2.4, ((s.x1 - s.x0) / n) * 0.7), 2, o.h ?? 2.2, c, shade(c, 0.9)); two((e) => y.g.box(x, s.y + e * 1.02, z + 0.7, Math.min(1.8, ((s.x1 - s.x0) / n) * 0.5), 0.05, (o.h ?? 2.2) - 1, BLACK, BLACK, K.DARK)); } } break;
  }
}
