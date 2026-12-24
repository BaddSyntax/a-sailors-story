import type { DeckSpec, Spot } from './deck.ts';
import { box, foot, meets } from './footprint.ts';
import type { Foot } from './footprint.ts';
import { PLANES } from './planedefs.ts';
import type { FlightDeck, Layout, Plan } from './shipplan.ts';

/* Turns the flight deck of a plan into the rules of sim/deck.ts: where aircraft stand, taxi, take off and land. */
type P2 = [number, number];
/** The first of these types that exists: 'f4|f14' flies Phantoms, or Tomcats while there is no Phantom. */
export const planeOf = (t: string) => { const l = t.split('|'); return l.find((q) => PLANES[q]) ?? l[l.length - 1]; };
/** The air group with stand-ins filled in, each type once. */
export function airOf(p: Plan): [string, number][] | undefined { if (!p.air) return undefined; const m = new Map<string, number>(); for (const [t, n] of p.air) { const q = planeOf(t); m.set(q, (m.get(q) ?? 0) + n); } return [...m]; }
const X = (p: Plan, v: number) => (v / 100 - 0.5) * p.dim[0];
/** Half width of the deck on one side at x: 1 port, -1 starboard. Beyond the ends it is 0. */
export function rimAt(p: Plan, x: number, side: number): number { const f = p.fd!, l = side > 0 ? f.port : f.star ?? f.port, n = l.length / 2, a = (i: number) => X(p, l[i * 2]); if (x < a(0) - 1e-6 || x > a(n - 1) + 1e-6) return 0; for (let i = 1; i < n; i++) if (x <= a(i) + 1e-6) { const d = a(i) - a(i - 1); return l[i * 2 - 1] + (l[i * 2 + 1] - l[i * 2 - 1]) * (d > 1e-6 ? (x - a(i - 1)) / d : 1); } return l[l.length - 1]; }
/** Outline of the deck, from the stern along the starboard side and back along the port side. */
export function outline(p: Plan): P2[] { const f = p.fd!, s = f.star ?? f.port, o: P2[] = []; for (let i = 0; i < s.length; i += 2) o.push([X(p, s[i]), -s[i + 1]]); for (let i = f.port.length - 2; i >= 0; i -= 2) o.push([X(p, f.port[i]), f.port[i + 1]]); return o; }
/** How far the deck has sloped down at x, m. */
export function dipAt(s: DeckSpec, x: number): number { const d = s.dip; if (!d) return 0; const a = s.edge.reduce((m, q) => Math.min(m, q[0]), 0), b = s.edge.reduce((m, q) => Math.max(m, q[0]), 0); return x < d[0] ? (d[1] * (d[0] - Math.max(a, x))) / (d[0] - a) : x > d[2] ? (d[3] * (Math.min(b, x) - d[2])) / (b - d[2]) : 0; }
const inside = (l: P2[], x: number, y: number) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if (l[i][1] > y !== l[j][1] > y && x < ((l[j][0] - l[i][0]) * (y - l[i][1])) / (l[j][1] - l[i][1]) + l[i][0]) c = !c; return c; };
/** Tail, nose and greatest half width of an aircraft, folded or spread. */
const size = (t: string, wide = false) => { const b = foot(t, wide).b; return { a: Math.min(...b.map(([x, l]) => x - l)), n: Math.max(...b.map(([x, l]) => x + l)), w: Math.max(...b.map((q) => q[2])) }; };
const even = (n: number, lo: number, hi: number) => (n === 1 ? [(lo + hi) / 2] : Array.from({ length: n }, (_, i) => lo + ((hi - lo) * i) / (n - 1)));

/** What stands on the flight deck: the island and guns beside it, as boxes. */
function wallsOf(p: Plan, l: Layout, mounts: { x: number; y: number; z: number; r: number }[]) {
  const Z = p.fd!.z, q: [number, number, number, number][] = []; for (const s of l.solids) if (!s.fd && s.isle && s.z0 < Z + 4.5 && s.z1 > Z + 0.6) q.push([s.x0, s.x1, s.y - Math.max(s.h0, s.h1), s.y + Math.max(s.h0, s.h1)]);
  for (const m of mounts) if (m.z > Z - 0.6 && m.z < Z + 4 && inside(outline(p), m.x, m.y)) q.push([m.x - m.r, m.x + m.r, m.y - m.r, m.y + m.r]);
  for (let i = 0; i < q.length; i++) for (let j = q.length - 1; j > i; j--) { const a = q[i], b = q[j]; if (b[0] < a[1] + 3.5 && b[1] > a[0] - 3.5 && b[2] < a[3] + 2 && b[3] > a[2] - 2) { q[i] = [Math.min(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.max(a[3], b[3])]; q.splice(j, 1); j = q.length; } }
  return q.map(([a, b, c, d]) => ({ x: +((a + b) / 2).toFixed(2), y: +((c + d) / 2).toFixed(2), l: +(b - a).toFixed(2), w: +(d - c).toFixed(2) }));
}
export function specFrom(p: Plan, l: Layout, mounts: { x: number; y: number; z: number; r: number }[]): DeckSpec {
  const f = p.fd!, edge = outline(p), Z = f.z, walls = wallsOf(p, l, mounts), lifts = f.lifts.map(([x, y, len, w, cut]) => ({ x: +X(p, x).toFixed(2), y, l: len, w, ...(cut ? { cut } : {}) })), air = airOf(p) ?? [], x0 = Math.min(...edge.map((q) => q[0])), x1 = Math.max(...edge.map((q) => q[0])), fixed = air.filter(([t]) => PLANES[t].kind !== 'helo'), helos = air.filter(([t]) => PLANES[t].kind === 'helo');
  const longest = Math.max(10, ...air.map(([t]) => size(t).n - size(t).a)), broad = Math.max(4, ...fixed.map(([t]) => size(t).w)), [ha, hb, half, hz] = f.hangar, n = Math.max(1, Math.min(4, Math.floor((half * 2 - 0.6) / (Math.min(broad, 4.4) * 2 + 0.5)))), rows = even(n, -half + Math.min(broad, 4.4) + 0.4, half - Math.min(broad, 4.4) - 0.4).map((v) => +v.toFixed(1));
  const hangar = { z: hz, x0: X(p, ha), x1: X(p, hb), half, rows, lane: n % 2 ? (n > 1 ? (rows[0] + rows[1]) / 2 : 0) : 0, step: +(longest + 0.4).toFixed(1), r: 0 };
  const base = { z: Z, edge, walls, lifts, hangar }, s = f.angle ? angled(p, f, base, fixed, helos) : straight(p, f, base, fixed, x0, x1); return { ...s, ...f.spec };
}
type Base = Pick<DeckSpec, 'z' | 'edge' | 'lifts' | 'hangar'> & { walls: NonNullable<DeckSpec['walls']> };
/** Heaviest first. */
const bulk = (l: [string, number][]) => [...l].sort((a, b) => { const q = (t: string) => { const s = size(t); return (s.n - s.a) * s.w; }; return q(b[0]) - q(a[0]); });

/** A deck without an angle: aircraft ranged aft for take-off, and pushed forward so that others can land. */
function straight(p: Plan, f: FlightDeck, b: Base, air: [string, number][], x0: number, x1: number): DeckSpec {
  const L = x1 - x0, go = f.go !== undefined ? X(p, f.go) : (x0 + x1) / 2 - L * 0.045, run = +(x1 - go - 1.5).toFixed(1), wide = Math.min(rimAt(p, 0, 1), rimAt(p, 0, -1)), order = bulk(air), all = order.reduce((a, q) => a + q[1], 0);
  const inner = (a: number, c: number) => { let m = -1e9; for (const w of b.walls) if (w.x + w.l / 2 > a && w.x - w.l / 2 < c) m = Math.max(m, w.y + w.w / 2 + 0.9); return m; };
  /** Places across the deck at x for this type. */
  const across = (t: string, x: number, lo = -1e9): number[] => { const s = size(t), a = x + s.a, c = x + s.n, m = 0.35, /* unfolded wings may reach out over the edge */ e = s.w > 5 ? -1.8 : 0.4, R = Math.min(...[a + 1.5, x, c].map((q) => rimAt(p, Math.max(x0, Math.min(x1, q)), 1))) - e, S = Math.min(...[a + 1.5, x, c].map((q) => rimAt(p, Math.max(x0, Math.min(x1, q)), -1))) - e, l0 = Math.max(-S, inner(a, c), lo), k = Math.floor((R - l0 + m) / (s.w * 2 + m)); if (k < 1) return []; const need = k * s.w * 2 + (k - 1) * m, gap = k > 1 ? Math.min(1.6, (R - l0 - need) / (k - 1)) : 0, tot = need + gap * (k - 1), start = Math.min(R - tot, Math.max(l0, -tot / 2)); return Array.from({ length: k }, (_, i) => +(start + s.w + i * (s.w * 2 + m + gap)).toFixed(2)); };
  const len = (t: string) => size(t).n - size(t).a + 0.6, land = { x: +(x0 + Math.min(31, L * 0.135)).toFixed(1), y: 0, r: 0, run: +Math.min(62, L * 0.29).toFixed(1) }, big = order.reduce((a, [t]) => (size(t).w * len(t) > size(a).w * len(a) ? t : a), order[0]?.[0] ?? 'avenger'), long = Math.max(11, ...order.map(([t]) => len(t))), fwd: Spot[] = [], stop = land.x + land.run + 11; for (let q = x1 - 1.2 - long / 2; q - long / 2 > stop && fwd.length < 60; q -= long + 0.3) for (const y of across(big, q)) fwd.push({ x: +q.toFixed(2), y, r: 0, t: '' });
  // How long the park may be, and how many ranks of each type go into it: no more than find room forward.
  const end = go - 12, few = b.lifts.length < 3, lift = few ? b.lifts.filter((q) => q.x < end + 6 && Math.abs(q.y) < wide - 2) : []; let park: Spot[] = [];
  for (let room = end - x0 - 1; room > 8; room -= 4) {
    park = []; let x = x0 + 0.8; for (const [t, n] of order) { let left = n; const ranks = Math.max(1, Math.round((room * (n / Math.max(1, all))) / len(t))); for (let k = 0; k < ranks && left > 0; k++) { let at = x - size(t).a; for (const q of lift) if (at + size(t).a < q.x + q.l / 2 + 0.6 && at + size(t).n > q.x - q.l / 2 - 0.6) at = q.x + q.l / 2 + 0.8 - size(t).a; if (at + size(t).n > end) break; for (const y of across(t, at)) if (left-- > 0) park.push({ x: +at.toFixed(2), y, r: 0, t }); x = at + size(t).n + 0.6; } }
    if (park.length <= Math.min(fwd.length - 1, f.park ?? 20)) break;
  }
  /* the places nearest the stern are left out: whoever took one would shut in those behind */ fwd.length = Math.min(fwd.length, park.length + 3);
  return { ...b, lane: 0, lanes: [0.52, 0.3, -0.3, 0.67].map((k) => +(k * wide).toFixed(1)), park, fwd, launch: [{ x: +go.toFixed(1), y: b.walls.length && b.walls[0].y < 0 ? 1 : 0, r: 0, run }], land, helo: [] };
}

/** An angled deck: aircraft stand along the starboard side and forward, and land across them all the while. */
function angled(p: Plan, f: FlightDeck, b: Base, air: [string, number][], helos: [string, number][]): DeckSpec {
  const [ax, ay, deg] = f.angle!, r = (deg * Math.PI) / 180, A: P2 = [X(p, ax), ay], C = Math.cos(r), N = Math.sin(r), along = (d: number): P2 => [A[0] + C * d, A[1] + N * d]; let total = 20; while (inside(b.edge, ...along(total + 1)) && total < 400) total++;
  const k = Math.min(1, total / 240), half = Math.max(9, ...air.map(([t]) => size(t, true).w + 0.15)), at = along(68 * k), land = { x: +at[0].toFixed(1), y: +at[1].toFixed(1), r, run: +(Math.max(90 * k, Math.min(74, total - 68 * k - 14))).toFixed(1) }, wires = (f.wires ? Array.from({ length: f.wires }, (_, i) => -21 + (37.5 * i) / Math.max(1, f.wires! - 1)) : [-21, -8.5, 4, 16.5]).map((v) => +(v * Math.max(0.72, k)).toFixed(1));
  /* the area kept clear, and the way in to it over the stern */ const aft = 68 * k + 6, len = (land.run + 10 + aft) / 2, strip: [Foot, number, number, number] = [box(len, half), land.x + C * (len - aft), land.y + N * (len - aft), r], hit = (F: Foot, x: number, y: number, a: number, q: [Foot, number, number, number], gap = 0) => meets(F, x, y, a, q[0], q[1], q[2], q[3], gap);
  const cats = (f.cats ?? []).map(([x, y, d]) => { const X0 = X(p, x), a = (d * Math.PI) / 180; let run = 10; while (inside(b.edge, X0 + Math.cos(a) * (run + 1), y + Math.sin(a) * (run + 1)) && run < 130) run++; return { x: +X0.toFixed(2), y, r: a, run: Math.min(run - 2, 111), cat: true as const }; }), way = (t: { x: number; y: number; r: number; run: number }, w = 9): [Foot, number, number, number] => { const l = (t.run + 14) / 2, m = l - 10; return [box(l, w), t.x + Math.cos(t.r) * m, t.y + Math.sin(t.r) * m, t.r]; };
  const waist: boolean[] = cats.map((t) => hit(box(t.run / 2, 6), t.x + Math.cos(t.r) * t.run / 2, t.y + Math.sin(t.r) * t.run / 2, t.r, strip)), launch: DeckSpec['launch'] = cats.map((t, i) => { const near = cats.findIndex((q, j) => j !== i && waist[i] === waist[j] && Math.hypot(q.x - t.x, q.y - t.y) < 34 && Math.abs(q.y - t.y) < 15); return { ...t, ...(waist[i] ? { waist: true } : {}), ...(near >= 0 ? { near } : {}) }; });
  const blocks: [Foot, number, number, number][] = [...b.walls.map((w): [Foot, number, number, number] => [box(w.l / 2, w.w / 2), w.x, w.y, 0]), ...b.lifts.map((w): [Foot, number, number, number] => [box(w.l / 2, w.w / 2), w.x, w.y, 0])];
  // Every bow catapult but the first may be covered by parked aircraft, as was the habit.
  const keep = launch.filter((t, i) => t.waist || i === launch.findIndex((q) => !q.waist)), /* the widest wings go off the waist, if there is a catapult there */ wide9 = waist.includes(true) ? 9 : Math.max(9, half + 0.4), shields = keep.map((t): [Foot, number, number, number] => [box(2.2, 5.8), t.x - Math.cos(t.r) * 14, t.y - Math.sin(t.r) * 14, t.r]), wheels = (t: string, x: number, y: number, a: number) => { const l = PLANES[t].len * 0.33, c = Math.cos(a), s = Math.sin(a); return [[l, 0], [-l, 0], [-l * 0.3, 2], [-l * 0.3, -2]].every(([u, v]) => inside(b.edge, x + u * c - v * s, y + u * s + v * c)); };
  /* everybody can pull straight out of its place */ const outs: [Foot, number, number, number][] = [], ahead = (t: string, x: number, y: number, a: number) => [4.5, 9].map((e): [Foot, number, number, number] => [foot(t, false), x + Math.cos(a) * e, y + Math.sin(a) * e, a]);
  const free = (t: string, x: number, y: number, a: number, wide = false, room = 0.7) => { const F = foot(t, wide); return wheels(t, x, y, a) && inside(b.edge, x + Math.cos(a) * (size(t).n + 6.5), y + Math.sin(a) * (size(t).n + 6.5)) && !hit(F, x, y, a, strip, 0.4) && !blocks.some((q) => hit(F, x, y, a, q, room)) && !outs.some((q) => hit(F, x, y, a, q, 0.5)) && (wide || ahead(t, x, y, a).every((o) => !blocks.some((q) => hit(o[0], o[1], o[2], o[3], q, 0.5)))) && !keep.some((q) => hit(F, x, y, a, way(q, wide9), 0.2)) && !shields.some((q) => hit(F, x, y, a, q, 0.4)); };
  // Tractors beside the island.
  const tugs: NonNullable<DeckSpec['tugs']> = [], isle = b.walls.reduce((m, w) => (w.l > m.l ? w : m), b.walls[0] ?? { x: 0, y: -18, l: 2, w: 2 }), tug = box(2.05, 0.95); for (const x of [isle.x + isle.l / 2 + 3, isle.x - isle.l / 2 - 3, isle.x + isle.l / 2 + 7.2, isle.x - isle.l / 2 - 7.2]) for (const dy of [3, -2.6]) { const y = isle.y + dy; if (tugs.length < 4 && [[2.5, 0], [-2.5, 0], [0, 3.4], [0, -3.4]].every(([u, v]) => inside(b.edge, x + u, y + v)) && !blocks.some((q) => hit(tug, x, y, Math.PI / 2, q, 0.8)) && !hit(tug, x, y, Math.PI / 2, strip, 0.4)) tugs.push({ x: +x.toFixed(2), y: +y.toFixed(2), r: Math.PI / 2 }); }
  for (const t of tugs) blocks.push([box(2.4, 1.1), t.x, t.y, t.r]);
  // Helicopters on the port quarter, or wherever a rotor has room at the edge.
  const helo: Spot[] = []; if (helos.length) { const t = helos[0][0], x0 = b.edge.reduce((m, q) => Math.min(m, q[0]), 0) + 14; /* where the deck is narrow the tail and part of the rotor may hang out over the side */ for (const [o0, o1] of [[0, 5], [-3.5, 0]]) if (!helo.length) for (const [side, a] of [[1, -Math.PI / 2], [-1, Math.PI / 2]]) for (let x = x0; x < (side > 0 ? -25 : 20) && helo.length < 2; x += 1) for (let out = o0; out < o1; out += 0.5) { const y = side * (rimAt(p, x, side) - 9 - out); if (!free(t, x, y, a, true, o0 < 0 ? 0.35 : 0.7)) continue; const F = foot(t, true); helo.push({ x: +x.toFixed(1), y: +y.toFixed(1), r: a, t }); blocks.push([F, x, y, a]); break; } }
  // Aircraft side by side along the starboard edge, tails out, as close as they will go; then along the port side forward.
  const order = bulk(air), left = new Map(air), park: Spot[] = [], most = f.park ?? 24, turn = [0, 0]; const pick = (ts: [string, number][], i: number) => { const l = ts.filter(([t]) => (left.get(t) ?? 0) > 0); return l.length ? l[Math.floor(i) % l.length][0] : null; }, x9 = Math.max(...b.edge.map((q) => q[0])), xa = Math.min(...b.edge.map((q) => q[0]));
  for (const [side, from, to, as] of [[-1, isle.x + isle.l / 2, x9, [1.95, 1.57, 1.15, 0.85, 0.6]], [-1, xa, isle.x + isle.l / 2, [1.15, 0.95, 1.4, 0.75, 1.75]], [1, 0, x9, [-1.95, -2.3, -1.4]]] as [number, number, number, number[]][]) for (let x = from + 2; x < to - 3 && park.length < most; x += 0.5) {
    const g = side < 0 && from < to - 1 && x < isle.x ? 0 : 1, l = g ? order.slice().reverse() : order, t = pick(l, turn[g] / 2); if (!t) break; let ok = false; for (const a of as) { for (let out = 0; out < 4.5 && !ok; out += 0.5) { const y = side * (rimAt(p, x, side) - PLANES[t].len * 0.33 * Math.abs(Math.sin(a)) - 1.2 - out); if (!free(t, x, y, a)) continue; park.push({ x: +x.toFixed(1), y: +y.toFixed(1), r: a, t }); blocks.push([foot(t, false), x, y, a]); outs.push(...ahead(t, x, y, a)); left.set(t, left.get(t)! - 1); turn[g]++; ok = true; } if (ok) break; }
  }
  const mid = -(isle.y + isle.w / 2), inner = Math.max(...[0, land.run].map((d) => land.y + N * d - half)), lane = +((-mid + Math.min(inner, 0)) / 2).toFixed(1);
  return { ...b, lane, lanes: [lane + 3, lane - 3, lane + 6, lane + 10, lane + 15], half, wires, wireHalf: Math.min(17, ...wires.flatMap((d) => [1, -1].map((s) => { let w = 6; while (w < 17 && inside(b.edge, land.x + C * d - N * s * (w + 1.4), land.y + N * d + C * s * (w + 1.4))) w += 0.25; return w; }))), launch, land, tugs, rota: 80, helo, park };
}
