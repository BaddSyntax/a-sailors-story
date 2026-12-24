import type { Ship, World } from './world.ts';
import { flight, throwSalvo } from './salvo.ts';
import type { DepthCharge, Gun, Torpedo } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { flow, hullPoints, torpedoHit, torpedoPoints, wreck } from './damage.ts';
import { clamp, DEG, KTS, wrap } from './math.ts';

/* Mines and the ways of dealing with them, hard-kill defense against torpedoes, and star shells. */

export interface Mine { w: DepthCharge; from: number; side: number; x: number; y: number; /** live from */ t0: number; /** case depth, m */ depth: number; /** plotted by each side */ known: [boolean, boolean]; gone: boolean }
/** A field already laid when the battle starts: `n` mines over a rectangle `len` by `wid` metres. */
export interface FieldDef { w: string; side: number; x: number; y: number; hdg: number; len: number; wid: number; n: number; /** the other side knows about it */ charted?: boolean }
export interface Star { x: number; y: number; t0: number; until: number }
export const newMine = (w: DepthCharge, from: number, side: number, x: number, y: number, t0: number): Mine => ({ w, from, side, x, y, t0, /* set for ships worth a mine: shallow sweepers pass over */ depth: 3, known: [side === 0, side === 1], gone: false });
export function layField(w: World, f: FieldDef) {
  const q = WEAPONS[f.w] as DepthCharge, rows = Math.max(1, Math.round(Math.sqrt((f.n * f.wid) / f.len))), per = Math.ceil(f.n / rows), s = Math.sin(f.hdg), c = Math.cos(f.hdg);
  for (let i = 0; i < f.n; i++) { const r = Math.floor(i / per), a = ((i % per) + 0.5 + (r % 2) * 0.5) / per - 0.5, b = (r + 0.5) / rows - 0.5, u = a * f.len + w.rng.gauss() * 12, v = b * f.wid + w.rng.gauss() * 12, m = newMine(q, -1, f.side, f.x + u * s + v * c, f.y + u * c - v * s, 0); if (f.charted) m.known = [true, true]; w.mines.push(m); }
}

/** Magnetic and acoustic signature, as a share of an unprotected 10,000 ton steamer. */
export const signature = (s: Ship) => Math.pow(s.cls.full / 10000, 0.33) * (s.cls.sweep ? 0.06 : s.cls.year >= 1940 ? 0.45 : 1) * clamp(0.45 + s.spd / KTS / 22, 0.45, 1.5);
export const sweeping = (s: Ship) => !!s.cls.sweep && s.swept > 0.98 && !s.sunk && !s.out && s.spd > 2 * KTS;

function detonate(w: World, m: Mine, s: Ship, lx: number, ly: number) {
  m.gone = true; w.events.push({ k: 'under', x: m.x, y: m.y, depth: 5, charge: m.w.charge }); const side = Math.sign(ly) || 1;
  w.credit(m.from, s, () => {
    if (m.w.mine === 'contact') { w.msg(s.side, `${s.name}: STRUCK A MINE`, 2); torpedoHit(w, s, { warhead: m.w.charge, id: 'mine' } as Torpedo, lx, side); return; }
    // A big charge on the bottom lifts the whole ship: little of it comes in at one side, but it shakes everything loose.
    const gap = Math.max(1, Math.abs(ly) - s.cls.B / 2 + 6), pts = torpedoPoints(m.w.charge) * clamp(9 / (gap + 6), 0.1, 0.85), k = pts / hullPoints(s.cls.std); s.hp -= pts * 0.25; flow(s, lx, 1, 2.6 * k, 400, 0.2); flow(s, lx, -1, 2.6 * k, 400, 0.2);
    s.engine = Math.max(0, s.engine - w.rng.range(0.2, 0.7) * Math.min(1, k * 2)); if (w.rng.chance(k)) s.radarOk = false; if (w.rng.chance(k)) s.director = Math.max(0.2, s.director - 0.5); if (w.rng.chance(k * 0.6)) s.steering = Math.max(0.1, s.steering - 0.5);
    w.msg(s.side, `${s.name}: MINE under the keel`, 2); w.msg(1 - s.side, `${s.name} has hit a mine`, 1); if (s.hp <= 0) wreck(w, s);
  });
}

/** Once a second: actuation, spotting, sweeping. */
export function mineTick(w: World) {
  for (const s of w.ships) {
    const q = s.cls.sweep; if (!q || s.sunk || s.out) continue; const was = s.swept; s.swept = clamp(s.swept + (s.sweepOut ? 1 : -1) / 90, 0, 1);
    if (!s.ai && was < 1 && s.swept === 1) w.msg(s.side, `${s.name}: sweep streamed`, 0); if (!s.ai && was > 0 && s.swept === 0) w.msg(s.side, `${s.name}: sweep recovered`, 0);
  }
  if (!w.mines.length) return;
  for (const s of w.ships) {
    if (s.sunk) continue; const near = w.mines.filter((m) => !m.gone && w.t > m.t0 && Math.abs(m.x - s.x) < 900 && Math.abs(m.y - s.y) < 900 || (m.w.mine === 'captor' && s.depth > 5)), modern = s.cls.year > 1950;
    for (const m of near) {
      if (m.gone) continue; const l = w.local(s, m.x, m.y), d = Math.hypot(l.x, l.y), kind = m.w.mine, reach = s.cls.L / 2 + s.spd * 0.6;
      // CAPTOR lies in deep water and lets surface ships pass; a submarine brings out the torpedo inside it.
      if (kind === 'captor') { if (s.side !== m.side && s.depth > 5 && d < 1000 && w.t > m.t0) { m.gone = true; const t = WEAPONS.mk46air as Torpedo; w.torps.push({ w: t, from: m.from >= 0 ? m.from : w.ships.findIndex((o) => o.side === m.side), x: m.x, y: m.y, hdg: Math.atan2(s.x - m.x, s.y - m.y), run: 200, aliveT: 0, depth: Math.min(s.depth, 200), tgt: s.id, spin: 1 }); w.msg(s.side, `${s.name}: torpedo in the water, close aboard!`, 2); } continue; }
      if (!m.known[s.side] && !s.out) {
        const hunt = s.cls.sweep?.hunt ?? (modern && s.cls.sonar?.active ? 260 : 0), eye = kind === 'contact' && s.depth < 1 ? 160 * w.light : 0;
        if ((d < hunt && w.rng.chance(0.09)) || (d < eye && w.rng.chance(0.02))) { m.known[s.side] = true; if (w.t - w.mineSaid[s.side] > 60) { w.mineSaid[s.side] = w.t; w.msg(s.side, `${s.name}: MINES AHEAD`, 2); } }
      }
      if (sweeping(s) && l.x < -s.cls.L / 2 - 30 && l.x > -s.cls.L / 2 - 420 && Math.abs(l.y) < s.cls.sweep!.w / 2 && s.spd < s.cls.sweep!.max * KTS && s.cls.sweep!.kinds.includes(kind!) && w.rng.chance(0.14)) { m.gone = true; s.cleared++; w.events.push({ k: 'under', x: m.x, y: m.y, depth: 5, charge: m.w.charge }); if (s.cleared === 1 || s.cleared % 5 === 0) w.msg(s.side, `${s.name}: ${s.cleared} mine${s.cleared > 1 ? 's' : ''} swept`, 1); continue; }
      // A minehunter lies off and sends a small charge down to one mine at a time.
      if (s.cls.sweep?.hunt && m.known[s.side] && d < 450 && s.spd < 8 * KTS && w.t > s.huntT) { s.huntT = w.t + 75; m.gone = true; s.cleared++; w.events.push({ k: 'under', x: m.x, y: m.y, depth: 12, charge: m.w.charge }); w.msg(s.side, `${s.name}: mine destroyed by the disposal vehicle`, 1); continue; }
      if (kind === 'contact') {
        if (s.cls.T < m.depth || s.depth > 25 || Math.abs(l.x) > reach || Math.abs(l.y) > s.cls.B / 2 + 0.6) continue;
        // The bow wave pushes some aside; paravanes cut the moorings of others.
        const veins = !modern && ['BB', 'CA', 'CL'].includes(s.cls.type) && s.spd > 8 * KTS ? 0.45 : 0; m.gone = true; if (w.rng.chance(0.22)) { m.gone = false; m.t0 = w.t + 40; continue; } if (w.rng.chance(veins)) { w.msg(s.side, `${s.name}: paravane cut a mine adrift`, 2); m.known[s.side] = true; w.events.push({ k: 'under', x: m.x, y: m.y, depth: 5, charge: m.w.charge }); continue; }
        m.gone = true; detonate(w, m, s, clamp(l.x, -s.cls.L * 0.48, s.cls.L * 0.48), l.y);
      } else { const R = 26 * signature(s); if (Math.abs(l.x) < reach && Math.abs(l.y) < s.cls.B / 2 + R && w.bottom(m.x, m.y) < 75 && w.rng.chance(0.3)) detonate(w, m, s, clamp(l.x, -s.cls.L * 0.48, s.cls.L * 0.48), l.y); }
    }
  }
  if (w.mines.some((m) => m.gone)) w.mines = w.mines.filter((m) => !m.gone);
}
/** Heading that clears the nearest plotted mine ahead, or null. */
export function mineCourse(w: World, s: Ship): number | null {
  if (sweeping(s) || s.depth > 25 || s.cls.sweep?.hunt) return null; const see = Math.max(500, s.cls.L * 4), ahead = w.mines.filter((m) => m.known[s.side] && m.w.mine !== 'captor').map((m) => w.local(s, m.x, m.y)).filter((l) => l.x > 0 && l.x < see && Math.abs(l.y) < s.cls.B / 2 + 420); if (!ahead.length) return null;
  const free = (a: number) => ahead.every((l) => { const u = l.x * Math.cos(a) - l.y * Math.sin(a), v = l.x * Math.sin(a) + l.y * Math.cos(a); return u < 0 || Math.abs(v) > s.cls.B / 2 + 28; }); if (free(0)) return null;
  for (let k = 1; k <= 18; k++) for (const q of [1, -1]) { const a = q * k * 5 * DEG; if (free(a)) return s.hdg + a; } return s.hdg + Math.PI;
}

/** Weapons that can stop a torpedo: reach, chance for each attempt, rounds used, seconds between attempts. */
const HARD: Record<string, [number, number, number, number]> = { rbu6000: [1800, 0.16, 6, 14], rbu1000: [900, 0.1, 3, 20], paket: [1400, 0.55, 1, 10] };
export function torpedoDefense(w: World, s: Ship) {
  if (s.depth > 1 || !s.cls.sonar || w.t < s.hardT) return;
  for (const p of w.torps) {
    if (p.aliveT < 0 || p.run > p.w.range || w.ships[p.from].side === s.side) continue; const dx = s.x - p.x, dy = s.y - p.y, d = Math.hypot(dx, dy); if (d > 1800 || (p.tgt !== s.id && Math.abs(wrap(Math.atan2(dx, dy) - p.hdg)) > 0.25)) continue;
    for (const [i, m] of s.cls.mounts.entries()) {
      const h = HARD[m.w], st = s.mounts[i]; if (!h || st.hp <= 0 || st.ammo < h[2] || d > h[0] || d < 150) continue; st.ammo -= h[2]; s.hardT = w.t + h[3];
      const dw = WEAPONS[m.w]; if (dw.kind === 'dc') { const T = flight(d), v = p.w.speed * 0.5144 * T; st.brg = wrap(Math.atan2(-dx, -dy) - s.hdg); throwSalvo(w, s, i, dw, h[2], p.x + Math.sin(p.hdg) * v, p.y + Math.cos(p.hdg) * v, 8, 22, true); } else w.events.push({ k: 'mlaunch', x: s.x, y: s.y, dir: Math.atan2(-dx, -dy), len: 1.8, ship: s.id, vls: false, sub: false }, { k: 'under', x: p.x, y: p.y, depth: 8, charge: 40 }); const hit = w.rng.chance(h[1] * (p.w.speed > 100 ? 0.15 : 1)); if (hit) { p.run = 1e9; s.torpKills++; } w.msg(s.side, `${s.name}: ${hit ? 'incoming torpedo destroyed' : 'defensive salvo missed the torpedo'}`, hit ? 1 : 2); return;
    }
  }
}

/** Guns that can fire illuminating shell. */
export const starGun = (s: Ship) => { if (s.cls.year > 1950) return -1; let best = -1, far = 0; s.cls.mounts.forEach((m, i) => { const q = WEAPONS[m.w]; if (q.kind === 'gun' && q.cal > 74 && q.cal < 160 && s.mounts[i].hp > 0 && s.mounts[i].ammo > 0 && q.maxRange > far) { far = q.maxRange; best = i; } }); return best; };
/** Burst a star shell over a point. Returns the reason if it cannot be done. */
export function starShell(w: World, s: Ship, x: number, y: number): string | null {
  const i = starGun(s); if (i < 0) return 'No gun left that can fire star shell'; if (s.depth > 1) return 'Submerged'; if (w.t < s.starT) return 'Loading star shell'; const g = WEAPONS[s.cls.mounts[i].w] as Gun, d = Math.hypot(x - s.x, y - s.y); if (d > g.maxRange * 0.72) return 'Out of range for star shell';
  s.mounts[i].ammo--; s.starT = w.t + 22; s.lastFired = w.t; const fly = d / (g.v0 * 0.55) + 2; w.stars.push({ x: x + w.rng.gauss() * d * 0.03, y: y + w.rng.gauss() * d * 0.03, t0: w.t + fly, until: w.t + fly + 58 }); w.events.push({ k: 'muzzle', x: s.x, y: s.y, z: 6, dir: Math.atan2(x - s.x, y - s.y), gun: g, ship: s.id, mount: i, barrel: 0, elev: 30 }); return null;
}
/** Is a ship under a burning flare? Everyone near it is, friend or foe. */
export const starlit = (w: World, o: Ship) => w.stars.some((q) => w.t > q.t0 && w.t < q.until && Math.hypot(q.x - o.x, q.y - o.y) < 1700);
/** Computer captains without radar gunnery light up what they are fighting. */
export function autoStar(w: World, s: Ship) {
  if (w.light > 0.12 || s.cls.year > 1950 || s.targetId < 0 || w.t < s.starT || s.cls.type === 'SS' || (s.radarOk && s.radarOn && s.cls.radar.some((r) => r.fc))) return; const c = w.contact(s.side, s.targetId), o = w.ships[s.targetId]; if (!c || w.t - c.t > 40 || o.depth > 1 || starlit(w, o) || !w.contact(1 - s.side, s.id)) return; const d = Math.hypot(c.x - s.x, c.y - s.y); if (d < 9500 && d > 1500) starShell(w, s, c.x, c.y);
}
