import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import type { Yard } from './yard.ts';
import { old, sailSkin, skin, sub } from './hulls_sub.ts';
import type { Sail, Skin, Sub } from './hulls_sub.ts';
import { SUBPLANS, X, isBoat, isOpen, nuclear, subLines } from '../sim/subplan.ts';
import type { SubPlan, Tower } from '../sim/subplan.ts';
import { GEARS } from '../sim/gear.ts';

/* Draws the submarines that are written as plans, with the smooth skins of hulls_sub.ts. */
const DK = hex(0x101214), GLASS = hex(0x27343b), two = (f: (s: number) => void) => { f(1); f(-1); };
const old46 = (p: SubPlan) => p.year < 1946, red = (p: SubPlan) => p.nation === 'USSR' || p.nation === 'Russia' || p.nation === 'China';
const COL: Partial<Record<string, number>> = { USA: 0x3c4347, Germany: 0x7b8588, Britain: 0x56646a, Japan: 0x454d51, USSR: 0x59646a, France: 0x6d777b, Italy: 0x757e80, Netherlands: 0x66716d, Poland: 0x5f696c };
export const subPaint = (p: SubPlan) => (!old46(p) ? (red(p) ? 'ussrsub' : 'ssn') : p.nation === 'USA' ? 'ussub' : p.nation === 'Germany' ? (p.year < 1920 ? 'HSF' : 'uboat') : PAINT[p.nation] ? p.nation : 'Britain');
const subCol = (p: SubPlan) => p.col ?? (old46(p) ? COL[p.nation] ?? 0x5d686c : red(p) ? 0x363d41 : p.year < 1960 ? 0x2f3539 : 0x33393d);

/** A sail or platform as edges that lean, with its foot buried in the deck below. */
const sailOf = (p: SubPlan, t: Tower | (number | undefined)[], foot: number, top: number, o: Partial<Sail> = {}): Sail => { const [a, b, w, , c = a, d = b] = t as Tower; return { lead: [[foot, X(p, b)], [top, X(p, d)]], trail: [[foot, X(p, a)], [top, X(p, c)]], w, ...o }; };
const rimOf = (s: ReturnType<typeof sailSkin>, n = 28): V3[] => Array.from({ length: n }, (_, i) => s.P(i / n, 0.62));

function draw(p: SubPlan) {
  const [L, B, T] = p.dim, l = subLines(p), boat = isBoat(p), open = isOpen(p), x = (u: number) => X(p, u), pc = (v: number) => (v / L + 0.5) * 100, us = Array.from({ length: 29 }, (_, i) => 50 - 50 * Math.cos((i / 28) * Math.PI)), N = p.nose ?? (boat ? (p.form === 'old' ? 6.5 : p.form === 'fleet' ? 7 : 3.4) : p.form === 'drop' ? 34 : 13), bowTop = l.deck(100);
  const st = us.map((u) => { const f = boat ? 1 : u > 100 - N ? 0 : 1; if (!f) return [x(u), l.vr - l.axis, -l.vr - l.axis, B / 2]; return [x(u), Math.max(l.deck(u) - l.cas(u), 0.12 - l.keel(u) * 0.2 * (boat ? 1 : 99)), -l.keel(u), Math.max(0.12, l.hb(u))]; }), H0 = (u: number) => l.deck(u);
  const [ta, tb, tw, tt] = p.tower, floor = open ? tt - 1 : tt, foot = Math.min(...[ta, (ta + tb) / 2, tb].map((u) => H0(u) - l.cas(u))) - 0.1, rr = open ? 0.12 : Math.min(0.5, tw * 0.45, (tt - foot) * 0.3), span = B * (p.form === 'drop' || p.form === 'tube' ? 0.6 : p.form === 'double' ? 0.56 : 0.4), tail = l.tail, late = p.year > 1945;
  const nBow = p.torp.reduce((a, q) => Math.max(a, q[1]), 0), tubes: P2[] = []; if (!p.mid) { const cols = nBow > 4 && !boat && !red(p) ? 2 : nBow > 4 && !boat ? 3 : nBow > 1 ? 2 : 1, rows = Math.ceil(nBow / cols), bx = boat ? Math.min(0.62, l.hb(100 - N * 0.6) * 0.55) : 0.85, z0 = boat ? -T * 0.3 : red(p) ? -l.axis + rows * 0.75 + 0.4 : -l.axis - 0.1, dz = boat ? Math.min(0.95, (T * 0.5) / rows) : 1; for (let i = 0; i < nBow; i++) tubes.push([(i % cols - (cols - 1) / 2) * bx * (cols === 3 ? 1.5 : 2), z0 - Math.floor(i / cols) * dz]); }
  const busy = [[ta - 2, tb + 2], ...(p.hump ?? []).map((h) => [h[0], h[1]]), ...(p.lv ?? []).map((h) => [h[0] - 1, h[1] + 1]), ...(p.guns ?? []).map((q) => [q[1] - 4, q[1] + 4]), ...(p.dome ?? []).map((q) => [q[0] - 4, q[0] + 4])], fin = p.fin === undefined ? 0 : p.fin + tail, k = p.form === 'drop' ? 0 : 0.01;
  const z1 = tt + 0.06, R: Record<string, number> = { p: 0.15, s: 0.25, e: 0.17, w: 0.06, c: 0.3 }, capped = (z: number) => Math.min(13.4, z);
  const o: Sub = {
    col: subCol(p), low: red(p) ? 0x4a2f2b : p.year < 1946 ? 0x46302c : 0x3a2a29, paint: subPaint(p), flag: p.nation, st, tz: tail, nt: p.form === 'old' ? 2.2 : p.form === 'fleet' ? 2.3 : p.form === 'snort' ? 2.7 : p.form === 'double' ? 2.35 : 2, nb: 2.05, ...(boat ? { zc: -T * 0.2 } : {}), nose: { len: (N * L) / 100, z: !boat ? -l.axis : p.form === 'snort' ? Math.max(-0.6, bowTop - 2.6) : bowTop * 0.86, p: boat ? 2 : 2.15 }, ...(p.form === 'old' || p.form === 'fleet' ? { rake: 0.1 } : {}),
    ...(l.casing ? { casing: [[x(l.casing[0]), x(l.casing[1]), l.casing[2], l.casing[3]] as [number, number, number, number]] } : {}), sail: sailOf(p, p.tower, foot, floor, { rr, p: open ? 0.4 : 0.3, tail: open ? 0.6 : 0.75, lean: open ? 0.04 : 0.1, ...(p.glass ? { glass: true } : {}) }),
    masts: open ? [] : p.up.map(([u, z, q = 'p']) => [x(u), 0, R[q] ?? 0.18, q === 'c' ? 0 : Math.max(0.4, capped(z) - z1 + 0.12 - (GEARS[q]?.h ?? 0) - 0.4), q]), ...(!open && tb - ta > 5 && tt - foot > 3 ? { doors: [[x(ta + (tb - ta) * 0.42), H0((ta + tb) / 2) + 0.7]] as P2[] } : {}), tubes, tubeR: boat ? 0.27 : 0.33, ...(boat ? {} : { joint: p.nation === 'USA' && nuclear(p) ? x(100 - N * 0.5) : undefined }),
    planes: boat ? [-0.427 * L, -0.46 * L, -0.437 * L, -0.457 * L, span] : [(-0.42 + k) * L, -0.462 * L, -0.44 * L, -0.463 * L, span], ...(p.cross ? { cross: true } : {}), ...(boat ? { lowfin: [-0.44 * L, -0.478 * L, -0.452 * L, -0.475 * L, T * 0.42] } : { lowfin: [(-0.42 + k) * L, -0.462 * L, -0.44 * L, -0.463 * L, B * 0.54] }), ...(fin > 0 ? { fin: boat ? [-0.45 * L, -0.488 * L, -0.462 * L, -0.489 * L, fin] : [(-0.424 + k) * L, -0.463 * L, -0.446 * L, -0.464 * L, fin] } : {}),
    ...(p.sp ? { sailPlane: [x(p.sp[0]), p.sp[1], p.sp[2]] as [number, number, number] } : { bow: [x(p.bp?.[0] ?? 88), p.bp?.[1] ?? (boat ? 0.2 : -0.4), l.hb(p.bp?.[0] ?? 88) + Math.min(2.6, B * 0.32)] as [number, number, number] }),
    hatch: [82, 74, 30, 21, 13].filter((u) => !busy.some(([a, b]) => u > a && u < b) && l.hb(u) > 0.9).slice(0, 4).map(x), more: (y, H) => more(p, y, H),
  };
  return o;
}

function more(p: SubPlan, y: Yard, H: Skin) {
  const [L, B, T] = p.dim, g = y.g, S = H.col, lite = shade(S, 1.22), l = subLines(p), boat = isBoat(p), open = isOpen(p), x = (u: number) => X(p, u), pc = (v: number) => (v / L + 0.5) * 100, [ta, tb, tw, tt] = p.tower, floor = open ? tt - 1 : tt, c = l.casing, top = (v: number) => H.top(v) + l.cas(pc(v)); void B;
  // Humps over missiles, with the hatches let into them. `up` is the surface anywhere on the back of the boat.
  const humps = (p.hump ?? []).map(([a, b, w, h, sa = 5, sf = 5]) => { const f = (u: number) => Math.sin(Math.max(0, Math.min(1, (u - a) / sa, (b - u) / sf)) * 1.5708); return { a, b, w: (u: number) => Math.min(w * (0.7 + 0.3 * f(u)), Math.max(0.3, l.hb(u) * 0.86)), h: (u: number, yy: number, W: number) => { const q = Math.sqrt(Math.max(0, 1 - (yy / W) ** 2)); return -0.08 + (h * f(u) + 0.08) * q ** 0.36; } }; });
  for (const q of humps) skin(g, (u, v) => { const s = q.a + (q.b - q.a) * (0.5 - 0.5 * Math.cos(Math.max(0.004, Math.min(0.996, u)) * Math.PI)), W = q.w(s), yy = W * Math.cos(v * Math.PI); return [x(s), yy, H.top(x(s), yy) + q.h(s, yy, W)]; }, 44, 18, shade(S, 1.03));
  const up = (v: number, yy: number) => { let z = H.top(v, yy); const u = pc(v); for (const q of humps) if (u > q.a && u < q.b && Math.abs(yy) < q.w(u)) z = Math.max(z, H.top(v, yy) + q.h(u, yy, q.w(u))); return z; };
  for (const [a, b, n, d, r] of p.hat ?? []) for (let i = 0; i < n; i++) { const v = x(n > 1 ? a + ((b - a) * i) / (n - 1) : a); (d ? two : (f: (s: number) => void) => f(1))((s) => { for (const [k, col, e] of [[1.12, shade(S, 0.5), 0.03], [1, shade(S, 1.28), 0.055]] as [number, V3, number][]) { const P = (j: number, f: number): V3 => { const q = (j / 18) * 6.28319, X1 = v + Math.cos(q) * r * k * f, Y1 = s * d + Math.sin(q) * r * k * f; return [X1, Y1, up(X1, Y1) + e]; }, m = P(0, 0); for (let j = 0; j < 18; j++) { g.tri(m, P(j, 0.6), P(j + 1, 0.6), col, K.CANVAS); g.quad(P(j, 0.6), P(j, 1), P(j + 1, 1), P(j + 1, 0.6), col, K.CANVAS); } } }); }
  // Domes and fairings on the back.
  for (const [u, len, w, h] of p.dome ?? []) { const v = x(u), z = top(v), f = Math.min(z, top(v - len / 2), top(v + len / 2)) - 0.3; sailSkin(g, { lead: [[f, v + len / 2], [z + h, v + len / 2 - h * 0.12]], trail: [[f, v - len / 2], [z + h, v - len / 2 + h * 0.25]], w, p: 0.4, tail: 0.7, rr: Math.min(h * 0.6, w * 0.8) }, shade(S, 1.05)); }
  // Slatted walk along the casing and the free-flooding holes in its side.
  const planks = shade(S, 0.68); if (boat) {
    const [a, b] = c ? [c[0] + 5, c[1] - 5] : [10, 94], w = (v: number) => (c ? Math.min(c[2], l.hb(pc(v)) * 0.8) * 0.5 : Math.min(1.1, l.hb(pc(v)) * 0.42)), n = Math.round((x(b) - x(a)) / 1.6), q = (i: number, s: number): V3 => { const v = x(a) + ((x(b) - x(a)) * i) / n; return [v, s * w(v), (c ? top(v) : H.top(v, s * w(v))) + 0.03]; }; for (let i = 0; i < n; i++) g.quad(q(i, -1), q(i + 1, -1), q(i + 1, 1), q(i, 1), i % 2 ? planks : shade(planks, 1.12), p.year < 1946 ? K.SLAT : K.CANVAS);
    const step = p.year < 1946 ? 1.05 : 1.7, dash = p.year < 1946 ? 0.56 : 0.8; for (let v = x(a + 3); v < x(b - 3); v += step) { if (!c) { H.slot(v, H.top(v) - Math.min(0.8, H.top(v) * 0.42), dash, 0.2); continue; } const h = l.cas(pc(v)), cw = Math.min(c[2], l.hb(pc(v)) * 0.8), sd = (z: number) => { const f = Math.max(0, Math.min(1, z / h)) ** (1 / 0.55); return cw * (0.25 + 0.75 * (h / c[3])) * Math.sqrt(1 - f * f) + 0.03; }; if (h < 0.3) continue; const base = H.top(v, cw * 0.95); two((s) => { const e = (d: number, z: number): V3 => [v + d, s * sd(z), base + z]; const A = e(-dash / 2, h * 0.3), D = e(dash / 2, h * 0.3), E = e(dash / 2, h * 0.62), F = e(-dash / 2, h * 0.62); if (s > 0) g.quad(D, A, F, E, DK, K.CANVAS); else g.quad(A, D, E, F, DK, K.CANVAS); }); }
  } else for (let v = x(24); v < x(80); v += 3.2) H.slot(v, H.top(v) - 1.35, 1, 0.24);
  const inside = (v: number, yy: number, m = 0.15) => v > x(ta) - m && v < x(tb) + m && Math.abs(yy) < tw * Math.sqrt(Math.max(0, 1 - ((v - x((ta + tb) / 2)) / (x(tb) - x(ta)) * 2) ** 4)) + m;
  // Gun platforms and steps round the tower.
  for (const [a, b, w, z, a1, b1, base, rail = 1] of p.lv ?? []) {
    const f = base ?? Math.min(top(x(a)), top(x(b))) - 0.35, s = sailSkin(g, sailOf(p, [a, b, w, z, a1, b1], f, z, { p: 0.45, tail: 0.5, rr: 0.09, lean: 0.03 }), shade(S, 1.02), base === undefined ? (v, yy) => top(v) - (Math.abs(yy) > (c?.[2] ?? 9) ? l.cas(pc(v)) : 0) : undefined), rim = rimOf(s), flat = rim.map((q): P2 => [q[0], q[1]]), m = (x(a) + x(b)) / 2; g.prism(flat.map(([v, yy]): P2 => [m + (v - m) * 0.96, yy * 0.95]), z, z + 0.05, planks, planks, K.SLAT);
    if (base !== undefined) { g.prism(flat.map(([v, yy]): P2 => [m + (v - m) * 0.98, yy * 0.97]), base - 0.03, base + 0.05, S, S); for (const v of [x(a) + (x(b) - x(a)) * 0.25, x(a) + (x(b) - x(a)) * 0.75]) if (!inside(v, 0)) two((q) => g.tube([v, q * w * 0.4, top(v) - 0.3], [v, q * w * 0.55, base + 0.02], 0.09, 0.09, S, 7)); }
    if (rail) for (let i = 0; i < rim.length; i++) { const P = rim[i], Q = rim[(i + 1) % rim.length]; if (inside(P[0], P[1]) || inside(Q[0], Q[1])) continue; if (rail === 2) { const A: V3 = [P[0], P[1], z], D: V3 = [Q[0], Q[1], z], E: V3 = [Q[0], Q[1], z + 0.95], F: V3 = [P[0], P[1], z + 0.95]; g.quad(A, D, E, F, S, K.STEEL); g.quad(D, A, F, E, shade(S, 0.8), K.STEEL); g.tube(F, E, 0.04, 0.04, lite, 5, K.STEEL, false); } else { for (const h of [0.5, 0.98]) g.tube([P[0], P[1], z + h], [Q[0], Q[1], z + h], 0.028, 0.028, lite, 4, K.STEEL, false); if (i % 2 === 0) g.tube(P, [P[0], P[1], z + 0.98], 0.032, 0.032, lite, 4); } }
  }
  if (p.shear) { const [, , , z] = p.shear; sailSkin(g, sailOf(p, p.shear, floor - 0.1, z, { p: 0.45, tail: 0.6, rr: 0.1, lean: 0.1 }), shade(S, 0.98)); }
  const deck = (v: number) => (boat ? top(v) + 0.02 : up(v, 0)), ends: [number, number] = [x(Math.max(8, (c?.[0] ?? 6) + 5)), x(Math.min(94, (c?.[1] ?? 97) - (L < 50 ? 9 : 4)))];
  if (open) {
    old(y, H, { sail: [x(p.tower[4] ?? ta) + 0.3, x(p.tower[5] ?? tb) - 0.2, tw * 0.9, floor], scopes: [], slots: [0, 0], deck, ends, cutter: !!p.cutter, planks: [], wire: !p.nowire, rail: Math.min(0.92, (c?.[2] ?? 1.3) * 0.72) });
    for (const [u, zt, k = 'p'] of p.up) { const v = x(u), sh = p.shear && u >= p.shear[0] && u <= p.shear[1] ? p.shear[3] : 0, on = u >= ta && u <= tb, z0 = sh || (on ? floor : subFoot(p, u, deck(v))), t = Math.min(13.4, zt);
      if (k === 'p') { const m = z0 + Math.max(0.5, (t - z0) * (sh ? 0.25 : 0.42)); g.cyl(v, 0, z0 - 0.05, m, 0.25, 0.21, shade(S, 0.95), lite, K.STEEL, 0.9, 14); g.tube([v, 0, m - 0.05], [v, 0, t - 0.4], 0.12, 0.085, shade(S, 0.8), 10); g.cyl(v, 0, t - 0.42, t, 0.1, 0.08, DK, DK, K.CANVAS, 0.9, 10); g.box(v + 0.09, 0, t - 0.25, 0.04, 0.09, 0.13, GLASS, GLASS, K.GLASS); }
      else if (k === 's') { g.tube([v, 0, z0 - 0.1], [v, 0, t - 0.3], 0.2, 0.18, S, 12); g.cyl(v, 0, t - 0.4, t, 0.3, 0.3, S, DK, K.STEEL, 0.8, 14); }
      else if (GEARS[k]) { const m = t - GEARS[k].h; g.tube([v, 0, z0 - 0.05], [v, 0, m], 0.1, 0.085, S, 9); y.fit(k, v, 0, m); }
      else g.tube([v, 0, z0 - 0.05], [v, 0, t], 0.06, 0.025, lite, 6); }
  } else if (boat && !p.nowire && p.year < 1965) { const [a, b] = ends; g.tube([x(tb) - 0.8, 0, tt], [b, 0, deck(b) + 0.1], 0.022, 0.022, DK, 4); g.tube([x(ta) + 0.8, 0, tt], [a, 0, deck(a) + 0.1], 0.022, 0.022, DK, 4); }
  for (const [u, h] of p.poles ?? []) { const v = x(u), z = deck(v) - 0.05, t = Math.min(13.4, h); g.cyl(v, 0, z, z + 0.3, 0.17, 0.14, shade(S, 0.8), DK); g.tube([v, 0, z], [v, 0, t], 0.085, 0.03, shade(S, 0.75), 7); if (t - z > 5) for (const d of [-1, 1]) g.tube([v, 0, z + (t - z) * 0.8], [v + d * (t - z) * 0.28, 0, deck(v + d * (t - z) * 0.28)], 0.018, 0.018, DK, 4); }
  if (boat) { // Bollards, anchor slot, tube shutters, and on old boats the guards round the bow planes and screws.
    for (const u of [16, 38, 70, 86]) if (u < ta - 3 || u > tb + 3) { const v = x(u), yy = c ? c[2] * 0.62 : Math.min(0.9, l.hb(u) * 0.4); two((s) => { for (const d of [-0.24, 0.24]) g.cyl(v + d, s * yy, top(v) - 0.25, top(v) + 0.24, 0.09, 0.09, DK, lite, K.STEEL, 1, 10); }); } H.slot(x(91), H.top(x(91)) - 0.75, 0.7, 0.45, shade(S, 0.45));
    if (p.year < 1946) { const [u, z] = p.bp ?? [88, 0.2], v = x(u); two((s) => { const a: V3 = [v + 2.4, s * (H.hw(v + 2.4, z) - 0.1), z + 0.1], b: V3 = [v + 1.5, s * (H.hw(v, z) + 1.1), z + 0.1], d: V3 = [v - 1.6, s * (H.hw(v, z) + 1.1), z + 0.1], e: V3 = [v - 2.6, s * (H.hw(v - 2.6, z) - 0.1), z + 0.1]; g.tube(a, b, 0.05, 0.05, S, 6); g.tube(b, d, 0.05, 0.05, S, 6); g.tube(d, e, 0.05, 0.05, S, 6); }); }
  }
  if (boat && !/ 2 shafts/.test(p.power)) { const t = l.tail; g.tube([-0.41 * L, 0, -t], [-0.499 * L, 0, -t], Math.min(0.55, B * 0.09), 0.16, shade(S, 0.8), 14); g.prism([[-0.4 * L, 0.12], [-0.488 * L, 0.06], [-0.488 * L, -0.06], [-0.4 * L, -0.12]], -t, Math.min(0.1, H.top(-0.48 * L)), shade(S, 0.8), S); }
  // Where the sea breaks as she dives: the outline of tower, platforms and shears from the front and from behind.
  const vols = [[ta, tb, 0, tt, p.tower[4] ?? ta, p.tower[5] ?? tb], ...(p.lv ?? []).map((q) => [q[0], q[1], q[6] ?? 0, q[3] + (q[7] === 0 ? 0 : 1), q[4] ?? q[0], q[5] ?? q[1]]), ...(p.shear ? [[p.shear[0], p.shear[1], floor, p.shear[3], p.shear[4] ?? p.shear[0], p.shear[5] ?? p.shear[1]]] : [])], z0 = Math.max(0.3, Math.min(deck(x(ta)), deck(x(tb)))), cuts = [...new Set(vols.flatMap((v) => [v[2], v[3]]))].filter((z) => z > z0).sort((a, b) => a - b), lead: P2[] = [], trail: P2[] = []; let from = z0;
  for (const z of cuts) { const q = vols.filter((v) => v[2] <= from + 0.01 && v[3] >= z - 0.01); if (q.length) for (const e of [from + 0.03, z]) { const at = (v: number[], i: number, j: number) => { const b0 = Math.max(z0, v[2]), f = Math.max(0, Math.min(1, (e - b0) / Math.max(0.1, v[3] - b0))); return v[i] + (v[j] - v[i]) * f; }; lead.push([e, x(Math.max(...q.map((v) => at(v, 1, 5))))]); trail.push([e, x(Math.min(...q.map((v) => at(v, 0, 4))))]); } from = z; }
  const ps = p.up.filter((q) => (q[2] ?? 'p') !== 'c'), eye = ps.find((q) => (q[2] ?? 'p') === 'p') ?? ps[0]; y.sail = { lead, trail, w: tw, scope: x(eye?.[0] ?? (ta + tb) / 2), tips: ps.map((q): P2 => [x(q[0]), Math.min(13.8, q[1])]) }; y.exact = true;
}
const subFoot = (p: SubPlan, u: number, d: number) => { let z = d; for (const q of p.lv ?? []) if (u >= q[0] && u <= q[1]) z = Math.max(z, q[3]); return z; };

const exhaust = (p: SubPlan): V3[] => { if (nuclear(p)) return []; const s = p.up.find((q) => q[2] === 's'); return s ? [[X(p, s[0]) - 0.5, 0, Math.min(13.4, s[1])]] : [[-0.27 * p.dim[0], 0, 0.4]]; };
/** How to draw a submarine that has a plan, or nothing. */
export const subEntry = (id: string): { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] } | undefined => { const p = SUBPLANS[id]; return p && { f: (c) => sub(draw(p))(c), paint: subPaint(p), funnels: exhaust(p) }; };
