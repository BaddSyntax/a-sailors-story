import { AMPH_X, CRAFTS_X } from '#extra/data.ts';
import type { BatteryState, Shell, Ship, World } from './world.ts';
import type { Gun } from './weapons.ts';
import { solve } from './ballistics.ts';
import { LAND_ROWS } from './landveh.ts';
import { bringsTank, disembark, enlist, groundStep, newGround } from './ashore.ts';
import { approach, bearing, clamp, DEG, KTS, wrap } from './math.ts';

/* Landing ships: the dock or bow doors, the boats at the davits, the run to the beach and the way back.
   Craft are objects in the sea like any other, with their own load, fuel and hull. */

export interface CraftDef {
  id: string; name: string; len: number; beam: number; /** knots in the water */ kts: number; /** men per trip */ troops: number; /** what it can take from gunfire */ hp: number; /** range afloat, km */ km: number;
  /** how far past the waterline it drives, m; 0 for boats, which drop a ramp in the shallows */ inland: number; /** s to empty it on the beach */ unload: number; /** turning rate, rad/s */ turn: number; /** rides on an air cushion */ air?: boolean; /** swims with its wheels or tracks */ swims?: boolean; /** m from the waterline down to its tracks */ low?: number; /** goes on legs */ walks?: boolean; /** does not swim: it walks on the sea bed down to this depth, m, at half its speed on land, which is what `kts` means then */ bed?: number; /** what it puts ashore fights like a tank */ tank?: boolean; /** never goes in the water by itself: a tank, truck or towed gun */ land?: boolean;
}
export type CraftRow = Parameters<typeof D>;
const D = (id: string, name: string, len: number, beam: number, kts: number, troops: number, hp: number, km: number, inland: number, unload: number, turn: number, x: Partial<CraftDef> = {}): CraftDef => ({ id, name, len, beam, kts, troops, hp, km, inland, unload, turn, ...x });
export const CRAFT: Record<string, CraftDef> = Object.fromEntries([
  D('lcvp', 'LCVP', 11, 3.2, 9, 36, 55, 190, 0, 45, 0.16), D('lcm3', 'LCM(3)', 15.2, 4.3, 8, 60, 100, 250, 0, 70, 0.12), D('lcm6', 'LCM-6', 17.1, 4.3, 9, 80, 115, 240, 0, 75, 0.12), D('lcm8', 'LCM-8', 22.4, 6.4, 12, 150, 190, 350, 0, 100, 0.1), D('lcu', 'LCU 1610', 41, 8.8, 11, 350, 380, 2200, 0, 200, 0.07),
  D('lcm9', 'LCM(9)', 25.7, 6.5, 10, 100, 230, 550, 0, 110, 0.1), D('lvt4', 'LVT-4', 7.95, 3.25, 6.5, 24, 70, 120, 60, 40, 0.25, { swims: true, low: 1.35 }), D('lvtp7', 'LVTP-7', 7.94, 3.27, 13 / 1.852, 25, 110, 72, 70, 40, 0.3, { swims: true, low: 1.8 }), D('btr60', 'BTR-60PB', 7.56, 2.83, 10 / 1.852, 14, 70, 90, 80, 35, 0.3, { swims: true, low: 1.45 }), D('zbd05', 'ZBD-05', 9.5, 3.4, 13.5, 10, 120, 130, 80, 35, 0.3, { swims: true, low: 1.75 }),
  D('lcac', 'LCAC', 26.8, 14.3, 40, 75, 240, 370, 110, 150, 0.09, { air: true }), D('lebed', 'Lebed (Project 1206 Kalmar)', 24.6, 10.8, 50, 120, 200, 185, 90, 130, 0.09, { air: true }), D('tsaplya', 'Tsaplya (Project 1206.1 Murena)', 31.6, 14.8, 50, 130, 260, 370, 100, 140, 0.08, { air: true }), D('gus', 'Gus (Project 1205 Skat)', 21.3, 7.3, 50, 24, 90, 370, 90, 45, 0.12, { air: true }), D('srn6', 'SR.N6 Winchester', 14.8, 7.7, 50, 38, 70, 370, 90, 45, 0.14, { air: true }), D('bh7', 'BH.7 Wellington', 23.9, 13.8, 58, 100, 190, 740, 100, 110, 0.1, { air: true }), D('type726', 'Type 726', 33, 16.8, 45, 80, 280, 370, 110, 150, 0.08, { air: true }), D('ondatra', 'Ondatra', 24.5, 5.2, 10, 120, 170, 900, 0, 100, 0.1),
  ...LAND_ROWS.map((a) => D(...a)), ...CRAFTS_X.map((a) => D(...a)),
].map((d) => [d.id, d]));

/** The opening the craft use. Metres, ship-local: `x` is the sill, `z` its height with the ship at her normal draft. */
/** One machine's place inside a ship. */
export interface Stall { kind: string; x: number; y: number; z: number; r?: number }
/** A walk through the ship: its corners, its length, and the stretch of it that lies on the tilting ramp, which has to be at `tip` (1 up, 0 level, -1 down) before anyone sets foot on it. `blocks`: it starts on the ramp itself. */
export interface Route { p: [number, number, number][]; len: number; from: number; to: number; tip: number | null; blocks?: boolean }
/** A ship with several levels, each machine leaving from where it stands. `of` lists those of one kind, first to leave first. */
export interface Inside { /** who goes next when so many of each kind are out already, and the group it leaves with; kinds for which `may` says no are passed over */ turn(out: (kind: string) => number, may: (kind: string) => boolean): { kind: string; group: number } | null; ramp: { x0: number; x1: number; y0: number; y1: number; z: number; lo: number; hi: number }; of(kind: string): Stall[]; route(kind: string, i: number): Route }
export interface Dock { at: 'stern' | 'bow'; x: number; half: number; z: number; top: number; deep: number; /** bow doors that swing outward, not a gate */ doors?: boolean; /** bow ramp only, let into a flat front */ flat?: boolean; /** the whole nose tips up, and a ramp runs out this far ahead of the sill */ run?: number; inside?: Inside }
export interface Davit { craft: string; x: number; y: number; z: number }
export interface Amph { dock?: Dock; /** carried inside */ stock: [string, number][]; davits: Davit[]; troops: number; /** m she sinks herself to float the dock */ sink: number; /** long ramp on the foredeck that goes out over the bow: where its foot lies, its length, and how far below the stem its lip comes down */ ramp?: { x: number; l: number; w: number; drop: number } }
const dv = (craft: string, xs: number[], y: number, z: number): Davit[] => xs.flatMap((x) => [{ craft, x, y, z }, { craft, x, y: -y, z }]);
export const AMPH: Record<string, Amph> = {
  ...AMPH_X,
  mistral06: { dock: { at: 'stern', x: -97.5, half: 7.8, z: 0.4, top: 9, deep: 57 }, stock: [['lcm8', 4]], davits: [], troops: 900, sink: 2 },
  canberra14: { dock: { at: 'stern', x: -113.4, half: 8.2, z: 0.4, top: 9, deep: 69 }, stock: [['lcm8', 4]], davits: [], troops: 1046, sink: 2 },
  anadolu23: { dock: { at: 'stern', x: -114.0, half: 8.2, z: 0.4, top: 9, deep: 69 }, stock: [['lcm8', 4]], davits: [], troops: 900, sink: 2 },
  trieste24: { dock: { at: 'stern', x: -120.5, half: 7.8, z: 0.4, top: 9, deep: 50 }, stock: [['lcm8', 4]], davits: [], troops: 604, sink: 2 },
  dokdo07: { dock: { at: 'stern', x: -97.5, half: 7.8, z: 0.4, top: 8.4, deep: 58 }, stock: [['lcac', 2]], davits: [], troops: 720, sink: 2 },
  osumi98: { dock: { at: 'stern', x: -87.0, half: 7.8, z: 0.4, top: 8, deep: 60 }, stock: [['lcac', 2]], davits: [], troops: 330, sink: 2 },
  type075: { dock: { at: 'stern', x: -114.0, half: 8.6, z: 0.4, top: 9.6, deep: 70 }, stock: [['zbd05', 14], ['type726', 2]], davits: [], troops: 900, sink: 2 },
  albion03: { dock: { at: 'stern', x: -86.0, half: 7.8, z: 0.4, top: 8.4, deep: 60 }, stock: [['lcm9', 4]], davits: dv('lcvp', [17.6, 31.7], 13.6, 11), troops: 405, sink: 2 },
  largsbay06: { dock: { at: 'stern', x: -86.3, half: 3.8, z: 0.4, top: 8, deep: 34 }, stock: [['lcm9', 1]], davits: [], troops: 356, sink: 1.6 },
  rotterdam98: { dock: { at: 'stern', x: -81.0, half: 7.2, z: 0.4, top: 8.4, deep: 56 }, stock: [['lcm8', 4]], davits: [], troops: 611, sink: 2 },
  dewitt07: { dock: { at: 'stern', x: -86.2, half: 7.6, z: 0.4, top: 8.4, deep: 34 }, stock: [['lcm8', 2]], davits: dv('lcm8', [10.6], 11.4, 8), troops: 555, sink: 2 },
  galicia98: { dock: { at: 'stern', x: -78.0, half: 7.2, z: 0.4, top: 8.4, deep: 56 }, stock: [['lcm8', 4]], davits: [], troops: 543, sink: 2 },
  endurance00: { dock: { at: 'stern', x: -68.5, half: 6.4, z: 0.4, top: 7.2, deep: 50 }, stock: [['lcm8', 2]], davits: dv('lcvp', [16.9], 9.6, 9.4), troops: 350, sink: 1.8 },
  makassar07: { dock: { at: 'stern', x: -59.0, half: 6.8, z: 0.4, top: 7.2, deep: 48 }, stock: [['lcm8', 2]], davits: [], troops: 500, sink: 1.8 },
  yushan23: { dock: { at: 'stern', x: -74.5, half: 7, z: 0.4, top: 7.6, deep: 58 }, stock: [['lcm8', 3]], davits: [], troops: 483, sink: 2 },
  cheonwangbong14: { dock: { at: 'stern', x: -61.45, half: 6, z: 0.4, top: 6.6, deep: 44 }, stock: [['lcm8', 2]], davits: [], troops: 300, sink: 1.6 },
  canterbury07: { dock: { at: 'stern', x: -63.5, half: 4, z: 0.4, top: 8.4, deep: 32 }, stock: [['lcm9', 1]], davits: [], troops: 250, sink: 1.4 },
  gren18: { dock: { at: 'bow', x: 54, half: 2.6, z: 0.8, top: 5.8, deep: 56, doors: true }, stock: [['btr60', 13]], davits: [], troops: 300, sink: 0.6 },
  tianzhushan: { dock: { at: 'bow', x: 47, half: 2.5, z: 0.8, top: 5.6, deep: 50, doors: true }, stock: [['zbd05', 10]], davits: [], troops: 250, sink: 0.6 },
  shardul07: { dock: { at: 'bow', x: 49.6, half: 2.6, z: 0.8, top: 5.8, deep: 52, doors: true }, stock: [['zbd05', 11]], davits: [], troops: 500, sink: 0.6 },
  tarawa: { dock: { at: 'stern', x: -125, half: 11.4, z: 0.4, top: 9.6, deep: 60 }, stock: [['lvtp7', 12], ['lcac', 1], ['lcu', 2]], davits: [], troops: 1903, sink: 2.4 },
  wasp: { dock: { at: 'stern', x: -126.5, half: 7.9, z: 0.4, top: 10, deep: 80 }, stock: [['lvtp7', 12], ['lcac', 3]], davits: [], troops: 1873, sink: 2.4 },
  america: { stock: [], davits: [], troops: 1687, sink: 0 },
  whidbey: { dock: { at: 'stern', x: -91, half: 7.7, z: 0.3, top: 9.6, deep: 100 }, stock: [['lvtp7', 8], ['lcac', 4]], davits: [], troops: 440, sink: 1.9 },
  austin: { dock: { at: 'stern', x: -85, half: 7.6, z: 0.4, top: 8.6, deep: 51 }, stock: [['lvtp7', 10], ['lcu', 1], ['lcm6', 3]], davits: [], troops: 930, sink: 2.2 },
  sanantonio: { dock: { at: 'stern', x: -102, half: 7.8, z: 0.4, top: 9.8, deep: 57 }, stock: [['lvtp7', 14], ['lcac', 2]], davits: [], troops: 800, sink: 2 },
  newport: { dock: { at: 'stern', x: -78, half: 2.7, z: 1.1, top: 6.2, deep: 110 }, stock: [['lvtp7', 14]], davits: dv('lcvp', [-15.5, -3.6], 9.4, 9.6), troops: 430, sink: 0.9, ramp: { x: 37.5, l: 34, w: 4.9, drop: 11.6 } },
  lst2: { dock: { at: 'bow', x: 47.5, half: 2.3, z: 0.7, top: 5.2, deep: 44, doors: true }, stock: [['lvt4', 12]], davits: dv('lcvp', [-40, -27.5], 6.9, 7.2), troops: 163, sink: 0.5 },
  haskell: { stock: [], davits: [...dv('lcvp', [-31, -18.5, 9, 20.5], 9.1, 10.6), ...dv('lcvp', [-47, 34.5], 6.6, 9.4), ...dv('lcm3', [48.5], 4.6, 9.4)], troops: 1561, sink: 0 },
  rogov: { dock: { at: 'stern', x: -77, half: 6.6, z: 0.3, top: 7.6, deep: 68 }, stock: [['btr60', 10], ['lebed', 3]], davits: [], troops: 550, sink: 2 },
  ropucha: { dock: { at: 'bow', x: 53, half: 2.4, z: 0.8, top: 5.6, deep: 50, doors: true }, stock: [['btr60', 12]], davits: [], troops: 230, sink: 0.6 },
  zubr: { dock: { at: 'bow', x: 25, half: 3.35, z: 2.2, top: 4.55, deep: 44, flat: true }, stock: [['btr60', 10]], davits: [], troops: 140, sink: 0 },
  aist: { dock: { at: 'bow', x: 18.4, half: 2.7, z: 2.1, top: 5.9, deep: 36, flat: true }, stock: [['btr60', 4]], davits: [], troops: 100, sink: 0 },
  polnocny: { dock: { at: 'bow', x: 34.5, half: 2.2, z: 0.7, top: 4.6, deep: 34, doors: true }, stock: [['btr60', 8]], davits: [], troops: 180, sink: 0.4 },
  alligator: { dock: { at: 'bow', x: 52, half: 2.4, z: 0.9, top: 6, deep: 50, doors: true }, stock: [['btr60', 14]], davits: [], troops: 300, sink: 0.7 },
  fearless: { dock: { at: 'stern', x: -77.5, half: 7.4, z: 0.4, top: 7.6, deep: 54 }, stock: [['lcm9', 4]], davits: dv('lcvp', [2, 15], 10.6, 11), troops: 400, sink: 2.2 },
  ocean: { stock: [], davits: dv('lcvp', [-50, -34], 14.8, 7.4), troops: 700, sink: 0 },
  thomaston: { dock: { at: 'stern', x: -76.15, half: 7.3, z: 0.4, top: 7.2, deep: 100 }, stock: [['lcm6', 6], ['lcu', 2]], davits: [], troops: 341, sink: 2.1 },
  raleigh62: { dock: { at: 'stern', x: -76.4, half: 7.6, z: 0.4, top: 8.4, deep: 51 }, stock: [['lvtp7', 10], ['lcu', 1], ['lcm6', 3]], davits: [], troops: 932, sink: 2.2 },
  anchorage: { dock: { at: 'stern', x: -82.5, half: 7.6, z: 0.4, top: 7.2, deep: 120 }, stock: [['lvtp7', 12], ['lcu', 3]], davits: [], troops: 376, sink: 2.1 },
  desoto: { dock: { at: 'bow', x: 62, half: 2.8, z: 0.9, top: 5.6, deep: 60, doors: true }, stock: [['lvt4', 14]], davits: dv('lcvp', [-43, -31], 10.3, 9.2), troops: 634, sink: 0.6 },
  ouragan: { dock: { at: 'stern', x: -72.9, half: 6.6, z: 0.4, top: 6.2, deep: 118 }, stock: [['lcm6', 6], ['lcu', 2]], davits: [], troops: 343, sink: 2 },
  casagrande: { dock: { at: 'stern', x: -68.95, half: 6.6, z: 0.4, top: 6, deep: 108 }, stock: [['lvt4', 9], ['lcm6', 6]], davits: [], troops: 240, sink: 2 },
  charleston68: { stock: [], davits: [...dv('lcvp', [-15.4], 12.2, 12), ...dv('lcvp', [-15.4], 12.2, 16), ...dv('lcm8', [-37.7, 41], 4.6, 12)], troops: 226, sink: 0 },
  tulare: { stock: [], davits: [...dv('lcm6', [-43.3, -24.8, 17.2, 36.1], 7.2, 9.8), ...dv('lcvp', [-9.6, 2.6], 11.4, 10.4)], troops: 319, sink: 0 },
  paulrevere: { stock: [], davits: [...dv('lcvp', [-22, -8.8], 10, 9.8), ...dv('lcvp', [-22, -8.8], 10, 13.8), ...dv('lcm6', [-42.3, 18.9, 36.1], 7.2, 9.8)], troops: 1657, sink: 0 },
  andromeda44: { stock: [], davits: [...dv('lcvp', [-15.4, -3.6], 9, 12.8), ...dv('lcm3', [-44.8, -28.9, 12, 30], 6.2, 8.6)], troops: 120, sink: 0 },
  terrebonne: { dock: { at: 'bow', x: 54, half: 2.6, z: 0.8, top: 4.8, deep: 58, doors: true }, stock: [['lvt4', 12]], davits: dv('lcvp', [-44.5, -33.3], 8.2, 8.4), troops: 395, sink: 0.6 },
  talbot: { dock: { at: 'bow', x: 54.4, half: 2.5, z: 0.8, top: 4.8, deep: 58, doors: true }, stock: [['lvt4', 12]], davits: dv('lcvp', [-44.8, -33.6], 8.1, 8.2), troops: 197, sink: 0.6 },
  artemis44: { stock: [], davits: [...dv('lcvp', [-13, 2], 8.4, 10.4), ...dv('lcm3', [-34, 24], 5.6, 8.2)], troops: 264, sink: 0 },
  mckean: { stock: [], davits: [...dv('lcvp', [-12.9, -1.4], 4.2, 5.6)], troops: 144, sink: 0 },
  ruchamkin: { stock: [], davits: [...dv('lcvp', [-4.2], 5.5, 5.9), ...dv('lcvp', [-4.2], 5.5, 9)], troops: 162, sink: 0 },
  cabosanantonio: { dock: { at: 'bow', x: 62.4, half: 2.8, z: 0.9, top: 5.4, deep: 60, doors: true }, stock: [['lvtp7', 20]], davits: dv('lcvp', [-49, -37], 9.8, 9.4), troops: 700, sink: 0.6 },
  lsm: { dock: { at: 'bow', x: 29, half: 2.2, z: 0.6, top: 3.1, deep: 38, doors: true }, stock: [['lvt4', 3]], davits: [], troops: 54, sink: 0.4 },
  miura: { dock: { at: 'bow', x: 43, half: 2.4, z: 0.8, top: 5, deep: 44, doors: true }, stock: [['lvtp7', 6]], davits: [...dv('lcvp', [-20], 6.2, 7.6)], troops: 180, sink: 0.6 },
  bayfield43: { stock: [], davits: [...dv('lcvp', [-22, -9, 4], 9.6, 11.4), ...dv('lcm3', [-44, 26], 6.6, 9.6)], troops: 1500, sink: 0 },
  windsor43: { stock: [], davits: [...dv('lcvp', [-16, -3], 9.2, 11.4), ...dv('lcvp', [-42, 20], 6.6, 9.6)], troops: 1468, sink: 0 },
  monitor43: { dock: { at: 'stern', x: -68, half: 5, z: 0.5, top: 6.4, deep: 60 }, stock: [['lvt4', 19]], davits: dv('lcvp', [-20, -7], 8.6, 9.6), troops: 800, sink: 1.2 },
  type071: { dock: { at: 'stern', x: -103, half: 8.6, z: 0.3, top: 9.6, deep: 72 }, stock: [['zbd05', 12], ['type726', 4]], davits: [], troops: 700, sink: 2 },
};

/** march: a fighting walker on its way inland, where it stays */
type St = 'out' | 'lower' | 'form' | 'run' | 'beach' | 'ashore' | 'march' | 'back' | 'dock' | 'hoist' | 'stay';
export interface Craft {
  uid: number; def: CraftDef; side: number; /** mother ship */ home: number; x: number; y: number; hdg: number; v: number; hp: number; /** 1 full, 0 empty */ fuel: number; troops: number; st: St; /** place in its wave */ slot: number; wave: number; /** time it entered this state */ t0: number;
  /** ship-local place while alongside or inside; z above the water */ lx: number; ly: number; z: number; davit: number; /** where it is steering */ tx: number; ty: number; /** each side has it in sight */ seen: [boolean, boolean]; /** on its way through the ship, m along it */ way?: Route & { s: number };
}
export interface Landing {
  spec: Amph; /** bow ramp, 0 on deck, 1 down ahead of the bow */ ramp: number; /** put it out wherever she is */ show?: boolean; st: 'idle' | 'open' | 'work' | 'close'; /** gate, 0 shut */ gate: number; /** m ballasted down */ low: number; /** how far down she should be now: less for craft that drive off the gate than for those that float out */ trim: number; /** the tilting ramp between her levels: 1 up, 0 level, -1 down */ tip: number; /** craft inside, by type */ stock: { type: string; n: number; next: number }[]; /** davits with a boat in them */ davit: boolean[]; davitNext: number[]; /** men still aboard the ship */ hold: number;
  goal: { x: number; y: number; hdg: number } | null; /** practice: swim out, circle, come back */ drill: boolean; home: boolean; lane: number; wave: number; waveN: number; type: string; /** which group of a ship with several levels is leaving */ group: number; /** the only kind of craft to use, or '' for all */ only: string; formT: number; next: number; done: boolean; said: number;
}
/** A stretch of shore. (x, y) is the middle of the waterline and `hdg` points inland. */
export interface Zone { x: number; y: number; hdg: number; w: number; name: string; side: number; ashore: [number, number]; /** depth of the land behind the beach, m */ deep: number; /** an island, with sea all round and a garrison */ isle: boolean; coast?: [number, number][] }
export interface ZoneDef { x: number; y: number; hdg: number; w?: number; name?: string; side: number; /** men to put ashore, and minutes to do it in */ need?: number; minutes?: number; /** make it an island this deep, m, held by the other side */ isle?: number; /** a practice island for this year: fuel tanks, depots and hangars on it, and no victory or defeat over it */ drill?: number }

export function newLanding(id: string): Landing | null {
  const spec = AMPH[id]; if (!spec) return null;
  return { spec, ramp: 0, tip: 0, st: 'idle', gate: 0, low: 0, trim: spec.sink, stock: spec.stock.map(([type, n]) => ({ type, n, next: 0 })), davit: spec.davits.map(() => true), davitNext: spec.davits.map(() => 0), hold: spec.troops, goal: null, drill: false, home: false, lane: -1, wave: 0, waveN: 0, type: '', group: -1, only: '', formT: 0, next: 0, done: false, said: 0 };
}
export const newZone = (d: ZoneDef): Zone => ({ x: d.x, y: d.y, hdg: d.hdg, w: d.w ?? 5200, name: d.name ?? 'Landing zone', side: d.side, ashore: [0, 0], deep: d.isle ?? LAND, isle: !!d.isle });

/** Distance along the shore, and out to sea from the mean waterline. */
export function toShore(z: Zone, x: number, y: number) { const dx = x - z.x, dy = y - z.y, s = Math.sin(z.hdg), c = Math.cos(z.hdg); return { a: dx * c - dy * s, off: -(dx * s + dy * c) }; }
export function fromShore(z: Zone, a: number, off: number) { const s = Math.sin(z.hdg), c = Math.cos(z.hdg); return { x: z.x + a * c - off * s, y: z.y - a * s - off * c }; }
/** How far seaward the waterline stands at `a` metres along; it curls away at the ends of the strip. */
export function shoreAt(z: Zone, a: number) { if (z.isle) { const e = Math.min(1, Math.abs(a) / (z.w / 2)); return 9 * Math.sin(a / 170) * (1 - e) + 6 * Math.sin(a / 61 + 1) * (1 - e) - z.deep * 0.48 * (1 - Math.sqrt(1 - e ** 6)); } const e = Math.max(0, Math.abs(a) - z.w * 0.36) / (z.w * 0.14); return 9 * Math.sin(a / 170) + 6 * Math.sin(a / 61 + 1) - 900 * e * e; }
export const LAND = 1500;
/** The far shore of an island, in the same measure as shoreAt. */
const backAt = (z: Zone, a: number) => { const e = Math.min(1, Math.abs(a) / (z.w / 2)); return -z.deep + (60 * Math.sin(a / 390 + 2) + 22 * Math.sin(a / 130)) * (1 - e) + z.deep * 0.52 * (1 - Math.sqrt(1 - e ** 3)); };
/** Outline of an island in shore coordinates. */
export function coast(z: Zone) { if (z.coast) return z.coast; const l: [number, number][] = [], n = 90; for (let i = 0; i <= n; i++) { const a = -Math.cos((i / n) * Math.PI) * z.w / 2; l.push([a, shoreAt(z, a)]); } for (let i = n - 1; i > 0; i--) { const a = -Math.cos((i / n) * Math.PI) * z.w / 2; l.push([a, backAt(z, a)]); } return (z.coast = l); }
/** Distance to the coast of an island, negative on land. */
function isleOff(z: Zone, x: number, y: number) {
  const q = toShore(z, x, y), far = Math.hypot(Math.max(0, Math.abs(q.a) - z.w / 2), Math.max(0, q.off - 20, -z.deep - 90 - q.off)); if (far > 3500) return far; const c = coast(z); let d = 1e18, inside = false;
  for (let i = 0, j = c.length - 1; i < c.length; j = i++) { const [ax, ay] = c[j], [bx, by] = c[i], dx = bx - ax, dy = by - ay, t = clamp(((q.a - ax) * dx + (q.off - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1), u = q.a - ax - t * dx, v = q.off - ay - t * dy; d = Math.min(d, u * u + v * v); if (ay > q.off !== by > q.off && q.a < ((bx - ax) * (q.off - ay)) / (by - ay) + ax) inside = !inside; }
  return Math.sqrt(d) * (inside ? -1 : 1);
}
/** Roughest sea, on the wind scale, a craft may be launched in. Tractors sit low and swamp first. */
/** Walks out of sight under the water: nothing on the surface sees or hits it. */
export const sunken = (c: Craft) => !!c.def.bed && c.z < -c.def.low! * 1.1;
export const seaLimit = (d: CraftDef) => (d.bed ? 6 : d.swims ? 4 : d.air ? 6 : 5);
/** Metres of water between a place and the beach; negative on dry land, large where there is no shore. */
export function clearOf(z: Zone, x: number, y: number) { if (z.isle) return isleOff(z, x, y); const q = toShore(z, x, y); if (Math.abs(q.a) > z.w * 0.56) return 1e9; const s = shoreAt(z, q.a); return q.off < -LAND ? (-LAND - q.off) : s < -LAND ? 1e9 : q.off - s; }
/** Sea depth close in. */
export const shelve = (w: World, x: number, y: number, d: number) => { for (const z of w.zones) { const c = clearOf(z, x, y); if (c < 1e8) d = Math.min(d, Math.max(1, 2 + c * 0.028)); } return d; };

/** Speed while the dock is open or boats are at the falls, knots. */
export const landLimit = (s: Ship) => (s.landing && s.landing.st !== 'idle' ? 2.6 : 1e9);
/** Fighting machines on legs do not go back for more men: they are what was to be landed. */
export const stays = (d: CraftDef) => !!d.walks && !!d.tank;
export const settled = (c: Craft) => c.st === 'stay' || c.st === 'march';
/** Metres from the beach at which she may still lie: one with a ramp at the bow goes close in. */
const closest = (s: Ship) => (s.cls.L / 2 + 40 + (s.landing?.spec.dock?.run ?? 0));
const bowed = (s: Ship) => s.landing?.spec.dock?.at === 'bow';
/** Is there anything aboard, or on its way back, to take more men in? */
const ferry = (w: World, s: Ship) => s.landing!.stock.some((q) => q.n > 0) || s.landing!.davit.some(Boolean) || w.craft.some((c) => c.home === s.id && !settled(c) && !stays(c.def));
const mine = (w: World, s: Ship) => w.craft.filter((c) => c.home === s.id);

/** Send the landing craft to a place on the shore. Where there is no shore a zone is marked, with a strip of beach. */
export function landTroops(w: World, s: Ship, x: number, y: number, only = ''): string | null {
  const l = s.landing; if (!l) return 'This ship carries no landing craft'; if (s.sunk || s.out) return 'The ship is lost'; if (s.depth > 0.3 || s.orderDepth > 0.3) return 'Surface first'; if (l.hold <= 0 && !w.craft.some((c) => c.home === s.id && c.troops > 0)) return 'All troops are already ashore'; if (l.spec.stock.length && !ferry(w, s)) return 'Everything that can land is ashore'; const kinds = [...new Set([...l.stock.map((q) => q.type), ...l.spec.davits.map((q) => q.craft)])].filter((q) => !only || q === only).map((q) => CRAFT[q]); if (!kinds.length) return 'No landing craft aboard'; if (kinds.every((q) => w.weather.wind > seaLimit(q))) return `Sea too rough for ${kinds[0].name}: wind force ${Math.round(w.weather.wind)}, limit ${seaLimit(kinds[0])}`; const deep = w.bottom(s.x, s.y); if (kinds.every((q) => q.bed && q.bed < deep)) return `Too deep here for ${kinds[0].name}: ${Math.round(deep)} m, limit ${kinds[0].bed} m`;
  let z = w.zones.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
  if (z) { const me = toShore(z, s.x, s.y); if (z.isle && !l.show && (me.off < (bowed(s) ? closest(s) : 500) || Math.abs(me.a) > z.w * 0.5 + me.off * 1.5)) return `Bring her round to the sea off ${z.name} first`; const q = toShore(z, x, y); if (Math.abs(q.a) > z.w * 0.5 + 600 || Math.abs(q.off) > 2500) return `No beach there. Pick a spot on ${z.name}`; const a = clamp(q.a, -z.w * 0.3, z.w * 0.3), p = fromShore(z, a, 0); x = p.x; y = p.y; }
  else {
    const d = Math.hypot(x - s.x, y - s.y); if (d < 2500) return 'Too close: mark a landing zone at least 2.5 km off'; if (d > 40000) return 'Too far for the landing craft';
    if (w.ships.some((o) => !o.sunk && Math.hypot(o.x - x, o.y - y) < 4500 && o !== s)) return 'Ships are too close to that spot';
    z = newZone({ x, y, hdg: bearing(s.x, s.y, x, y), side: s.side }); w.zones.push(z);
  }
  if (Math.hypot(x - s.x, y - s.y) > 45000) return 'Too far for the landing craft';
  l.only = only; l.goal = { x, y, hdg: z.hdg }; l.drill = false; l.home = false; l.done = false; if (l.st === 'idle' || l.st === 'close') l.st = 'open'; w.msg(s.side, `${s.name}: landing force away to ${z.name}`, 1); return null;
}
/** Swim out, circle and come home, with nobody landed. */
export function drill(s: Ship) { const l = s.landing; if (l && l.st === 'idle' && s.depth < 0.3 && s.orderDepth < 0.3) { l.st = 'open'; l.goal = null; l.drill = true; l.home = false; l.done = false; } }
export function recallCraft(w: World, s: Ship) {
  const l = s.landing; if (!l) return; const legs = mine(w, s).filter((c) => settled(c) && stays(c.def)); if (l.st === 'idle' || l.st === 'close') { if (!legs.length) return; l.st = 'open'; l.drill = false; }
  l.home = true; for (const c of legs) { if (w.ground) w.ground.squads = w.ground.squads.filter((q) => q.mech !== c.uid); set(w, c, 'back'); } for (const c of mine(w, s)) if (c.st === 'form' || c.st === 'run' || c.st === 'beach') set(w, c, 'back'); w.msg(s.side, `${s.name}: landing craft recalled`, 1);
}

function set(w: World, c: Craft, st: St) { c.st = st; c.t0 = w.t; }
const sgn = (d: Dock) => (d.at === 'stern' ? 1 : -1);
/** Where boats wait: departing waves to port, returning ones to starboard, clear of the opening. */
function rally(w: World, s: Ship, c: Craft, back: boolean) {
  const l = s.landing!, d = c.davit >= 0 ? null : l.spec.dock!, side = c.davit >= 0 ? Math.sign(l.spec.davits[c.davit].y) : back ? -1 : 1, r = c.def.air ? 150 : 45 + l.waveN * (c.def.len + 6) * 0.17;
  const p = w.toWorld(s, d ? (d.at === 'stern' ? -s.cls.L / 2 - 140 - r * 0.4 : s.cls.L / 2 - 20 + (d.run ?? 0)) : 0, side * (s.cls.B / 2 + r + 60 + c.def.len)), a = (w.t * Math.max(2, c.def.kts * KTS * 0.55)) / r + (c.slot * 6.2832) / Math.max(1, l.waveN); return { x: p.x + Math.cos(a) * r, y: p.y - Math.sin(a) * r };
}
/** Steer round any ship in the way: go for the corner of a box about her that makes the shortest path. */
function around(w: World, c: Craft, tx: number, ty: number) {
  for (const s of w.ships) {
    if (s.depth > 2 || (s.sunk && s.sinkT > 130)) continue; const hx = s.cls.L / 2 + 22 + c.def.len / 2, hy = s.cls.B / 2 + 14 + c.def.len / 2, ix = hx - 15, iy = hy - 9, reach = hx + 700; if (Math.hypot(s.x - c.x, s.y - c.y) > reach) continue;
    const a = w.local(s, c.x, c.y), b = w.local(s, tx, ty); if (!cross(a.x, a.y, b.x, b.y, ix, iy)) continue;
    let best = 1e12, q = { x: 0, y: 0 }; const inside = Math.abs(a.x) < ix && Math.abs(a.y) < iy; if (inside) { q = { x: a.x + Math.sign(b.x - a.x) * 6, y: Math.sign(a.y || 1) * (hy + 8) }; }
    else for (const u of [1, -1]) for (const v of [1, -1]) { const p = { x: u * (hx + 6), y: v * (hy + 6) }, e = cross(a.x, a.y, p.x, p.y, ix, iy) ? 1e6 : 0, f = Math.hypot(p.x - a.x, p.y - a.y) + Math.hypot(p.x - b.x, p.y - b.y) + e + (Math.hypot(p.x - a.x, p.y - a.y) < 14 ? 1e5 : 0); if (f < best) { best = f; q = p; } }
    return w.toWorld(s, q.x, q.y);
  }
  return { x: tx, y: ty };
}
/** Does a segment pass through a box about the origin? */
function cross(ax: number, ay: number, bx: number, by: number, hx: number, hy: number) { let t0 = 0, t1 = 1; for (const [p, d, h] of [[ax, bx - ax, hx], [ay, by - ay, hy]]) { if (Math.abs(d) < 1e-9) { if (Math.abs(p) >= h) return false; continue; } const u = (-h - p) / d, v = (h - p) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } return t0 < t1; }

/** Sinking of a ship for this kind of craft, m. Tractors roll down the gate, everything else needs water in the dock. */
const trimFor = (a: Amph, d: CraftDef) => (d.swims && a.dock ? Math.min(a.sink, Math.max(0, a.dock.z - 0.1)) : a.sink);
/** Where craft n of its kind stands inside, ship-local. The deepest row is filled first, so the last one in is the first out. `shown`: false where the space ends before the row does. */
export function berthOf(a: Amph, type: string, n: number, all: number) {
  const d = a.dock!, c = CRAFT[type], cols = Math.max(1, Math.floor((d.half * 2 - 0.6) / (c.beam + 0.75))), step = c.len + 1.3, first = c.len / 2 + 10, most = Math.max(1, Math.floor((d.deep - first - c.len / 2 - 0.5) / step) + 1), rows = Math.ceil(all / cols), row = rows - 1 - Math.floor(n / cols), k = Math.min(row, most - 1);
  return { x: d.x + sgn(d) * (first + k * step), y: ((n % cols) - (Math.min(cols, all) - 1) / 2) * (c.beam + 0.75), shown: row < most };
}
/** The place `s` metres along a route, and which way it leads there. */
export function along(r: Route, s: number): { x: number; y: number; z: number; a: number } {
  s = clamp(s, 0, r.len); for (let i = 1; ; i++) { const p = r.p[i - 1], q = r.p[i], l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); if (s > l && i < r.p.length - 1) { s -= l; continue; } const k = l ? Math.min(1, s / l) : 0; return { x: p[0] + (q[0] - p[0]) * k, y: p[1] + (q[1] - p[1]) * k, z: p[2] + (q[2] - p[2]) * k, a: Math.atan2(q[1] - p[1], q[0] - p[0]) }; }
}
/** One step of somebody walking through the ship, outward or home. Nobody walks into the one before, or onto the ramp before it is where it should be. True at the end of the way. */
function stroll(w: World, s: Ship, l: Landing, c: Craft, dt: number): boolean {
  const r = c.way!, out = c.st === 'out', ds = dt * (c.def.len > 20 ? 3 : 4.6), next = out ? r.s + ds : r.s - ds, wait = r.tip !== null && Math.abs(l.tip - r.tip) > 0.01 && (out ? r.s <= r.from && next > r.from : r.s >= r.to && next < r.to);
  const shut = wait || w.craft.some((o) => o !== c && o.home === c.home && o.st === c.st && (o.t0 < c.t0 || (o.t0 === c.t0 && o.uid < c.uid)) && (o.way || out) && Math.hypot(o.lx - c.lx, o.ly - c.ly) < (o.def.len + c.def.len) * 0.5 + 1 && (!o.way || Math.abs(along(o.way, o.way.s).z - along(r, r.s).z) < 6)); if (!shut) r.s = clamp(next, 0, r.len);
  const at = along(r, r.s), h = c.hdg; c.lx = at.x; c.ly = at.y; c.z = at.z + (c.def.low ?? 0); place(w, s, c); c.hdg = shut ? h : wrap(h + clamp(wrap(s.hdg - at.a + (out ? 0 : Math.PI) - h), -1.1 * dt, 1.1 * dt)); return out ? r.s >= r.len : r.s <= 0;
}
/** The ramp goes where the next one needs it, as long as nobody is on it. */
function tilt(w: World, s: Ship, l: Landing, dt: number) {
  const own = w.craft.filter((c) => c.home === s.id && c.way && c.way.tip !== null), out = (c: Craft) => c.st === 'out'; if (own.some((c) => c.way!.s < c.way!.to && c.way!.s > c.way!.from)) return; const n = own.find((c) => (out(c) ? c.way!.s <= c.way!.from : c.way!.s >= c.way!.to)); l.tip = approach(l.tip, n ? n.way!.tip! : l.st === 'work' ? l.tip : 0, dt / 7);
}
/** Down a long bow ramp, on wheels, tracks or a cushion, until the water carries it. */
function ramped(l: Landing, d: Dock, run: number, c: Craft) {
  if (c.way) { const H = c.def.len * 0.38, f = c.st === 'out' ? 1 : -1, a = along(c.way, c.way.s + H), b = along(c.way, c.way.s - H), m = along(c.way, c.way.s); return { z: m.z + (c.def.low ?? 0) - l.low, pitch: Math.atan2(b.z - a.z, H * 2) * f, wet: -1 }; }
  if (c.davit >= 0 || (c.st !== 'out' && c.st !== 'dock') || Math.abs(c.ly) > d.half + 3) return null; const low = c.def.low ?? 0, H = c.def.len * 0.38, z = (x: number) => Math.max(0, d.z - l.low + low - (Math.max(0, x - d.x) * (d.z + 1.4)) / run), q = c.st === 'out' ? 1 : -1, a = z(c.lx + q * H), b = z(c.lx - q * H), sea = d.x + (run * (d.z + low)) / (d.z + 1.4);
  return { z: (a + b) / 2, pitch: Math.atan2(b - a, H * 2), wet: q > 0 ? c.lx + H - sea : -1 };
}
/** How a swimming tractor lies on its way over the gate: height of its waterline mark, nose down in radians, and metres its nose has gone since it met the water. The nose goes under, comes up and settles. */
export function wade(l: Landing, c: Craft): { z: number; pitch: number; wet: number } | null {
  const d = l.spec.dock, low = c.def.low; if (d?.run) return ramped(l, d, d.run, c); if (!d || !low || c.davit >= 0 || (c.st !== 'out' && c.st !== 'dock')) return null; const q = sgn(d), out = c.st === 'out' ? 1 : -1, hinge = q > 0 ? d.x : d.x - 6.8, F = (q > 0 ? d.z : d.z - 0.2) - l.low, G = d.top - d.z, s = q * (hinge - c.lx), H = c.def.len * 0.38, slope = Math.sin(GATE), long = G * Math.cos(GATE);
  const ground = (u: number) => F + low - (u <= 0 ? 0 : u < long ? (u * slope) / Math.cos(GATE) : G * slope + (u - long) * 1.1), float = (() => { let u = 0; while (u < long + 9 && ground(u) > 0) u += 0.2; return u; })(), end = (u: number, a: number) => { const p = u - float; return Math.max(ground(u), 0) - (p > 0 && out > 0 ? a * Math.sin((Math.min(p, 21) * Math.PI) / 7) * Math.exp(-p / 8) : 0); };
  const nose = end(s + out * H, 1), tail = end(s - out * H, 0.35); return { z: (nose + tail) / 2, pitch: Math.atan2(tail - nose, H * 2), wet: out > 0 ? s + H - float : -1 };
}
/** The stern gate goes this far below the level, rad. */
export const GATE = 0.23;
function spawn(w: World, s: Ship, type: string, davit: number): Craft {
  const l = s.landing!, def = CRAFT[type], d = l.spec.dock, v = davit >= 0 ? l.spec.davits[davit] : null, n = l.drill ? 0 : Math.min(def.troops, l.hold); l.hold -= n;
  const c: Craft = { uid: w.uid++, def, side: s.side, home: s.id, x: s.x, y: s.y, hdg: s.hdg, v: 0, hp: def.hp, fuel: 1, troops: n, st: v ? 'lower' : 'out', slot: l.waveN++, wave: l.wave, t0: w.t, lx: v ? v.x : 0, ly: v ? v.y : 0, z: v ? v.z : 0, davit, tx: 0, ty: 0, seen: [false, false] };
  if (v) c.slot = davit; else { const q = l.stock.find((e) => e.type === type)!, all = l.spec.stock.find((e) => e[0] === type)?.[1] ?? q.n + 1, b = berthOf(l.spec, type, q.n, all), I = d?.inside; if (I) { const o = I.of(type)[all - 1 - q.n]; c.way = { ...I.route(type, all - 1 - q.n), s: 0 }; c.lx = o.x; c.ly = o.y; c.z = o.z + (def.low ?? 0); place(w, s, c); c.hdg = wrap(s.hdg - (o.r ?? 0)); w.craft.push(c); return c; } c.lx = b.x; c.ly = b.y; } place(w, s, c); w.craft.push(c); return c;
}
/** Ship-local place to world. Craft leave a stern dock stern to the land, an air-cushion or swimming one bow first. */
function place(w: World, s: Ship, c: Craft) { const p = w.toWorld(s, c.lx, c.ly), d = s.landing!.spec.dock; c.x = p.x; c.y = p.y; c.hdg = c.davit >= 0 || d?.at === 'bow' ? s.hdg : wrap(s.hdg + Math.PI); c.v = s.spd; }

const bedAt = (w: World, l: Landing) => { const s = w.ships.find((q) => q.landing === l); return s ? w.bottom(s.x, s.y) : 0; };
const fit = (w: World, l: Landing, type: string) => /* over too much water for its hull it waits aboard */ !(CRAFT[type].bed && CRAFT[type].bed! < bedAt(w, l)) && (!l.only || l.only === type) && w.weather.wind <= seaLimit(CRAFT[type]);
function shipSecond(w: World, s: Ship) {
  const l = s.landing!; if (l.st === 'idle') return; const own = mine(w, s), d = l.spec.dock, R = w.t;
  /* tractors follow each other out closely */ if (l.lane >= 0 && !own.some((c) => c.uid === l.lane && ((c.st === 'dock' && !c.way && !(d?.inside && (Math.abs(c.ly) < 0.4 || Math.hypot(c.lx - d.x - d.run! - c.def.len * 0.5 - 30, c.ly) < (c.def.len > 20 ? 20 : 60)))) || (c.st === 'out' && !(c.def.swims && R - c.t0 > 5))))) l.lane = -1;
  /* told to dive: nobody else goes out, and those outside are called in, so that she can shut herself */ if (s.orderDepth > 0.3 && l.st !== 'close') { l.home = true; if (l.st === 'open') l.st = 'close'; }
  if (l.st === 'open') { if (s.spd < 3.4 * KTS && l.gate >= 1 && Math.abs(l.low - l.trim) < 0.02) { l.st = 'work'; l.next = R; l.type = ''; } return; }
  if (l.st === 'close') { if (l.gate <= 0 && l.low <= 0.01) { l.st = 'idle'; l.home = false; l.goal = null; } return; }
  // One kind of craft at a time makes a wave: they form up together and go in together.
  const left = l.drill ? !l.done : l.hold > 0 && ferry(w, s), go = !l.home && left, I = d?.inside; /* from several levels they leave in the order that empties one after another */ const turn = I && I.turn((k) => l.spec.stock.find((e) => e[0] === k)![1] - l.stock.find((e) => e.type === k)!.n, (k) => { const q = l.stock.find((e) => e.type === k)!; return q.n > 0 && q.next <= R && fit(w, l, k); });
  if (go && l.lane < 0 && R >= l.next) {
    if (!l.type) { const k = I ? l.stock.find((q) => q.type === turn?.kind) : l.stock.find((q) => q.n > 0 && q.next <= R && fit(w, l, q.type)); if (k) { l.group = turn?.group ?? -1; if (I && l.goal && !l.drill) w.msg(s.side, `${s.name}: ${k.type === 'lvtp7' ? 'tractors' : CRAFT[k.type].name.replace(/^\S+ (Mk \S+ )?/, '') + 's'} going ashore`, 0); l.type = k.type; l.wave++; l.waveN = 0; l.formT = R; } else if (l.davit.some((q, i) => q && l.davitNext[i] <= R && fit(w, l, l.spec.davits[i].craft))) { l.type = 'davit'; l.wave++; l.waveN = 0; l.formT = R; l.davit.forEach((q, i) => { if (q && l.davitNext[i] <= R && fit(w, l, l.spec.davits[i].craft) && (l.drill || l.hold > 0)) { spawn(w, s, l.spec.davits[i].craft, i); l.davit[i] = false; } }); l.waveN = l.spec.davits.length; } }
    else if (l.type !== 'davit' && (!I || turn?.group === l.group)) { if (turn) l.type = turn.kind; const k = l.stock.find((q) => q.type === l.type)!; l.trim = trimFor(l.spec, CRAFT[l.type]); if (k.n > 0 && k.next <= R && d && Math.abs(l.low - l.trim) < 0.02) { k.n--; l.lane = spawn(w, s, k.type, -1).uid; l.next = R + 2; } }
  }
  if (l.type) {
    const forming = mine(w, s).filter((c) => c.wave === l.wave && (c.st === 'out' || c.st === 'lower' || c.st === 'form')), k = l.stock.find((q) => q.type === l.type), more = I ? go && turn?.group === l.group : go && !!k && k.n > 0 && k.next <= R; if (more) l.formT = R;
    else if (!forming.length) l.type = '';
    else if (forming.every((c) => c.st === 'form') && R - l.formT > (l.drill ? 45 : 20)) { for (const c of forming) { set(w, c, l.goal && !l.home ? 'run' : 'back'); } l.type = ''; if (l.drill && !l.stock.some((q) => q.n > 0 && q.next <= R) && !l.davit.some((q, i) => q && l.davitNext[i] <= R)) l.done = true; if (l.goal && !l.home && !l.drill) w.msg(s.side, `${s.name}: wave ${l.wave}, ${forming.length} ${forming[0].def.name} heading in`, 0); }
  }
  // Let the craft waiting closest come in; those that need the gate take it in turn.
  for (const c of own) if (c.st === 'back') {
    const p = c.davit >= 0 ? w.toWorld(s, l.spec.davits[c.davit].x, Math.sign(l.spec.davits[c.davit].y) * (s.cls.B / 2 + c.def.beam + 24)) : rally(w, s, c, true); if (Math.hypot(p.x - c.x, p.y - c.y) > (c.davit >= 0 ? 60 : 170 + c.def.len)) continue;
    if (c.davit >= 0) { local(w, s, c); set(w, c, 'hoist'); } else if (l.lane < 0 && (!l.type || !go) && !own.some((o) => o.st === 'out')) { /* the one that shuts the ramp comes in last */ if (d?.inside && home(l, own, c).blocks && own.some((o) => o !== c && !settled(o))) continue; const t = trimFor(l.spec, c.def); /* those the dock is ready for come in first */ if (Math.abs(l.low - t) > 0.02) { if (Math.abs(l.trim - l.low) < 0.02 && !own.some((o) => o !== c && o.st === 'back' && trimFor(l.spec, o.def) === l.trim)) l.trim = t; continue; } l.lane = c.uid; local(w, s, c); set(w, c, 'dock'); }
  }
  if (!own.some((c) => !settled(c)) && !go) { l.st = 'close'; if (!l.drill) w.msg(s.side, `${s.name}: ${l.hold <= 0 ? 'all troops landed, ' : ''}${own.length ? '' : 'craft recovered, '} ${d ? (d.doors ? 'closing the bow doors' : 'closing the stern gate') : 'boats secured'}`, 1); }
}
/** The place a craft coming home will take. */
function home(l: Landing, own: Craft[], c: Craft): Route { const n = l.stock.find((e) => e.type === c.def.id)!.n + own.filter((o) => o !== c && o.st === 'dock' && o.way && o.def === c.def).length, all = l.spec.stock.find((e) => e[0] === c.def.id)![1]; return l.spec.dock!.inside!.route(c.def.id, Math.max(0, all - 1 - n)); }
function local(w: World, s: Ship, c: Craft) { const p = w.local(s, c.x, c.y); c.lx = p.x; c.ly = p.y; }

function move(w: World, c: Craft, dt: number) {
  const s = w.ships[c.home], l = s?.landing, gone = !s || s.sunk || s.out, wet = !!c.def.bed && c.st !== 'march', V = c.def.kts * KTS * (wet ? 0.5 : 1), k = c.def.bed ? 1 : 1 - Math.max(0, w.weather.wind - 4) * (c.def.air ? 0.08 : 0.05);
  if (gone && c.st !== 'run' && c.st !== 'beach' && c.st !== 'ashore' && !settled(c)) {
    // Another ship with a dock and room takes them in; failing that they go to the beach and stay.
    if (c.st === 'out' || c.st === 'lower' || c.st === 'dock' || c.st === 'hoist') { if (Math.abs(c.lx) < s.cls.L / 2 && c.z > 1.5) { lose(w, c); return; } }
    c.z = 0; const o = w.ships.filter((q) => q.side === c.side && !q.sunk && !q.out && q.landing?.spec.dock && c.davit < 0 && q.landing.spec.dock.half * 2 > c.def.beam && q.landing.st === 'work').sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0];
    if (o) { c.home = o.id; if (!o.landing!.stock.some((q) => q.type === c.def.id)) o.landing!.stock.push({ type: c.def.id, n: 0, next: 0 }); set(w, c, 'back'); } else if (w.zones.length) set(w, c, 'run'); else { c.v = approach(c.v, 0, dt); set(w, c, 'stay'); } return;
  }
  const age = w.t - c.t0;
  if (c.way && (c.st === 'out' || c.st === 'dock')) { if (!stroll(w, s, l!, c, dt)) return; c.way = undefined; if (c.st === 'dock') { const st = l!.stock.find((e) => e.type === c.def.id)!; st.n++; st.next = w.t + (l!.drill ? 1e9 : c.def.len > 20 ? 600 : 180); stow(w, c, l!); } return; }
  if (c.st === 'out') { const d = l!.spec.dock!, q = sgn(d); c.lx -= q * dt * (c.def.air ? 3.2 : c.def.len > 20 ? 1.8 : 2.4); place(w, s, c); if (q * (d.x - c.lx) > c.def.len * 0.5 + 24 + (d.run ?? 0)) { /* off the ramp, and in the water */ c.z = 0; set(w, c, stays(c.def) && l!.goal && !l!.home ? 'run' : 'form'); c.v = Math.max(2, s.spd); } return; }
  if (c.st === 'dock') {
    const d = l!.spec.dock!, q = sgn(d), sp = dt * (c.def.air ? 3.4 : 2.2), gx = d.x - q * (c.def.len * 0.5 + 30 + (d.run ?? 0)), lined = Math.abs(c.ly) < 0.4 || q * (c.lx - d.x) > 0; if (d.inside && !lined && w.craft.some((o) => o !== c && o.home === c.home && o.st === 'dock' && !o.way && o.t0 < c.t0 && Math.hypot(o.lx - c.lx, o.ly - c.ly) < (o.def.len + c.def.len) * 0.5 + 6)) { const h = c.hdg; place(w, s, c); c.hdg = h; return; } if (!lined) { const tx = q * (c.lx - gx) > 0 ? gx - q * 6 : gx, m = Math.hypot(tx - c.lx, c.ly) || 1; if (Math.abs(c.ly) < s.cls.B / 2 + c.def.len || q * (c.lx - gx) < 8) { c.lx += ((tx - c.lx) / m) * Math.min(m, sp * 1.6); c.ly -= (c.ly / m) * Math.min(m, sp * 1.6); } else c.lx -= q * sp * 1.6; } else { if (q * (c.lx - d.x) < c.def.len) c.ly = 0; c.lx += q * sp; }
    if (d.inside && lined && w.craft.some((o) => o !== c && o.home === c.home && o.st === 'dock' && o.t0 < c.t0 + (o.way ? 1e9 : 0) && Math.abs(o.ly) < 6 && o.lx <= c.lx && c.lx - o.lx < (o.def.len + c.def.len) * 0.5 + 2)) c.lx += sp;
    if (d.inside && lined && c.lx <= d.x) { const r = home(l!, w.craft.filter((o) => o.home === c.home), c); c.way = { ...r, s: r.len }; c.t0 = w.t; return; }
    const h = c.hdg; place(w, s, c); const want = lined ? wrap(s.hdg + (q > 0 ? 0 : Math.PI)) : bearing(c.x, c.y, w.toWorld(s, gx, 0).x, w.toWorld(s, gx, 0).y); c.hdg = wrap(h + clamp(wrap(want - h), -0.5 * dt, 0.5 * dt));
    const st = l!.stock.find((e) => e.type === c.def.id)!, b = berthOf(l!.spec, c.def.id, st.n, Math.max(st.n + 1, l!.spec.stock.find((e) => e[0] === c.def.id)?.[1] ?? 0)); if (lined && q * (c.lx - d.x) > c.def.len) { const e = clamp(b.y - c.ly, -0.45 * sp, 0.45 * sp); c.ly += e; }
    if (q * (c.lx - b.x) > 0) { st.n++; st.next = w.t + (l!.drill ? 1e9 : c.def.air ? 420 : c.def.len > 20 ? 600 : 180); stow(w, c, l!); } return;
  }
  if (c.st === 'lower' || c.st === 'hoist') {
    const p = l!.spec.davits[c.davit], q = Math.sign(p.y), out = q * (s.cls.B / 2 + c.def.beam / 2 + 0.9), y0 = Math.max(Math.abs(out), Math.abs(p.y)) * q;
    if (c.st === 'lower') { if (Math.abs(y0 - c.ly) > 0.05 && c.z > 0) c.ly = approach(c.ly, y0, dt * 0.5); else if (c.z > 0) c.z = Math.max(0, c.z - dt * 0.3); else { c.ly += q * dt * 1.6; if (Math.abs(c.ly) > s.cls.B / 2 + 16) { set(w, c, 'form'); c.v = Math.max(1.5, s.spd); } } }
    else if (c.z <= 0 && Math.hypot(c.lx - p.x, c.ly - y0) > 0.3) { const m = Math.hypot(c.lx - p.x, c.ly - y0), e = Math.min(m, dt * 2); c.lx += ((p.x - c.lx) / m) * e; c.ly += ((y0 - c.ly) / m) * e; }
    else if (c.z < p.z) { c.lx = p.x; c.z = Math.min(p.z, c.z + dt * 0.3); } else { c.ly = approach(c.ly, p.y, dt * 0.5); if (Math.abs(c.ly - p.y) < 0.02) { l!.davit[c.davit] = true; l!.davitNext[c.davit] = w.t + (l!.drill ? 1e9 : 120); stow(w, c, l!); return; } }
    const h = c.hdg; place(w, s, c); c.hdg = wrap(h + clamp(wrap(s.hdg - h), -0.4 * dt, 0.4 * dt)); return;
  }
  if (c.st === 'ashore' && stays(c.def)) { if (age < 2) return; const z = near(w, c), n = c.troops; if (z) z.ashore[c.side] += n; w.landed[c.side] += n; c.troops = 0; if (w.ground && !w.ground.show && w.ground.side === c.side) { enlist(w, c, Math.max(n, 4)); set(w, c, 'stay'); } else set(w, c, 'march'); return; }
  if (c.st === 'ashore') { if (age > c.def.unload) { const z = near(w, c); if (z) z.ashore[c.side] += c.troops; w.landed[c.side] += c.troops; disembark(w, c.side, c.x, c.y, z?.hdg ?? c.hdg, c.troops, bringsTank(c.def)); c.troops = 0; set(w, c, gone ? 'stay' : 'back'); } return; }
  if (c.st === 'stay') return;
  if (c.fuel <= 0) { c.v = approach(c.v, 0, dt * 0.5); if (c.t0 >= 0 && c.v < 0.05) { w.msg(c.side, `${c.def.name} out of fuel, crew taken off`, 1); lose(w, c, true); } return; }
  /* its feet find the bottom, and next to the ship lines bring it up to the ramp */ if (wet) c.z = approach(c.z, c.st === 'back' && Math.hypot(s.x - c.x, s.y - c.y) < s.cls.L / 2 + 320 ? 0 : Math.min(0, c.def.low! - Math.min(c.def.bed!, w.bottom(c.x, c.y))), 2.5 * dt); else if (c.def.bed) c.z = 0;
  let tx = c.tx, ty = c.ty, want = V * k;
  if (w.tick % 5 === c.uid % 5 || age < 0.3) {
    const z = near(w, c);
    if (c.st === 'form') { const p = rally(w, s, c, false); tx = p.x; ty = p.y; }
    else if (c.st === 'back') { const p = c.davit >= 0 ? w.toWorld(s, l!.spec.davits[c.davit].x, Math.sign(l!.spec.davits[c.davit].y) * (s.cls.B / 2 + c.def.beam + 24)) : rally(w, s, c, true); tx = p.x; ty = p.y; if (z) { const q = toShore(z, c.x, c.y); if (q.off - shoreAt(z, q.a) < 60 + c.def.len) { const o = fromShore(z, q.a, shoreAt(z, q.a) + 220); tx = o.x; ty = o.y; } } }
    else if (z && stays(c.def)) { const o = post(w, z, c, l?.goal ?? z, c.st === 'march'); tx = o.x; ty = o.y; if (c.st === 'march' && Math.hypot(tx - c.x, ty - c.y) < 4) { c.v = 0; set(w, c, 'stay'); return; } }
    else if (z) { const g = l?.goal ?? z, a0 = toShore(z, g.x, g.y).a, n = Math.max(1, l?.spec.davits.length && c.davit >= 0 ? l.spec.davits.length : w.craft.filter((q) => q.home === c.home && q.wave === c.wave).length), a = clamp(a0 + (c.slot - (n - 1) / 2) * (c.def.beam * 2 + 14) + (c.wave % 3 - 1) * 40, -z.w * 0.4, z.w * 0.4), sh = shoreAt(z, a), q = toShore(z, c.x, c.y), o = fromShore(z, a, q.off - sh > 700 ? sh + 600 : c.st === 'beach' ? sh - c.def.inland - 30 : sh - 20); tx = o.x; ty = o.y; }
    const p = around(w, c, tx, ty); c.tx = tx = p.x; c.ty = ty = p.y;
  }
  const gap = Math.hypot(tx - c.x, ty - c.y); if (c.st === 'march') want = Math.min(want, c.def.bed ? V : 2.6, 0.5 + gap * 0.3); const b = bearing(c.x, c.y, tx, ty), dh = wrap(b - c.hdg);
  if (c.st === 'form' || (c.st === 'back' && gap < 200)) want = Math.min(want, Math.max(1, s.spd) + gap * 0.12); if (Math.abs(dh) > 0.5) want = Math.min(want, Math.max(V * 0.35, c.def.turn * gap * 0.8));
  const side = berth(w, c); if (side < 160 && c.st !== 'beach') want = Math.min(want, 5 + Math.max(0, side) * 0.1);
  const z = near(w, c), off = z ? clearOf(z, c.x, c.y) : 1e9; if (off < 40 + c.def.len && c.st !== 'back') want = Math.min(want, c.def.air ? 9 : c.def.swims ? 4 : 2.4);
  // A swimmer walks backward off the beach only if it must; boats back away and turn.
  const astern = c.st === 'back' && off < c.def.len * 1.6 && !c.def.air && !c.def.swims; if (astern) { c.v = approach(c.v, -1.8, dt * 0.6); } else { c.hdg = wrap(c.hdg + clamp(dh, -c.def.turn * dt, c.def.turn * dt)); c.v = approach(c.v, want, dt * (c.def.air ? (c.v > want ? 2.2 : 0.9) : 0.5)); }
  c.x += Math.sin(c.hdg) * c.v * dt; c.y += Math.cos(c.hdg) * c.v * dt; c.fuel -= (Math.abs(c.v) * dt) / (c.def.km * 1000);
  if (c.st === 'run' && off < 260) set(w, c, 'beach'); if (c.st === 'beach' && off < (c.def.inland ? -c.def.inland : c.def.len * 0.45)) { c.v = 0; set(w, c, 'ashore'); }
}
const near = (w: World, c: Craft) => w.zones.length < 2 ? w.zones[0] : w.zones.reduce((a, b) => (Math.hypot(a.x - c.x, a.y - c.y) < Math.hypot(b.x - c.x, b.y - c.y) ? a : b));
/** Where a fighting walker crosses the waterline, and the place inland where it takes up its post: those that came first stand farthest in, the big ones in a row of their own. */
function post(w: World, z: Zone, c: Craft, g: { x: number; y: number }, up: boolean) {
  const all = AMPH[w.ships[c.home].cls.id]?.stock.filter((q) => stays(CRAFT[q[0]])) ?? [], huge = c.def.len > 20, k = huge ? 3 : 8, step = huge ? 62 : 27, a = clamp(toShore(z, g.x, g.y).a + ((c.slot % k) - (k - 1) / 2) * step, -z.w * 0.4, z.w * 0.4), sh = shoreAt(z, a); if (!up) return fromShore(z, a, toShore(z, c.x, c.y).off - sh > 160 ? sh + 120 : sh - c.def.inland - 30);
  const rows = Math.ceil(all.reduce((n, q) => n + (CRAFT[q[0]].len > 20 ? 0 : q[1]), 0) / 8), n = w.craft.filter((o) => o !== c && o.home === c.home && o.def.len < 20 && settled(o) && o.t0 < c.t0).length; return fromShore(z, a, sh - 110 - (huge ? rows * 26 + 50 : Math.max(0, rows - 1 - Math.floor(n / 8)) * 26));
}
/** Metres of clear water to the nearest ship's side. A craft that touches one is fended off. */
function berth(w: World, c: Craft) {
  let best = 1e9; if (c.z < -30) return best; for (const s of w.ships) { if (s.depth > 2 || (s.sunk && s.sinkT > 130) || Math.abs(s.x - c.x) > 500 || Math.abs(s.y - c.y) > 500) continue; const p = w.local(s, c.x, c.y), hx = s.cls.L / 2 + c.def.len / 2 + 1, hy = s.cls.B / 2 + c.def.beam / 2 + 1, ex = Math.abs(p.x) - hx, ey = Math.abs(p.y) - hy, d = Math.hypot(Math.max(0, ex), Math.max(0, ey)); best = Math.min(best, d); if (ex < 0 && ey < 0) { const q = ey > ex ? w.toWorld(s, p.x, Math.sign(p.y || 1) * hy) : w.toWorld(s, Math.sign(p.x || 1) * hx, p.y), m = Math.hypot(q.x - c.x, q.y - c.y) || 1, e = Math.min(1, 3 / m); c.x += (q.x - c.x) * e; c.y += (q.y - c.y) * e; c.v = Math.min(c.v, Math.max(2, s.spd + 1)); } }
  return best;
}
function stow(w: World, c: Craft, l: Landing) { l.hold += c.troops; c.troops = 0; w.craft.splice(w.craft.indexOf(c), 1); if (l.lane === c.uid) l.lane = -1; }
/** `saved`: the men are taken off by other boats and go back to the ship. */
function lose(w: World, c: Craft, saved = false) { const l = w.ships[c.home]?.landing; if (saved && l && !w.ships[c.home].sunk) l.hold += c.troops; else w.drowned[c.side] += c.troops; c.troops = 0; c.hp = 0; const i = w.craft.indexOf(c); if (i >= 0) w.craft.splice(i, 1); if (l?.lane === c.uid) l.lane = -1; }

const PUSH = new Set<St>(['form', 'run', 'back', 'march']);
/** Every simulation step. */
export function landingStep(w: World, dt: number) {
  groundStep(w, dt);
  if (w.tick % 10 === 0) { for (const s of w.ships) if (s.landing && !s.sunk && !s.out) shipSecond(w, s); if (w.zones.length) shoals(w); if (w.craft.length) look(w); objective(w); }
  for (const s of w.ships) { const l = s.landing; if (!l) continue; if (s.sunk || s.out) { if (l.hold > 0 && s.sunk) { w.drowned[s.side] += Math.round(l.hold * 0.4); w.saved[s.side] += l.hold - Math.round(l.hold * 0.4); l.hold = 0; } continue; } const open = l.st === 'open' || l.st === 'work'; if (open && l.st === 'open' && s.spd > 5 * KTS) continue; if (l.st === 'open') { const k = l.stock.find((q) => q.n > 0 && q.next <= w.t && fit(w, l, q.type)); if (k) l.trim = trimFor(l.spec, CRAFT[k.type]); } l.low = approach(l.low, open ? l.trim : 0, (dt * l.spec.sink) / 45); l.gate = approach(l.gate, open && (l.gate > 0 || l.low >= l.trim * 0.6) ? 1 : l.st === 'close' || !open ? 0 : l.gate, dt / 25); if (!l.spec.dock) l.gate = open ? 1 : 0; if (l.spec.dock?.inside) tilt(w, s, l, dt);
    if (l.spec.ramp) { const bx = s.x + Math.sin(s.hdg) * s.cls.L * 0.5, by = s.y + Math.cos(s.hdg) * s.cls.L * 0.5, out = l.show ? open : s.spd < 1.5 * KTS && w.zones.some((z) => clearOf(z, bx, by) < 300); if (out && !l.show && l.ramp === 0) w.msg(s.side, `${s.name}: bow ramp going out`, 0); l.ramp = approach(l.ramp, out ? 1 : 0, dt / 45); } }
  for (const c of w.craft.slice()) move(w, c, dt);
  // Keep them out of each other's way.
  const q = w.craft; for (let i = 0; i < q.length; i++) { const a = q[i]; if (!PUSH.has(a.st)) continue; for (let j = i + 1; j < q.length; j++) { const b = q[j]; if (!PUSH.has(b.st)) continue; const dx = b.x - a.x, dy = b.y - a.y, r = (a.def.len + b.def.len) * 0.62 + 2, d2 = dx * dx + dy * dy; if (d2 > r * r) continue; const d = Math.sqrt(d2) || 1, e = Math.min(0.12, (r - d) * 0.1); a.x -= (dx / d) * e; a.y -= (dy / d) * e; b.x += (dx / d) * e; b.y += (dy / d) * e; } }
}

/** Which craft each side has in sight. */
function look(w: World) { for (const c of w.craft) { const k = 1 - c.side; c.seen[c.side] = true; c.seen[k] = !sunken(c) && (w.ships.some((s) => s.side === k && !s.sunk && !s.out && s.depth < 2 && Math.hypot(s.x - c.x, s.y - c.y) < Math.min(w.weather.vis, (c.def.air ? 14000 : 9000) * Math.max(0.12, w.light))) || w.planes.some((p) => p.side === k && !p.dead && Math.hypot(p.x - c.x, p.y - c.y) < Math.min(w.weather.vis, 6000 * Math.max(0.12, w.light)))); } }

/** Ships keep off the beach: a warning, then the bottom. */
function shoals(w: World) {
  for (const s of w.ships) for (const z of w.zones) {
    if (s.sunk) continue; const c = clearOf(z, s.x, s.y), keep = bowed(s) ? Math.min(closest(s), 120 + s.cls.T * 38) : 120 + s.cls.T * 38; if (c > 2600) continue; const E = 40, sea = z.isle ? Math.atan2(clearOf(z, s.x + E, s.y) - clearOf(z, s.x - E, s.y), clearOf(z, s.x, s.y + E) - clearOf(z, s.x, s.y - E)) : z.hdg + Math.PI, into = wrap(sea + Math.PI), inward = Math.cos(wrap(s.hdg - into)) * Math.sign(s.spd || 1);
    if (s.ai && inward > -0.1 && c < keep + 900 + s.spd * 70) { s.waypoint = null; s.orderHdg = wrap(into + (Math.sin(wrap(s.hdg - into)) >= 0 ? 1.75 : -1.75)); s.throttle = Math.max(0.3, s.throttle); }
    if (!s.ai && inward > 0.2 && c < keep + s.spd * 90 && w.tick % 200 === 0) w.msg(s.side, 'Shoaling water ahead', 2);
    if (c < keep && s.spd > 0 && inward > 0) { s.spd *= 0.6; s.hdg = wrap(s.hdg + clamp(wrap(sea - s.hdg), -0.03, 0.03)); }
  }
}
function objective(w: World) {
  const g = w.landGoal; if (!g || w.over >= 0) return; const have = w.landed[g.side]; if (have >= g.need) { w.over = g.side; w.why = `${have} troops ashore`; return; }
  const more = w.ships.reduce((a, s) => a + (s.side === g.side && !s.sunk && !s.out && s.landing ? s.landing.hold : 0), 0) + w.craft.reduce((a, c) => a + (c.side === g.side ? c.troops : 0), 0);
  if (have + more < g.need) { w.over = 1 - g.side; w.why = 'Too few troops left to hold the beach'; } else if (g.minutes && w.t > g.minutes * 60) { w.over = 1 - g.side; w.why = 'The landing took too long'; }
}

/** Where a computer-commanded landing ship lies off the beach. True while it has something to do there. */
export function beachhead(w: World, s: Ship, steer: (s: Ship, hdg: number, throttle: number) => void) {
  const l = s.landing!, z = w.zones.find((q) => q.side === s.side); if (!z) return l.st !== 'idle'; if (l.st !== 'idle') { steer(s, s.hdg, l.spec.dock?.at === 'bow' ? 0.02 : 0.05); return true; }
  const all = w.ships.filter((o) => o.side === s.side && !o.sunk && !o.out && o.landing), i = all.indexOf(s), wait = z.isle && w.ships.some((o) => o.side === s.side && !o.ai && !o.sunk && !o.out), a = (i - (all.length - 1) / 2) * 1100; if (l.hold <= 0 || (!l.stock.some((q) => q.n) && !l.davit.some((q) => q))) { const p = fromShore(z, a, 12000), d = Math.hypot(p.x - s.x, p.y - s.y); steer(s, d < 900 ? z.hdg + Math.PI / 2 : bearing(s.x, s.y, p.x, p.y), d < 900 ? 0.15 : 0.7); return true; }
  const p = fromShore(z, a, 1900 + (i % 2) * 700 + s.cls.L), d = Math.hypot(p.x - s.x, p.y - s.y); if (d < 700) { const q = fromShore(z, clamp(a * 0.45, -z.w * 0.28, z.w * 0.28), 0); steer(s, z.hdg + Math.PI / 2, 0.05); if (!wait && l.spec.stock.length + l.spec.davits.length) landTroops(w, s, q.x, q.y); } else steer(s, bearing(s.x, s.y, p.x, p.y), d < 2500 ? 0.4 : 0.85); return true;
}

/** With no ship to shoot at, guns turn on the landing craft in sight. */
export function shootCraft(w: World, s: Ship, b: BatteryState, mounts: number[], g: Gun) {
  let best: Craft | null = null, bd = Math.min(g.engage, g.cal < 60 ? 2600 : 11000); if (!w.craft.length) return;
  for (const c of w.craft) { if (c.side === s.side || !c.seen[s.side]) continue; const d = Math.hypot(c.x - s.x, c.y - s.y); if (d > bd) continue; const r = wrap(bearing(s.x, s.y, c.x, c.y) - s.hdg); if (!mounts.some((m) => s.mounts[m].hp > 0 && Math.abs(wrap(r - s.cls.mounts[m].face * DEG)) < s.cls.mounts[m].arc * DEG)) continue; bd = d; best = c; }
  if (!best) return; const sh = solve(g, bd); if (!sh) return; const lead = sh.tof + 0.5; b.aim = { x: best.x + Math.sin(best.hdg) * best.v * lead, y: best.y + Math.cos(best.hdg) * best.v * lead }; b.ammo = 'HE'; b.salvo = 1; b.errR *= 0.9; b.errD *= 0.9;
}
/** Shell or bomb coming down at (x1, y1). True when it struck a craft. */
export function craftHit(w: World, p: Shell) {
  const r = p.gun.cal < 60 ? 0.4 : (p.bomb ? 3 * Math.cbrt(p.gun.mass) : p.gun.cal * 0.055); let struck = false;
  for (const c of w.craft.slice()) {
    if (c.z > 1 || sunken(c)) continue; const dx = p.x1 - c.x, dy = p.y1 - c.y; if (Math.abs(dx) > c.def.len + r || Math.abs(dy) > c.def.len + r) continue; const sn = Math.sin(c.hdg), cs = Math.cos(c.hdg), a = Math.max(0, Math.abs(dx * sn + dy * cs) - c.def.len / 2), b = Math.max(0, Math.abs(dy * sn - dx * cs) - c.def.beam / 2), d = Math.hypot(a, b); if (d > r) continue;
    const full = p.gun.cal < 60 ? p.gun.mass * 9 : p.bomb ? p.gun.mass * 2 : p.gun.cal * 1.1, hit = d < 0.4; if (hit) { struck = true; w.events.push({ k: 'craft', x: c.x, y: c.y, len: c.def.len, dead: false }); } c.hp -= full * (hit ? 1 : 0.55 * (1 - d / r));
    if (c.hp <= 0) { w.events.push({ k: 'craft', x: c.x, y: c.y, len: c.def.len, dead: true }); w.msg(c.side, `${c.def.name} lost${c.troops ? ` with ${c.troops} men` : ''}`, 2); w.msg(1 - c.side, `${c.def.name} sunk`, 1); lose(w, c); }
  }
  return struck;
}
