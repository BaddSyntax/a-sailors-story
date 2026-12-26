import { allIn, ramped, toHelo, type Stick } from './boarding.ts';
import { seats } from './ashore.ts';
import type { Ship, World } from './world.ts';
import { DT } from './world.ts';
import { PLANES } from './planedefs.ts';
import { SHEDS } from './sheds.ts';
import type { Shed } from './sheds.ts';
import { AMPH_DECKS } from './ships_amph.ts';
import { NEVER_DECKS } from './ships_never.ts';
import { DECKS_X } from '#extra/fleet.ts';
import './plans.ts';
import { PLANS, deckOf, shedOf } from './shipplan.ts';
import type { Flight, Plane } from './air.ts';
import { box, foot, meets, nose, work } from './footprint.ts';
import type { Foot } from './footprint.ts';
import { clamp, wrap } from './math.ts';
import { deckBurns, strewn } from './fires.ts';
import { berths, deep, reached, laneOf, outlets, span, wayIn, wayOut, within } from './stowage.ts';
import type { Bed, Hall } from './stowage.ts';
import { Grid } from './tugpath.ts';
import { packed } from './deckpack.ts';
import { feet } from './wheels.ts';
import type { Block, P2 } from './tugpath.ts';

/** Flight and hangar deck handling: every aircraft aboard has a place, and gets about by taxiing, lifts, take-off runs and landings. All ship-local metres, +x bow, +y port. */
export interface Spot { x: number; y: number; r: number; /** aircraft usually parked here */ t: string; /** in the landing area: only while nobody is in the air */ on?: boolean }
export interface Track { x: number; y: number; r: number; run: number }
/** A launcher that is no part of the flight deck: a horn beyond its edge that bends down, or a tunnel through the bow. Whoever stands ready on it goes no other way. */
export interface Rail { x: number; y: number; r: number; /** where the middle of the aircraft stands, and the end, from x, y */ at: number; l: number; /** how far below the deck it begins, and how much lower it ends */ z: number; drop: number; /** the one type kept ready here, which starts from nowhere else; left out, whoever comes from the hangar next */ t?: string; /** one of this type stands here ready as long as nobody else needs the place */ first?: string; /** seconds to bring up the next */ load: number; /** works with the ship this deep in the water */ deep?: number; /** shut by a door here: x, half width, height; it stays open in fair weather */ door?: [number, number, number]; /** a closed bay behind it feeds this one alone: where the others stand in there. One more is always out on the launcher */ beds?: Spot[]; /** the launcher is a trough let into the horn: how deep where it begins, how much of that is gone at the end, and how soon. Small plates lie over it, `w0` and `w1` the half width at both ends, and fall in for a launch */ sunk?: { a: number; b: number; c: number; w0: number; w1: number } }
export interface DeckSpec {
  z: number; /** taxi lane, and others to try */ lane: number; lanes?: number[]; /** half the width kept clear for landing */ half?: number; /** packed along the edges and in the corners: out of everybody's way, and there to stay until they fly */ store?: Spot[]; /** every place is cut to the size of its own type */ tight?: boolean; /** jump jets take off and land on these marks */ pads?: Spot[]; /** island */ walls?: { x: number; y: number; l: number; w: number }[]; park: Spot[]; /** straight decks push everything forward to land aircraft on */ fwd?: Spot[];
  launch: (Track & { /** crosses the landing area */ waist?: boolean; /** steam catapult */ cat?: boolean; /** blast deflector behind it: catapults have one unless this says no, other places only if it says so */ jbd?: boolean; /** too close to this one for both to be in use */ near?: number })[]; /** arresting wires, metres along the landing line from the middle of the touchdown area */ wires?: number[]; /** half the length of a wire (17) */ wireHalf?: number; /** where the tow tractors stand when there is nothing to tow */ tugs?: { x: number; y: number; r: number }[]; /** seconds between aircraft changing places with the hangar in quiet times */ rota?: number;
  /** where machines on guard walk up and down along the edge, `r` looking out: nobody parks there */ beats?: { x: number; y: number; r: number }[]; /** launchers apart from the deck */ rails?: Rail[]; land: Track; helo: Spot[]; lifts: { x: number; y: number; l: number; w: number; /** not a lift but a hangar on deck: the door is this far along the ship */ door?: number; /** length over which the inner fore corner is cut off */ cut?: number; /** a small one that serves only the bay behind this launcher; such lifts come last in the list */ bay?: number }[];
  /** outline of the deck: wheels stay inside it */ edge: [number, number][]; /** jump jets also roll off the bow here */ sto?: boolean; /** ski jump: from, to, height at the lip */ ramp?: [number, number, number]; /** deck that slopes down to its ends, drawing only: x where the slope aft begins and its drop at the stern, x where the one forward begins and its drop at the bow, m */ dip?: [number, number, number, number]; /** landing spot of an escort, with room for one helicopter at a time */ small?: boolean;
  hangar: { z: number; x0: number; x1: number; half: number; rows: number[]; lane: number; step: number; r: number; /** space forward of it for other machines: where that ends, and its half width */ annex?: { x1: number; half: number }; /** hangar of its own for the type with launchers apart, farther down and forward: its floor, from, to, half width, and where they stand */ nest?: { z: number; x0: number; x1: number; half: number; beds: Spot[] } };
}
/** wait: stands where it is until there is a clear way to go */
/** rail: on a launcher apart from the deck */
type St = 'spot' | 'move' | 'wait' | 'hangar' | 'lift' | 'spread' | 'ready' | 'roll' | 'trap' | 'rail';
export interface DeckPlane {
  id: number; type: string; x: number; y: number; r: number; /** 0 flight deck, 1 hangar */ low: number; /** height above the deck */ h: number; v: number; st: St; goal: 'spot' | 'launch' | 'lift' | 'hangar'; plan: Plan | null; /** waiting since, and when to look for a way again */ since: number; retry: number; until: number;
  /** parking place on the deck, or hangar slot of an escort */ spot: number; slot: number; /** place in the hangar that is kept for it */ bed?: { x: number; y: number }; /** lives in the closed bay behind this launcher */ bay?: number; /** nose down on a launcher, radians */ tilt?: number; /** no room in the hangar that can be seen: on a lower one, or taken apart */ hid?: boolean; track: number; lift: number; flight: number; busy: number; folded: boolean; alert: boolean; running: boolean; seq: number;
  /** place in the landing area it was called from, and when it last found no way out of it */ was?: number; shy?: number; /** men going aboard */ stick?: Stick; /** engines at full power */ full: boolean; /** wire caught, from the stern */ wire: number; /** first touch, on landing */ touch: number; /** missed the wires: the aircraft in the air it goes back to being */ bolt: number; /** wanted below, since */ away: number; /** what the last search looked for in vain */ fail: '' | 'launch' | 'spot' | 'lift'; /** when it last looked, and what for in vain with the deck as it was */ tried: number; vain: string[];
}
/** A tow tractor. come: on its way to an aircraft; on: hooked to its nose gear */
export interface Tug { x: number; y: number; r: number; plan: Plan | null; job: number; st: 'idle' | 'come' | 'on'; until: number; retry: number; since: number; home: number; /** has moved its aircraft */ done: boolean; /** looked for a way home in vain this often */ miss: number }
export interface Deck { spec: DeckSpec; /** every place in the hangar, as it was laid out for the whole air group */ plot: Bed[]; /** middle of the lane in the hangar */ lane: number; mode: 'aft' | 'fwd'; planes: DeckPlane[]; lifts: { low: number; who: number }[]; idle: number; /** since when aircraft have been waiting to land */ wait: number; /** when somebody last touched down */ last: number; next: number; /** somebody is on final approach */ hot: boolean; /** jump jets sent off so far */ sent: number;
  /** launchers apart from the deck: who stands there, when the next may come or the last went, since when it is on its way, and how far the door is open */ rails: { who: number; next: number; go: number; open: number }[]; tugs: Tug[]; /** blast deflectors, 0 flat to 1 raised */ jbd: number[]; /** when each catapult last fired */ shot: number[]; /** metres each wire is pulled out */ wires: number[]; /** aircraft change places with the hangar this often, 0 for the ship's own habit */ rota: number; nextRota: number; /** time of the last step */ now: number;
  /** the search for a way that is going on for an aircraft, and the one for a tractor */ job: Generator<void, void> | null; tugJob: Generator<void, void> | null; /** a search has just ended: decide again at once */ think: boolean; /** aircraft are coming in to land */ landing: boolean; /** take-off places with flames across them, and the landing area */ burning: boolean[]; shut: boolean; /** aircraft may stand in the landing area */ full: boolean; /** since when nobody has been in the air */ /** when somebody last came up and found no place */ shut0?: number; calm: number }

const rows = (xs: number[], ys: number[], t: string, r = 0, stagger = 0): Spot[] => xs.flatMap((x) => ys.map((y) => ({ x: x + (Math.abs(y) > 9 ? stagger : 0), y, r, t })));
const seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d);
const sym = (h: [number, number][]): [number, number][] => [...h.map(([a, b]): [number, number] => [a, -b]), ...[...h].reverse()];
const ang = 0.158, along = (d: number) => ({ x: -162 + Math.cos(ang) * d, y: -3.4 + Math.sin(ang) * d });
export const DECKS: Record<string, DeckSpec> = {
  essex: {
    z: 16.2, lane: 0, edge: sym([[-131, 12.2], [-129, 14.8], [-104, 16.2], [-60, 16.4], [92, 16.4], [112, 14.8], [126, 12.4], [128, 11]]), lanes: [8.6, 5, -5, 11], walls: [{ x: 2.8, y: -13, l: 76, w: 6 }], launch: [{ x: -13, y: 1, r: 0, run: 139 }], land: { x: -100, y: 0, r: 0, run: 62 }, helo: [], lifts: [{ x: 8, y: 21.2, l: 18.3, w: 9.8 }, { x: 66, y: 0, l: 14.8, w: 13.4 }, { x: -58, y: 0, l: 14.8, w: 13.4 }],
    park: [...rows([-121, -108.2], [-3.6, 3.6, -10.6, 10.6], 'avenger'), ...rows([-95, -82], [1.8, -10.6], 'helldiver'), ...rows([-69.4, -58.2, -47], [-6.4, -13.2], 'hellcat'), ...rows([-35.4], [-6.4], 'corsair'), ...rows([-69.4, -58.2, -47, -35.8], [6.9, 13.3], 'hellcat')],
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
    park: [...rows([-101, -88], [-5, 5], 'swordfish'), ...rows([-56, -43.5], [-6, 6], 'swordfish'), ...rows([-30], [-6, 6], 'fulmar')],
    fwd: rows(seq(98, 7, -12.4), [5.6, -5.6], ''),
    hangar: { z: 7.4, x0: -72, x1: 66, half: 9.4, rows: [-5.4, 0, 5.4], lane: 0, step: 12.4, r: 0 },
  },
  // Deck as completed, 1975. The lift behind the island is so narrow that only folded helicopters and Yaks fit it.
  kiev: {
    z: 13.8, lane: 9, edge: [[-136, -13.4], [-116, -15], [-112, -20.6], [20, -20.6], [47, -18.4], [50.5, -14], [50.5, 14], [47, 20], [47, 29.8], [-112, 17.8], [-115, 13], [-136, 10.9]], lanes: [13, 5, 17, 21, 2], walls: [{ x: 1.4, y: -10.2, l: 95, w: 12 }], pads: [10.6, -37.8, -86.2].map((x): Spot => ({ x, y: 7.4 + (x + 110.4) * 0.0756, r: 0.0755, t: 'yak38' })), launch: [{ x: -84, y: 9.4, r: 0.0755, run: 128 }], land: { x: -112, y: 7.3, r: 0.0755, run: 46 }, lifts: [{ x: -0.2, y: 1, l: 18.4, w: 9.2 }, { x: -55.8, y: -9, l: 19.4, w: 5.4 }],
    helo: [{ x: -105, y: 9, r: 0, t: 'ka27' }, { x: -125, y: 0, r: 0, t: 'ka27' }], park: [{ x: 36, y: 1.6, r: 0, t: 'yak38' }, ...[-75, -84, -93, -102].map((x): Spot => ({ x, y: -11.6, r: 1.25, t: 'yak38' }))],
    hangar: { z: 7.4, x0: -96, x1: 60, half: 11.4, rows: [-6.8, 0, 6.8], lane: 3.4, step: 13.4, r: 0 },
  },
  ...AMPH_DECKS, ...NEVER_DECKS, ...DECKS_X,
  shokaku: {
    z: 14.3, lane: 0, edge: sym([[-124.8, 11.4], [-119, 12.3], [-57, 12.7], [-47, 14], [48, 14], [59, 12.4], [100, 10], [117.4, 9]]), lanes: [6.4, 3, -5, 9], launch: [{ x: -4, y: 0, r: 0, run: 126 }], land: { x: -98, y: 0, r: 0, run: 58 }, helo: [], lifts: [{ x: -21, y: 0, l: 13.1, w: 13 }, { x: 41, y: 0, l: 12.8, w: 16 }, { x: -85.2, y: 0, l: 13.2, w: 13 }],
    park: [...rows([-114.5, -103.6], [-5.6, 5.6], 'kate'), ...rows([-92, -80.2], [-7.6], 'val'), ...rows([-67, -56.4, -45.8, -35.2], [-8], 'zero')],
    fwd: rows(seq(113, 9, -10.7), [6, -6], ''),
    hangar: { z: 8.2, x0: -98, x1: 78, half: 11, rows: [-5.6, 5.6], lane: 0, step: 9.8, r: 0 },
  },
};
// Flight decks of ships built from plans, worked out when somebody asks for them.
for (const p of Object.values(PLANS)) if (p.fd) { let d: DeckSpec | undefined; Object.defineProperty(DECKS, p.id, { enumerable: !!p.air /* a deck kept without aircraft is only drawn */, configurable: true, get: () => (d ??= deckOf(p.id)) }); } else if (p.air && p.parts.some((q) => q[0] === 'p') && PLANES[p.air[0][0].split('|')[0]]?.kind === 'helo') { let s: Shed | undefined; Object.defineProperty(SHEDS, p.id, { enumerable: true, configurable: true, get: () => (s ??= shedOf(p.id)) }); }

const isHelo = (p: { type: string }) => PLANES[p.type].kind === 'helo';
/** Distance behind an aircraft on the catapult to the hinge of its blast deflector, and the size of the deflector. */
export const JBD = { d: 12.2, l: 3.7, w: 10.8 };
/** Jets that take off and land straight up and down, on ships marked out for it. */
const JUMP = new Set(['yak38', 'sharrier', 'av8b', 'f35b', 'harriergr', 'harriergr3', 'sharrierfa2', 'harriergr1']);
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
/** Place n for one aircraft, which is pushed in from the wall as far as it needs. */
function slotOf(h: DeckSpec['hangar'], i: number, type: string) { const q = slotAt(h, i); return { ...q, y: within(h, type, q.y, q.r) }; }
export const layout = (d: Deck) => (d.mode === 'fwd' ? d.spec.fwd! : d.spec.park);
/** Places of the packed park are numbered from here. */
const STORE = 2000;
const spotAt = (d: Deck, i: number): Spot => (i >= STORE ? d.spec.store![i - STORE] : i >= 1000 ? d.spec.helo[i - 1000] : layout(d)[i]);

let uid = 1;
const fresh = (type: string): DeckPlane => ({ id: uid++, type, x: 0, y: 0, r: 0, low: 1, h: 0, v: 0, st: 'hangar', goal: 'hangar', plan: null, since: 0, retry: 0, until: 0, spot: -1, slot: -1, track: -1, lift: -1, flight: -1, busy: 0, folded: true, alert: false, running: false, seq: 0, full: false, wire: -1, touch: -1, bolt: -1, away: -1, fail: '', tried: 0, vain: [] });
const freeSlot = (d: Deck) => { const used = new Set(d.planes.map((p) => p.slot)); let i = 0; while (used.has(i)) i++; return i; };
const hall = (d: Deck): Hall => ({ s: d.spec, lane: d.lane, seat: (i, t) => seat(d.spec, i, t) });
/** Everybody who has a place in the hangar, or is on the way to one. */
const beds = (d: Deck): Bed[] => d.planes.flatMap((p) => (p.bed ? [{ id: p.id, type: p.type, ...p.bed }] : []));
/** Can it get to a lift from where it stands below? */
const loosed = (d: Deck, p: DeckPlane) => d.spec.small || p.hid || !p.bed || outlets(hall(d), beds(d), { id: p.id, type: p.type, ...p.bed }, true).length > 0;
/** A place below for one more, coming off lift `from`. */
const berth = (d: Deck, type: string, from = -1): { x: number; y: number } | null => {
  /* the hangar was laid out once for the whole air group: a free place of its own kind, or else of a bigger one */ const had = beds(d), h = hall(d), me = span(type); for (const same of [true, false]) for (const b of d.plot) { if ((b.type === type) !== same || (!same && (span(b.type).a > me.a || span(b.type).n < me.n || span(b.type).w < me.w)) || had.some((q) => near2(q, b, type))) continue; const e: Bed = { id: -1, type, x: b.x, y: b.y }; if (from >= 0 ? reached(h, had, e, from) : outlets(h, had, e, true).length) return { x: b.x, y: b.y }; } return null;
};
const near2 = (q: Bed, b: { x: number; y: number }, type: string) => meets(foot(q.type, false), q.x, q.y, 0, foot(type, false), b.x, b.y, 0, 0.2);
/** Lives in the lower hangar, out of the way of the others. */
const nested = (s: DeckSpec, type: string) => !!s.hangar.nest && !!railed(s, type);
const stow = (d: Deck, p: DeckPlane, at?: { x: number; y: number } | null) => { p.slot = -1; p.bed = undefined; p.hid = false; p.h = 0; p.tilt = undefined; let q: { x: number; y: number; r: number }; if (d.spec.small) { p.slot = freeSlot(d); q = slotOf(d.spec.hangar, p.slot, p.type); } else { const b = nested(d.spec, p.type) ? null : at === undefined ? berth(d, p.type) : at; if (b) p.bed = { x: b.x, y: b.y }; else p.hid = true; q = { x: b?.x ?? d.spec.hangar.x0, y: b?.y ?? 0, r: 0 }; } Object.assign(p, { x: q.x, y: q.y, r: q.r, low: 1, st: 'hangar', goal: 'hangar', spot: -1, plan: null, folded: true, running: false, full: false, away: -1 }); };
/** How far from the middle line the wire at `d` ends on side `e`, port 1: short of a lift at the deck edge. */
export function wireEnd(s: DeckSpec, d: number, e: number) { const l = s.land, C = Math.cos(l.r), N = Math.sin(l.r), full = s.wireHalf ?? 17, clear = (w: number) => s.lifts.every((q) => { const x = l.x + C * d - N * e * w, y = l.y + N * d + C * e * w; return Math.abs(x - q.x) > q.l / 2 + 0.8 || Math.abs(y - q.y) > q.w / 2 + 0.3; }); let w = full; while (w > 9 && !clear(w + 0.9)) w -= 0.25; return w > 9 ? w : full; }
const plots = new Map<string, Map<string, { x: number; y: number }[]>>();
const full = new Map<string, DeckSpec>();
/** For the tool that tries out how full a deck may be. */
export const forget = () => { full.clear(); plots.clear(); };
/** The usual deck park, with everything else below. */
export function newDeck(id: string, air: [string, number][] | undefined): Deck | null {
  const base = specOf(id); if (!base || !air) return null; const pk = id + air.map((q) => q.join()).join('/'); let spec = full.get(pk); if (!spec) full.set(pk, (spec = packed(id, wheeled(base, air), air.filter(([t]) => !railed(base, t))))); if (spec.tugs) grid(spec); const d: Deck = { spec, plot: [], lane: laneOf(spec.hangar, air), mode: 'aft', planes: [], rails: (spec.rails ?? []).map(() => ({ who: -1, next: 0, go: -1, open: 0 })), lifts: spec.lifts.map(() => ({ low: 0, who: -1 })), idle: 0, wait: 0, last: 0, next: 0, hot: false, sent: 0, jbd: spec.launch.map(() => 0), shot: spec.launch.map(() => -1e9), wires: (spec.wires ?? []).map(() => 0), rota: 0, nextRota: 0, now: 0, job: null, tugJob: null, think: false, landing: false, burning: spec.launch.map(() => false), shut: false, full: true, calm: 0, tugs: (spec.tugs ?? []).map((q, i): Tug => ({ ...q, plan: null, job: -1, st: 'idle', until: 0, retry: 0, since: 0, home: i, done: false, miss: 0 })) }, left = new Map(air);
  const place = (q: Spot, i: number) => { const n = left.get(q.t) ?? 0; if (!n) return; left.set(q.t, n - 1); d.planes.push({ ...fresh(q.t), x: q.x, y: q.y, r: q.r, low: 0, st: 'spot', goal: 'spot', spot: i }); };
  spec.park.forEach(place); spec.helo.forEach((q, i) => place(q, 1000 + i)); spec.store?.forEach((q, i) => place(q, STORE + i)); if (spec.small) { for (const [t, n] of left) for (let i = 0; i < n; i++) { const p = fresh(t); d.planes.push(p); stow(d, p); } return d; }
  /* the same every time for the same air group */ const key = id + air.map((q) => q.join()).join('/'), all = air.map((q) => q[0]); let plot = plots.get(key); if (!plot) { plot = new Map(); const had: Bed[] = []; /* the ground in front of the lifts only once everybody has had his turn */ for (const shut of [false, true]) { const bulk = (t: string) => { const q = span(t); return (q.n - q.a) * q.w; }; let k = 0; for (const [t, n] of [...left].filter(([q]) => !nested(spec!, q)).sort((a, b) => bulk(a[0]) - bulk(b[0]))) { /* the small ones first, of which the most fit; the big ones live on deck */ const e = k++, got = plot.get(t) ?? [], l = berths(hall(d), had, t, all, n - got.length, -1, e === 0 ? deep(hall(d)) : e === 1 ? -deep(hall(d)) : 0, [shut]); plot.set(t, [...got, ...l]); for (const q of l) had.push({ id: 1000 + had.length, type: t, ...q }); } } plots.set(key, plot); } for (const [t, l] of plot) for (const q of l) d.plot.push({ id: d.plot.length, type: t, ...q });
  for (const [t, n] of left) for (let i = 0; i < n; i++) { const p = fresh(t); d.planes.push(p); stow(d, p, plot.get(t)?.[i] ?? null); } /* the bays behind the horns are filled before the big one */ spec.rails?.forEach((q, i) => { if (q.beds) d.planes.filter((p) => p.type === q.t && p.st === 'hangar' && p.bay === undefined).slice(0, q.beds.length + 1).forEach((p) => { p.bay = i; }); }); d.rails.forEach((_, i) => { if (spec.rails![i].t ?? spec.rails![i].first) { onRail(d, i); if (spec.rails![i].door) d.rails[i].open = 1; } }); return d;
}

/** Does this type start from a launcher of its own and nowhere else? */
export const railed = (s: DeckSpec | undefined, type: string) => s?.rails?.find((q) => q.t === type || (q.first === type && !!s.hangar.nest));
/** The floor of a launcher `v` metres along it, from the level of the flight deck. */
export function railFloor(q: Rail, v: number) { const t = Math.max(0, v) / q.l; return q.z - q.drop * t ** 1.8 - (q.sunk ? q.sunk.a - q.sunk.b * t ** q.sunk.c : 0); }
/** Is there a place in the bay behind launcher i, counting whoever is on the way down to it? */
export const bayRoom = (d: Deck, i: number) => d.planes.filter((p) => p.bay === i || (p.bay === undefined && p.goal !== 'launch' && p.lift >= 0 && d.spec.lifts[p.lift]?.bay === i)).length <= (d.spec.rails![i].beds?.length ?? 0);
/** All places in the lower hangar are taken, while one of the bays behind the horns still has room. */
const nestFull = (d: Deck, type: string) => { const n = d.spec.hangar.nest; return !!n && !!d.spec.rails?.some((q, i) => q.beds && q.t === type && bayRoom(d, i)) && d.planes.filter((p) => p.type === type && p.bay === undefined && p.st !== 'rail' && (p.low > 0.98 || (p.lift >= 0 && d.spec.lifts[p.lift].bay === undefined))).length >= n.beds.length; };
/** Under this force of wind the door in the bow stays open. */
export const DOOR_SEA = 6;
/** Where an aircraft stands `u` metres along a launcher. */
function railPose(p: DeckPlane, q: Rail, u: number) { const h = (v: number) => railFloor(q, v), a = h(u + 5), b = h(u - 5); p.x = q.x + Math.cos(q.r) * u; p.y = q.y + Math.sin(q.r) * u; p.r = q.r; p.h = q.drop ? (q.sunk ? (a + b) / 2 : Math.max((a + b) / 2, h(u))) : q.z; p.tilt = Math.atan2(b - a, 10); }
/** Brings one up from below on to launcher i. */
function onRail(d: Deck, i: number, f: Flight | null = null, t = 0): boolean {
  const q = d.spec.rails![i], type = q.t ?? f?.type ?? q.first, l = d.planes.filter((p) => p.type === type && p.st === 'hangar' && p.flight < 0 && p.busy <= t && p.bay === (q.beds ? i : undefined)), p = l.find((o) => o.hid) ?? l[0]; if (!p) return false;
  p.st = 'rail'; p.goal = 'launch'; p.low = 1; p.hid = true; p.bed = undefined; p.spot = p.slot = p.lift = p.track = -1; p.away = -1; p.plan = null; p.folded = false; p.running = p.full = false; p.since = t; p.until = t + (q.beds ? 2.5 : q.t ? 0 : 8); p.v = 0; if (f) p.flight = f.id; railPose(p, q, q.at); d.rails[i] = { ...d.rails[i], who: p.id, go: -1 }; return true;
}
/** Launchers apart from the deck. They have nothing to do with what goes on up there, or with how deep the ship lies as long as they are out of the water. */
function railStep(w: World, s: Ship, d: Deck, held: (type: string) => boolean, fly: (f: Flight, p: DeckPlane) => void) {
  let gone = false; /* the door in the bow is shut in a high sea, and before she goes down */ const seal = s.depth > 0.4 || s.orderDepth > 0.4 || w.weather.wind >= DOOR_SEA; d.rails.forEach((e, i) => {
    const q = d.spec.rails![i], p = e.who < 0 ? undefined : d.planes.find((o) => o.id === e.who && o.st === 'rail'), open = (t: string) => !held(t), due = (f: Flight) => f.home === s.id && f.left > 0 && w.t >= f.t0 + (f.prep ?? 0) && open(f.type), n = (f: Flight) => d.planes.filter((o) => o.flight === f.id).length; if (e.who >= 0 && !p) { e.who = -1; e.go = -1; e.next = w.t + q.load; }
    const shut = !!q.door && seal; e.open = q.beds ? clamp(e.open + ((p && p.flight >= 0 && w.t > p.until - 1) || (w.t < e.next - q.load + 2 && e.next > 0) ? DT / 1.4 : -DT / 2.5), 0, 1) : clamp(e.open + ((q.door ? !shut : (p && (q.t || p.flight >= 0)) || w.t < e.next - q.load + 3) ? DT : -DT) / 4, 0, 1);
    const other = () => w.flights.find((o) => due(o) && PLANES[o.type].kind === 'jet' && !railed(d.spec, o.type) && n(o) < o.left && d.planes.some((a) => a.type === o.type && a.st === 'hangar' && a.flight < 0 && a.busy <= w.t));
    if (!p) { if (w.t < e.next || w.tick % 20 !== i) return; if (q.t) { if (s.depth <= (q.deep ?? 0.4)) onRail(d, i, null, w.t); } else if (!shut && s.depth < 0.4 && s.orderDepth < 0.5) { const f = other(); if (f || q.first) onRail(d, i, f ?? null, w.t); } return; }
    /* drawn forward out of its bay */ if (q.beds && e.go < 0) railPose(p, q, q.at - 21 * Math.max(0, Math.min(1, (p.until - w.t) / 2.5)) ** 2); if (e.go < 0) {
      let f = w.flights.find((o) => o.id === p.flight && o.left > 0); const mine = q.t ?? (p.type === q.first ? q.first : undefined); if (!f && mine) { f = w.flights.find((o) => due(o) && o.type === mine && n(o) < o.left); p.flight = f?.id ?? -1; if (f) p.until = w.t + 2; } if (!f) { p.running = p.full = false; if (!q.t && w.t > p.until + 5 && (!mine || (w.tick % 20 === i && !shut && other()))) { stow(d, p); e.who = -1; e.next = w.t + (mine ? 3 : q.load); } return; }
      if (!open(p.type)) { p.full = false; return; } p.running = p.full = true; if (w.t < p.until || ((!!q.door || !!q.beds) && e.open < 1) || d.rails.some((o, k) => k !== i && o.go >= 0 && w.t - o.go < 2.5)) return; e.go = w.t;
    }
    /* a good deal slower where all of it is under water */ const a = (s.depth > d.spec.z ? 26 : 72) ** 2 / (2 * (q.l - q.at)), t = w.t - e.go, u = q.at + 0.5 * a * t * t; railPose(p, q, Math.min(q.l, u)); p.v = a * t; if (u < q.l) return;
    const f = w.flights.find((o) => o.id === p.flight); if (f && f.left > 0) fly(f, p); p.id = -1; gone = true; e.who = -1; e.go = -1; e.next = w.t + q.load;
  }); if (gone) d.planes = d.planes.filter((p) => p.id >= 0);
}

// ---- Movement plans ----------------------------------------------------------------------
/* Nobody moves until a whole path has been worked out that stays clear of every parked aircraft, of the island, of
   open lifts, and of where every other moving aircraft is going to be at that moment. The movement then follows the
   plan exactly, so that aircraft cannot touch, and nobody gets stuck half way. */
const STEP = 0.5, GAP = 0.3, HIGH = 7;
/** Outline comparisons for the search of an aircraft in one step. */
export const SHARE = 5000;
type Pose = [x: number, y: number, r: number, h: number];
export interface Plan { t0: number; ps: Pose[]; /** wings spread on the way, and at the end */ wide: boolean; wideEnd: boolean; /** leaves the deck at the end */ gone?: boolean; /** goes up or down in the hover: must not pass over anything on deck */ vert?: boolean; /** behind a tractor */ tow?: boolean }
const poseAt = (p: { x: number; y: number; r: number; h?: number; plan: Plan | null }, t: number): Pose => { const q = p.plan; if (!q) return [p.x, p.y, p.r, p.h ?? 0]; const k = clamp((t - q.t0) / STEP, 0, q.ps.length - 1), i = Math.min(q.ps.length - 2, Math.floor(k)); if (i < 0) return q.ps[0]; const f = k - i, a = q.ps[i], b = q.ps[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + wrap(b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f]; };
const doneAt = (p: { plan: Plan | null }) => (p.plan ? p.plan.t0 + (p.plan.ps.length - 1) * STEP : 0);
const onDeck = (p: DeckPlane) => p.low < 0.99 && !(p.st === 'hangar');
const wideAt = (p: DeckPlane, t: number) => (p.plan ? (t >= doneAt(p) - 0.01 ? p.plan.wideEnd : p.plan.wide) : !p.folded);
/** A tractor, and how far ahead of an aircraft's nose it stands when hooked to it. */
export const TUG = { l: 4.1, w: 1.9, ahead: 2.6 };
const TF = box(TUG.l / 2, TUG.w / 2), towed = new Map<string, Foot>();
export const hitch = (p: { type: string; x: number; y: number; r: number }) => { const l = nose(p.type) + TUG.ahead; return { x: p.x + Math.cos(p.r) * l, y: p.y + Math.sin(p.r) * l, r: p.r }; };
/** An aircraft with the tractor at its nose, whichever way that is steered. */
const towFoot = (type: string) => { let f = towed.get(type); if (!f) { const a = foot(type, false), l = nose(type) + TUG.ahead; towed.set(type, (f = { b: [...a.b, [l, 2.2, 2.2]], R: Math.max(a.R, l + 3.2) })); } return f; };
const print = (type: string, wide: boolean, tow?: boolean) => (tow ? towFoot(type) : foot(type, wide));
const footAt = (p: DeckPlane, t: number) => print(p.type, wideAt(p, t), p.plan?.tow);
/** Tractors that are not on tow are in nobody's footprint but their own. */
const loose = (d: Deck, me?: DeckPlane | null) => d.tugs.filter((t) => { if (t.st !== 'on') return true; const p = d.planes.find((q) => q.id === t.job); return !p || (p !== me && !p.plan?.tow); });
const tugClear = (d: Deck, f: Foot, x: number, y: number, r: number, t: number, /** look no further ahead than this */ till = 1e12) => !d.tugs.length || !loose(d).some((q) => { for (let k = t; ; k += STEP) { const a = poseAt(q, k); if (meets(TF, a[0], a[1], a[2], f, x, y, r, 0.2)) return true; if (!q.plan || k >= doneAt(q) || k > till) return false; } });
/** Deflector i lying or standing behind its catapult, and whether somebody wants it up. */
const JF = box(JBD.l / 2, JBD.w / 2), jbdAt = (d: Deck, i: number) => { const t = d.spec.launch[i], l = JBD.d + JBD.l / 2; return { x: t.x - Math.cos(t.r) * l, y: t.y - Math.sin(t.r) * l, r: t.r }; };
/** Whether a blast deflector stands behind this take-off place. */
export const shielded = (t: DeckSpec['launch'][number]) => t.jbd ?? !!t.cat;
const jbdUp = (w: number, d: Deck, i: number) => shielded(d.spec.launch[i]) && d.planes.some((p) => p.track === i && PLANES[p.type].kind === 'jet' && (p.st === 'spread' || p.st === 'ready' || (p.st === 'roll' && !!p.plan && w - p.plan.t0 < 2)));
/** What nobody may roll over just now: open lifts and raised deflectors. */
const holes = (d: Deck, t: number, me = -1, /* a long tail reaches over the deflector behind it */ own = -1): { f: Foot; x: number; y: number; r: number }[] => [...d.spec.lifts.filter((_, i) => d.lifts[i].who !== me && (d.lifts[i].who >= 0 || d.lifts[i].low > 0.01)).map((l) => ({ f: box(l.l / 2, l.w / 2 + (overSide(d.spec, l) ? 1.5 : 0)), x: l.x, y: l.y + (overSide(d.spec, l) ? Math.sign(l.y) * 1.5 : 0), r: 0 })), ...d.jbd.flatMap((v, i) => (i !== own && (v > 0 || jbdUp(t, d, i)) ? [{ f: JF, ...jbdAt(d, i) }] : []))];
/** The strip an aircraft lands on, as a footprint. */
const strip = (d: Deck, half: number, from = d.spec.wires ? -30 : -14) => { const t = d.spec.land, l = (t.run + 10 - from) / 2, m = from + l; return { f: box(l, half), x: t.x + Math.cos(t.r) * m, y: t.y + Math.sin(t.r) * m, r: t.r }; };
const half = (d: Deck) => d.spec.half ?? 9;
/** Room to keep from a tractor: the usual, unless it stands closer than that already. */
const slack = (f: Foot, p: DeckPlane, q: Tug) => (meets(f, p.x, p.y, p.r, TF, q.x, q.y, q.r, GAP) ? 0.05 : GAP);
/** Would this plan touch anything? */
function clash(d: Deck, p: DeckPlane, plan: Plan): boolean {
  const below = p.low > 0.5, n = plan.ps.length, end = plan.t0 + (n - 1) * STEP, F0 = print(p.type, plan.wide, plan.tow), F1 = print(p.type, plan.wideEnd, plan.tow), others = d.planes.filter((q) => q !== p && !q.hid && (below ? q.low > 0.5 : onDeck(q) && q.low < 0.5)), last = plan.ps[n - 1];
  // The end position first: it is the most likely to be taken.
  if (!plan.gone && last[3] < HIGH) for (const q of others) if (!q.plan && meets(F1, last[0], last[1], last[2], foot(q.type, !q.folded), q.x, q.y, q.r, GAP)) return true;
  if (!below) {
    const shut = holes(d, plan.t0, p.id, p.st === 'ready' ? p.track : -1), st = d.hot && !d.spec.pads && p.st !== 'trap' ? strip(d, half(d)) : null, inside = st && meets(F0, p.x, p.y, p.r, st.f, st.x, st.y, st.r);
    for (let i = 0; i < n; i++) { const [x, y, r, h] = plan.ps[i]; if (h > HIGH && !plan.vert) continue; const F = i === n - 1 ? F1 : F0; for (const w of d.spec.walls ?? []) if (meets(F, x, y, r, box(w.l / 2, w.w / 2), w.x, w.y, 0, 0.2)) return true; if (h < HIGH || plan.vert) for (const l of shut) if (meets(F, x, y, r, l.f, l.x, l.y, l.r, 0.3)) return true; if (st && (!inside || i === n - 1) && meets(F, x, y, r, st.f, st.x, st.y, st.r)) return true; }
  }
  const x0 = Math.min(...plan.ps.map((q) => q[0])) - F1.R, x1 = Math.max(...plan.ps.map((q) => q[0])) + F1.R;
  for (const q of others) {
    const fin = doneAt(q), to = q.plan ? Math.max(n - 1, Math.ceil((fin - plan.t0) / STEP)) : n - 1, W0 = foot(q.type, !q.folded); if (!q.plan && (q.x + W0.R < x0 || q.x - W0.R > x1)) continue;
    // Clear of where it is now, whichever moment it is reached: aircraft do not cut in close behind one another.
    for (let i = 0; i <= to; i++) { const t = plan.t0 + i * STEP; if (i >= n && plan.gone) break; const a = plan.ps[Math.min(i, n - 1)], low = a[3] <= HIGH || !!plan.vert; /* one that comes down between two looks is looked at on the way */ if (!low && plan.ps[Math.min(i + 1, n - 1)][3] > HIGH) continue; if (q.plan?.gone && t > fin) break; const b = q.plan ? poseAt(q, t) : ([q.x, q.y, q.r, q.h] as Pose); if (b[3] > HIGH && !q.plan?.vert) continue; if (low && meets(i >= n - 1 ? F1 : F0, a[0], a[1], a[2], q.plan ? footAt(q, t) : W0, b[0], b[1], b[2], GAP)) return true; 
      // Something quick covers a good way between two looks: look in between as well.
      if (i >= n - 1 && !q.plan) continue; const a1 = plan.ps[Math.min(i + 1, n - 1)], b1 = q.plan ? poseAt(q, t + STEP) : b, far = Math.hypot(a1[0] - a[0] - b1[0] + b[0], a1[1] - a[1] - b1[1] + b[1]) + /* tails swing as they turn */ (Math.abs(wrap(a1[2] - a[2])) * F0.R + Math.abs(wrap(b1[2] - b[2])) * W0.R) * 0.6, m = Math.min(16, Math.ceil(far / 1.1)); if (m < 2 || Math.hypot(a[0] - b[0], a[1] - b[1]) > F1.R + F0.R + W0.R + foot(q.type, true).R + far) continue;
      for (let j = 1; j < m; j++) { const e = j / m, c = q.plan ? poseAt(q, t + STEP * e) : b, h = a[3] + (a1[3] - a[3]) * e; if ((h > HIGH && !plan.vert) || (c[3] > HIGH && !q.plan?.vert)) continue; if (meets(i >= n - 1 ? F1 : F0, a[0] + (a1[0] - a[0]) * e, a[1] + (a1[1] - a[1]) * e, a[2] + wrap(a1[2] - a[2]) * e, q.plan ? footAt(q, t + STEP * e) : W0, c[0], c[1], c[2], GAP)) return true; } }
  }
  if (!below) for (const q of loose(d, plan.tow ? p : null)) { const g = q.plan ? GAP : slack(F0, p, q), fin = doneAt(q), to = q.plan ? Math.max(n - 1, Math.ceil((fin - plan.t0) / STEP)) : n - 1; if (!q.plan && (q.x + 3 < x0 || q.x - 3 > x1)) continue; for (let i = 0; i <= to; i++) { if (i >= n && plan.gone) break; const a = plan.ps[Math.min(i, n - 1)]; if (a[3] > HIGH && !plan.vert) continue; const a1 = plan.ps[Math.min(i + 1, n - 1)], m = Math.max(1, Math.min(16, Math.ceil(Math.hypot(a1[0] - a[0], a1[1] - a[1]) / 1.5))); for (let j = 0; j < m; j++) { const e = j / m, b = poseAt(q, plan.t0 + (i + e) * STEP); if (Math.hypot(a[0] - b[0], a[1] - b[1]) < F1.R + F0.R + 30 && meets(i >= n - 1 ? F1 : F0, a[0] + (a1[0] - a[0]) * e, a[1] + (a1[1] - a[1]) * e, a[2] + wrap(a1[2] - a[2]) * e, TF, b[0], b[1], b[2], g)) return true; } } }
  return false;
}
const inPoly = (l: [number, number][], x: number, y: number) => { let c = false; work.n++; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if (l[i][1] > y !== l[j][1] > y && x < ((l[j][0] - l[i][0]) * (y - l[i][1])) / (l[j][1] - l[i][1]) + l[i][0]) c = !c; return c; };
/** Every wheel on the deck, or on a lift that hangs over the side. What is behind the wheels may reach out over the water. */
export function aboard(d: DeckSpec, type: string, x: number, y: number, r: number) {
  const c = Math.cos(r), s = Math.sin(r); for (const [a, b] of feet(type)) { const X = x + a * c - b * s, Y = y + a * s + b * c; if (!inPoly(d.edge, X, Y) && !d.lifts.some((q) => Math.abs(X - q.x) < q.l / 2 + 0.6 && Math.abs(Y - q.y) < q.w / 2 + (overSide(d, q) ? 5 : 1.6))) return false; } return true;
}
/** Landing spots for helicopters so close to the edge that a tail wheel would stand in the air move in by as much as it takes. */
function wheeled(s: DeckSpec, air: [string, number][]): DeckSpec {
  const T = air.map(([t]) => t).filter((t) => PLANES[t].kind === 'helo'), on = (q: Spot) => T.every((t) => aboard(s, t, q.x, q.y, q.r)); if (s.small || !T.length || s.helo.every(on)) return s;
  return { ...s, helo: s.helo.map((q) => { if (on(q)) return q; for (let e = 0.2; e < 4; e += 0.2) for (const [a, b] of [[0, -Math.sign(q.y)], [Math.cos(q.r), Math.sin(q.r)], [-Math.cos(q.r), -Math.sin(q.r)]]) { const k = { ...q, x: q.x + a * (e + 0.2), y: q.y + b * (e + 0.2) }; if (on(k)) return k; } return q; }) };
}
const onEdge = (d: DeckSpec, x: number, y: number) => inPoly(d.edge, x, y);
/** A lift outside the ship's side, reached through an opening in it. */
export const overSide = (s: DeckSpec, q: DeckSpec['lifts'][number]) => q.door === undefined && q.bay === undefined && Math.abs(q.y) > s.hangar.half;
/** Where an aircraft stands on a lift. On one at the edge its nose points inboard and stays clear of the ship's side; the tail may hang out over the water. */
export function seat(s: DeckSpec, i: number, type: string) {
  const q = s.lifts[i]; if (!overSide(s, q)) return { x: q.x, y: q.y, r: q.l < 15.5 && q.w > q.l ? Math.PI / 2 : 0, out: 0 }; const e = Math.sign(q.y), a = Math.abs(q.y), y = Math.max(a, a - q.w / 2 + 0.2 + nose(type)); return { x: q.x - (q.cut ?? 0) / 2, y: e * y, r: (-e * Math.PI) / 2, out: y - a };
}
/** Waypoints, some with a heading to turn to there. Aircraft are pushed sideways to one that is marked so. */
type Way = [number, number, number?, boolean?][];
/** Taxi or tow along waypoints, then turn to the final heading. */
function drive(p: DeckPlane, t0: number, way: Way, r1: number, o: { top: number; power?: boolean; wide?: boolean; wideEnd?: boolean; tow?: boolean }): Plan {
  let x = p.x, y = p.y, r = p.r, v = 0; const ps: Pose[] = [[x, y, r, 0]], dt = STEP / 2, w = o.tow ? 0.34 : 0.6; let n = 0, i = 0; const tick = () => { if (++n % 2 === 0) ps.push([x, y, r, 0]); };
  while (i < way.length && n < 900) { const [X, Y, turn, push] = way[i], dx = X - x, dy = Y - y, q = Math.hypot(dx, dy); if (q < 0.05) { if (turn !== undefined && Math.abs(wrap(turn - r)) > 0.01) { r += clamp(wrap(turn - r), -w * dt, w * dt); v = 0; tick(); continue; } i++; continue; } const a = Math.atan2(dy, dx), back = !o.power && Math.abs(wrap(a - r)) > 1.75, e = push ? 0 : wrap(a + (back ? Math.PI : 0) - r); r += clamp(e, -w * dt, w * dt); const slow = Math.abs(e) > 0.5; v = slow ? 0 : Math.min(push ? 1 : back ? 2.5 : o.top, v + 1.5 * dt, i === way.length - 1 ? 0.6 + q * 0.8 : 99); const k = Math.min(q, v * dt); x += (dx / q) * k; y += (dy / q) * k; if (k >= q - 1e-6 && turn === undefined) i++; tick(); }
  while (Math.abs(wrap(r1 - r)) > 0.01 && n < 1000) { r += clamp(wrap(r1 - r), -w * dt, w * dt); tick(); } work.n += n; ps.push([x, y, r1, 0], [x, y, r1, 0]); return { t0, ps, wide: !!o.wide, wideEnd: !!o.wideEnd, tow: o.tow };
}
/** Ways from here to there: straight, along a taxi lane, or out of the park first. */
function ways(d: Deck, p: DeckPlane, x: number, y: number, r1: number, tow = false, /** may be pushed sideways, straight out of a row */ shove = false): Way[] {
  // Between a hangar on deck and the spot: straight through its own door, and across only when clear of the wall beside it.
  if (d.spec.small) { const X = Math.max(p.x, x), Y = p.x > x ? p.y : y, q = d.spec.lifts.find((l) => l.door !== undefined && l.y && Math.abs(l.y - Y) < 1.5 && X > l.door); if (q && Math.min(p.x, x) < q.door!) { const e = Math.max(Math.min(p.x, x) + 1, q.door! - PLANES[p.type].len * 0.45); return [[[e, Y], [x, y]], [[Math.min(p.x, x), Y], [x, y]]]; } }
  if (p.low > 0.5 && !d.spec.small) { const i = d.spec.lifts.findIndex((_, k) => { const s = seat(d.spec, k, p.type); return Math.hypot(s.x - x, s.y - y) < 0.1; }); return i < 0 ? [] : [wayOut(hall(d), p.type, i, p.x)]; } const below = p.low > 0.5, lane = below ? d.spec.hangar.lane : d.spec.lane, s = Math.sign(x - p.x) || 1, l = Math.abs(x - p.x), c = Math.cos(p.r), q = Math.sin(p.r), C = Math.cos(r1), Q = Math.sin(r1), o: Way[] = [[[x, y]], ...[4, 9, 14].map((e): [number, number][] => [[p.x + c * e, p.y + q * e], [x, y]])];
  // Along a lane to a point straight ahead of the place, turn there, and back in: the only way into a tight row, and the way tractors work.
  if (tow) { const l: Way[] = [], a: [number, number] = [p.x + c * 8, p.y + q * 8]; for (const L of [lane, ...(d.spec.lanes ?? [lane + 3, lane - 3, lane + 6, lane + 10])]) for (const k of [Math.abs(Q) > 0.3 ? (L - y) / Q : 0]) { if (k < 7 || k > 45) continue; const X = x + C * k, h = X < p.x ? Math.PI : 0; l.push([[p.x, L, h], [X, L, r1], [x, y]], [a, [a[0], L, h], [X, L, r1], [x, y]], [[p.x, L], [X, L, r1], [x, y]]); } for (const k of [9, 13, 18]) l.push([[x + C * k, y + Q * k, r1], [x, y]], [a, [x + C * k, y + Q * k, r1], [x, y]]); o.unshift(...l); }
  for (const L of [lane, ...(d.spec.lanes ?? [lane + 3, lane - 3, lane + 6, lane - 6])]) {
    if (l > 14) o.push([[p.x + s * 7, L], [x - s * 7, L], [x, y]]); o.push([[p.x, L], [x, L], [x, y]]); if (l > 14) o.push([[p.x, L], [x - s * 7, L], [x, y]], [[p.x + s * 7, L], [x, L], [x, y]]);
    for (const e of [9, -9, 15]) for (const f of [0, -10, 10]) { if (e === 15 && f) continue; const a: [number, number] = [p.x + c * e, p.y + q * e], b: [number, number] = [x + C * f, y + Q * f]; o.push(f ? [a, [a[0], L], [b[0], L], b, [x, y]] : [a, [a[0], L], [x, L], [x, y]]); }
    // A long slant, for lifts and places close beside the island where there is no room to turn.
    for (const f of [-22, 22, -32, 32]) o.push([[x + C * f, L + Q * f * 0.3], [x, y]], [[p.x, L], [x + C * f, L], [x, y]]);
    for (const f of [-10, 10]) o.push([[p.x, L], [x + C * f, L], [x + C * f, y + Q * f], [x, y]]);
    // To a helicopter spot close to the edge: turn well inboard, then come up to it at a slant.
    if (!below && isHelo(p) && Math.abs(y) > 8) for (const f of [-20, 20]) for (const e of [0, 9]) o.push([...(e ? [[p.x + c * e, p.y + q * e] as [number, number]] : []), [p.x, L], [x + C * f, y + Q * f - Math.sign(y) * 6, r1], [x, y]]);
  }
  /* out of the packed landing area: well ahead before the turn */ if (p.was !== undefined && !below) for (const e of [22, 32, 45, 60]) { const u: [number, number] = [p.x + c * e, p.y + q * e]; if (!onEdge(d.spec, u[0], u[1])) break; o.push([u, [x, y]]); for (const f of [-14, 14, -26, 26]) o.push([u, [x + C * f, y + Q * f], [x, y]]); for (const L of [lane, lane - 6, lane + 6]) o.push([u, [u[0] + s * 6, L], [x - s * 7, L], [x, y]]); }
  if (shove) for (const L of [lane, ...(d.spec.lanes ?? [])]) if (Math.abs(L) < Math.abs(p.y) - 5) { const u: [number, number, undefined, boolean] = [p.x, L, undefined, true]; o.push([u, [x - s * 7, L], [x, y]], [u, [x, L], [x, y]], [u, [x + C * -12, y + Q * -12], [x, y]]); }
  for (const f of [-10, 10]) o.push([[x + C * f, y + Q * f], [x, y]]); return o;
}
function find(w: World, d: Deck, p: DeckPlane, x: number, y: number, r1: number): Plan | null { const g = look(w, d, p, x, y, r1); for (;;) { const q = g.next(); if (q.done) return q.value; } }
/** The same, giving way after each attempt. The way it ends with is clear at that moment. */
function* look(w: World, d: Deck, p: DeckPlane, x: number, y: number, r1: number, o: Aim['o'] = {}): Generator<void, Plan | null> {
  const below = p.low > 0.5, wide = !p.folded, tow = !below && !o.power && !p.running && hooked(d, p), F = print(p.type, wide, tow), E = print(p.type, !!o.wideEnd, tow), still: { f: Foot; x: number; y: number; r: number; g?: number }[] = []; let dry = false, hit: ((x: number, y: number, r: number) => boolean) | undefined;
  if (!below) {
    for (const q of d.planes) if (q !== p && !q.plan && onDeck(q) && q.low < 0.5) { const f = foot(q.type, !q.folded); still.push({ f, x: q.x, y: q.y, r: q.r, /* packed closer than that to start with */ g: meets(F, p.x, p.y, p.r, f, q.x, q.y, q.r, GAP) ? 0.05 : GAP }); } if (still.some((q) => meets(E, x, y, r1, q.f, q.x, q.y, q.r, GAP))) return null;
    for (const q of d.spec.walls ?? []) still.push({ f: box(q.l / 2, q.w / 2), x: q.x, y: q.y, r: 0 }); still.push(...holes(d, w.t, p.id)); for (const q of loose(d, tow ? p : null)) if (!q.plan) still.push({ f: TF, x: q.x, y: q.y, r: q.r, /* one that stands close by at the start may stay as close as that */ g: slack(F, p, q) }); dry = aboard(d.spec, p.type, p.x, p.y, p.r); hit = (X, Y, r) => { if (dry && !aboard(d.spec, p.type, X, Y, r)) return true; if (tow) { const l = nose(p.type) + TUG.ahead + 1.8; if (!onEdge(d.spec, X + Math.cos(r) * l, Y + Math.sin(r) * l)) return true; } for (let i = 0; i < still.length; i++) { const q = still[i]; if (meets(F, X, Y, r, q.f, q.x, q.y, q.r, q.g ?? GAP)) { /* the likeliest next time too */ still.splice(i, 1); still.unshift(q); return true; } } return false; };
  }
  /* off a lift beside the island there may be no room to turn: handlers roll it out backwards */ const rolled = !!d.spec.pads && d.spec.lifts.some((q) => Math.hypot(q.x - p.x, q.y - p.y) < 4);
  let spent = work.n; const mid = F.b.reduce((m, [x, l, q]) => (Math.abs(x) <= l + 1 ? Math.min(m, q) : m), 9) * 0.7, core = box(mid, mid);
  let first: Plan | null = null; for (const a of ways(d, p, x, y, r1, !below && d.tugs.length > 0 && !o.power, o.shove)) {
    // Where not even the middle of the aircraft can pass there is no need to work out the whole drive.
    if (hit) { let X = p.x, Y = p.y, bad = false; for (const [u, v] of a) { const n = Math.ceil(Math.hypot(u - X, v - Y) / 4); for (let i = 1; i <= n && !bad; i++) { const x1 = X + ((u - X) * i) / n, y1 = Y + ((v - Y) * i) / n; bad = still.some((q) => meets(core, x1, y1, 0, q.f, q.x, q.y, q.r)); } if (bad) break; X = u; Y = v; } if (work.n - spent > SHARE / 2) { yield; spent = work.n; } if (bad) continue; }
    yield; spent = work.n; const q = drive(p, w.t, a, r1, { top: below ? 2.6 : o.power ? 6 : tow ? 3 : 4.5, power: o.power && !rolled, wide, wideEnd: o.wideEnd, tow });
    // Every eighth place first: most ways that are no good show it there.
    if (hit) { let bad = false, m = work.n; for (const [a, b] of [[8, 0], [8, 4], [4, 2], [2, 1]]) for (let i = b; i < q.ps.length && !bad; i += a) { const [X, Y, r] = q.ps[i]; bad = hit(X, Y, r); /* wheels on the deck between two looks as well */ if (!bad && dry && i + 1 < q.ps.length) { const [X1, Y1, r9] = q.ps[i + 1]; for (let e = 0.25; e < 1 && !bad; e += 0.25) bad = !aboard(d.spec, p.type, X + (X1 - X) * e, Y + (Y1 - Y) * e, r + wrap(r9 - r) * e); } if (work.n - m > SHARE / 2) { yield; m = work.n; } } if (bad) continue; yield; q.t0 = w.t; }
    if (below && d.spec.small) { first ??= q; if (d.next % 7) return q; } if (!clash(d, p, q)) return q; if (below) break; }
  // Below, handlers squeeze aircraft past each other by hand.
  return first;
}
const start = (d: Deck, p: DeckPlane, plan: Plan) => { p.plan = plan; p.st = 'move'; p.seq = d.next++; if (!plan.tow) free(d, p); };

// ---- Tow tractors ------------------------------------------------------------------------
const hooked = (d: Deck, p: DeckPlane) => d.tugs.some((t) => t.job === p.id && t.st === 'on');
/** Lets go of the tractor that is with this aircraft or on its way to it. */
const free = (d: Deck, p: DeckPlane) => { for (const t of d.tugs) if (t.job === p.id) { t.job = -1; t.st = 'idle'; t.done = false; } };
/** Is this tractor on the run that this aircraft is about to make? */
const onRun = (d: Deck, p: DeckPlane, q: Tug) => { const t = p.track >= 0 ? d.spec.launch[p.track % 100] : undefined; if (!t) return false; const c = Math.cos(t.r), n = Math.sin(t.r), u = (q.x - p.x) * c + (q.y - p.y) * n, v = (q.y - p.y) * c - (q.x - p.x) * n; return u > 0 && u < t.run + 4 && Math.abs(v) < Math.max(...foot(p.type, true).b.map((b) => b[2])) + 2.9; };
/** Does it stand there while the aircraft is ready to go? Then nothing else matters: it has to get away. */
const inRun = (d: Deck, t: Tug) => t.st !== 'on' && !t.plan && d.planes.some((p) => (p.st === 'ready' || p.st === 'spread') && onRun(d, p, t));
/** Is a tractor hooked on? If not, send for one. After a while the deck crew push the aircraft by hand instead. */
function called(w: World, d: Deck, p: DeckPlane): boolean {
  if (!d.tugs.length || p.running || p.low > 0.5) return true; let t = d.tugs.find((q) => q.job === p.id); if (t) return t.st === 'on' ? w.t >= t.until : w.t - t.since > 50;
  t = d.tugs.filter((q) => q.job < 0 && w.t >= q.until && !inRun(d, q)).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y) || a.home - b.home)[0]; if (t) { t.job = p.id; t.st = 'come'; t.since = t.retry = w.t; t.done = false; } return false;
}
const grids = new Map<DeckSpec, Grid>();
/** Deck a tractor may drive on: clear of the edge and of the island. */
function grid(s: DeckSpec) {
  let g = grids.get(s); if (g) return g; const xs = s.edge.map((q) => q[0]), ys = s.edge.map((q) => q[1]); g = new Grid(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), (x, y) => [[2.4, 0], [-2.4, 0], [0, 2.4], [0, -2.4]].every(([a, b]) => onEdge(s, x + a, y + b)) && !(s.walls ?? []).some((q) => Math.hypot(Math.max(0, Math.abs(x - q.x) - q.l / 2), Math.max(0, Math.abs(y - q.y) - q.w / 2)) < 2.5)); grids.set(s, g); return g;
}
/** A tractor that has looked in vain for a while, boxed in between parked aircraft, creeps out below their wings: only bodies and wheels are in its way. */
const bodies = new Map<Foot, Foot>(), under = (t: Tug, f: Foot): Foot => { if (t.miss < 4) return f; let b = bodies.get(f); if (!b) bodies.set(f, (b = { b: f.b.map(([m, l, w]) => [m, l, Math.min(w, 1.3)]), R: f.R })); return b; };
/** A drive for a tractor to `to`, backing up to the nose of an aircraft at the end. Clear of everything that stands, and of the whole path of everything that moves. */
function* route(w: World, d: Deck, t: Tug, to: { x: number; y: number; r: number }, back: boolean): Generator<void, Plan | null> {
  const l: Block[] = [], add = (f: Foot, x: number, y: number, r: number) => { const c = Math.cos(r), s = Math.sin(r); for (const [m, a, b] of f.b) l.push({ x: x + m * c, y: y + m * s, r, l: a, w: b }); };
  for (const p of d.planes) { if (!onDeck(p) || (p.low > 0.5 && !p.plan)) continue; if (!p.plan) { add(under(t, foot(p.type, !p.folded)), p.x, p.y, p.r); continue; } for (let k = w.t; ; k += 1) { const a = poseAt(p, k); if (a[3] < HIGH || p.plan.vert) add(footAt(p, k), a[0], a[1], a[2]); if (k >= doneAt(p)) break; } }
  for (const q of loose(d)) if (q !== t) for (let k = w.t; ; k += 1) { const a = poseAt(q, k); add(TF, a[0], a[1], a[2]); if (!q.plan || k >= doneAt(q)) break; }
  for (const q of holes(d, w.t)) if (!meets(TF, t.x, t.y, t.r, q.f, q.x, q.y, q.r)) add(q.f, q.x, q.y, q.r); /* it may leave a lift that waits for it */ const hard = /* only what is within reach of either end matters here */ l.filter((q) => [t, to].some((e) => Math.hypot(q.x - e.x, q.y - e.y) < Math.hypot(q.l, q.w) + 12)), free = (x: number, y: number, r: number) => !hard.some((q) => meets(TF, x, y, r, box(q.l, q.w), q.x, q.y, q.r, 0.15));
  d.spec.launch.forEach((q, i) => { if (d.planes.some((p) => p.track === i && p.goal === 'launch')) l.push({ x: q.x + Math.cos(q.r) * q.run / 2, y: q.y + Math.sin(q.r) * q.run / 2, r: q.r, l: q.run / 2 + 8, w: 9, soft: 9 }); }); if (d.hot || d.planes.some((p) => p.st === 'trap')) { const s = strip(d, half(d)); l.push({ x: s.x, y: s.y, r: s.r, l: s.f.b[0][1], w: s.f.b[0][2], soft: 40 }); }
  const leg = (x: number, y: number, r: number, k: number): P2 | null => { const n = Math.ceil(Math.abs(k)); for (let i = 1; i <= n; i++) if (!free(x + (Math.cos(r) * k * i) / n, y + (Math.sin(r) * k * i) / n, r)) return null; const X = x + Math.cos(r) * k, Y = y + Math.sin(r) * k; return onEdge(d.spec, X + Math.cos(r) * 1.8 * Math.sign(k), Y + Math.sin(r) * 1.8 * Math.sign(k)) || !k ? [X, Y] : null; };
  const G = grid(d.spec), outs = [[0, 0], [0, 3.5], [0, 6], [0, -4], [0.7, 4], [-0.7, 4], [1.4, 4], [-1.4, 4], [2.2, 4], [-2.2, 4]].flatMap(([a, k]) => { const q = leg(t.x, t.y, t.r + a, k); return q ? [q] : []; }), ins = (back ? [4, 2.8, 6, 9] : [0]).flatMap((k) => { const q = leg(to.x, to.y, to.r, k); return q ? [q] : []; });
  if (!outs.length || !ins.length) return null; yield; const cost = G.cost(l, t.miss < 4 ? 2.5 : 1.5); yield; let way = yield* G.path(outs.slice(0, 2), ins.slice(0, 2), cost, 500); /* hemmed in: by a turn on the spot, or farther ahead */ for (let i = 2; !way && i < outs.length; i += 2) { yield; way = yield* G.path(outs.slice(i, i + 2), ins, cost, 500); } if (!way) return null; yield; const q = haul(w.t, t, way[0][0] === t.x && way[0][1] === t.y ? way.slice(1) : way, way[way.length - 1], to);
  // Others may have set off meanwhile.
  yield; q.t0 = w.t; return met(d, t, q) ? null : q;
}
/** Would a tractor on this way run into anybody, wherever they are by then? */
function met(d: Deck, t: Tug, q: Plan) { const n = q.ps.length, l = d.planes.filter((p) => onDeck(p) && (p.low < 0.5 || p.plan)), o = loose(d).filter((e) => e !== t); return q.ps.some(([x, y, r], i) => { const k = q.t0 + i * STEP, hit = (p: DeckPlane) => { const a = poseAt(p, k); return (a[3] < HIGH || !!p.plan?.vert) && !(p.plan?.gone && k > doneAt(p)) && meets(TF, x, y, r, p.plan ? footAt(p, k) : under(t, footAt(p, k)), a[0], a[1], a[2], 0.1); }; /* somebody on a take-off run is quick: its whole run is closed */ const run = (p: DeckPlane) => !!p.plan?.gone && !p.plan.vert && k < doneAt(p) + 1 && onRun(d, { ...p, x: p.plan.ps[0][0], y: p.plan.ps[0][1] }, { ...t, x, y }); return (i % 2 === 0 || i === n - 1) && (l.some((p) => hit(p) || run(p)) || o.some((e) => { const a = poseAt(e, k); return meets(TF, x, y, r, TF, a[0], a[1], a[2], 0.1); })); }); }
/** Drives along the way, turns to the wanted heading and backs up. */
function haul(t0: number, t: Tug, way: P2[], end: P2, to: { x: number; y: number; r: number }): Plan {
  let { x, y, r } = t, v = 0, n = 0; const ps: Pose[] = [[x, y, r, 0]], dt = STEP / 4, tick = () => { if (++n % 4 === 0) ps.push([x, y, r, 0]); };
  for (let i = 0; i < way.length && n < 4000; ) { const [X, Y] = way[i], q = Math.hypot(X - x, Y - y); if (q < 0.03) { i++; continue; } let e = wrap(Math.atan2(Y - y, X - x) - r); if (i === 0 && q < 7 && Math.abs(e) > 2.9) e = wrap(e + Math.PI); r += clamp(e, -1.3 * dt, 1.3 * dt); v = Math.abs(e) > 0.35 ? 0 : Math.min(3.8, v + 1.6 * dt, 0.7 + q * 0.7); const k = Math.min(q, v * dt); x += ((X - x) / q) * k; y += ((Y - y) / q) * k; tick(); }
  [x, y] = end; while (Math.abs(wrap(to.r - r)) > 0.01 && n < 5000) { r += clamp(wrap(to.r - r), -1.3 * dt, 1.3 * dt); tick(); }
  for (;;) { const q = Math.hypot(to.x - x, to.y - y); if (q < 0.01 || n > 6000) break; const k = Math.min(q, 1.3 * dt); x += ((to.x - x) / q) * k; y += ((to.y - y) / q) * k; tick(); } ps.push([to.x, to.y, to.r, 0], [to.x, to.y, to.r, 0]); return { t0, ps, wide: false, wideEnd: false };
}
/** Looks for a way for a tractor to the first of these places it can get to, as long as its orders stay the same. */
function* send(w: World, d: Deck, t: Tug, l: { x: number; y: number; r: number }[], back: boolean): Generator<void, void> {
  const { job, st, x, y } = t, same = () => t.job === job && t.st === st && !t.plan && t.x === x && t.y === y; for (const q of l) { const g = route(w, d, t, q, back); for (;;) { const k = g.next(); if (!same()) return; if (k.done) { if (k.value) { t.plan = k.value; t.miss = 0; return; } break; } yield; } } t.miss = st === 'idle' ? t.miss + 1 : 0;
}
function tugStep(w: World, d: Deck) {
  for (const t of d.tugs) {
    const p = t.job >= 0 ? d.planes.find((q) => q.id === t.job) : undefined;
    if (t.job >= 0 && (!p || p.st === 'hangar' || p.low > 0.5 || p.running || (t.st === 'come' && p.plan))) { t.job = -1; t.st = 'idle'; t.done = false; }
    if (t.st === 'on' && p) {
      if (p.plan?.tow) {
        const h = hitch(p), vx = h.x - t.x, vy = h.y - t.y, v = Math.hypot(vx, vy); if (v > 0.004) { let a = wrap(Math.atan2(vy, vx) - p.r); if (Math.abs(a) > Math.PI / 2) a = wrap(a + Math.PI); a = clamp(a, -1.3, 1.3); t.r = wrap(t.r + clamp(wrap(p.r + a - t.r), -1.1 * DT, 1.1 * DT)); } t.x = h.x; t.y = h.y; t.done = true; t.until = w.t + 2;
      } else if (!t.done && p.st === 'spot' && (w.t - t.until > 60 && d.tugs.every((q) => q.job >= 0) || /* somebody wants to land, and it may stand in the way */ (d.landing && w.t - t.until > 15) || /* or it stands under the wing of one that wants to take off */ (w.t - t.until > 20 && d.planes.some((q) => q.st === 'ready' && w.t - q.until > 20 && onRun(d, q, t))))) { /* no way out for this one just now: others need the tractor */ t.job = -1; t.st = 'idle'; t.retry = w.t; p.retry = Math.max(p.retry, w.t + 60); if (p.away >= 0) p.away = -1;
      } else if (t.done && w.t >= t.until) { t.job = -1; t.st = 'idle'; t.done = false; t.retry = w.t; }
      continue;
    }
    if (t.plan) { [t.x, t.y, t.r] = poseAt(t, w.t); if (w.t < doneAt(t) - 1e-6) continue; t.plan = null; t.r = wrap(t.r); if (t.st === 'come' && p) { const h = hitch(p); if (Math.hypot(h.x - t.x, h.y - t.y) < 0.2) { t.st = 'on'; t.until = w.t + 2.5; continue; } } }
    if (w.t < t.retry) continue; t.retry = w.t + 1.5 + t.home * 0.1; if (t.st === 'come' && inRun(d, t)) { t.job = -1; t.st = 'idle'; t.done = false; }
    if (t.st === 'come' && p && d.spec.rails?.some((q) => !q.t) && w.t - t.since > 35) { /* cannot get to it: gives up and clears off, and is not sent out again at once */ t.job = -1; t.st = 'idle'; t.miss = 4; t.until = w.t + 12; p.retry = Math.max(p.retry, w.t + 45); if (p.away >= 0) p.away = -1; continue; }
    if (t.st === 'come' && p) { if (!d.tugJob) d.tugJob = send(w, d, t, [hitch(p)], true); else t.retry = w.t; continue; }
    // Nothing to do: back to a place beside the island, its own or any other.
    const H = d.spec.tugs!; if (H.some((q) => Math.hypot(q.x - t.x, q.y - t.y) < 0.5)) continue; const l = H.filter((q) => !d.tugs.some((o) => o !== t && (Math.hypot(o.x - q.x, o.y - q.y) < 3 || (o.plan && Math.hypot(o.plan.ps[o.plan.ps.length - 1][0] - q.x, o.plan.ps[o.plan.ps.length - 1][1] - q.y) < 3)))).sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y));
    /* no way home: at least out of the way of whoever wants to take off or land */ if (t.miss > 5 && t.miss % 2 && (inRun(d, t) || (d.landing && !d.spec.pads))) { const s = strip(d, half(d)), ok = [7, 12, 18, 26].flatMap((k) => [0, 1, 2, 3, 4, 5, 6, 7].map((a) => ({ x: t.x + Math.cos(a * 0.785) * k, y: t.y + Math.sin(a * 0.785) * k, r: t.r }))).filter((q) => onEdge(d.spec, q.x, q.y) && !meets(TF, q.x, q.y, q.r, s.f, s.x, s.y, s.r, 0.5) && !d.planes.some((p) => (p.st === 'ready' || p.st === 'spread') && onRun(d, p, { ...t, x: q.x, y: q.y }))); if (ok.length) { const k = (t.miss >> 1) % ok.length; if (!d.tugJob) d.tugJob = send(w, d, t, [ok[k], ok[(k + 1) % ok.length]], false); else t.retry = w.t; continue; } }
    if (!l.length) continue; if (!d.tugJob) d.tugJob = send(w, d, t, l.slice(0, 2), false); else t.retry = w.t;
  }
}

// ---- Orders ------------------------------------------------------------------------------
const hold = (w: World, p: DeckPlane, goal: DeckPlane['goal']) => { p.st = 'wait'; p.goal = goal; p.since = p.retry = w.t; p.tried = 0; p.plan = null; };
/** Is this place meant for something smaller, so that this aircraft would stand half across a lift? */
const overhangs = (d: Deck, type: string, q: Spot) => !!q.t && q.t !== type && d.spec.lifts.some((l) => { const b = box(l.l / 2, l.w / 2), on = (t: string) => meets(foot(t, false), q.x, q.y, q.r, b, l.x, l.y, 0, 0.4); return on(type) && !on(q.t); });
/** Is there room in this place for that type? */
const suits = (d: Deck, type: string, q: Spot) => !d.spec.tight || fitsIn(type, q.t);
const fitsIn = (type: string, own: string) => { if (!own || own === type) return true; const a = foot(type, false).b, b = foot(own, false).b, w = (l: Foot['b']) => Math.max(...l.map((v) => v[2])), n = (l: Foot['b'], e: number) => Math.max(...l.map((v) => v[0] * e + v[1])); return w(a) <= w(b) + 0.05 && n(a, 1) <= n(b, 1) + 0.15 && n(a, -1) <= n(b, -1) + 0.15; };
/** Does it stand in a file with somebody in front of it? */
const behind = (d: Deck, p: DeckPlane) => !!d.spec.tight && d.planes.some((o) => o !== p && o.st === 'spot' && o.low < 0.5 && Math.abs(o.y - p.y) < 0.6 && (d.mode === 'fwd' ? o.x < p.x : o.x > p.x));
/** In the landing area, in the usual park, or packed in at the edge. */
const inWay = (d: Deck, p: DeckPlane) => p.spot >= STORE && !!d.spec.store?.[p.spot - STORE]?.on;
const turn = (d: Deck, p: DeckPlane) => (inWay(d, p) ? 0 : p.spot >= STORE ? 2 : 1);
/** Free parking places, best first. */
function freeSpots(d: Deck, p: DeckPlane): number[] {
  /* those with launchers of their own live below */ if (railed(d.spec, p.type)) return [];
  /* on a straight deck a place kept for somebody who cannot get to it is there for whoever can */ const used = new Set(d.planes.filter((q) => !d.spec.fwd || q.st !== 'wait' || q.low > 0).map((q) => q.spot)); /* on a place kept for its own kind before any other */ const other = (k: number) => Number(spotAt(d, k).t !== p.type); if (isHelo(p)) return d.spec.helo.map((_, k) => 1000 + k).filter((k) => !used.has(k)).sort((a, b) => other(a) - other(b) || Math.abs(spotAt(d, a).x - p.x) - Math.abs(spotAt(d, b).x - p.x));
  // Fill from the far end, so that nobody has to pass a parked aircraft.
  const L = layout(d), shut = (q: Spot) => !!d.spec.fwd && d.planes.some((o) => o !== p && o.st === 'spot' && o.spot < STORE && Math.abs(o.y - q.y) < 4.5 && (o.x - p.x) * (q.x - o.x) > 0);
  // Nobody parks on a catapult that is in use.
  if (d.spec.launch.some((t) => t.cat)) for (const p of d.planes) if (p.goal === 'launch' && d.spec.launch[p.track]?.cat) L.forEach((q, i) => { if (fouls(d, p.track, q)) used.add(i); });
  L.forEach((q, i) => { if (overhangs(d, p.type, q) || !suits(d, p.type, q)) used.add(i); });
  // Nor with a nose in the landing area.
  if (d.spec.wires) { const s = strip(d, half(d)), f = foot(p.type, false); L.forEach((q, i) => { if (meets(f, q.x, q.y, q.r, s.f, s.x, s.y, s.r)) used.add(i); }); }
  const val = (q: Spot) => (shut(q) ? -1000 : 0) + (q.t === p.type ? 40 : 0) + (d.spec.fwd ? (d.mode === 'fwd' ? q.x : -q.x) : -Math.abs(q.x - p.x)); const v = L.map((q, i) => (used.has(i) ? 0 : val(q))); const o = L.map((_, i) => i).filter((i) => !used.has(i)).sort((a, b) => v[b] - v[a]);
  /* then the packed places that somebody left, the nearest first */ const E = d.spec.store; return E ? [...o, ...E.map((_, i) => STORE + i).filter((i) => !used.has(i) && (d.full || !E[i - STORE].on) && fitsIn(p.type, E[i - STORE].t)).sort((a, b) => /* beside its own kind */ other(a) - other(b) || (Math.abs(spotAt(d, a).x - p.x) - Math.abs(spotAt(d, b).x - p.x)))] : o;
}
/** Is this parking place on the way of catapult k? */
const fouls = (d: Deck, k: number, q: Spot) => { const t = d.spec.launch[k], l = (t.run + 14) / 2, m = l - 10; return meets(foot(q.t || 'a6', false), q.x, q.y, q.r, box(l, 9), t.x + Math.cos(t.r) * m, t.y + Math.sin(t.r) * m, t.r); };
/** Runs a search for this aircraft while it stands where it is and nobody gives it other orders. What it finds it carries out at once. */
interface Aim { x: number; y: number; r: number; o?: { power?: boolean; wideEnd?: boolean; /** by hand, sideways out of a row */ shove?: boolean }; /** still possible */ ok: () => boolean; go: (k: Plan) => void }
function* seek(w: World, d: Deck, p: DeckPlane, tag: DeckPlane['fail'], aims: Aim[]): Generator<void, void> {
  const { st, goal, x, y, r, running } = p, g0 = sign(d), mode = d.mode, hook0 = hooked(d, p), same = () => p.st === st && p.goal === goal && p.x === x && p.y === y && p.r === r && p.running === running && !p.plan && d.mode === mode && hooked(d, p) === hook0 && d.planes.includes(p);
  for (const a of aims) { if (!a.ok()) continue; const g = look(w, d, p, a.x, a.y, a.r, a.o); for (;;) { const k = g.next(); if (!same()) return; if (k.done) { if (k.value && a.ok()) { a.go(k.value); return; } break; } yield; } yield; if (!same()) return; }
  p.fail = tag; p.retry = w.t; p.tried = w.t; const g = sign(d), k = tag + aims.map((a) => `${a.x},${a.y}`); /* if somebody moved meanwhile, the search has to be made again */ if (g === g0) p.vain = p.vain[0] === g ? [...p.vain, k] : [g, k];
}
/** How things stand on deck. While this stays the same there is no point in looking again. */
const sign = (d: Deck) => d.mode + d.hot + d.landing + d.planes.filter(onDeck).map((p) => `${p.id}${p.st}${p.folded}${p.plan ? p.plan.t0 : ''}`) + d.lifts.map((l) => l.who + ':' + (l.low > 0.01)) + d.jbd.map((v) => v > 0) + d.tugs.map((t) => t.plan ? t.plan.t0 : t.st + t.job + t.x);
/** Starts a search. True means that this aircraft is seen to for now: being looked after, or next in the queue. */
function ask(w: World, d: Deck, p: DeckPlane, tag: DeckPlane['fail'], aims: () => Aim[]): boolean {
  if (p.fail === tag) { p.fail = ''; return false; } if (d.job) { p.retry = w.t; return true; } const l = aims(); if (!l.length || (p.vain.length && p.vain.includes(tag + l.map((a) => `${a.x},${a.y}`)) && p.vain[0] === sign(d))) return false; d.job = seek(w, d, p, tag, l); return true;
}
/** Take-off places in order of preference. Waist catapults are out of use while aircraft land. */
const tracks = (d: Deck, type: string, landing: boolean): number[] => {
  const v = jumps(d, type), n = (i: number) => d.planes.filter((p) => p.track === i && jumps(d, p.type) === v).length; if (!v) return d.spec.launch.map((_, i) => i).filter((i) => !d.burning[i] && !(d.spec.launch[i].waist && landing) && !(d.spec.launch[i].near !== undefined && d.planes.some((p) => p.track === d.spec.launch[i].near)) && !(d.spec.launch[i].cat && d.planes.some((p) => p.spot >= 0 && fouls(d, i, spotAt(d, p.spot))))).sort((a, b) => n(a) - n(b) || a - b);
  // Where there is a runway for them, two in three roll off the bow and one goes straight up. Nobody then sits on a mark in the runner's way.
  const roll = d.spec.sto ? d.planes.some((p) => p.track >= 100) : false, x0 = d.spec.launch[0].x, pads = d.spec.pads!.map((_, i) => i).filter((i) => !roll || d.spec.pads![i].x < x0 - 15).sort((a, b) => n(a) - n(b) || a - b); if (!d.spec.sto || roll || landing) return pads; return d.sent % 3 === 1 ? [...pads, 100] : [100, ...pads];
};
/** The first take-off place that nobody is parked on. */
export const free0 = (d: Deck) => Math.max(0, d.spec.launch.findIndex((t, i) => !t.cat || !d.planes.some((p) => p.spot >= 0 && p.st === 'spot' && fouls(d, i, spotAt(d, p.spot)))));
/** Rolls down the deck, rather than going straight up. */
/** A deck with six catapults or more sends them off in quick succession, and its helicopters go when they like. */
export const swift = (d: Deck) => d.spec.launch.length >= 6;
const rolling = (d: Deck, p: DeckPlane) => !isHelo(p) && (!jumps(d, p.type) || p.track >= 100);
/** Does something parked stand in the way of a take-off from here, for wings as wide as these? */
const walled = (d: Deck, p: DeckPlane, k: number) => { const t = d.spec.launch[k], f = foot(p.type, true), l = d.planes.filter((q) => q !== p && q.st === 'spot' && !q.plan && q.low < 0.5); for (let e = 0; e < t.run; e += 2.5) { const x = t.x + Math.cos(t.r) * e, y = t.y + Math.sin(t.r) * e; if (l.some((q) => meets(f, x, y, t.r, foot(q.type, !q.folded), q.x, q.y, q.r, GAP))) return true; } return false; };
/** Is somebody on the way up by a lift in the middle of this run, who will want to get out there? */
const comes = (d: Deck, p: DeckPlane, k: number) => { const t = d.spec.launch[k], m = t.run / 2; return d.planes.some((o) => o !== p && o.flight >= 0 && o.lift >= 0 && o.goal !== 'hangar' && d.lifts[o.lift]?.who === o.id && (o.st === 'lift' || o.st === 'wait' || (o.st === 'move' && o.low > 0.5)) && (() => { const q = d.spec.lifts[o.lift]; return meets(box(m, 6), t.x + Math.cos(t.r) * m, t.y + Math.sin(t.r) * m, t.r, box(q.l / 2, q.w / 2), q.x, q.y, 0); })()); };
/** Where men come out on deck: the side of the island next to the helicopter, the door of a hangar on deck, or the nearest lift. */
function exit(d: Deck, p: DeckPlane): [number, number] {
  const back = ramped(p.type) ? PLANES[p.type].len * 0.5 + 4 : 0, x = p.x - Math.cos(p.r) * back, y = p.y - Math.sin(p.r) * back, l = (d.spec.walls ?? []).map((q): [number, number] => [clamp(x, q.x - q.l / 2 + 1, q.x + q.l / 2 - 1), y > q.y ? q.y + q.w / 2 : q.y - q.w / 2]); if (!l.length) for (const q of d.spec.lifts) l.push([q.door ?? q.x, q.y]); return l.sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0] ?? [x + 12, 0];
}
function toLaunch(w: World, d: Deck, p: DeckPlane, landing: boolean, f: Flight | null = null): boolean {
  const mine = () => { if (f) { p.flight = f.id; p.alert = false; } };
  /* one of the packed helicopters rolls out to a landing spot first */ if (isHelo(p) && p.spot >= STORE) { const k = freeSpots(d, p).filter((i) => clear(d, p, foot(p.type, true), spotAt(d, i).x, spotAt(d, i).y, spotAt(d, i).r, w.t)); if (!k.length || d.planes.some((q) => q !== p && isHelo(q) && (q.goal === 'spot' || q.goal === 'lift') && (q.st === 'wait' || q.st === 'move'))) return false; hold(w, p, 'spot'); p.spot = k[0]; return true; }
  if (isHelo(p)) { if (!clear(d, p, foot(p.type, true), p.x, p.y, p.r, w.t)) return false; p.st = 'spread'; p.goal = 'launch'; p.until = w.t + 16; p.folded = false; p.running = true; mine(); p.stick = undefined; if (f?.lift && !f.lift.para) { const n = d.planes.filter((q) => q !== p && q.flight === f.id).length; p.stick = { n: Math.round(seats(f.lift, f.size - f.left + n)), t0: w.t + 4, way: toHelo(exit(d, p), p.x, p.y, p.r, p.type, PLANES[p.type].len) }; p.until = Math.max(p.until, p.stick.t0 + allIn(p.stick) + 2); } return true; }
  /* no room to turn round where it stands: after two minutes in vain it may be pushed back or sideways out of its place */ const back = !!f && d.tugs.length > 3 && !d.spec.fwd && w.t - f.t0 - (f.prep ?? 0) > 120 && Math.floor(w.t / 5) % 2 === 0;
  const v = jumps(d, p.type); return ask(w, d, p, 'launch', () => tracks(d, p.type, landing).map((k): Aim => { const t: { x: number; y: number; r: number } = v && k < 100 ? d.spec.pads![k] : d.spec.launch[k % 100]; return { x: t.x, y: t.y, r: t.r, o: { power: !back, wideEnd: true, shove: back }, ok: () => (!f || f.left > 0) && tracks(d, p.type, d.landing).includes(k) && !(!v && d.spec.launch[k].cat && walled(d, p, k)) && !(!v && comes(d, p, k)), go: (q) => { mine(); p.spot = -1; p.track = k; p.goal = 'launch'; p.running = true; if (v) d.sent++; start(d, p, q); } }; }));
}
/** The best six, and on a big deck only two of those at a time: looking for a way is slow work. */
const few = (d: Deck, w: World, l: number[]) => { const k = d.tugs.length ? (Math.floor(w.t / 3) % 3) * 2 : 0; return l.slice(k, k + (d.tugs.length ? 2 : 6)); };
function toSpot(w: World, d: Deck, p: DeckPlane): boolean {
  if (!called(w, d, p)) return false;
  return ask(w, d, p, 'spot', () => (p.spot >= 0 && (w.t - p.since < 40 || isHelo(p)) ? [p.spot] : few(d, w, freeSpots(d, p))).filter((i) => spotAt(d, i)).map((i): Aim => { const q = spotAt(d, i); return { x: q.x, y: q.y, r: q.r, ok: () => p.spot === i || freeSpots(d, p).includes(i), go: (k) => { for (const o of d.planes) if (o !== p && o.spot === i) o.spot = -1; p.spot = i; p.track = -1; p.goal = 'spot'; p.running &&= d.tugs.length > 0; start(d, p, k); } }; }));
}
/** Tails may hang this far beyond the usual place on a lift. */
const OUT = 3.3;
/** A free lift that this aircraft can get to, or that can come down for it. */
function toLift(w: World, d: Deck, p: DeckPlane, busyRun: boolean, landing: boolean, f: Flight | null = null): boolean {
  const below = p.low > 0.5, st = strip(d, half(d)), slim = 2 * Math.max(...foot(p.type, false).b.map((q) => q[2])), fits = d.spec.lifts.some((_, i) => seat(d.spec, i, p.type).out <= OUT); if (!below && !called(w, d, p)) return false; const open = (i: number) => {
    const q = d.spec.lifts[i], b = box(q.l / 2, q.w / 2), at = seat(d.spec, i, p.type); if (q.bay !== undefined && (below || d.spec.rails![q.bay].t !== p.type || !bayRoom(d, q.bay))) return false; if (q.bay === undefined && !below && w.t - p.since < 240 && nestFull(d, p.type)) return false; if (d.lifts[i].who >= 0 && d.lifts[i].who !== p.id) return false; if (fits && seat(d.spec, i, p.type).out > OUT) return false; if (q.door === undefined && Math.min(q.l, q.w) < 6 && slim > Math.min(q.l, q.w) + 0.1) return false; if (below && !tugClear(d, b, q.x, q.y, 0, w.t)) return false; /* a jump jet about to rise goes out sideways over it */ if (d.spec.pads && d.planes.some((o) => o !== p && o.goal === 'launch' && !isHelo(o) && !rolling(d, o) && Math.abs(o.x - q.x) < q.l / 2 + Math.max(...foot(o.type, true).b.map((e) => e[2])) + 0.6)) return false; if (landing && !d.spec.pads && meets(b, q.x, q.y, 0, st.f, st.x, st.y, st.r)) return false;
    /* nor in the way of a jump jet that is about to roll */ if ((d.spec.pads ? d.planes.some((o) => o !== p && o.goal === 'launch' && !isHelo(o) && o.low < 0.5 && rolling(d, o) && (o.st === 'ready' || o.st === 'spread' || !!o.plan)) : busyRun) && d.spec.launch.some((t) => meets(b, q.x, q.y, 0, box(t.run / 2, 8), t.x + Math.cos(t.r) * t.run / 2, t.y + Math.sin(t.r) * t.run / 2, t.r))) return false;
    /* on a straight deck a lift in the middle of the park is no good to one that is to fly */ if (f && d.spec.fwd && d.mode === 'aft' && !jumps(d, p.type)) { const t = d.spec.launch[0], X = t.x, m = Math.abs(X - q.x) / 2, F = box(m, Math.max(...foot(p.type, false).b.map((e) => e[2]))); if (d.planes.some((o) => o !== p && o.st === 'spot' && o.low < 0.5 && meets(F, (X + q.x) / 2, q.y, 0, foot(o.type, !o.folded), o.x, o.y, o.r, GAP))) return false; /* and one on the run itself only when nobody up here can go */ if (q.x > X && d.planes.some((o) => o.st === 'spot' && o.type === f.type && o.flight < 0 && o.busy <= w.t) && w.t - f.t0 - (f.prep ?? 0) < 45) return false; }
    return !d.planes.some((o) => { if (o === p || !onDeck(o) || o.low > 0.5) return false; if (!o.plan) return meets(foot(o.type, !o.folded), o.x, o.y, o.r, b, q.x, q.y, 0, 0.4) || meets(foot(o.type, !o.folded), o.x, o.y, o.r, foot(p.type, false), at.x, at.y, at.r, 0.4); for (let t = w.t; t <= doneAt(o); t += STEP) { const a = poseAt(o, t); if ((a[3] < HIGH || o.plan.vert) && meets(footAt(o, t), a[0], a[1], a[2], b, q.x, q.y, 0, 0.4)) return true; } return false; });
  };
  if (below && !d.spec.small) { if (p.hid) { /* comes up from farther down, by the lift itself */ const i = d.spec.lifts.findIndex((_, k) => open(k) && !d.planes.some((o) => o !== p && !o.hid && o.low > 0.5 && (() => { const s = seat(d.spec, k, p.type); return o.plan ? Math.abs(o.x - s.x) < 60 : meets(foot(o.type, false), o.x, o.y, o.r, foot(p.type, false), s.x, s.y, s.r, GAP); })())); if (i < 0) return false; const s = seat(d.spec, i, p.type); if (f) p.flight = f.id; d.lifts[i].who = p.id; Object.assign(p, { x: s.x, y: s.y, r: s.r, hid: false, lift: i, spot: -1, goal: 'lift', folded: true, away: -1, plan: null, st: 'move' }); p.seq = d.next++; return true; } if (!loosed(d, p)) return false; } const own = d.planes.indexOf(p) % d.spec.lifts.length; return ask(w, d, p, 'lift', () => d.spec.lifts.map((_, i) => i).filter(open).sort((a, b) => /* the small lifts are there for those that live in the horns */ Number(d.spec.lifts[b].bay !== undefined) - Number(d.spec.lifts[a].bay !== undefined) || /* hangars on deck: each to its own */ (d.spec.small ? +(b === own) - +(a === own) : 0) || /* on a straight deck those that are to fly come up in front of the park */ (d.spec.fwd && f && d.mode === 'aft' ? d.spec.lifts[b].x - d.spec.lifts[a].x : 0) || Math.abs(d.spec.lifts[a].x - p.x) - Math.abs(d.spec.lifts[b].x - p.x)).map((i): Aim => { const { x, y, r } = seat(d.spec, i, p.type); return { x, y, r, ok: () => open(i), go: (k) => { if (f) p.flight = f.id; d.lifts[i].who = p.id; p.lift = i; p.spot = p.slot = -1; p.bed = undefined; p.goal = 'lift'; p.folded = true; p.running &&= d.tugs.length > 0 && !below; p.away = -1; start(d, p, k); } }; }));
}
/** Is the landing area free of aircraft and open lifts, `eta` seconds from now? A jump jet only needs a pad. */
export function canLand(d: Deck, type?: string, t = 0, eta = 0): boolean {
  if (d.shut) return false;
  if (type && jumps(d, type)) return d.spec.pads!.some((q) => padFree(d, type, q, t));
  const s = strip(d, half(d)); if (d.spec.lifts.some((l, i) => (d.lifts[i].who >= 0 || d.lifts[i].low > 0.01) && meets(box(l.l / 2, l.w / 2), l.x, l.y, 0, s.f, s.x, s.y, s.r))) return false;
  if (d.jbd.some((v, i) => { const j = jbdAt(d, i); return v > 0 && meets(JF, j.x, j.y, j.r, s.f, s.x, s.y, s.r); }) || !tugClear(d, s.f, s.x, s.y, s.r, t + eta)) return false;
  return !d.planes.some((p) => { if (!onDeck(p)) return false; if (!p.plan) return p.h < HIGH && meets(foot(p.type, !p.folded), p.x, p.y, p.r, s.f, s.x, s.y, s.r); if (p.plan.gone && t + eta > doneAt(p)) return false; for (let q = t + eta; ; q += STEP) { const a = poseAt(p, q); if (a[3] < HIGH && meets(footAt(p, q), a[0], a[1], a[2], s.f, s.x, s.y, s.r)) return true; if (q >= doneAt(p)) return false; } });
}
/** Nobody stands within this footprint, or will come through it on the way to somewhere else. */
const clear = (d: Deck, me: DeckPlane | null, f: Foot, x: number, y: number, r: number, t: number, till = 1e12) => tugClear(d, f, x, y, r, t, till) && !d.planes.some((p) => { if (p === me || !onDeck(p)) return false; for (let k = t; ; k += STEP) { const a = poseAt(p, k); if (a[3] < HIGH && meets(footAt(p, k), a[0], a[1], a[2], f, x, y, r, GAP)) return true; if (!p.plan || k >= doneAt(p) || k > till) return false; } });
const padFree = (d: Deck, type: string, q: Spot, t: number) => { const f = foot(type, true); return !d.spec.lifts.some((l, i) => (d.lifts[i].who >= 0 || d.lifts[i].low > 0.01) && meets(box(l.l / 2, l.w / 2), l.x, l.y, 0, f, q.x, q.y, q.r)) && clear(d, null, f, q.x, q.y, q.r, t); };

/** Everybody gets a turn, eight seconds each. */
const turnOf = <T>(w: World, l: T[], each = 8): T | undefined => l[Math.floor(w.t / each) % Math.max(1, l.length)];
/** One of a type to bring up from the hangar in quiet times. Not every one can get to a lift, so each of them is asked in turn. */
const riser = (w: World, d: Deck, type: string) => { const l = d.planes.filter((q) => q.st === 'hangar' && q.type === type), a = l.filter((q) => !q.hid && loosed(d, q)), b = l.filter((q) => q.hid); return turnOf(w, a.length && (!b.length || Math.floor(w.t / 8) % 3) ? a : b, 11); };
/** Once a second: who goes where. */
export function deckTick(w: World, s: Ship, held: (type: string) => boolean) {
  const d = s.deck!, mine = w.flights.filter((f) => f.home === s.id && f.left > 0), open = mine.filter((f) => !railed(d.spec, f.type) && !held(f.type) && w.t >= f.t0 + (f.prep ?? 0)), byId = new Map(mine.map((f) => [f.id, f])), rolls = (t: string) => PLANES[t].kind !== 'helo' && !jumps(d, t);
  if (s.fires.length || d.shut) { const l = d.spec.land; d.burning = d.spec.launch.map((t) => strewn(s, t, -4, t.run, 6)); d.shut = deckBurns(s) || (!d.spec.small && strewn(s, l, d.spec.wires ? -30 : -14, l.run + 10, half(d))); } else if (d.burning.some((v) => v)) d.burning.fill(false);
  // Losses, transfers and visitors: keep the aircraft here equal to the ship's own count.
  for (const g of s.air) { const want = g.ready + g.turn.length + mine.reduce((a, f) => a + (f.type === g.type ? f.left : 0), 0), l = d.planes.filter((p) => p.type === g.type && p.bolt < 0); for (let i = l.length; i < want; i++) { const p = fresh(g.type); d.planes.push(p); stow(d, p); } for (let i = l.length; i > want; i--) { const p = l.find((q) => q.st === 'hangar' && q.flight < 0) ?? l.find((q) => q.st === 'spot' && q.flight < 0); if (!p) break; l.splice(l.indexOf(p), 1); d.planes.splice(d.planes.indexOf(p), 1); } }
  const near = w.planes.filter((p) => !p.dead && p.side === s.side && p.mode === 'land' && rolls(p.type.id) && p.flight.home === s.id && Math.hypot(p.x - s.x, p.y - s.y) < 32000), landing = near.length > 0 || d.planes.some((p) => p.st === 'trap' && rolls(p.type)), low = near.some((p) => p.fuel < 700);
  d.landing = landing; d.hot = near.some((p) => p.until === -1 && Math.hypot(p.x - s.x, p.y - s.y) < 3200);
  if (landing) d.idle = w.t; if (!landing || d.mode === 'fwd') d.wait = w.t; const fixed = open.filter((f) => rolls(f.type)), flown = open.filter((f) => PLANES[f.type].kind !== 'helo');
  // Straight decks can either launch or land, never both: the whole park is pushed to the other end first.
  if (d.spec.fwd) {
    const want = d.mode === 'aft' ? (landing && (!fixed.length || low || w.t - d.wait > 420) ? 'fwd' : 'aft') : !landing && w.t - d.idle > (fixed.length ? 12 : 90) ? 'aft' : 'fwd';
    if (want !== d.mode && !d.planes.some((p) => p.st === 'roll' || (p.st === 'move' && p.goal === 'launch'))) { d.mode = want; const L = layout(d), k = want === 'fwd' ? -1 : 1, l = d.planes.filter((p) => onDeck(p) && p.spot < STORE && p.goal !== 'lift' && p.st !== 'lift' && p.st !== 'trap').sort((a, b) => (a.x - b.x) * k), o = L.map((_, i) => i).sort((a, b) => (L[a].x - L[b].x) * k); for (const p of l) { p.spot = -1; p.flight = -1; p.track = -1; } l.forEach((p) => { const go = p.plan; if (go) { p.plan = null; [p.x, p.y, p.r] = poseAt({ ...p, plan: go }, w.t); } p.folded = true; p.running = false; hold(w, p, 'spot'); /* straight along its own file, if it stands in one */ let k = d.spec.tight ? o.findIndex((n) => L[n].t === p.type && Math.abs(L[n].y - p.y) < 0.6) : -1; if (k < 0 && d.spec.tight) k = o.findIndex((n) => L[n].t === p.type && !l.some((q) => q !== p && q.type === p.type && Math.abs(q.y - L[n].y) < 0.6)); if (k < 0) k = o.findIndex((n) => suits(d, p.type, L[n]) && !overhangs(d, p.type, L[n])); p.spot = k < 0 ? -1 : o.splice(k, 1)[0]; }); }
  }
  // An angled deck is spotted for take-off or for landing. With nobody in the air the landing area is full as well; before anybody comes home it is cleared, into the places of those that flew and into the hangar.
  if (d.spec.store?.some((q) => q.on)) {
    const aloft = w.planes.some((p) => !p.dead && p.flight.home === s.id && rolls(p.type.id)); /* a flight that cannot get out through the packed deck has it cleared as well */ const stuck = open.some((f) => w.t - f.t0 - (f.prep ?? 0) > 35 && f.left > 0 && (/* those that left through the bow say nothing about the deck */ w.t - f.t0 - (f.prep ?? 0) > 90 && d.spec.rails?.some((q) => !q.t) || !w.planes.some((p) => p.flight === f)) && !d.planes.some((p) => p.flight === f.id && p.goal === 'launch' && p.low < 0.5 && p.st !== 'wait' && p.st !== 'rail')); if (aloft || landing || fixed.length || stuck) d.calm = w.t; d.full = !landing && !stuck && !(aloft && !fixed.length) && (d.full || w.t - d.calm > 60);
    // Those with nobody in front of them first, a few at a time, with their crews in and the engines running.
    if (!d.full) {
      const l = d.planes.filter((p) => p.st === 'spot' && p.flight < 0 && inWay(d, p)), busy = d.planes.filter((p) => p.st === 'wait' && p.goal === 'spot' && p.running && p.low < 0.5).length, on = d.planes.filter((p) => p.low < 0.5 && onDeck(p) && !p.plan), room = (p: DeckPlane) => { let n = 0; for (const e of [4, 8, 12, 16, 20]) if (!on.some((o) => o !== p && meets(foot(p.type, false), p.x + Math.cos(p.r) * e, p.y + Math.sin(p.r) * e, p.r, foot(o.type, !o.folded), o.x, o.y, o.r, 0.3))) n++; else break; return n; };
      /* one that finds no way out shuts down again, and somebody else tries */ for (const p of d.planes) if (p.was !== undefined && p.st === 'wait' && p.goal === 'spot' && !p.plan && p.lift < 0 && p.low < 0.5 && w.t - p.since > 45 && d.spec.store![p.was].x === p.x && d.spec.store![p.was].y === p.y) { p.st = p.goal = 'spot'; p.spot = STORE + p.was; p.running = false; p.shy = w.t; }
      if (l.length && busy < (swift(d) ? 6 : 3)) { const v = l.map((p) => ({ p, n: room(p) })).sort((a, b) => Number(w.t - (a.p.shy ?? -99) < 25) - Number(w.t - (b.p.shy ?? -99) < 25) || b.n - a.n || (a.p.shy ?? 0) - (b.p.shy ?? 0) || b.p.x - a.p.x)[0].p; v.away = -1; v.alert = false; v.was = v.spot - STORE; v.spot = -1; hold(w, v, 'spot'); v.running = true; }
    }
  }
  const settled = !d.planes.some((p) => onDeck(p) && p.goal === 'spot' && (p.st === 'move' || p.st === 'wait'));
  for (const p of d.planes) if (p.flight >= 0 && !byId.has(p.flight) && p.st !== 'roll') p.flight = -1;
  for (const p of d.planes) if (p.flight < 0 && (p.st === 'ready' || p.st === 'spread' || (p.st === 'wait' && p.goal === 'launch'))) { p.full = false; p.running = d.tugs.length > 0 && !isHelo(p); p.folded = true; p.track = -1; if (isHelo(p)) { p.st = p.goal = 'spot'; } else { p.spot = -1; hold(w, p, 'spot'); } }
  // Those that stand waiting for a clear way, the landing area first.
  const st = strip(d, half(d)), foul = (p: DeckPlane) => meets(foot(p.type, !p.folded), p.x, p.y, p.r, st.f, st.x, st.y, st.r), rank = (p: DeckPlane) => (foul(p) ? 0 : p.goal === 'launch' ? 1 : 2); /* on a straight deck those with somebody close in front of them wait their turn */ const way = d.mode === 'fwd' ? 1 : -1, boxed = (p: DeckPlane) => Number(!!d.spec.fwd && d.planes.some((o) => o !== p && o.st === 'wait' && o.low < 0.5 && (o.x - p.x) * way > 0 && (o.x - p.x) * way < 16 && Math.abs(o.y - p.y) < 4.5)); let tries = 0;
  for (const p of d.planes.filter((q) => q.st === 'wait').sort((a, b) => rank(a) - rank(b) || boxed(a) - boxed(b) || a.tried - b.tried || /* a park on the move: the end it goes to first */ (d.spec.fwd ? (d.mode === 'fwd' ? b.x - a.x : a.x - b.x) : 0) || a.since - b.since)) {
    if (w.t < p.retry) continue; if (tries++ > 4) break; p.retry = w.t + 3; const lifted = d.lifts.findIndex((l) => l.who === p.id);
    if (p.goal === 'launch') { if (d.spec.fwd && d.mode === 'fwd') { p.flight = -1; hold(w, p, 'spot'); } else if (toLaunch(w, d, p, landing) || w.t - p.since < 60) continue; else { p.flight = -1; hold(w, p, 'spot'); } }
    /* off the landing area: a quick look for a place on deck, then below */ if (p.was !== undefined && p.running && lifted < 0 && p.fail !== 'spot' && w.t - p.since > 6 && (p.fail === 'lift' || p.id % 2 === 0 || w.t - p.since > 20) && toLift(w, d, p, false, false)) continue;
    if (toSpot(w, d, p)) continue; if (lifted >= 0) { if (w.t - p.since > (d.tugs.length ? 110 : 45) || !freeSpots(d, p).length) { p.goal = 'hangar'; p.st = 'lift'; p.spot = -1; } } else if (!freeSpots(d, p).length || w.t - p.since > (p.running && (foul(p) || p.was !== undefined) ? (swift(d) ? 5 : 15) : swift(d) ? 40 : 90)) toLift(w, d, p, false, false);
  }
  // Straight decks: arrivals stand in front of a park that has closed itself off, with empty places behind it. One of those in front moves further back.
  if (d.spec.fwd && w.tick % 80 === 40 && !d.planes.some((p) => p.plan) && d.planes.some((p) => p.st === 'wait' && p.goal === 'spot' && p.low < 0.5 && w.t - p.since > 15)) {
    const L = layout(d), used = new Set(d.planes.map((p) => (p.st === 'wait' ? -1 : p.spot))), back = (x: number, y: number) => (x - y) * way > 4, q = d.planes.filter((p) => p.st === 'spot' && p.spot < STORE && !isHelo(p) && p.low < 0.5 && L.some((k, i) => !used.has(i) && back(k.x, p.x) && (!d.spec.tight || (Math.abs(k.y - p.y) < 0.6 && !d.planes.some((o) => o !== p && o.low < 0.5 && Math.abs(o.y - p.y) < 4 && back(o.x, p.x) && back(k.x, o.x)))) && !overhangs(d, p.type, k))).sort((x, y) => x.since - y.since || (y.x - x.x) * -way)[0];
    if (q) { free(d, q); q.spot = -1; q.flight = -1; hold(w, q, 'spot'); }
  }
  if (!d.spec.fwd || d.mode === 'aft') for (const f of open) {
    const helo = PLANES[f.type].kind === 'helo', jump = jumps(d, f.type), most = jump ? d.spec.pads!.length + 1 : d.spec.launch.length * 2 + 2; let n = d.planes.filter((p) => p.flight === f.id).length; if (!helo && d.planes.filter((p) => p.flight >= 0 && !isHelo(p)).length >= most) break;
    if (n >= Math.min(f.left, helo ? /* assault ships work several spots at once */ (d.spec.helo.length > 6 ? 4 : 2) : 6) || (!helo && !settled && d.spec.fwd)) continue; const can = d.planes.filter((p) => p.type === f.type && p.flight < 0 && p.busy <= w.t), L = jump ? d.spec.pads![0] : d.spec.launch[free0(d)];
    const up = can.filter((p) => p.st === 'spot' && p.spot >= 0 && p.away < 0 && !(helo && p.spot >= STORE && w.t - f.t0 - (f.prep ?? 0) < 35 && can.some((q) => q.st === 'hangar'))).sort((a, b) => /* those in the landing area, and the packed ones when nobody else is left */ /* after a while in vain everybody gets a try, not only the nearest */ (d.tugs.length > 3 && w.t - f.t0 - (f.prep ?? 0) > 120 && !n ? a.retry - b.retry : 0) || turn(d, a) - turn(d, b) || Number(b.alert) - Number(a.alert) || Math.abs(a.x - L.x) - Math.abs(b.x - L.x)); let sent = false;
    /* those that are packed in take turns with those below */ const deep = !helo && up.length > 0 && turn(d, up[0]) > 1 && Math.floor(w.t / 20) % 2 === 0 && can.some((q) => q.st === 'hangar'); for (const p of deep ? [] : up.filter((q) => w.t >= q.retry).slice(0, d.tugs.length ? 1 : 3)) if (!toLaunch(w, d, p, landing, f)) p.retry = w.t + (p.spot >= STORE ? 25 : 4); else { sent = true; break; } if (sent) continue;
    /* a helicopter comes up only when a spot is free for it; one of another kind that stands there idle goes below first */ if (helo && !d.spec.small) { const top = d.planes.filter((q) => isHelo(q) && q.spot < STORE && (q.st !== 'hangar' && !(q.low > 0.5 && q.goal === 'hangar') && !(q.st === 'roll'))); if (top.length >= Math.max(1, d.spec.helo.length)) { const q = top.find((o) => o.st === 'spot' && o.flight < 0 && o.away < 0 && o.type !== f.type && w.t - o.since > 20); if (q && !top.some((o) => o.type === f.type || o.away >= 0 || o.goal === 'hangar' || o.goal === 'lift')) q.away = q.retry = w.t; continue; } }
    /* those parked between the lift and the start of the run go below when all that are to fly are down there */ if (d.spec.fwd && d.mode === 'aft' && !helo && !n && !up.length && settled && w.tick % 100 === 20 && !d.planes.some((q) => q.away >= 0 || q.plan || q.st === 'lift' || q.flight >= 0)) { const X = d.spec.launch[0].x, h = Math.max(...foot(f.type, false).b.map((e) => e[2])), shut = d.spec.lifts.map((l) => d.planes.filter((o) => o.st === 'spot' && o.low < 0.5 && meets(box(Math.abs(X - l.x) / 2, h), (X + l.x) / 2, l.y, 0, foot(o.type, !o.folded), o.x, o.y, o.r, GAP))); if (shut.length && shut.every((l) => l.length)) { const q = shut.sort((a, b) => a.length - b.length)[0].sort((a, b) => a.since - b.since)[0]; q.away = q.retry = w.t; } }
    const near = (q: DeckPlane) => Math.min(...d.spec.lifts.map((l) => Math.abs(l.x - q.x))), /* flights take turns at looking */ ask9 = (Math.floor(w.t) + open.indexOf(f)) % Math.min(3, open.length) === 0, low9 = ask9 ? can.filter((q) => q.st === 'hangar' && w.t >= q.retry).sort((a, b) => Number(!!a.hid) - Number(!!b.hid) || near(a) - near(b) || a.id - b.id) : [], /* the nearest that is not shut in */ below = (w.t - f.t0 - (f.prep ?? 0) > 160 && !n && Math.floor(w.t / 9) % 2 ? low9.find((q) => q.hid) : undefined) ?? low9.slice(0, 12).find((q) => loosed(d, q)) ?? low9.find((q) => q.hid); /* all of them shut in behind others: after a while the hangar crew has shuffled one through to a lift */ if (!helo && !n && low9.length && !d.spec.small && !can.some((p) => p.hid) && w.t - f.t0 - (f.prep ?? 0) > (below ? 150 : 100)) { low9[0].hid = true; low9[0].bed = undefined; } if (d.spec.small && d.planes.some((q) => onDeck(q))) continue; /* or those on deck are boxed in behind others */ if (below && (deep || up.length < 2 || up.slice(0, 3).every((p) => p.retry > w.t)) && w.t >= below.retry) { below.retry = w.t + 3; /* the run is in use while somebody is on it, or on the way to it, also from below */ toLift(w, d, below, d.planes.some((q) => q !== below && !isHelo(q) && ((q.goal === 'launch' && q.low < 0.5) || (q.flight >= 0 && q.lift >= 0 && d.lifts[q.lift].who === q.id))), landing && !d.spec.fwd, f); }
  }
  // Everybody that is to fly stands shut in on a packed deck, and none is left below: others go down one after another, those nearest a lift first, until there is a way out.
  if (d.tugs.length > 3 && d.spec.store && !d.spec.fwd && !landing && w.tick % 100 === 60) { if ( d.planes.filter((p) => p.away >= 0 || (p.goal === 'hangar' && p.low < 0.5)).length < 4) {
    const f = fixed.find((o) => w.t - o.t0 - (o.prep ?? 0) > 150 && !d.planes.some((p) => p.flight === o.id || (p.type === o.type && p.st === 'hangar' && p.busy <= w.t)) && d.planes.some((p) => p.type === o.type && p.st === 'spot')), far = (p: DeckPlane) => Math.min(...d.spec.lifts.map((q) => Math.hypot(q.x - p.x, q.y - p.y)));
    const on = d.planes.filter((p) => p.low < 0.5 && onDeck(p) && !p.plan), room = (p: DeckPlane) => { let n = 0; for (const e of [4, 8, 12, 16, 20, 26, 32]) if (!on.some((o) => o !== p && meets(foot(p.type, false), p.x + Math.cos(p.r) * e, p.y + Math.sin(p.r) * e, p.r, foot(o.type, !o.folded), o.x, o.y, o.r, 0.3))) n++; else break; return n; };
    /* one of those that are to fly may go as well, where another way out starts below */ const tunnel = d.spec.rails?.some((q) => !q.t), q = f && d.planes.filter((p) => p.st === 'spot' && p.low < 0.5 && p.flight < 0 && p.away < 0 && w.t - (p.shy ?? -999) > 170 && !isHelo(p) && (tunnel || !open.some((o) => o.type === p.type))).map((p) => ({ p, n: room(p) })).sort((x, y) => Number(y.p.type === f.type && y.n > 3) - Number(x.p.type === f.type && x.n > 3) || y.n - x.n || far(x.p) - far(y.p))[0]?.p; if (q) { q.away = q.retry = q.shy = w.t; q.alert = false; /* no tractor gets in between them: they go to the lift on their own engines */ if (tunnel) q.running = true; }
  } }
  // On an escort the helicopter goes back under cover when it is not wanted, or when another needs the spot.
  if (d.spec.small) for (const p of d.planes) if (p.st === 'spot' && p.flight < 0 && w.t - p.since > 12 && w.t >= p.retry && (!open.some((f) => f.type === p.type) || p.busy > w.t || w.planes.some((q) => q.mode === 'land' && q.flight.home === s.id))) { p.retry = w.t + 5; toLift(w, d, p, false, false); }
  // A helicopter that comes home, or has set down on a jet's pad, and no spot is free that is wide enough for it: one of those standing there idle goes below to make room.
  if (!d.spec.small && d.spec.helo.length && w.tick % 20 === 0 && !d.planes.some((q) => isHelo(q) && (q.away >= 0 || q.goal === 'lift' || q.st === 'trap' || q.goal === 'launch' || (onDeck(q) && q.goal === 'hangar')))) {
    const lost = d.planes.find((q) => isHelo(q) && q.st === 'wait' && q.goal === 'spot' && q.low < 0.5 && w.t - q.since > 20), away = w.planes.filter((q) => !q.dead && q.mode === 'land' && q.flight.home === s.id && q.type.kind === 'helo' && Math.hypot(q.x - s.x, q.y - s.y) < 9000).sort((a, b) => Number(b.until === -1) - Number(a.until === -1) || a.fuel - b.fuel)[0], type = lost?.type ?? away?.type.id;
    const room = (gone: DeckPlane | null) => d.spec.helo.some((q, k) => !d.planes.some((o) => o !== gone && o !== lost && (o.spot === 1000 + k || (onDeck(o) && o.low < 0.5 && !o.plan && meets(foot(type!, !lost), q.x, q.y, q.r, foot(o.type, !o.folded), o.x, o.y, o.r, GAP)))));
    if (type && !room(null)) { const l = d.planes.filter((o) => isHelo(o) && o.st === 'spot' && o.flight < 0 && w.t - o.since > 20 && w.t >= o.retry), q = l.find((o) => o.type !== type && room(o)) ?? l.find(room) ?? l[0]; if (q) q.away = q.retry = w.t; }
  }
  // Ready aircraft: crews strapped in, engines warm.
  const al = d.planes.filter((p) => p.alert); if (al.length > s.std.alert) al[0].alert = false; else if (al.length < s.std.alert) { const p = d.planes.filter((q) => q.st === 'spot' && q.flight < 0 && !q.alert && q.busy <= w.t && PLANES[q.type].loads.some((l) => l.role === 'cap')).sort((a, b) => b.x - a.x)[0]; if (p) p.alert = true; }
  /* whoever circles overhead for long comes before the coming and going on deck */ const calm = !near.length || w.t - Math.max(d.last, d.wait) < 25;
  // Quiet moments: bring aircraft up to fill the gaps left by those that flew, keeping room for the ones still up.
  const rota = d.rota || d.spec.rota || 0; if (rota && calm && (!landing || (d.rota > 0 && d.tugs.length > 0)) && settled && (d.tugs.length || !flown.length) && d.mode === 'aft' && w.t >= d.nextRota && /* one that is to fly first */ !d.planes.some((p) => p.st === 'wait' && p.goal === 'launch')) {
    d.nextRota = w.t + rota; const far = (p: DeckPlane) => Math.min(...d.spec.lifts.map((q) => Math.hypot(q.x - p.x, q.y - p.y))), l = d.planes.filter((p) => p.st === 'spot' && p.flight < 0 && !p.alert && p.away < 0 && !open.some((f) => f.type === p.type) && (p.spot < 1000 || d.rota > 0) && p.spot < STORE && !behind(d, p) && p.busy <= w.t && (/* on show, one goes below and comes back even if the whole air group fits on deck */ d.rota > 0 || d.planes.some((q) => q.st === 'hangar' && q.type === p.type))).sort((a, b) => a.since - b.since || far(a) - far(b)); if (l.length) l[0].away = l[0].retry = w.t;
  }
  for (const p of d.planes) if (p.away >= 0) { if (p.st !== 'spot' || p.flight >= 0 || w.t - p.away > 160 || /* the landing area first, and no tractor standing in it */ !calm) { p.away = -1; if (p.st === 'spot') free(d, p); } else if (w.t >= p.retry) { p.retry = w.t + 2; toLift(w, d, p, fixed.length > 0, landing); } }
  if (d.rota && settled && w.tick % 40 === 20) { const up = w.planes.filter((p) => p.flight.home === s.id && p.type.kind === 'helo').length, n = d.planes.filter((p) => p.low < 1 && p.spot < STORE && isHelo(p)).length, p = d.planes.filter((q) => q.st === 'hangar' && isHelo(q) && loosed(d, q)).sort((a, b) => a.since - b.since)[0]; if (p && !d.spec.small && n + up < d.spec.helo.length) toLift(w, d, p, fixed.length > 0, landing); }
  if ((!flown.length || (rota && d.tugs.length && flown.every((f) => d.planes.filter((p) => p.flight === f.id).length >= f.left))) && calm && (!landing || (d.rota > 0 && d.tugs.length > 0)) && settled && d.mode === 'aft' && w.tick % 40 === 0) { const up = w.planes.filter((p) => p.flight.home === s.id && p.type.kind !== 'helo').length, n = d.planes.filter((p) => p.low < 1 && p.spot < STORE && !isHelo(p)).length; if (n + up < d.spec.park.length) { const used = new Set(d.planes.map((p) => p.spot)), empty = d.spec.park.map((_, k) => k).filter((k) => !used.has(k) && d.planes.some((p) => p.st === 'hangar' && p.type === d.spec.park[k].t)), i = turnOf(w, empty.filter((k, a) => empty.findIndex((q) => d.spec.park[q].t === d.spec.park[k].t) === a)) ?? -1, p = i < 0 ? undefined : riser(w, d, d.spec.park[i].t); if (p) toLift(w, d, p, false, false); }
    /* with the usual park full and nobody flying, the packed places fill up again as well, the landing area last */ else if (!up && !landing && !d.spec.fwd && d.full && w.t - (d.shut0 ?? -999) > 300) { const used = new Set(d.planes.map((p) => p.spot)), E = d.spec.store ?? [], fit = (k: number) => !used.has(STORE + k) && d.planes.some((p) => p.st === 'hangar' && p.type === E[k].t), l = E.map((_, k) => k).filter(fit), off = l.filter((q) => !E[q].on), m = off.length ? off : l, k = turnOf(w, m.filter((q, a) => m.findIndex((o) => E[o].t === E[q].t) === a)), p = k === undefined ? undefined : riser(w, d, E[k].t); if (p) toLift(w, d, p, false, false); } }
}

/** Run down the deck: steady pull to flying speed. */
function run(d: Deck, p: DeckPlane, t0: number): Plan { const t = d.spec.launch[p.track % 100], R = d.spec.ramp, end = p.track >= 100 ? 44 : PLANES[p.type].kind === 'jet' ? 72 : t.cat ? 60 : 33, a = (end * end) / (2 * (t.run - 4)), ps: Pose[] = []; for (let k = 0; ; k++) { const q = Math.min(t.run, 0.5 * a * (k * STEP) ** 2); ps.push([p.x + Math.cos(t.r) * q, p.y + Math.sin(t.r) * q, t.r, R && p.x + q > R[0] ? R[2] * ((p.x + q - R[0]) / (R[1] - R[0])) ** 2 : 0]); if (q >= t.run - 4) break; } return { t0, ps, wide: true, wideEnd: true, gone: true }; }
/** How far out the deck reaches on one side. */
const beam = (d: Deck, side: number) => d.spec.edge.reduce((m, [, y]) => Math.max(m, y * side), 0);
/** Straight up, sideways clear of the deck, and only then away: nobody flies over parked aircraft or the island. */
function rise(d: Deck, p: DeckPlane, t0: number, side: number): Plan {
  const helo = isHelo(p), ps: Pose[] = [], up = helo ? 5 : 7, H = helo ? 9 : 13, out = side * (beam(d, side) + (helo ? 19 : 13)), T = Math.max(5, Math.abs(out - p.y) / 4), y0 = p.y; let x = p.x, y = p.y, v = 0, h = H; const S = (f: number) => f * f * (3 - 2 * f); for (let t = 0; t <= up; t += STEP) ps.push([x, y, p.r, H * S(t / up)]); ps.push([x, y, p.r, H], [x, y, p.r, H]);
  for (let t = STEP; t <= T; t += STEP) { y = y0 + (out - y0) * S(t / T); ps.push([x, y, p.r, H]); } const r1 = helo ? /* away from the ship, whichever way it stood */ side * 0.6 : p.r + side * 0.12, r0 = p.r;
  for (let i = 0; i < 40; i++) { v += (helo ? 2.5 : 7) * STEP; const r = r0 + wrap(r1 - r0) * Math.min(1, i / 8); const g = helo ? /* off sideways, turning on the way */ r1 : r; x += Math.cos(g) * v * STEP; y += Math.sin(g) * v * STEP; h += (helo ? 0.6 : 1.5) * STEP; ps.push([x, y, r, h]); if (helo ? v > 14 : v > 58) break; } return { t0, ps, wide: true, wideEnd: true, gone: true, vert: true };
}
/** Up alongside in clear air, across the deck edge to the spot in the hover, and down. */
function settle(d: Deck, p: DeckPlane, t0: number, q: Spot, v0: number, side: number): Plan {
  const ps: Pose[] = [], ax = q.x - 2, ay = side * (beam(d, side) + 16), H = 13, l = Math.hypot(ax - p.x, ay - p.y), T1 = clamp((2 * l) / Math.max(12, v0 + 6), 6, 24), r0 = p.r, S = (f: number) => f * f * (3 - 2 * f); for (let t = 0; t < T1; t += STEP) { const f = t / T1, k = 1 - (1 - f) ** 2; ps.push([p.x + (ax - p.x) * k, p.y + (ay - p.y) * S(Math.min(1, f * 2.6)), r0 + wrap(q.r - r0) * Math.min(1, f * 1.5), p.h + (H - p.h) * Math.min(1, f * 1.4)]); }
  const T2 = Math.max(6, Math.abs(ay - q.y) / 3.2); for (let t = 0; t < T2; t += STEP) { const k = S(t / T2); ps.push([ax + (q.x - ax) * k, ay + (q.y - ay) * k, q.r, H - 1.5 * k]); } const T3 = 6; for (let t = 0; t <= T3; t += STEP) { const f = t / T3; ps.push([q.x, q.y, q.r, (H - 1.5) * (1 - f) ** 1.25]); } ps.push([q.x, q.y, q.r, 0]); return { t0, ps, wide: true, wideEnd: true, vert: true };
}

/** Every step: move them. `fly` puts an aircraft into the air at the end of its run. */
export function deckStep(w: World, s: Ship, held: (type: string) => boolean, fly: (f: Flight, p: DeckPlane) => void) {
  /* a carrier that dives has struck everything below first */ if (s.depth > 0.4) { const d = s.deck!; d.now = w.t; for (const p of d.planes) { const q = p.st === 'rail' ? d.spec.rails![d.rails.findIndex((r) => r.who === p.id)] : undefined; if ((p.low < 1 || p.st !== 'hangar') && !(q?.deep && s.depth <= q.deep)) stow(d, p); } for (const l of d.lifts) { l.low = 0; l.who = -1; } railStep(w, s, d, held, fly); return; }
  const d = s.deck!; let gone = false; d.now = w.t; if (d.rails.length) railStep(w, s, d, held, fly); if (d.think) { d.think = false; deckTick(w, s, held); } tugStep(w, d); if (d.tugJob?.next().done) d.tugJob = null; const n0 = work.n; while (d.job && work.n - n0 < SHARE) if (d.job.next().done) { d.job = null; d.think = true; }
  d.jbd.forEach((v, i) => { const up = jbdUp(w.t, d, i), q = up && v === 0 ? jbdAt(d, i) : null; if (q && !clear(d, d.planes.find((p) => p.track === i && (p.st === 'spread' || p.st === 'ready' || p.st === 'roll')) ?? null, JF, q.x, q.y, q.r, w.t, /* up, shot and down again */ w.t + 18)) return; d.jbd[i] = clamp(v + (up ? DT : -DT) / 3, 0, 1); });
  d.wires.forEach((v, i) => { const p = d.planes.find((q) => q.st === 'trap' && q.wire === i && q.plan), t = d.spec.land; if (p) d.wires[i] = Math.max(0, (p.x - t.x) * Math.cos(t.r) + (p.y - t.y) * Math.sin(t.r) - hook(p.type) - d.spec.wires![i]); else if (v && !d.planes.some((q) => q.wire === i && q.st === 'trap' && w.t < q.until - 2.4)) d.wires[i] = Math.max(0, v - 16 * DT); });
  d.lifts.forEach((l, i) => {
    if (l.who < 0) { l.low = Math.max(0, l.low - DT / 9); return; } const p = d.planes.find((q) => q.id === l.who); if (!p) { l.who = -1; return; } if (p.st === 'lift') { const to = p.goal === 'hangar' ? 1 : 0; l.low = to ? Math.min(1, l.low + DT / 9) : Math.max(0, l.low - DT / 9); p.low = l.low; return; }
    if (p.goal === 'lift') { if (p.low > 0.5) { if (!p.plan || doneAt(p) - w.t < 12) l.low = Math.min(1, l.low + DT / 9); } else l.low = Math.max(0, l.low - DT / 9); return; } const q = d.spec.lifts[i]; if (p.low < 0.5 ? !meets(foot(p.type, !p.folded), p.x, p.y, p.r, box(q.l / 2, q.w / 2), q.x, q.y, 0, 0.3) : Math.abs(p.x - q.x) > q.l / 2 + 4 || Math.abs(p.y - q.y) > q.w / 2 + 4 || !p.plan) l.who = -1;
  });
  for (const p of d.planes) {
    if (p.st === 'wait' && p.goal === 'spot' && p.lift >= 0 && d.lifts[p.lift].who === p.id && d.lifts[p.lift].low <= 0 && w.t - p.since > (d.tugs.length ? 140 : 60)) { p.goal = 'hangar'; p.st = 'lift'; d.shut0 = w.t; continue; } // no room up here after all
    if (p.st === 'spot' || p.st === 'hangar' || p.st === 'wait' || p.st === 'rail') continue;
    if (p.plan) { const [x, y, r, h] = poseAt(p, w.t); p.v = Math.hypot(x - p.x, y - p.y) / DT; p.x = x; p.y = y; p.r = r; p.h = h; const own = p.bolt >= 0 ? w.planes.find((q) => q.uid === p.bolt) : undefined; if (p.touch >= 0) p.full = w.t >= p.touch; if (own) { const q = w.toWorld(s, x, y); Object.assign(own, { x: q.x, y: q.y, z: d.spec.z + 2 + h, hdg: wrap(s.hdg - r), v: p.v + s.spd }); } if (w.t < doneAt(p) - 1e-6) continue; const g = p.plan.gone; p.plan = null; if (g) { if (p.bolt >= 0) { if (own) { own.bolt = undefined; own.until = 0; own.vz = 4; s.nextLand = Math.max(s.nextLand, w.t + 25); } p.id = -1; gone = true; continue; } const f = w.flights.find((q) => q.id === p.flight); if (f && f.left > 0) fly(f, p); p.id = -1; gone = true; continue; } p.v = 0; p.r = wrap(p.r); if (p.st === 'trap') { p.until = w.t + 4; p.full = false; continue; } }
    if (p.st === 'move') {
      if (p.goal === 'spot') { p.st = 'spot'; p.since = w.t; p.running = false; } else if (p.goal === 'hangar') p.st = 'hangar'; else if (p.goal === 'launch') { p.st = 'spread'; p.folded = false; p.until = w.t + 4; } 
      else { const l = d.lifts[p.lift], below = p.low > 0.5, q = d.spec.lifts[p.lift]; if (!below && !tugClear(d, box(q.l / 2, q.w / 2), q.x, q.y, 0, w.t)) continue; if (below ? l.low >= 1 : l.low <= 0.01) { p.goal = below ? 'spot' : 'hangar'; p.st = 'lift'; p.running = false; } } continue;
    }
    if (p.st === 'lift') { if (p.goal === 'hangar' ? p.low < 1 : p.low > 0) continue; if (p.goal === 'hangar') { p.low = 1; if (!d.spec.small) { /* a place first, and then a clear way to it */ if (w.t < p.retry) continue; p.retry = w.t + 1.5; const low = nested(d.spec, p.type), b = low ? null : berth(d, p.type, p.lift); if (!b) { /* others are still on the move */ if (!low && d.planes.some((o) => o !== p && o.plan && o.low > 0.5)) continue; if (low) p.bay = d.spec.lifts[p.lift].bay; stow(d, p, null); continue; } const k = drive(p, w.t, wayIn(hall(d), p.type, p.lift, b.x, b.y), 0, { top: 2.6 }); if (clash(d, p, k)) continue; p.bed = b; start(d, p, k); continue; } p.slot = freeSlot(d); const q = slotOf(d.spec.hangar, p.slot, p.type), k = find(w, d, p, q.x, q.y, q.r); if (k) start(d, p, k); else { p.x = q.x; p.y = q.y; p.r = q.r; p.st = 'hangar'; } } else { p.low = 0; hold(w, p, p.flight >= 0 && !isHelo(p) ? 'launch' : 'spot'); if (isHelo(p)) p.flight = -1; } continue; }
    if (p.st === 'spread') { if (w.t < p.until) continue; p.st = 'ready'; }
    /* nobody holds up a place for ever: after two minutes in vain somebody else has a go */ if (p.st === 'ready' && p.flight >= 0 && w.t - Math.max(p.until, d.landing && !isHelo(p) ? w.t : 0) > 120) { p.flight = -1; p.retry = w.t + 60; continue; }
    if (p.st === 'ready') {
      const f = w.flights.find((q) => q.id === p.flight), up = !rolling(d, p); if (f && swift(d) && !held(p.type) && w.t < s.nextLaunch - (p.full ? 0 : 3.5) && !isHelo(p)) continue; if (!f || (!swift(d) && w.t < s.nextLaunch - (p.full ? 0 : d.spec.launch[p.track]?.cat ? 3.5 : 0)) || held(p.type) || (p.track >= 0 && !up && d.spec.launch[p.track % 100].waist && (d.hot || d.planes.some((q) => q.st === 'trap')))) { p.full = false; continue; }
      // Jets on a steam catapult wait for the deflector, then stand at full power for a moment.
      if (p.track >= 0 && p.track < 100 && d.spec.launch[p.track]?.cat && !p.full) { if (shielded(d.spec.launch[p.track]) && PLANES[p.type].kind === 'jet' && d.jbd[p.track] < 1 && /* something is boxed in on top of it: go without */ !(d.jbd[p.track] <= 0 && w.t > p.until + 30)) continue; p.full = true; p.until = w.t + 3.5; continue; } if (w.t < p.until) continue; const k = up ? [1, -1].map((q) => rise(d, p, w.t, q)).find((q) => !clash(d, p, q)) : run(d, p, w.t); if (!k || (!up && clash(d, p, k))) continue;
      if (!swift(d) || !isHelo(p)) s.nextLaunch = w.t + (swift(d) ? 6 : isHelo(p) ? (d.spec.helo.length > 6 ? 10 : 25) : PLANES[p.type].kind === 'prop' ? 14 : 11); p.plan = k; p.st = 'roll'; if (d.spec.launch[p.track]?.cat) d.shot[p.track] = w.t; continue;
    }
    if (p.st === 'trap') { if (w.t < p.until) continue; p.wire = p.touch = -1; p.running = d.tugs.length > 0 && !isHelo(p); p.folded = true; p.track = -1; if (isHelo(p) && p.spot >= 0) { p.st = p.goal = 'spot'; p.since = w.t; } else { p.spot = -1; hold(w, p, 'spot'); if (!toSpot(w, d, p)) p.since = w.t; } }
  }
  if (gone) d.planes = d.planes.filter((p) => p.id >= 0);
}
/** How far behind the middle of an aircraft its hook meets the deck. */
export const hook = (type: string) => PLANES[type].len * 0.42;
/** One approach in fourteen misses the wires. The same battle always gives the same answer. */
export const BOLT = { share: 7 };
const misses = (w: World, p: Plane) => p.fuel > 900 && ((Math.imul(p.uid + 17, 2654435761) ^ Math.imul(Math.floor(w.t), 40503)) >>> 9) % 100 < BOLT.share;
/** An aircraft crossing the stern: it finishes its landing as part of the deck. Returns false when there is no room for it. */
export function trap(w: World, s: Ship, p: Plane, turn: number): boolean {
  const d = s.deck!, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), dx = p.x - s.x, dy = p.y - s.y, q = fresh(p.type.id), helo = p.type.kind === 'helo', t = d.spec.land; q.x = dx * sn + dy * cs; q.y = -dx * cs + dy * sn; q.r = wrap(s.hdg - p.hdg); q.low = 0; q.folded = false; q.running = true; q.st = 'trap'; q.goal = 'spot'; q.busy = turn; q.h = Math.max(1, p.z - d.spec.z); q.seq = d.next++; const v = Math.max(helo ? 8 : 20, p.v - s.spd);
  if (helo || jumps(d, p.type.id)) {
    const l: [number, Spot, boolean][] = [...(helo ? freeSpots(d, q).map((i): [number, Spot, boolean] => [i, spotAt(d, i), true]) : []), ...(d.spec.pads ?? []).map((k, i): [number, Spot, boolean] => [i, k, false])]; for (const [i, k, own] of l) { const o = q.y >= 0 ? 1 : -1, g = [o, -o].map((e) => settle(d, q, w.t, k, v, e)).find((e) => !clash(d, q, e)); if (!g) continue; q.plan = g; if (own) q.spot = i; else q.track = i; break; }
    if (!q.plan) return false;
  } else {
    const W = d.spec.wires, bolt = !!W && misses(w, p), c = Math.cos(t.r), n = Math.sin(t.r), H = hook(q.type); if (W && !bolt) q.wire = [2, 1, 2, 3, 2, 1, 2, 0][Math.floor(w.t) % 8] % W.length;
    // The hook meets the deck just short of the wire it catches, or beyond the last one.
    const o = W ? (bolt ? W[W.length - 1] + 6 : W[q.wire] - 4) + H : 0, X = t.x + c * o, Y = t.y + n * o, slip = W && !bolt ? 4 : 0, T = Math.hypot(X - q.x, Y - q.y) / v, ps: Pose[] = [], r0 = q.r; for (let k = 0; k * STEP < T; k++) { const f = (k * STEP) / T; /* lines up with the middle first */ const g = v * T * (1 - f), al = (q.x - X) * c + (q.y - Y) * n, la = ((q.y - Y) * c - (q.x - X) * n) * (1 - f) ** 2.5, e = Math.sign(al) * Math.min(Math.abs(al) * (1 - f), g); ps.push([X + c * e - n * la, Y + n * e + c * la, r0 + wrap(t.r - r0) * Math.min(1, f * 1.5), q.h * (1 - f)]); }
    if (W) q.touch = w.t + ps.length * STEP;
    if (bolt) { const end = Math.max(...d.spec.edge.map(([a, b]) => (a - t.x) * c + (b - t.y) * n)) - o; for (let k = 0; ; k++) { const u = k * STEP, g = v * u + 1.5 * u * u; ps.push([X + c * g, Y + n * g, t.r, Math.max(0, g - end + 40) * 0.07]); if (g > end + 6) break; } q.plan = { t0: w.t, ps, wide: true, wideEnd: true, gone: true }; q.bolt = p.uid; }
    else { const left = t.run - o - slip, a = (v * v) / (2 * left), t1 = slip / v; for (let k = 0; ; k++) { const e = k * STEP, u = clamp(e - t1, 0, v / a), g = v * Math.min(e, t1) + v * u - 0.5 * a * u * u; ps.push([X + c * g, Y + n * g, t.r, 0]); if (u >= v / a) break; } q.plan = { t0: w.t, ps, wide: true, wideEnd: true }; }
    if (clash(d, q, q.plan)) return false; if (bolt) { p.bolt = s.id; w.msg(p.side, `${s.name}: ${p.type.name.replace(/^\S+ /, '')} missed the wires, going round again`, 0); }
  }
  if (!helo) d.last = w.t; d.planes.push(q); return true;
}
