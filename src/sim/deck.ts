import type { Ship, World } from './world.ts';
import { DT } from './world.ts';
import { PLANES } from './planedefs.ts';
import type { AirGroup, Flight, Plane } from './air.ts';
import { clamp, wrap } from './math.ts';

/** Flight and hangar deck handling: every aircraft aboard has a place, and gets about by taxiing, lifts, take-off runs and landings. All ship-local metres, +x bow, +y port. */
export interface Spot { x: number; y: number; r: number; /** aircraft usually parked here */ t: string }
export interface Track { x: number; y: number; r: number; run: number }
export interface DeckSpec {
  z: number; /** taxi lane */ lane: number; /** parked aircraft leave the lane free */ aisle: boolean; park: Spot[]; /** straight decks push everything forward to land aircraft on */ fwd?: Spot[];
  launch: (Track & { /** crosses the landing area */ waist?: boolean })[]; land: Track; helo: Spot[]; lifts: { x: number; y: number; l: number; w: number }[];
  hangar: { z: number; x0: number; x1: number; half: number; rows: number[]; lane: number; step: number; r: number };
}
type St = 'spot' | 'move' | 'hangar' | 'lift' | 'spread' | 'ready' | 'roll' | 'trap';
export interface DeckPlane {
  id: number; type: string; x: number; y: number; r: number; /** 0 flight deck, 1 hangar */ low: number; /** height above the deck */ h: number; v: number; st: St; goal: 'spot' | 'launch' | 'lift' | 'hangar'; path: [number, number][]; r1: number; until: number;
  /** parking place on the deck, or hangar slot */ spot: number; slot: number; track: number; lift: number; flight: number; busy: number; folded: boolean; alert: boolean; running: boolean; seq: number; /** landing deceleration */ until1?: number; /** reaches the launch point from ahead, and has been let through */ cross?: boolean; path0?: boolean;
}
export interface Deck { spec: DeckSpec; mode: 'aft' | 'fwd'; planes: DeckPlane[]; lifts: { low: number; who: number }[]; idle: number; /** since when aircraft have been waiting to land */ wait: number; next: number }

const rows = (xs: number[], ys: number[], t: string, r = 0, stagger = 0): Spot[] => xs.flatMap((x) => ys.map((y) => ({ x: x + (Math.abs(y) > 9 ? stagger : 0), y, r, t })));
const seq = (a: number, n: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d);
const ang = 0.158, along = (d: number) => ({ x: -162 + Math.cos(ang) * d, y: -3.4 + Math.sin(ang) * d });
export const DECKS: Record<string, DeckSpec> = {
  essex: {
    z: 16.2, lane: 0, aisle: true, launch: [{ x: -13, y: 1, r: 0, run: 139 }], land: { x: -100, y: 0, r: 0, run: 62 }, helo: [], lifts: [{ x: 8, y: 21.2, l: 18.3, w: 9.8 }, { x: 66, y: 0, l: 14.8, w: 13.4 }, { x: -58, y: 0, l: 14.8, w: 13.4 }],
    park: [...rows([-121, -109.5], [-6.3, 6.3, -12, 12], 'avenger', 0, 3), ...rows([-98, -86.5], [-6.9, 6.9, -12.6, 12.6], 'helldiver', 0, 4), ...rows([-75, -63.8, -52.6], [-6.1, 6.1, -11.6, 11.6], 'hellcat', 0, 4), ...rows([-41], [-6.1, 6.1, 11.6], 'corsair', 0, 3)],
    fwd: [...rows(seq(120, 9, -11.4), [6.2, -6.2], ''), ...rows(seq(105, 7, -11.4), [11.8], ''), ...rows(seq(105, 5, -11.4), [-11.8], '')],
    hangar: { z: 8.4, x0: -96, x1: 82, half: 10.8, rows: [-7.9, -2.7, 7.9], lane: 2.6, step: 10.4, r: 0 },
  },
  enterprise: {
    z: 16.4, lane: 0, aisle: true, launch: [{ x: -14, y: 1, r: 0, run: 132 }], land: { x: -94, y: 0, r: 0, run: 60 }, helo: [], lifts: [{ x: 60, y: 0, l: 14.6, w: 13.4 }, { x: 6, y: 0, l: 14.6, w: 13.4 }, { x: -52, y: 0, l: 14.6, w: 13.4 }],
    park: [...rows([-112, -100.5], [-5.8, 5.8], 'avenger', 0, 3), ...rows([-89, -78], [-6, 6, -11, 11], 'dauntless', 0, 4), ...rows([-67], [-6, 6], 'dauntless', 0, 4), ...rows([-41, -31], [-5.6, 5.6, 10.6], 'wildcat', 0, 3)],
    fwd: [...rows(seq(112, 9, -11.2), [5.8, -5.8], ''), ...rows(seq(96, 5, -11.2), [11], ''), ...rows(seq(96, 4, -11.2), [-11], '')],
    hangar: { z: 8.4, x0: -92, x1: 74, half: 9.8, rows: [-6.6, 6.6], lane: 0, step: 10.2, r: 0 },
  },
  illustrious: {
    z: 12.8, lane: 0, aisle: true, launch: [{ x: -16, y: 1, r: 0, run: 122 }], land: { x: -88, y: 0, r: 0, run: 56 }, helo: [], lifts: [{ x: 62, y: 0, l: 13.7, w: 6.8 }, { x: -72, y: 0, l: 13.7, w: 13.7 }],
    park: [...rows([-101, -88], [-5, 5], 'swordfish'), ...rows([-56, -43.5], [-5.6, 5.6], 'swordfish'), ...rows([-30], [-5.8, 5.8], 'fulmar')],
    fwd: rows(seq(98, 7, -12.4), [5.6, -5.6], ''),
    hangar: { z: 7.4, x0: -72, x1: 66, half: 9.4, rows: [-5.4, 0, 5.4], lane: 0, step: 12.4, r: 0 },
  },
  invincible: {
    z: 13.8, lane: 0, aisle: true, launch: [{ x: -56, y: 6.4, r: 0, run: 139 }], land: { x: -84, y: 6.4, r: 0, run: 40 }, lifts: [{ x: 27, y: -3.4, l: 16.7, w: 9.7 }, { x: -42, y: -3.4, l: 16.7, w: 9.7 }],
    helo: [{ x: 50, y: -8, r: 0.2, t: 'seaking' }], park: [-60, -69.5, -79, -88.5].map((x): Spot => ({ x, y: -8.4, r: 1.15, t: 'sharrier' })),
    hangar: { z: 7.2, x0: -84, x1: 66, half: 11, rows: [-6.4, 6.4], lane: 0, step: 13, r: 0 },
  },
  kiev: {
    z: 13.8, lane: -2, aisle: true, launch: [{ x: -84, y: 7.6, r: 0.08, run: 132 }], land: { x: -114, y: 5.2, r: 0.08, run: 46 }, lifts: [{ x: -56, y: -10.4, l: 18.5, w: 10.4 }, { x: 53, y: -1, l: 14, w: 10 }],
    helo: [{ x: -108, y: -9, r: 1.3, t: 'ka27' }, { x: -119, y: -8.6, r: 1.3, t: 'ka27' }], park: [-71, -80, -89, -98].map((x): Spot => ({ x, y: -8.6, r: 1.25, t: 'yak38' })),
    hangar: { z: 7.4, x0: -96, x1: 60, half: 11.4, rows: [-6.8, 0, 6.8], lane: 3.4, step: 13.4, r: 0 },
  },
  shokaku: {
    z: 14.3, lane: 0, aisle: false, launch: [{ x: -4, y: 0, r: 0, run: 126 }], land: { x: -98, y: 0, r: 0, run: 58 }, helo: [], lifts: [{ x: -21, y: 0, l: 13.1, w: 13 }, { x: 41, y: 0, l: 12.8, w: 16 }, { x: -85.2, y: 0, l: 13.2, w: 13 }],
    park: [...rows([-113, -102], [-5.6, 5.6], 'kate'), ...rows([-90.5, -79.5], [-5.7, 5.7], 'val'), ...rows([-68, -57, -46], [-5.9, 5.9], 'zero')],
    fwd: rows(seq(113, 7, -10.4), [5.6, -5.6], ''),
    hangar: { z: 8.2, x0: -98, x1: 78, half: 11, rows: [-5.6, 5.6], lane: 0, step: 9.8, r: 0 },
  },
  nimitz: {
    z: 19.6, lane: -7.5, aisle: true, launch: [{ x: 55, y: 5.8, r: 0.018, run: 104 }, { x: -37, y: 24.6, r: 0.066, run: 102, waist: true }], land: { ...along(50), r: ang, run: 78 }, lifts: [{ x: 24, y: -27.8, l: 24, w: 17 }, { x: -23.5, y: -27, l: 23, w: 17 }],
    helo: [{ x: -86, y: 32, r: 0.16, t: 'sh3' }, { x: -66, y: 33, r: 0.16, t: 'sh3' }],
    park: [...Array.from({ length: 7 }, (_, i): Spot => ({ x: 76 + i * 9.4, y: -13.4 + i * 0.62 + (i > 5 ? 0.6 : 0), r: 1, t: i % 3 === 2 ? 'a6' : 'a7' })), { x: 42, y: -28.6, r: 1.95, t: 'f14' }, { x: 54.5, y: -28.6, r: 1.95, t: 'f14' }, { x: -5.6, y: -26.5, r: 1.9, t: 'a7' }, { x: 5, y: -26.5, r: 1.9, t: 'a7' }, { x: -96, y: -25.8, r: 1.15, t: 'f14' }, { x: -109, y: -24.4, r: 1.15, t: 'f14' }, { x: -122, y: -23, r: 1.15, t: 'f14' }, { x: -41, y: -27, r: 1.9, t: 'ea6' }, { x: -131, y: -14.8, r: 0.95, t: 'a6' }, { x: -140.6, y: -14.8, r: 0.95, t: 'a6' }, { x: -150, y: -14.8, r: 0.95, t: 's3' }, { x: -158, y: -13, r: 0.95, t: 's3' }, { x: -79, y: -17, r: 0.05, t: 'e2' }],
    hangar: { z: 10, x0: -112, x1: 98, half: 17, rows: [-11.4, 0, 11.4], lane: 5.6, step: 10.8, r: 1.05 },
  },
};

const isHelo = (p: { type: string }) => PLANES[p.type].kind === 'helo';
export const slots = (h: DeckSpec['hangar']) => Math.floor((h.x1 - h.x0 - 8) / h.step) + 1;
/** Place n in the hangar. Beyond the last row aircraft are on the lower hangar deck, out of sight. */
export function slotAt(h: DeckSpec['hangar'], i: number) { const k = slots(h), row = Math.floor(i / k); return { x: h.x0 + 6 + (i % k) * h.step, y: h.rows[row] ?? 0, r: h.r, shown: row < h.rows.length }; }
export const layout = (d: Deck) => (d.mode === 'fwd' ? d.spec.fwd! : d.spec.park);

let uid = 1;
const fresh = (type: string): DeckPlane => ({ id: uid++, type, x: 0, y: 0, r: 0, low: 1, h: 0, v: 0, st: 'hangar', goal: 'hangar', path: [], r1: 0, until: 0, spot: -1, slot: -1, track: -1, lift: -1, flight: -1, busy: 0, folded: true, alert: false, running: false, seq: 0 });
const freeSlot = (d: Deck) => { const used = new Set(d.planes.map((p) => p.slot)); let i = 0; while (used.has(i)) i++; return i; };
const stow = (d: Deck, p: DeckPlane) => { p.slot = -1; p.slot = freeSlot(d); const q = slotAt(d.spec.hangar, p.slot); Object.assign(p, { x: q.x, y: q.y, r: q.r, low: 1, st: 'hangar', goal: 'hangar', spot: -1, path: [], folded: true, running: false }); };
/** The usual deck park, with everything else below. */
export function newDeck(id: string, air: [string, number][] | undefined): Deck | null {
  const spec = DECKS[id]; if (!spec || !air) return null; const d: Deck = { spec, mode: 'aft', planes: [], lifts: spec.lifts.map(() => ({ low: 0, who: -1 })), idle: 0, wait: 0, next: 0 }, left = new Map(air);
  const place = (q: Spot, i: number) => { const n = left.get(q.t) ?? 0; if (!n) return; left.set(q.t, n - 1); d.planes.push({ ...fresh(q.t), x: q.x, y: q.y, r: q.r, low: 0, st: 'spot', goal: 'spot', spot: i }); };
  spec.park.forEach(place); spec.helo.forEach((q, i) => place(q, 1000 + i)); for (const [t, n] of left) for (let i = 0; i < n; i++) { const p = fresh(t); d.planes.push(p); stow(d, p); } return d;
}

const onDeck = (p: DeckPlane) => p.low < 0.02;
const liftGap = (d: Deck, i: number, p: { x: number; y: number }, m = 0) => { const l = d.spec.lifts[i]; return Math.abs(p.x - l.x) < l.l / 2 + m && Math.abs(p.y - l.y) < l.w / 2 + m; };
/** Distance from a line that runs from a track's start, and how far along it. */
const offTrack = (t: Track, x: number, y: number) => { const c = Math.cos(t.r), s = Math.sin(t.r), dx = x - t.x, dy = y - t.y; return { a: dx * c + dy * s, o: Math.abs(-dx * s + dy * c) }; };
const holed = (d: Deck, t: Track, from: number) => d.spec.lifts.some((l, i) => { const q = offTrack(t, l.x, l.y); return d.lifts[i].low > 0.01 && q.a > from && q.a < t.run + 8 && q.o < l.w / 2 + 4; });
/** Is the landing area free of aircraft and open lifts? */
export function canLand(d: Deck): boolean { const t = d.spec.land; return !holed(d, t, -40) && !d.planes.some((p) => { if (!onDeck(p) || (p.st === 'trap' && p.v > 14)) return false; const q = offTrack(t, p.x, p.y); return q.a > -45 && q.a < t.run + (d.spec.fwd ? 26 : 6) && q.o < (d.spec.fwd ? 15 : 11.5); }); }
const canRoll = (d: Deck, p: DeckPlane) => { const t = d.spec.launch[p.track]; return !holed(d, t, -6) && !d.planes.some((q) => { if (q === p || !onDeck(q) || (q.st === 'roll' && q.v > 12)) return false; const o = offTrack(t, q.x, q.y); return o.a > 4 && o.a < t.run && o.o < 9.5; }); };

function route(d: Deck, p: DeckPlane, x: number, y: number, below = false): [number, number][] {
  const lane = below ? d.spec.hangar.lane : d.spec.lane, dx = x - p.x, s = Math.sign(dx); if (Math.abs(dx) < 16) return [[x, y]];
  const a: [number, number][] = []; if (Math.abs(p.y - lane) > 1) a.push([p.x + s * 7, lane]); if (Math.abs(y - lane) > 1) a.push([x - s * 7, lane]); a.push([x, y]); return a;
}
function toSpot(w: World, d: Deck, p: DeckPlane, i: number, delay = 0) { const q = i >= 1000 ? d.spec.helo[i - 1000] : layout(d)[i]; p.spot = i; p.track = -1; p.goal = 'spot'; p.st = 'move'; p.path = route(d, p, q.x, q.y); p.r1 = q.r; p.until = w.t + delay; p.seq = d.next++; p.running = false; if (p.v > 0) p.v = 0; }
function toTrack(w: World, d: Deck, p: DeckPlane, k: number) { p.spot = -1; if (isHelo(p)) { p.st = 'spread'; p.until = w.t + 16; p.folded = false; p.running = true; return; } const t = d.spec.launch[k]; p.cross = p.path0 = undefined; p.track = k; p.goal = 'launch'; p.st = 'move'; p.path = route(d, p, t.x, t.y); p.r1 = t.r; p.until = w.t; p.seq = d.next++; p.running = true; }
function toLift(w: World, d: Deck, p: DeckPlane, i: number) { const l = d.spec.lifts[i], below = p.low > 0.5; d.lifts[i].who = p.id; p.lift = i; p.spot = -1; p.slot = -1; p.goal = 'lift'; p.st = 'move'; p.path = route(d, p, l.x, l.y, below); p.r1 = Math.abs(l.y) > 15 ? (below ? p.r : Math.PI / 2 * Math.sign(-l.y)) : 0; p.until = w.t; p.seq = d.next++; p.running = false; p.folded = true; }
const freeSpot = (d: Deck, p: DeckPlane) => {
  const used = new Set(d.planes.map((q) => q.spot)); if (isHelo(p)) { const i = d.spec.helo.findIndex((_, k) => !used.has(1000 + k)); return i < 0 ? -1 : 1000 + i; } const L = layout(d); let b = -1, bs = -1e9;
  // Fill from the far end, so that nobody has to pass a parked aircraft.
  L.forEach((q, i) => { if (used.has(i)) return; const s = (q.t === p.type ? 40 : 0) + (d.spec.fwd ? (d.mode === 'fwd' ? q.x : -q.x) : -Math.abs(q.x - p.x)); if (s > bs) { bs = s; b = i; } }); return b;
};
/** A lift that is free and in nobody's way. */
function freeLift(d: Deck, busyRun: boolean, landing: boolean, x: number): number {
  let b = -1, bd = 1e9; d.spec.lifts.forEach((l, i) => { if (d.lifts[i].who >= 0 || d.planes.some((p) => p.st === 'spot' && onDeck(p) && liftGap(d, i, p, 4))) return; const inRun = busyRun && d.spec.launch.some((t) => { const q = offTrack(t, l.x, l.y); return q.a > 3 && q.a < t.run && q.o < 12; }), q = offTrack(d.spec.land, l.x, l.y); if (inRun || (landing && q.o < 12 && q.a < d.spec.land.run + 20)) return; const s = Math.abs(l.x - x); if (s < bd) { bd = s; b = i; } }); return b;
}

/** Once a second: who goes where. */
export function deckTick(w: World, s: Ship, held: (type: string) => boolean) {
  const d = s.deck!, mine = w.flights.filter((f) => f.home === s.id && f.left > 0), open = mine.filter((f) => !held(f.type) && w.t >= f.t0 + (f.prep ?? 0)), byId = new Map(mine.map((f) => [f.id, f]));
  // Losses, transfers and visitors: keep the aircraft here equal to the ship's own count.
  for (const g of s.air) { const want = g.ready + g.turn.length + mine.reduce((a, f) => a + (f.type === g.type ? f.left : 0), 0), l = d.planes.filter((p) => p.type === g.type); for (let i = l.length; i < want; i++) { const p = fresh(g.type); d.planes.push(p); stow(d, p); } for (let i = l.length; i > want; i--) { const p = l.find((q) => q.st === 'hangar' && q.flight < 0) ?? l.find((q) => q.st === 'spot' && q.flight < 0); if (!p) break; l.splice(l.indexOf(p), 1); d.planes.splice(d.planes.indexOf(p), 1); } }
  const near = w.planes.filter((p) => !p.dead && p.side === s.side && p.mode === 'land' && p.type.kind !== 'helo' && p.flight.home === s.id && Math.hypot(p.x - s.x, p.y - s.y) < 32000), landing = near.length > 0 || d.planes.some((p) => p.st === 'trap'), low = near.some((p) => p.fuel < 700), rolling = d.planes.some((p) => p.track >= 0);
  if (landing) d.idle = w.t; if (!landing || d.mode === 'fwd') d.wait = w.t; const fixed = open.filter((f) => PLANES[f.type].kind !== 'helo');
  // Straight decks can either launch or land, never both: the whole park is pushed to the other end first.
  if (d.spec.fwd) {
    const want = d.mode === 'aft' ? (landing && (!fixed.length || low || w.t - d.wait > 420) ? 'fwd' : 'aft') : !landing && w.t - d.idle > (fixed.length ? 12 : 90) ? 'aft' : 'fwd';
    if (want !== d.mode && !d.planes.some((p) => p.st === 'roll')) { d.mode = want; const L = layout(d), k = want === 'fwd' ? -1 : 1, l = d.planes.filter((p) => onDeck(p) && p.goal !== 'lift' && p.st !== 'lift').sort((a, b) => (a.x - b.x) * k), o = L.map((_, i) => i).sort((a, b) => (L[a].x - L[b].x) * k); for (const p of l) { p.spot = -1; p.flight = -1; } l.forEach((p, i) => { if (i < o.length) toSpot(w, d, p, o[i], i * 2.2); }); }
  }
  for (const p of d.planes) {
    if (p.flight >= 0 && !byId.has(p.flight) && p.st !== 'roll') { p.flight = -1; if (p.goal === 'launch' || p.st === 'ready' || p.st === 'spread') { p.track = -1; if (isHelo(p)) { p.st = 'spot'; p.goal = 'spot'; p.running = false; p.folded = true; p.spot = d.spec.helo.findIndex((q) => Math.hypot(q.x - p.x, q.y - p.y) < 4) + 1000; } else { const i = freeSpot(d, p); if (i >= 0) toSpot(w, d, p, i); else p.st = 'spot'; } } }
    // Nowhere to park: strike it down to the hangar.
    if (onDeck(p) && p.st === 'spot' && p.spot < 0 && p.flight < 0) { const i = freeSpot(d, p); if (i >= 0) toSpot(w, d, p, i); else { const l = freeLift(d, false, false, p.x); if (l >= 0) toLift(w, d, p, l); } }
  }
  const settled = !d.planes.some((p) => p.st === 'move' && p.goal === 'spot');
  if (!d.spec.fwd || d.mode === 'aft') for (const f of open) {
    const helo = PLANES[f.type].kind === 'helo'; let n = d.planes.filter((p) => p.flight === f.id).length; if (!helo && d.planes.filter((p) => p.flight >= 0 && !isHelo(p)).length >= d.spec.launch.length * 2 + 2) break;
    if (n >= Math.min(f.left, helo ? 2 : 6)) continue; const can = d.planes.filter((p) => p.type === f.type && p.flight < 0 && p.busy <= w.t), up = can.filter((p) => p.st === 'spot' && p.spot >= 0), blocked = (p: DeckPlane) => !d.spec.aisle && d.planes.some((q) => q !== p && q.st === 'spot' && onDeck(q) && q.x > p.x + 5 && Math.abs(q.y - p.y) < 9);
    let p = up.filter((q) => !blocked(q)).sort((a, b) => Number(b.alert) - Number(a.alert) || Math.abs(a.x - d.spec.launch[0].x) - Math.abs(b.x - d.spec.launch[0].x))[0]; const below = can.find((q) => q.st === 'hangar');
    if (!helo && !settled && d.spec.fwd) continue;
    if (p) { p.flight = f.id; p.alert = false; const k = helo ? -1 : track(d, landing); if (!helo && k < 0) { p.flight = -1; break; } toTrack(w, d, p, k); n++; }
    else if (below) { const l = freeLift(d, fixed.length > 0, landing && !d.spec.fwd, d.spec.launch[0].x); if (l >= 0) { p = below; p.flight = f.id; toLift(w, d, p, l); } }
    else if (up.length && !rolling) { p = up[0]; const k = track(d, landing); if (k >= 0) { p.flight = f.id; toTrack(w, d, p, k); } }
  }
  // Ready aircraft: crews strapped in, engines warm.
  const al = d.planes.filter((p) => p.alert); if (al.length > s.std.alert) al[0].alert = false; else if (al.length < s.std.alert) { const p = d.planes.filter((q) => q.st === 'spot' && q.flight < 0 && !q.alert && q.busy <= w.t && PLANES[q.type].loads.some((l) => l.role === 'cap')).sort((a, b) => b.x - a.x)[0]; if (p) p.alert = true; }
  // Quiet moments: bring aircraft up to fill the gaps left by those that flew, keeping room for the ones still up.
  if (!fixed.length && !landing && settled && d.mode === 'aft' && w.tick % 40 === 0) { const up = w.planes.filter((p) => p.flight.home === s.id && p.type.kind !== 'helo').length, n = d.planes.filter((p) => p.low < 1 && !isHelo(p)).length; if (n + up < d.spec.park.length) { const used = new Set(d.planes.map((p) => p.spot)), i = d.spec.park.findIndex((q, k) => !used.has(k) && d.planes.some((p) => p.st === 'hangar' && p.type === q.t)), p = i < 0 ? undefined : d.planes.find((q) => q.st === 'hangar' && q.type === d.spec.park[i].t), l = p ? freeLift(d, false, false, d.spec.park[i].x) : -1; if (p && l >= 0) { toLift(w, d, p, l); } } }
}
/** The emptiest launch track. Waist catapults are out of use while aircraft land. */
function track(d: Deck, landing: boolean, most = 3) { let b = -1, bn = most; d.spec.launch.forEach((t, i) => { if (t.waist && landing) return; const n = d.planes.filter((p) => p.track === i && p.st !== 'roll').length; if (n < bn) { bn = n; b = i; } }); return b; }

/** Every step: move them. `fly` puts an aircraft into the air at the end of its run. */
export function deckStep(w: World, s: Ship, held: (type: string) => boolean, fly: (f: Flight, p: DeckPlane) => void) {
  const d = s.deck!; let gone = false;
  d.lifts.forEach((l, i) => {
    if (l.who < 0) { l.low = Math.max(0, l.low - DT / 9); return; } const p = d.planes.find((q) => q.id === l.who); if (!p) { l.who = -1; return; } if (p.st === 'lift') { const to = p.goal === 'hangar' ? 1 : 0; l.low = to ? Math.min(1, l.low + DT / 9) : Math.max(0, l.low - DT / 9); p.low = l.low; return; }
    if (p.goal === 'lift') { const wait = p.low > 0.5 && !p.path.length, foul = d.planes.some((q) => q !== p && onDeck(q) && liftGap(d, i, q, 5)) || d.planes.some((q) => q.st === 'roll'); if (wait && !(foul && l.low < 0.02)) l.low = Math.min(1, l.low + DT / 9); else if (!wait) l.low = p.low > 0.5 ? l.low : Math.max(0, l.low - DT / 9); } else if (!liftGap(d, i, p, 6)) l.who = -1;
  });
  for (const p of d.planes) {
    if (p.st === 'spot' || p.st === 'hangar') continue;
    if (p.st === 'move') { move(w, d, p); continue; }
    if (p.st === 'lift') { if (p.goal === 'hangar' ? p.low < 1 : p.low > 0) continue; if (p.goal === 'hangar') { p.slot = freeSlot(d); const q = slotAt(d.spec.hangar, p.slot); p.path = route(d, p, q.x, q.y, true); p.r1 = q.r; p.st = 'move'; p.until = w.t; p.seq = d.next++; } else arrive(w, s, d, p); continue; }
    if (p.st === 'spread') { if (w.t < p.until) continue; p.folded = false; p.st = 'ready'; }
    if (p.st === 'ready') { const f = w.flights.find((q) => q.id === p.flight); if (!f || w.t < s.nextLaunch || held(p.type) || (!isHelo(p) && !canRoll(d, p)) || (p.track >= 0 && d.spec.launch[p.track].waist && !canLandLine(d, p))) continue; s.nextLaunch = w.t + (isHelo(p) ? 25 : PLANES[p.type].kind === 'prop' ? 14 : 11); if (isHelo(p)) { fly(f, p); p.id = -1; gone = true; continue; } p.st = 'roll'; p.v = 0; p.until = w.t; }
    if (p.st === 'roll') { const t = d.spec.launch[p.track], jet = PLANES[p.type].kind === 'jet', end = jet ? 72 : 33; p.v = Math.min(end, p.v + ((end * end) / (2 * (t.run - 4))) * DT); p.x += Math.cos(t.r) * p.v * DT; p.y += Math.sin(t.r) * p.v * DT; if (offTrack(t, p.x, p.y).a >= t.run - 4) { const f = w.flights.find((q) => q.id === p.flight); if (f && f.left > 0) fly(f, p); p.id = -1; gone = true; } continue; }
    if (p.st === 'trap') {
      const t = isHelo(p) ? null : d.spec.land; if (p.h > 0 || p.path.length) { const [x, y] = p.path[0], dx = x - p.x, dy = y - p.y, q = Math.hypot(dx, dy), k = p.v * DT; if (q <= k) { p.x = x; p.y = y; p.h = 0; p.path = []; p.until = w.t + 6; } else { p.h *= 1 - k / q; p.x += (dx / q) * k; p.y += (dy / q) * k; p.r += wrap(p.r1 - p.r) * Math.min(1, DT * 1.5); } continue; }
      p.r = p.r1; if (t && p.v > 0) { p.v = Math.max(0, p.v - (p.until1 ?? 12) * DT); p.x += Math.cos(t.r) * p.v * DT; p.y += Math.sin(t.r) * p.v * DT; if (p.v > 0) continue; p.until = w.t + 3.5; } if (w.t < p.until) continue; p.v = 0; p.folded = true; p.running = false; const i = isHelo(p) ? p.spot : freeSpot(d, p); if (isHelo(p) && i >= 0) { p.st = 'spot'; p.goal = 'spot'; } else if (i >= 0) toSpot(w, d, p, i); else { p.st = 'spot'; p.goal = 'spot'; p.spot = -1; }
    }
  }
  if (gone) d.planes = d.planes.filter((p) => p.id >= 0);
}
const canLandLine = (d: Deck, p: DeckPlane) => !d.planes.some((q) => q !== p && q.st === 'trap');

function move(w: World, d: Deck, p: DeckPlane) {
  if (w.t < p.until) return; const below = p.low > 0.5, top = below ? 2.6 : p.running ? 6 : 4.5;
  if (!p.path.length) {
    const e = wrap(p.r1 - p.r); if (Math.abs(e) > 0.02) { p.r += clamp(e, -0.7 * DT, 0.7 * DT); return; } p.r = p.r1;
    if (p.goal === 'spot') { p.st = 'spot'; p.v = 0; } else if (p.goal === 'launch') { p.st = 'spread'; p.until = w.t + 4; } else if (p.goal === 'hangar') { p.st = 'hangar'; p.v = 0; }
    else if (p.goal === 'lift') { const l = d.lifts[p.lift]; if (below ? l.low >= 1 : l.low <= 0.01) { p.goal = below ? 'spot' : 'hangar'; p.st = 'lift'; if (!below) { p.x = d.spec.lifts[p.lift].x; p.y = d.spec.lifts[p.lift].y; } } } return;
  }
  const [x, y] = p.path[0], dx = x - p.x, dy = y - p.y, q = Math.hypot(dx, dy), a = Math.atan2(dy, dx), back = Math.abs(wrap(a - p.r)) > 1.9 && !p.running, e = wrap(a + (back ? Math.PI : 0) - p.r); p.r += clamp(e, -0.8 * DT, 0.8 * DT);
  // Wait for whoever is in front, and for an open lift.
  const cx = dx / (q || 1), cy = dy / (q || 1); let stop = Math.abs(e) > 0.6 && q > 2;
  if (!below) { for (const o of d.planes) { if (o === p || !onDeck(o) || (o.st !== 'move' && o.track < 0) || o.st === 'roll') continue; const ex = o.x - p.x, ey = o.y - p.y, f = ex * cx + ey * cy; if (o.st === 'move' && o.seq > p.seq && (!o.path.length || (o.path[0][0] - o.x) * -ex + (o.path[0][1] - o.y) * -ey > 0)) continue; if (f > 0 && f < 13 && Math.abs(-ex * cy + ey * cx) < 6) { stop = true; break; } } d.lifts.forEach((l, i) => { if (l.low > 0.01 && l.who !== p.id && !liftGap(d, i, p, 0) && liftGap(d, i, { x: p.x + cx * 9, y: p.y + cy * 9 }, 2)) stop = true; }); }
  // Aircraft that come at the launch point from ahead need it to themselves.
  if (p.goal === 'launch') { const t = d.spec.launch[p.track], ahead = (o: DeckPlane) => o.cross === true; if (p.cross === undefined) p.cross = offTrack(t, p.x, p.y).a > 6; if (p.cross && !p.path0) { if (d.planes.some((o) => o !== p && o.track === p.track && (o.st === 'roll' || o.st === 'spread' || o.st === 'ready' || !ahead(o) || o.path0))) stop = true; else p.path0 = true; } else if (!p.cross && q < 30 && p.path.length === 1 && d.planes.some((o) => o !== p && o.track === p.track && o.st === 'move' && o.path0)) stop = true; }
  else if (p.goal === 'spot' && !below && d.spec.fwd && d.mode === 'aft' && p.x > d.spec.launch[0].x + 6 && d.lifts.some((l, i) => l.who === p.id && liftGap(d, i, p)) && d.planes.some((o) => o.track >= 0)) stop = true;
  p.v = stop ? 0 : Math.min(top, p.v + 1.5 * DT); const k = p.v * DT; if (q <= k + 0.02) { p.x = x; p.y = y; p.path.shift(); } else { p.x += cx * k; p.y += cy * k; }
}
/** Off the lift onto the flight deck. */
function arrive(w: World, s: Ship, d: Deck, p: DeckPlane) {
  p.low = 0; const landing = w.planes.some((q) => q.mode === 'land' && q.flight.home === s.id); if (p.flight >= 0 && !(d.spec.fwd && d.mode === 'fwd')) { if (isHelo(p)) { const i = freeSpot(d, p); if (i >= 0) { p.flight = -1; toSpot(w, d, p, i); return; } } else { const k = track(d, landing, 99); if (k >= 0) { toTrack(w, d, p, k); return; } } }
  p.flight = -1; const i = freeSpot(d, p); if (i >= 0) toSpot(w, d, p, i); else { p.goal = 'hangar'; p.st = 'lift'; }
}
/** An aircraft crossing the stern: it finishes its landing as part of the deck. */
export function trap(w: World, s: Ship, p: Plane, g: AirGroup, turn: number) {
  const d = s.deck!, sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), dx = p.x - s.x, dy = p.y - s.y, q = fresh(p.type.id), helo = p.type.kind === 'helo', t = d.spec.land; q.x = dx * sn + dy * cs; q.y = -dx * cs + dy * sn; q.r = wrap(s.hdg - p.hdg); q.low = 0; q.folded = false; q.running = true; q.st = 'trap'; q.busy = turn; q.h = Math.max(1, p.z - d.spec.z); g.turn.push(turn); q.seq = d.next++;
  if (helo) { const i = freeSpot(d, q), h = d.spec.helo[Math.max(0, i - 1000)] ?? d.spec.land; q.spot = i; q.path = [[h.x, h.y]]; q.r1 = h.r; q.v = 11; } else { q.path = [[t.x, t.y]]; q.r1 = t.r; q.v = Math.max(28, p.v - s.spd); q.until1 = (q.v * q.v) / (2 * t.run); }
  d.planes.push(q);
}
