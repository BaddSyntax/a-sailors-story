import { trim } from './deckpaint.ts';
import type { RigPart } from './riglayer.ts';
import { settle } from './directors.ts';
import { clearHoles } from './fittings.ts';
import { aerials, runningGear } from './running_gear.ts';
import { hullSonar } from './sonars.ts';
import { HULLS_BIG } from './hulls_big.ts';
import { HULLS_X } from '#extra/hulls.ts';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { hullAt } from '../sim/ships.ts';
import { SUBS_FLEET } from './hulls_sub.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard } from './yard.ts';
import type { SailLine } from './boatwaves.ts';
import type { FlagSpot } from './flagcloth.ts';
import type { Spin } from './yard.ts';
import { FLEET_MOD } from './hulls_mod.ts';
import { HULLS_CV } from './hulls_cv.ts';
import { HULLS_NEW } from './hulls_new.ts';
import { HULLS_LATE } from './hulls_late.ts';
import { HULLS_AMPH } from './hulls_amph.ts';
import { HULLS_CW } from './hulls_cw.ts';
import { HULLS_WW2B } from './hulls_ww2b.ts';
import { HULLS_WW1 } from './hulls_ww1.ts';
import { REFIT } from './refit.ts';




import { HULLS_US } from './hulls_us.ts';
import { planEntry } from './hulls_plan.ts';
import { HULLS_CUSHION } from './hulls_cushion.ts';
import { subEntry } from './subs_plan.ts';

/** Type VIIC from the builder's general plan: a slim planked casing riding on wide saddle tanks that are nearly awash. */
function typeVII(c: ShipClass) {
  const p = PAINT.uboat, y = new Yard(c, p, hex(0x4a4a46), K.SLAT), g = y.g, L = c.L, low = hex(0x3d4448), side = hex(0x707a7f), wet = hex(0x566065), both = (f: (s: number) => void) => { f(1); f(-1); };
  // Keel line: long flat keel, raked stem, cut-up stern.
  const keel = (x: number) => (x > 18 ? -4.8 + 6.6 * Math.pow((x - 18) / 15.55, 2.4) : x < -16 ? -4.8 + 1.1 * Math.min(1, (-16 - x) / 2) + 3.9 * Math.pow(Math.max(0, (-18 - x) / 15.55), 1.4) : -4.8);
  const N = 90, st: { x: number; d: number; w: number; z: number }[] = []; for (let i = 0; i <= N; i++) { const u = i / N, x = (0.5 - 0.5 * Math.cos(u * Math.PI) - 0.5) * L * 0.9999, a = hullAt(c, x), b = hullAt(c, x, true); st.push({ x, d: Math.max(0.03, a.hb), w: Math.max(0.03, b.hb), z: a.z }); }
  for (let n = 0; n < 6; n++) for (const f of ['d', 'w', 'z'] as const) { const o = st.map((s) => s[f]); for (let i = 1; i < N; i++) st[i][f] = (o[i - 1] + 2 * o[i] + o[i + 1]) / 4; }
  const ring = (o: typeof st[0], s: number): V3[] => { const k = o.w / 3.1, q = (o.z - keel(o.x)) / (o.z + 4.8), Z = (z: number) => o.z - (o.z - z) * q, base = Math.min(o.w * 0.97, o.d * 1.34), P = (yy: number, z: number): V3 => [o.x, s * yy, Z(z)];
    return [P(0, -4.8), P(0.28 * k, -4.8), P(0.3 * k, -4.3), P(1.35 * k, -3.95), P(2.25 * k, -3.1), P(2.9 * k, -2.0), P(3.1 * k, -1.1), P(3.0 * k, -0.45), P(2.65 * k, 0.05), P(Math.max(base, 2.2 * k), 0.3), P(base, 0.42), P(base * 0.95, 0.62), P(o.d + 0.1, o.z - 0.22), P(o.d, o.z)]; };
  both((s) => g.skin(st.map((o) => ring(o, s)), (_, k) => (k < 6 ? low : k < 8 ? wet : side), K.HULL, false));
  for (let i = 0; i < N; i++) { const a = st[i], b = st[i + 1]; g.quad([a.x, -a.d, a.z], [b.x, -b.d, b.z], [b.x, b.d, b.z], [a.x, a.d, a.z], y.deck, K.SLAT); both((s) => g.tube([a.x, s * a.d, a.z], [b.x, s * b.d, b.z], 0.05, 0.05, shade(side, 1.15), 4, K.STEEL, false)); }
  // Rows of free-flooding slots along the casing, the class trademark.
  both((s) => { for (let x = -29; x < 31; x += 0.62) { if (x > -7 && x < 7.5) continue; const hb = y.hb(x), z = y.z(x); g.box(x, s * (hb * 1.13 + 0.05), z - 0.62, 0.34, 0.12, 0.2, p.dark, p.dark, K.DARK); if (x > 13) g.box(x + 0.3, s * (hb * 1.08 + 0.07), z - 0.3, 0.3, 0.1, 0.14, p.dark, p.dark, K.DARK); } });
  // Conning tower: faired front, waist, and the round railed gun platform behind.
  const half = (pts: P2[]): P2[] => [...pts, ...[...pts].reverse().map(([a, b]): P2 => [a, -b])], key: P2[] = [[4.85, 0], [4.72, 0.46], [4.32, 0.84], [3.5, 1.06], [2.2, 1.13], [0.8, 1.08], [-0.15, 0.9], [-0.52, 0.5], [-0.6, 0]],
    fair = key.slice(0, -1).flatMap((_, i): P2[] => { const q = (j: number): P2 => (j < 0 ? [key[1][0], -key[1][1]] : j >= key.length ? [key[key.length - 2][0], -key[key.length - 2][1]] : key[j]), [a, b, e, f] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; return [0, 1, 2, 3].map((n): P2 => { const t = n / 4, m = (k: 0 | 1) => 0.5 * (2 * b[k] + (e[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * e[k] - f[k]) * t * t + (3 * b[k] - a[k] - 3 * e[k] + f[k]) * t * t * t); return [m(0), Math.max(0.02, m(1))]; }); }), tw = half([...fair, [-0.6, 0.02]]), dz = 1.5, slat = hex(0x45423b), rim = shade(p.steel, 1.2);
  g.prism(half([[6.2, 0.02], [5.7, 0.36], [4.6, 0.62], [4.5, 0.02]]), dz, 2.35, p.steel, shade(p.steel, 1.1), K.STEEL); g.cyl(5.35, 0, 2.3, 2.75, 0.3, 0.3, p.steel, rim);
  g.prism(tw, dz, 3.7, p.steel, slat, K.SLAT); // The bridge wall is open aft, on to the gun platform.
  const wall = fair.filter(([a]) => a > -0.42); for (let i = 0; i < wall.length - 1; i++) { const a = wall[i], b = wall[i + 1], n = (q: P2): P2 => [2 + (q[0] - 2) * 0.97, q[1] * 0.92], u = n(a), v = n(b); both((s) => { const Q = (A: P2, B: P2, col: V3, e: number) => { const q: V3[] = [[A[0], s * A[1], 3.7], [B[0], s * B[1], 3.7], [B[0], s * B[1], 5], [A[0], s * A[1], 5]]; if (s * e > 0) g.quad(q[0], q[1], q[2], q[3], col, K.STEEL); else g.quad(q[1], q[0], q[3], q[2], col, K.STEEL); }; Q(a, b, p.steel, 1); Q(u, v, shade(p.steel, 0.85), -1); const T: V3[] = [[a[0], s * a[1], 5], [b[0], s * b[1], 5], [v[0], s * v[1], 5], [u[0], s * u[1], 5]]; if (s > 0) g.quad(T[0], T[1], T[2], T[3], rim, K.STEEL); else g.quad(T[3], T[2], T[1], T[0], rim, K.STEEL); }); }
  for (let i = 0; i < fair.length - 1; i++) { const f = tw[i], h = tw[i + 1]; both((s) => { if (h[0] > -0.42) g.quad([f[0], s * f[1], 5], [f[0] + 0.16, s * (f[1] + 0.14), 5.12], [h[0] + 0.1, s * (h[1] + 0.16), 5.12], [h[0], s * h[1], 5], rim, K.STEEL); g.quad([f[0], s * f[1], 3.95], [f[0] + 0.12, s * (f[1] + 0.1), 3.88], [h[0] + 0.06, s * (h[1] + 0.12), 3.88], [h[0], s * h[1], 3.95], rim, K.STEEL); }); }
  g.cyl(-2.6, 0, 3.5, 3.66, 1.72, 1.6, p.steel, slat, K.SLAT, 1, 28); g.box(-0.7, 0, 3.5, 1.5, 1.9, 0.16, p.steel, slat, K.SLAT); g.cyl(-2.6, 0, dz, 3.5, 0.42, 0.42, p.steel, null); both((s) => { g.tube([-3.6, s * 0.7, dz], [-3.2, s * 0.6, 3.5], 0.06, 0.06, p.steel, 5); g.tube([-1.6, s * 0.7, dz], [-1.9, s * 0.8, 3.5], 0.06, 0.06, p.steel, 5); });
  for (const zz of [4.15, 4.65]) { const n = 22; for (let i = 0; i < n; i++) { const q = (j: number): V3 => { const a = 1.05 + (4.18 * j) / n; return [-2.6 + Math.cos(a) * 1.68, Math.sin(a) * 1.56, zz]; }; g.tube(q(i), q(i + 1), 0.03, 0.03, rim, 4, K.STEEL, false); if (i % 3 === 0) { const a = q(i); g.tube([a[0], a[1], 3.6], [a[0], a[1], 4.65], 0.03, 0.03, rim, 4); } } }
  // Bridge fittings: both periscopes, aiming sight, hatch, compass, direction finder.
  g.cyl(1.55, 0, 3.7, 5.1, 0.24, 0.2, p.steel, rim); g.tube([1.55, 0, 5.1], [1.55, 0, 6.1], 0.11, 0.07, p.dark, 8); g.cyl(3.95, 0, 3.7, 4.7, 0.2, 0.17, p.steel, rim); g.tube([3.95, 0, 4.7], [3.95, 0, 5.35], 0.09, 0.05, p.dark, 8);
  g.cyl(2.75, 0, 3.7, 4.75, 0.09, 0.09, p.steel, rim); g.box(2.75, 0, 4.75, 0.34, 0.26, 0.16, p.dark, shade(p.steel, 0.7)); g.cyl(2.35, 0.55, 3.7, 3.8, 0.34, 0.34, p.dark, shade(p.steel, 1.05), K.STEEL, 1, 16); g.cyl(0.55, -0.45, 3.7, 4.1, 0.3, 0.3, p.steel, rim); g.box(0.1, 0.55, 3.7, 0.7, 0.5, 0.35, p.steel, rim);
  for (let i = 0; i < 12; i++) { const q = (j: number): V3 => { const a = (j / 12) * 6.2832; return [3.3, -0.8 + Math.cos(a) * 0.26, 5.35 + Math.sin(a) * 0.26]; }; g.tube(q(i), q(i + 1), 0.03, 0.03, rim, 4, K.STEEL, false); } both((s) => g.tube([1.0, s * 1.18, dz], [1.0, s * 1.18, 4.9], 0.1, 0.1, p.steel, 7)); both((s) => g.box(3.9, s * 1.02, 4.2, 0.3, 0.1, 0.3, s > 0 ? hex(0x7c2b26) : hex(0x2d6a45)));
  // Deck: gun platform, loading hatches, storage lids, capstan, bollards, stanchions and cleats.
  g.cyl(8.6, 0, y.z(8.6) - 0.05, y.z(8.6) + 0.06, 1.05, 1.05, p.steel, shade(p.steel, 0.8), K.DECK, 1, 24); const lid = (x: number, yy: number, l: number, w: number) => { const z = y.z(x); g.box(x, yy, z - 0.05, l + 0.08, w + 0.08, 0.06, p.dark, p.dark, K.DARK); g.box(x, yy, z, l, w, 0.03, y.deck, shade(y.deck, 1.18), K.SLAT); };
  lid(14.4, 0, 2.3, 0.8); lid(-15.4, 0, 2.3, 0.75); for (const x of [18, 19.2, 20.4, 21.6]) lid(x, 0.42, 1, 0.5); for (const x of [-8.5, -10, -19, -20.4]) both((s) => lid(x, s * 0.55, 1.1, 0.5)); lid(23.8, -0.3, 1.5, 0.45);
  for (const x of [11.8, -12.2, -23]) { g.cyl(x, 0, y.z(x), y.z(x) + 0.1, 0.4, 0.4, p.steel, shade(p.steel, 1.05), K.STEEL, 1, 18); g.box(x, 0, y.z(x) + 0.1, 0.5, 0.06, 0.05, p.dark); }
  g.cyl(26.2, 0, y.z(26.2), y.z(26.2) + 0.45, 0.24, 0.2, p.steel, rim); g.cyl(28.2, 0.22, y.z(28.2), y.z(28.2) + 0.5, 0.13, 0.13, p.dark, p.steel); both((s) => { for (const x of [-26, -21, -11, 11, 17, 25]) for (const d of [-0.22, 0.22]) g.cyl(x + d, s * (y.hb(x) - 0.16), y.z(x), y.z(x) + 0.26, 0.08, 0.08, p.dark, p.steel); });
  // Bow plane and stern gear guards showing through clear water.
  both((s) => { g.prism([[25.2, s * 0.5], [27.6, s * 0.4], [27.2, s * 2.1], [26.6, s * 2.4], [25.5, s * 2.4]], -1.75, -1.6, low, low); g.prism([[-29.9, s * 0.4], [-27.2, s * 0.6], [-27.5, s * 2.4], [-29.5, s * 2.4]], -2.5, -2.35, low, low); g.tube([-26, s * 1.5, -3], [-28.6, s * 1.5, -3], 0.18, 0.12, low, 7); g.box(-30.4, s * 0.7, -3.8, 1.3, 0.1, 2.2, low); });
  // Net-cutter stem and jumping wires with their insulators.
  g.tube([31.6, 0, 2.2], [33.2, 0, 3.1], 0.05, 0.05, p.dark, 5); g.tube([32.8, 0, 2.3], [33.2, 0, 3.1], 0.05, 0.05, p.dark, 5); g.tube([4.6, 0, 5.3], [33.1, 0, 3.05], 0.022, 0.022, p.dark, 4); both((s) => { g.tube([-4.1, s * 0.8, 4.65], [-25.4, 0, 2.7], 0.022, 0.022, p.dark, 4); g.tube([-25.9, s * 0.3, 1.1], [-25.4, 0, 2.7], 0.05, 0.04, p.steel, 5); }); g.tube([-25.4, 0, 2.7], [-32.8, 0, 0.9], 0.022, 0.022, p.dark, 4); for (const t of [0.06, 0.09, 0.12]) g.tube([4.6 + 28.5 * t, 0, 5.3 - 2.25 * t], [4.75 + 28.5 * t, 0, 5.29 - 2.25 * t], 0.07, 0.07, hex(0xc9c5b8), 6);
  y.flag('Germany', -4.4, 5.6, 0.6); y.sail = { lead: [[1.5, 5.4], [2.4, 4.85], [5, 4.85]], trail: [[1.5, -0.6], [5, -0.6]], w: 1.08, scope: 1.55, tips: [[1.55, 6.1]] }; return y;
}

export interface HullModel { /** masts that carry sail, foremost first */ rigs: RigPart[]; /** paint of the guns let into the side */ side?: string; /** catalogue gear aboard */ fitted: Yard['fitted']; spins: Spin[]; flags: FlagSpot[]; sail?: SailLine; geo: Geo; paint: string; funnels: V3[] }
const BUILD: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  typeVII: { f: typeVII, paint: 'uboat', funnels: [[-30, 0, 0.4]] }, ...SUBS_FLEET, ...FLEET_MOD, ...HULLS_WW1, ...HULLS_WW2B, ...HULLS_CW, ...HULLS_CV, ...HULLS_NEW, ...HULLS_LATE, ...HULLS_AMPH, ...HULLS_BIG, ...HULLS_X, ...HULLS_US,
  ...REFIT, ...HULLS_CUSHION,
};
/** A flag staff drawn beside a mast gets two brackets to hold it there. */
function gaffs(y: Yard) {
  const P = y.g.p, n = P.length; for (const f of y.flags) {
    const fy = f.y ?? 0; let held = false; const best = [0.5, -1.2].map((k) => { const z = f.z + k * f.s * 0.6; let d = 5, at: V3 | null = null;
      for (let i = 0; i < n && !held; i += 9) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const u = i + a * 3, v = i + b * 3; if (P[u + 2] > z === P[v + 2] > z) continue; const t = (z - P[u + 2]) / (P[v + 2] - P[u + 2]), X = P[u] + (P[v] - P[u]) * t, Y = P[u + 1] + (P[v + 1] - P[u + 1]) * t, r = Math.hypot(X - f.x, Y - fy); if (r > 0.12 && r < 0.3) held = true; if (r > 0.12 && r < d) { d = r; at = [X, Y, z]; } } return at; });
    if (!held) for (const q of best) if (q) y.g.tube([f.x, fy, q[2]], [q[0] + Math.sign(q[0] - f.x) * 0.1, q[1], q[2]], 0.05, 0.05, y.p.steel, 4);
  }
}
/** Runs `f` with the masts standing in the hull, for work that looks for something to hold on to. */
function stepped(y: Yard, f: () => void) {
  if (!y.rigs.length) return f(); y.rigs.sort((a, b) => b.x - a.x); const m0 = y.rigs[0]; if (!m0.sprit && y.boom) { m0.sprit = y.boom; for (const k of [0.45, 0.75, 1]) { const z = m0.z0 + (m0.top - m0.z0) * k; m0.g.tube(y.boom, [m0.lean(z) + 0.7, 0, z], 0.03, 0.03, [0.024, 0.02, 0.016], 3, 0, false); } } const g = y.g, n = g.k.length; for (const r of y.rigs) for (const k of ['p', 'n', 'c', 'k'] as const) for (const v of r.g[k]) g[k].push(v); const m = g.k.length - n; f(); g.p.splice(n * 3, m * 3); g.n.splice(n * 3, m * 3); g.c.splice(n * 3, m * 3); g.k.splice(n, m);
}
export const buildHull = (c: ShipClass): HullModel => { const b = BUILD[c.id] ?? planEntry(c.id) ?? subEntry(c.id)!; const y = b.f(c); trim(y.g); hullSonar(y); runningGear(y); stepped(y, () => aerials(y)); clearHoles(y.g); stepped(y, () => { gaffs(y); settle(y.spins, y.g.p); }); return { rigs: y.rigs, fitted: y.fitted, spins: y.spins, flags: y.flags, sail: y.sail, geo: y.g, side: (b as { side?: string }).side, paint: b.paint, funnels: b.funnels }; };
