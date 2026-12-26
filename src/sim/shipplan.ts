import { WEDGE } from './wedge.ts';
import { ewFit } from './ewfit.ts';
import type { DeckSpec } from './deck.ts';
import type { Shed } from './sheds.ts';
import { formOf } from './hullform.ts';
import { boxesOf } from './cargo.ts';
import type { CargoPart } from './cargo.ts';
import { airOf, rimAt, specFrom } from './flightdeck.ts';
import type { MountDef, RadarDef, ShipClass, ShipType } from './shipdef.ts';
import { cls, hullAt } from './shipdef.ts';
import { WEAPONS } from './weapons.ts';
import { GEARS } from './gear.ts';
import { bodyOf, nudge, settle } from './sweep.ts';
import './weapons_plan.ts';
import './weapons_unbuilt.ts';
import './weapons_euro.ts';
import './weapons_france.ts';

/* Ships as short plans. A plan says where things are, read off a drawing; the class data and the drawn
   ship both come from it. Positions along the ship are percent of the length from the stern (0) to the
   stem (100). Widths are shares of the beam, sideways positions shares of the half beam. Heights are
   metres. Every part and mount stands on whatever lies under it in the list so far. */

export type BowType = 'plumb' | 'raked' | 'clipper' | 'ram' | 'spoon' | 'bulb';
export type SternType = 'round' | 'cruiser' | 'transom' | 'counter';
export interface Lines {
  /** deck height, pairs of position and metres. The same position twice makes a step in the deck. */ z: number[];
  /** a hull as round as a plate */ disc?: true; /** set of proportions to start from */ form?: 'bb' | 'pre' | 'cr' | 'dd' | 'mod' | 'tub' | /** cargo ship: long straight sides, full ends */ 'box';
  bow?: BowType; /** overhang of the stem at deck level, m; for a ram, how far it stands out ahead of the deck */ rake?: number; stern?: SternType; /** overhang of the stern, m */ over?: number;
  /** shares of the length over which bow and stern narrow */ ent?: number; run?: number; /** fullness forward: 1.6 fine, 3 bluff */ full?: number; /** stern half-beam at deck and waterline, share of the beam */ sd?: number; sw?: number;
  /** catamaran: width of each hull at the waterline as a share of the half beam, height of the bridging deck's underside above water, m; a third number makes it a SWATH: thickness of the struts over the sunken bodies, as a share of the hull's width */ twin?: [number, number, number?];
  /** trimaran: width of the middle hull at the waterline as a share of the beam, height of the underside of the wide deck above water, the side hulls from and to in %, their width in m */ tri?: [number, number, number, number, number]; /** sides and side hulls of the Independence class, from sim/wedge.ts */ wedge?: 1;
  /** how far the topsides lean in amidships, share of the half beam */ tumble?: number; /** how much finer the waterline is than the deck forward, below 1 */ flare?: number; /** planked deck, or not */ plank?: boolean; /** portholes in rows along the side */ ports?: number;
}
export interface HouseOpt { /** drawn by hull_wedge.ts */ own?: 1; /** bridges: height of the roof above water, read from the drawing; the levels share it out */ top?: number; /** sideways position, both sides */ y?: number; /** one side only: 1 port, -1 starboard */ side?: 1 | -1; /** width at the fore end, if different */ w1?: number; /** rounded front, and back */ r?: 1 | 2; /** corner cut, m */ ch?: number; /** walls lean in, out when negative, m */ lean?: number; /** foot of the walls, metres above water, if not the deck below */ z?: number; /** windows round the top; 2 for the tall panes of a big carrier's bridge */ glass?: 1 | 2; /** planked or bare roof, solid bulwark, open rail or none */ deck?: 1; rail?: 0 | 1 | 2 }
export type BridgeStyle = /** old flying bridge: chart house and wings on stanchions */ 'fly' | 'open' | 'step' | 'slab' | 'us' | 'usdd' | 'ijn' | 'pagoda' | 'tower' | 'turm' | 'it' | 'fr' | 'late' | 'mod';
export interface FunnelOpt { rake?: number; cap?: 'flat' | 'band' | 'cowl' | 'slant' | 'clinker' | 'hood' | /** square casing with louvres and stub pipes, from the 1970s on */ 'box' | /** closed streamlined casing that carries a mast, smoke pipes leaning out aft */ 'mack'; /** pair abreast */ y?: number; /** one of the pair only: 1 port, -1 starboard */ side?: 1 | -1; /** Japanese carriers: comes out of the side at the height of the funnel and bends down to a mouth at this height, `y` outboard */ down?: number; /** leans outboard, degrees */ tilt?: number; /** height of the casing at the foot, m */ base?: number; /** positions of further uptakes trunked into it */ to?: number[]; /** painted bands: colour */ band?: number; /** colour of the casing, if not that of the houses */ col?: number }
export type MastStyle = 'pole' | 'tripod' | 'cage' | 'lattice' | 'fight' | 'tower' | 'mack' | 'rig';
export interface MastOpt { /** crosstrees, pairs of height and half length */ yards?: number[]; /** height of the platform or top */ at?: number; /** legs of a tripod spread aft (positive) or forward, m */ legs?: number; /** size of the top, m; 0 leaves it off, and the legs just end there */ r?: number; rake?: number; y?: number; gaff?: number; /** lattice: top as a share of the foot, 0.38 if absent */ k?: number; /** brackets for radars ahead of the mast (behind it when negative): pairs of height above water and reach, m */ arms?: number[]; /** bowsprit of a rigged ship: length beyond the stem, m */ sprit?: number; /** rigged with a gaff sail only, no yards, as in a schooner */ fore?: 1; /** tower: painted black from this height up, against funnel smoke */ black?: number; /** tower or pole: platforms, four numbers each: height above water, from and to along the ship from the mast, half width, m */ decks?: number[]; /** aerial booms stayed from the masthead, four numbers each: from and to along the ship from the mast, and the height of both ends above water, m */ booms?: number[]; /** how far to port each boom stands, if not at the mast, m */ boomY?: number[] }
export type Part =
  | ['h', number, number, number, number, HouseOpt?] // house: from, to, width, height
  | ['b', number, number, number, BridgeStyle, number, HouseOpt?] // bridge: from, to, width, style, levels
  | ['f', number, number, number, number, FunnelOpt?] // funnel: position, top above water, length m, width m
  | ['m', number, number, MastStyle, MastOpt?] // mast: position, top above water
  | ['g', string, number | number[], number?, number?, number?, (1 | -1)?] // gear by id: position, side, height of its stand (above 4: on a mast, this high above the water), face in degrees, one side only
  | ['o', number[], number, number?, number?, (1 | -1)?] // boats: positions, side, length m, height above what is below, one side only
  | ['k', number, number, number, number, number?] // crane or derrick: position, side, height m, reach in percent of length, side of the tip
  | ['c', number, number, number, number] // catapult: position, side, length m, degrees to port of the bow
  | ['l', number[], number, number?] // searchlights
  | ['v', number[], number, number?] // ventilator cowls: positions, side, radius m
  | ['t', number | number[], number, number, number] // round platform: position, side, radius m, height m
  | ['r', number[], number] // rafts
  | ['w', number, number?] // breakwater: position, height
  | ['p', number, number?] // helicopter deck: middle of the circle, radius m
  | ['x', number, number, number, number] // paddle wheels: position, radius m, distance of the outer side from the middle line m, length of the guard deck m
  | ['d', number, number, number, number, number[]?] // opening in the ship's side: from, to, foot and top above water, boats in it at these positions
  | ['y', number, number, number, number, (1 | -1)?] // replenishment rig: position, height of the posts and of the ends of the arms above water, reach of the arms fore and aft m, one of the two only
  | ['+', number, number, number] // red cross on the ship's side: middle, height above water, size m
  | CargoPart // fittings of merchant and supply ships, see cargo.ts
  | ['n', number, number]; // torpedo net booms, from, to
export interface MOpt { /** height above water, m */ z?: number; face?: number; arc?: number; b?: string; /** one side only: 1 port, -1 starboard */ side?: 1 | -1; stow?: number; rounds?: number; /** both sides fire as one battery */ one?: 1 }
/** weapon, position or positions, side (0 on the centre line, otherwise a pair), height of its stand, extras */
export type MountPlan = [string, number | number[], number?, (number | number[])?, MOpt?];
/** Flight deck of an aircraft carrier. Positions in % from the stern; everything sideways in METRES from the centre line, port positive; heights above water. */
export interface FlightDeck {
  z: number; /** edge of the deck from its after to its forward end: position, metres out, position, metres out ... `star` when the starboard side differs */ port: number[]; star?: number[];
  /** from, to, half width, height of its floor */ hangar: [number, number, number, number]; /** space forward of it for other machines: to, half width */ annex?: [number, number]; /** open: roller doors on the main deck. shut: plated, with small openings. hull: the ship's side itself reaches up to the flight deck. frame: no walls, only trestles and braces */ sides?: 'open' | 'shut' | 'hull' | 'frame';
  /** middle, metres to port, length, width. One that lies beyond the edge is a deck-edge lift. Fifth: the inner fore corner is cut off over this length */ lifts: [number, number, number, number, number?][];
  /** metres to port of the middle line of the island (starboard is negative), and its parts: as those of a hull, but half widths and sideways distances in metres from that line */ isle?: [number, Part[]];
  /** angled deck: middle of the landing area where aircraft cross the stern, metres to port there, and its angle in degrees */ angle?: [number, number, number]; /** wires on an angled deck: how many (4), or where each crosses the landing line, % from the stern; `ropes` are drawn across a straight one at these positions */ wires?: number | number[]; ropes?: number[];
  /** steam catapults: shuttle at the start, metres to port, degrees to port. On a straight deck they are only drawn */ cats?: [number, number, number][]; /** catapults without blast deflectors behind them: small carriers, and most others before the middle of the 1950s */ bare?: 1;
  /** arms at the bow that catch the bridles after a launch, metres beyond the edge */ catch?: number; /** closed galleries under the overhang between the lifts: from, to, side, height of the foot above water */ spon?: [number, number, 1 | -1, number][];
  /** platforms for guns outboard of the edge: from, to, side (0 both), width, how far below the deck */ gal?: [number, number, 1 | -1 | 0, number, number?][];
  /** where the take-off run starts on a straight deck */ go?: number; /** most aircraft parked on deck (big angled decks 45, others 24, straight 30) */ park?: number; /** painted runs to the ski jump of a ship whose own rules use catapults: where each starts, % of the length and m to port */ runs?: [number, number][]; /** height at which plating begins to spread out to an overhanging edge */ flare?: number; /** the quarterdeck lies open under the flight deck as far as this position */ open?: number; /** openings in the ship's side, for boats and capstans: from, to, foot above water, height, side (0 both), 1 with a boat in it */ bays?: [number, number, number, number, (1 | -1 | 0)?, (0 | 1)?][]; /** ski jump: from, to, height of the lip, its starboard and port edges in metres to port of the middle */ ramp?: [number, number, number, number, number];
  /** colour of the deck, and what it is made of */ col?: number; stuff?: 'wood' | 'steel' | 'teak'; /** number painted on it; 'R/R09' paints R on the deck and R09 on the island */ num?: string; marks?: 'usa' | 'usa50' | 'britain' | 'japan' | 'plain' | /** jump jets: a runway along the port side and numbered helicopter spots */ 'jump';
  /** anything the rules of sim/deck.ts get wrong */ spec?: Partial<DeckSpec>;
}
/** Hull number: middle in % from the stern, height of its middle above water and of the figures, m; height on the quarter, 0 for none there. Whatever is left out follows the custom of the navy and the year. */
export interface NumOpt { x?: number; z?: number; h?: number; ink?: 'white' | 'black' | 'red' | 'grey'; shadow?: 0 | 1; stern?: number }
export interface Plan {
  id: string; name: string; cls: string; nation: ShipClass['nation']; type: ShipType; role?: string; /** one version of a class built or refitted in several: id of the family's first version, what this one is called ("Flight IIA"), and how it differs. The first version names itself. */ batch?: [string, string, string]; year: number; blurb: string; /** key of a paint scheme, if not the nation's */ paint?: string; /** hull colour */ side?: number;
  dim: [number, number, number]; /** standard and full displacement, t */ t: [number, number]; kts: number; power: string; crew?: number; range?: string; /** belt, deck, turret face, mm; share of a torpedo hit the side protection takes */ arm?: [number, number, number, number?];
  hull: Lines; parts: Part[]; guns: MountPlan[]; labels?: Record<string, string>; /** no scuttles in the houses, as on ships since the 1980s */ smooth?: 1; /** broadside guns behind curved shields that lie in the side and wear its colour, instead of standing out on brackets */ flush?: 1; /** where the ensign flies: position, height above water */ flag?: [number, number]; /** hull number or pennant as painted on the bow */ num?: string | [string, NumOpt];
  /** aircraft carriers: the flight deck, and the air group as type and number. 'f4|f14' stands for the first of these types that the game has */ fd?: FlightDeck; air?: [string, number][]; /** hangar of an escort, where the house forward of the landing spot does not say it all */ shed?: Partial<Shed>;
  /** colours of the decks, the boot topping and the bottom, if not the usual ones */ coat?: [number, number?, number?];
  /** goes under water: how deep, m, and how fast there, kts */ dive?: [number, number];
  /** anything the rules get wrong */ fix?: Partial<Omit<ShipClass, 'mounts' | 'batteries' | 'id'>>;
}

// ---- hull lines
const FORMS = {
  bb: { ent: 0.42, run: 0.32, full: 2.2, sd: 0.3, sw: 0.1, flare: 0.8 }, pre: { ent: 0.38, run: 0.36, full: 2.1, sd: 0.2, sw: 0.06, flare: 0.95 }, cr: { ent: 0.52, run: 0.36, full: 1.95, sd: 0.34, sw: 0.14, flare: 0.72 },
  dd: { ent: 0.56, run: 0.4, full: 1.9, sd: 0.5, sw: 0.36, flare: 0.72 }, mod: { ent: 0.52, run: 0.3, full: 2.1, sd: 0.72, sw: 0.6, flare: 0.6 }, tub: { ent: 0.36, run: 0.34, full: 2.4, sd: 0.4, sw: 0.12, flare: 0.8 }, box: { ent: 0.24, run: 0.28, full: 2.1, sd: 0.8, sw: 0.12, flare: 0.85 },
};
const FORM_OF: Partial<Record<ShipType, keyof typeof FORMS>> = { BB: 'bb', CV: 'bb', CA: 'cr', CL: 'cr', CG: 'mod', DD: 'dd', PG: 'dd', PT: 'dd' };
/** The plan's hull proportions with the gaps filled in. */
export function linesOf(p: Plan) {
  const h = p.hull, f = h.form ?? (p.year < 1906 && p.type !== 'DD' ? 'pre' : p.year > 1955 && p.type !== 'CV' ? 'mod' : FORM_OF[p.type] ?? 'cr'), old = p.year < 1906;
  const bow = h.bow ?? (old && p.type !== 'DD' ? 'ram' : p.year < 1922 ? 'plumb' : 'raked'), stern = h.stern ?? (f === 'mod' || (f === 'dd' && p.year > 1935) ? 'transom' : old ? 'counter' : 'cruiser');
  // A square stern carries most of its width down to the water, and a cruiser stern on a full hull a good part of it; only a counter hangs far out over the sea.
  const F = FORMS[f], sd = h.sd ?? F.sd, sw = Math.max(F.sw, stern === 'transom' ? sd * 0.72 : stern === 'cruiser' && f === 'box' ? sd * 0.42 : 0);
  return { ...F, sw, tumble: 0, plank: p.type === 'BB' || p.type === 'CA' || (old && p.type !== 'DD'), ports: p.dim[0] > 120 ? 2 : 1, ...h, ...(stern === 'transom' && p.year > 1955 && h.sw !== undefined ? { sw: Math.max(h.sw, sd * 0.6) } : {}), form: f, bow, stern, rake: h.rake ?? p.dim[0] * (bow === 'plumb' ? 0.004 : bow === 'ram' ? 0.022 : bow === 'clipper' ? 0.045 : 0.028), over: h.over ?? p.dim[0] * (stern === 'transom' ? 0.008 : stern === 'round' ? 0.012 : 0.022) };
}
/** Deck height at a share of the length. Fair curves between the given points, crisp at steps. `side` picks the fore (1) or after side of a step. */
export function deckZ(z: number[], t: number, side = 1) {
  const n = z.length / 2, X = (i: number) => z[i * 2] / 100, Y = (i: number) => z[i * 2 + 1]; if (n === 1) return Y(0);
  let i = 0; while (i < n - 2 && (t > X(i + 1) || (t === X(i + 1) && side > 0) || X(i + 1) === X(i))) i++; const a = X(i), b = X(i + 1), d = b - a; if (d <= 0) return Y(side > 0 ? i + 1 : i);
  const f = Math.max(0, Math.min(1, (t - a) / d)), sl = (Y(i + 1) - Y(i)) / d, m0 = i > 0 && X(i - 1) < a ? ((Y(i) - Y(i - 1)) / (a - X(i - 1)) + sl) / 2 : sl * (i ? 1 : 0.6), m1 = i < n - 2 && X(i + 2) > b ? ((Y(i + 2) - Y(i + 1)) / (X(i + 2) - b) + sl) / 2 : sl * 1.4;
  const lim = (m: number) => (m * sl <= 0 ? 0 : Math.sign(sl) * Math.min(Math.abs(m), Math.abs(sl) * 2.6)), q = f * f, c = q * f; return (2 * c - 3 * q + 1) * Y(i) + (c - 2 * q + f) * d * lim(m0) + (3 * q - 2 * c) * Y(i + 1) + (c - q) * d * lim(m1);
}
export const stepsOf = (z: number[]) => { const r: number[] = []; for (let i = 2; i < z.length; i += 2) if (z[i] === z[i - 2]) r.push(z[i] / 100); return r; };
/** Deck and waterline of the ship as she floats at her book tonnage. */
export const stations = (p: Plan) => stationsAt(p, formOf(p).s);
/** The same for a given fullness, -1 to 1: ends of the waterline drawn in on a fine hull, filled out on a full one. */
export function stationsAt(p: Plan, full: number): number[][] {
  if (p.hull.wedge) return WEDGE.map(([t, d, z, k]) => [t, (d * 2) / 31.6, t < 0.55 ? 0.98 : (k * 1.8) / 31.6, z]);
  const o = linesOf(p), nose = /* big cargo ships are round at the bow */ o.form === 'box' && o.bow === 'bulb' ? 0.62 : 1, ts = [0, 0.004, 0.012, 0.025, 0.045, 0.07, 0.1, 0.14, 0.18, 0.23, 0.28, 0.34, 0.4, 0.46, 0.52, 0.58, 0.63, 0.68, 0.73, 0.775, 0.815, 0.85, 0.88, 0.91, 0.935, 0.955, 0.972, 0.985, 0.994, 1], E = 0.0004, st = stepsOf(o.z);
  const all = [...ts.filter((t) => !st.some((s) => Math.abs(s - t) < 0.004)).map((t): [number, number] => [t, 1]), ...st.flatMap((s): [number, number][] => [[s - E, -1], [s + E, 1]])].sort((a, b) => a[0] - b[0]);
  return all.map(([t, k]) => {
    if (o.disc) { const r = Math.max(0.012, 2 * Math.sqrt(Math.max(0, t * (1 - t)))); return [t, r, r * 0.985, deckZ(o.z, t, k)]; }
    const s = st.find((q) => Math.abs(q - t) < E * 1.5), aft = t < o.run ? Math.pow(Math.sin((t / o.run) * Math.PI / 2), o.sd > 0.5 ? 1.1 : 0.85) : 1, u = t > 1 - o.ent ? (t - 1 + o.ent) / o.ent : 0, end = o.stern === 'transom' ? 1 : Math.min(1, Math.sqrt(Math.max(0, 1 - Math.pow(1 - Math.min(1, t / 0.035), 2))) + 0.03);
    const mid = 1 - o.tumble * Math.min(1, Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 0.04) / 0.92))) * 1.6), d = (o.sd + (1 - o.sd) * aft) * Math.pow(1 - Math.pow(u, o.full), nose) * mid * end, w = (o.sw + (1 - o.sw) * aft) * Math.pow(1 - Math.pow(u, o.full * o.flare), nose) * (o.stern === 'transom' ? 1 : Math.min(1, t / 0.03));
    const W = Math.pow(Math.max(0, w), 1 / (1 + (full > 0 ? 0.8 : 0.42) * full));
    return [t, Math.max(0.012, d), full > 0 ? Math.max(0, w, Math.min(W, d)) : W, deckZ(o.z, s ?? t, k)];
  });
}

// ---- solids: what the parts stand on, and what blocks a gun
export interface Solid { x0: number; x1: number; /** half widths aft and forward */ h0: number; h1: number; y: number; z0: number; z1: number; /** round: radius along the ship */ round?: boolean; /** flight deck or gallery */ fd?: true; /** on the island */ isle?: boolean; part: number; /** too light to stand on */ thin?: boolean; glass?: boolean; style?: BridgeStyle; level?: number; /** recesses cut out for the mounts beside it: middle and radius */ bites?: [number, number, number][] }
export const at = (p: Plan, x: number) => (x / 100 - 0.5) * p.dim[0];
const inside = (s: Solid, x: number, y: number, m = 0) => { if (x < s.x0 - m || x > s.x1 + m) return false; if (s.bites?.some(([bx, by, r]) => Math.hypot(x - bx, y - by) < r - m)) return false; const f = (x - s.x0) / (s.x1 - s.x0 || 1), c = (s.x0 + s.x1) / 2, h = s.round ? s.h0 * Math.sqrt(Math.max(0, 1 - ((x - c) / ((s.x1 - s.x0) / 2 + m)) ** 2)) : s.h0 + (s.h1 - s.h0) * Math.max(0, Math.min(1, f)); return Math.abs(y - s.y) <= h + m; };
export class Layout {
  p: Plan; hull: number[][]; solids: Solid[] = []; stub: ShipClass; /** small shifts that let mounts turn, by plan entry */ nudge = new Map<string, [number, number, number]>(); /** what kept a house from being cut back */ held = new Map<string, string>(); /** all parts, those of the island after those of the hull, with the unit of their widths and the line they stand on */ items: { q: Part; U: number; oy: number }[];
  constructor(p: Plan) { this.p = p; this.hull = stations(p); this.stub = { L: p.dim[0], B: p.dim[1], T: p.dim[2], hull: this.hull } as ShipClass; const f = p.fd, B = p.dim[1] / 2; this.items = [...p.parts.map((q) => ({ q, U: B, oy: 0 })), ...(f?.isle?.[1] ?? []).map((q) => ({ q, U: 1, oy: f!.isle![0] }))]; this.items.forEach((q, i) => { if (f && i === p.parts.length) this.flight(f); this.part(q.q, i, q.U, q.oy); }); if (f && !f.isle) this.flight(f); }
  /** The flight deck and its galleries, in slices that follow the edge. */
  private flight(f: FlightDeck) {
    const p = this.p, X = (v: number) => at(p, v), cuts = (a: number, b: number) => { const l = [a, b]; for (const e of [f.port, f.star ?? []]) for (let i = 0; i < e.length; i += 2) { const x = X(e[i]); if (x > a + 0.3 && x < b - 0.3) l.push(x); } l.sort((u, v) => u - v); return l.slice(1).flatMap((v, i) => { const u = l[i], n = Math.max(1, Math.ceil((v - u) / 5)); return v - u < 0.05 ? [] : Array.from({ length: n }, (_, k): [number, number] => [u + ((v - u) * k) / n, u + ((v - u) * (k + 1)) / n]); }); }, o = { part: -1, fd: true as const };
    for (const [a, b] of cuts(X(f.port[0]), X(f.port[f.port.length - 2]))) { const m = (a + b) / 2, l = rimAt(p, m, 1), r = rimAt(p, m, -1); this.solids.push({ x0: a, x1: b, h0: (l + r) / 2, h1: (l + r) / 2, y: (l - r) / 2, z0: f.z - 1, z1: f.z, ...o }); }
    for (const [a, b, side, w, d = 1.2] of f.gal ?? []) for (const s of side ? [side] : [1, -1]) for (const [u, v] of cuts(X(a), X(b))) { const r = rimAt(p, (u + v) / 2, s); this.solids.push({ x0: u, x1: v, h0: w / 2 + 0.3, h1: w / 2 + 0.3, y: s * (r + w / 2 - 0.3), z0: f.z - d - 0.3, z1: f.z - d, ...o }); }
  }
  /** How far out one can stand on this side: the hull, the flight deck or a gallery. */
  reach(x: number, y: number) { let m = this.deck(x).hb; if (this.p.fd) for (const s of this.solids) if (s.fd && x >= s.x0 - 0.6 && x <= s.x1 + 0.6) m = Math.max(m, s.y * Math.sign(y) + s.h0); return m; }
  deck(x: number) { const e = this.p.dim[0] * 0.4999; return hullAt(this.stub, Math.max(-e, Math.min(e, x))); }
  /** Height of the deck or roof at a point. Beyond the ship's side the deck edge counts. */
  top(x: number, y: number, below = 999) { const e = this.deck(x); let z = e.z; if (this.p.fd && Math.abs(y) > e.hb && this.solids.some((s) => s.fd && s.z0 < below && inside(s, x, y))) z = 0; for (const s of this.solids) if (!s.thin && s.z1 > z && s.z0 < below && inside(s, x, y)) z = s.z1; return z; }
  /** Lowest and highest support under a round foot. */
  foot(x: number, y: number, r: number, z: number): [number, number] { let a = 999, b = -999; for (let i = 0; i < 8; i++) { const q = this.top(x + Math.cos(i * 0.7854) * r, y + Math.sin(i * 0.7854) * r, z); a = Math.min(a, q); b = Math.max(b, q); } return [a, b]; }
  private put(x0: number, x1: number, w0: number, w1: number, y: number, h: number, part: number, o: Partial<Solid> & { from?: number } = {}) {
    // A house on the deck never sticks out past the ship's side.
    o.isle = this.oy !== 0; if (!y && !o.round && !o.from) { w0 = Math.min(w0, this.deck(x0).hb - 0.35); w1 = Math.min(w1, this.deck(x1).hb - 0.35); }
    let z0 = o.from ?? 0; if (o.from === undefined) { z0 = 999; const n = Math.max(2, Math.ceil((x1 - x0) / 4)); for (let i = 0; i <= n; i++) { const x = x0 + 0.1 + ((x1 - x0 - 0.2) * i) / n; z0 = Math.min(z0, Math.max(this.top(x, y), this.top(x, y + w0 * 0.6), this.top(x, y - w0 * 0.6))); } }
    // On a sloping deck the wall reaches down to the low end and the roof stays level.
    let hi = z0; if (o.from === undefined) for (let i = 0; i <= 4; i++) hi = Math.max(hi, this.deckLike(x0 + ((x1 - x0) * i) / 4, y, z0)); this.solids.push({ x0, x1, h0: w0, h1: w1, y, z0, z1: hi + h, part, ...o }); return hi + h;
  }
  /** Sheer only: the highest point of the surface that is within a metre and a half of `z`. */
  private deckLike(x: number, y: number, z: number) { const t = this.top(x, y); return t < z + 1.5 ? t : z; }
  private oy = 0;
  private part(q: Part, i: number, B: number, oy: number) {
    this.oy = oy; const p = this.p, X = (v: number) => at(p, v), sides = (y: number, side?: number) => (y ? (side ? [side * y] : [y, -y]) : [0]).map((v) => v * B + oy);
    if (q[0] === 'h') { const [, a, b, w, h, o = {}] = q; for (const y of sides(o.y ?? 0, o.side)) this.put(X(a), X(b), w * B, (o.w1 ?? w) * B, y, h, i, { from: o.z, glass: !!o.glass }); }
    else if (q[0] === 'b') { const [, a, b, w, st, n, o = {}] = q; const ts = bridgeTiers(st, X(a), X(b), w * B, n, p.nation), base = o.z ?? this.top(X((a + b) / 2), oy), f = o.top ? (o.top - base) / ts.reduce((v, t) => v + t.h, 0) : 1; let z = base; ts.forEach((t, k) => { z += t.h * f; this.put(t.x0, t.x1, t.h0, t.h1, oy, t.h * f, i, { glass: t.glass, style: st, level: k, from: k ? this.solids[this.solids.length - 1].z1 : o.z }); if (o.top) this.solids[this.solids.length - 1].z1 = z; }); }
    else if (q[0] === 'f') { const [, a, top, l, w, o = {}] = q; const ys = sides(o.y ?? 0, o.side); if (o.down !== undefined) { const U = p.dim[1] / 2; for (const y of ys) { const hb = Math.min(Math.abs(y) - 0.5, U), z = Math.min(o.down, this.deck(X(a)).z + 0.3); this.solids.push({ x0: X(a) - l / 2, x1: X(a) + l / 2, h0: (Math.abs(y) + w / 2 - hb) / 2, h1: (Math.abs(y) + w / 2 - hb) / 2, y: (Math.sign(y) * (Math.abs(y) + w / 2 + hb)) / 2, z0: z, z1: top, round: true, thin: true, part: i }); } return; } if (o.base) for (const y of ys) this.put(X(a) - l * 0.72, X(a) + l * 0.72, w * 0.8, w * 0.8, y, o.base, i); for (const u of o.to ?? []) this.put(X(u) - l * 0.42, X(u) + l * 0.42, w * 0.46, w * 0.46, oy, (top - this.top(X(u), oy)) * 0.3, i, { round: true, thin: true }); for (const y of ys) { const z = this.top(X(a), y); this.solids.push({ x0: X(a) - l / 2, x1: X(a) + l / 2, h0: w / 2, h1: w / 2, y, z0: z, z1: top, round: true, thin: true, part: i, isle: oy !== 0 }); } }
    else if (q[0] === 'q') for (const s of boxesOf(q, X, B, (x, y) => this.top(x, y))) this.put(s.x0, s.x1, s.w0, s.w1, s.y + oy, s.h, i, { thin: s.thin, glass: s.glass, level: s.level, from: s.from });
    else if (q[0] === 't') { const [, a, y, r, h] = q; for (const u of [a].flat()) for (const v of sides(y)) this.put(X(u) - r, X(u) + r, r, r, v, h, i, { round: true }); }
    else if (q[0] === 'm' && (q[3] === 'tower' || q[3] === 'mack' || q[3] === 'cage')) { const r = q[4]?.r ?? 1.8, z = this.top(X(q[1]), oy); this.solids.push({ x0: X(q[1]) - r, x1: X(q[1]) + r, h0: r * 0.8, h1: r * 0.8, y: oy, isle: oy !== 0, z0: z, z1: q[2], thin: true, round: q[3] !== 'tower', part: i }); }
  }
}
/** Tiers of a bridge, from the deck up, in metres. The drawing adds the character. */
export function bridgeTiers(st: BridgeStyle, x0: number, x1: number, w: number, n: number, nation: string) {
  const r: { x0: number; x1: number; h0: number; h1: number; h: number; glass?: boolean }[] = [], l = x1 - x0, add = (a: number, b: number, h0: number, h1: number, h: number, glass = false) => r.push({ x0: x0 + a * l, x1: x0 + b * l, h0: h0 * w, h1: h1 * w, h, glass });
  for (let i = 0; i < n; i++) {
    const top = i === n - 1, k = n > 1 ? i / (n - 1) : 0;
    switch (st) {
      case 'open': add(0.05 * i, 1 - 0.08 * i, 1 - 0.1 * i, 0.72 - 0.06 * i, top ? 2.3 : 2.4, n > 1 ? i === n - 2 : top); break;
      case 'fly': if (!i) add(0, 1, 1, 0.9, 4.8); break; // drawn in one piece, whatever the number of levels
      case 'slab': add(0.1 * k, 1, 1 - 0.1 * k, 0.94 - 0.06 * k, 2.5, n > 2 ? i === n - 2 : top); break;
      case 'us': add(0.05 * i, 1 - 0.07 * i, 1 - 0.13 * i, 0.8 - 0.1 * i, 2.5, n > 2 ? i === n - 2 : top); break;
      case 'usdd': add(0.04 * i, 1 - 0.05 * i, i ? 0.86 : 1, i ? 0.8 : 0.92, 2.5, top); break;
      case 'ijn': add(0.03 * i, 1 - 0.05 * i, 1 - 0.07 * i, 0.72 - 0.05 * i, 2.35, i > 0 || n === 1); break;
      case 'pagoda': { const j = i * Math.min(1, 5 / Math.max(1, n - 1)); add(0.02 + 0.045 * j + (i % 2 ? 0.06 : 0), 1 - 0.07 * j - (i % 2 ? 0.05 : 0), (1 - 0.09 * j) * (i % 2 ? 0.84 : 1), (0.86 - 0.08 * j) * (i % 2 ? 0.84 : 1), i % 2 ? 1.9 : 2.5, i % 2 === 1); break; }
      case 'tower': add(0.1 * k, 1 - 0.12 * k, 1 - 0.3 * k, 0.8 - 0.3 * k, 2.6, i === n - 2); break;
      case 'turm': case 'it': case 'fr': add(i ? 0.12 : 0, i ? 0.92 - 0.05 * k : 1, i ? 0.72 - 0.16 * k : 1, i ? 0.6 - 0.14 * k : 0.84, 2.6, i === 1 || i === n - 2 || n === 1); break;
      case 'late': add(0.05 * i, 1 - 0.04 * i, 1 - 0.08 * i, 0.94 - 0.08 * i, 2.5, i === n - 2 || (n < 3 && top)); break;
      default: add(0.03 * i, 1 - 0.05 * i, 1 - 0.05 * i, 0.94 - 0.05 * i, 2.6, i === n - 2 || (n < 3 && top));
    }
  }
  void nation; return r;
}

// ---- mounts: seated, faced and given clear arcs
const isCase = (w: string) => /\d[a-z]*c$/.test(w) && WEAPONS[w].kind === 'gun';
/** Gap a gun barrel needs: how high the barrel lies, and how far it reaches. */
const bore = (w: string, z: number) => z + (WEAPONS[w].kind === 'torp' ? 0.9 : Math.max(0.9, WEAPONS[w].size * 0.26));
function blocked(l: Layout, x: number, y: number, z: number, w: string, brg: number, self: Set<Solid>) {
  const a = -brg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), h = bore(w, z);
  for (const q of l.solids) { if (q.z1 < h + 0.15 || q.z0 > h + 1.5 || self.has(q)) continue; let t0 = 0.4, t1 = 90; const hw = Math.max(q.h0, q.h1) * 0.96; for (const [o, d, lo, hi] of [[x, c, q.x0, q.x1], [y, s, q.y - hw, q.y + hw]]) { if (Math.abs(d) < 1e-6) { if (o < lo || o > hi) t1 = -1; continue; } const u = (lo - o) / d, v = (hi - o) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } if (t1 > t0) return true; }
  return false;
}
const small = (w: string) => { const k = WEAPONS[w]; return k.kind === 'gun' && k.cal < 65; };
/** Battery a weapon belongs to when the plan does not say. */
function batteryOf(p: Plan, w: string, big: number) { const k = WEAPONS[w]; if (k.kind === 'torp') return 'torp'; if (k.kind === 'dc') return k.mine ? 'mine' : k.fwd ? 'mort' : 'dc'; if (k.kind === 'msl') return k.role; if (k.rocket) return 'rock'; if (k.cal >= big * 0.98) return 'main'; if (k.cal < 26) return 'aa20'; if (k.cal < 65) return p.year < 1922 ? 'light' : 'aa40'; return k.cal > 65 && k.cal < 90 && big > 100 ? 'light' : 'sec'; }
const LABELS: Record<string, string> = { main: 'Main battery', sec: 'Secondary guns', light: 'Light guns', aa40: 'Heavy automatic guns', aa20: 'Light automatic guns', torp: 'Torpedoes', dc: 'Depth charges', rock: 'Rocket launchers', mort: 'Anti-submarine rockets and mortars', mine: 'Mines', ssm: 'Anti-ship missiles', sam: 'Anti-air missiles', asw: 'Anti-submarine missiles', main2: 'Second main battery' };
/** Mortars that fire up at a steep angle. */
const lobs = (w: string) => /^(squid|limbo|menon)/.test(w);
const boxed0 = (w: string) => { const k = WEAPONS[w]; return k.kind === 'msl' && k.role === 'ssm' && k.launcher === 'box' && !k.train; };
export function mountsOf(l: Layout): MountDef[] {
  const p = l.p, B = p.dim[1] / 2, out: MountDef[] = [], big = Math.max(0, ...p.guns.map(([w]) => { const k = WEAPONS[w]; if (!k) throw new Error(`${p.id}: unknown weapon ${w}`); return k.kind === 'gun' && !k.rocket ? k.cal : 0; }));
  for (const [gi, [w, xs, y = 0, up = 0, o = {}]] of p.guns.entries()) [xs].flat().forEach((px, i) => {
    const from = `${gi}.${i}`, [dx, dy, dz] = l.nudge.get(from) ?? [0, 0, 0], k = WEAPONS[w], x = at(p, px) + dx, hull = k.kind === 'torp' && k.size < 1, c = isCase(w), u = Array.isArray(up) ? up[i] ?? up[up.length - 1] : up, e = l.deck(x);
    for (const s of y ? (o.side ? [o.side] : [1, -1]) : c && !y ? [1, -1] : [0]) {
      let Y = s * y * B; if (c && (!y || y >= 1)) { const wl = hullAt(l.stub, x, true).hb, f = Math.min(1, Math.max(0, ((o.z ?? e.z - 2.55 + u)) / e.z)); const inb = p.flush && k.kind === 'gun' && k.cal > 100 ? 1.45 : 0.95; Y = s * (wl > e.hb ? wl + (e.hb - wl) * f - inb : e.hb - inb); }
      // On a carrier 1 means in the gallery at this place, on its floor even where the hull rises higher.
      let seat = NaN;
      if (p.fd && y === 1 && !c) { const r = l.solids.find((q) => q.fd && q.z1 < p.fd!.z - 0.1 && q.y * s > 0 && x >= q.x0 - 0.1 && x <= q.x1 + 0.1); if (r) { const b = bodyOf(w), rim = rimAt(p, x, s); Y = s * Math.min(Math.max(Math.abs(r.y) + 0.2, rim + Math.max(b.back, b.half) + 0.4), Math.abs(r.y) + r.h0 + 0.7); seat = r.z1; } }
      // Light mounts step aside when a house takes up their place: outboard along the deck, else inboard onto the roof.
      if (s && !hull && !c && !p.fd && o.z === undefined) {
        const lim = Math.max(0.6, e.hb - Math.min(1, k.size * 0.45)), r = k.size * 0.5, bad = (v: number) => { const [lo, hi] = l.foot(x, s * v, r, 999); return hi - lo > 0.6 && hi > l.top(x, s * v) + 0.4; }, v0 = Math.min(Math.abs(Y), k.kind === 'gun' && k.cal > 100 ? 99 : lim); let v = v0;
        if (bad(v)) { while (v < lim && bad(v)) v += 0.25; if (bad(v) || v > lim) { v = v0; while (v > 0.5 && bad(v)) v -= 0.25; if (bad(v)) v = v0; } } Y = s * v;
      }
      Y += s * dy; const z = dz + (o.z ?? (hull ? -p.dim[2] * 0.4 : c ? e.z - 2.55 + u : (Number.isNaN(seat) ? l.top(x, Y) : seat) + (u || (k.kind === 'gun' && k.cal > 120 && k.barrels > 1 && k.size > 3.4 ? 0.5 : 0.03))));
      const self = new Set(l.solids.filter((q) => (c && inside(q, x, Y, 1.4)) || (q.z0 < z - 0.6 && q.z1 <= z + 0.05))); let face = o.face ?? NaN, arc = o.arc ?? NaN, boxed = false, wait = 0;
      const clear = (b: number, lim: number) => { let n = 0; while (n < lim && !blocked(l, x, Y, z, w, b + n + 5, self) && !blocked(l, x, Y, z, w, b - n - 5, self)) n += 5; return n; };
      const crate = k.kind === 'msl' && !k.train && k.launcher === 'box'; if (o.face !== undefined) face = s ? s * -Math.abs(o.face) : o.face;
      if (Number.isNaN(face) && k.kind === 'dc' && !k.throw && !k.fwd) face = 180; // Rails run fore and aft and drop over the stern.
      if (k.kind === 'dc' && k.fwd && Number.isNaN(face) && (lobs(w) || x > 0)) face = 0; if (k.kind === 'dc' && k.train && lobs(w) && Number.isNaN(arc)) arc = 160; if (w === 'lcrocket') { if (Number.isNaN(face)) face = 0; if (Number.isNaN(arc)) arc = 150; } // Launchers throw ahead; mortars lob their bombs over everything in the way.
      // Fixed boxes of anti-ship missiles fire across the beam: one alone to port, the next on the middle line to starboard, and so on. The missile turns to its target afterwards.
      const box = boxed0(w); if (box && !s && Number.isNaN(face)) face = out.filter((q) => q.y === 0 && boxed0(q.w)).length % 2 ? 90 : -90; if (box && Number.isNaN(arc)) arc = 85;
      if (Number.isNaN(face)) {
        if (hull) face = s ? -s * 90 : x < 0 ? 180 : 0; else if (!s && crate) face = i % 2 ? -90 : 90; /* fixed missile boxes on the middle line fire over the beam, one to each side in turn */ else if (!s) { const f = clear(0, 150), a = clear(180, 150); face = f === a ? (x >= 0 ? 0 : 180) : f > a ? 0 : 180; // Boxed in fore and aft: such a mount fires on either beam.
          if (Math.max(f, a) < 40 && k.kind === 'gun') { boxed = true; o.stow === undefined && (wait = face); face = 90; arc = 180; } }
        else { let a = 90, b = 90; const bl = (t: number) => blocked(l, x, Y, z, w, -s * t, self); while (a > 5 && !bl(a - 5)) a -= 5; while (b < 175 && !bl(b + 5)) b += 5; if (c) { a = Math.max(a, 25); b = Math.min(b, 155); if (x > 0) b = Math.min(b, 135); else a = Math.max(a, 45); } face = -s * Math.round((a + b) / 2); if (Number.isNaN(arc)) arc = Math.max(20, Math.min(c ? 65 : 100, Math.round((b - a) / 2) - 2)); }
      }
      if (Number.isNaN(arc)) arc = hull ? 12 : crate ? 90 : k.train === 0 && k.kind !== 'gun' ? 12 : Math.max(20, clear(face, 150) - 2);
      const b = o.b ?? batteryOf(p, w, big), m: MountDef = { from, w, x: +x.toFixed(2), y: +Y.toFixed(2), z: +z.toFixed(2), face, arc, b: s && !o.one && !(k.kind === 'gun' && k.cal >= big * 0.98 && k.cal > 170) && k.kind !== 'dc' && b !== 'rock' ? `${b}.${s > 0 ? 'P' : 'S'}` : b };
      if (k.kind === 'torp' && k.train && !s) { m.stow = o.stow ?? (x >= 0 ? 0 : 180); if (o.face === undefined) { m.face = 90; m.arc = 180; } } else if (o.stow !== undefined) m.stow = s ? -s * Math.abs(o.stow) : o.stow; else if (k.kind === 'torp' && k.train && Math.abs(Math.abs(face) - 90) < 45) m.stow = x >= 0 ? 0 : 180; // Tubes at the side lie fore and aft at rest.
      if (boxed && m.stow === undefined) m.stow = wait; if (o.rounds) m.rounds = o.rounds; out.push(m);
    }
  });
  return out;
}

// ---- figures the simulation needs, worked out from size, power, type and year
const FULL_RANGE: Partial<Record<ShipType, [number, number]>> = { BB: [6500, 12], CV: [9000, 15], CA: [8000, 14], CL: [6000, 14], CG: [6000, 18], DD: [4500, 15], PG: [1500, 15], PT: [600, 25] };
export const shp = (p: Plan) => +(p.power.match(/[\d,]+/)?.[0].replace(/,/g, '') ?? 1000);
export function rules(p: Plan, l: Layout) {
  const full = p.t[1], hp = shp(p) / full, late = p.year > 1955 ? 1 : 0, L = p.dim[0], fast = p.type === 'DD' && !late && p.kts > 32 && p.year > 1925 ? 1 : 0;
  const r3 = (v: number) => +v.toPrecision(2), accel = r3(Math.exp(-1.734 + 0.368 * Math.log(hp) - 0.169 * Math.log(full) + 0.324 * late)), turn = Math.round(L * Math.exp(1.26 - 0.09 * Math.log(full) + 0.283 * Math.log(p.kts) + 0.036 * late + 0.279 * fast));
  const gear = l.items.flatMap(({ q, U, oy }) => (q[0] === 'g' ? [{ id: q[1], x: [q[2]].flat()[0], y: (q[3] ?? 0) * U + oy, up: q[4] ?? 0 }] : [])), masts = l.items.flatMap(({ q }) => (q[0] === 'm' ? [q] : [])), roof = Math.max(8, ...l.solids.filter((s) => !s.thin).map((s) => s.z1)), top = Math.round(Math.max(roof + 2, ...masts.map((q) => q[2])));
  const eye = Math.round(Math.max(roof + 1.6, ...masts.map((q) => q[4]?.at ?? 0), top * 0.55)), radar: RadarDef[] = []; let airR = 0;
  for (const g of gear) { const d = GEARS[g.id]; if (!d) throw new Error(`${p.id}: unknown gear ${g.id}`); const h = Math.round(l.top(at(p, g.x), g.y) + g.up + d.h / 2); if (d.kind === 'radar') { if (/air|dimension|warning/i.test(d.job)) airR = Math.max(airR, d.range ?? 60); radar.push({ name: `${d.name} ${/air/i.test(d.job) && !/surface/i.test(d.job) ? 'air search' : 'search'}`, range: Math.round(/air/i.test(d.job) && !/surface/i.test(d.job) ? Math.min(32, h * 0.8) : Math.min(d.range ?? 30, 45)), h, fc: false }); } else if (d.kind === 'director' && (late || /with|\d{3}|FuMO/.test(d.name)) && p.year >= 1940) radar.push({ name: `${d.name.replace(/ with.*/, '')} fire control`, range: late ? 36 : 28, h, fc: true }); }
  for (const [w] of l.p.guns) if (!WEAPONS[w]) throw new Error(`${p.id}: unknown weapon ${w}`);
  const bigs = l.p.guns.filter(([w]) => { const k = WEAPONS[w]; return k.kind === 'gun' && k.cal > 170 && !isCase(w); }).flatMap(([w, x]) => [x].flat().map((q) => [at(p, q), WEAPONS[w].size])), arm = p.arm ?? [0, 0, 0], small = p.type === 'DD' || p.type === 'PG' || p.type === 'PT', end = small ? 0.2 : p.type === 'CL' ? 0.29 : 0.33;
  const cit: [number, number] = bigs.length && !small ? [Math.max(-0.4 * L, Math.min(-0.2 * L, ...bigs.map(([x, s]) => x - s))), Math.min(0.4 * L, Math.max(0.2 * L, ...bigs.map(([x, s]) => x + s)))] : [-end * L, end * L];
  const ss = l.solids.filter((s) => !s.thin && s.z1 - s.z0 > 1.5 && Math.abs(s.y) < 1), sup: [number, number, number, number] = p.fd ? [at(p, p.fd.hangar[0]), at(p, p.fd.hangar[1]), p.dim[1] / 2, p.fd.z] : ss.length ? [Math.min(...ss.map((s) => s.x0)), Math.max(...ss.map((s) => s.x1)), Math.max(...ss.map((s) => Math.max(s.h0, s.h1))), Math.min(22, roof)] : [-L * 0.2, L * 0.2, p.dim[1] * 0.3, 8];
  const w = p.guns.map(([q]) => WEAPONS[q]), asw = w.some((q) => q.kind === 'dc' && !q.mine) || (late && small), age = Math.max(0, Math.min(1, (p.year - 1935) / 45)), sonar = asw && p.year > 1928 ? { active: Math.round((1800 + 9000 * age * age) / 100) * 100, passive: Math.round((3000 + 9000 * age * age) / 100) * 100 } : undefined;
  const tds = p.arm?.[3] ?? (p.type === 'BB' ? (p.year < 1906 ? 0.05 : p.year < 1914 ? 0.2 : p.year < 1922 ? 0.35 : 0.45) : p.type === 'CV' ? 0.35 : p.type === 'CA' ? 0.12 : p.type === 'CL' ? 0.06 : 0), rg = FULL_RANGE[p.type] ?? [5000, 14], old = p.year < 1920 ? 0.7 : 1;
  return { accel, turn, eye, top, radar, ...(airR ? { airR } : {}), ...(sonar ? { sonar } : {}), citadel: cit.map((v) => Math.round(v)) as [number, number], superstr: sup.map((v) => +v.toFixed(1)) as typeof sup, belt: arm[0], deck: arm[1], turret: arm[2], tds, crew: p.crew ?? Math.round(Math.exp(-0.741 + 0.776 * Math.log(full) - 0.367 * late)), range: p.range ?? `${Math.round((rg[0] * old * (small ? Math.min(1.2, Math.sqrt(full / 2500)) : 1)) / 100) * 100} nm at ${rg[1] - (p.year < 1920 ? 2 : 0)} kts`, searchlights: late ? 1 : p.type === 'BB' ? 6 : small ? 1 : 4, smoke: p.year > 1914 && !(late && p.type !== 'DD'), ...(p.year < 1920 && p.type === 'BB' ? { magRisk: 2 } : {}) };
}
const layouts = new Map<string, Layout>();
export const PLANS: Record<string, Plan> = {};
/** The plan laid out, with its houses cut back from the turrets. */
export function layoutOf(id: string) { let l = layouts.get(id); if (!l) { layouts.set(id, (l = new Layout(PLANS[id]))); const go = () => { for (let i = 0; i < 3 && settle(l!, mountsOf(l!)); i++); }; go(); for (let i = 0; i < 2 && nudge(l, mountsOf(l)); i++) go(); } return l; }
/** Rules for working aircraft on the flight deck of a plan. */
export function deckOf(id: string): DeckSpec { const l = layoutOf(id); return specFrom(PLANS[id], l, mountsOf(l).map((m) => ({ x: m.x, y: m.y, z: m.z, r: WEAPONS[m.w].size * 0.55 }))); }
/** Landing spot and hangar of an escort: the house forward of the painted circle, as far as it is high enough. `shed` in the plan overrules any of it. */
export function shedOf(id: string): Shed {
  const l = layoutOf(id), p = l.p, q = p.parts.find((v) => v[0] === 'p')!, pad = at(p, q[1] as number), z = l.top(pad, 0), hb = l.deck(pad).hb, two = (p.air ?? []).reduce((a, v) => a + v[1], 0) > 1, r = (v: number) => +v.toFixed(2);
  let door = pad + 4; while (door < pad + 26 && l.top(door, 0) < z + 2.7) door += 0.02; if (door >= pad + 26) return { z: r(z), pad: r(pad), ys: [0], hb: r(hb), lift: r(pad + 14), ...p.shed };
  const roof = (x: number, y = 0) => l.top(x, y) - z, h = Math.min(4.9, Math.min(...[0.6, 2, 4, 6, 8].map((d) => roof(door + d))) - 0.3); let deep = 6, half = 1; while (deep < 15.6 && roof(door + deep + 0.5) > h) deep += 0.2; while (half < 9 && [0.6, 4].every((d) => roof(door + d, half + 0.4) > h && roof(door + d, -half - 0.4) > h)) half += 0.1;
  const pair = two && half > 4.3, w = Math.min(pair ? 5.2 : 6.6, pair ? half - 0.5 : half * 2 - 0.6), y = r(w / 2 + 0.3); return { z: r(z), pad: r(pad), door: r(door), ys: pair ? [y, -y] : [0], hb: r(hb), w: r(w), h: r(h), deep: r(deep), ...p.shed };
}
const HEAVY = ['hull', 'mounts', 'batteries', 'accel', 'turn', 'eye', 'top', 'radar', 'airR', 'sonar', 'citadel', 'superstr', 'tds', 'crew', 'range', 'searchlights', 'smoke', 'magRisk', 'ecm', 'chaff', 'defense'] as const;
/** The class data of a plan. The parts that need working out wait until somebody asks for them, so a long list of plans costs nothing at start. */
export function shipOf(p: Plan): ShipClass {
  PLANS[p.id] = p; const arm = p.arm ?? [0, 0, 0], era = p.year < 1906 ? 'Steam' : p.year < 1922 ? 'WW1' : p.year < 1950 ? 'WW2' : p.year < 1992 ? 'Cold War' : 'Modern';
  const c = { id: p.id, name: p.name, cls: p.cls, ...(p.role ? { role: p.role } : {}), ...(p.batch ? { batch: p.batch } : {}), ...(p.dive ? { maxDepth: p.dive[0], subSpeed: p.dive[1], battery: 1e12, noise: 1.6 } : {}), ...(p.air ? { air: airOf(p) } : {}), ...(p.fd ? { deckBeam: +Math.max(...p.fd.port.filter((_, i) => i % 2), ...(p.fd.star ?? []).filter((_, i) => i % 2)).toFixed(1) } : {}), nation: p.nation, era, type: p.type, year: p.year, blurb: p.blurb, L: p.dim[0], B: p.dim[1], T: p.dim[2], std: p.t[0], full: p.t[1], speed: p.kts, power: p.power, belt: arm[0], deck: arm[1], turret: arm[2] } as unknown as ShipClass;
  const plain = { ...c }; let done: Partial<ShipClass> | null = null; const all = () => { if (!done) { const l = layoutOf(p.id), r = { ...rules(p, l), hull: l.hull, ...p.fix }, k = cls({ ...plain, ...r, mounts: mountsOf(l) } as never, { ...LABELS, ...p.labels }); done = { ...ewFit({ ...plain, ...r, mounts: k.mounts } as ShipClass), ...r, mounts: k.mounts, batteries: k.batteries }; } return done; };
  for (const k of HEAVY) Object.defineProperty(c, k, { enumerable: true, configurable: true, get: () => all()[k], set: (v) => { Object.defineProperty(c, k, { value: v, enumerable: true, writable: true, configurable: true }); } });
  if (p.fd) { const w = c.deckBeam ?? 0; Object.defineProperty(c, 'deckBeam', { enumerable: true, configurable: true, get: () => Math.max(w, ...all().mounts!.map((m) => Math.abs(m.y) + 0.3)) }); } // the gun galleries hang outside the deck
  return c;
}
export const fleetOf = (ps: Plan[]): Record<string, ShipClass> => Object.fromEntries(ps.map((p) => [p.id, shipOf(p)]));
export { isCase, small as isLight };
