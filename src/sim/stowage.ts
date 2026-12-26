import type { DeckSpec } from './deck.ts';
import { box, foot, meets } from './footprint.ts';
import type { Foot } from './footprint.ts';

/* Where aircraft stand in a hangar. They are parked by their real folded outlines, against the walls first, and a lane is kept open to the lifts. Nobody is put where he would shut in an aircraft of another type; of one type it does not matter which leaves first. */
type Put = [Foot, number, number, number];
export interface Bed { id: number; type: string; x: number; y: number }
/** Room between two aircraft below, m. */
const NEAR = 0.3;
/** Tail end, nose and greatest half width of an aircraft with its wings folded. */
const dims = new Map<string, { a: number; n: number; w: number; R: number }>();
export const span = (t: string) => { let q = dims.get(t); if (!q) { const f = foot(t, false); dims.set(t, (q = { a: Math.min(...f.b.map(([x, l]) => x - l)), n: Math.max(...f.b.map(([x, l]) => x + l)), w: Math.max(...f.b.map((b) => b[2])), R: f.R })); } return q; };
const circle = (R: number): Foot => ({ b: [[0, R, R * 0.38], [0, R * 0.71, R * 0.71], [0, R * 0.38, R]], R });
/** The y nearest to the one wanted at which this aircraft, heading r, stays between the hangar walls. */
export function within(h: DeckSpec['hangar'], type: string, y: number, r: number) { const s = Math.sin(r), c = Math.abs(Math.cos(r)), b = foot(type, false).b, hi = Math.max(...b.map(([m, l, w]) => m * s + l * Math.abs(s) + w * c)), lo = Math.min(...b.map(([m, l, w]) => m * s - l * Math.abs(s) - w * c)), a = -h.half - 0.5 - lo, z = h.half + 0.5 - hi; return a > z || Number.isNaN(y) ? (a + z) / 2 : Math.max(a, Math.min(z, y)); }
/** Middle of the lane: between the rows, so that as many as possible fit beside it. */
export function laneOf(h: DeckSpec['hangar'], air: [string, number][]) { if (!air.length) return h.lane; const t = air.reduce((a, q) => (q[1] > a[1] ? q : a))[0], w = span(t).w * 2 + 0.35, n = Math.floor((h.half * 2 + 1.35) / w); return n % 2 ? 0 : +Math.min(w / 2, h.half - w / 2 + 0.5).toFixed(2); }
export interface Hall { s: DeckSpec; lane: number; seat: (i: number, type: string) => { x: number; y: number; r: number } }
/** Where it turns in front of a lift, and the lane as far as this aircraft can keep to it. */
const turnAt = (q: Hall, t: string, r: number) => { const h = q.s.hangar, m = h.half - span(t).R - 0.2; return m > 0 ? Math.max(-m, Math.min(m, q.lane)) : within(h, t, NaN, r); };
/** The way from lift `i` to a place, as points to pass: x, y, a heading to turn to there, and whether it is pushed sideways. */
export function wayIn(q: Hall, t: string, i: number, x: number, y: number): [number, number, number?, boolean?][] { const p = q.seat(i, t), T = turnAt(q, t, p.r), L = within(q.s.hangar, t, q.lane, 0); return [...(Math.abs(Math.sin(p.r)) > 0.3 ? [[p.x, T, 0], [p.x, L, undefined, true]] : [[p.x, L, 0, true]]) as [number, number, number?, boolean?][], [x, L], [x, y, undefined, true]]; }
/** The same the other way. */
export function wayOut(q: Hall, t: string, i: number, x: number): [number, number, number?, boolean?][] { const p = q.seat(i, t), T = turnAt(q, t, p.r), L = within(q.s.hangar, t, q.lane, 0); return Math.abs(Math.sin(p.r)) > 0.3 ? [[x, L, undefined, true], [p.x, L], [p.x, T, undefined, true], [p.x, T, p.r], [p.x, p.y]] : [[x, L, undefined, true], [p.x, L], [p.x, p.y, undefined, true]]; }
/** What that way sweeps over. */
function swept(q: Hall, t: string, i: number, x: number, y: number): Put[] {
  const p = q.seat(i, t), d = span(t), T = turnAt(q, t, p.r), L = within(q.s.hangar, t, q.lane, 0), F = foot(t, false), o: Put[] = [], across = (X: number, y0: number, y1: number) => o.push([{ ...box((d.n - d.a) / 2, Math.abs(y1 - y0) / 2 + d.w) }, X + (d.n + d.a) / 2, (y0 + y1) / 2, 0]);
  if (Math.abs(Math.sin(p.r)) > 0.3) { const e = Math.sign(p.y - T) || 1; for (let v = p.y; (v - T) * e > 0; v -= 3 * e) o.push([F, p.x, v, p.r]); o.push([circle(d.R), p.x, T, 0]); if (Math.abs(T - L) > 0.2) across(p.x, T, L); } else across(p.x, p.y, L);
  o.push([box(Math.abs(x - p.x) / 2 + (d.n - d.a) / 2, d.w), (x + p.x) / 2 + (d.n + d.a) / 2, L, 0]); across(x, L, y); return o;
}
/** Half length and half width of the outline about its origin, when it lies along the ship. */
const reach = new WeakMap<Foot, [number, number]>(), ext = (f: Foot) => { let e = reach.get(f); if (!e) reach.set(f, (e = [Math.max(...f.b.map(([x, l]) => Math.abs(x) + l)), Math.max(...f.b.map((b) => b[2]))])); return e; };
/** Does something lying along the ship come within `g` of any of these? The long narrow shapes of a lane are ruled out by their sides first. */
const over = (l: Put[], t: Foot, x: number, y: number, g: number) => { const [a, b] = ext(t); return l.some((o) => { const e = o[3] ? null : ext(o[0]); if (e && (Math.abs(o[1] - x) > e[0] + a + g || Math.abs(o[2] - y) > e[1] + b + g)) return false; if (!e && Math.hypot(o[1] - x, o[2] - y) > o[0].R + t.R + g) return false; return meets(o[0], o[1], o[2], o[3], t, x, y, 0, g); }); };
const free = (l: Put[], beds: Bed[], me: number) => beds.every((b) => b.id === me || !over(l, foot(b.type, false), b.x, b.y, NEAR - 0.05));
/** Lifts that go down into the hangar. The small ones for a launcher come last in the list, so the numbers stay the same. */
const shafts = (q: Hall) => q.s.lifts.filter((l) => l.bay === undefined);
/** Lifts that can be reached from a place, nearest first. */
export function outlets(q: Hall, beds: Bed[], b: Bed, /** the first will do */ one = false): number[] { const o: number[] = []; for (const i of shafts(q).map((_, i) => i).sort((a, c) => Math.abs(q.s.lifts[a].x - b.x) - Math.abs(q.s.lifts[c].x - b.x))) if (free(swept(q, b.type, i, b.x, b.y), beds, b.id)) { o.push(i); if (one) break; } return o; }
/** Can it get there from this lift? */
export const reached = (q: Hall, beds: Bed[], b: Bed, i: number) => free(swept(q, b.type, i, b.x, b.y), beds, b.id);
/** Places for up to `n` more aircraft of one type, coming off lift `from` if it is given: fewer when the hangar is full. */
export function berths(q: Hall, had: Bed[], type: string, all: string[], n = 1, from = -1, /** which end to fill from: -1 aft, 1 forward, 0 both */ side = 0, /** may the ground in front of a lift be used, as long as others stay open? */ tight = [false, true]): { x: number; y: number }[] {
  const h = q.s.hangar, d = span(type), F = foot(type, false), N = shafts(q).length, out: { x: number; y: number }[] = [], beds = [...had]; if (!N || n < 1) return out; const big = all.reduce((a, t) => (span(t).R > span(a).R ? t : a), type);
  /* the ground in front of each lift: two of them at least stay open for the biggest aircraft aboard */ const front = shafts(q).map((l, i): Put[] => { const p = q.seat(i, big); return swept(q, big, i, p.x, within(h, big, q.lane, 0)).concat([[box(l.l / 2 + 0.3, l.w / 2 + 0.3), l.x, l.y, 0]]); });
  const open = front.map((l) => !beds.some((b) => over(l, foot(b.type, false), b.x, b.y, NEAR - 0.05))), least = N > 2 ? 2 : 1;
  /* a way out for everybody of another type, looked for again only when it gets closed */ const ways = new Map<number, Put[] | null>(), wayOf = (b: Bed) => { let v = ways.get(b.id); if (v === undefined) { const i = outlets(q, beds, b, true)[0]; ways.set(b.id, (v = i === undefined ? null : swept(q, b.type, i, b.x, b.y))); } return v; };
  const rows: [number, number][] = []; for (const s of [1, -1]) for (let k = 0; k < 9; k++) { const y = s * (h.half + 0.5 - d.w - k * (d.w * 2 + 0.35)); if ((y - q.lane) * s < d.w * 0.9) break; rows.push([k, y]); } rows.sort((a, b) => a[0] - b[0]); if (rows.length && !rows.some((v) => Math.abs(v[1] - q.lane) < d.w)) rows.push([9, within(h, type, q.lane, 0)]);
  const xs: number[] = []; for (let x = h.x0 + 0.5 - d.a; x <= h.x1 - 0.5 - d.n; x += 0.9) xs.push(x); const mid = (h.x0 + h.x1) / 2, end = (x: number) => (side ? x * -side : x < mid ? x + d.a - h.x0 : h.x1 - x - d.n); xs.sort((a, b) => end(a) - end(b));
  /* the lane is only filled where nothing but the end wall lies beyond */ const gates = shafts(q).map((_, i) => q.seat(i, big).x), low = Math.min(...gates), high = Math.max(...gates), dead = (x: number) => (side < 0 || (!side && x < mid) ? x + d.n < low : x + d.a > high), bars = (y: number) => Math.abs(y - q.lane) < d.w + 1.5;
  /* column by column, lane and all, from the ends inward: one type stands in a solid block, and the lane is open where others need it */ for (const shut of tight) for (const x of xs) { for (const [k, y0] of rows) { const y = within(h, type, y0, 0); if (bars(y) && !dead(x)) continue;
    if (beds.some((b) => Math.abs(b.x - x) < d.R + span(b.type).R && meets(F, x, y, 0, foot(b.type, false), b.x, b.y, 0, NEAR))) continue; const cut = front.map((l, i) => open[i] && over(l, F, x, y, NEAR)); if (cut.some((v) => v) && (!shut || k === 9 || open.filter((v, i) => v && !cut[i]).length < least)) continue;
    const me: Bed = { id: -1 - out.length, type, x, y }; if (from >= 0 ? !free(swept(q, type, from, x, y), beds, me.id) : !outlets(q, beds, me, true).length) continue; let bad = false; const anew: [number, Put[]][] = [];
    for (const b of beds) { if (b.type === type) continue; const v = wayOf(b); if (!v || !over(v, F, x, y, NEAR)) continue; const i = outlets(q, [...beds, me], b, true)[0]; if (i === undefined) { bad = true; break; } anew.push([b.id, swept(q, b.type, i, b.x, b.y)]); } if (bad) continue;
    for (const [i, v] of anew) ways.set(i, v); cut.forEach((v, i) => { if (v) open[i] = false; }); beds.push(me); out.push({ x, y }); if (out.length >= n) return out;
  } } return out;
}
/** The end of the hangar with the most room beyond the last lift: 1 forward, -1 aft. */
export const deep = (q: Hall) => { const x = shafts(q).map((l) => l.x), h = q.s.hangar; return h.x1 - Math.max(...x) > Math.min(...x) - h.x0 ? 1 : -1; };
/** Everybody aboard packed in for a dive, wall to wall with no lane left and the lifts shut above them: side by side in rows across the hangar, the longest first. Those that do not fit are left out. */
export function solid(h: DeckSpec['hangar'], air: [string, number][]): Bed[] {
  const out: Bed[] = [], G = 0.16, len = (t: string) => span(t).n - span(t).a, todo = air.flatMap(([t, n]) => Array.from({ length: n }, () => t)).sort((a, b) => len(b) - len(a) || (a < b ? -1 : a > b ? 1 : 0)); let x = h.x0 + 0.3;
  while (todo.length) { const L = len(todo[0]); if (x + L > h.x1) { /* too long for what is left: the shorter ones may still fit */ const i = todo.findIndex((t) => x + len(t) <= h.x1); if (i < 0) break; todo.splice(0, i); continue; } let y = -h.half + 0.1; const row: Bed[] = []; for (let i = 0; i < todo.length; ) { const t = todo[i], w = span(t).w; if (y + w * 2 > h.half) { /* a narrow one closes the row */ i++; continue; } row.push({ id: out.length + row.length, type: t, x: x - span(t).a, y: y + w }); y += w * 2 + G; todo.splice(i, 1); } const slack = (h.half - y + G) / Math.max(1, row.length); row.forEach((q, i) => { q.y += slack * i; }); out.push(...row); x += L + G; }
  return out;
}
