import type { Ship, World } from './world.ts';
import { DT } from './world.ts';
import type { Gun } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { approach, bearing, clamp, DEG, wrap } from './math.ts';
import { hurtAir } from './missiles.ts';
import type { AirObj } from './missiles.ts';
import type { Plane } from './air.ts';
import { mayShoot } from './score.ts';
import { elevLimits, holdElev } from './elevation.ts';
import { MOUNTINFO } from './mountinfo.ts';

/** Effective anti-aircraft range in metres and expected kills per round against an aircraft at half that range. */
const AA: Record<string, [number, number]> = {
  us5_38t: [9000, 0.0022], us5_38s: [9000, 0.0022], us5_38o: [9000, 0.0019], us40q: [3300, 0.0008], us40t: [3300, 0.0008], us20: [1400, 0.00022], us11q: [2600, 0.0006], us37: [2200, 0.0004], us50t: [900, 0.00012], us3_50: [6500, 0.0008],
  de105_65: [9000, 0.0024], de88_45: [6000, 0.0012], de37: [2200, 0.0013], de20: [1300, 0.0005], uk525: [9000, 0.0019], uk4: [8000, 0.0018], ukpom: [2300, 0.0009], jp25t: [1600, 0.0005], jp127: [6500, 0.0024], jp8_40: [5000, 0.0009],
  jp127hly: [8000, 0.0036], jp127hlo: [8000, 0.0036], jp25tr: [2100, 0.0008], jp25s: [1800, 0.0005],
  us5_54: [9000, 0.02], us76_62: [7000, 0.012], ru130_70: [10000, 0.02], ru100_59: [9000, 0.016], ru57t: [5500, 0.006], phalanx: [1700, 0.0055], ak630: [2300, 0.0032],
  de105_45: [5000, 0.0012], us3_50t: [7000, 0.0045], jp10_65: [11000, 0.0024], ru57_80: [6500, 0.006], us5_62: [10000, 0.024], ru130a: [10000, 0.02], ru100a: [9000, 0.019], cn130: [11000, 0.022], goalkeeper: [2000, 0.0062], cn1130: [2300, 0.0036], kashtan: [2500, 0.0036], helios: [5500, 0.035],
};
/** Calibre, reach, and kills per round for a wartime and for a radar-laid automatic mounting. */
const LIKE: [number, number, number, number][] = [[15, 900, 0.00012, 0.0002], [25, 1500, 0.0004, 0.0006], [30, 2200, 0.0007, 0.0025], [45, 2900, 0.0009, 0.004], [60, 5500, 0.0012, 0.006], [90, 6500, 0.0012, 0.011], [130, 8500, 0.0021, 0.018], [999, 8000, 0.0006, 0.004]];
/** Guns without a line of their own: any that rises to 60 degrees shoots at aircraft like others of its size and time. */
const aaOf = (id: string): [number, number] | undefined => {
  if (id in AA) return AA[id]; const g = WEAPONS[id]; if (g?.kind !== 'gun' || elevLimits(id)[1] < 60) return undefined;
  const k = LIKE.find((r) => g.cal <= r[0])!; return (AA[id] = [k[1], (MOUNTINFO[id]?.year ?? 1940) >= 1955 && g.rof >= 25 ? k[3] : k[2]]);
};
export const aaReach = (id: string) => aaOf(id)?.[0] ?? 0;

/** Bursts close by throw a pilot off his aim, and the feeling takes a while to pass. */
function rattle(w: World, p: Plane, lam: number) { p.shake = Math.min(1.6, shaken(w, p) + lam * 3); p.shakeT = w.t; }
export const shaken = (w: World, p: Plane) => (p.shake ? p.shake * Math.exp(-(w.t - (p.shakeT ?? 0)) / 14) : 0);

/** Once a second, give every free gun mount the most dangerous thing it can reach. */
export function assignAA(w: World, s: Ship) {
  for (const m of s.mounts) m.air = -1;
  if (s.depth > 1) return; const near: { uid: number; d: number; b: number; s: number; z: number; msl: boolean; o: AirObj }[] = [];
  for (const c of w.airTracks[s.side].values()) { const o = w.air(c.uid); if (!o || !c.live) continue; const d = Math.hypot(o.x - s.x, o.y - s.y); if (d > 12000) continue; const cl = Math.cos(wrap(bearing(o.x, o.y, s.x, s.y) - o.hdg)); near.push({ uid: o.uid, d, b: wrap(bearing(s.x, s.y, o.x, o.y) - s.hdg), s: d / Math.max(60, o.v) - cl * 8 - (o.kind === 'msl' ? 20 : 0) - (s.airPick === o.uid ? 15 : 0), z: o.z, msl: o.kind === 'msl', o }); }
  if (!near.length) return; near.sort((a, b) => a.s - b.s);
  s.cls.batteries.forEach((def, bi) => { const b = s.bats[bi]; if (!b.auto && (b.salvo > 0 || w.t - b.lastFire < 8)) return; for (const mi of def.mounts) { const md = s.cls.mounts[mi], a = aaOf(md.w); if (!a || s.mounts[mi].hp <= 0) continue; let n = 0; for (const t of near) { if (!mayShoot(w, s, bi, t.o)) continue; if (Math.hypot(t.d, t.z) > a[0] * 1.15 || (t.msl && a[1] < 0.003 && s.cls.year < 1950) || Math.abs(wrap(t.b - md.face * DEG)) > (md.arc + 5) * DEG) continue; if (n++ < mi % 3 && near.length > 2) { s.mounts[mi].air = t.uid; continue; } s.mounts[mi].air = t.uid; break; } } });
}

/** Train and fire one mount at an air target. Returns false when it has none. */
export function fireAA(w: World, s: Ship, mi: number, g: Gun): boolean {
  const m = s.mounts[mi]; if (m.air < 0) return false; const o = w.air(m.air); if (!o || o.dead) { m.air = -1; return false; }
  const md = s.cls.mounts[mi], a = aaOf(g.id)!, p = w.toWorld(s, md.x, md.y), d0 = Math.hypot(o.x - p.x, o.y - p.y), slant = Math.hypot(d0, o.z), tof = slant / (g.v0 * 0.75), ax = o.x + Math.sin(o.hdg) * o.v * tof, ay = o.y + Math.cos(o.hdg) * o.v * tof;
  const face = md.face * DEG, off = clamp(wrap(bearing(p.x, p.y, ax, ay) - s.hdg - face), -md.arc * DEG, md.arc * DEG), cur = approach(wrap(m.brg - face), off, Math.max(20, g.train) * DEG * DT); m.brg = wrap(face + cur); const el = Math.min(80, Math.atan2(o.z, d0) / DEG + 1); m.elev = approach(m.elev, holdElev(g.id, el), 40 * DT);
  const bears = Math.abs(wrap(bearing(p.x, p.y, ax, ay) - s.hdg - m.brg)) < 0.08 && Math.abs(m.elev - el) < 6; m.onTarget = bears && slant < a[0]; if (!m.onTarget || m.load > 0 || m.ammo <= 0) return true;
  // A laser has to dwell on the target; rain, fog and speed all cost it time.
  if (g.beam) { const air = 1 - clamp(w.weather.rain + w.weather.snow + w.weather.fog, 0, 1); m.load = 0.3; m.recoil = 0; if (air < 0.3) return true; w.tracers.push({ x0: p.x, y0: p.y, x1: o.x, y1: o.y, t0: w.t, t1: w.t + 0.35, cal: 1 }); if (w.rng.chance(a[1] * air * clamp(1.6 * (1 - slant / a[0]), 0.1, 1.4) * (o.v > 450 ? 0.2 : 1) * (o.kind === 'plane' ? 0.7 : 1))) hurtAir(w, o, w.rng.range(0.4, 1.2), s.id); return true; }
  const light = g.cal < 57, dt = light ? 0.3 : Math.max(0.1, 60 / g.rof), n = Math.min(m.ammo, light ? Math.max(1, Math.round((g.rof * g.barrels * dt) / 60)) : g.barrels); m.load = dt * w.rng.range(0.95, 1.1); m.ammo -= n; m.recoil = 1; s.lastFired = Math.max(s.lastFired, w.t - (light ? 8 : 0));
  // Proximity fuzes reached US ships during 1943.
  const vt = g.cal > 70 && s.cls.nation === 'USA' && s.cls.year >= 1943 && s.cls.year < 1950 ? 2.2 : s.cls.year < 1943 ? 0.8 : 1, modern = s.cls.year > 1950, fast = o.kind === 'msl' ? (modern ? clamp(330 / o.v, 0.35, 1) : 0.08) : clamp(140 / o.v, 0.3, 1.3) * (modern ? 1.3 : 1);
  const lam = n * a[1] * vt * fast * clamp(1.7 * (1 - slant / a[0]) + 0.15, 0.1, 1.6) * (0.5 + 0.5 * s.director) * (w.light < 0.3 && !(s.radarOk && s.radarOn) ? 0.25 : 1);
  const jx = (w.rng.next() - 0.5) * slant * 0.03, jy = (w.rng.next() - 0.5) * slant * 0.03; w.tracers.push({ x0: p.x, y0: p.y, x1: ax + jx, y1: ay + jy, t0: w.t, t1: w.t + Math.min(tof, 5), cal: g.cal, z0: md.z, z1: o.z + (w.rng.next() - 0.5) * slant * 0.02 });
  w.events.push({ k: 'muzzle', x: p.x, y: p.y, z: md.z, dir: m.brg + s.hdg, gun: g, ship: s.id, mount: mi, barrel: Math.floor(w.rng.next() * g.barrels), elev: Math.min(45, m.elev), aa: true });
  if (o.kind === 'plane') rattle(w, o as Plane, lam);
  if (w.rng.chance(1 - Math.exp(-lam))) hurtAir(w, o, w.rng.range(0.5, 1.7), s.id); return true;
}
