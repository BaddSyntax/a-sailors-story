import { AIR_ARMS } from './mountinfo_air.ts';
import { ARMS } from './mountinfo_arms.ts';
import { BOMBS } from './planedefs.ts';
import { GUNS } from './mountinfo_guns.ts';
import './weapons_plan_usa.ts';
import './weapons_unbuilt.ts';
import { ELEV, PLAN_ARMS } from './mountinfo_plan.ts';
import { WEAPONS } from './weapons.ts';
import { SUB_ARMS } from './weapons_subs.ts';

/** Facts about a mount or a dropped weapon. A field that is not known is left out. */
export interface MountInfo {
  designation: string; nation: string; year: number; /** tonnes */ weight?: number; /** degrees, as built; the game may allow less */ elevation?: [number, number]; /** degrees a second */ train?: number; /** rounds a minute from each barrel */ rate?: number;
  /** men on the mount itself; 0 when it is worked from below */ crew?: number; /** barrels, tubes or launching arms */ barrels?: number; /** rounds carried for it in this game */ ready?: number; description: string; /** other ships or aircraft that had it */ users?: string }
const num = (s: string) => (s.trim() === '' ? undefined : +s);
const read = (t: string) => t.trim().split('\n').map((l): [string, MountInfo] => {
  const [id, designation, nation, year, wt, lo, hi, tr, rt, cr, description, users] = l.split('|').map((s) => s.trim()), w = WEAPONS[id], m: MountInfo = { designation, nation, year: +year, description };
  const e: [number | undefined, number | undefined] = [num(lo), num(hi)]; if (e[1] !== undefined && e[0] !== undefined) m.elevation = [e[0], e[1]]; const set = (k: 'weight' | 'train' | 'rate' | 'crew', v?: number) => { if (v !== undefined) m[k] = v; }; set('weight', num(wt)); set('train', num(tr)); set('rate', num(rt)); set('crew', num(cr)); if (users) m.users = users;
  if (w?.kind === 'gun') m.barrels = w.barrels; else if (w && w.kind !== 'dc') { m.barrels = w.tubes; m.ready = w.rounds; } else if (w) m.ready = w.rounds; return [id, m];
});
export const MOUNTINFO: Record<string, MountInfo> = Object.fromEntries([...read(GUNS), ...read(ARMS), ...AIR_ARMS.trim().split('\n').map((l): [string, MountInfo] => { const [id, nation, y, description] = l.split('|'), w = WEAPONS[id]; return [id, { designation: w?.name ?? BOMBS[id].name, nation, year: Number(y), description }]; })
, ...read(SUB_ARMS)]);
for (const l of PLAN_ARMS.trim().split('\n')) { const [ids, nation, y, description] = l.split('|').map((s) => s.trim()); for (const id of ids.split(' ')) { const w = WEAPONS[id]; if (w) MOUNTINFO[id] ??= { designation: w.name, nation, year: +y, description, ...(ELEV[id] ? { elevation: ELEV[id] } : {}), ...(w.kind === 'gun' ? { barrels: w.barrels } : w.kind === 'dc' ? { ready: w.rounds } : { barrels: w.tubes, ready: w.rounds }) }; } }
export const infoOf = (id: string): MountInfo | undefined => MOUNTINFO[id];
