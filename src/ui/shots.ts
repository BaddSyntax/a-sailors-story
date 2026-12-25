import type { Charge, Shell, TorpRun, World } from '../sim/world.ts';
import type { MslRun } from '../sim/missiles.ts';
import { height } from '../sim/salvo.ts';
import { shellAt } from '../render/flight.ts';
import type { Mark } from './cam3.ts';

/** One thing on its way: what it is and how to find it again. */
export interface Shot { o: Shell | MslRun | TorpRun | Charge; name: string; at: () => (Mark & { v: number }) | null }
const short = (s: string) => s.replace(/,.*/, '');
/** Weapons in the air or in the water from these ships, the last to leave first, one for each kind and salvo. `lag`: seconds since the last step of the battle. */
export function shotsOf(w: World, by: (from: number, uid?: number) => boolean, lag: () => number): Shot[] {
  const l: { s: Shot; t: number; key: string }[] = [];
  for (const p of w.shells) if (w.t >= p.t0 && by(p.from) && p.gun.cal > 60) l.push({ t: p.t0, key: `s${p.gun.id}/${p.bat}/${Math.round(p.t0 / 4)}`, s: { o: p, name: short(p.gun.name), at: () => { const t = w.t + lag() - p.t0; if (!w.shells.includes(p)) return null; const q = shellAt(p, t), h = Math.hypot(q.vx, q.vy); return { x: q.x, y: q.y, z: q.z, size: 16, hdg: Math.atan2(q.vx, q.vy), up: Math.atan2(q.vz, h), v: Math.hypot(h, q.vz) }; } } });
  for (const m of w.missiles) if (!m.dead && by(m.from, m.uid)) l.push({ t: w.t - m.t, key: `m${m.w.id}/${m.tgt}/${m.air}`, s: { o: m, name: short(m.w.name), at: () => (m.dead || !w.missiles.includes(m) ? null : { x: m.x + Math.sin(m.hdg) * m.v * lag(), y: m.y + Math.cos(m.hdg) * m.v * lag(), z: m.z, size: Math.max(14, m.w.len * 3), hdg: m.hdg, up: Math.atan2(m.vz, m.v), v: m.v }) } });
  for (const p of w.torps) if (p.aliveT > 0 && by(p.from)) l.push({ t: w.t - p.aliveT, key: `t${p.w.id}/${p.tgt}`, s: { o: p, name: short(p.w.name), at: () => (p.aliveT < 0 || !w.torps.includes(p) ? null : { x: p.x + Math.sin(p.hdg) * p.w.speed * 0.5144 * lag(), y: p.y + Math.cos(p.hdg) * p.w.speed * 0.5144 * lag(), z: 0, size: 18, hdg: p.hdg, v: p.w.speed * 0.5144 }) } });
  for (const c of w.charges) if (c.air > 0 && c.wait === undefined && c.T && by(c.from)) l.push({ t: w.t - (c.T - c.air), key: `c${c.w.id}`, s: { o: c, name: short(c.w.name), at: () => (c.air <= 0 || !w.charges.includes(c) ? null : { x: c.x + c.vx * lag(), y: c.y + c.vy * lag(), z: height(c), size: 14, hdg: Math.atan2(c.vx, c.vy), v: Math.hypot(c.vx, c.vy) }) } });
  l.sort((a, b) => b.t - a.t); const had = new Set<string>(); return l.filter((q) => !had.has(q.key) && had.add(q.key)).map((q) => q.s);
}
