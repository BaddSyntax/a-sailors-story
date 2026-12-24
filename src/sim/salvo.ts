import type { DepthCharge } from './weapons.ts';
import type { Charge, Ship, World } from './world.ts';
import { clamp, DEG, wrap } from './math.ts';

/* Rockets, mortar bombs and depth charges on their way to the water. */
const G = 9.81;
/** Seconds between one round and the next of a salvo. */
export const ripple = (q: DepthCharge) => q.throw ? 0 : q.id === 'hedgehog' ? 0.1 : q.tubes >= 10 ? 0.4 : q.tubes >= 5 ? 0.5 : q.near && q.scatter && q.scatter < 20 ? 0.3 : 0.9;
/** Seconds between the rockets of one launcher. */
export const gapOf = (g: { barrels: number }) => g.barrels > 8 ? 0.16 : 0.45;
/** Seconds in the air to reach a place `d` metres off. */
export const flight = (d: number) => d / 260 + 4;
/** Height above the sea, m: a plain arc from the deck to the water. */
export const height = (c: Charge) => { const T = c.T ?? 0; if (!T || c.air <= 0) return 0; const u = 1 - c.air / T; return ((G * T * T) / 2) * u * (1 - u) + 4 * (1 - u); };
/** How steeply it climbs or falls, m/s. */
export const climb = (c: Charge) => { const T = c.T ?? 0; return T ? G * (T / 2 - (T - c.air)) : 0; };
/** Where on the mount round `k` of `n` leaves, across the line of fire, m. */
const across = (q: DepthCharge, k: number, n: number) => q.tubes < 2 ? 0 : (k % 2 ? 1 : -1) * q.size * 0.55 * (1 - Math.floor(k / 2) / Math.max(1, Math.ceil(n / 2)));

/** Load a salvo of `n` to land about (x, y), each round leaving the ship in its turn. Those with `dud` set only make a show, for what is settled elsewhere. */
export function throwSalvo(w: World, s: Ship, mi: number, q: DepthCharge, n: number, x: number, y: number, set: number, scatter: number, dud = false) {
  const md = s.cls.mounts[mi], p = w.toWorld(s, md.x, md.y), T = flight(Math.hypot(x - p.x, y - p.y));
  for (let k = 0; k < n; k++) w.charges.push({ w: q, from: s.id, x: p.x, y: p.y, vx: 0, vy: 0, air: T, T, depth: 0, set: Math.max(1, set + w.rng.gauss() * 6), wait: k * ripple(q), mi, k, n, tx: x + w.rng.gauss() * scatter, ty: y + w.rng.gauss() * scatter, dud });
}
/** One step for a round still in its tube or in the air. False once it is in the water. */
export function fly(w: World, c: Charge, dt: number): boolean {
  if (c.wait !== undefined) {
    const s = w.ships[c.from]; if (s.sunk || s.mounts[c.mi!].hp <= 0) { c.set = -1; return true; } if ((c.wait -= dt) > 0) return true;
    const md = s.cls.mounts[c.mi!], p = w.toWorld(s, md.x, md.y), a = Math.atan2(c.tx! - p.x, c.ty! - p.y), e = across(c.w, c.k!, c.n!); c.wait = undefined; c.x = p.x + Math.sin(a) * 1.2 + Math.cos(a) * e; c.y = p.y + Math.cos(a) * 1.2 - Math.sin(a) * e; c.vx = (c.tx! - c.x) / c.air; c.vy = (c.ty! - c.y) / c.air; s.mounts[c.mi!].recoil = 1; w.events.push({ k: 'rocket', x: c.x, y: c.y, dir: a, ship: s.id, small: !!c.k }); return true;
  }
  if (c.air <= 0) return false; c.air -= dt; c.x += c.vx * dt; c.y += c.vy * dt; if (c.air <= 0) w.events.push({ k: 'plop', x: c.x, y: c.y, r: Math.sqrt(c.w.charge) }); return true;
}
/** Turn a launcher onto a bearing off the bow. True when it is there. A mounting that cannot turn is aimed with the ship, so it always is. */
export function lay(s: Ship, mi: number, q: DepthCharge, to: number, dt: number): boolean {
  const m = s.mounts[mi], step = (q.train || 0) * DEG * dt; if (!step) return true; const off = wrap(to - m.brg); m.brg = wrap(m.brg + clamp(off, -step, step)); return Math.abs(off) <= step + 0.02;
}
