import type { MountModel } from './mounts.ts';
import { missileGeo } from './missile_shapes.ts';

/** Front end of one launch tube, in the axes of the part that carries it: x along the tubes, y to port, z up, and how far it points up, rad. */
export interface Mouth { x: number; y: number; z: number; up: number }
const known = new WeakMap<object, Mouth[]>();
/** Finds the tubes of a launcher in its own drawing: the flat caps that look forward (or forward and up), about as wide as the round. In firing order, from the top outside inwards. Empty if the drawing shows none. */
export function mouthsOf(m: Pick<MountModel, 'base' | 'barrel'>, n: number, dia: number): Mouth[] {
  const g = m.barrel?.p.length ? m.barrel : m.base; let l = known.get(g); if (l) return l;
  const P = g.p, key = (i: number) => `${Math.round(P[i] * 200)},${Math.round(P[i + 1] * 200)},${Math.round(P[i + 2] * 200)}`, up = new Map<string, string>(), root = (k: string): string => { let r = k; while (up.get(r) !== r) r = up.get(r)!; while (up.get(k) !== r) { const q = up.get(k)!; up.set(k, r); k = q; } return r; };
  const tris: { k: string; i: number; a: number }[] = [];
  for (let i = 0; i < P.length; i += 9) {
    const ux = P[i + 3] - P[i], uy = P[i + 4] - P[i + 1], uz = P[i + 5] - P[i + 2], vx = P[i + 6] - P[i], vy = P[i + 7] - P[i + 1], vz = P[i + 8] - P[i + 2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const L = Math.hypot(nx, ny, nz); if (L < 1e-7) continue; nx /= L; ny /= L; nz /= L; if (nx < 0) { nx = -nx; ny = -ny; nz = -nz; } if (nx < 0.45 || Math.abs(ny) > 0.12 || nz < -0.2) continue;
    const a = Math.round((Math.atan2(nz, nx) * 180) / Math.PI / 4), ks = [i, i + 3, i + 6].map((j) => a + '|' + key(j)); for (const k of ks) if (!up.has(k)) up.set(k, k); up.set(root(ks[1]), root(ks[0])); up.set(root(ks[2]), root(ks[0])); tris.push({ k: ks[0], i, a: Math.atan2(nz, nx) });
  }
  const box = new Map<string, { lo: number[]; hi: number[]; a: number }>(); for (const t of tris) { const r = root(t.k); let b = box.get(r); if (!b) box.set(r, (b = { lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9], a: t.a })); for (let j = 0; j < 9; j++) { const v = P[t.i + j]; b.lo[j % 3] = Math.min(b.lo[j % 3], v); b.hi[j % 3] = Math.max(b.hi[j % 3], v); } }
  let c = [...box.values()].map((b) => { const h = Math.hypot(b.hi[0] - b.lo[0], b.hi[2] - b.lo[2]), w = b.hi[1] - b.lo[1]; return { x: (b.lo[0] + b.hi[0]) / 2, y: (b.lo[1] + b.hi[1]) / 2, z: (b.lo[2] + b.hi[2]) / 2, up: b.a, w, h }; }).filter((q) => Math.min(q.w, q.h) > dia * 0.45 && Math.max(q.w, q.h) < dia * 4 + 0.1 && q.w / q.h < 2 && q.h / q.w < 2);
  // The same tube shows a rim, a cap and a back end: keep the foremost of each.
  const along = (q: Mouth) => q.x * Math.cos(q.up) + q.z * Math.sin(q.up), off = (q: Mouth) => q.z * Math.cos(q.up) - q.x * Math.sin(q.up);
  c.sort((a, b) => along(b) - along(a)); const pick: typeof c = []; for (const q of c) if (!pick.some((o) => Math.abs(o.up - q.up) < 0.1 && Math.hypot(o.y - q.y, off(o) - off(q)) < dia * 0.6)) pick.push(q); c = pick;
  // Fittings of another size are not tubes: take the size that comes nearest to the right number.
  if (c.length > n) { let best = c, d = 1e9; for (const s of c) { const f = c.filter((q) => Math.abs(q.w - s.w) < s.w * 0.12 && Math.abs(q.h - s.h) < s.h * 0.12), e = Math.abs(f.length - n) + (f.length < n ? 0.5 : 0); if (e < d) { d = e; best = f; } } c = best; }
  l = c.map(({ x, y, z, up: u }) => ({ x, y, z, up: u })).sort((a, b) => Math.round((off(b) - off(a)) / (dia * 0.5)) || Math.abs(b.y) - Math.abs(a.y) || b.y - a.y); known.set(g, l); return l;
}
/** Tubes the drawing does not give away: y and z in the part that carries them. */
const SET: Record<string, [number, number, number][]> = { seaslug: [[2.8, 1.32, 0], [2.8, -1.32, 0]], seakiller: [1.44, -1.44, 0.72, -0.72, 0].map((y) => [1.55, y, 0.09]) };
const radius = new Map<string, number>();
/** Body diameter of a round: most of its points lie on it. */
const bodyOf = (id: string) => { let d = radius.get(id); if (d === undefined) { const g = missileGeo(id), r: number[] = []; for (let i = 0; i < g.p.length; i += 3) r.push(Math.hypot(g.p[i + 1], g.p[i + 2])); r.sort((a, b) => a - b); radius.set(id, (d = r[Math.floor(r.length * 0.6)] * 2)); } return d; };
export interface Bore { /** middle of the round in its tube or on its rail, from the middle of the mount with the launcher facing along x */ x: number; y: number; z: number; /** how far it points up, rad */ up: number }
const none = [{ x: 0, y: 0, z: 0, up: 0 }];
/** Where round number `k` lies in a launcher raised by `e` rad. */
export function boreOf(m0: Partial<Pick<MountModel, 'base' | 'barrel' | 'round'>> & Pick<MountModel, 'tx' | 'tz' | 'ys'>, w: { id: string; kind: string; tubes: number; dia?: number; len?: number; size: number }, k: number, e: number): Bore {
  if (m0.round) return { x: m0.tx, y: m0.ys[k % m0.ys.length], z: m0.tz, up: m0.round }; if (!m0.base) return { x: m0.tx, y: m0.ys[k % Math.max(1, m0.ys.length)] ?? 0, z: m0.tz, up: e }; const m = { ...m0, base: m0.base, barrel: m0.barrel ?? null }; const own = SET[w.id]?.map(([x, y, z]) => ({ x, y, z, up: 0 })), n = Math.max(1, m.barrel ? Math.round(w.tubes / Math.max(1, m.ys.length)) : w.tubes), found = own ?? mouthsOf(m, n, w.kind === 'msl' ? bodyOf(w.id) : (w.dia ?? 533) / 1000), fore = found.filter((q) => q.x > 0), l = fore.length ? fore : found.length ? found.map((q) => ({ ...q, z: 0 })) : none, ys = m.barrel && m.ys.length > 1 ? m.ys : [0], len = w.kind === 'msl' ? w.len ?? 5 : 6;
  const q = l[Math.floor(k / ys.length) % l.length], y = q.y + ys[k % ys.length], back = q.x > 0 ? Math.max(0, q.x - len * 0.5 * Math.cos(q.up)) : 0, dz = q.x > 0 ? q.z - (q.x - back) * Math.tan(q.up) : q.z; if (!m.barrel) return { x: back, y, z: dz, up: q.up }; const c = Math.cos(e), s = Math.sin(e); return { x: m.tx + c * back - s * dz, y, z: m.tz + s * back + c * dz, up: e + q.up };
}
