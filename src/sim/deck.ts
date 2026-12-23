import type { Ship, World } from './world.ts';
import { DT } from './world.ts';
import { PLANES } from './planedefs.ts';
import { SHEDS } from './sheds.ts';
import type { Flight, Plane } from './air.ts';
import { box, foot, meets } from './footprint.ts';
import type { Foot } from './footprint.ts';
import { clamp, wrap } from './math.ts';

/** Flight and hangar deck handling: every aircraft aboard has a place, and gets about by taxiing, lifts, take-off runs and landings. All ship-local metres, +x bow, +y port. */
export interface Spot { x: number; y: number; r: number; /** aircraft usually parked here */ t: string }
export interface Track { x: number; y: number; r: number; run: number }
export interface DeckSpec {
  z: number; /** taxi lane, and others to try */ lane: number; lanes?: number[]; /** half the width kept clear for landing */ half?: number; /** jump jets take off and land on these marks */ pads?: Spot[]; /** island */ walls?: { x: number; y: number; l: number; w: number }[]; park: Spot[]; /** straight decks push everything forward to land aircraft on */ fwd?: Spot[];
  launch: (Track & { /** crosses the landing area */ waist?: boolean })[]; land: Track; helo: Spot[]; lifts: { x: number; y: number; l: number; w: number; /** not a lift but a hangar on deck: the door is this far along the ship */ door?: number }[];
  /** outline of the deck: wheels stay inside it */ edge: [number, number][]; /** jump jets also roll off the bow here */ sto?: boolean; /** ski jump: from, to, height at the lip */ ramp?: [number, number, number]; /** landing spot of an escort, with room for one helicopter at a time */ small?: boolean;
  hangar: { z: number; x0: number; x1: number; half: number; rows: number[]; lane: number; step: number; r: number };
}
/** wait: stands where it is until there is a clear way to go */
type St = 'spot' | 'move' | 'wait' | 'hangar' | 'lift' | 'spread' | 'ready' | 'roll' | 'trap';
export interface DeckPlane {
  id: number; type: string; x: number; y: number; r: number; /** 0 flight deck, 1 hangar */ low: number; /** height above the deck */ h: number; v: number; st: St; goal: 'spot' | 'launch' | 'lift' | 'hangar'; plan: Plan | null; /** waiting since, and when to look for a way again */ since: number; retry: number; until: number;
  /** parking place on the deck, or hangar slot */ spot: number; slot: number; track: number; lift: number; flight: number; busy: number; folded: boolean; alert: boolean; running: boolean; seq: number;
}
export interface Deck { spec: DeckSpec; mode: 'aft' | 'fwd'; planes: DeckPlane[]; lifts: { low: number; who: number }[]; idle: number; /** since when aircraft have been waiting to land */ wait: number; next: number; /** somebody is on final approach */ hot: boolean; /** jump jets sent off so far */ sent: number }

const rows = (xs: number[], ys: number[], t: string, r = 0, stagger = 0): Spot[] => xs.flatMap((x) => ys.map((y) => ({ x: x + (Math.abs(y) > 9 ? stagger : 0), y, r, t })));
const seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d);
const sym = (h: [number, number][]): [number, number][] => [...h.map(([a, b]): [number, number] => [a, -b]), ...[...h].reverse()];
const ang = 0.158, along = (d: number) => ({ x: -162 + Math.cos(ang) * d, y: -3.4 + Math.sin(ang) * d });
export const DECKS: Record<string, DeckSpec> = {
  essex: {
    z: 16.2, lane: 0, edge: sym([[-131, 12.2], [-129, 14.8], [-104, 16.2], [-60, 16.4], [92, 16.4], [112, 14.8], [126, 12.4], [128, 11]]), lanes: [8.6, 5, -5, 11], walls: [{ x: 2.8, y: -13, l: 76, w: 6 }], launch: [{ x: -13, y: 1, r: 0, run: 139 }], land: { x: -100, y: 0, r: 0, run: 62 }, helo: [], lifts: [{ x: 8, y: 21.2, l: 18.3, w: 9.8 }, { x: 66, y: 0, l: 14.8, w: 13.4 }, { x: -58, y: 0, l: 14.8, w: 13.4 }],
    park: [...rows([-121, -108.2], [-3.6, 3.6, -10.6, 10.6], 'avenger'), ...rows([-95, -82], [1.8, -10.6], 'helldiver'), ...rows([-69.4, -58.2, -47], [-6.4, -13.2], 'hellcat'), ...rows([-35.4], [-6.4], 'corsair')],
    fwd: rows(seq(119, 8, -12.8), [3.6, -3.6, 10.6, -10.6], '').filter((q) => q.x > 50 || q.y > -9),
    hangar: { z: 8.4, x0: -96, x1: 82, half: 10.8, rows: [-7.9, -2.7, 7.9], lane: 2.6, step: 10.4, r: 0 },
  },
  enterprise: {
    z: 16.4, lane: 0, edge: sym([[-121, 11], [-118, 13], [-96, 14.4], [92, 14.4], [108, 12.6], [120, 10.6]]), lanes: [7.4, 4, -5, 10], walls: [{ x: 12.5, y: -13.6, l: 51, w: 6 }], launch: [{ x: -14, y: 1, r: 0, run: 132 }], land: { x: -94, y: 0, r: 0, run: 60 }, helo: [], lifts: [{ x: 60, y: 0, l: 14.6, w: 13.4 }, { x: 6, y: 0, l: 14.6, w: 13.4 }, { x: -52, y: 0, l: 14.6, w: 13.4 }],
    park: [...rows([-110], [-3.6, 3.6, -10.4, 10.4], 'avenger'), ...rows([-89.6, -77.5, -65.4], [-7.8], 'dauntless'), ...rows([-53.2, -43.6, -34], [-1.6, -7, -12.4], 'wildcat')],
    fwd: rows(seq(111, 8, -12.8), [6.8, -6.8], '').filter((q) => q.x > 46 || q.y > 0),
    hangar: { z: 8.4, x0: -92, x1: 74, half: 9.8, rows: [-6.6, 6.6], lane: 0, step: 10.2, r: 0 },
  },
  illustrious: {
    z: 12.8, lane: 0, edge: sym([[-114, 7.6], [-108, 11.6], [-92, 14], [84, 14], [98, 11], [108, 7.4]]), walls: [{ x: 15.5, y: -13, l: 67, w: 5.8 }], launch: [{ x: -16, y: 1, r: 0, run: 122 }], land: { x: -88, y: 0, r: 0, run: 56 }, helo: [], lifts: [{ x: 62, y: 0, l: 13.7, w: 6.8 }, { x: -72, y: 0, l: 13.7, w: 13.7 }],
    park: [...rows([-101, -88], [-5, 5], 'swordfish'), ...rows([-56, -43.5], [-5.6, 5.6], 'swordfish'), ...rows([-30], [-5.8, 5.8], 'fulmar')],
    fwd: rows(seq(98, 7, -12.4), [5.6, -5.6], ''),
    hangar: { z: 7.4, x0: -72, x1: 66, half: 9.4, rows: [-5.4, 0, 5.4], lane: 0, step: 12.4, r: 0 },
  },
  invincible: {
    z: 13.8, lane: 6.4, edge: [[-103, -13], [-98, -15.4], [62, -15.4], [76, -8], [84, 1], [84, 13.4], [70, 15.4], [-98, 15.4], [-103, 13]], sto: true, ramp: [56, 84, 2.4], lanes: [2, 9, 0, 11], walls: [{ x: -5, y: -12.2, l: 91, w: 5.8 }], pads: [6, -30, -66].map((x): Spot => ({ x, y: 6.4, r: 0, t: 'sharrier' })), launch: [{ x: -44, y: 6.4, r: 0, run: 127 }], land: { x: -84, y: 6.4, r: 0, run: 40 }, lifts: [{ x: 27, y: -3.4, l: 16.7, w: 9.7 }, { x: -42, y: -3.4, l: 16.7, w: 9.7 }],
    helo: [{ x: 52, y: -7, r: 0.2, t: 'seaking' }], park: [-60, -69.5, -79, -88.5].map((x): Spot => ({ x, y: -8.4, r: 1.15, t: 'sharrier' })),
    hangar: { z: 7.2, x0: -84, x1: 66, half: 11, rows: [-6.4, 6.4], lane: 0, step: 13, r: 0 },
  },
  kiev: {
    z: 13.8, lane: 7, edge: [[-134, -13], [-128, -16.2], [48, -16.2], [60, -9], [62, 14], [48, 22.6], [-104, 22.6], [-134, 13.4]], lanes: [3, 11, 0, 15], walls: [{ x: 1.3, y: -10.8, l: 96, w: 9.8 }], pads: [20, -28, -76].map((x): Spot => ({ x, y: 5.4 + (x + 112) * 0.08, r: 0.08, t: 'yak38' })), launch: [{ x: -84, y: 7.6, r: 0.08, run: 132 }], land: { x: -114, y: 5.2, r: 0.08, run: 46 }, lifts: [{ x: -56, y: -10.4, l: 18.5, w: 10.4 }, { x: 53, y: -1, l: 14, w: 10 }],
    helo: [{ x: -109.6, y: -6.4, r: 1.3, t: 'ka27' }, { x: -126.4, y: -3.6, r: 1.3, t: 'ka27' }], park: [...[-54, -73, -92].map((x): Spot => ({ x, y: 18.9, r: 0, t: 'yak38' })), { x: -90.6, y: -8.6, r: 1.25, t: 'yak38' }, { x: -81.6, y: -8.6, r: 1.25, t: 'yak38' }],
    hangar: { z: 7.4, x0: -96, x1: 60, half: 11.4, rows: [-6.8, 0, 6.8], lane: 3.4, step: 13.4, r: 0 },
  },
  tarawa: {
    z: 16.4, lane: 7.5, edge: [[-116, -17.4], [-114, -17.9], [108, -17.9], [112, -16.4], [112, -7], [126, -6.4], [126, 6.4], [112, 7], [112, 16.4], [108, 17.9], [-116, 17.9], [-127, 8.6], [-127, -8.6]], sto: true, lanes: [4, 10, 1, 13], walls: [{ x: -5.5, y: -9.8, l: 87, w: 14.6 }], pads: [31, -4, -42, -79].map((x): Spot => ({ x, y: 9.6, r: 0, t: 'av8b' })),
    launch: [{ x: -57, y: 9.6, r: 0, run: 168 }], land: { x: -100, y: 9.6, r: 0, run: 60 }, lifts: [{ x: -60, y: 23.2, l: 15.2, w: 10.4 }, { x: -111, y: 0, l: 11, w: 18.3 }],
    helo: [{ x: 94.5, y: -9.4, r: 0, t: 'sh60' }, { x: 115, y: -1.6, r: 0, t: 'sh60' }], park: [...[47, 57.5, 68, 78.5].map((x): Spot => ({ x, y: -10.4, r: 1.25, t: 'av8b' })), ...[-59, -69.5, -80, -90.5].map((x): Spot => ({ x, y: -10.4, r: 1.25, t: 'av8b' }))],
    hangar: { z: 7.6, x0: -104, x1: 0, half: 12, rows: [-7, 7], lane: 0, step: 14.4, r: 0 },
  },
  shokaku: {
    z: 14.3, lane: 0, edge: sym([[-124.8, 11.4], [-119, 12.3], [-57, 12.7], [-47, 14], [48, 14], [59, 12.4], [100, 10], [117.4, 9]]), lanes: [6.4, 3, -5, 9], launch: [{ x: -4, y: 0, r: 0, run: 126 }], land: { x: -98, y: 0, r: 0, run: 58 }, helo: [], lifts: [{ x: -21, y: 0, l: 13.1, w: 13 }, { x: 41, y: 0, l: 12.8, w: 16 }, { x: -85.2, y: 0, l: 13.2, w: 13 }],
    park: [...rows([-114.5, -103.6], [-5.6, 5.6], 'kate'), ...rows([-92, -80.2], [-7.6], 'val'), ...rows([-67, -56.4, -45.8, -35.2], [-8], 'zero')],
    fwd: rows(seq(113, 9, -10.7), [6, -6], ''),
    hangar: { z: 8.2, x0: -98, x1: 78, half: 11, rows: [-5.6, 5.6], lane: 0, step: 9.8, r: 0 },
  },
  nimitz: {
    z: 20, lane: -7.5, edge: [[-165, -16.5], [-154, -17], [-147, -24], [-120, -26.5], [-118, -33.2], [-91, -35], [-36, -36], [66, -36.8], [90, -18.9], [166, -13.4], [166, 13.4], [92, 20.4], [62, 43.4], [32, 43.6], [12, 39.2], [-93, 41], [-95, 43], [-125, 43.4], [-131, 23.8], [-165, 21]], launch: [{ x: 55, y: 5.8, r: 0.018, run: 104 }, { x: -37, y: 24.6, r: 0.066, run: 102, waist: true }], land: { ...along(50), r: ang, run: 78 }, lifts: [{ x: 24, y: -27.8, l: 24, w: 17 }, { x: -23.5, y: -27, l: 23, w: 17 }],
    helo: [{ x: -88, y: 31.6, r: 0.16, t: 'sh3' }, { x: -66, y: 33, r: 0.16, t: 'sh3' }],
    half: 12.4, walls: [{ x: -57.5, y: -27.5, l: 25, w: 11.6 }],
    park: [...Array.from({ length: 6 }, (_, i): Spot => ({ x: 76 + i * 10.4, y: -13.2 + i * 0.7, r: 1, t: i === 2 ? 'a6' : 'a7' })), { x: 43, y: -28.2, r: 1.95, t: 'f14' }, { x: 55, y: -28.2, r: 1.95, t: 'f14' }, { x: -5.2, y: -26.5, r: 1.9, t: 'a7' }, { x: 5, y: -26.5, r: 1.9, t: 'a7' }, { x: -86, y: -26.6, r: 1.15, t: 'f14' }, { x: -98.4, y: -25.8, r: 1.15, t: 'f14' }, { x: -110.8, y: -24.6, r: 1.15, t: 'f14' }, { x: -123.4, y: -23, r: 1.15, t: 'ea6' }, { x: -134.6, y: -18.2, r: 0.95, t: 'a6' }, { x: -145.4, y: -17.4, r: 0.95, t: 's3' }, { x: -156.2, y: -16.6, r: 0.95, t: 's3' }, { x: 68, y: -28, r: 1.95, t: 'e2' }],
    hangar: { z: 10, x0: -112, x1: 98, half: 17, rows: [-11.4, 0, 11.4], lane: 5.6, step: 10.8, r: 1.05 },
  },
};

const isHelo = (p: { type: string }) => PLANES[p.type].kind === 'helo';
/** Jets that take off and land straight up and down, on ships marked out for it. */
const JUMP = new Set(['yak38', 'sharrier', 'av8b']);
/** Escorts with a landing spot get by with the same rules as a carrier: one spot, and a hangar or a lift. */
const small = new Map<string, DeckSpec>();
export function specOf(id: string): DeckSpec | undefined {
  const q = DECKS[id] ?? small.get(id); if (q) return q; const s = SHEDS[id]; if (!s) return undefined; const hb = s.hb, x = s.pad, door = s.door;
  const d: DeckSpec = { z: s.z, lane: 0, lanes: [], edge: [[x - 14, -hb], [(door ?? x) + 20, -hb], [(door ?? x) + 20, hb], [x - 14, hb]], park: [], launch: [], land: { x: -1e4, y: 0, r: 0, run: 1 }, helo: [{ x, y: 0, r: 0, t: '' }], small: true,
    lifts: door !== undefined ? s.ys.map((y) => ({ x: door + 7.8, y, l: 15, w: 5, door })) : [{ x: s.lift!, y: 0, l: 12.4, w: 6.2 }], hangar: { z: s.z - (door !== undefined ? 0 : 6), x0: (door ?? s.lift!) - 6, x1: (door ?? s.lift!) + 60, half: hb, rows: [0], lane: 0, step: 12, r: 0 } };
  small.set(id, d); return d;
}
export const jumps = (d: Deck | null | undefined, type: string) => !!d?.spec.pads && JUMP.has(type);
export const slots = (h: DeckSpec['hangar']) => Math.floor((h.x1 - h.x0 - 8) / h.step) + 1;
/** Place n in the hangar. Beyond the last row aircraft are on the lower hangar deck, out of sight. */
export function slotAt(h: DeckSpec['hangar'], i: number) { const k = slots(h), row = Math.floor(i / k); return { x: h.x0 + 6 + (i % k) * h.step, y: h.rows[row] ?? 0, r: h.r, shown: row < h.rows.length }; }
export const layout = (d: Deck) => (d.mode === 'fwd' ? d.spec.fwd! : d.spec.park);
const spotAt = (d: Deck, i: number): Spot => (i >= 1000 ? d.spec.helo[i - 1000] : layout(d)[i]);

let uid = 1;
const fresh = (type: string): DeckPlane => ({ id: uid++, type, x: 0, y: 0, r: 0, low: 1, h: 0, v: 0, st: 'hangar', goal: 'hangar', plan: null, since: 0, retry: 0, until: 0, spot: -1, slot: -1, track: -1, lift: -1, flight: -1, busy: 0, folded: true, alert: false, running: false, seq: 0 });
const freeSlot = (d: Deck) => { const used = new Set(d.planes.map((p) => p.slot)); let i = 0; while (used.has(i)) i++; return i; };
const stow = (d: Deck, p: DeckPlane) => { p.slot = -1; p.slot = freeSlot(d); const q = slotAt(d.spec.hangar, p.slot); Object.assign(p, { x: q.x, y: q.y, r: q.r, low: 1, st: 'hangar', goal: 'hangar', spot: -1, plan: null, folded: true, running: false }); };
/** The usual deck park, with everything else below. */
export function newDeck(id: string, air: [string, number][] | undefined): Deck | null {
  const spec = specOf(id); if (!spec || !air) return null; const d: Deck = { spec, mode: 'aft', planes: [], lifts: spec.lifts.map(() => ({ low: 0, who: -1 })), idle: 0, wait: 0, next: 0, hot: false, sent: 0 }, left = new Map(air);
  const place = (q: Spot, i: number) => { const n = left.get(q.t) ?? 0; if (!n) return; left.set(q.t, n - 1); d.planes.push({ ...fresh(q.t), x: q.x, y: q.y, r: q.r, low: 0, st: 'spot', goal: 'spot', spot: i }); };
  spec.park.forEach(place); spec.helo.forEach((q, i) => place(q, 1000 + i)); for (const [t, n] of left) for (let i = 0; i < n; i++) { const p = fresh(t); d.planes.push(p); stow(d, p); } return d;
}

// ---- Movement plans ----------------------------------------------------------------------
/* Nobody moves until a whole path has been worked out that stays clear of every parked aircraft, of the island, of
   open lifts, and of where every other moving aircraft is going to be at that moment. The movement then follows the
   plan exactly, so that aircraft cannot touch, and nobody gets stuck half way. */
const STEP = 0.5, GAP = 0.3, HIGH = 7;
type Pose = [x: number, y: number, r: number, h: number];
export interface Plan { t0: number; ps: Pose[]; /** wings spread on the way, and at the end */ wide: boolean; wideEnd: boolean; /** leaves the deck at the end */ gone?: boolean; /** goes up or down in the hover: must not pass over anything on deck */ vert?: boolean }
const poseAt = (p: DeckPlane, t: number): Pose => { const q = p.plan; if (!q) return [p.x, p.y, p.r, p.h]; const k = clamp((t - q.t0) / STEP, 0, q.ps.length - 1), i = Math.min(q.ps.length - 2, Math.floor(k)); if (i < 0) return q.ps[0]; const f = k - i, a = q.ps[i], b = q.ps[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + wrap(b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f]; };
const doneAt = (p: DeckPlane) => (p.plan ? p.plan.t0 + (p.plan.ps.length - 1) * STEP : 0);
const onDeck = (p: DeckPlane) => p.low < 0.99 && !(p.st === 'hangar');
const wideAt = (p: DeckPlane, t: number) => (p.plan ? (t >= doneAt(p) - 0.01 ? p.plan.wideEnd : p.plan.wide) : !p.folded);
/** The strip an aircraft lands on, as a footprint. */
const strip = (d: Deck, half: number, from = -14) => { const t = d.spec.land, l = (t.run + 10 - from) / 2, m = from + l; return { f: box(l, half), x: t.x + Math.cos(t.r) * m, y: t.y + Math.sin(t.r) * m, r: t.r }; };
const half = (d: Deck) => d.spec.half ?? 9;
/** Would this plan touch anything? */
function clash(d: Deck, p: DeckPlane, plan: Plan): boolean {
  const below = p.low > 0.5, n = plan.ps.length, end = plan.t0 + (n - 1) * STEP, F0 = foot(p.type, plan.wide), F1 = foot(p.type, plan.wideEnd), others = d.planes.filter((q) => q !== p && (below ? q.low > 0.5 : onDeck(q) && q.low < 0.5)), last = plan.ps[n - 1];
  // The end position first: it is the most likely to be taken.
  if (!plan.gone && last[3] < HIGH) for (const q of others) if (!q.plan && meets(F1, last[0], last[1], last[2], foot(q.type, !q.folded), q.x, q.y, q.r, GAP)) return true;
  if (!below) {
    const holes = d.spec.lifts.filter((_, i) => d.lifts[i].who !== p.id && (d.lifts[i].who >= 0 || d.lifts[i].low > 0.01)), st = d.hot && !d.spec.pads && p.st !== 'trap' ? strip(d, half(d)) : null, inside = st && meets(F0, p.x, p.y, p.r, st.f, st.x, st.y, st.r);
    for (let i = 0; i < n; i++) { const [x, y, r, h] = plan.ps[i]; if (h > HIGH && !plan.vert) continue; const F = i === n - 1 ? F1 : F0; for (const w of d.spec.walls ?? []) if (meets(F, x, y, r, box(w.l / 2, w.w / 2), w.x, w.y, 0, 0.2)) return true; if (h < HIGH || plan.vert) for (const l of holes) if (meets(F, x, y, r, box(l.l / 2, l.w / 2), l.x, l.y, 0, 0.3)) return true; if (st && (!inside || i === n - 1) && meets(F, x, y, r, st.f, st.x, st.y, st.r)) return true; }
  }
  const x0 = Math.min(...plan.ps.map((q) => q[0])) - F1.R, x1 = Math.max(...plan.ps.map((q) => q[0])) + F1.R;
  for (const q of others) {
    const fin = doneAt(q), to = q.plan ? Math.max(n - 1, Math.ceil((fin - plan.t0) / STEP)) : n - 1, W0 = foot(q.type, !q.folded); if (!q.plan && (q.x + W0.R < x0 || q.x - W0.R > x1)) continue;
    // Clear of where it is now, whichever moment it is reached: aircraft do not cut in close behind one another.
    for (let i = 0; i <= to; i++) { const t = plan.t0 + i * STEP; if (i >= n && plan.gone) break; const a = plan.ps[Math.min(i, n - 1)]; if (a[3] > HIGH && !plan.vert) continue; if (q.plan?.gone && t > fin) break; const b = q.plan ? poseAt(q, t) : ([q.x, q.y, q.r, q.h] as Pose); if (b[3] > HIGH && !q.plan?.vert) continue; if (meets(i >= n - 1 ? F1 : F0, a[0], a[1], a[2], q.plan ? foot(q.type, wideAt(q, t)) : W0, b[0], b[1], b[2], GAP)) return true; }
  }
  return false;
}
const inPoly = (l: [number, number][], x: number, y: number) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if (l[i][1] > y !== l[j][1] > y && x < ((l[j][0] - l[i][0]) * (y - l[i][1])) / (l[j][1] - l[i][1]) + l[i][0]) c = !c; return c; };
/** Every wheel on the deck, or on a lift that hangs over the side. */
export function aboard(d: DeckSpec, type: string, x: number, y: number, r: number) {
  const l = PLANES[type].len * 0.33, c = Math.cos(r), s = Math.sin(r); for (const [a, b] of [[l, 0], [-l, 0], [-l * 0.3, 2], [-l * 0.3, -2]]) { const X = x + a * c - b * s, Y = y + a * s + b * c; if (!inPoly(d.edge, X, Y) && !d.lifts.some((q) => Math.abs(X - q.x) < q.l / 2 + 0.6 && Math.abs(Y - q.y) < q.w / 2 + 1.6)) return false; } return true;
}
/** Taxi or tow along waypoints, then turn to the final heading. */
function drive(p: DeckPlane, t0: number, way: [number, number][], r1: number, o: { top: number; power?: boolean; wide?: boolean; wideEnd?: boolean }, hit?: (x: number, y: number, r: number) => boolean): Plan | null {
  let x = p.x, y = p.y, r = p.r, v = 0; const ps: Pose[] = [[x, y, r, 0]], dt = STEP / 2; let n = 0, i = 0, bad = false; const tick = () => { if (++n % 2 === 0) { ps.push([x, y, r, 0]); bad ||= !!hit?.(x, y, r); } };
  while (i < way.length && n < 900) { if (bad) return null; const [X, Y] = way[i], dx = X - x, dy = Y - y, q = Math.hypot(dx, dy); if (q < 0.05) { i++; continue; } const a = Math.atan2(dy, dx), back = !o.power && Math.abs(wrap(a - r)) > 1.75, e = wrap(a + (back ? Math.PI : 0) - r); r += clamp(e, -0.6 * dt, 0.6 * dt); const slow = Math.abs(e) > 0.5; v = slow ? 0 : Math.min(back ? 2.5 : o.top, v + 1.5 * dt, i === way.length - 1 ? 0.6 + q * 0.8 : 99); const k = Math.min(q, v * dt); x += (dx / q) * k; y += (dy / q) * k; if (k >= q - 1e-6) i++; tick(); }
  while (Math.abs(wrap(r1 - r)) > 0.01 && n < 1000) { if (bad) return null; r += clamp(wrap(r1 - r), -0.6 * dt, 0.6 * dt); tick(); } ps.push([x, y, r1, 0], [x, y, r1, 0]); return { t0, ps, wide: !!o.wide, wideEnd: !!o.wideEnd };
}
/** Ways from here to there: straight, along a taxi lane, or out of the park first. */
function ways(d: Deck, p: DeckPlane, x: number, y: number, r1: number): [number, number][][] {
  const below = p.low > 0.5, lane = below ? d.spec.hangar.lane : d.spec.lane, s = Math.sign(x - p.x) || 1, l = Math.abs(x - p.x), c = Math.cos(p.r), q = Math.sin(p.r), C = Math.cos(r1), Q = Math.sin(r1), o: [number, number][][] = [[[x, y]], ...[4, 9, 14].map((e): [number, number][] => [[p.x + c * e, p.y + q * e], [x, y]])];
  for (const L of [lane, ...(d.spec.lanes ?? [lane + 3, lane - 3, lane + 6, lane - 6])]) {
    if (l > 14) o.push([[p.x + s * 7, L], [x - s * 7, L], [x, y]]); o.push([[p.x, L], [x, L], [x, y]]); if (l > 14) o.push([[p.x, L], [x - s * 7, L], [x, y]], [[p.x + s * 7, L], [x, L], [x, y]]);
    for (const e of [9, -9, 15]) for (const f of [0, -10, 10]) { if (e === 15 && f) continue; const a: [number, number] = [p.x + c * e, p.y + q * e], b: [number, number] = [x + C * f, y + Q * f]; o.push(f ? [a, [a[0], L], [b[0], L], b, [x, y]] : [a, [a[0], L], [x, L], [x, y]]); }
    // A long slant, for lifts and places close beside the island where there is no room to turn.
    for (const f of [-22, 22, -32, 32]) o.push([[x + C * f, L + Q * f * 0.3], [x, y]], [[p.x, L], [x + C * f, L], [x, y]]);
    for (const f of [-10, 10]) o.push([[p.x, L], [x + C * f, L], [x + C * f, y + Q * f], [x, y]]);
  }
  for (const f of [-10, 10]) o.push([[x + C * f, y + Q * f], [x, y]]); return o;
}
function find(w: World, d: Deck, p: DeckPlane, x: number, y: number, r1: number, o: { power?: boolean; wideEnd?: boolean } = {}): Plan | null {
  const below = p.low > 0.5, wide = !p.folded, F = foot(p.type, wide), E = foot(p.type, !!o.wideEnd), still: { f: Foot; x: number; y: number; r: number }[] = []; let hit: ((x: number, y: number, r: number) => boolean) | undefined;
  if (!below) {
    for (const q of d.planes) if (q !== p && !q.plan && onDeck(q) && q.low < 0.5) still.push({ f: foot(q.type, !q.folded), x: q.x, y: q.y, r: q.r }); if (still.some((q) => meets(E, x, y, r1, q.f, q.x, q.y, q.r, GAP))) return null;
    for (const q of d.spec.walls ?? []) still.push({ f: box(q.l / 2, q.w / 2), x: q.x, y: q.y, r: 0 }); d.spec.lifts.forEach((l, i) => { if (d.lifts[i].who !== p.id && (d.lifts[i].who >= 0 || d.lifts[i].low > 0.01)) still.push({ f: box(l.l / 2, l.w / 2), x: l.x, y: l.y, r: 0 }); }); const dry = aboard(d.spec, p.type, p.x, p.y, p.r); hit = (X, Y, r) => { if (dry && !aboard(d.spec, p.type, X, Y, r)) return true; for (const q of still) if (meets(F, X, Y, r, q.f, q.x, q.y, q.r, GAP)) return true; return false; };
  }
  let first: Plan | null = null; for (const a of ways(d, p, x, y, r1)) { const q = drive(p, w.t, a, r1, { top: below ? 2.6 : o.power ? 6 : 4.5, power: o.power, wide, wideEnd: o.wideEnd }, hit); if (!q) continue; if (below) { first ??= q; if (d.next % 7) return q; } if (!clash(d, p, q)) return q; if (below) break; }
  // Below, handlers squeeze aircraft past each other by hand.
  return first;
}
const start = (d: Deck, p: DeckPlane, plan: Plan) => { p.plan = plan; p.st = 'move'; p.seq = d.next++; };

// ---- Orders ------------------------------------------------------------------------------
const hold = (w: World, p: DeckPlane, goal: DeckPlane['goal']) => { p.st = 'wait'; p.goal = goal; p.since = p.retry = w.t; p.plan = null; };
/** Free parking places, best first. */
function freeSpots(d: Deck, p: DeckPlane): number[] {
  const used = new Set(d.planes.map((q) => q.spot)); if (isHelo(p)) return d.spec.helo.map((_, k) => 1000 + k).filter((k) => !used.has(k)).sort((a, b) => Math.abs(spotAt(d, a).x - p.x) - Math.abs(spotAt(d, b).x - p.x));
  // Fill from the far end, so that nobody has to pass a parked aircraft.
  const L = layout(d), shut = (q: Spot) => !!d.spec.fwd && d.planes.some((o) => o !== p && o.st === 'spot' && Math.abs(o.y - q.y) < 4.5 && (o.x - p.x) * (q.x - o.x) > 0);
  const val = (q: Spot) => (shut(q) ? -1000 : 0) + (q.t === p.type ? 40 : 0) + (d.spec.fwd ? (d.mode === 'fwd' ? q.x : -q.x) : -Math.abs(q.x - p.x)); const v = L.map((q, i) => (used.has(i) ? 0 : val(q))); return L.map((_, i) => i).filter((i) => !used.has(i)).sort((a, b) => v[b] - v[a]);
}
/** Take-off places in order of preference. Waist catapults are out of use while aircraft land. */
const tracks = (d: Deck, type: string, landing: boolean): number[] => {
  const v = jumps(d, type), n = (i: number) => d.planes.filter((p) => p.track === i && jumps(d, p.type) === v).length; if (!v) return d.spec.launch.map((_, i) => i).filter((i) => !(d.spec.launch[i].waist && landing)).sort((a, b) => n(a) - n(b) || a - b);
  // Where there is a runway for them, two in three roll off the bow and one goes straight up. Nobody then sits on a mark in the runner's way.
  const roll = d.spec.sto ? d.planes.some((p) => p.track >= 100) : false, x0 = d.spec.launch[0].x, pads = d.spec.pads!.map((_, i) => i).filter((i) => !roll || d.spec.pads![i].x < x0 - 15).sort((a, b) => n(a) - n(b) || a - b); if (!d.spec.sto || roll || landing) return pads; return d.sent % 3 === 1 ? [...pads, 100] : [100, ...pads];
};
/** Rolls down the deck, rather than going straight up. */
const rolling = (d: Deck, p: DeckPlane) => !isHelo(p) && (!jumps(d, p.type) || p.track >= 100);
function toLaunch(w: World, d: Deck, p: DeckPlane, landing: boolean): boolean {
  if (isHelo(p)) { if (!clear(d, p, foot(p.type, true), p.x, p.y, p.r, w.t)) return false; p.st = 'spread'; p.goal = 'launch'; p.until = w.t + 16; p.folded = false; p.running = true; return true; }
  const v = jumps(d, p.type); for (const k of tracks(d, p.type, landing)) { const t: { x: number; y: number; r: number } = v && k < 100 ? d.spec.pads![k] : d.spec.launch[k % 100], q = find(w, d, p, t.x, t.y, t.r, { power: true, wideEnd: true }); if (!q) continue; p.spot = -1; p.track = k; p.goal = 'launch'; p.running = true; if (v) d.sent++; start(d, p, q); return true; } return false;
}
function toSpot(w: World, d: Deck, p: DeckPlane): boolean {
  const l = p.spot >= 0 && (w.t - p.since < 40 || isHelo(p)) ? [p.spot] : freeSpots(d, p).slice(0, 6); for (const i of l) { const q = spotAt(d, i); if (!q) continue; const k = find(w, d, p, q.x, q.y, q.r); if (!k) continue; p.spot = i; p.track = -1; p.goal = 'spot'; p.running = false; start(d, p, k); return true; } return false;
}
/** A free lift that this aircraft can get to, or that can come down for it. */
function toLift(w: World, d: Deck, p: DeckPlane, busyRun: boolean, landing: boolean): boolean {
  const below = p.low > 0.5, st = strip(d, half(d)); const l = d.spec.lifts.map((_, i) => i).filter((i) => {
    const q = d.spec.lifts[i], b = box(q.l / 2, q.w / 2); if (d.lifts[i].who >= 0 && d.lifts[i].who !== p.id) return false; if (landing && !d.spec.pads && meets(b, q.x, q.y, 0, st.f, st.x, st.y, st.r)) return false;
    if (busyRun && !d.spec.pads && d.spec.launch.some((t) => meets(b, q.x, q.y, 0, box(t.run / 2, 8), t.x + Math.cos(t.r) * t.run / 2, t.y + Math.sin(t.r) * t.run / 2, t.r))) return false;
    return !d.planes.some((o) => { if (o === p || !onDeck(o) || o.low > 0.5) return false; if (!o.plan) return meets(foot(o.type, !o.folded), o.x, o.y, o.r, b, q.x, q.y, 0, 0.4); for (let t = w.t; t <= doneAt(o); t += STEP) { const a = poseAt(o, t); if ((a[3] < HIGH || o.plan.vert) && meets(foot(o.type, wideAt(o, t)), a[0], a[1], a[2], b, q.x, q.y, 0, 0.4)) return true; } return false; });
  }).sort((a, b) => Math.abs(d.spec.lifts[a].x - p.x) - Math.abs(d.spec.lifts[b].x - p.x));
  for (const i of l) { const q = d.spec.lifts[i], r = q.l < 15.5 && q.w > q.l ? Math.PI / 2 : Math.abs(q.y) > 15 && !below ? (Math.PI / 2) * Math.sign(-q.y) : below && Math.abs(q.y) > 15 ? (Math.PI / 2) * Math.sign(-q.y) : 0, k = find(w, d, p, q.x, q.y, r); if (!k) continue; d.lifts[i].who = p.id; p.lift = i; p.spot = p.slot = -1; p.goal = 'lift'; p.folded = true; p.running = false; start(d, p, k); return true; } return false;
}
/** Is the landing area free of aircraft and open lifts, `eta` seconds from now? A jump jet only needs a pad. */
export function canLand(d: Deck, type?: string, t = 0, eta = 0): boolean {
  if (type && jumps(d, type)) return d.spec.pads!.some((q) => padFree(d, type, q, t));
  const s = strip(d, half(d)); if (d.spec.lifts.some((l, i) => (d.lifts[i].who >= 0 || d.lifts[i].low > 0.01) && meets(box(l.l / 2, l.w / 2), l.x, l.y, 0, s.f, s.x, s.y, s.r))) return false;
  return !d.planes.some((p) => { if (!onDeck(p)) return false; if (!p.plan) return p.h < HIGH && meets(foot(p.type, !p.folded), p.x, p.y, p.r, s.f, s.x, s.y, s.r); if (p.plan.gone && t + eta > doneAt(p)) return false; for (let q = t + eta; ; q += STEP) { const a = poseAt(p, q); if (a[3] < HIGH && meets(foot(p.type, wideAt(p, q)), a[0], a[1], a[2], s.f, s.x, s.y, s.r)) return true; if (q >= doneAt(p)) return false; } });
}
/** Nobody stands within this footprint, or will come through it on the way to somewhere else. */
const clear = (d: Deck, me: DeckPlane | null, f: Foot, x: number, y: number, r: number, t: number) => !d.planes.some((p) => { if (p === me || !onDeck(p)) return false; for (let k = t; ; k += STEP) { const a = poseAt(p, k); if (a[3] < HIGH && meets(foot(p.type, wideAt(p, k)), a[0], a[1], a[2], f, x, y, r, GAP)) return true; if (!p.plan || k >= doneAt(p)) return false; } });
const padFree = (d: Deck, type: string, q: Spot, t: number) => { const f = foot(type, true); return !d.spec.lifts.some((l, i) => (d.lifts[i].who >= 0 || d.lifts[i].low > 0.01) && meets(box(l.l / 2, l.w / 2), l.x, l.y, 0, f, q.x, q.y, q.r)) && clear(d, null, f, q.x, q.y, q.r, t); };

/** Once a second: who goes where. */
export function deckTick(w: World, s: Ship, held: (type: string) => boolean) {
  const d = s.deck!, mine = w.flights.filter((f) => f.home === s.id && f.left > 0), open = mine.filter((f) => !held(f.type) && w.t >= f.t0 + (f.prep ?? 0)), byId = new Map(mine.map((f) => [f.id, f])), rolls = (t: string) => PLANES[t].kind !== 'helo' && !jumps(d, t);
  // Losses, transfers and visitors: keep the aircraft here equal to the ship's own count.
  for (const g of s.air) { const want = g.ready + g.turn.length + mine.reduce((a, f) => a + (f.type === g.type ? f.left : 0), 0), l = d.planes.filter((p) => p.type === g.type); for (let i = l.length; i < want; i++) { const p = fresh(g.type); d.planes.push(p); stow(d, p); } for (let i = l.length; i > want; i--) { const p = l.find((q) => q.st === 'hangar' && q.flight < 0) ?? l.find((q) => q.st === 'spot' && q.flight < 0); if (!p) break; l.splice(l.indexOf(p), 1); d.planes.splice(d.planes.indexOf(p), 1); } }
  const near = w.planes.filter((p) => !p.dead && p.side === s.side && p.mode === 'land' && rolls(p.type.id) && p.flight.home === s.id && Math.hypot(p.x - s.x, p.y - s.y) < 32000), landing = near.length > 0 || d.planes.some((p) => p.st === 'trap' && rolls(p.type)), low = near.some((p) => p.fuel < 700);
  d.hot = near.some((p) => p.until === -1 && Math.hypot(p.x - s.x, p.y - s.y) < 3200);
  if (landing) d.idle = w.t; if (!landing || d.mode === 'fwd') d.wait = w.t; const fixed = open.filter((f) => rolls(f.type)), flown = open.filter((f) => PLANES[f.type].kind !== 'helo');
  // Straight decks can either launch or land, never both: the whole park is pushed to the other end first.
  if (d.spec.fwd) {
    const want = d.mode === 'aft' ? (landing && (!fixed.length || low || w.t - d.wait > 420) ? 'fwd' : 'aft') : !landing && w.t - d.idle > (fixed.length ? 12 : 90) ? 'aft' : 'fwd';
    if (want !== d.mode && !d.planes.some((p) => p.st === 'roll' || (p.st === 'move' && p.goal === 'launch'))) { d.mode = want; const L = layout(d), k = want === 'fwd' ? -1 : 1, l = d.planes.filter((p) => onDeck(p) && p.goal !== 'lift' && p.st !== 'lift' && p.st !== 'trap').sort((a, b) => (a.x - b.x) * k), o = L.map((_, i) => i).sort((a, b) => (L[a].x - L[b].x) * k); for (const p of l) { p.spot = -1; p.flight = -1; p.track = -1; } l.forEach((p, i) => { const go = p.plan; if (go) { p.plan = null; [p.x, p.y, p.r] = poseAt({ ...p, plan: go }, w.t); } p.folded = true; p.running = false; hold(w, p, 'spot'); p.spot = i < o.length ? o[i] : -1; }); }
  }
  const settled = !d.planes.some((p) => onDeck(p) && p.goal === 'spot' && (p.st === 'move' || p.st === 'wait'));
  for (const p of d.planes) if (p.flight >= 0 && !byId.has(p.flight) && p.st !== 'roll') p.flight = -1;
  for (const p of d.planes) if (p.flight < 0 && (p.st === 'ready' || p.st === 'spread' || (p.st === 'wait' && p.goal === 'launch'))) { p.running = false; p.folded = true; p.track = -1; if (isHelo(p)) { p.st = p.goal = 'spot'; } else { p.spot = -1; hold(w, p, 'spot'); } }
  // Those that stand waiting for a clear way, the landing area first.
  const st = strip(d, half(d)), foul = (p: DeckPlane) => meets(foot(p.type, !p.folded), p.x, p.y, p.r, st.f, st.x, st.y, st.r), rank = (p: DeckPlane) => (foul(p) ? 0 : p.goal === 'launch' ? 1 : 2); let tries = 0;
  for (const p of d.planes.filter((q) => q.st === 'wait').sort((a, b) => rank(a) - rank(b) || a.since - b.since)) {
    if (w.t < p.retry) continue; if (tries++ > 4) break; p.retry = w.t + 3; const lifted = d.lifts.findIndex((l) => l.who === p.id);
    if (p.goal === 'launch') { if (d.spec.fwd && d.mode === 'fwd') { p.flight = -1; hold(w, p, 'spot'); } else if (toLaunch(w, d, p, landing) || w.t - p.since < 60) continue; else { p.flight = -1; hold(w, p, 'spot'); } }
    if (toSpot(w, d, p)) continue; if (lifted >= 0) { if (w.t - p.since > 45 || !freeSpots(d, p).length) { p.goal = 'hangar'; p.st = 'lift'; p.spot = -1; } } else if (!freeSpots(d, p).length || w.t - p.since > 90) toLift(w, d, p, false, false);
  }
  if (!d.spec.fwd || d.mode === 'aft') for (const f of open) {
    const helo = PLANES[f.type].kind === 'helo', jump = jumps(d, f.type), most = jump ? d.spec.pads!.length + 1 : d.spec.launch.length * 2 + 2; let n = d.planes.filter((p) => p.flight === f.id).length; if (!helo && d.planes.filter((p) => p.flight >= 0 && !isHelo(p)).length >= most) break;
    if (n >= Math.min(f.left, helo ? 2 : 6) || (!helo && !settled && d.spec.fwd)) continue; const can = d.planes.filter((p) => p.type === f.type && p.flight < 0 && p.busy <= w.t), L = jump ? d.spec.pads![0] : d.spec.launch[0];
    const up = can.filter((p) => p.st === 'spot' && p.spot >= 0).sort((a, b) => Number(b.alert) - Number(a.alert) || Math.abs(a.x - L.x) - Math.abs(b.x - L.x)); let sent = false;
    for (const p of up.filter((q) => w.t >= q.retry).slice(0, 3)) if (!toLaunch(w, d, p, landing)) p.retry = w.t + 4; else { p.flight = f.id; p.alert = false; sent = true; break; } if (sent) continue;
    const below = can.find((q) => q.st === 'hangar'); if (d.spec.small && d.planes.some((q) => onDeck(q))) continue; if (below && up.length < 2 && w.tick % 30 === 0 && toLift(w, d, below, fixed.length > 0, landing && !d.spec.fwd)) below.flight = f.id;
  }
  // On an escort the helicopter goes back under cover when it is not wanted, or when another needs the spot.
  if (d.spec.small) for (const p of d.planes) if (p.st === 'spot' && p.flight < 0 && w.t - p.since > 12 && w.t >= p.retry && (!open.length || p.busy > w.t || w.planes.some((q) => q.mode === 'land' && q.flight.home === s.id))) { p.retry = w.t + 5; toLift(w, d, p, false, false); }
  // Ready aircraft: crews strapped in, engines warm.
  const al = d.planes.filter((p) => p.alert); if (al.length > s.std.alert) al[0].alert = false; else if (al.length < s.std.alert) { const p = d.planes.filter((q) => q.st === 'spot' && q.flight < 0 && !q.alert && q.busy <= w.t && PLANES[q.type].loads.some((l) => l.role === 'cap')).sort((a, b) => b.x - a.x)[0]; if (p) p.alert = true; }
  // Quiet moments: bring aircraft up to fill the gaps left by those that flew, keeping room for the ones still up.
  if (!flown.length && !landing && settled && d.mode === 'aft' && w.tick % 40 === 0) { const up = w.planes.filter((p) => p.flight.home === s.id && p.type.kind !== 'helo').length, n = d.planes.filter((p) => p.low < 1 && !isHelo(p)).length; if (n + up < d.spec.park.length) { const used = new Set(d.planes.map((p) => p.spot)), i = d.spec.park.findIndex((q, k) => !used.has(k) && d.planes.some((p) => p.st === 'hangar' && p.type === q.t)), p = i < 0 ? undefined : d.planes.find((q) => q.st === 'hangar' && q.type === d.spec.park[i].t); if (p) toLift(w, d, p, false, false); } }
}

/** Run down the deck: steady pull to flying speed. */
function run(d: Deck, p: DeckPlane, t0: number): Plan { const t = d.spec.launch[p.track % 100], R = d.spec.ramp, end = p.track >= 100 ? 44 : PLANES[p.type].kind === 'jet' ? 72 : 33, a = (end * end) / (2 * (t.run - 4)), ps: Pose[] = []; for (let k = 0; ; k++) { const q = Math.min(t.run, 0.5 * a * (k * STEP) ** 2); ps.push([p.x + Math.cos(t.r) * q, p.y + Math.sin(t.r) * q, t.r, R && p.x + q > R[0] ? R[2] * ((p.x + q - R[0]) / (R[1] - R[0])) ** 2 : 0]); if (q >= t.run - 4) break; } return { t0, ps, wide: true, wideEnd: true, gone: true }; }
/** How far out the deck reaches on one side. */
const beam = (d: Deck, side: number) => d.spec.edge.reduce((m, [, y]) => Math.max(m, y * side), 0);
/** Straight up, sideways clear of the deck, and only then away: nobody flies over parked aircraft or the island. */
function rise(d: Deck, p: DeckPlane, t0: number, side: number): Plan {
  const helo = isHelo(p), ps: Pose[] = [], up = helo ? 5 : 7, H = helo ? 9 : 13, out = side * (beam(d, side) + (helo ? 15 : 13)), T = Math.max(5, Math.abs(out - p.y) / 4), y0 = p.y; let x = p.x, y = p.y, v = 0, h = H; const S = (f: number) => f * f * (3 - 2 * f); for (let t = 0; t <= up; t += STEP) ps.push([x, y, p.r, H * S(t / up)]); ps.push([x, y, p.r, H], [x, y, p.r, H]);
  for (let t = STEP; t <= T; t += STEP) { y = y0 + (out - y0) * S(t / T); ps.push([x, y, p.r, H]); } const r1 = p.r + side * (helo ? 0.9 : 0.12), r0 = p.r;
  for (let i = 0; i < 40; i++) { v += (helo ? 2.5 : 7) * STEP; const r = r0 + wrap(r1 - r0) * Math.min(1, i / 8); x += Math.cos(r) * v * STEP; y += Math.sin(r) * v * STEP; h += (helo ? 0.6 : 1.5) * STEP; ps.push([x, y, r, h]); if (helo ? v > 14 : v > 58) break; } return { t0, ps, wide: true, wideEnd: true, gone: true, vert: true };
}
/** Up alongside in clear air, across the deck edge to the spot in the hover, and down. */
function settle(d: Deck, p: DeckPlane, t0: number, q: Spot, v0: number, side: number): Plan {
  const ps: Pose[] = [], ax = q.x - 2, ay = side * (beam(d, side) + 16), H = 13, l = Math.hypot(ax - p.x, ay - p.y), T1 = clamp((2 * l) / Math.max(12, v0 + 6), 6, 24), r0 = p.r, S = (f: number) => f * f * (3 - 2 * f); for (let t = 0; t < T1; t += STEP) { const f = t / T1, k = 1 - (1 - f) ** 2; ps.push([p.x + (ax - p.x) * k, p.y + (ay - p.y) * S(Math.min(1, f * 2.6)), r0 + wrap(q.r - r0) * Math.min(1, f * 1.5), p.h + (H - p.h) * Math.min(1, f * 1.4)]); }
  const T2 = Math.max(6, Math.abs(ay - q.y) / 3.2); for (let t = 0; t < T2; t += STEP) { const k = S(t / T2); ps.push([ax + (q.x - ax) * k, ay + (q.y - ay) * k, q.r, H - 1.5 * k]); } const T3 = 6; for (let t = 0; t <= T3; t += STEP) { const f = t / T3; ps.push([q.x, q.y, q.r, (H - 1.5) * (1 - f) ** 1.25]); } ps.push([q.x, q.y, q.r, 0]); return { t0, ps, wide: true, wideEnd: true, vert: true };
}

/** Every step: move them. `fly` puts an aircraft into the air at the end of its run. */
export function deckStep(w: World, s: Ship, held: (type: string) => boolean, fly: (f: Flight, p: DeckPlane) => void) {
  const d = s.deck!; let gone = false;
  d.lifts.forEach((l, i) => {
    if (l.who < 0) { l.low = Math.max(0, l.low - DT / 9); return; } const p = d.planes.find((q) => q.id === l.who); if (!p) { l.who = -1; return; } if (p.st === 'lift') { const to = p.goal === 'hangar' ? 1 : 0; l.low = to ? Math.min(1, l.low + DT / 9) : Math.max(0, l.low - DT / 9); p.low = l.low; return; }
    if (p.goal === 'lift') { if (p.low > 0.5) { if (!p.plan || doneAt(p) - w.t < 12) l.low = Math.min(1, l.low + DT / 9); } else l.low = Math.max(0, l.low - DT / 9); return; } const q = d.spec.lifts[i]; if (p.low < 0.5 ? !meets(foot(p.type, !p.folded), p.x, p.y, p.r, box(q.l / 2, q.w / 2), q.x, q.y, 0, 0.3) : Math.abs(p.x - q.x) > q.l / 2 + 4 || Math.abs(p.y - q.y) > q.w / 2 + 4 || !p.plan) l.who = -1;
  });
  for (const p of d.planes) {
    if (p.st === 'wait' && p.goal === 'spot' && p.lift >= 0 && d.lifts[p.lift].who === p.id && d.lifts[p.lift].low <= 0 && w.t - p.since > 60) { p.goal = 'hangar'; p.st = 'lift'; continue; } // no room up here after all
    if (p.st === 'spot' || p.st === 'hangar' || p.st === 'wait') continue;
    if (p.plan) { const [x, y, r, h] = poseAt(p, w.t); p.v = Math.hypot(x - p.x, y - p.y) / DT; p.x = x; p.y = y; p.r = r; p.h = h; if (w.t < doneAt(p) - 1e-6) continue; const g = p.plan.gone; p.plan = null; if (g) { const f = w.flights.find((q) => q.id === p.flight); if (f && f.left > 0) fly(f, p); p.id = -1; gone = true; continue; } p.v = 0; p.r = wrap(p.r); if (p.st === 'trap') { p.until = w.t + 4; continue; } }
    if (p.st === 'move') {
      if (p.goal === 'spot') { p.st = 'spot'; p.since = w.t; } else if (p.goal === 'hangar') p.st = 'hangar'; else if (p.goal === 'launch') { p.st = 'spread'; p.folded = false; p.until = w.t + 4; } 
      else { const l = d.lifts[p.lift], below = p.low > 0.5; if (below ? l.low >= 1 : l.low <= 0.01) { p.goal = below ? 'spot' : 'hangar'; p.st = 'lift'; } } continue;
    }
    if (p.st === 'lift') { if (p.goal === 'hangar' ? p.low < 1 : p.low > 0) continue; if (p.goal === 'hangar') { p.low = 1; p.slot = freeSlot(d); const q = slotAt(d.spec.hangar, p.slot), k = find(w, d, p, q.x, q.y, q.r); if (k) start(d, p, k); else { p.x = q.x; p.y = q.y; p.r = q.r; p.st = 'hangar'; } } else { p.low = 0; hold(w, p, p.flight >= 0 && !isHelo(p) ? 'launch' : 'spot'); if (isHelo(p)) p.flight = -1; } continue; }
    if (p.st === 'spread') { if (w.t < p.until) continue; p.st = 'ready'; }
    if (p.st === 'ready') {
      const f = w.flights.find((q) => q.id === p.flight), up = !rolling(d, p); if (!f || w.t < s.nextLaunch || held(p.type) || (p.track >= 0 && !up && d.spec.launch[p.track % 100].waist && (d.hot || d.planes.some((q) => q.st === 'trap')))) continue; const k = up ? [1, -1].map((q) => rise(d, p, w.t, q)).find((q) => !clash(d, p, q)) : run(d, p, w.t); if (!k || (!up && clash(d, p, k))) continue;
      s.nextLaunch = w.t + (isHelo(p) ? 25 : PLANES[p.type].kind === 'prop' ? 14 : 11); p.plan = k; p.st = 'roll'; continue;
    }
    if (p.st === 'trap') { if (w.t < p.until) continue; p.running = false; p.folded = true; p.track = -1; if (isHelo(p) && p.spot >= 0) { p.st = p.goal = 'spot'; p.since = w.t; } else { p.spot = -1; hold(w, p, 'spot'); if (!toSpot(w, d, p)) p.since = w.t; } }
  }
  if (gone) d.planes = d.planes.filter((p) => p.id >= 0);
}
/** An aircraft crossing the stern: it finishes its landing as part of the deck. Returns false when there is no room for it. */
export function trap(w: World, s: Ship, p: Plane, turn: number): boolean {
  const d = s.deck!, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), dx = p.x - s.x, dy = p.y - s.y, q = fresh(p.type.id), helo = p.type.kind === 'helo', t = d.spec.land; q.x = dx * sn + dy * cs; q.y = -dx * cs + dy * sn; q.r = wrap(s.hdg - p.hdg); q.low = 0; q.folded = false; q.running = true; q.st = 'trap'; q.goal = 'spot'; q.busy = turn; q.h = Math.max(1, p.z - d.spec.z); q.seq = d.next++; const v = Math.max(helo ? 8 : 20, p.v - s.spd);
  if (helo || jumps(d, p.type.id)) {
    const l: [number, Spot, boolean][] = [...(helo ? freeSpots(d, q).map((i): [number, Spot, boolean] => [i, spotAt(d, i), true]) : []), ...(d.spec.pads ?? []).map((k, i): [number, Spot, boolean] => [i, k, false])]; for (const [i, k, own] of l) { const o = q.y >= 0 ? 1 : -1, g = [o, -o].map((e) => settle(d, q, w.t, k, v, e)).find((e) => !clash(d, q, e)); if (!g) continue; q.plan = g; if (own) q.spot = i; else q.track = i; break; }
    if (!q.plan) return false;
  } else {
    const l = Math.hypot(t.x - q.x, t.y - q.y), T = l / v, ps: Pose[] = [], a = (v * v) / (2 * t.run), r0 = q.r; for (let k = 0; k * STEP < T; k++) { const f = (k * STEP) / T; ps.push([q.x + (t.x - q.x) * f, q.y + (t.y - q.y) * f, r0 + wrap(t.r - r0) * Math.min(1, f * 1.5), q.h * (1 - f)]); } for (let k = 0; ; k++) { const u = Math.min(k * STEP, v / a), g = v * u - 0.5 * a * u * u; ps.push([t.x + Math.cos(t.r) * g, t.y + Math.sin(t.r) * g, t.r, 0]); if (u >= v / a) break; } q.plan = { t0: w.t, ps, wide: true, wideEnd: true }; if (clash(d, q, q.plan)) return false;
  }
  d.planes.push(q); return true;
}
