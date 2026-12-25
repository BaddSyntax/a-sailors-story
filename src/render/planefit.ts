import { FITS, type AirGun, type Bay } from '../sim/fits.ts';
import { PLANES } from '../sim/planedefs.ts';
import { CRAFTS } from './crafts.ts';
import { Geo, hex, K, shade, type V3 } from './geo.ts';
import { JETS } from './planes_jets.ts';
import { HEAVY } from './planes_heavy.ts';
import { tailPaint } from './tailcode.ts';
import { HELOS } from './planes_helo.ts';
import { PROPS } from './planes_prop.ts';
import { BARRELS, bare, shapeOf } from './planes.ts';

/** Where the tip of the nose lies on the model: tables give places as metres aft of it. */
export function noseX(id: string): number { const c = CRAFTS[id]; if (c) return c.body[0][0] < -2 ? c.n - c.body[0][0] : c.n; const n = HELOS[id]?.n ?? PROPS[id]?.n; if (n !== undefined) return n; const j = JETS[id] ?? HEAVY[id], x = j ? Math.max(...j.body.map((q) => q[0])) : 0; return x > 2 ? x : PLANES[id].len * 0.45; }
/** End of a barrel, and which way it points. */
export interface Muzzle { g: AirGun; at: V3; dir: V3 }
/** How far the skin reaches along a line from a point; 0 if it never leaves the body. */
function reach(P: number[], o: V3, d: V3): number {
  let far = 0; for (let i = 0; i < P.length; i += 9) {
    const ax = P[i], ay = P[i + 1], az = P[i + 2], ux = P[i + 3] - ax, uy = P[i + 4] - ay, uz = P[i + 5] - az, vx = P[i + 6] - ax, vy = P[i + 7] - ay, vz = P[i + 8] - az, hx = d[1] * vz - d[2] * vy, hy = d[2] * vx - d[0] * vz, hz = d[0] * vy - d[1] * vx, a = ux * hx + uy * hy + uz * hz; if (Math.abs(a) < 1e-9) continue;
    const sx = o[0] - ax, sy = o[1] - ay, sz = o[2] - az, u = (sx * hx + sy * hy + sz * hz) / a; if (u < 0 || u > 1) continue; const qx = sy * uz - sz * uy, qy = sz * ux - sx * uz, qz = sx * uy - sy * ux, v = (d[0] * qx + d[1] * qy + d[2] * qz) / a; if (v < 0 || u + v > 1) continue; const t = (vx * qx + vy * qy + vz * qz) / a; if (t > far && t < 3) far = t;
  } return far;
}
/** Guns that only the drawing knows of: those pointing ahead are for attack, turrets and those behind for defence. */
function drawn(id: string): AirGun[] {
  const c = CRAFTS[id], l: AirGun[] = []; if (!c || !PLANES[id].guns) return l; const end = Math.max(...c.body.map((q) => q[0]));
  for (const [x, y, z, len] of c.guns ?? []) { const aft = x > end * 0.6; l.push({ name: 'Gun', n: 1, x: aft ? x : x + len * 0.5, y, z, both: !!y, aim: aft ? 'aft' : 'fwd', def: aft }); }
  for (const t of c.turrets ?? []) if (t.guns !== 0) l.push({ name: 'Turret', n: t.guns ?? 2, x: t.x, y: t.y ?? 0, z: t.z + (t.h ?? t.r * 1.1) * (t.low ? -0.5 : 0.5), both: t.both, aim: 'turret', def: true }); return l;
}
export const gunsOf = (id: string): AirGun[] => FITS[id]?.guns ?? drawn(id);
const made = new Map<string, Muzzle[]>();
/** Every barrel of an aircraft, its end brought to the skin. */
export function muzzles(id: string): Muzzle[] {
  let l = made.get(id); if (l) return l; l = []; const g = shapeOf(id), end = Math.min(...g.p.filter((_, i) => i % 3 === 0)), n = noseX(id), mid = (n + end) / 2;
  for (const q of gunsOf(id)) for (const s of q.both ? [1, -1] : [1]) {
    const x = n - q.x, y = q.y * s, d: V3 = q.aim === 'fwd' ? [1, 0, 0] : q.aim === 'aft' ? [-1, 0, 0] : q.aim === 'down' ? [0.3, 0, -0.95] : q.aim === 'side' ? [0, y < 0 ? -1 : 1, -0.12] : [x > mid ? 0.95 : -0.95, 0, q.z < -0.2 ? -0.3 : 0.3]; if (q.aim === 'fwd' && y && Math.abs(y) < 0.02) continue;
    const t = q.aim === 'turret' ? Math.min(1.4, reach(g.p, [x, y, q.z], d)) : reach(g.p, [x, y, q.z], d), k = Math.min(2.6, t); l.push({ g: q, at: [x + d[0] * k, y + d[1] * k, q.z + d[2] * k], dir: d });
  } made.set(id, l); return l;
}
/** Barrels that the drawing of an aircraft leaves out, from its table of guns. */
export function barrels(id: string): Geo {
  const o = new Geo(), dark = hex(0x1b1f21), steel = hex(0x4a5054); if (!FITS[id]?.guns) return o;
  for (const { g, at, dir } of muzzles(id)) {
    const P = (k: number, a = 0, b = 0): V3 => { const s: V3 = Math.abs(dir[2]) > 0.9 ? [0, 1, 0] : [-dir[1], dir[0], 0], u: V3 = [dir[1] * s[2] - dir[2] * s[1], dir[2] * s[0] - dir[0] * s[2], dir[0] * s[1] - dir[1] * s[0]]; return [at[0] + dir[0] * k + s[0] * a + u[0] * b, at[1] + dir[1] * k + s[1] * a + u[1] * b, at[2] + dir[2] * k + s[2] * a + u[2] * b]; };
    if (/GAU-8/.test(g.name)) { o.tube(P(-0.5), P(0.12), 0.24, 0.2, steel, 14); for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.2832; o.tube(P(-0.3, Math.cos(a) * 0.1, Math.sin(a) * 0.1), P(0.62, Math.cos(a) * 0.1, Math.sin(a) * 0.1), 0.034, 0.034, dark, 7); } o.tube(P(0.36), P(0.42), 0.15, 0.15, steel, 14); o.tube(P(0.54), P(0.6), 0.15, 0.15, steel, 14); continue; }
    const mm = +(/(\d+(?:\.\d+)?) mm/.exec(g.name)?.[1] ?? 12.7), r = mm / 1000 * 1.5 + 0.004, big = mm > 60, len = big ? 1.5 : mm > 35 ? 1.2 : g.aim === 'fwd' ? 0.12 : 0.5, rot = /gatling|vulcan|M61|GAU|minigun|M134|M197|Equalizer|six barrels|rotary/i.test(g.name);
    if (g.aim === 'fwd' && rot) { o.tube(P(-0.25), P(0.02), 0.1, 0.1, dark, 10); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832; o.tube(P(-0.25, Math.cos(a) * 0.055, Math.sin(a) * 0.055), P(0.05, Math.cos(a) * 0.055, Math.sin(a) * 0.055), 0.016, 0.016, steel, 5); } continue; }
    const k = Math.min(g.n, 4), gap = g.aim === 'turret' ? Math.max(0.12, r * 4) : Math.max(0.09, r * 4); for (let i = 0; i < k; i++) { const a = (i - (k - 1) / 2) * gap; o.tube(P(-0.3, a), P(len, a), r * (rot ? 2.4 : 1.25), r * (rot ? 2.2 : 1), rot ? steel : dark, rot || big ? 10 : 6); if (big) o.tube(P(-0.3, a), P(0.5, a), r * 2, r * 1.8, steel, 12); }
  } return o;
}

/** A weapons bay on the model: from `a` back to `b`, half width, floor (the skin below) and roof. */
export interface Box { a: number; b: number; y: number; w: number; low: number; top: number; bay: Bay; col: V3 }
const boxes = new Map<string, Box[]>();
/** The bays of an aircraft. One without a table gets a bay under the wing, in proportion to its size. */
export function baysOf(id: string, guess = false): Box[] {
  const key = id + guess, old = boxes.get(key); if (old) return old; const t = PLANES[id], n = noseX(id), l: Box[] = [], list = FITS[id]?.bays ?? (guess ? [{ x0: n - t.len * 0.12, x1: n + t.len * 0.1, w: Math.max(0.42, Math.min(0.95, t.len * 0.034)) }] : []); if (!list.length) return []; const g = bare(id, 'flying').g, P = g.p;
  for (const bay of list) { const a = n - bay.x0, b = n - bay.x1; let low = 1e9, high = -1e9, col: V3 = [0.4, 0.42, 0.42]; for (const f of [0.15, 0.5, 0.85]) { const x = a + (b - a) * f; for (let i = 0; i < P.length; i += 9) { const c = [P[i] - x, P[i + 3] - x, P[i + 6] - x], e = [P[i + 1], P[i + 4], P[i + 7]], u = c[1] * e[2] - c[2] * e[1], v = c[2] * e[0] - c[0] * e[2], w = c[0] * e[1] - c[1] * e[0], s = u + v + w; if (Math.abs(s) < 1e-9 || u / s < 0 || v / s < 0 || w / s < 0) continue; const z = (u * P[i + 2] + v * P[i + 5] + w * P[i + 8]) / s; if (z < low) { low = z; col = [g.c[i], g.c[i + 1], g.c[i + 2]]; } high = Math.max(high, z); } } if (low > 1e8) continue;
    const k = bay.n ?? 1, w = bay.w / k, top = low + Math.max(0.5, Math.min(2.4, (high - low) * 0.68)); for (let i = 0; i < k; i++) l.push({ a, b, y: (i - (k - 1) / 2) * 2 * w, w: w * 0.96, low, top, bay, col }); }
  boxes.set(key, l); return l;
}
/** The inside of open bays, with their doors hanging down. `f` is how far they are open. */
export function bayModel(id: string, f = 1, guess = false): Geo {
  const g = new Geo(), wall = hex(0x8c9a86), rib = shade(wall, 0.72); for (const { a, b, y, w, low, top, col } of baysOf(id, guess)) {
    const y0 = y - w, y1 = y + w, z = low - 0.02; g.quad([a, y0, top], [b, y0, top], [b, y1, top], [a, y1, top], wall, K.CANVAS); g.quad([a, y0, z], [a, y0, top], [a, y1, top], [a, y1, z], wall, K.CANVAS); g.quad([b, y0, z], [b, y1, z], [b, y1, top], [b, y0, top], wall, K.CANVAS); for (const s of [y0, y1]) g.quad([a, s, z], [b, s, z], [b, s, top], [a, s, top], wall, K.CANVAS);
    const n = Math.max(2, Math.round((a - b) / 0.7)); for (let i = 1; i < n; i++) { const x = a + ((b - a) * i) / n; for (const s of [1, -1]) g.box(x, y + s * (w - 0.03), low + 0.12, 0.05, 0.05, top - low - 0.14, rib, rib, K.CANVAS); g.box(x, y, top - 0.06, 0.05, w * 1.9, 0.05, rib, rib, K.CANVAS); }
    const t = f * 1.75, dy = Math.cos(t) * w, dz = -Math.sin(t) * w; for (const s of [1, -1]) { const h = y + s * w, e = h - s * dy; for (const [o, c] of [[0, col], [0.03, wall]] as [number, V3][]) g.quad([a, h - s * o, low - 0.01], [b, h - s * o, low - 0.01], [b, e - s * o, low + dz], [a, e - s * o, low + dz], c, K.CANVAS); }
  } return g;
}
/** Places for the weapons of a load inside the bays: side by side, then stacked, then one behind the other. Lowest goes first. */
export function stow(id: string, items: { r: number; l: number; n: number }[]): V3[][] {
  const B = baysOf(id, true), used = B.map(() => 0); return items.map((it) => {
    const out: V3[] = [], step = it.r * 2.25; let left = it.n; const cap = B.map((q) => { const W = q.w * 2, D = q.top - q.low, L = q.a - q.b, rot = !!q.bay.rotary && W > it.r * 4.4; return { q, rot, c: rot ? Math.min(8, Math.max(3, Math.floor(6.2832 / (2 * Math.asin(Math.min(0.99, it.r * 1.12 / Math.max(it.r * 1.2, Math.min(W, D) / 2 - it.r))))))) : Math.max(1, Math.floor((W - 0.06) / step)), h: rot ? 1 : Math.max(1, Math.floor((D - 0.1) / step)), k: Math.max(1, Math.floor(L / (it.l * 1.04))), L }; });
    const room = cap.reduce((s, c) => s + c.c * c.h * c.k, 0), more = Math.ceil(it.n / Math.max(1, room));
    B.forEach((_, i) => { const { q, rot, c, h, k, L } = cap[i], full = c * h * k * more, n = Math.min(left, i === B.length - 1 ? left : B.length > 1 && items.length === 1 ? Math.max(Math.ceil(left / (B.length - i)), left - cap.slice(i + 1).reduce((s, e) => s + e.c * e.h * e.k * more, 0)) : used[i] && i < B.length - 1 ? 0 : full); left -= n; if (n) used[i]++;
      const rows = Math.max(1, Math.ceil(n / (c * h))); for (let j = 0; j < n; j++) { const a = Math.floor(j / (c * h)), m = j % (c * h), x = rows === 1 ? (q.a + q.b) / 2 : q.a - it.l / 2 - (a * Math.max(0.01, L - it.l)) / (rows - 1); if (rot) { const R = Math.max(it.r * 1.2, Math.min(q.w, (q.top - q.low) / 2) - it.r * 1.05), t = (m / c) * 6.2832 - 1.5708; out.push([x, q.y + Math.cos(t) * R, (q.low + q.top) / 2 + Math.sin(t) * R]); } else { const layer = Math.floor(m / c), in0 = Math.min(c, n - a * c * h - layer * c); out.push([x, q.y + ((m % c) - (in0 - 1) / 2) * step, q.low + 0.05 + it.r + layer * step]); } } }); return out;
  });
}
/** A drop tank holding so many litres: a slim body with fins at the tail. */
export function dropTank(l: number): Geo { const r = tankSize(l).r, L = tankSize(l).l, g = new Geo(), c = hex(0x9aa1a3), S: [number, number][] = [[0.5, 0.03], [0.44, 0.4], [0.32, 0.82], [0.17, 1], [-0.12, 1], [-0.32, 0.72], [-0.46, 0.25], [-0.5, 0.04]]; g.skin(S.map(([x, k]) => Array.from({ length: 14 }, (_, i): V3 => [x * L, Math.cos((i / 14) * 6.2832) * r * k, Math.sin((i / 14) * 6.2832) * r * k])), () => c, K.CANVAS); for (const s of [1, -1]) g.prism([[-0.34 * L, s * r * 0.5], [-0.46 * L, s * r * 1.5], [-0.5 * L, s * r * 1.5], [-0.47 * L, s * r * 0.1]], -0.012, 0.012, c, c, K.CANVAS); return g; }
export const tankSize = (l: number) => { const r = Math.cbrt(l / 1000 / (Math.PI * 0.72 * 11)); return { r, l: r * 11 }; };
BARRELS.add = (g, id) => g.add(barrels(id), 0, 0, 0);
BARRELS.tail = tailPaint;
