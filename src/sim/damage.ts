import type { Shell, Ship, World } from './world.ts';
import type { DepthCharge, Missile, Torpedo } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { penetration } from './ballistics.ts';
import { clamp } from './math.ts';

/* Hull points, shell, bomb and torpedo effect are curves fitted to published wargame research (hits needed
   to disable real ships), so one scale serves everything: a 2,000-ton destroyer is worth about 820 points,
   a 45,000-ton battleship about 3,900. */
export const hullPoints = (std: number) => 100 * Math.sqrt(0.033 * std);
/** Average points from one shell that gets in and bursts, one that passes straight through, and one kept out. */
export function shellPoints(kg: number, ap: boolean) { const f = 13 * Math.pow((kg * 2.2046) / 55, 0.459); return { burst: f * (ap ? 3.7 : 4.7), through: f * 2.15, stopped: f * (ap ? 1.73 : 1.45) }; }
export function bombPoints(kg: number, ap: boolean) { const b = 400 * Math.pow((kg * 2.2046) / 1000, 0.4) * (ap ? 0.76 : 1); return { burst: b, through: b * 0.57, stopped: b * 0.45 }; }
/** Contact hit by a warhead of `kg`, before the belt takes its share. */
export const torpedoPoints = (kg: number) => 599 * Math.pow((kg * 2.2046) / 388, 0.65);
export const missilePoints = (kg: number) => 15.6 * Math.pow(kg, 0.6);
/** How often a torpedo runs true, hits, and does nothing. */
export function dudRate(nation: string, year: number) { return year > 1950 ? 0.04 : nation === 'USA' && year < 1943.7 ? 0.4 : nation === 'Germany' && year < 1942.9 ? 0.25 : 0.15; }
/** Light automatic fire, collisions and burning keep their older tuning, rescaled to hull points. */
export const OLD = 4.6;

const sec = (s: Ship, x: number) => clamp(Math.floor((x / s.cls.L + 0.5) * 10), 0, 9);
const flooded = (s: Ship) => s.flood.reduce((a, b) => a + b, 0) / 10;

export function shellHit(w: World, s: Ship, p: Shell, x: number, y: number, h: number, superstructure: boolean, side: boolean, rel: number) {
  const g = p.gun, c = s.cls, R = w.rng, sizeRef = Math.pow(3000 / c.full, 0.3);
  const light = g.cal < 60 && !p.bomb, lb = light ? 0.53 * OLD * Math.pow(g.mass, 0.6) : 0, pts = light ? { burst: lb, through: lb, stopped: lb * 0.1 } : p.bomb && g.id !== 'hvar' ? bombPoints(g.mass / 1.5, p.ap) : shellPoints(g.mass, p.ap);
  // A fuze needs something to set it off: armor-piercing shells mostly go straight through thin plate.
  const roll = () => R.range(0.75, 1.25), inside = (armor: number, got: number) => (R.chance(armor < 13 ? (p.ap ? 0.2 : 0.9) : got > armor * 2 ? (p.ap ? 0.3 : 0.8) : 1) ? pts.burst : pts.through) * roll();
  const cit = x > c.citadel[0] && x < c.citadel[1], pen = penetration(g, p.shot.v) * (p.ap ? 1 : 0.25);
  // Half the shells that come down on a flight deck go through it to the hangar and the decks below.
  if (superstructure && c.type === 'CV' && R.chance(0.5)) { superstructure = false; side = false; }
  let through = false, dmg = 0, where = '';

  const mi = c.mounts.findIndex((m, i) => s.mounts[i].hp > 0 && m.z > 0 && Math.hypot(m.x - x, m.y - y) < Math.max(1.2, turretSize(m.w)) && h < m.z + 3.5);
  if (mi >= 0 && (superstructure || !side)) {
    const face = c.mounts[mi].b.startsWith('main') ? c.turret : c.turret * 0.15;
    through = pen * Math.cos(p.shot.fall) > face * R.range(0.8, 1.15);
    const m = s.mounts[mi];
    if (through || face < 20) { m.hp -= g.cal > 100 ? 1 : g.cal / 90; dmg = inside(face, pen); where = 'mount'; if (m.hp <= 0) w.msg(s.side, `${s.name}: ${c.batteries.find((b) => b.mounts.includes(mi))!.label} mount knocked out`, 2); }
    else { dmg = pts.stopped * roll(); where = 'turret armor'; if (R.chance(0.12)) m.load += 40; }
    if (through && (c.type === 'BB' || c.type === 'CA') && c.mounts[mi].b === 'main' && R.chance(0.012 * (c.magRisk ?? 1))) magazine(w, s, x);
  } else if (superstructure) {
    through = g.cal > 30; dmg = inside(0, pen); where = 'superstructure';
    if (g.cal > 100 && R.chance(0.1)) { s.director = Math.max(0.2, s.director - 0.35); w.msg(s.side, `${s.name}: fire control damaged`, 2); }
    if (g.cal > 60 && s.radarOk && R.chance(0.08)) { s.radarOk = false; w.msg(s.side, `${s.name}: radar out`, 2); }
  } else {
    const obl = side ? Math.cos(p.shot.fall) * Math.max(0.25, Math.abs(Math.sin(rel))) : Math.sin(p.shot.fall);
    const armor = cit ? (side ? c.belt : c.deck) : side ? 12 : 25, eff = pen * Math.pow(obl, 1.2);
    through = eff > armor * R.range(0.85, 1.12); where = side ? (cit ? 'belt' : 'hull side') : cit ? 'armored deck' : 'deck';
    if (through) {
      dmg = inside(armor, eff);
      if (cit && g.cal > 60 && R.chance(0.22 * Math.min(1, g.cal / 200 + sizeRef * 0.2))) { s.engine = Math.max(0, s.engine - R.range(0.1, 0.35)); w.msg(s.side, `${s.name}: hit in the machinery spaces`, 2); }
      if (cit && g.cal > 200 && R.chance((c.belt > 60 ? 0.006 : c.type === 'AK' ? 0.01 : 0.05) * (c.magRisk ?? 1))) magazine(w, s, x);
      if (h < 3 && g.cal > 60) hole(s, x, Math.sign(y) || 1, 0.00035 * (g.cal / 100) ** 1.7 * sizeRef);
      if (x < -c.L * 0.4 && g.cal > 100 && R.chance(0.15)) { s.steering = Math.max(0.05, s.steering - 0.6); w.msg(s.side, `${s.name}: steering gear hit`, 2); }
    } else dmg = pts.stopped * roll();
  }
  if (c.type === 'SS') { dmg *= 2; if (g.cal > 60) hole(s, x, Math.sign(y) || 1, 0.002); }
  s.hp -= dmg;
  if (through && g.cal > 30 && R.chance(p.ap ? 0.18 : 0.32)) s.fire = Math.min(8, s.fire + (g.cal / 160) * (c.type === 'CV' ? 1.6 : 1));
  const q = w.toWorld(s, x, y);
  w.events.push({ k: 'hit', x: q.x, y: q.y, z: h, cal: g.cal, ship: s.id, pen: through });
  if (g.cal >= 200) { w.msg(s.side, `${s.name}: ${Math.round(g.cal / 10)} cm hit, ${where}${through ? '' : ', did not penetrate'}`, through ? 2 : 1); w.msg(1 - s.side, `Hit on ${s.name}!`, 1); }
  if (s.hp <= 0) sink(w, s);
}
const turretSize = (id: string) => { const w = WEAPONS[id]; return w.kind === 'gun' && w.size > 2.2 ? w.size : 1.3; };

export function hole(s: Ship, x: number, side: number, rate: number) { s.holes.push({ x, side, rate }); }

function magazine(w: World, s: Ship, x: number) {
  const q = w.toWorld(s, x, 0);
  w.events.push({ k: 'explode', x: q.x, y: q.y, size: 8, ship: s.id });
  s.hp -= s.maxHp * w.rng.range(0.6, 1.2); s.fire += 4; hole(s, x, 1, 0.02); hole(s, x, -1, 0.02);
  w.msg(s.side, `${s.name}: MAGAZINE EXPLOSION`, 2); w.msg(1 - s.side, `${s.name} has blown up!`, 1);
}

export function torpedoHit(w: World, s: Ship, t: Torpedo, x: number, side: number) {
  const c = s.cls, cit = x > c.citadel[0] && x < c.citadel[1], prot = cit ? 1 - c.tds : 1;
  s.hp -= Math.max(120, torpedoPoints(t.warhead) * w.rng.range(0.78, 1.3) - (cit ? Math.min(450, 20 + c.belt * 1.1) : 40));
  hole(s, x, side, 0.16 * prot * Math.pow(t.warhead / c.full, 0.62)); hole(s, x + c.L * 0.08, side, 0.08 * prot * Math.pow(t.warhead / c.full, 0.62));
  if (x < -c.L * 0.38) { s.steering = Math.max(0.02, s.steering - 0.8); s.engine *= 0.6; w.msg(s.side, `${s.name}: rudder and shafts hit`, 2); }
  else if (w.rng.chance(0.55 * prot + 0.1)) s.engine *= 0.55;
  if (w.rng.chance(0.4)) s.fire += 1.5;
  w.msg(s.side, `${s.name}: TORPEDO HIT ${side > 0 ? 'port' : 'starboard'} side`, 2); w.msg(1 - s.side, `Torpedo hit on ${s.name}!`, 1);
  if (s.hp <= 0) sink(w, s);
}

export function depthChargeHit(w: World, s: Ship, c: DepthCharge, d: number, x: number) {
  // Lethal at roughly 6-8 m, damaging out to about 25 m.
  const k = Math.sqrt(c.charge) / Math.max(3, d);
  if (k < 0.45) return;
  s.hp -= s.maxHp * 0.16 * Math.pow(k, 1.7);
  if (k > 0.8) { hole(s, x, 1, 0.0025 * k * k); if (w.rng.chance(0.35)) s.engine = Math.max(0.1, s.engine - 0.3); if (w.rng.chance(0.2)) s.steering = Math.max(0.2, s.steering - 0.4); w.msg(s.side, `${s.name}: close depth charge, flooding`, 2); }
  if (s.hp <= 0) sink(w, s);
}

/** An anti-ship missile: a deep, burning wound, usually not below the waterline. */
export function missileHit(w: World, s: Ship, m: Missile, x: number, y: number, rel: number) {
  const c = s.cls, R = w.rng, cit = x > c.citadel[0] && x < c.citadel[1], e = m.warhead * (m.speed > 500 ? 1.35 : 1), q = w.toWorld(s, x, y);
  w.events.push({ k: 'explode', x: q.x, y: q.y, size: 1.5 + Math.pow(m.warhead / 220, 0.4) * 1.6, ship: s.id });
  // Warheads are semi-armor-piercing: heavy belts and decks keep most of the effect outside.
  const armor = cit && c.belt > 80 ? clamp(1 - (c.belt - 80) / (m.speed > 500 ? 420 : 260), 0.18, 1) : 1; const dmg = missilePoints(e) * (m.role === 'arm' ? 0.35 : 1) * armor; s.hp -= dmg;
  s.fire = Math.min(10, s.fire + (m.role === 'arm' ? 0.4 : 1.6 * Math.pow(m.warhead / 220, 0.5)) * (armor > 0.5 ? 1 : 0.5) * (c.type === 'CV' ? 1.4 : 1));
  if (m.role === 'arm') { if (s.radarOk && R.chance(0.75)) { s.radarOk = false; w.msg(s.side, `${s.name}: radar destroyed`, 2); } }
  else {
    for (const [i, d] of c.mounts.entries()) if (Math.abs(d.x - x) < 5 + Math.sqrt(m.warhead) * 0.35 && R.chance(0.6 * armor) && s.mounts[i].hp > 0) { s.mounts[i].hp -= 1; }
    if (R.chance(0.35)) { s.director = Math.max(0.2, s.director - 0.4); w.msg(s.side, `${s.name}: fire control damaged`, 2); } if (s.radarOk && R.chance(0.3)) { s.radarOk = false; w.msg(s.side, `${s.name}: radar out`, 2); }
    if (cit && R.chance(0.5 * armor)) { s.engine = Math.max(0, s.engine - R.range(0.2, 0.6)); w.msg(s.side, `${s.name}: machinery spaces wrecked`, 2); } if (x < -c.L * 0.38 && R.chance(0.4)) s.steering = Math.max(0.05, s.steering - 0.7);
    if (R.chance(0.6 * armor)) hole(s, x, Math.sin(rel) > 0 ? 1 : -1, 0.02 * Math.pow(m.warhead / c.full, 0.4));
    if (armor > 0.8 && R.chance(0.03 * (c.magRisk ?? 1))) magazine(w, s, x);
  }
  w.msg(s.side, `${s.name}: MISSILE HIT`, 2); w.msg(1 - s.side, `Missile hit on ${s.name}!`, 1); if (s.hp <= 0) sink(w, s);
}

/** Peak overpressure in psi from a burst of `kt` at `d` metres, scaled by the cube root of the yield. */
export const overpressure = (kt: number, d: number) => 5 * Math.pow((620 * Math.cbrt(kt)) / Math.max(30, d), 1.65);
/** Nuclear burst. z < 0 is underwater. */
export function blast(w: World, x: number, y: number, z: number, kt: number, from: number) {
  w.events.push({ k: 'nuke', x, y, z, kt });
  for (const s of w.ships) {
    if (s.sunk) continue; const d = Math.hypot(s.x - x, s.y - y); let f = 0;
    if (s.depth > 5) f = z < 0 ? Math.pow((900 * Math.cbrt(kt / 10)) / Math.max(60, d), 2) : d < 160 * Math.cbrt(kt) ? 1.2 : 0; else { const psi = overpressure(kt, d) * (z < 0 ? 0.45 : 1); f = clamp((psi - 2) / 11, 0, 3); if (z < 0) f += Math.pow((500 * Math.cbrt(kt / 10)) / Math.max(60, d), 2); }
    if (d < 3000 * Math.cbrt(kt) && s.depth < 2 && s.radarOk && w.rng.chance(0.7)) { s.radarOk = false; w.msg(s.side, `${s.name}: radar knocked out by the burst`, 2); }
    if (f < 0.04) continue; w.credit(from, s, () => { s.hp -= s.maxHp * f; if (s.depth < 2) s.fire = Math.min(10, s.fire + f * 6); s.director = Math.max(0.1, s.director - f); s.engine = Math.max(0, s.engine - f * 0.5); for (const m of s.mounts) if (w.rng.chance(f * 0.8)) m.hp -= 1; if (f > 0.3) { hole(s, s.cls.L * w.rng.range(-0.3, 0.3), w.rng.chance(0.5) ? 1 : -1, 0.03 * f); } w.msg(s.side, `${s.name}: NUCLEAR BLAST DAMAGE`, 2); if (s.hp <= 0) sink(w, s); });
  }
  for (const o of [...w.planes, ...w.missiles]) if (Math.hypot(o.x - x, o.y - y) < 1700 * Math.cbrt(kt)) o.dead = true;
  for (const side of [0, 1]) w.msg(side, `Nuclear detonation, ${kt} kilotons`, 2);
}

export function sink(w: World, s: Ship) {
  if (s.sunk) return;
  s.sunk = true; s.sinkT = 0; s.hp = 0; s.lightOn = false; s.smokeOn = false;
  w.events.push({ k: 'sunk', ship: s.id }); w.msg(s.side, `${s.name} is lost`, 2); w.msg(1 - s.side, `${s.name} is sinking`, 1);
}

/** How the damage-control parties divide their work. Shares add up to 3, so 1 each is an even split. */
export function dcShares(s: Ship) {
  const hands = 0.45 + 0.55 * clamp(s.hp / s.maxHp, 0, 1), broken = s.mounts.filter((m) => m.hp <= 0 && m.hp > -0.6).length + (s.radarOk || !s.cls.radar.length ? 0 : 2) + (1 - s.director) * 3 + (s.engine < 0.75 ? 2 : 0) + (s.steering < 0.6 ? 3 : 0);
  let f = s.fire * 1.5, w = Math.min(12, s.holes.reduce((a, h) => a + h.rate, 0) * 900 + flooded(s) * 14), r = Math.min(3, broken) * 0.5;
  if (s.dc !== 'auto') { f = s.dc === 'fire' ? 8 : f ? 1 : 0; w = s.dc === 'flood' ? 8 : w ? 1 : 0; r = s.dc === 'repair' ? 8 : r ? 1 : 0; }
  const t = f + w + r || 1; return { fire: (3 * f * hands) / t, flood: (3 * w * hands) / t, repair: (3 * r * hands) / t };
}
/** Let water into the high side to bring the ship upright. */
export function counterflood(w: World, s: Ship) {
  if (Math.abs(s.list) < 0.02) return; let i = 0; for (let k = 2; k < 8; k++) if (s.flood[k] < s.flood[i || 2]) i = k; s.flood[i || 4] = Math.min(1, s.flood[i || 4] + 0.18); hole(s, (( (i || 4) + 0.5) / 10 - 0.5) * s.cls.L, -Math.sign(s.list), 0.0004); s.list *= 0.55; w.msg(s.side, `${s.name}: counterflooding`, 1);
}
/** Work through the broken gear: radar, fire control, engines, then mounts that are not beyond saving. */
function repairs(w: World, s: Ship, k: number) {
  const R = w.rng; if (k <= 0) return;
  if (!s.radarOk && s.cls.radar.length && R.chance(0.0011 * k)) { s.radarOk = true; w.msg(s.side, `${s.name}: radar working again`, 1); }
  if (s.director < 0.9) s.director = Math.min(0.9, s.director + 0.0006 * k); if (s.engine > 0 && s.engine < 0.85) s.engine += 0.0006 * k;
  for (const [i, m] of s.mounts.entries()) if (m.hp <= 0 && m.hp > -0.6 && R.chance(0.0007 * k)) { m.hp = 0.4; w.msg(s.side, `${s.name}: ${s.cls.batteries.find((b) => b.mounts.includes(i))!.label} mount back in action`, 1); return; }
}
/** Once a second: flooding, fires and damage control. */
export function damageTick(w: World, s: Ship, dt: number) {
  const R = w.rng, press = s.depth > 3 ? 1 + s.depth / 40 : 1;
  const dc = dcShares(s); let side = 0;
  for (const h of s.holes) {
    const i = sec(s, h.x); s.flood[i] = Math.min(1, s.flood[i] + h.rate * press * dt);
    if (s.flood[i] > 0.6) { const f = h.rate * press * dt * 0.12; if (i > 0) s.flood[i - 1] = Math.min(1, s.flood[i - 1] + f); if (i < 9) s.flood[i + 1] = Math.min(1, s.flood[i + 1] + f); }
    side += h.side * h.rate; h.rate *= 1 - 0.006 * (0.4 + 0.6 * dc.flood) * dt;
  }
  s.holes = s.holes.filter((h) => h.rate > 2e-5);
  for (let i = 0; i < 10; i++) s.flood[i] = Math.max(0, s.flood[i] - 0.00025 * (0.4 + 0.6 * dc.flood) * dt);
  const f = flooded(s);
  let trim = 0; for (let i = 0; i < 10; i++) trim += (s.flood[i] * (i - 4.5)) / 45;
  s.trim += (trim - s.trim) * 0.05; s.list += (clamp(side * 60, -1, 1) * f * 1.3 - s.list) * 0.02;
  if (s.fire > 0) {
    s.hp -= s.fire * 0.02 * OLD * Math.pow(s.cls.full / 3000, 0.25) * dt;
    s.fire = Math.max(0, s.fire + (R.next() * 0.03 - 0.012 - 0.01 * dc.fire) * dt * (s.fire > 5 ? 1.2 : 1));
    if (s.fire < 0.05 || s.depth > 3) s.fire = 0;
  }
  repairs(w, s, dc.repair * dt);
  // A fire left to itself reaches the ammunition in the end, unless the magazines have been flooded.
  if (s.fire > 5 && !s.magFlooded && s.cls.type !== 'AK' && R.chance(0.00012 * (s.fire - 4) * (s.cls.magRisk ?? 1) * dt)) magazine(w, s, s.cls.L * R.range(-0.25, 0.25));
  if (s.ai && s.fire > 7 && s.hp < s.maxHp * 0.4) s.magFlooded = true; else if (s.ai && s.fire < 3) s.magFlooded = false;
  if (s.steering < 0.6 && R.chance(0.004 * dt)) { s.steering = 0.7; w.msg(s.side, `${s.name}: emergency steering rigged`, 1); }
  if (s.hp <= 0 || f > (s.cls.type === 'SS' ? 0.3 : 0.5)) sink(w, s);
}
