import { aerials, runningGear } from './running_gear.ts';
import { hullSonar } from './sonars.ts';
import { HULLS_BIG } from './hulls_big.ts';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import { hullAt } from '../sim/ships.ts';
import { SUBS_FLEET } from './hulls_sub.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, mountsBase } from './yard.ts';
import type { SailLine } from './boatwaves.ts';
import type { Spin } from './yard.ts';
import { FLEET } from './hulls_ww2.ts';
import { HULLS_IJN } from './hulls_ijn.ts';
import { FLEET_MOD } from './hulls_mod.ts';
import { HULLS_CV } from './hulls_cv.ts';
import { HULLS_NEW } from './hulls_new.ts';
import { HULLS_LATE } from './hulls_late.ts';
import { HULLS_AMPH } from './hulls_amph.ts';
import { HULLS_CW } from './hulls_cw.ts';
import { HULLS_WW2B } from './hulls_ww2b.ts';
import { HULLS_WW1 } from './hulls_ww1.ts';
import { HULLS_US } from './hulls_us.ts';
import { planEntry } from './hulls_plan.ts';

function iowa(c: ShipClass) {
  const p = PAINT.USA, y = new Yard(c, p, hex(0x8a7c66), K.TEAK), g = y.g;
  y.deckAt = (x) => (x > 107 ? [shade(p.roof, 1), K.DECK] : [y.deck, y.deckKind]); y.hull(hex(0x6a7784), hex(0x1a1c1f), hex(0x6e322b), 0.9, 6.5, 2.5, 1.8, [3.2, 2.6]); y.rails(-132, 130, 2.6);
  mountsBase(y, (w) => (w === 'us16_50' ? -5.7 : w === 'us40q' ? 2.9 : w === 'us5_38t' ? -2.2 : 0));
  y.tier(-56, 31, 9.6, 8.2, 6.4, 9.4, { ch: 2.5 }); y.tier(-37, 16, 14.2, 14.2, 6.4, 9.4, { ch: 3 }); y.tier(-51, 28, 7.6, 7.2, 9.4, 12.2, { ch: 2 }); y.tier(-26, 6, 11.9, 11.9, 9.4, 12.2, { ch: 2 });
  y.tier(-36, 26, 5.6, 6, 12.2, 15.0, { ch: 2 }); y.tier(-10, 20, 5, 5, 15, 17.6, { ch: 1.6 });
  // Armored conning tower, bridge wings and the tall forward tower.
  g.cyl(23, 0, 9, 21, 2.9, 2.7, p.steel, p.roof, K.STEEL, 1, 24); y.tier(14, 27, 8.2, 5.4, 17.6, 20, { ch: 2.6 }); y.tier(3, 14.5, 4.2, 3.4, 17.6, 25, { ch: 1.2 }); y.tier(4, 13.5, 4.8, 4.2, 25, 25.6, { ch: 1.4, rail: false }); y.coam([[4, -4.8], [13.5, -4.2], [13.5, 4.2], [4, 4.8]], 25.6, 0.9);
  g.cyl(8.4, 0, 25, 32, 2.6, 2.6, p.steel, p.roof, K.STEEL, 0.85, 20); y.director(8.4, 0, 31.4, 35.4, 2.4, 4.1, true);
  y.funnel(-4.2, 12, 28, 4.6, 3.3, 1.2, 1.6); y.funnel(-29.5, 12, 26, 4.6, 3.3, 1.2, 1.6);
  y.mast(1.6, 25, 46, [[36, 5.2], [40, 3]], 0); g.cyl(1.6, 0, 41, 42.2, 0.4, 0.3, p.steel); y.turn('search', 1.6, 0, 42.2, 5.2, () => { const g = y.g; g.tube([1.8, 0, 44.6], [2.6, 0, 44.6], 1.5, 2.6, shade(p.steel, 0.85), 20, K.GRATE); g.tube([1.6, 0, 42.2], [1.8, 0, 44.6], 0.3, 0.3, p.steel); g.tube([2.6, 0, 44.6], [4.1, 0, 44.6], 0.08, 0.18, p.steel); });
  y.mast(-34.6, 14, 38, [[33, 3.6]], 0);
  y.director(18, 0, 20, 25.4, 1.9, 2.4, true); y.director(-49.5, 0, 12.2, 18.6, 1.9, 2.4, true); for (const s of [1, -1]) y.director(-10, s * 8.3, 12.2, 19.6, 1.9, 2.2, true);
  g.cyl(-43.5, 0, 12.2, 21.5, 3.6, 3.6, p.steel, p.roof, K.STEEL, 0.55, 20); y.director(-43.5, 0, 21, 25, 2.2, 4, true);
  for (const s of [1, -1]) { y.light(-3.8, s * 5.2, 21); y.light(-28.5, s * 5.2, 19.5); y.boat(-17, s * 7.8, 12.5, 8.5, 2.4); for (let i = 0; i < 4; i++) y.raft(-41 + i * 2.6, s * 6.4, 12.4); for (let i = 0; i < 3; i++) y.raft(18 + i * 2.6, s * 8.6, 9.6); }
  for (const s of [1, -1]) { y.catapult(-120.5, s * 6.2, 6.7, 20.5, s * 0.06); }
  y.crane(-133.3, 0, 6.3, 5, -124.5, 0, 14.6);
  y.iowaBow(false);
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
  for (const s of [1, -1]) { y.tier(-9.6, 3.4, 3, 3, 9.2, 14.4, { ch: 0.4, y: 7.4 * s, rail: false }); y.light(-2.5, s * 5.2, 18); y.light(4.6, s * 5.2, 18.6); y.crane(-10.8, s * 11.4, 9.2, 4.75, -20.5, s * 9.6, 16); y.boat(-15.5, s * 6.4, 13, 11, 2.9); y.boat(-26.5, s * 8.9, 9.8, 9, 2.6); y.boat(3.5, s * 9.6, 14.7, 10, 2.6); for (let i = 0; i < 3; i++) y.raft(30 + i * 2.4, s * 8.2, 9.4); }
  y.catapult(-13, 0, 9.3, 32, Math.PI / 2);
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
  y.mast(14.3, 8, 29, [[21, 3.4], [25, 1.8]], 0); y.turn('search', 14.3, 0, 26, 2.6, () => y.g.box(14.3, 0, 26, 0.35, 2.6, 1.5, shade(p.steel, 0.9), shade(p.steel, 1.3), K.GRATE)); y.turn('search', 14.3, 0, 29, 1.1, () => y.g.box(14.3, 0, 29, 0.3, 1.1, 0.5, p.steel, shade(p.steel, 1.4)));
  for (const s of [1, -1]) { y.light(-3.4, s * 2.3, 9); y.boat(9.6, s * 4.3, 6.3, 7.6, 2.0); y.raft(4.6, s * 3.6, 4.0, 0); y.raft(-15, s * 4.3, 3.2); y.raft(-24.5, s * 3.9, 3.2); y.raft(-34.8, s * 3.7, 3.2); for (let i = 0; i < 3; i++) g.cyl(-6 - i * 1.2, s * 2.7, 5.6, 6.7, 0.32, 0.32, p.steel, shade(p.roof, 1.3)); g.tube([-54.5, s * 1.4, 3.2], [-52.2, s * 1.4, 3.2], 0.45, 0.45, hex(0x8a8d8a), 10); }
  y.anchors(44, 50.5, 0.8, 0.9, 0.55); y.breakwater(42.5, 1.6, 0.8);
  y.clutter(-50, 50, 26, [[37.6, 0, 7], [30, 0, 7], [2.4, 0, 6], [-11.3, 0, 6], [-31, 0, 6], [-39.3, 0, 7], [18, 0, 11], [-20, 0, 7], [47, 0, 3]]);
  y.flag('USA', 13.4, 23, 1.7);
  return y;
}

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

export interface HullModel { /** catalogue gear aboard */ fitted: Yard['fitted']; spins: Spin[]; sail?: SailLine; geo: Geo; paint: string; funnels: V3[] }
const BUILD: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  iowa: { f: iowa, paint: 'USA', funnels: [[-5.4, 0, 28.5], [-30.7, 0, 26.5]] }, bismarck: { f: bismarck, paint: 'Germany', funnels: [[-2.5, 0, 26]] },
  fletcher: { f: fletcher, paint: 'USA', funnels: [[8.1, 0, 15], [-6.3, 0, 14.4]] }, typeVII: { f: typeVII, paint: 'uboat', funnels: [[-30, 0, 0.4]] }, ...SUBS_FLEET, ...FLEET, ...HULLS_IJN, ...FLEET_MOD, ...HULLS_WW1, ...HULLS_WW2B, ...HULLS_CW, ...HULLS_CV, ...HULLS_NEW, ...HULLS_LATE, ...HULLS_AMPH, ...HULLS_BIG, ...HULLS_US, tirpitz: { f: bismarck, paint: 'Germany', funnels: [[-2.5, 0, 26]] },
};
export const buildHull = (c: ShipClass): HullModel => { const b = BUILD[c.id] ?? planEntry(c.id)!; const y = b.f(c); hullSonar(y); runningGear(y); aerials(y); return { fitted: y.fitted, spins: y.spins, sail: y.sail, geo: y.g, paint: b.paint, funnels: b.funnels }; };
