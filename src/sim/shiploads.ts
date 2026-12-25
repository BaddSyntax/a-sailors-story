import type { BatteryDef, MountDef, ShipClass } from './shipdef.ts';
import type { Missile, Torpedo } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { CELLS, packOf } from './cells.ts';

/* What a ship can be loaded with other than the usual: vertical launchers take whatever missile fits the cell, and a
   submarine can leave torpedoes ashore to make room for two mines each. The shares are the game's own, since navies do
   not say what is in the cells. */
export interface ShipLoad { id: string; name: string; note: string }
interface Family { cells: string[]; role: (c: ShipClass) => Partial<Record<'sam' | 'ssm' | 'asw', string>> }
const late = (c: ShipClass, y: number) => c.year >= y;
const FAMILIES: Family[] = [
  { cells: ['sm2vls', 'tasm16', 'sm2b', 'vlasroc8', 'tasm61', 'vlasroc', 'sm2c', 'sm2d', 'sm6', 'mst24', 'asrocm'], role: (c) => ({ sam: late(c, 2013) && c.nation === 'USA' ? 'sm6' : 'sm2c', ssm: late(c, 2021) ? 'mst' : 'tasm16', asw: late(c, 1995) ? 'asrocm' : 'vlasroc8' }) },
  { cells: ['mk57sm2', 'mk57mst', 'mk57asr'], role: () => ({ sam: 'mk57sm2', ssm: 'mk57mst', asw: 'mk57asr' }) },
  { cells: ['hhq9', 'yj18', 'hhq9u', 'yj18u'], role: () => ({ sam: 'hhq9', ssm: 'yj18' }) },
];
/** Two of each to a torpedo's place. By navy, the latest first. */
const MINES: Partial<Record<string, [year: number, id: string][]>> = {
  USA: [[1983, 'mineslmm'], [1955, 'minemk57'], [1942, 'minemk12']], Germany: [[1939, 'minetmb']], USSR: [[1950, 'minemdt']], Russia: [[1950, 'minemdt']], China: [[1960, 'minemdt']],
};
const mineOf = (c: ShipClass) => { const own = MINES[c.nation]; return own ? own.find(([y]) => c.year >= y)?.[1] : c.year > 1955 ? 'minemk57' : c.year > 1941 && ['Britain', 'Netherlands', 'Poland', 'Norway', 'Greece', 'France'].includes(c.nation) ? 'minemkii' : undefined; };
const familyOf = (c: ShipClass) => (c.type === 'SS' ? undefined : FAMILIES.find((f) => c.mounts.some((m) => f.cells.includes(m.w))));
const tubed = (m: MountDef) => { const w = WEAPONS[m.w]; return w.kind === 'torp' && m.z < 0 && (m.rounds ?? 0) >= 6 && (w as Torpedo).warhead > 120; };

/** Everything she can be sent out with, the usual load first. */
export function loadsOf(c: ShipClass): ShipLoad[] {
  const out: ShipLoad[] = [{ id: '', name: 'Usual load', note: '' }], f = familyOf(c);
  if (f) {
    const r = f.role(c), has = (k: string) => c.mounts.some((m) => f.cells.includes(m.w) && (WEAPONS[m.w] as Missile).role === k), land = has('ssm') || c.nation === 'USA';
    if (r.sam && has('ssm')) out.push({ id: 'air', name: 'Air defense', note: 'Three out of four cells that held missiles against ships hold missiles against aircraft instead.' });
    if (r.ssm && has('sam') && land) out.push({ id: 'strike', name: 'Strike', note: 'More than half of the anti-aircraft cells hold cruise missiles, for use against ships and against targets ashore.' });
    if (r.asw && has('sam') && (has('asw') || c.nation === 'USA')) out.push({ id: 'asw', name: 'Submarine hunting', note: 'A quarter of the anti-aircraft cells hold rockets with homing torpedoes.' });
  }
  if (c.type === 'SS' && mineOf(c) && !c.mounts.some((m) => WEAPONS[m.w].kind === 'dc' && (WEAPONS[m.w] as { mine?: string }).mine) && c.mounts.some(tubed)) out.push({ id: 'mines', name: 'Minelaying', note: 'Only the tubes are loaded with torpedoes. Every reload left ashore makes room for two mines, laid through the tubes.' });
  return out;
}

/** Part of a launcher given over to another missile: cells `a` to `b` of launcher `old`. The name says all that is needed to draw it. */
function part(w: string, old: string, a: number, b: number) {
  const id = `${w}@${old}:${a}-${b}`; if (!WEAPONS[id]) { const n = b - a; CELLS[id] = CELLS[old].slice(a, b); const q = WEAPONS[w] as Missile; WEAPONS[id] = { ...q, tubes: n * packOf(w), rounds: n * packOf(w) }; } return id;
}
const made = new Map<string, ShipClass>();
/** The class as it is with that load aboard. Anything she cannot carry gives the usual one. */
export function loaded(c: ShipClass, id?: string): ShipClass {
  if (!id || !loadsOf(c).some((l) => l.id === id)) return c; const key = c.id + '|' + id; let r = made.get(key); if (r) return r;
  const mounts: MountDef[] = c.mounts.map((m) => ({ ...m })), batteries: BatteryDef[] = c.batteries.map((b) => ({ ...b, mounts: [...b.mounts] })), f = familyOf(c);
  /** Put a mount into the battery that fires the same thing, or into a new one. */
  const join = (i: number, bid: string, label: string) => { const role = (q: number) => WEAPONS[mounts[q].w], w = role(i), b = batteries.find((q) => q.mounts.length && role(q.mounts[0]).id === w.id) ?? (w.kind === 'msl' ? batteries.find((q) => q.mounts.length && role(q.mounts[0]).kind === 'msl' && (role(q.mounts[0]) as Missile).role === w.role && role(q.mounts[0]).name.split(',')[0] === w.name.split(',')[0]) : undefined); if (b) b.mounts.push(i); else { let k = bid; while (batteries.some((q) => q.id === k)) k += '2'; batteries.push({ id: k, label, side: 'C', mounts: [i] }); } mounts[i].b = b?.id ?? batteries[batteries.length - 1].id; };
  const leave = (i: number) => { for (const b of batteries) b.mounts = b.mounts.filter((q) => q !== i); };
  if (id === 'mines') {
    const mine = mineOf(c)!; let n = 0; for (const m of mounts) if (tubed(m)) { const keep = Math.min(m.rounds!, m.tubes ?? 4); n += (m.rounds! - keep) * 2; m.rounds = keep; }
    if (!n) return c; const t = mounts.find(tubed) ?? mounts.find((m) => WEAPONS[m.w].kind === 'torp')!; mounts.push({ w: mine, x: t.x, y: 0, z: -1, face: t.face, arc: 0, b: 'mine', rounds: n }); join(mounts.length - 1, 'mine', 'Mines');
  } else if (f) {
    const r = f.role(c), [from, to, share] = id === 'air' ? (['ssm', r.sam!, 0.75] as const) : id === 'strike' ? (['sam', r.ssm!, 0.6] as const) : (['sam', r.asw!, 0.25] as const), n0 = mounts.length;
    for (let i = 0; i < n0; i++) {
      const m = mounts[i], q = WEAPONS[m.w] as Missile; if (!f.cells.includes(m.w) || q.role !== from || m.rounds) continue; const n = CELLS[m.w].length, k = Math.round((n * share) / (n > 8 ? 4 : 2)) * (n > 8 ? 4 : 2), old = m.w, label = q.name.split(',')[0]; if (k < 1) continue;
      leave(i); if (k < n) { m.w = part(old, old, 0, n - k); join(i, m.b, label); mounts.push({ ...m, w: part(to, old, n - k, n) }); join(mounts.length - 1, from === 'ssm' ? 'sm2' : id === 'asw' ? 'asroc' : 'tlam', WEAPONS[to].name.split(',')[0]); } else { m.w = part(to, old, 0, n); join(i, m.b, WEAPONS[to].name.split(',')[0]); }
    }
  }
  r = { ...c, mounts, batteries: batteries.filter((b) => b.mounts.length) }; made.set(key, r); return r;
}
