/* Do the mounts fit the ships? Looks at the drawn geometry only. Used by fit.test.ts; by hand: node src/tests/fitcheck.ts [ship ...] */
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { MountDef, ShipClass } from '../sim/shipdef.ts';
import { PLANS, isCase } from '../sim/shipplan.ts';
import { buildHull } from '../render/hulls.ts';
import { mountModel } from '../render/mounts.ts';

type Pts = number[]; const Q = 0.25, DEG = Math.PI / 180;
/** Points spread over the triangles of a ship, only where a mount stands: every triangle is first held against a grid of the places that matter. */
function gather(p: ArrayLike<number>, d: number, use: Uint8Array): Float32Array {
  let out = new Float32Array(1 << 16), k = 0; const cell = (v: number) => Math.max(0, Math.min(519, Math.floor(v) + 260)), wide = (v: number) => Math.max(0, Math.min(179, Math.floor(v) + 90));
  for (let i = 0; i < p.length; i += 9) {
    const ax = p[i], ay = p[i + 1], az = p[i + 2], ux = p[i + 3] - ax, uy = p[i + 4] - ay, uz = p[i + 5] - az, vx = p[i + 6] - ax, vy = p[i + 7] - ay, vz = p[i + 8] - az;
    const x0 = cell(Math.min(ax, ax + ux, ax + vx)), x1 = cell(Math.max(ax, ax + ux, ax + vx)), y0 = wide(Math.min(ay, ay + uy, ay + vy)), y1 = wide(Math.max(ay, ay + uy, ay + vy)); let hit = false; for (let a = x0; a <= x1 && !hit; a++) for (let b = y0; b <= y1; b++) if (use[a * 180 + b]) { hit = true; break; } if (!hit) continue;
    const n = Math.max(1, Math.ceil(Math.hypot(ux, uy, uz) / d)), m = Math.max(1, Math.ceil(Math.hypot(vx, vy, vz) / d)), big = (n + 1) * (m + 1) * 3; if (k + big > out.length) { const o = new Float32Array(Math.max(out.length * 2, k + big)); o.set(out); out = o; }
    for (let a = 0; a <= n; a++) { const s = a / n; for (let b = 0; b <= m; b++) { const t = b / m; if (s + t > 1.0001) break; const x = ax + ux * s + vx * t, y = ay + uy * s + vy * t; if (!use[cell(x) * 180 + wide(y)]) continue; out[k] = x; out[k + 1] = y; out[k + 2] = az + uz * s + vz * t; k += 3; } }
  }
  return out.subarray(0, k);
}
/** Points spread over triangles, `d` metres apart. */
function spread(p: ArrayLike<number>, d: number, out: Pts = [], near?: (x0: number, x1: number, y0: number, y1: number) => boolean): Pts {
  for (let i = 0; i < p.length; i += 9) {
    const ax = p[i], ay = p[i + 1], az = p[i + 2], ux = p[i + 3] - ax, uy = p[i + 4] - ay, uz = p[i + 5] - az, vx = p[i + 6] - ax, vy = p[i + 7] - ay, vz = p[i + 8] - az;
    if (near && !near(Math.min(ax, ax + ux, ax + vx), Math.max(ax, ax + ux, ax + vx), Math.min(ay, ay + uy, ay + vy), Math.max(ay, ay + uy, ay + vy))) continue;
    const n = Math.max(1, Math.ceil(Math.hypot(ux, uy, uz) / d)), m = Math.max(1, Math.ceil(Math.hypot(vx, vy, vz) / d));
    for (let a = 0; a <= n; a++) for (let b = 0; b <= m; b++) { const s = a / n, t = b / m; if (s + t > 1.0001) continue; out.push(ax + ux * s + vx * t, ay + uy * s + vy * t, az + uz * s + vz * t); }
  }
  return out;
}
interface Body { /** by quarter-metre column: lowest and highest point */ col: Map<number, [number, number]>; /** the same less a quarter-metre skin, as a grid */ lo: Float32Array; hi: Float32Array; h: number; n: number; r: number; low: number; pts: Pts; gun: Pts; gr: number }
const key = (x: number, y: number) => (Math.round(x / Q) + 500) * 1000 + Math.round(y / Q) + 500, bodies = new Map<string, Body>();
function body(w: string, paint: string): Body {
  const id = w; let b = bodies.get(id); if (b) return b; const m = mountModel(w, paint), pts = spread(m.base.p, 0.2); b = { col: new Map(), lo: new Float32Array(0), hi: new Float32Array(0), h: 0, n: 0, r: 0, low: 1e9, pts, gun: [], gr: 0 };
  for (let i = 0; i < pts.length; i += 3) { const k = key(pts[i], pts[i + 1]), z = pts[i + 2], c = b.col.get(k); b.r = Math.max(b.r, Math.hypot(pts[i], pts[i + 1])); b.low = Math.min(b.low, z); if (!c) b.col.set(k, [z, z]); else { c[0] = Math.min(c[0], z); c[1] = Math.max(c[1], z); } }
  const h = (b.h = Math.ceil(b.r / Q) + 1), n = (b.n = h * 2 + 1); b.lo = new Float32Array(n * n).fill(1e9); b.hi = new Float32Array(n * n).fill(-1e9);
  for (let i = 1; i < n - 1; i++) for (let j = 1; j < n - 1; j++) { let lo = -1e9, hi = 1e9; for (const [p, q] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = b.col.get((i - h + p + 500) * 1000 + j - h + q + 500); if (c) { lo = Math.max(lo, c[0]); hi = Math.min(hi, c[1]); } else lo = 1e9; } b.lo[i * n + j] = lo + 0.3; b.hi[i * n + j] = hi - 0.2; }
  if (m.barrel) { const g = spread(m.barrel.p, 0.4); for (const y of m.ys) for (let i = 0; i < g.length; i += 3) { b.gun.push(g[i] + m.tx, g[i + 1] + y, g[i + 2] + m.tz); b.gr = Math.max(b.gr, g[i] + m.tx); } }
  bodies.set(id, b); return b;
}
/** Is the point well inside the solid body of the mount? */
const inside = (b: Body, x: number, y: number, z: number) => { const i = Math.round(x / Q) + b.h, j = Math.round(y / Q) + b.h; if (i < 0 || j < 0 || i >= b.n || j >= b.n) return false; const k = i * b.n + j; return z > b.lo[k] && z < b.hi[k]; };
export interface Fit { ship: string; i: number; w: string; kind: 'floats' | 'overhangs' | 'sunk' | 'blocked' | 'touches' | 'barrel'; n: number; what: string }
export const fixed = (w: string) => { const q = WEAPONS[w]; return q.kind !== 'gun' && !q.train; };
/** Faults plain enough to fail a test. */
export const plain = (f: Fit) => f.n >= { floats: 0.45, overhangs: 0.75, sunk: 12, blocked: 1e9, touches: 13, barrel: 1e9 }[f.kind];
const turns = (m: MountDef, step: number) => { if (fixed(m.w)) return [m.stow ?? m.face]; const a = Math.min(180, m.arc), n = Math.ceil(a / step), r = [m.stow ?? m.face]; for (let i = -n; i <= n; i++) r.push(m.face + (a * i) / n); return r; };
const vox = (x: number, y: number, z: number) => `${Math.round(x * 2)},${Math.round(y * 2)},${Math.round(z * 2)}`, f1 = (v: number) => v.toFixed(1);

/** With `quick`, mounts are looked at as they lie at rest, not trained. */
export function fits(c: ShipClass, quick = false): Fit[] {
  const h = buildHull(c), out: Fit[] = [], ms = c.mounts.map((m, i) => ({ m, i, b: m.z > 0 && !isCase(m.w) ? body(m.w, h.paint) : null })).filter((q) => q.b?.pts.length) as { m: MountDef; i: number; b: Body }[];
  const use = new Uint8Array(520 * 180); for (const { m, b } of ms) { const r = (quick ? b.r : Math.max(b.r, b.gr)) + 0.5; for (let i = Math.floor(m.x - r); i <= Math.floor(m.x + r); i++) for (let j = Math.floor(m.y - r); j <= Math.floor(m.y + r); j++) if (Math.abs(i) < 260 && Math.abs(j) < 90) use[(i + 260) * 180 + j + 90] = 1; }
  const parts = [gather(h.geo.p, 0.3, use)]; for (const s of h.spins) { if (s.kind === 'prop') continue; const a = s.kind === 'search' ? 0 : s.rest - s.face, ca = Math.cos(a), sa = Math.sin(a), g = spread(s.g.p, 0.3), o = new Float32Array(g.length); for (let i = 0; i < g.length; i += 3) { o[i] = s.x + g[i] * ca - g[i + 1] * sa; o[i + 1] = s.y + g[i] * sa + g[i + 1] * ca; o[i + 2] = s.z + g[i + 2]; } parts.push(o); }
  // Sorted into squares of 2 m, so that each mount reads only what stands near it.
  const NX = 260, NY = 90, sq = (x: number, y: number) => (Math.floor(x / 2) + 130) * NY + Math.floor(y / 2) + 45, from = new Uint32Array(NX * NY + 1); for (const p of parts) for (let i = 0; i < p.length; i += 3) from[sq(p[i], p[i + 1]) + 1]++; for (let i = 0; i < NX * NY; i++) from[i + 1] += from[i];
  const pts = new Float32Array(from[NX * NY] * 3), put = from.slice(); for (const p of parts) for (let i = 0; i < p.length; i += 3) { const k = put[sq(p[i], p[i + 1])]++ * 3; pts[k] = p[i]; pts[k + 1] = p[i + 1]; pts[k + 2] = p[i + 2]; }
  const around = (x: number, y: number, r: number, z0: number, z1: number) => { const o: Pts = [], rr = r * r; for (let i = Math.floor((x - r) / 2); i <= Math.floor((x + r) / 2); i++) for (let j = Math.floor((y - r) / 2); j <= Math.floor((y + r) / 2); j++) { const c = (i + 130) * NY + j + 45; for (let k = from[c] * 3, e = from[c + 1] * 3; k < e; k += 3) { const z = pts[k + 2]; if (z <= z0 || z >= z1) continue; const u = pts[k] - x, v = pts[k + 1] - y; if (u * u + v * v < rr) o.push(u, v, z); } } return o; };
  const add = (q: { m: MountDef; i: number }, kind: Fit['kind'], n: number, what: string) => out.push({ ship: c.id, i: q.i, w: q.m.w, kind, n, what });
  for (const q of ms) {
    const { m, b } = q, bot = m.z + b.low, a0 = -(m.stow ?? m.face) * DEG, l = around(m.x, m.y, Math.max(b.r, 0.5) + 0.4, bot - 40, m.z + 14);
    // What is under it: the seat at the middle, and how much of the foot is carried.
    const foot: [number, number][] = []; for (const [k, v] of b.col) if (v[0] < b.low + 0.35) { const x = (Math.floor(k / 1000) - 500) * Q, y = ((k % 1000) - 500) * Q; foot.push([x * Math.cos(a0) - y * Math.sin(a0), x * Math.sin(a0) + y * Math.cos(a0)]); }
    const cx = foot.reduce((s, p) => s + p[0], 0) / foot.length, cy = foot.reduce((s, p) => s + p[1], 0) / foot.length, G = Math.ceil((Math.max(b.r, 0.5) + 0.4) * 2) + 2, W = G * 2 + 1, top = new Float32Array(W * W).fill(-99), spot2 = (x: number, y: number) => (Math.round(x * 2) + G) * W + Math.round(y * 2) + G; let seat = -99, any = false; const rr = Math.max(0.45, b.r * 0.25), rq = rr * rr;
    for (let i = 0; i < l.length; i += 3) { const z = l[i + 2]; if (z > m.z + 0.45) continue; const u = l[i] - cx, v = l[i + 1] - cy; if (z > seat && u * u + v * v < rq) seat = z; const k = spot2(l[i], l[i + 1]); any = true; if (z > top[k]) top[k] = z; }
    // Light guns may stand on the roof of a turret.
    if (bot - seat > 0.2) for (const o of ms) if (o !== q && o.m.z < m.z && Math.hypot(o.m.x - m.x, o.m.y - m.y) < o.b.r) { const t = -(o.m.stow ?? o.m.face) * DEG, p = o.b.pts; for (let i = 0; i < p.length; i += 3) { const z = p[i + 2] + o.m.z; if (z < m.z + 0.45 && z > seat && Math.hypot(o.m.x + p[i] * Math.cos(t) - p[i + 1] * Math.sin(t) - m.x - cx, o.m.y + p[i] * Math.sin(t) + p[i + 1] * Math.cos(t) - m.y - cy) < rr) { seat = z; any = false; } } }
    if (m.w === 'ssn3f') continue; // four missile tubes built into the tower of a submarine, open only in front
    if (WEAPONS[m.w].kind === 'torp') { let roof = 0; const t = m.z + Math.max(0, ...[...b.col.values()].map((v) => v[1])); for (let i = 0; i < l.length; i += 3) if (Math.hypot(l[i], l[i + 1]) < 0.5 && l[i + 2] > t && l[i + 2] < t + 3) roof = 1; if (roof) continue; } // tubes in a house, behind shutters
    if (seat < -0.5) { // inside the hull (submerged tubes, tubes behind doors, cells in a submarine) there is plating overhead; with none, nothing is under it at all
      let over = c.type === 'SS'; for (let i = 0; i < l.length && !over; i += 3) over = l[i + 2] > m.z + 0.45 && Math.hypot(l[i] - cx, l[i + 1] - cy) < rr; if (!over) add(q, 'floats', 40, 'nothing of the ship under it'); continue;
    }
    if (bot - seat > 0.2) add(q, 'floats', bot - seat, `${f1(bot - seat)} m above ${f1(seat)}`);
    else if (any) { const held = foot.filter(([x, y]) => top[spot2(x, y)] > bot - 0.5).length / foot.length; if (held < 0.55 && c.type !== 'SS') add(q, 'overhangs', 1 - held, `only ${Math.round(held * 100)}% of the foot carried`); }
    let rest = 0, worst = 0, at = 0, spot = ''; (quick ? [m.stow ?? m.face] : turns(m, 15)).forEach((d, n) => {
      const ca = Math.cos(d * DEG), sa = Math.sin(d * DEG), hit = new Set<string>(); let far = 0, sx = 0, sy = 0, lo = 99, hi = -99, k = 0; for (let i = 0; i < l.length; i += 3) if (inside(b, l[i] * ca - l[i + 1] * sa, l[i] * sa + l[i + 1] * ca, l[i + 2] - m.z)) { hit.add(vox(l[i], l[i + 1], l[i + 2])); far = Math.max(far, Math.hypot(l[i], l[i + 1])); sx += l[i]; sy += l[i + 1]; lo = Math.min(lo, l[i + 2]); hi = Math.max(hi, l[i + 2]); k++; }
      // A barbette that rises inside the turning part is as it should be.
      if (k && hi < m.z + 1.9 && far < b.r * 0.8 && Math.hypot(sx, sy) / k < 0.75) hit.clear(); if (!n) rest = hit.size; if (hit.size > worst) { worst = hit.size; at = d; spot = `by ${f1(m.x + sx / k)},${f1(m.y + sy / k)} z ${f1(lo)}..${f1(hi)}`; }
    });
    const mid = b.col.get(key(0, 0)); if (mid && rest < 3) for (let i = 0; i < l.length; i += 3) if (Math.hypot(l[i], l[i + 1]) < 0.4 && l[i + 2] > m.z + Math.max(1.3, mid[0] + 0.3) && l[i + 2] < m.z + mid[1] - 0.3) { rest = 99; spot = `a deck at z ${f1(l[i + 2])} runs through it`; break; }
    if (rest > 2) add(q, 'sunk', rest, spot); else if (worst > 4) add(q, 'blocked', worst, `trained ${Math.round(at)}: ${spot}`);
    // Guns lying at rest must not run into the ship, nor swing into her when raised 25 degrees.
    if (!quick && b.gun.length && !fixed(m.w)) { const g = around(m.x, m.y, b.gr + 0.3, m.z - 1, m.z + b.gr + 3), S = new Set<string>(); for (let i = 0; i < g.length; i += 3) S.add(vox(g[i], g[i + 1], g[i + 2])); let w = 0, wd = 0; const hits = (d: number, e: number) => { const ca = Math.cos(-d * DEG), sa = Math.sin(-d * DEG), H = new Set<string>(), mm = mountModel(m.w, h.paint); for (let i = 0; i < b.gun.length; i += 3) { const X = b.gun[i] - mm.tx, Z = b.gun[i + 2] - mm.tz, x = mm.tx + X * Math.cos(e) - Z * Math.sin(e), z = mm.tz + X * Math.sin(e) + Z * Math.cos(e), y = b.gun[i + 1]; if (x < b.r * 0.6) continue; const v = vox(x * ca - y * sa, x * sa + y * ca, z + m.z); if (S.has(v)) H.add(v); } return H.size; };
      const r0 = hits(m.stow ?? m.face, 0); for (const d of turns(m, 20)) { const n = hits(d, 25 * DEG); if (n > w) { w = n; wd = d; } } if (r0 > 2) add(q, 'barrel', r0, 'at rest'); else if (w > 3) add(q, 'barrel', w, `raised, trained ${Math.round(wd)}`); }
    for (const o of ms) { if (o.i <= q.i || Math.hypot(o.m.x - m.x, o.m.y - m.y) > b.r + o.b.r || Math.abs(o.m.z - m.z) > 6) continue; let bad = 0, aw = '';
      for (const d of quick ? [m.stow ?? m.face] : turns(m, 30)) for (const e of quick ? [o.m.stow ?? o.m.face] : turns(o.m, 30)) { const ca = Math.cos(-e * DEG), sa = Math.sin(-e * DEG), cb = Math.cos(d * DEG), sb = Math.sin(d * DEG), hit = new Set<string>(), p = o.b.pts; for (let i = 0; i < p.length; i += 3) { const x = o.m.x - m.x + p[i] * ca - p[i + 1] * sa, y = o.m.y - m.y + p[i] * sa + p[i + 1] * ca, z = p[i + 2] + o.m.z - m.z; if (Math.abs(x) < b.r && Math.abs(y) < b.r && inside(b, x * cb - y * sb, x * sb + y * cb, z)) hit.add(vox(x, y, z)); } if (hit.size > bad) { bad = hit.size; aw = `${Math.round(d)}/${Math.round(e)}`; } }
      if (bad > 3) add(q, 'touches', bad, `${o.m.w} #${o.i} ${f1(Math.hypot(o.m.x - m.x, o.m.y - m.y))} m off, trained ${aw}`); }
  }
  return out;
}
/** Ships still to be put right: write a name here only while its mounts are being seated. */
export const WAITING = new Set<string>([]);
/** The ships in four shares of about the same weight: many mounts take longest. */
export function share(k: number): ShipClass[] { const out: ShipClass[][] = [[], [], [], []], sum = [0, 0, 0, 0]; for (const [c, w] of Object.values(SHIPS).map((c): [ShipClass, number] => [c, c.mounts.length + 8]).sort((a, b) => b[1] - a[1] || (a[0].id < b[0].id ? -1 : 1))) { const i = sum.indexOf(Math.min(...sum)); out[i].push(c); sum[i] += w; } return out[k]; }
/** Checks one share of the ships. */
export function seated(k: number) { const bad: string[] = []; for (const c of share(k)) if (!WAITING.has(c.id)) for (const f of fits(c, true)) if (plain(f)) bad.push(`${f.ship} #${f.i} ${f.w} ${f.kind}: ${f.what}`); return bad; }
if (process.argv[1]?.endsWith('fitcheck.ts')) {
  const quick = process.argv.includes('--quick'), ids = process.argv.slice(2).filter((a) => a[0] !== '-'), t = performance.now(); for (const c of Object.values(SHIPS)) { if (ids.length && !ids.includes(c.id)) continue; const t0 = performance.now(), l = fits(c, quick), dt = performance.now() - t0; if (dt > 1500) console.error(c.id, Math.round(dt)); if (l.length) console.log(`${c.id}${PLANS[c.id] ? ' (plan)' : ''}`); for (const f of l) { const m = c.mounts[f.i]; console.log(`  #${f.i} ${f.w} ${m.x},${m.y},${m.z} f${m.face} ${f.kind}${plain(f) ? '!' : ''} ${f1(f.n)}  ${f.what}`); } }
  console.log(`${((performance.now() - t) / 1000).toFixed(1)} s`);
}
