import { shoreBlast } from './ashore.ts';
import { strike } from './score.ts';
import type { Shell, Ship, World } from './world.ts';
import type { DepthCharge, Missile, Torpedo } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { BOMBS } from './planedefs.ts';
import { penetration } from './ballistics.ts';
import { clamp } from './math.ts';
import { amongAircraft, burnTick, deckArmor, ignite, sync } from './fires.ts';
import type { Blasts } from './fires.ts';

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
export function dudRate(nation: string, year: number) { return year > 1950 || year < 1920 ? 0.04 : nation === 'USA' && year < 1943.7 ? 0.4 : nation === 'Germany' && year < 1942.9 ? 0.25 : 0.15; }
/** Light automatic fire, collisions and burning keep their older tuning, rescaled to hull points. */
export const OLD = 4.6;

const BLASTS: Blasts = { bomb: (kg) => bombPoints(kg, false).burst, torpedo: torpedoPoints, missile: missilePoints, tear: (s, x, side, vol) => flow(s, x, side, vol, 240, 0.2) };
const sec = (s: Ship, x: number) => clamp(Math.floor((x / s.cls.L + 0.5) * 10), 0, 9);
export const LIMIT = (s: Ship) => (s.cls.type === 'SS' ? 0.3 : 0.5);
const flooded = (s: Ship) => s.flood.reduce((a, b) => a + b, 0) / 10;

export function shellHit(w: World, s: Ship, p: Shell, x: number, y: number, h: number, superstructure: boolean, side: boolean, rel: number) {
  let got = 0, need = 0; const g = p.gun, c = s.cls, R = w.rng, sizeRef = Math.pow(3000 / c.full, 0.3);
  const light = g.cal < 60 && !p.bomb, lb = light ? 0.53 * OLD * Math.pow(g.mass, 0.6) : 0, pts = light ? { burst: lb, through: lb, stopped: lb * 0.1 } : p.bomb && !BOMBS[g.id]?.rocket ? bombPoints(g.mass / 1.5, p.ap) : shellPoints(g.mass, p.ap);
  // A fuze needs something to set it off: armor-piercing shells mostly go straight through thin plate.
  const roll = () => R.range(0.75, 1.25), inside = (armor: number, got: number) => (R.chance(armor < 13 ? (p.ap ? 0.2 : 0.9) : got > armor * 2 ? (p.ap ? 0.3 : 0.8) : 1) ? pts.burst : pts.through) * roll();
  const cit = x > c.citadel[0] && x < c.citadel[1], pen = penetration(g, p.shot.v) * (p.ap ? 1 : 0.25);
  // Half the shells that come down on a flight deck go through it to the hangar and the decks below, unless it is of armor.
  if (superstructure && c.type === 'CV' && R.chance(0.5 * (1 - deckArmor(c)))) { superstructure = false; side = false; }
  let through = false, dmg = 0, where = '';

  const mi = c.mounts.findIndex((m, i) => s.mounts[i].hp > 0 && m.z > 0 && Math.hypot(m.x - x, m.y - y) < Math.max(1.2, turretSize(m.w)) && h < m.z + 3.5);
  if (mi >= 0 && (superstructure || !side)) {
    const face = c.mounts[mi].b.startsWith('main') ? c.turret : c.turret * 0.15;
    through = pen * Math.cos(p.shot.fall) > face * R.range(0.8, 1.15); got = pen * Math.cos(p.shot.fall); need = face;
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
    through = eff > armor * R.range(0.85, 1.12); got = eff; need = armor; where = side ? (cit ? 'belt' : 'hull side') : cit ? 'armored deck' : 'deck';
    if (through) {
      dmg = inside(armor, eff);
      if (cit && g.cal > 60 && R.chance(0.22 * Math.min(1, g.cal / 200 + sizeRef * 0.2))) { s.engine = Math.max(0, s.engine - R.range(0.1, 0.35)); w.msg(s.side, `${s.name}: hit in the machinery spaces`, 2); }
      if (cit && g.cal > 200 && R.chance((c.belt > 60 ? 0.006 : c.type === 'AK' ? 0.01 : 0.05) * (c.magRisk ?? 1))) magazine(w, s, x);
      if (h < 2 && side && g.cal > 60) hole(s, x, Math.sign(y) || 1, 0.00035 * (g.cal / 100) ** 1.7 * sizeRef);
      if (x < -c.L * 0.4 && g.cal > 100 && R.chance(0.15)) { s.steering = Math.max(0.05, s.steering - 0.6); w.msg(s.side, `${s.name}: steering gear hit`, 2); }
    } else dmg = pts.stopped * roll();
  }
  if (c.type === 'SS') { dmg *= 2; if (g.cal > 60) hole(s, x, Math.sign(y) || 1, 0.002); }
  s.hp -= dmg; const bomb = !!p.bomb && !BOMBS[g.id]?.rocket, /* what bursts on the flight deck, or is stopped by it, burns up there */ top = c.type === 'CV' && !superstructure && !side && (!through || (!p.ap && R.chance(0.45))), below = !superstructure && !top; if ((through || top) && g.cal > 100 && s.deck && !s.deck.spec.small && Math.abs(y) < 20) amongAircraft(w, s, x, y, below ? 1 : 0, bomb ? 6 + Math.sqrt(g.mass) * 0.45 : 4 + Math.sqrt(g.mass) * 0.3, g.mass, BLASTS);
  if ((through || top) && g.cal > 30 && R.chance(bomb ? (p.ap ? 0.45 : 0.8) : p.ap ? 0.18 : 0.32)) ignite(w, s, x, y, bomb ? 0.6 + g.mass / 330 : Math.pow(g.cal / 160, 1.3) * Math.min(1.1, Math.pow(c.full / 3000, -0.17)), below ? 'inside' : 'open');
  strike(w, s, p.bomb ? BOMBS[g.id]?.name ?? 'Bomb' : `${Math.round(g.cal)} mm ${p.ap ? 'AP ' : ''}shell`, where, through, got, need, x, y, h); const q = w.toWorld(s, x, y);
  w.events.push({ k: 'hit', x: q.x, y: q.y, z: h, cal: g.cal, ship: s.id, pen: through });
  if (g.cal >= 200) { w.msg(s.side, `${s.name}: ${Math.round(g.cal / 10)} cm hit, ${where}${through ? '' : ', did not penetrate'}`, through ? 2 : 1); w.msg(1 - s.side, `Hit on ${s.name}!`, 1); }
  if (s.hp <= 0) wreck(w, s);
}
const turretSize = (id: string) => { const w = WEAPONS[id]; return w.kind === 'gun' && w.size > 2.2 ? w.size : 1.3; };

/** Open the hull below the waterline. `vol` is how many of the ten watertight sections the sea would fill if nobody fought it, over about `T` seconds. */
export function flow(s: Ship, x: number, side: number, vol: number, T: number, now = 0) { if (now > 0) flood(s, sec(s, x), side, vol * now); s.holes.push({ x, side, rate: (vol * (1 - now)) / T, left: vol * (1 - now) }); }
export function hole(s: Ship, x: number, side: number, rate: number) { flow(s, x, side, rate * 110, 160); }
/** Water in one section; what does not fit spills into the next. */
function flood(s: Ship, i: number, side: number, q: number) {
  const asym = s.cls.B < 14 ? 0.4 : 0.7; s.moment += (side * asym * q) / 10; for (let d = 0; d < 10 && q > 1e-6; d++) for (const k of d ? [i - d, i + d] : [i]) { if (k < 0 || k > 9) continue; const room = Math.min(q, 1 - s.flood[k]); s.flood[k] += room; q -= room; }
}
/** Upper works gone: the ship cannot fight or steam. She may float for a good while yet, but her crew is leaving. */
export function wreck(w: World, s: Ship) {
  if (s.sunk || s.out) return; s.hp = 0; if (s.cls.type === 'SS' || s.cls.full < 1000) { sink(w, s); return; }
  s.out = true; s.outT = w.t; s.engine = 0; s.throttle = 0; s.radarOk = false; s.lightOn = false; if (s.depth < 3) { s.fire = Math.max(4, s.fire); sync(w, s); } for (const m of s.mounts) m.hp = Math.min(m.hp, -1); w.msg(s.side, `${s.name}: burning out of control, abandon ship`, 2); w.msg(1 - s.side, `${s.name} is a burning wreck`, 1);
}

function magazine(w: World, s: Ship, x: number) {
  const q = w.toWorld(s, x, 0);
  w.events.push({ k: 'explode', x: q.x, y: q.y, size: 8, ship: s.id });
  s.hp -= s.maxHp * w.rng.range(0.6, 1.2); ignite(w, s, x, 0, 2.5, 'open', true); ignite(w, s, x - 9, 0, 2, 'inside', true); flow(s, x, 1, 1.8, 90, 0.4); flow(s, x, -1, 1.6, 90, 0.4);
  w.msg(s.side, `${s.name}: MAGAZINE EXPLOSION`, 2); w.msg(1 - s.side, `${s.name} has blown up!`, 1); if (w.rng.chance(0.55)) sink(w, s);
}

export function torpedoHit(w: World, s: Ship, t: Torpedo, x: number, side: number) {
  const c = s.cls, cit = x > c.citadel[0] && x < c.citadel[1], prot = cit ? 1 - c.tds : 1;
  strike(w, s, t.id === 'mine' ? 'Mine' : 'Torpedo', `${side > 0 ? 'port' : 'starboard'} side below the waterline`, true, 0, 0, x, side * c.B * 0.45);
  const pts = Math.max(120, torpedoPoints(t.warhead) * w.rng.range(0.78, 1.3) - (cit ? Math.min(450, 20 + c.belt * 1.1) : 40)); s.hp -= pts * 0.2;
  // The same points that would wreck the ship above water let in as much sea as she can carry.
  flow(s, x, side, (10 * LIMIT(s) * 1.08 * pts) / hullPoints(c.std), 620, 0.22);
  if (x < -c.L * 0.38) { s.steering = Math.max(0.02, s.steering - 0.8); s.engine *= 0.6; w.msg(s.side, `${s.name}: rudder and shafts hit`, 2); }
  else if (w.rng.chance(0.55 * prot + 0.1)) s.engine *= 0.55;
  if (w.rng.chance(c.type === 'CV' ? 0.45 : 0.25)) ignite(w, s, x, side * c.B * 0.3, c.type === 'CV' ? 1.2 : 1, 'inside');
  if (t.id !== 'mine') { w.msg(s.side, `${s.name}: TORPEDO HIT ${side > 0 ? 'port' : 'starboard'} side`, 2); w.msg(1 - s.side, `Torpedo hit on ${s.name}!`, 1); }
  if (s.hp <= 0) wreck(w, s);
}

/** A bomb bursting in the water beside the hull. */
export function nearMiss(w: World, s: Ship, kg: number, x: number, side: number, gap: number) {
  const v = (2.4 * bombPoints(kg, false).burst) / hullPoints(s.cls.std) / Math.max(2, gap) * (1 - s.cls.tds * 0.6); if (v < 0.03) return; strike(w, s, 'Near miss', `water beside the ${side > 0 ? 'port' : 'starboard'} side and sprang plates`, true, 0, 0, x, side * s.cls.B * 0.6); flow(s, x, side, Math.min(1.5, v), 240, 0.2); if (w.rng.chance(v * 0.4)) s.engine = Math.max(0.1, s.engine - 0.2); w.msg(s.side, `${s.name}: near miss, plates sprung ${side > 0 ? 'to port' : 'to starboard'}`, 1);
}

export function depthChargeHit(w: World, s: Ship, c: DepthCharge, d: number, x: number) {
  // Lethal at roughly 6-8 m, damaging out to about 25 m.
  const k = Math.sqrt(c.charge) / Math.max(3, d);
  if (k < 0.45) return; strike(w, s, k > 0.8 ? 'Close depth charge' : 'Depth charge', k > 0.8 ? 'pressure hull hard' : 'boat with its shock', true, 0, 0, x, 0);
  s.hp -= s.maxHp * 0.16 * Math.pow(k, 1.7);
  if (k > 0.8) { hole(s, x, 1, 0.0025 * k * k); if (w.rng.chance(0.35)) s.engine = Math.max(0.1, s.engine - 0.3); if (w.rng.chance(0.2)) s.steering = Math.max(0.2, s.steering - 0.4); w.msg(s.side, `${s.name}: close depth charge, flooding`, 2); }
  if (s.hp <= 0) wreck(w, s);
}

/** An anti-ship missile: a deep, burning wound, usually not below the waterline. */
export function missileHit(w: World, s: Ship, m: Missile, x: number, y: number, rel: number) {
  const c = s.cls, R = w.rng, fast = Math.max(m.speed, m.sprint ?? 0) > 500, cit = x > c.citadel[0] && x < c.citadel[1], e = m.warhead * (fast ? 1.35 : 1), q = w.toWorld(s, x, y);
  w.events.push({ k: 'explode', x: q.x, y: q.y, size: 1.5 + Math.pow(m.warhead / 220, 0.4) * 1.6, ship: s.id });
  // Warheads are semi-armor-piercing: heavy belts and decks keep most of the effect outside.
  const armor = !m.plunge && cit && c.belt > 80 ? clamp(1 - (c.belt - 80) / (fast ? 420 : 260), 0.18, 1) : 1; const dmg = missilePoints(e) * (m.role === 'arm' ? 0.35 : 1) * armor; s.hp -= dmg; strike(w, s, m.name.replace(/[,(].*/, '').trim(), armor < 0.8 ? `armor, which kept ${Math.round((1 - armor) * 100)}% of the blast out` : cit ? 'middle of the ship' : x > 0 ? 'bow' : 'stern', armor > 0.5, 0, 0, x, y, 4);
  // It carries its own fuel in with it.
  ignite(w, s, x, y, (m.role === 'arm' ? 0.4 : 1.6 * Math.pow(m.warhead / 220, 0.5)) * (armor > 0.5 ? 1 : 0.5) * (c.type === 'CV' ? 1.2 : 1), m.role === 'arm' || armor < 0.5 ? 'open' : 'inside'); if (m.role !== 'arm' && armor > 0.5 && R.chance(0.6)) ignite(w, s, x, y * 0.5, 0.4, 'open', true);
  if (m.role === 'arm') { if (s.radarOk && R.chance(0.75)) { s.radarOk = false; w.msg(s.side, `${s.name}: radar destroyed`, 2); } }
  else {
    for (const [i, d] of c.mounts.entries()) if (Math.abs(d.x - x) < 5 + Math.sqrt(m.warhead) * 0.35 && R.chance(0.6 * armor) && s.mounts[i].hp > 0) { s.mounts[i].hp -= 1; }
    if (R.chance(0.35)) { s.director = Math.max(0.2, s.director - 0.4); w.msg(s.side, `${s.name}: fire control damaged`, 2); } if (s.radarOk && R.chance(0.3)) { s.radarOk = false; w.msg(s.side, `${s.name}: radar out`, 2); }
    if (cit && R.chance(0.5 * armor)) { s.engine = Math.max(0, s.engine - R.range(0.2, 0.6)); w.msg(s.side, `${s.name}: machinery spaces wrecked`, 2); } if (x < -c.L * 0.38 && R.chance(0.4)) s.steering = Math.max(0.05, s.steering - 0.7);
    if (R.chance((fast ? 0.4 : 0.25) * armor)) hole(s, x, Math.sin(rel) > 0 ? 1 : -1, 0.03 * Math.pow(m.warhead / c.full, 0.4)); if (s.deck && !s.deck.spec.small) amongAircraft(w, s, x, y, R.chance(0.7) ? 1 : 0, 8 + Math.sqrt(m.warhead) * 0.5, m.warhead * 1.5, BLASTS);
    if (armor > 0.8 && R.chance(0.03 * (c.magRisk ?? 1))) magazine(w, s, x);
  }
  // Fritz X went right through a battleship and burst under her.
  if (m.plunge && R.chance(0.65)) { flow(s, x, 1, 1.5, 300, 0.25); flow(s, x, -1, 1.5, 300, 0.25); if (cit && c.belt > 80 && R.chance(0.07 * (c.magRisk ?? 1))) magazine(w, s, x); }
  w.msg(s.side, `${s.name}: ${m.command ? 'GUIDED BOMB' : 'MISSILE'} HIT`, 2); w.msg(1 - s.side, `Missile hit on ${s.name}!`, 1); if (s.hp <= 0) wreck(w, s);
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
    if (f < 0.04) continue; w.credit(from, s, () => { s.hp -= s.maxHp * f; if (s.depth < 2) { s.fire = Math.min(10, s.fire + f * 6); sync(w, s); } s.director = Math.max(0.1, s.director - f); s.engine = Math.max(0, s.engine - f * 0.5); for (const m of s.mounts) if (w.rng.chance(f * 0.8)) m.hp -= 1; if (f > 0.3) { hole(s, s.cls.L * w.rng.range(-0.3, 0.3), w.rng.chance(0.5) ? 1 : -1, 0.03 * f); } w.msg(s.side, `${s.name}: NUCLEAR BLAST DAMAGE`, 2); if (s.hp <= 0) wreck(w, s); });
  }
  for (const o of [...w.planes, ...w.missiles]) if (Math.hypot(o.x - x, o.y - y) < (z < 0 ? 350 : 1700) * Math.cbrt(kt)) o.dead = true;
  if (w.ground && z > -5) shoreBlast(w, x, y, 420 * Math.cbrt(kt));
  for (const side of [0, 1]) w.msg(side, `Nuclear detonation, ${kt} kilotons`, 2);
}

export function sink(w: World, s: Ship) {
  if (s.sunk) return;
  s.sunk = true; s.sinkT = 0; s.hp = 0; s.lightOn = false; s.smokeOn = false;
  w.events.push({ k: 'sunk', ship: s.id }); w.msg(s.side, `${s.name} is lost`, 2); w.msg(1 - s.side, `${s.name} is sinking`, 1);
}

/** How the damage-control parties divide their work. Shares add up to 3, so 1 each is an even split. */
export function dcShares(s: Ship) {
  const hands = s.out ? 0.12 : 0.45 + 0.55 * clamp(s.hp / s.maxHp, 0, 1), broken = s.mounts.filter((m) => m.hp <= 0 && m.hp > -0.6).length + (s.radarOk || !s.cls.radar.length ? 0 : 2) + (1 - s.director) * 3 + (s.engine < 0.75 ? 2 : 0) + (s.steering < 0.6 ? 3 : 0);
  let f = s.fire * 1.5, w = Math.min(12, s.holes.reduce((a, h) => a + h.left, 0) * 5 + flooded(s) * 14), r = Math.min(3, broken) * 0.5;
  if (s.dc !== 'auto') { f = s.dc === 'fire' ? 8 : f ? 1 : 0; w = s.dc === 'flood' ? 8 : w ? 1 : 0; r = s.dc === 'repair' ? 8 : r ? 1 : 0; }
  const t = f + w + r || 1; return { fire: (3 * f * hands) / t, flood: (3 * w * hands) / t, repair: (3 * r * hands) / t };
}
/** Let water into the high side to bring the ship upright. */
export function counterflood(w: World, s: Ship) {
  if (Math.abs(s.list) < 0.02 || w.t < s.cfT) return; s.cfT = w.t + 150; let i = 2; for (let k = 2; k < 8; k++) if (s.flood[k] < s.flood[i]) i = k; const q = Math.min(0.45, (Math.abs(s.moment) * 10) / 0.9); flood(s, i, 0, q); s.moment -= Math.sign(s.moment) * q * 0.09; w.msg(s.side, `${s.name}: counterflooding`, 1);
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
  const dc = dcShares(s);
  for (const h of s.holes) { const q = Math.min(h.left, h.rate * press * dt); h.left -= q; flood(s, sec(s, h.x), h.side, q); h.left *= 1 - 0.0004 * dc.flood * dt; h.rate *= 1 - 0.0011 * dt; }
  s.holes = s.holes.filter((h) => h.left > 0.004);
  // Pumps hold their own against seepage, not against a torpedo.
  const f0 = flooded(s), pump = 0.00005 * (0.4 + 0.6 * dc.flood) * dt; for (let i = 0; i < 10; i++) s.flood[i] = Math.max(0, s.flood[i] - pump);
  const f = flooded(s); if (f0 > 0) s.moment *= f / f0;
  let trim = 0; for (let i = 0; i < 10; i++) trim += (s.flood[i] * (i - 4.5)) / 45;
  s.trim += (trim - s.trim) * 0.05; s.list += (clamp(s.moment * 2.5, -1.2, 1.2) - s.list) * 0.02; if (Math.abs(s.list) > 0.15 && f < 0.36 && s.dc !== 'fire' && s.cls.type !== 'SS' && !s.out) counterflood(w, s);
  sync(w, s); if (s.fire > 0) {
    s.hp -= s.fire * 0.02 * OLD * Math.pow(s.cls.full / 3000, 0.25) * dt;
    burnTick(w, s, dc.fire, dt, BLASTS);
    // Fires creep through the upper works and take equipment with them.
    const near = s.fires[0] && R.chance(0.0009 * s.fire * dt) ? s.fires.reduce((a, b) => (R.chance(b.size / (a.size + b.size)) ? b : a)) : null;
    if (near) { const k = R.next(), r = 8 + near.size * 3; if (k < 0.6) { let i = -1, d = r; s.cls.mounts.forEach((m, j) => { const q = Math.hypot(m.x - near.x, m.y - near.y); if (m.z > 0 && s.mounts[j].hp > 0 && q < d) { d = q; i = j; } }); if (i >= 0) { s.mounts[i].hp = -0.3; w.msg(s.side, `${s.name}: ${s.cls.batteries.find((b) => b.mounts.includes(i))?.label ?? 'gun'} mount burned out`, 1); } } else if (k < 0.75) s.director = Math.max(0.2, s.director - 0.2); else if (k < 0.9 && s.radarOk) { s.radarOk = false; w.msg(s.side, `${s.name}: fire has cut power to the radar`, 2); } else if (near.deck === 'inside') s.engine = Math.max(0.2, s.engine - 0.1); }
  }
  repairs(w, s, dc.repair * dt);
  // A fire left to itself reaches the ammunition in the end, unless the magazines have been flooded.
  if (s.fire > 5 && !s.magFlooded && s.cls.type !== 'AK' && R.chance(0.00005 * (s.fire - 4) * (s.cls.magRisk ?? 1) * dt)) magazine(w, s, s.fires[Math.floor(R.next() * s.fires.length)]?.x ?? 0);
  if (s.ai && s.fire > 6.5 && s.hp < s.maxHp * 0.6) s.magFlooded = true; else if (s.ai && s.fire < 3) s.magFlooded = false;
  if (s.steering < 0.6 && R.chance(0.004 * dt)) { s.steering = 0.7; w.msg(s.side, `${s.name}: emergency steering rigged`, 1); }
  if (s.hp <= 0) wreck(w, s); if (s.sunk) return; s.hp = Math.max(0, s.hp);
  if (s.out && w.t - s.outT > 480 && s.outT > 0) { s.outT = -1; flow(s, 0, 1, 3.4, 300, 0.1); flow(s, -s.cls.L * 0.2, -1, 3.2, 300, 0.1); w.msg(s.side, `${s.name}: sea valves opened, crew clear`, 1); }
  if (Math.abs(s.list) > 0.62 && s.cls.type !== 'SS') { s.capsized = Math.sign(s.list); w.msg(s.side, `${s.name} is capsizing`, 2); sink(w, s); } else if (f > LIMIT(s)) sink(w, s);
}
