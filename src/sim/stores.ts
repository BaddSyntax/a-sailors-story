import type { Ship } from './world.ts';
import type { ShipClass } from './shipdef.ts';
import type { Load, PlaneType } from './planedefs.ts';
import { BOMBS, PLANES } from './planedefs.ts';
import { WEAPONS } from './weapons.ts';
import { KTS } from './math.ts';
import { snorting } from './subs.ts';

/* Fuel follows the propeller law: power goes with the cube of speed, and each kind of engine turns oil into
   power with its own efficiency, falling off in its own way at part load. Bunkers are sized so that the ship
   really covers her published range at her published cruising speed. */
export type Engine = 'steam' | 'reciprocating' | 'gas turbine' | 'diesel' | 'petrol' | 'nuclear';
export interface Plant { kind: Engine; /** shaft horsepower */ shp: number; /** lighting, pumps, ventilation, t/h */ hotel: number; /** bunkers, tonnes; 0 for reactors */ bunkers: number; reach: string }
const num = (t: string) => +t.replace(/,/g, '');
const kindOf = (c: ShipClass): Engine => { const p = c.power.toLowerCase(); return /reactor/.test(p) ? 'nuclear' : /gas turbine/.test(p) ? 'gas turbine' : /diesel/.test(p) ? 'diesel' : /petrol/.test(p) ? 'petrol' : /expansion|compound|reciprocating|back-acting|trunk|lever engine|beam engine|horizontal engine/.test(p) ? 'reciprocating' : 'steam'; };
/** kg of fuel per horsepower-hour at a share `l` of full power. */
export function sfc(k: Engine, l: number, year: number) {
  l = Math.max(0.01, Math.min(1, l)); switch (k) {
    case 'steam': return (year > 1950 ? 0.25 : 0.29) * (1 + 0.28 * Math.pow(1 - l, 4) + 0.012 / (l + 0.02));
    case 'gas turbine': return 0.185 * (1 + 0.1 / (l + 0.05)); case 'diesel': return 0.172 * (1 + 0.02 / (l + 0.05)); case 'petrol': return 0.225 * (1 + 0.08 / (l + 0.1)); case 'reciprocating': return 0.62; default: return 0;
  }
}
const burnAt = (c: ShipClass, p: Pick<Plant, 'kind' | 'shp' | 'hotel'>, kts: number) => { const l = Math.min(1.05, Math.pow(Math.abs(kts) / c.speed, 3)); return p.kind === 'nuclear' ? 0 : p.hotel + (p.shp * l * sfc(p.kind, l, c.year)) / 1000; };
const plants = new Map<string, Plant>();
export function plant(c: ShipClass): Plant {
  let p = plants.get(c.id); if (p) return p; const kind = kindOf(c), shp = num(/([\d,]+)\s*(shp|hp|bhp|ihp)/.exec(c.power)?.[1] ?? '1000'), sub = c.type === 'SS', hotel = kind === 'nuclear' ? 0 : (sub ? 0.02 : 0.00055 * Math.pow(c.full, 0.75) * (c.year > 1950 ? 1.6 : 1)), m = /([\d,]+) nm at ([\d.]+)/.exec(c.range), q = { kind, shp, hotel };
  const bunkers = kind === 'nuclear' || !m ? 0 : (burnAt(c, q, +m[2]) * num(m[1])) / +m[2]; p = { ...q, bunkers, reach: c.range }; plants.set(c.id, p); return p;
}
/** Tonnes an hour right now. */
export const burn = (s: Ship) => (s.depth > 3 && s.cls.battery && !snorting(s) ? 0 : burnAt(s.cls, plant(s.cls), (s.rig && s.rig.drive > 0 ? Math.sqrt(Math.max(0, s.spd * s.spd - s.rig.drive ** 2)) : s.spd) / KTS) * (s.cls.battery && s.energy < 0.98 ? 1.6 : 1));
/** Distance left at this speed, nautical miles. */
export const reach = (s: Ship) => { const b = burn(s); return b > 0 ? (s.fuel / b) * (Math.abs(s.spd) / KTS) : Infinity; };

/** Full tanks, kg. */
const TANKS: Record<string, number> = { hellcat: 680, corsair: 640, helldiver: 870, avenger: 910, zero: 380, val: 570, kate: 830, kingfisher: 390, ar196: 430, walrus: 450, pete: 460, jake: 1000, f14: 7350, fa18: 4900, a6: 7200, a7: 4200, ea6: 7000, s3: 5900, e2: 5600, sh3: 2400, sh60: 1650, wildcat: 390, dauntless: 700, swordfish: 455, fulmar: 420, sharrier: 2300, av8b: 3520, yak38: 2750, seaking: 2900, lynx: 790, sh2: 1100, ka27: 2200, ka25: 1500 };
export const tank = (t: PlaneType) => TANKS[t.id] ?? t.gas ?? t.len * 60;
/** Aviation fuel in a carrier's tanks, tonnes. */
const AVGAS: Record<string, number> = { essex: 627, shokaku: 496, nimitz: 9000, nimitz86: 9000, enterprise: 540, illustrious: 152, invincible: 950, kiev: 1500, tarawa: 1200, wasp: 1230, america: 3985, ocean: 420 };
export interface Aviation { gas: number; gasMax: number; ord: Record<string, number>; ordMax: Record<string, number> }
export function aviation(c: ShipClass): Aviation | null {
  if (!c.air?.length) return null; const ord: Record<string, number> = {};
  for (const [id, n] of c.air) { const most: Record<string, number> = {}; for (const l of PLANES[id].loads) for (const q of l.stores) if (l.nuke) { if (n) ord[q.w] = 2; } else most[q.w] = Math.max(most[q.w] ?? 0, q.n); for (const [k, v] of Object.entries(most)) ord[k] = Math.ceil((ord[k] ?? 0) + v * n * (BOMBS[k] ? 5 : k === 'aim54' ? 1 : k === 'agm84' ? 1 : WEAPONS[k]?.kind === 'torp' ? 2.5 : 2.5)); }
  const gasMax = AVGAS[c.id] ?? c.air.reduce((a, [id, n]) => a + (tank(PLANES[id]) * n * 8) / 1000, 0); return { gas: gasMax * 0.92, gasMax, ord, ordMax: { ...ord } };
}
export const storeName = (id: string) => (BOMBS[id]?.name ?? WEAPONS[id]?.name ?? id).replace(/ \(.*/, '');
/** How many aircraft the ship can still fuel and arm with this load, and what runs out first. */
export function canArm(s: Ship, t: PlaneType, l: Load): { n: number; short: string } { const v = s.avn; if (!v) return { n: 99, short: '' }; let n = Math.floor((v.gas * 1000) / tank(t)), short = 'aviation fuel'; for (const q of l.stores) { const k = Math.floor((v.ord[q.w] ?? 0) / q.n); if (k < n) { n = k; short = storeName(q.w); } } return { n: l.nuke ? Math.min(1, n) : n, short }; }
export function draw(s: Ship, t: PlaneType, l: Load, n: number) { const v = s.avn; if (!v) return; v.gas = Math.max(0, v.gas - (tank(t) * n) / 1000); for (const q of l.stores) v.ord[q.w] = Math.max(0, (v.ord[q.w] ?? 0) - q.n * n); }
/** Fuel left in the tanks and weapons still on the racks go back below. */
export function giveBack(s: Ship, t: PlaneType, share: number, stores: { w: string; n: number }[], n = 1) { const v = s.avn; if (!v) return; v.gas = Math.min(v.gasMax, v.gas + (tank(t) * share * n) / 1000); for (const q of stores) v.ord[q.w] = Math.min(Math.max(v.ordMax[q.w] ?? 0, q.n), (v.ord[q.w] ?? 0) + q.n * n); }
