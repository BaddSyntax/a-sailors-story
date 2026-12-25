import { BOMBS, PLANES } from '../sim/planedefs.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { Geo, hex, K, shade } from './geo.ts';
import { swayed } from './planes_base.ts';
import { bare } from './planes.ts';
import { roundsOf } from './rounds.ts';
import { missileGeo, SHAPES } from './missile_shapes.ts';
import type { Peg } from './rackbook.ts';
import { FITS } from '../sim/fits.ts';
import { dropTank, stow, tankSize } from './planefit.ts';

/** One weapon on an aircraft: which, where its middle is, and whether it lies out of sight in the bomb bay. A pod or rack stays when it is empty. */
export interface Hung { w: string; x: number; y: number; z: number; r: number; l: number; bay?: boolean; /** rockets in one pod */ pod?: number; /** upper end of its pylon, when the drawing has none there */ py?: number }
export interface Store { w: string; n: number }

/** Bombers that carry their load inside. Missiles too big for the bay hang outside. */
const BAY = /^(b21|f15se|fb111[ah]|f111int|avenger|helldiver|vindicator|p3|p8|p1|p2|b1r?|b2|b10|b17|b18|b23|b24|b25|b26|b29|b32|b36|b45|b47|b57|b58|b66|xb70|liberator|privateer|a20|a26|a3|aj1|ventura|s2(ar)?|s3|f22|f35[abc]|f117|yf23|rah66|x47b|gj11|yf12|a12|f102|f106|f105|f111b|nimrod|il38|tu22(m(0|2|3m)?)?|tu16|tu16k10|tu95ms|tu95k22|tu142|tu160|tu14|tu4|be12|be10|a40|be6|h6m?|y8q|il28t|il4t|pe2|tu2|gannet|vulcan|valiant|victor|canberra(62)?|shackleton|argus|atlantic1?|alize|lincoln|lancaster|halifax|stirling|wellington|warwick|whitley|hampden|blenheim|beaufort|hudson|baltimore|mosquito|martin167|battle|firebrand|buccaneers[12]?|tsr2|he111|he177|do17|do217|ju88|ju188|ju388|me410|me264|ho229|ju52|betty|g3m|g8n|ki21|ki49|ki67|ki48|p1y|sm79|sm81|sm84|z1007|br20|p108|ca13[35]|leo451|leo257|amiot(143|354)|mb(131|174|200|210)|farman22[23]|potez63|late298|breguet693|p6m|seawolf|mercator|guardian|cf105|b7a)$/;
/** Bigger than any bay takes. */
const OUTSIDE = /^(kh22|kh32|k10s|ks1|ksr[25]|hs293|fritzx|yj6|yj83k|mxy7|bat|sm2|agm84|agm86)$/;
/** Bombers with a bay that also carry missiles on rails or pylons outside. */
const RAILS = /^(b1r|fb111[ah]|f111int)$/;
export const inBay = (id: string, w: string) => BAY.test(id) && !(BOMBS[w] && /^fb111/.test(id)) && !(OUTSIDE.test(w) && !/^(b1r?|b21?|p8|a12|yf12)$/.test(id)) && !BOMBS[w]?.rocket && !(sizeOf(w).l > 6 && !/^(b1r?|b21?|tu|a12|yf12)/.test(id)) && (WEAPONS[w]?.kind !== 'msl' || /^(b1r?|b2|b21|f15se|fb111[ah]|f111int|f22|f35|f117|yf|a12|x47|gj11|rah|f10[26]|f111b|tu95ms|tu160|p8|p1$)/.test(id));

/** The model of a weapon, or of a pod or tank that is none. */
const modelOf = (w: string) => roundsOf(w)[0]?.model ?? (SHAPES[w] ? missileGeo(w) : undefined);
const sizes = new Map<string, { l: number; r: number; c: [number, number, number] }>();
/** Length and body radius of a weapon as drawn, and where its middle is. */
export function sizeOf(w: string) {
  let s = sizes.get(w); if (s) return s; const g = modelOf(w), a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; if (!g?.p.length) return { l: 2, r: 0.15, c: [0, 0, 0] as [number, number, number] }; for (let i = 0; i < g.p.length; i++) { a[i % 3] = Math.min(a[i % 3], g.p[i]); b[i % 3] = Math.max(b[i % 3], g.p[i]); }
  const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2, cz = (a[2] + b[2]) / 2, d: number[] = []; for (let i = 0; i < g.p.length; i += 3) d.push(Math.hypot(g.p[i + 1] - cy, g.p[i + 2] - cz)); d.sort((p, q) => p - q); sizes.set(w, (s = { l: b[0] - a[0], r: Math.max(0.03, d[Math.floor(d.length * 0.6)]), c: [cx, cy, cz] })); return s;
}
/** Reads the shape of an aircraft: lowest skin over a point, and the wing chord at a distance from the middle. */
class Feel {
  private p: number[]; constructor(g: Geo) { this.p = g.p; for (const m of g.movers) if (m.wing) this.p = this.p.concat(m.g.p); }
  under(x: number, y: number): number | null { const P = this.p; let z = 1e9; for (let i = 0; i < P.length; i += 9) { const ax = P[i] - x, ay = P[i + 1] - y, bx = P[i + 3] - x, by = P[i + 4] - y, cx = P[i + 6] - x, cy = P[i + 7] - y, u = bx * cy - cx * by, v = cx * ay - ax * cy, w = ax * by - bx * ay, s = u + v + w; if (Math.abs(s) < 1e-9 || u / s < 0 || v / s < 0 || w / s < 0) continue; z = Math.min(z, (u * P[i + 2] + v * P[i + 5] + w * P[i + 8]) / s); } return z > 1e8 ? null : z; }
  chord(y: number): [number, number] | null { const P = this.p, l: [number, number][] = []; for (let i = 0; i < P.length; i += 9) { const q: number[] = []; for (let j = 0; j < 3; j++) { const a = i + j * 3, b = i + ((j + 1) % 3) * 3, d = (P[a + 1] - y) * (P[b + 1] - y); if (d < 0) q.push(P[a] + ((P[b] - P[a]) * (y - P[a + 1])) / (P[b + 1] - P[a + 1])); } if (q.length > 1) l.push([Math.min(...q), Math.max(...q)]); } l.sort((a, b) => a[0] - b[0]); let best: [number, number] | null = null, c: [number, number] | null = null; for (const q of l) { if (c && q[0] < c[1] + 0.3) c[1] = Math.max(c[1], q[1]); else c = [...q]; if (!best || c[1] - c[0] > best[1] - best[0]) best = c; } return best; }
}
/** Weapons round one pylon: up to six, in pairs of threes. */
function cluster(n: number, r: number, l: number): [number, number, number][] {
  if (n < 1) return []; if (n === 1) return [[0, 0, 0]]; if (n === 2) return [[0, r * 1.25, 0], [0, -r * 1.25, 0]]; const tri: [number, number][] = [[0, -r * 1.7], [r * 1.75, 0], [-r * 1.75, 0]], rows = Math.ceil(n / 3), o: [number, number, number][] = []; for (let i = 0; i < n; i++) { const k = Math.floor(i / 3); o.push([(((rows - 1) / 2 - k) * l * 1.04), ...tri[i % 3]]); } return o;
}
const POD: Record<string, number> = { hydra: 19, ffar: 19, zuni: 4, s5: 16, s8: 20, crv7: 19, sneb: 18 };
const podOf = (w: string, n: number) => POD[w] ?? (BOMBS[w]?.rocket && BOMBS[w].cal < 100 ? 19 : BOMBS[w]?.rocket && n >= 8 ? 4 : 0);
const cache = new Map<string, Hung[]>();
/** Where everything in a load hangs, in the order in which it is let go: outermost first, left and right in turn. */
export function hang(id: string, stores: Store[], /** with drop tanks, which take their places first */ tanks = false): Hung[] {
  const carry = PLANES[id].loads.find((l) => l.stores === stores)?.carry, key = id + (carry?.join() ?? '') + (tanks ? '+|' : '|') + stores.map((s) => s.w + s.n).join(','), old = cache.get(key); if (old) return old; const { g, pegs } = bare(id, 'flying'), t = PLANES[id], feel = new Feel(g), out: Hung[] = [], free: Peg[] = [...pegs], half = t.span / 2, jet = t.kind === 'jet';
  const items = stores.filter((s) => s.n > 0).map((s) => ({ ...s, ...sizeOf(s.w), msl: WEAPONS[s.w]?.kind === 'msl', aam: WEAPONS[s.w]?.kind === 'msl' && (WEAPONS[s.w] as { role: string }).role === 'aam' })).sort((a, b) => +a.aam - +b.aam || b.r * b.l - a.r * a.l);
  const slung = (x: number, y: number, r: number): Peg | null => { const z = feel.under(x, y); return z === null ? null : { x, y, z: z - r - (jet ? 0.2 : 0.08), l: 0, r }; }, clear = (q: Peg, r: number) => ![...out, ...free].some((o) => Math.abs(o.y - q.y) < (o.r + r) * 1.15 && Math.abs(o.x - q.x) < 2.2 && Math.abs(o.z - q.z) < 0.9);
  if (tanks) for (const [y0, litres] of FITS[id]?.tanks ?? []) { const { r, l } = tankSize(litres), near = pegs.find((q) => Math.abs(Math.abs(q.y) - y0) < 0.35), c = y0 > 0.5 ? feel.chord(y0) : null, x = near?.x ?? (c ? c[1] - (c[1] - c[0]) * 0.45 : t.len * 0.02), z = feel.under(x, y0); for (const s of y0 ? [1, -1] : [1]) out.push({ w: 'tank:' + litres, x, y: s * y0, z: (z ?? -0.5) - r - (jet ? 0.22 : 0.06), r, l, py: (z ?? -0.5) + 0.05 }); for (let i = free.length - 1; i >= 0; i--) if (Math.abs(Math.abs(free[i].y) - y0) < r + free[i].r) free.splice(i, 1); }
  // Jamming pods and tanks of this load go to their own stations first.
  for (const [w, ys] of carry ?? []) for (const y of ys.flatMap((v) => (v ? [v, -v] : [0]))) { const { l, r } = sizeOf(w), p = free.find((q) => Math.abs(q.y - y) < 0.3 && (y !== 0 || q.r > 0.15)); if (p) free.splice(free.indexOf(p), 1); const q = p ?? slung(t.len * 0.03, y, r); if (q) out.push({ w, x: q.x, y: q.y, z: q.z + (p ? p.r - r : 0), r, l }); }
  // Rails outside are filled before the bay.
  const inside = items.filter((q) => inBay(id, q.w)).map((q) => { const l = RAILS.test(id) ? free.filter((p) => Math.abs(p.l - q.l) < 0.5 && p.r < q.r * 1.6).slice(0, q.n) : []; for (const p of l) { free.splice(free.indexOf(p), 1); out.push({ w: q.w, x: p.x, y: p.y, z: p.z, r: q.r, l: q.l }); } return { ...q, n: q.n - l.length }; }), nest = inside.length ? stow(id, inside) : [];
  for (const it of items) {
    if (inBay(id, it.w)) { for (const [x, y, z] of nest[inside.findIndex((q) => q.w === it.w)]) out.push({ w: it.w, x, y, z, r: it.r, l: it.l, bay: true }); continue; }
    const pods = podOf(it.w, it.n), sets = pods ? Math.max(1, Math.ceil(it.n / pods)) : it.n, r = pods ? Math.max(0.12, it.r * (pods > 7 ? 5 : 2.6)) : it.r, l = pods ? it.l * 1.08 : it.l;
    const score = (q: Peg) => (q.f === it.w ? 0 : 0.4) + Math.abs(q.l - l) / l + Math.abs(q.r - r) / r * 0.5 + (it.aam ? 0 : Math.abs(q.y) * 0.02), fit = free.filter((q) => (q.r > 0.1 || r < 0.13 || !jet) && q.r > r * 0.38 && (it.aam || Math.abs(q.y) < half * 0.9)).sort((a, b) => score(a) - score(b) || Math.abs(a.y) - Math.abs(b.y) || b.y - a.y);
    // An odd number wants the middle; pairs do without it.
    let at: Peg[] = []; const mid = fit.filter((q) => Math.abs(q.y) < 0.05), side = fit.filter((q) => Math.abs(q.y) >= 0.05), take = (n: number) => (n % 2 && mid.length ? [mid[0], ...side.slice(0, n - 1), ...mid.slice(1)] : [...side.slice(0, n), ...mid]).slice(0, n);
    const same = fit.filter((q) => q.f === it.w || (Math.abs(q.l - l) / l < 0.2 && Math.abs(q.r - r) / r < 0.35)); at = same.length >= sets ? same.slice(0, sets) : take(sets);
    if (at.length < sets && (at.length === 0 || it.aam || it.r > 0.2 || BOMBS[it.w]?.rocket)) {
      // No place in the drawing: under the wings, or below the body.
      const need = sets - at.length, add: Peg[] = [], pair = Math.floor(need / 2), wing = t.kind !== 'helo', F = it.aam ? [0.72, 0.6, 0.5] : BOMBS[it.w]?.rocket && !pods ? Array.from({ length: Math.max(4, pair) }, (_, i) => 0.42 + (i * Math.max(0.3, r * 3)) / half) : pair <= 1 ? [0.38, 0.5, 0.28, 0.62] : [0.3, 0.44, 0.57, 0.68, 0.24];
      const odd = need % 2 || (!wing && need === 1); if (odd) { const q = slung(t.len * 0.03, 0, r); if (q && clear(q, r)) add.push(q); }
      for (const f of F) { if (add.length >= need) break; const y = wing ? f * half : 0, c = wing ? feel.chord(y) : null; if (wing && (!c || c[1] - c[0] < 0.5)) continue; const x = wing ? c![1] - (c![1] - c![0]) * 0.42 : t.len * 0.02, q = slung(x, wing ? y : 0.3, r); if (!q) continue; if (!wing) { q.y = Math.min(1.5, t.len * 0.06) + r + add.length * r * 1.2; q.z = Math.max(q.z + r * 2 + 0.25, -1.1); } if (clear(q, r)) add.push(q, { ...q, y: -q.y }); }
      at = [...at, ...add.slice(0, need)].map((q) => ({ ...q })); for (const q of at) if (add.some((a) => a.x === q.x && a.y === q.y)) (q as Peg & { py?: number }).py = q.z + r + (jet ? 0.24 : 0.12);
    }
    if (!at.length) { const q = slung(t.len * 0.03, 0, r) ?? { x: 0, y: 0, z: -1, l, r }; at = [q]; } for (const q of at) { const i = free.indexOf(q); if (i >= 0) free.splice(i, 1); }
    at.sort((a, b) => Math.abs(b.y) - Math.abs(a.y) || b.y - a.y); if (pods) { const full = Math.ceil(it.n / at.length); at = at.slice(0, Math.ceil(it.n / full)); at.forEach((q, i) => out.push({ w: it.w, x: q.x, y: q.y, z: q.z + q.r - r, r, l, pod: Math.min(full, it.n - i * full), py: (q as Hung).py })); continue; }
    const per = Math.ceil(it.n / at.length); let left = it.n; const lots = at.map(() => { const n = Math.min(per, left); left -= n; return cluster(n, r * 1.02, l); }); for (let k = 0; k < per; k++) at.forEach((q, i) => { const c = lots[i][lots[i].length - 1 - k]; if (c) out.push({ w: it.w, x: q.x + c[0], y: q.y + (q.y < 0 ? -1 : 1) * c[1], z: q.z + q.r - r - (lots[i].length > 2 ? r : 0) + c[2], r, l, py: (q as Hung).py }); });
  }
  cache.set(key, out); return out;
}
/** Round pod with open tubes in front, for rockets. */
function pod(g: Geo, q: Hung, x: number, y: number) { const c = hex(0x6a7164), n = 12, d = shade(c, 0.25); g.tube([x - q.l / 2, y, q.z], [x + q.l / 2, y, q.z], q.r, q.r, c, n); g.tube([x + q.l / 2, y, q.z], [x + q.l / 2 + 0.01, y, q.z], q.r * 0.9, q.r * 0.9, d, n); }
/** What is left of a load, drawn on the aircraft. `used` counts how many of each have gone, `k` is how far swing wings are back. */
export function drawHung(id: string, stores: Store[], used: Record<string, number>, k = 0, tanks: 'none' | 'on' | 'gone' = 'none', /** bay doors open, so that what is inside shows */ open = false): Geo {
  const g = new Geo(), gone = { ...used }, wing = bare(id, 'flying').g.movers.filter((m) => m.wing && !m.wing.ride).map((m) => m.wing!), grey = hex(0x8b9396); const at = (x: number, y: number): [number, number] => { const v = wing.find((q) => Math.sign(q.y) === Math.sign(y)), cut = pivotCut(id); if (!v || !k || !cut || Math.abs(y) < cut) return [x, y]; const [dx, dy] = swayed({ ...v, ride: [x, y] }, k); return [x + dx, y + dy]; };
  for (const q of hang(id, stores, tanks !== 'none')) {
    const [x, y] = at(q.x, q.y); if (q.py && Math.abs(q.y) > 0.4) g.box(x, y, q.z + q.r * 0.4, Math.min(1.4, q.l * 0.4), 0.08, q.py - q.z - q.r * 0.4, grey, grey, K.CANVAS); if (q.w.startsWith('tank:')) { if (tanks === 'on') g.add(dropTank(+q.w.slice(5)), x, y, q.z); continue; } if (q.pod) { pod(g, q, x, y); gone[q.w] = Math.max(0, (gone[q.w] ?? 0) - q.pod); continue; }
    if ((gone[q.w] ?? 0) > 0) { gone[q.w]--; continue; } if (q.bay && !open) continue; const m = modelOf(q.w); if (!m) continue; const c = sizeOf(q.w).c; g.add(m, x - c[0], y - c[1], q.z - c[2]);
  }
  return g;
}
const cuts = new Map<string, number>();
/** How far out the swinging part of a wing begins, or 0. */
function pivotCut(id: string) { let c = cuts.get(id); if (c === undefined) { c = 1e9; for (const m of bare(id, 'flying').g.movers) if (m.wing && !m.wing.ride) for (let i = 1; i < m.g.p.length; i += 3) c = Math.min(c, Math.abs(m.g.p[i])); cuts.set(id, (c = c > 1e8 ? 0 : c + 0.3)); } return c; }
/** The next weapon of a kind to go, given how many went before. */
export function nextOff(id: string, stores: Store[], w: string, used: number, tanks = false): Hung | undefined { let n = used; for (const q of hang(id, stores, tanks)) { if (q.w !== w) continue; if (q.pod) { if (n < q.pod) return q; n -= q.pod; } else if (n-- === 0) return q; } return undefined; }
