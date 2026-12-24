import type { ShipClass } from './shipdef.ts';
import { clamp } from './math.ts';
import { plant } from './stores.ts';

/** What leaves the funnels: smoke of a colour and thickness, and the share of white steam that goes with it. */
export interface Exhaust { col: [number, number, number]; /** thickness of the smoke at full power, 0 to 1 */ dens: number; /** thickness of the steam */ steam: number; /** more of it while the engines are being forced */ surge: number }
/** Boilers fed with heavy fuel oil and worn hard: known by the black cloud they trail. */
const heavy = (c: ShipClass) => (c.year >= 1955 && /^(USSR|Russia|Ukraine)$/.test(c.nation) ? 1 : /^(liaoning|hangzhou|taizhou)/.test(c.id) ? 0.75 : 0);
const known = new Map<string, Exhaust | null>();
/** By engine and age. Coal burners blow off more steam than smoke; reactors leave nothing at all. */
export function exhaust(c: ShipClass): Exhaust | null {
  let e = known.get(c.id); if (e !== undefined) return e; const k = plant(c).kind, y = c.year, h = heavy(c);
  if (k === 'nuclear') e = null; else if (k === 'gas turbine') e = { col: [0.34, 0.3, 0.25], dens: 0.055, steam: 0, surge: 0.05 }; else if (k === 'petrol') e = { col: [0.36, 0.38, 0.42], dens: 0.06, steam: 0, surge: 0.08 };
  else if (k === 'diesel') e = { col: h ? [0.1, 0.1, 0.105] : [0.23, 0.245, 0.27], dens: h ? 0.2 : 0.12, steam: 0, surge: 0.25 };
  else if (k === 'reciprocating' || y < 1919) e = { col: [0.115, 0.1, 0.085], dens: y < 1919 ? 0.3 : 0.24, steam: y < 1890 ? 0.62 : y < 1919 ? 0.52 : 0.4, surge: 0.35 };
  else if (h) e = { col: [0.06, 0.055, 0.05], dens: 0.45 + 0.35 * h, steam: 0.04, surge: 0.3 }; else if (y < 1956) e = { col: [0.17, 0.16, 0.15], dens: 0.17, steam: 0.2, surge: 0.35 };
  else e = { col: [0.27, 0.255, 0.24], dens: 0.11, steam: 0.08, surge: 0.2 };
  known.set(c.id, e); return e;
}
/** Smoke and steam right now. `run` is her speed and `ask` the power rung down, both as shares of full; `over` is the air moving past the funnel, m/s, that thins the plume. */
export function plume(e: Exhaust, run: number, ask: number, over: number) {
  run = clamp(Math.abs(run), 0, 1); ask = clamp(Math.abs(ask), 0, 1); const thin = clamp(Math.sqrt(7 / Math.max(3, over)), 0.55, 1.5), push = Math.max(0, ask - run);
  return { smoke: clamp((e.dens * (0.25 + 0.75 * Math.max(run * run, ask * 0.5)) + e.surge * push) * thin, 0, 0.85), /* blown off at the safety valves when she lies with steam up */ steam: clamp(e.steam * (0.45 + 0.55 * run) * thin, 0, 0.7) };
}
