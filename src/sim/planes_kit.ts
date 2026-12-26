import type { Load, PlaneType, Role, Store } from './planedefs.ts';

/** Short way to write one aircraft. Speeds in knots, climb m/s, ceiling m, endurance hours, radar and sonar range in km. */
export interface Spec {
  name: string; nation: PlaneType['nation']; year: number; kind: PlaneType['kind']; job: string; crew: number; /** length and span (rotor diameter for helicopters), m */ size: [number, number];
  /** cruise and top speed, climb, ceiling, endurance */ perf: [number, number, number, number, number]; /** turn rate rad/s, toughness, radar cross section m² */ body: [number, number, number];
  /** chance per second of a gun kill, strafing weight */ guns?: [number, number]; radar?: number; sonar?: number; buoys?: number; dips?: boolean; /** under water: how deep, m, and how fast, kts */ dives?: [number, number]; jam?: number; slung?: boolean; float?: boolean; /** can never use a deck */ heavy?: boolean; /** full internal fuel, kg */ gas?: number; loads: Load[]; blurb: string;
}
const KT = 0.514444;
export const fleet = (t: Record<string, Spec>): Record<string, PlaneType> => Object.fromEntries(Object.entries(t).map(([id, s]) => {
  const q: PlaneType = { id, name: s.name, nation: s.nation, year: s.year, kind: s.kind, job: s.job, crew: s.crew, cruise: Math.round(s.perf[0] * KT), max: Math.round(s.perf[1] * KT), climb: s.perf[2], ceil: s.perf[3], endurance: Math.round(s.perf[4] * 3600), turn: s.body[0], hp: s.body[1], rcs: s.body[2], len: s.size[0], span: s.size[1], guns: s.guns?.[0] ?? 0, strafe: s.guns?.[1] ?? 0, loads: s.loads, blurb: s.blurb };
  if (s.radar) q.radar = s.radar * 1000; if (s.sonar) q.sonar = s.sonar * 1000; if (s.buoys) q.buoys = s.buoys; if (s.dips) q.dips = true; if (s.dives) q.dives = [s.dives[0], s.dives[1] * KT]; if (s.jam) q.jam = s.jam; if (s.float) q.float = true; if (s.slung) q.slung = true; if (s.heavy) q.heavy = true; if (s.gas) q.gas = s.gas; return [id, q];
}));
/** "aim7*4 aim9*2" */
const parse = (t: string): Store[] => t.split(/\s+/).filter(Boolean).map((q) => { const [w, n] = q.split('*'); return { w, n: Number(n ?? 1) }; });
export const load = (id: string, label: string, role: Role, stores = ''): Load => ({ id, label, role, stores: parse(stores) });
/** The same load with pods or tanks: "alq99@0,3.3 tank480@2.35", each at so many metres from the middle, on both sides. */
export const withPods = (l: Load, t: string): Load => ({ ...l, carry: t.split(' ').map((q) => { const [w, y] = q.split('@'); return [w, y.split(',').map(Number)] as [string, number[]]; }) });
export const cap = (stores = '', label = 'Combat air patrol') => load('cap', label, 'cap', stores);
export const strike = (id: string, label: string, stores: string) => load(id, label, 'strike', stores);
export const asw = (stores: string, label = 'Submarine hunt') => load('asw', label, 'asw', stores);
export const scout = (label = 'Search') => load('scout', label, 'scout');
export const tanker = (label = 'Refueling track') => load('tank', label, 'tanker');
