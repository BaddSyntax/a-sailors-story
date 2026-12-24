import type { Contact, Ship, World } from './world.ts';
import type { MslRun } from './missiles.ts';
import { bearing, clamp, KTS, wrap } from './math.ts';
import { windMs } from './weather.ts';

/* Electronic warfare, data links and towed sonar. */

/** A cloud of chaff drifting downwind. To a missile's radar it is a ship for a few minutes. */
export interface Cloud { x: number; y: number; side: number; t0: number; until: number }
export const modern = (s: Ship) => s.cls.year > 1950;
export function fireChaff(w: World, s: Ship, off = 1): boolean {
  if (s.chaff <= 0 || !s.cls.ecm || s.depth > 1 || s.out) return false; s.chaff--; s.chaffT = w.t; const a = w.weather.dir + Math.PI + w.rng.range(-0.9, 0.9), d = (w.rng.range(180, 420) + s.cls.L * 0.5) * off;
  w.clouds.push({ x: s.x + Math.sin(a) * d, y: s.y + Math.cos(a) * d, side: s.side, t0: w.t, until: w.t + 260 }); w.events.push({ k: 'chaff', x: s.x, y: s.y, ship: s.id }); return true;
}
/** How big a cloud looks, as a share of a 5,000 ton ship. It blooms in seconds and thins out over minutes. */
export const cloudEcho = (w: World, c: Cloud) => clamp((w.t - c.t0) / 5, 0, 1) * clamp((c.until - w.t) / 160, 0, 1);
/** A searching missile weighs every echo it sees. Returns the cloud that wins, if one does. */
export function seduced(w: World, m: MslRun, best: number): Cloud | null {
  let b: Cloud | null = null; for (const c of w.clouds) { if (c.side === m.side) continue; const d = Math.hypot(c.x - m.x, c.y - m.y); if (d > m.w.seek || d < 400) continue; const off = Math.abs(wrap(bearing(m.x, m.y, c.x, c.y) - m.hdg)); if (off > 0.75) continue; const v = 1.05 * cloudEcho(w, c) * (1 - off * 0.7) * (0.6 + 0.8 * w.rng.next()); if (v > best) { best = v; b = c; } } return b;
}
/** Barrage jamming on ships and aircraft cuts the reach of hostile radars around them. 1 = clear. */
export function clearRadar(w: World, side: number, x: number, y: number): number {
  let k = 1; for (const p of w.planes) if (p.side !== side && p.type.jam && !p.dead) { const d = Math.hypot(p.x - x, p.y - y); if (d < 180000) k = Math.min(k, 1 - p.type.jam * (1 - d / 220000)); }
  for (const s of w.ships) if (s.side !== side && jamming(w, s)) { const d = Math.hypot(s.x - x, s.y - y); if (d < 45000) k = Math.min(k, 0.72); } return k;
}
/** Jammers come on when told to, or by themselves when missiles are coming. */
export const jamming = (w: World, s: Ship) => !!s.cls.ecm && !s.sunk && !s.out && s.depth < 1 && modern(s) && (s.jamOn || w.t - s.alarmT < 45);

/** Can this ship send and receive on the group's data link? Submarines lose it when they go deep. */
export const linked = (s: Ship) => !s.sunk && !s.out && s.depth < 20;
/** Does this ship know about a contact, by its own sensors or from the others? */
export const knows = (s: Ship, c: Contact) => c.own.includes(s.id) || (linked(s) && c.linked);
/** Extra error of a second-hand position: none by data link, a good part of a mile by voice radio and dead reckoning. */
export const relayErr = (s: Ship, c: Contact) => (c.own.includes(s.id) ? 0 : modern(s) ? 25 : 700);
export const how = (s: Ship, c: Contact) => (c.own.includes(s.id) ? '' : modern(s) ? 'by data link' : 'by radio report');

/** Once a second: clouds, alarms, arrays. */
export function ewTick(w: World) {
  const wd = windMs(w.weather.wind) * 0.8; w.clouds = w.clouds.filter((c) => c.until > w.t); for (const c of w.clouds) { c.x += Math.sin(w.weather.dir) * wd; c.y += Math.cos(w.weather.dir) * wd; }
  for (const s of w.ships) {
    if (s.sunk || s.out) continue;
    if (s.cls.ecm && modern(s)) { let near = 1e9; for (const m of w.missiles) if (m.side !== s.side && !m.air && !m.dead && w.airTracks[s.side].get(m.uid)?.live) near = Math.min(near, Math.hypot(m.x - s.x, m.y - s.y) / Math.max(m.v, 100)); if (near < 100) s.alarmT = w.t; if (near < 75 && w.t - s.chaffT > 55 && s.chaff > 4) fireChaff(w, s, 1.6); }
    const q = s.cls.tow; if (!q || s.target) continue; if (s.ai) s.towOut = s.spd < (q.max + 3) * KTS && w.t - s.alarmT > 300 && (s.cls.maxDepth ? s.spd < q.max * KTS : [...w.contacts[s.side].values()].every((c) => w.ships[c.id].cls.maxDepth || Math.hypot(c.x - s.x, c.y - s.y) > 40000));
    const was = s.tow; s.tow = clamp(s.tow + (s.towOut ? 1 : -1) / (towKind(q.name) === 'dip' ? 40 : 240), 0, 1); if (!s.ai && was < 1 && s.tow === 1) w.msg(s.side, `${s.name}: ${q.name} ${towKind(q.name) === 'dip' ? 'in the water' : 'streamed'}`, 0); if (!s.ai && was > 0 && s.tow === 0) w.msg(s.side, `${s.name}: ${q.name} ${towKind(q.name) === 'dip' ? 'raised' : 'recovered'}`, 0);
  }
}
/** Reach of the towed array, m, for a source of relative noise `n`. It hangs below the layer, far from the ship's own din, and hears astern. */
export function towRange(s: Ship, passive: number, n: number, sea: number) { const q = s.cls.tow; if (!q || s.tow < 0.98) return 0; return passive * Math.sqrt(n) * clamp(1.35 - s.spd / KTS / (q.max * 1.25), 0, 1) * (0.7 + 0.3 * sea) * q.gain; }
/** Fastest a ship may go with the cable out, kts. */
export const towLimit = (s: Ship) => (s.tow > 0 && s.cls.tow ? s.cls.tow.max + 8 : 99);
/** Sound from the ship's own screws hides everything within thirty degrees of dead astern. */
export const baffled = (s: Ship, x: number, y: number) => Math.abs(wrap(bearing(s.x, s.y, x, y) - s.hdg)) > 2.62;
/** A line of hydrophones far astern, a sonar body on a cable, or a sonar let down from a ship that has stopped. */
export const towKind = (name: string): 'array' | 'fish' | 'dip' => (/dipping/.test(name) ? 'dip' : /array/i.test(name) ? 'array' : 'fish');
