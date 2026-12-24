import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import type { Yard } from './yard.ts';

/** Finer fittings for the big ships: deckhouses with doors, vents and open rails, dished aerials, ladders. */
export const DK = hex(0x17191b), GLASS = hex(0x223038), WHITE = hex(0xc3c7c5), RED = hex(0x7c2a22);
const mid = (pts: P2[]): P2 => [pts.reduce((a, q) => a + q[0], 0) / pts.length, pts.reduce((a, q) => a + q[1], 0) / pts.length];
/** Mirror a port-side outline, listed bow to stern, into a whole one. */
export const sym = (half: P2[]): P2[] => [...half, ...[...half].reverse().map(([a, b]): P2 => [a, -b])];
/** Step along the edges of an outline. `ang` is the way the wall faces. */
export function around(pts: P2[], step: number, f: (x: number, y: number, ang: number, i: number) => void, inset = 0) {
  let area = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }); const o = area < 0 ? [...pts].reverse() : pts; let k = 0;
  o.forEach((a, i) => { const b = o[(i + 1) % o.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n = Math.floor(l / step), nx = dy / l, ny = -dx / l; for (let j = 0; j < n; j++) { const t = (j + 0.5) / n; f(a[0] + dx * t - nx * inset, a[1] + dy * t - ny * inset, Math.atan2(ny, nx), k++); } });
}
/** Stanchions and two wires. */
export function openRail(y: Yard, pts: P2[], z: number, inset = 0.12, /** a run along the points, not a ring round them */ run = false) {
  const c = mid(pts), col = shade(y.p.steel, 1.12), q = pts.map(([a, b]): P2 => { const dx = a - c[0], dy = b - c[1], l = Math.hypot(dx, dy) || 1; return [a - (dx / l) * inset, b - (dy / l) * inset]; });
  q.forEach((a, i) => { if (run && i === q.length - 1) return; const b = q[(i + 1) % q.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 2.2)); for (const h of [0.55, 1.05]) y.g.tube([a[0], a[1], z + h], [b[0], b[1], z + h], 0.032, 0.032, col, 4, K.STEEL, false); for (let j = 0; j < n; j++) { const t = j / n, X = a[0] + (b[0] - a[0]) * t, Y = a[1] + (b[1] - a[1]) * t; y.g.tube([X, Y, z], [X, Y, z + 1.05], 0.04, 0.04, col, 4, K.STEEL, false); } });
}
interface HouseOpt { /** metres the walls lean in by the top */ lean?: number; roof?: V3; rail?: 'open' | 'solid' | 'none'; ports?: boolean; /** a row of square windows at this height */ glass?: number; bare?: boolean }
/** Portholes that ended up behind or against a window are taken out again. */
export function clearHoles(g: Geo) {
  const cell = (x: number, y: number, z: number) => `${Math.floor(x)},${Math.floor(y)},${Math.floor(z)}`, at = new Map<string, V3[]>();
  for (let i = 0; i < g.p.length; i += 9) if (g.k[i / 3] === K.GLASS) { const q: V3 = [0, 1, 2].map((j) => (g.p[i + j] + g.p[i + 3 + j] + g.p[i + 6 + j]) / 3) as V3, k = cell(...q), l = at.get(k); if (l) l.push(q); else at.set(k, [q]); }
  // A porthole is a small dark box, ten triangles running.
  if (at.size) for (let h = 0; h + 90 <= g.p.length; h += 9) {
    let dark = true; for (let t = 0; t < 10 && dark; t++) dark = g.k[h / 3 + t * 3] === K.DARK; if (!dark) continue; const lo = [1e9, 1e9, 1e9], up = [-1e9, -1e9, -1e9]; for (let i = h; i < h + 90; i++) { lo[i % 3] = Math.min(lo[i % 3], g.p[i]); up[i % 3] = Math.max(up[i % 3], g.p[i]); }
    const H = up[2] - lo[2]; if (H < 0.3 || H > 0.4 || up[0] - lo[0] > 0.45 || up[1] - lo[1] > 0.45) continue; const c = lo.map((v, j) => (v + up[j]) / 2); let hit = false;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let d = -1; d < 2; d++) for (const q of at.get(cell(c[0] + a, c[1] + b, c[2] + d)) ?? []) hit ||= Math.hypot(q[0] - c[0], q[1] - c[1]) < 0.75 && Math.abs(q[2] - c[2]) < 0.75;
    if (hit) for (let i = h; i < h + 90; i++) g.p[i] = c[i % 3]; h += 81;
  }
}
/** Decks in a wall: about 2.5 m from one to the next. */
export const decksIn = (h: number) => Math.max(1, Math.round(h / 2.6));
/** What clutters a real bulkhead: doors, louvres, lockers, hose points, pipes, the odd port. */
export function trim(y: Yard, pts: P2[], z0: number, z1: number, o: { lean?: number; ports?: boolean; step?: number } = {}) {
  const { g, p } = y, h = z1 - z0, lean = o.lean ?? 0, at = (zz: number) => lean * ((zz - z0) / h), tiers = decksIn(h), dh = h / tiers;
  around(pts, o.step ?? 3.4, (x, yy, a, i) => {
    const put = (z: number, w: number, d: number, hh: number, col: V3, kind: number = K.STEEL, side = 0) => { const s = at(z) - d * 0.4, X = x - Math.cos(a) * s - Math.sin(a) * side, Y = yy - Math.sin(a) * s + Math.cos(a) * side; g.box(X, Y, z, d, w, hh, col, shade(col, 1.12), kind, a); };
    const k = (i * 7 + Math.round(z0 * 3)) % 9;
    if (k === 0 || k === 5) { const t = Math.min(1.8, h - 0.4); put(z0 + 0.2, 0.86, 0.12, t, shade(p.steel, 0.72)); put(z0 + 0.28, 0.7, 0.18, t - 0.16, shade(p.steel, 0.9)); }
    else if (k === 2) put(z0 + Math.min(1.5, h * 0.45), 1.3, 0.14, Math.min(0.9, h * 0.3), shade(p.steel, 0.5), K.SLAT);
    else if (k === 4) put(z0 + 0.05, 1.5, 0.7, 0.85, shade(p.steel, 1.04));
    else if (k === 7) { put(z0 + 0.7, 0.5, 0.3, 0.7, RED); put(z0 + 0.1, 0.16, 0.16, h - 0.2, shade(p.steel, 0.85), K.STEEL, 0.9); }
    if (o.ports !== false) for (let q = 0; q < tiers; q++) if ((q || k !== 2) && (y.c.year < 1970 || (i + q) % 3 === 0)) put(z0 + q * dh + Math.min(1.5, dh * 0.6), 0.34, 0.06, 0.34, DK, K.DARK, k % 2 ? 1.1 : -1.1);
  });
}
/** A deckhouse: outline, sloped walls, eaves, doors, ports, trunking and lockers along the foot of the walls. */
export function house(y: Yard, pts: P2[], z0: number, z1: number, o: HouseOpt = {}) {
  const { g, p } = y, c = mid(pts), lean = o.lean ?? 0, top = pts.map(([a, b]): P2 => { const dx = a - c[0], dy = b - c[1]; return [a - Math.sign(dx) * Math.min(Math.abs(dx), lean), b - Math.sign(dy) * Math.min(Math.abs(dy), lean)]; }), h = z1 - z0, roof = o.roof ?? p.roof;
  g.prism(pts, z0, z1, p.steel, roof, K.DECK, top); const eave = shade(p.steel, 1.13); top.forEach((a, i) => { const b = top[(i + 1) % top.length]; g.tube([a[0], a[1], z1 - 0.06], [b[0], b[1], z1 - 0.06], 0.09, 0.09, eave, 4, K.STEEL, false); });
  if (o.rail === 'solid') y.coam(top, z1, 0.95); else if (o.rail !== 'none') openRail(y, top, z1);
  if (o.bare || h < 1.6) return; const at = (zz: number) => lean * ((zz - z0) / h); trim(y, pts, z0, z1, { lean, ports: o.ports });
  if (o.glass) around(pts, 1.25, (x, yy, a) => { const s = at(o.glass!) - 0.03; g.box(x - Math.cos(a) * s, yy - Math.sin(a) * s, o.glass!, 0.09, 0.9, 0.8, GLASS, GLASS, K.GLASS, a); });
}
/** Inclined ladder from deck to deck, climbing along x. */
export function ladder(y: Yard, x: number, yy: number, z0: number, z1: number, dir = 1) { const g = y.g, l = (z1 - z0) * 0.7 * dir, col = shade(y.p.steel, 0.75); for (const s of [0.36, -0.36]) g.tube([x, yy + s, z0], [x + l, yy + s, z1], 0.05, 0.05, col, 4, K.STEEL, false); const n = Math.ceil((z1 - z0) / 0.36); for (let i = 1; i < n; i++) g.box(x + (l * i) / n, yy, z0 + ((z1 - z0) * i) / n, 0.22, 0.72, 0.04, col); }
/** Curved mesh aerial on its turntable: `bow` is how far the ends curl forward, `cut` trims the corners. */
export function mesh(y: Yard, x: number, yy: number, z: number, w: number, h: number, o: { bow?: number; tilt?: number; cut?: number; rot?: number; horn?: boolean; col?: V3; back?: number } = {}) {
  const rot = o.rot ?? 0, bow = o.bow ?? w * 0.12, tilt = o.tilt ?? 0.12, cut = o.cut ?? 0, back = o.back ?? 0; y.turn('search', x, yy, z, w, () => {
    const g = y.g, c = Math.cos(rot), s = Math.sin(rot), col = o.col ?? shade(y.p.steel, 0.62), P = (X: number, Y: number, Z: number): V3 => [x + X * c - Y * s, yy + X * s + Y * c, z + Z], N = 10, M = 4;
    const q = (i: number, j: number): V3 => { const u = (i / N) * 2 - 1, v = (j / M) * 2 - 1, k = 1 - cut * Math.pow(Math.abs(v), 2.2); return P(back + bow * u * u + 0.25 * bow * v * v - tilt * v * h * 0.5, u * k * w / 2, 0.7 + (v + 1) * h / 2); };
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { g.quad(q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1), col, K.GRATE); g.quad(q(i, j + 1), q(i + 1, j + 1), q(i + 1, j), q(i, j), shade(col, 0.75), K.GRATE); }
    const rim = shade(col, 1.7), t = (a: V3, b: V3, r = 0.08) => g.tube(a, b, r, r, rim, 4, K.STEEL, false); for (let i = 0; i < N; i++) { t(q(i, 0), q(i + 1, 0)); t(q(i, M), q(i + 1, M)); if (i % 2 === 0) t(q(i, 0), q(i, M), 0.05); } for (let j = 0; j < M; j++) { t(q(0, j), q(0, j + 1)); t(q(N, j), q(N, j + 1)); }
    t(q(1, 2), q(N - 1, 2), 0.06); g.cyl(x, yy, z - 0.2, z + 0.9, 0.55, 0.45, y.p.steel, y.p.roof, K.STEEL, 0.8, 10); for (const u of [2, N - 2]) t(P(0, 0, 0.8), q(u, 1), 0.09);
    if (o.horn !== false) { const f = P(w * 0.42 + back, 0, h * 0.42); t(P(0, 0, 0.5), P(w * 0.4 + back, 0, 0.35), 0.1); t(P(w * 0.4 + back, 0, 0.35), f, 0.09); g.box(f[0], f[1], f[2], 0.5, 1.1, 0.6, y.p.steel, shade(y.p.steel, 1.2), K.STEEL, rot); }
  });
}
/** Platform on brackets round a mast. */
export function platform(y: Yard, x: number, yy: number, z: number, l: number, w: number, bare = false) { const g = y.g, q: P2[] = [[x - l / 2, yy - w / 2], [x + l / 2, yy - w / 2], [x + l / 2, yy + w / 2], [x - l / 2, yy + w / 2]]; g.prism(q, z, z + 0.18, y.p.steel, y.p.roof, K.GRATE); if (!bare) openRail(y, q, z + 0.18); }
export const pipe = (g: Geo, a: V3, b: V3, r: number, col: V3, seg = 6) => g.tube(a, b, r, r, col, seg, K.STEEL, false);
