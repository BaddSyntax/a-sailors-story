import type { Bomb, Load, PlaneType } from './planedefs.ts';

/* Nuclear bombs and depth bombs for aircraft: which ones there were and who carried them. They are never picked by the computer unless its side has been given release. */
const bomb = (id: string, name: string, mass: number, cal: number, nuke: number): Bomb => ({ id, name, mass, cal, cep: 60, ap: false, v: 200, nuke });
export const NUKE_BOMBS: Record<string, Bomb> = Object.fromEntries([
  bomb('nmk7', 'Mk 7 nuclear bomb', 760, 775, 20), bomb('nb28', 'B28 nuclear bomb', 920, 510, 70), bomb('nb43', 'B43 nuclear bomb', 935, 457, 70), bomb('nb57', 'B57 nuclear bomb', 231, 375, 15), bomb('nb61', 'B61 nuclear bomb', 320, 340, 10),
  bomb('nredb', 'Red Beard nuclear bomb', 794, 711, 15), bomb('nwe177', 'WE.177 nuclear bomb', 282, 420, 10), bomb('nan52', 'AN-52 nuclear bomb', 455, 600, 25), bomb('nrn28', 'RN-28 nuclear bomb', 250, 450, 10), bomb('ntat', 'RDS-4 Tatyana nuclear bomb', 1200, 1000, 30),
].map((b) => [b.id, b]));
/** Name and yield in kilotons. */
export const NUKE_DEPTH: Record<string, [string, number]> = { ndlulu: ['Mk 101 Lulu nuclear depth bomb', 11], ndb57: ['B57 nuclear depth bomb', 10], ndwe177: ['WE.177 nuclear depth bomb', 10], ndryu2: ['RYu-2 nuclear depth bomb', 8] };
const load = (w: string, label: string, role: Load['role']): Load => ({ id: 'nuke', label: `1 × ${label}`, role, stores: [{ w, n: 1 }], nuke: true });
const STRIKE: [string, string][] = [['nmk7', 'aj1 f3h b47'], ['nb28', 'a3 fj4 f100 f105 b52 b58'], ['nb43', 'f4 a4 a6'], ['nb57', 'a7 fa18'], ['nb61', 'f111 b1 f104'], ['nredb', 'scimitar seavixen buccaneers1'], ['nwe177', 'buccaneer vulcan tornadogr'], ['nan52', 'superetendard'], ['nrn28', 'su17 su24 mig27'], ['ntat', 'tu16 tu22']];
const HUNT: [string, string][] = [['ndlulu', 'sh34 p5'], ['ndb57', 'sh3 s2 s3 p2 p3 nimrod'], ['ndwe177', 'seaking wessex lynx wasp'], ['ndryu2', 'il38 be12 tu142 mi14 ka27']];
/** Puts the nuclear loads at the end of each aircraft's list. */
export function addNukes(planes: Record<string, PlaneType>) {
  for (const [rows, role] of [[STRIKE, 'strike'], [HUNT, 'asw']] as const) for (const [w, ids] of rows) for (const id of ids.split(' ')) { const p = planes[id]; if (!p) throw new Error('no aircraft for a nuclear load: ' + id); p.loads = [...p.loads, load(w, NUKE_BOMBS[w]?.name ?? NUKE_DEPTH[w][0], role)]; }
}
