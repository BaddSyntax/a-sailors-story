import { MOUNTINFO } from './mountinfo.ts';
import { WEAPONS } from './weapons.ts';

/** Anti-aircraft and dual-purpose guns whose limits are not in the facts list; near enough from guns of the same kind. */
const HIGH: Record<string, [number, number]> = {
  us50t: [-10, 80], us50s: [-10, 80], us20q: [-10, 87], cn1130: [-15, 85], cn730: [-15, 85], cn100: [-5, 85], cn76: [-15, 85], helios: [-20, 85], de37m: [-10, 80], de20t: [-10, 78], de88_76t: [-10, 80],
  jp8_60: [-10, 90], jp13t: [-15, 85], jp40t: [-5, 85], ru85_52t: [-5, 85], ru127t: [-10, 85], ukup: [0, 80], ru102_60t: [-3, 60], us15z: [16, 16], uk4_62: [-10, 55], nl15_50: [-10, 60], it102_45: [-5, 80], it76_50: [-5, 75],
};
/** How far a launcher that lies down at sea is raised to fire, in degrees, and how fast, degrees a second. A submarine's container is a slow and heavy thing. */
export const liftOf = (w: { raise?: boolean | number }) => (w.raise === true ? 35 : w.raise || 0), liftRate = (w: { raise?: boolean | number }) => (w.raise === true ? 9 : 4);
const memo = new Map<string, [number, number]>();
/** Lowest and highest angle, in degrees, the barrels, rails or tubes of a mount reach. The sim, the ships and the encyclopedia all stop here. */
export function elevLimits(id: string): [number, number] {
  let e = memo.get(id); if (e) return e; const w = WEAPONS[id];
  e = HIGH[id] ?? (w?.kind === 'gun' ? MOUNTINFO[id]?.elevation ?? [Math.max(-5, -w.maxElev / 2), w.maxElev] : w?.kind === 'msl' ? (w.raise ? [0, liftOf(w)] : [0, 60]) : [0, 0]); memo.set(id, e); return e;
}
export const holdElev = (id: string, a: number) => { const [lo, hi] = elevLimits(id); return a < lo ? lo : a > hi ? hi : a; };
