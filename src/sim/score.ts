import type { Ship, World } from './world.ts';
import type { AirObj, MslRun } from './missiles.ts';
import type { Plane } from './air.ts';

/* What the ship has fired, what it hit, and what the hits did. */

/** Rounds fired and rounds that struck. */
export interface Tally { fired: number; hit: number }
/** One hit: `got` is what the round could go through at that angle and `need` what stood in its way, both in mm. */
export interface Strike { t: number; by: number; ship: number; what: string; where: string; pen: boolean; got: number; need: number; x: number; y: number; z: number }

const add = (m: Map<string | number, Tally>, k: string | number) => { let q = m.get(k); if (!q) m.set(k, (q = { fired: 0, hit: 0 })); return q; };
/** `n` rounds of a weapon left the ship, meant for ship `tgt` (-1: something in the air, or a patch of sea). */
export function fired(s: Ship | undefined, weapon: string, tgt: number, n = 1) { if (!s) return; add(s.tally, weapon).fired += n; if (tgt >= 0) add(s.foes, tgt).fired += n; }
export function struck(s: Ship | undefined, weapon: string, tgt: number) { if (!s) return; add(s.tally, weapon).hit++; if (tgt >= 0) add(s.foes, tgt).hit++; }
export const percent = (q?: Tally) => (!q || !q.fired ? '' : `${((100 * Math.min(q.hit, q.fired)) / q.fired).toFixed(q.hit / q.fired < 0.1 ? 1 : 0)}%`);

/** Remember what a hit did. Who fired it is known from the shot being scored (see World.credit). */
export function strike(w: World, s: Ship, what: string, where: string, pen: boolean, got: number, need: number, x: number, y: number, z = 0) {
  w.strikes.push({ t: w.t, by: w.scoring, ship: s.id, what, where, pen, got, need, x, y, z }); if (w.strikes.length > 400) w.strikes.splice(0, 100); w.blows++;
}
/** Said in one line, for the player who fired. */
export function tell(k: Strike) {
  if (k.need >= 5) return k.pen ? `${k.what} went through the ${k.where} (${Math.round(k.need)} mm)` : `${k.what} stopped by the ${k.where}: ${Math.round(k.need)} mm, and at that angle it pierces ${Math.max(0, Math.round(k.got))}`;
  return `${k.what} hit the ${k.where}`;
}

/** Is this flying at us with bad intent: a missile, or an aircraft on its way to attack? */
export const threat = (o: AirObj) => (o.kind === 'msl' ? !(o as MslRun).air : (o as Plane).flight.load.role === 'strike' && !(o as Plane).flight.drone && ['out', 'attack'].includes((o as Plane).flight.phase));
/** May battery `bi` shoot at this flying thing? Computer captains take anything. Practice targets only stop incoming weapons. The player's guns defend the ship and otherwise leave alone what has not been chosen. */
export function mayShoot(w: World, s: Ship, bi: number, o: AirObj) { return s.target ? o.kind === 'msl' && !(o as MslRun).air : s.ai || threat(o) || (o.uid === s.airPick && (s.bats[bi].auto || w.t < s.bats[bi].burst)); }
