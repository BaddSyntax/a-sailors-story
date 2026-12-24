import { Geo, K } from './geo.ts';
import type { V3 } from './geo.ts';
import type { MountModel } from './mounts.ts';
import { DK } from './mountkit.ts';

const RAD = Math.PI / 180;
/** Where a line from the trunnion first leaves the mount at this angle: the distance and what it meets, or nothing. */
export interface Hit { t: number; kind: number; n: V3 }
export function leaves(g: Geo, o: V3, a: number, side = 0, up = 0, far = 40): Hit | null {
  const c = Math.cos(a), s = Math.sin(a), O: V3 = [o[0] - s * up, o[1] + side, o[2] + c * up], p = g.p; let best: Hit | null = null;
  for (let i = 0; i < p.length; i += 9) {
    const ax = p[i] - O[0], ay = p[i + 1] - O[1], az = p[i + 2] - O[2], bx = p[i + 3] - O[0], by = p[i + 4] - O[1], bz = p[i + 5] - O[2], dx = p[i + 6] - O[0], dy = p[i + 7] - O[1], dz = p[i + 8] - O[2];
    if ((ay > 0 && by > 0 && dy > 0) || (ay < 0 && by < 0 && dy < 0)) continue;
    // In the plane across the line: y, and height square to it.
    const ha = az * c - ax * s, hb = bz * c - bx * s, hd = dz * c - dx * s, u = by * hd - dy * hb, v = dy * ha - ay * hd, w = ay * hb - by * ha, q = u + v + w;
    if (Math.abs(q) < 1e-9 || !((u >= 0 && v >= 0 && w >= 0) || (u <= 0 && v <= 0 && w <= 0))) continue;
    const t = (u * (ax * c + az * s) + v * (bx * c + bz * s) + w * (dx * c + dz * s)) / q; if (t < 0.02 || t > far) continue;
    // Of two faces lying together the port counts.
    const dk = g.k[i / 3] === K.DARK; if (!best || (dk && best.kind !== K.DARK ? t < best.t + 0.12 : !dk && best.kind === K.DARK ? t < best.t - 0.12 : t < best.t)) best = { t, kind: g.k[i / 3], n: [g.n[i], g.n[i + 1], g.n[i + 2]] };
  }
  return best;
}
/** Thickness of the barrel where it passes the shield. */
export function thick(b: Geo, x: number) { let r = 0; for (let i = 0; i < b.p.length; i += 3) if (Math.abs(b.p[i]) < x + 0.6 && b.p[i] > x - 0.6 && b.k[i / 3] !== K.CANVAS) r = Math.max(r, Math.min(Math.abs(b.p[i + 1]), Math.abs(b.p[i + 2]) || 9)); return r; }

/** Guns that rise little turn on trunnions close behind the port. Where a drawing has them deep in the house, bring them forward and leave the gun where it is. */
function forward(m: MountModel, hi: number): MountModel {
  if (hi > 35) return m; const h = m.ys.map((y) => leaves(m.base, [m.tx, y, m.tz], 0, 0, 0, m.muzzle)?.t ?? 0), t = Math.min(...h), keep = Math.min(0.75, m.muzzle * 0.09); if (t < keep + 0.3) return m;
  const d = t - keep, b = new Geo(), s = m.barrel!; b.p = s.p.map((v, i) => (i % 3 ? v : v - d)); b.n = [...s.n]; b.c = [...s.c]; b.k = [...s.k]; b.movers = s.movers; return { ...m, barrel: b, tx: m.tx + d, muzzle: m.muzzle - d };
}

/** Cut the slot in shield and roof as far as the guns rise and dip: a dark strip along the line where each barrel comes through. */
export function open(m: MountModel, lo: number, hi: number): MountModel {
  if (!m.barrel || !m.ys.length || hi - lo < 1) return m; m = forward(m, hi); lo -= 1.5; hi += 1.5; const g = m.base, n = Math.max(2, Math.ceil((hi - lo) / 2.5)), add: [V3, V3, V3, V3][] = [];
  const gun = m.barrel!; for (const y of m.ys) {
    const O: V3 = [m.tx, y, m.tz]; let last: { L: V3; R: V3; n: V3; t: number; dark: boolean } | null = null;
    for (let i = 0; i <= n; i++) {
      const a = (lo + ((hi - lo) * i) / n) * RAD, h = leaves(g, O, a, 0, 0, m.muzzle); if (!h) { last = null; continue; }
      const r = Math.max(0.05, thick(gun, h.t) || 0.06) * 1.25, c = Math.cos(a), s = Math.sin(a), out = h.n[0] * c + h.n[2] * s < 0 ? -0.03 : 0.03, P = (e: number): V3 => [O[0] + c * h.t + h.n[0] * out, y + e * r, O[2] + s * h.t + h.n[2] * out];
      const now = { L: P(1), R: P(-1), n: h.n, t: h.t, dark: h.kind === K.DARK };
      if (last && !(last.dark && now.dark) && Math.abs(last.t - now.t) < 0.9 + 0.3 * h.t) add.push([last.R, last.L, now.L, now.R]);
      else if (!now.dark) { const q = Math.hypot(h.n[0], h.n[2]) || 1, d = Math.max(0.06, h.t * 0.06), X = (-h.n[2] / q) * d, Z = (h.n[0] / q) * d, M = (v: V3, e: number): V3 => [v[0] + X * e, v[1], v[2] + Z * e]; add.push([M(now.R, -1), M(now.L, -1), M(now.L, 1), M(now.R, 1)]); } // another plate: a patch of its own
      // Room for the barrel itself above the highest line and below the lowest.
      if (i === n && !now.dark) { const u = leaves(g, O, a, 0, r * 0.8, m.muzzle); if (u && u.kind !== K.DARK && Math.abs(u.t - h.t) < 1.5) { const Q = (e: number): V3 => [O[0] - s * r + c * u.t + u.n[0] * 0.03, y + e * r, O[2] + c * r + s * u.t + u.n[2] * 0.03]; add.push([now.R, now.L, Q(1), Q(-1)]); } }
      last = now;
    }
  }
  if (!add.length) return m; const o = new Geo(); o.p = [...g.p]; o.n = [...g.n]; o.c = [...g.c]; o.k = [...g.k]; o.movers = g.movers;
  for (const [a, b, c, d] of add) { o.quad(a, b, c, d, DK, K.DARK); o.quad(d, c, b, a, DK, K.DARK); }
  return { ...m, base: o };
}
