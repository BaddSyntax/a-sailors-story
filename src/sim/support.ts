import type { Ship, World } from './world.ts';
import { PLANES } from './planedefs.ts';
import type { Plane } from './air.ts';
import { bearing, clamp, wrap } from './math.ts';

/* Shore-based aircraft that belong to somebody else but can be asked for: patrol planes, bombers, radar planes
   and tankers. They come in from an airfield behind the group, do one job and go home again. */
export interface Support { side: number; type: string; ready: number; turn: number[] }
export type SupportList = [string, number][];
/** What a navy could usually count on in a given period. */
export function defaultSupport(nation: string, year: number): SupportList {
  if (year < 1920) return []; const ww2 = year < 1950; if (nation === 'USA') return ww2 ? [['catalina', 3], ['liberator', 9]] : [['p3', 3], ['b1', 2], ['b52', 3], ['e3', 1], ['kc135', 2]];
  if (nation === 'Britain') return ww2 ? [['sunderland', 2], ['catalina', 2], ['liberator', 6]] : [['nimrod', 3]]; if (nation === 'Germany') return ww2 ? (year > 1942 ? [['condor', 2], ['do217', 6]] : [['condor', 4]]) : year > 2000 ? [['p3', 2]] : []; if (nation === 'Japan') return [['betty', 9]];
  if (nation === 'China' || nation === 'Netherlands') return nation === 'China' ? [] : [['p3', 2]]; return ww2 ? [] : [['tu95', 1], ['a50', 1], ['il38', 2], ['tu22m', 6]];
}
/** Airfields lie behind the group, away from the enemy. */
export function airfield(w: World, side: number) {
  const mid = (k: number) => { const q = w.ships.filter((s) => s.side === k); return q.length ? { x: q.reduce((a, s) => a + s.x, 0) / q.length, y: q.reduce((a, s) => a + s.y, 0) / q.length } : { x: 0, y: 0 }; }, a = mid(side), b = mid(1 - side), h = bearing(b.x, b.y, a.x, a.y), d = w.ships[0].cls.year < 1950 ? 120000 : 260000; return { x: a.x + Math.sin(h) * d, y: a.y + Math.cos(h) * d };
}
/** Ask for a flight. Returns the reason if there is none to be had. */
export function callSupport(w: World, s: Ship, type: string, loadId: string, n: number, tgt: { id?: number; x?: number; y?: number }): string | null {
  const g = w.support.find((q) => q.side === s.side && q.type === type), t = PLANES[type]; if (!g || g.ready < 1) return 'None available just now'; const load = t.loads.find((l) => l.id === loadId) ?? t.loads[0], c = tgt.id !== undefined && tgt.id >= 0 ? w.contact(s.side, tgt.id) : undefined, x = c?.x ?? tgt.x, y = c?.y ?? tgt.y; if (x === undefined || y === undefined) return 'Choose a target or an area';
  n = Math.min(n, g.ready); g.ready -= n; const base = w.fields[s.side], h = bearing(base.x, base.y, x, y), f = { id: w.uid++, side: s.side, home: s.id, type, load, targetId: c ? tgt.id! : -1, area: { x, y }, phase: 'out' as const, size: n, left: 0, t0: w.t, lost: 0, base }; w.flights.push(f); const z = t.kind === 'jet' ? 7000 : 2500;
  for (let i = 0; i < n; i++) { const row = Math.ceil(i / 2) * t.span * 3, side = i % 2 ? 1 : -1; w.planes.push(newPlane(w, f, i, base.x - Math.sin(h) * row + Math.cos(h) * side * row, base.y - Math.cos(h) * row - Math.sin(h) * side * row, z, h)); }
  w.msg(s.side, `${t.name}: ${n > 1 ? `${n} aircraft` : 'one aircraft'} on the way, ${Math.max(1, Math.round(Math.hypot(x - base.x, y - base.y) / t.cruise / 60))} min out`, 1); return null;
}
/** Fuel a tanker can give away, kg. */
export const GIVE: Record<string, number> = { kc135: 45000, a6: 9500 };
function newPlane(w: World, f: Plane['flight'], slot: number, x: number, y: number, z: number, hdg: number): Plane {
  const t = PLANES[f.type]; return { uid: w.uid++, kind: 'plane', side: f.side, x, y, z, hdg, v: t.cruise, vz: 0, hp: t.hp, rcs: t.rcs, dead: false, type: t, flight: f, slot, fuel: t.endurance * 0.9, stores: f.load.stores.map((q) => ({ ...q })), mode: 'fly', until: 0, gx: x + Math.sin(hdg) * 5000, gy: y + Math.cos(hdg) * 5000, gz: z, gv: t.cruise, dip: false, passes: 0, ammo: 18, buoys: t.buoys ?? 0, gas: f.load.role === 'tanker' ? GIVE[t.id] ?? 8000 : 0 };
}
/** Back over the airfield and out of the battle. */
export function goHome(w: World, p: Plane) {
  const b = p.flight.base!; p.gx = b.x; p.gy = b.y; p.gz = p.type.kind === 'jet' ? 7000 : 2500; p.gv = p.type.cruise; if (Math.hypot(b.x - p.x, b.y - p.y) < 4000) { p.dead = true; w.support.find((q) => q.side === p.side && q.type === p.type.id)?.turn.push(w.t + 5400); }
}
/** The enemy's shore-based air, when a scenario gives them some. */
export function supportTick(w: World) {
  for (const g of w.support) { const n = g.turn.filter((t) => t <= w.t).length; if (n) { g.ready += n; g.turn = g.turn.filter((t) => t > w.t); } }
  if (w.tick % 300) return; for (const side of [0, 1]) {
    if (!w.aiSupport[side] || w.ships.some((s) => s.side === side && !s.ai)) continue; const s = w.ships.find((q) => q.side === side && !q.sunk && !q.out); if (!s) continue; const up = (r: string) => w.flights.some((f) => f.side === side && f.base && f.load.role === r);
    const cs = [...w.contacts[side].values()].filter((c) => !w.ships[c.id].sunk && !w.ships[c.id].out && w.t - c.t < 600), surf = cs.filter((c) => w.ships[c.id].cls.type !== 'SS').sort((a, b) => w.ships[b.id].cls.full - w.ships[a.id].cls.full)[0], sub = cs.find((c) => w.ships[c.id].cls.maxDepth);
    const e = w.enemies(s), o = e[Math.floor(w.rng.next() * e.length)]; for (const g of w.support) {
      if (g.side !== side || g.ready < 1) continue; const t = PLANES[g.type], has = (r: string) => t.loads.find((l) => l.role === r), k = has('strike');
      if (surf && k && !up('strike')) { callSupport(w, s, g.type, k.id, Math.min(6, g.ready), { id: surf.id }); break; } const a = has('asw'); if (sub && a && !up('asw')) { callSupport(w, s, g.type, a.id, 1, { id: sub.id }); break; }
      const l = has('scout'); if (l && o && !surf && !up('scout') && w.t > 60) { callSupport(w, s, g.type, l.id, 1, { x: o.x + w.rng.gauss() * 30000, y: o.y + w.rng.gauss() * 30000 }); break; }
    }
  }
}
/** A thirsty jet joins on a tanker instead of going home. Once a second; true while it is busy. */
export function refuel(w: World, p: Plane, reserve: number): boolean {
  const t = p.type; if (t.kind !== 'jet' || p.flight.base || p.flight.load.role === 'tanker' || p.flight.phase === 'home') return false; let q = w.planes.find((o) => o.uid === p.tanker && !o.dead && (o.gas ?? 0) > 100);
  if (p.mode !== 'tank') {
    if (p.mode !== 'fly' || p.fuel > Math.max(reserve + 1500, t.endurance * 0.35)) return false; let bd = p.fuel * t.cruise * 0.5; q = undefined; for (const o of w.planes) if (o.side === p.side && !o.dead && (o.gas ?? 0) > 1500 && o.mode !== 'land' && w.planes.filter((r) => r.tanker === o.uid && r.mode === 'tank').length < (o.type.id === 'kc135' ? 3 : 2)) { const d = Math.hypot(o.x - p.x, o.y - p.y); if (d < bd) { bd = d; q = o; } } if (!q) return false; p.mode = 'tank'; p.tanker = q.uid;
  }
  if (!q || p.fuel < 240) { p.mode = 'fly'; p.tanker = -1; return false; }
  const i = w.planes.filter((r) => r.tanker === q!.uid && r.mode === 'tank').indexOf(p), off = (i - 0.5) * 24, sn = Math.sin(q.hdg), cs = Math.cos(q.hdg), ax = q.x - sn * 45 + cs * off, ay = q.y - cs * 45 - sn * off, d = Math.hypot(ax - p.x, ay - p.y), ahead = (ax - p.x) * sn + (ay - p.y) * cs;
  p.gx = d > 3000 ? ax : ax + sn * 1500; p.gy = d > 3000 ? ay : ay + cs * 1500; p.gz = q.z - 12; p.gv = d > 3000 ? t.cruise * 1.15 : clamp(q.v + ahead * 0.08, 90, t.max * 0.7); p.hose = d < 160 && Math.abs(wrap(p.hdg - q.hdg)) < 0.4;
  if (p.hose) { const full = (TANK[t.id] ?? 6000), kg = Math.min(20, q.gas ?? 0); q.gas = (q.gas ?? 0) - kg; p.fuel = Math.min(t.endurance, p.fuel + (kg / full) * t.endurance); if (p.fuel > t.endurance * 0.97) { p.mode = 'fly'; p.hose = false; p.tanker = -1; w.refuels++; } }
  return true;
}
const TANK: Record<string, number> = { f14: 7350, fa18: 4900, a6: 7200, a7: 4200, ea6: 7000, s3: 5900 };
