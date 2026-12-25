import { STORIES } from '../sim/unbuilt.ts';
import { planeFate, shipFate, type Fate } from '../sim/unbuilt.ts';
import { SHIPS, TYPE_NAME } from '../sim/ships.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import { batchOf } from '../sim/batches.ts';
import { byName } from '../sim/listing.ts';
import { PLANS } from '../sim/shipplan.ts';
import { SUBPLANS } from '../sim/subplan.ts';
import { SHEDS } from '../sim/sheds.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { PLANES, type PlaneType } from '../sim/planedefs.ts';
import { GEARS } from '../sim/gear.ts';
import { CRAFT } from '../sim/landing.ts';
import { VEHICLES } from '../sim/vehicles.ts';
import { ARMS, type Arm } from './arms.ts';

/** Further things to filter the encyclopedia by, for each section: what it is called, its choices in order, and which of them an entry has. */
export interface Facet { key: string; label: string; opts: string[]; of: (id: string) => string[] }

const near = (steps: [number, string][], last: string) => (v: number) => steps.find(([m]) => v < m)?.[1] ?? last;
const band = (steps: [number, string][], last: string) => ({ opts: [...steps.map((s) => s[1]), last], at: near(steps, last) });

// ---- ships
const has = (re: RegExp, s: string) => re.test(s);
/** What sort of ship she is, in the words people use. The game's own types are coarser: a minesweeper counts as a boat there. */
export function sortOfShip(c: ShipClass): string {
  const r = (c.role ?? '').toLowerCase(), t = c.type;
  if (t === 'AK') { const m = has(/sealift/, r) ? 'Sealift ship' : has(/container ship/, r) ? 'Container ship' : has(/liner$|cruise ship|car ferry|troopship/, r) && !has(/cargo/, r) ? 'Passenger ship' : has(/^((crude )?oil|product) tanker|gas carrier/, r) ? 'Tanker' : !r || has(/^(cargo|coaster|bulk|ore|refrigerated|heavy-lift|car and)|stern trawler/, r) ? 'Cargo ship and trawler' : ''; if (m) return m; }
  if (t === 'SS') return has(/midget/, r) ? 'Midget submarine' : has(/ballistic/, r) ? 'Ballistic missile submarine' : has(/missile/, r) ? 'Cruise missile submarine' : has(/nuclear|reactor/i, c.power) ? 'Nuclear attack submarine' : has(/min(e|ing)/, r) ? 'Minelaying submarine' : 'Submarine';
  if (t === 'CV') return has(/escort|merchant/, r) ? 'Escort carrier' : has(/assault|helicopter|landing/, r) ? 'Helicopter carrier and assault ship' : has(/light|maintenance/, r) ? 'Light carrier' : 'Aircraft carrier';
  if (has(/monitor/, r)) return 'Monitor'; if (has(/coast defen[cs]e|coast battleship/, r)) return 'Coast defence ship';
  if (has(/ironclad|\bram\b|turret (ship|battleship)|masted|barbette/, r) && c.year < 1896) return 'Ironclad'; if (has(/battlecruiser|large light cruiser|large cruiser/, r)) return 'Battlecruiser';
  if (t === 'BB') return has(/pre-dread/, r) || (c.year < 1908 && c.std < 17000) ? 'Pre-dreadnought battleship' : 'Battleship';
  if (has(/screw|gun vessel|frigate|rendel|corvette/, r) && c.year < 1895) return 'Screw frigate, sloop or gunboat';
  if (has(/landing|assault|transport|amphib|attack cargo|dock|rocket ship|fire support/, r)) return 'Amphibious and transport ship'; if (has(/mine(sweep|hunt)|minesweep|countermeasures/, r)) return 'Minesweeper and minehunter'; if (has(/minelay|netlayer/, r) && t !== 'CL') return 'Minelayer';
  if (has(/missile (cruiser|leader)|aegis cruiser/, r) || t === 'CG') return has(/destroyer|frigate/, r) ? 'Missile destroyer' : 'Missile cruiser';
  if (t === 'CA' || t === 'CL') return has(/armou?red/, r) ? 'Armoured cruiser' : has(/protected|third class|peace|colonial|dispatch|torpedo (cruiser|ram)/, r) || c.year < 1908 ? 'Protected cruiser' : t === 'CA' ? 'Heavy cruiser' : 'Light cruiser';
  if (has(/corvette/, r)) return 'Corvette'; if (has(/chaser|submarine hunter|patrol|cutter|coast ?guard|guard ship|fishery|surveillance|trawler/, r)) return 'Patrol ship and submarine chaser';
  if (has(/missile frigate|air defen[cs]e frigate|stealth frigate|helicopter frigate/, r)) return 'Missile frigate'; if (has(/destroyer escort|missile escort/, r)) return 'Destroyer escort'; if (has(/frigate/, r)) return 'Frigate'; if (has(/sloop|escort/, r) && !has(/torpedo/, r)) return 'Sloop and escort';
  if (t === 'DD') return has(/torpedo boat/, r) && !has(/destroyer/, r) ? 'Torpedo boat' : has(/missile|aegis|air defen[cs]e|helicopter/, r) || (c.year > 1975 && !r) ? 'Missile destroyer' : 'Destroyer';
  if (t === 'PT' || has(/torpedo (boat|hydro)/, r)) return 'Torpedo boat'; if (has(/missile (test|range)/, r)) return 'Other naval ship'; if (has(/missile/, r)) return 'Missile boat'; if (has(/gun ?boat|gunboat/, r)) return 'Gunboat'; if (t === 'PG' && !r) return 'Missile boat';
  if (has(/tender|repair|oiler|tanker|replenish|support|stores|ammunition|tug|salvage|rescue|buoy|hospital/, r)) return 'Tender and supply ship'; return t === 'AK' ? 'Other naval ship' : t === 'PG' ? 'Patrol ship and submarine chaser' : TYPE_NAME[t];
}
const MAIN: [string, RegExp][] = [['Submarine', /submarine$/i], ['Carrier', /carrier/i], ['Battleship', /battleship|ironclad|battlecruiser|monitor|coast defence/i], ['Cruiser', /cruiser/i], ['Destroyer', /^(missile )?destroyer$/i], ['Frigate', /frigate|escort|corvette/i], ['Patrol craft', /torpedo boat|missile boat|gunboat|patrol/i], ['Civilian', /cargo|tanker|container|passenger|sealift/i]];
/** The few main types; everything finer is a kind within one of them. */
export const mainOf = (sort: string) => MAIN.find(([, r]) => r.test(sort))?.[0] ?? 'Support';
/** Ids of the weapons aboard, read off the plan where there is one, because working out every mount of a thousand ships takes seconds. */
export function armsOf(c: ShipClass): string[] { const p = PLANS[c.id], s = SUBPLANS[c.id]; return p ? p.guns.map((g) => g[0]) : s ? [...s.torp.map((t) => t[0]), ...(s.guns ?? []).map((g) => g[0]), ...(s.mines ? [s.mines.w] : [])] : [...new Set(c.mounts.map((m) => m.w))]; }
const ARM_OPTS = ['Guns of 12 inches and more', 'Guns of 8 to 11 inches', 'Guns of 5 to 7.9 inches', 'Guns of 3 to 4.9 inches', 'Torpedoes', 'Anti-ship missiles', 'Anti-aircraft missiles', 'Anti-submarine missiles', 'Vertical launchers', 'Close-in defence guns', 'Depth charges and mortars', 'Mines', 'Nuclear weapons'];
function shipArms(id: string): string[] {
  const r = new Set<string>(); for (const k of armsOf(SHIPS[id])) {
    const w = WEAPONS[k]; if (!w) continue; if ('nuke' in w && w.nuke) r.add(ARM_OPTS[12]);
    if (w.kind === 'gun') { if (w.cal >= 74) r.add(ARM_OPTS[w.cal >= 300 ? 0 : w.cal >= 200 ? 1 : w.cal >= 126 ? 2 : 3]); else if (w.rof >= 2500) r.add(ARM_OPTS[9]); }
    else if (w.kind === 'torp') r.add(ARM_OPTS[4]); else if (w.kind === 'dc') r.add(ARM_OPTS[w.mine ? 11 : 10]);
    else { const q = { ssm: 5, sam: 6, asw: 7 }[w.role as string]; if (q) r.add(ARM_OPTS[q]); if (w.launcher === 'vls') r.add(ARM_OPTS[8]); }
  } return [...r];
}
const POWER = ['Nuclear', 'Gas turbine', 'Steam turbine', 'Diesel', 'Diesel-electric', 'Steam engine with pistons', 'Petrol', 'Mixed'];
export function powerOf(c: ShipClass): string {
  const p = c.power.toLowerCase(); if (/reactor|nuclear/.test(p)) return POWER[0]; const gas = /gas turbine|cogag|codag|codog/.test(p), die = /diesel|bhp/.test(p), st = /ihp|expansion|compound|trunk|beam engine|reciproc|lever/.test(p), petrol = /petrol|gasoline/.test(p);
  if (c.type === 'SS') return petrol ? POWER[6] : POWER[4]; if (petrol) return POWER[6]; if (gas) return die || /steam/.test(p) ? POWER[7] : POWER[1]; if (/diesel.electric/.test(p)) return POWER[4]; if (die) return /steam|shp.*turbine|turbine/.test(p) ? POWER[7] : POWER[3]; if (st) return /turbine/.test(p) ? POWER[7] : POWER[5]; return POWER[2];
}
const AIR = ['Aircraft from a flight deck', 'Helicopters', 'Floatplanes', 'No aircraft'];
function shipAir(id: string): string[] {
  const c = SHIPS[id], p = PLANS[id], a = c.air ?? [], r = new Set<string>(); if (c.type === 'CV') r.add(AIR[0]); for (const [t] of a) { const q = PLANES[t]; if (q?.kind === 'helo') r.add(AIR[1]); else if (q?.float) r.add(AIR[2]); }
  if (id in SHEDS || p?.parts.some((q) => q[0] === 'p')) r.add(AIR[1]); return r.size ? [...r] : [AIR[3]];
}
const tons = band([[500, 'Under 500 t'], [1500, '500 to 1,500 t'], [4000, '1,500 to 4,000 t'], [10000, '4,000 to 10,000 t'], [20000, '10,000 to 20,000 t'], [40000, '20,000 to 40,000 t']], 'Over 40,000 t');
const pace = band([[15, 'Under 15 kts'], [20, '15 to 20 kts'], [25, '20 to 25 kts'], [30, '25 to 30 kts'], [35, '30 to 35 kts']], '35 kts and more');
const mm = band([[1, 'None'], [100, 'Belt under 100 mm'], [200, '100 to 200 mm'], [300, '200 to 300 mm']], '300 mm and more');

// ---- aircraft
const PLOAD = ['Air-to-air missiles', 'Anti-ship missiles', 'Torpedoes', 'Bombs', 'Guided bombs', 'Rockets', 'Depth charges', 'Nuclear weapons', 'Guns only or unarmed'];
function planeArms(p: PlaneType): string[] {
  const r = new Set<string>(); for (const l of p.loads) for (const s of l.stores) { const q = ARMS[s.w]; if (!q) continue; if ('nuke' in q && q.nuke) r.add(PLOAD[7]); if (q.kind === 'torp') r.add(PLOAD[2]); else if (q.kind === 'dc') r.add(PLOAD[6]); else if (q.kind === 'bomb') r.add(PLOAD[q.rocket ? 5 : q.guided ? 4 : 3]); else if (q.kind === 'msl') r.add(PLOAD[q.role === 'aam' ? 0 : 1]); }
  return r.size ? [...r] : [PLOAD[8]];
}
let aboard: Set<string> | null = null; const carried = () => aboard ??= new Set(Object.values(SHIPS).flatMap((s) => (s.air ?? []).map(([t]) => t)));
const BASE = ['Carried by a ship in the game', 'Can fly from ships', 'Only from land', 'Floatplane or flying boat'];
const planeBase = (p: PlaneType) => [...(carried().has(p.id) ? [BASE[0]] : []), ...(p.heavy ? [BASE[2]] : [BASE[1]]), ...(p.float || /float|flying boat|seaplane|amphib/i.test(p.job) ? [BASE[3]] : [])];
const JET = { prop: 'Propeller', jet: 'Jet', helo: 'Helicopter' }, SEATS = band([[1, 'Unmanned'], [2, 'One'], [3, 'Two'], [6, 'Three to five']], 'Six and more');
const span = band([[8, 'Under 8 m'], [14, '8 to 14 m'], [20, '14 to 20 m'], [35, '20 to 35 m']], 'Over 35 m'), fast = band([[80, 'Under 155 kts'], [155, '155 to 300 kts'], [310, '300 to 600 kts'], [620, '600 to 1,200 kts']], '1,200 kts and more');
const FITTED = ['Radar', 'Sonar or sonobuoys', 'Jammer'], fitted = (p: PlaneType) => [p.radar ? FITTED[0] : '', p.sonar || p.buoys || p.dips ? FITTED[1] : '', p.jam ? FITTED[2] : ''].filter(Boolean);

// ---- weapons and gear
const reach = band([[2000, 'Under 2 km'], [10000, '2 to 10 km'], [25000, '10 to 25 km'], [50000, '25 to 50 km'], [150000, '50 to 150 km']], '150 km and more');
const shot = (q: Arm) => q.kind === 'gun' ? q.maxRange : q.kind === 'torp' || q.kind === 'msl' ? q.range : q.kind === 'dc' ? q.fwd ?? 0 : -1;
const bore = band([[30, 'Under 30 mm'], [75, '30 to 74 mm'], [127, '75 to 126 mm'], [200, '127 to 199 mm'], [300, '200 to 299 mm']], '300 mm and more');
const LAUNCH: Record<string, string> = { vls: 'Vertical cells', arm: 'Launcher with arms or a trainable box', box: 'Fixed boxes, tubes or an aircraft', tube: 'Torpedo tubes' };
const km = band([[30, 'Under 30 km'], [100, '30 to 100 km'], [250, '100 to 250 km'], [500, '250 to 500 km']], '500 km and more');
const MOVES: Record<string, string> = { spin: 'Turns all the time', track: 'Follows a target' };

export const REAL_LABEL = 'Real and hypothetical';
export const FICTION = 'Fiction', STORY = STORIES ? [FICTION] : [];
const REAL = ['Real only', 'Hypothetical only', 'Never built', 'Never finished', 'Prototype only'], fate = (f?: Fate) => (f === 'from fiction' ? [FICTION] : f ? [REAL[1], f[0].toUpperCase() + f.slice(1)] : [REAL[0]]);
export const FACETS: Record<string, Facet[]> = {
  Ships: [
    { key: 'arms', label: 'Any weapons', opts: ARM_OPTS, of: shipArms }, { key: 'air', label: 'Any aircraft', opts: AIR, of: shipAir }, { key: 'size', label: 'Any size', opts: tons.opts, of: (id) => [tons.at(SHIPS[id].std)] },
    { key: 'speed', label: 'Any speed', opts: pace.opts, of: (id) => [pace.at(Math.max(SHIPS[id].speed, SHIPS[id].subSpeed ?? 0))] }, { key: 'power', label: 'Any engines', opts: POWER, of: (id) => [powerOf(SHIPS[id])] }, { key: 'armor', label: 'Any armor', opts: mm.opts, of: (id) => [mm.at(SHIPS[id].belt)] },
    { key: 'batch', label: 'With or without flights', opts: ['Has flights or batches'], of: (id) => (batchOf(SHIPS[id]) ? ['Has flights or batches'] : []) }, { key: 'fate', label: 'Real and hypothetical', opts: [...REAL, ...STORY], of: (id) => fate(shipFate(id)) },
  ],
  Aircraft: [
    { key: 'arms', label: 'Any weapons', opts: PLOAD, of: (id) => planeArms(PLANES[id]) }, { key: 'base', label: 'Any base', opts: BASE, of: (id) => planeBase(PLANES[id]) }, { key: 'power', label: 'Any engines', opts: Object.values(JET), of: (id) => [JET[PLANES[id].kind]] },
    { key: 'speed', label: 'Any speed', opts: fast.opts, of: (id) => [fast.at(PLANES[id].max)] }, { key: 'size', label: 'Any length', opts: span.opts, of: (id) => [span.at(PLANES[id].len)] }, { key: 'crew', label: 'Any crew', opts: SEATS.opts, of: (id) => [SEATS.at(PLANES[id].crew)] }, { key: 'fit', label: 'Any sensors', opts: FITTED, of: (id) => fitted(PLANES[id]) }, { key: 'fate', label: 'Real and hypothetical', opts: [...REAL, ...STORY], of: (id) => fate(planeFate(id)) },
  ],
  Weapons: [
    { key: 'reach', label: 'Any range', opts: reach.opts, of: (id) => { const s = shot(ARMS[id]); return s < 0 ? [] : [reach.at(s)]; } }, { key: 'bore', label: 'Any caliber', opts: bore.opts, of: (id) => { const q = ARMS[id]; return q.kind === 'gun' ? [bore.at(q.cal)] : []; } },
    { key: 'launch', label: 'Any launcher', opts: Object.values(LAUNCH), of: (id) => { const q = ARMS[id]; return q.kind === 'msl' ? [LAUNCH[q.launcher]] : []; } }, { key: 'nuke', label: 'Any warhead', opts: ['Can be nuclear'], of: (id) => { const q = ARMS[id]; return 'nuke' in q && q.nuke ? ['Can be nuclear'] : []; } },
  ],
};
const WATER: Facet = { key: 'water', label: 'Afloat and ashore', opts: ['Goes on water', 'Land only'], of: (id) => [CRAFT[id].land ? 'Land only' : 'Goes on water'] };
FACETS.Vehicles = STORIES ? [{ key: 'fate', label: REAL_LABEL, opts: [REAL[0], FICTION], of: (id) => [VEHICLES[id].fiction ? FICTION : REAL[0]] }, WATER] : [WATER];
const GEARED: Facet[] = [{ key: 'reach', label: 'Any range', opts: km.opts, of: (id) => (GEARS[id].range ? [km.at(GEARS[id].range!)] : []) }, { key: 'moves', label: 'Any mounting', opts: [...Object.values(MOVES), 'Fixed'], of: (id) => [MOVES[GEARS[id].move] ?? 'Fixed'] }];
for (const k of ['Radars', 'Fire control', 'Electronics']) FACETS[k] = GEARED;

let ranks: Map<string, number> | null = null; const nameRank = (id: string) => (ranks ??= new Map(Object.values(SHIPS).sort(byName).map((c, i) => [c.id, i]))).get(id) ?? 0;
/** Ways to sort a section: what it is called and the number to go by, largest first unless it is a year. */
export const SORTS: Record<string, [string, (id: string) => number][]> = {
  Ships: [['Name', (id) => nameRank(id)], ['Displacement', (id) => -SHIPS[id].std], ['Length', (id) => -SHIPS[id].L], ['Speed', (id) => -Math.max(SHIPS[id].speed, SHIPS[id].subSpeed ?? 0)], ['Crew', (id) => -SHIPS[id].crew]],
  Aircraft: [['Length', (id) => -PLANES[id].len], ['Speed', (id) => -PLANES[id].max], ['Ceiling', (id) => -PLANES[id].ceil], ['Endurance', (id) => -PLANES[id].endurance]],
  Vehicles: [['Year', (id) => VEHICLES[id].year], ['Length', (id) => -CRAFT[id].len], ['Speed', (id) => -Math.max(CRAFT[id].land ? 0 : CRAFT[id].kts * 1.852, VEHICLES[id].road ?? 0)], ['Weight', (id) => -(VEHICLES[id].tons ?? 0)], ['Troops', (id) => -CRAFT[id].troops]],
  Weapons: [['Range', (id) => -shot(ARMS[id])]], Radars: [['Year', (id) => GEARS[id].year], ['Range', (id) => -(GEARS[id].range ?? 0)]],
};
const known = new Map<string, Set<string>>();
/** Whether an entry (its bare id) has a choice. Worked out once and kept. */
export function valuesOf(kind: string, f: Facet, id: string): Set<string> { const k = `${kind}|${f.key}|${id}`; let s = known.get(k); if (!s) known.set(k, (s = new Set(f.of(id)))); return s; }
export const fits = (kind: string, f: Facet, id: string, want: string): boolean => valuesOf(kind, f, id).has(want);
