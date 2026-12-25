import type { ShipClass } from './shipdef.ts';
import type { Ship, World } from './world.ts';
import { clamp, wrap, KTS } from './math.ts';
import { PLANS } from './shipplan.ts';
import { felt } from './seaway.ts';
import { windMs } from './weather.ts';

/* Masts and sails of ships that carried them. Angles are the ship's own: x to the bow, y to port. */
export interface MastSpec { /** metres from amidships */ x: number; /** height of the truck */ top: number; /** half length of the lower yard */ w: number; /** reach of the boom aft, 0 for none */ gaff: number; /** share of all the canvas */ share: number; name: string }
export interface Mast { /** 1 sound, 0 gone */ hp: number; /** share of its canvas shot, blown or burned away */ torn: number; /** seconds since it went over, -1 while it stands */ fell: number; /** side it fell to: 1 port */ side: 1 | -1; /** seconds until the wreck alongside is cut away */ held: number }
export interface Rigging { masts: Mast[]; /** ordered: 0 furled, 0.5 topsails, 1 all plain sail */ order: number; /** how much is set */ set: number; /** angle the yards are braced to, rad, and of the booms */ trim: number; boom: number; /** how full the sails stand, -1 flat aback to 1 */ fill: number; /** what the sails give, m/s; below 0 they hold her back */ drive: number; /** heel to port, rad */ heel: number; said: number }
const specs = new Map<string, MastSpec[]>();
export function mastsOf(c: ShipClass): MastSpec[] {
  let l = specs.get(c.id); if (l) return l; l = []; for (const q of PLANS[c.id]?.parts ?? []) if (q[0] === 'm' && q[3] === 'rig') l.push({ x: (q[1] / 100 - 0.5) * c.L, top: q[2], w: q[4]?.fore ? (q[4].gaff ?? 0) * 0.45 : q[4]?.r ?? c.B * 0.62, gaff: q[4]?.gaff ?? 0, share: 0, name: '' });
  l.sort((a, b) => b.x - a.x); const n = l.length, sum = l.reduce((a, m) => a + m.w * m.top, 0); l.forEach((m, i) => { m.share = (m.w * m.top) / sum; m.name = i === 0 ? 'foremast' : i === n - 1 && n > 2 ? 'mizzen mast' : 'mainmast'; }); specs.set(c.id, l); return l;
}
export function newRigging(c: ShipClass): Rigging | null { const l = mastsOf(c); return l.length ? { masts: l.map(() => ({ hp: 1, torn: 0, fell: -1, side: 1, held: 0 })), order: 0, set: 0, trim: 0, boom: 0.15, fill: 0, drive: 0, heel: 0, said: -99 } : null; }

/** Push of a square rig with the wind coming from `off` degrees off the bow, 1 at its best. Closer than about 55 degrees it is taken aback. */
const POLAR = [[0, -0.3], [40, -0.22], [55, 0], [70, 0.5], [90, 0.88], [120, 1], [150, 0.94], [180, 0.75]];
export function polar(off: number) { off = clamp(Math.abs(off), 0, 180); for (let i = 1; i < POLAR.length; i++) if (off <= POLAR[i][0]) { const [a, p] = POLAR[i - 1], [b, q] = POLAR[i]; return p + ((q - p) * (off - a)) / (b - a); } return 0.75; }
/** Canvas that still draws, as a share of everything she can set. */
export const canvas = (c: ShipClass, r: Rigging) => mastsOf(c).reduce((a, m, i) => a + (r.masts[i].fell >= 0 ? 0 : m.share * (1 - r.masts[i].torn)), 0) * r.set;
/** Work the sails for `dt` seconds in a wind felt aboard of `wx` ahead and `wy` to port, m/s. */
export function trimSails(c: ShipClass, r: Rigging, dt: number, wx: number, wy: number, /** hands aloft, times the usual */ haste = 1) {
  const v = Math.hypot(wx, wy), to = Math.atan2(wy, wx), off = 180 - Math.abs(to) * 57.2958; r.set = r.set < r.order ? Math.min(r.order, r.set + (dt * haste) / 60) : Math.max(r.order, r.set - (dt * haste) / 45);
  // The yards halve the angle between the wind and the keel as far as the rigging lets them; the booms swing out to leeward.
  const t = clamp(to / 2, -0.72, 0.72), e = 1 - Math.exp(-dt * 0.25); r.trim += (t - r.trim) * e; r.boom += ((wy >= 0 ? 1 : -1) * clamp((off - 35) / 95, 0.1, 1.15) - r.boom) * e;
  const good = clamp(Math.cos(to - r.trim) * 1.5, -1, 1) * clamp(v / 6, 0, 1); r.fill += (good - r.fill) * (1 - Math.exp(-dt * 0.9));
  const k = polar(off), cv = canvas(c, r), cap = 1.25 * Math.sqrt(c.L) * KTS; r.drive = cv <= 0 ? 0 : clamp(Math.sign(k) * Math.sqrt(Math.abs(k) * cv) * v * 0.57 * Math.pow(c.L / 100, 0.25), -2.5, cap);
  r.heel += (clamp(Math.sin(to) * v * v * cv * 0.0011, -0.16, 0.16) - r.heel) * (1 - Math.exp(-dt * 0.4)); for (const m of r.masts) if (m.fell >= 0) { m.fell += dt; m.held = Math.max(0, m.held - dt); }
}
/** Speed made good with the engines giving `engine` m/s. */
export function sailing(r: Rigging, engine: number) { const q = engine * Math.abs(engine) + r.drive * Math.abs(r.drive), n = r.masts.filter((m) => m.held > 0).length; return Math.sign(q) * Math.sqrt(Math.abs(q)) * Math.max(0.4, 1 - 0.3 * n); }
/** Which way wreckage trailing alongside pulls her head, -1 to 1: over to the side it lies on. */
export const drag = (r: Rigging) => r.masts.reduce((a, m) => a - (m.held > 0 ? m.side : 0), 0);

const tell = (w: World, s: Ship, t: string, level: 1 | 2) => w.msg(s.side, `${s.name}: ${t}`, level);
export function fell(r: Rigging, i: number, side: 1 | -1) { const m = r.masts[i]; if (m.fell >= 0) return false; m.hp = 0; m.fell = 0; m.torn = 1; m.side = side; m.held = 100; return true; }
/** A shot of `cal` mm goes through the rigging at `x` metres from amidships and height `h`. */
export function rigHit(w: World, s: Ship, x: number, h: number, cal: number, burst = false) {
  const r = s.rig, l = mastsOf(s.cls); if (!r) return; let i = -1, d = 1e9; l.forEach((m, k) => { const q = Math.abs(m.x - x); if (r.masts[k].fell < 0 && h < m.top && q < d) { d = q; i = k; } }); if (i < 0 || d > l[i].w * (burst ? 1.4 : 0.9)) return; const m = r.masts[i];
  if (r.set > 0.05) { m.torn = Math.min(0.95, m.torn + (burst ? 0.1 : 0.04) * Math.sqrt(cal / 100) * (0.5 + w.rng.next()) * r.set); if (w.t - r.said > 25) { r.said = w.t; tell(w, s, 'sails shot through', 1); } }
  // A sound lower mast stands several hits; it is wide open to a burst against it.
  const close = d < 2.2 + cal / 90; if (!close || !w.rng.chance(burst ? 0.6 : 0.4)) return; m.hp -= (cal / 420) * (0.5 + w.rng.next()) * (h > l[i].top * 0.6 ? 0.7 : 1); if (m.hp > 0) return;
  if (fell(r, i, r.heel > 0.01 ? 1 : r.heel < -0.01 ? -1 : w.rng.chance(0.5) ? 1 : -1)) tell(w, s, `${l[i].name} shot away, wreckage alongside`, 2);
}
/** Once a second: orders of a ship's own captain, gales, and burning canvas. */
export function rigTick(w: World, s: Ship) {
  const r = s.rig; if (!r) return; const l = mastsOf(s.cls), V = windMs(w.weather.wind), [wx, wy] = felt(V, w.weather.dir, s.hdg, s.spd), v = Math.hypot(wx, wy);
  if (s.ai) { let near = 1e9; for (const o of w.contacts[s.side].values()) if (w.ships[o.id]?.side !== s.side) near = Math.min(near, Math.hypot(o.x - s.x, o.y - s.y)); const off = 180 - Math.abs(wrap(w.weather.dir - s.hdg)) * 57.2958; r.order = near < 15000 || V > 16 || V < 2 || off < 75 ? 0 : 1; }
  l.forEach((q, i) => {
    const m = r.masts[i]; if (m.fell >= 0) { if (m.held === 0 && m.hp === 0) { m.hp = -1; tell(w, s, `wreckage of the ${q.name} cut away`, 1); } return; }
    // More canvas than the wind allows: first the sails go, then the sticks.
    const over = (v - 18 + r.set * 3) / 8; if (r.set > 0.3 && over > 0) { if (w.rng.chance(0.004 * over * r.set)) { m.torn = Math.min(0.95, m.torn + 0.25); tell(w, s, `sails split on the ${q.name}`, 1); } if (w.rng.chance(0.0006 * over * over * r.set) && fell(r, i, wy >= 0 ? 1 : -1)) tell(w, s, `${q.name} carried away by the wind`, 2); }
    if (r.set > 0.15) for (const f of s.fires) if (f.deck === 'open' && f.size > 0.7 && Math.abs(f.x - q.x) < q.w && m.torn < 0.95) { m.torn = Math.min(0.95, m.torn + 0.006 * f.size); if (w.t - r.said > 40) { r.said = w.t; tell(w, s, 'sails on fire', 2); } }
  });
}
