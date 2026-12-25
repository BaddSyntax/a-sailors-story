import type { BatteryState, Ship } from './world.ts';
import { WEAPONS, type Missile, type Torpedo } from './weapons.ts';

/* How many of the rounds aboard are nuclear. A ship went to sea with a couple of nuclear torpedoes, ASROC or depth bombs among many plain ones, and a few warheads for her long-range missiles. Missiles that had nothing else are all nuclear. */
export function nuclearRounds(w: Missile | Torpedo, all: number): number {
  if (!w.nuke) return 0; if (w.kind === 'msl' && (w.only === 'N' || w.ballistic)) return all; if (w.kind === 'torp' && w.only) return all; if (w.kind === 'torp' || w.role === 'asw') return Math.min(2, all);
  return Math.min(all, w.role === 'sam' ? 4 : Math.max(1, Math.round(all / 5)));
}
/** Nuclear rounds a battery still has. */
export function nukesLeft(s: Ship, i: number): number { const w = WEAPONS[s.cls.mounts[s.cls.batteries[i].mounts[0]].w]; return w.kind === 'msl' || w.kind === 'torp' ? Math.min(s.cls.batteries[i].mounts.reduce((a, m) => a + s.mounts[m].ammo, 0), Math.max(0, nuclearRounds(w, s.cls.batteries[i].mounts.reduce((a, m) => a + (s.cls.mounts[m].rounds ?? WEAPONS[s.cls.mounts[m].w].rounds), 0)) - (s.bats[i].hot ?? 0))) : 0; }
/** One of them has gone; with the last, the battery is back to plain rounds. */
export function spentNuke(s: Ship, i: number) { const b: BatteryState = s.bats[i]; b.hot = (b.hot ?? 0) + 1; if (nukesLeft(s, i) <= 0) { const w = WEAPONS[s.cls.mounts[s.cls.batteries[i].mounts[0]].w]; if ((w.kind !== 'msl' && w.kind !== 'torp') || w.only !== 'N') b.ammo = 'AP'; } }
