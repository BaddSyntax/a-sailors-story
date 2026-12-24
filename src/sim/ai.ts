import type { Contact, Ship, TorpRun, World } from './world.ts';
import { WEAPONS } from './weapons.ts';
import type { DepthCharge } from './weapons.ts';
import { obey } from './command.ts';
import { knows } from './ew.ts';
import { mineCourse } from './undersea.ts';
import { beachhead } from './landing.ts';
import { aiSnort } from './subs.ts';
import { scoutUp } from './air.ts';
import { beamReach } from './sensors.ts';
import { besiege } from './airfield.ts';
import { bearing, clamp, DEG, KTS, wrap } from './math.ts';

/** One decision a second for an AI captain. It only knows what its side's sensors report. */
export function captain(w: World, s: Ship) {
  let t = pickTarget(w, s); if (s.order?.kind === 'attack') t = w.contact(s.side, s.order.target) ?? t;
  s.targetId = t ? t.id : -1;
  s.lightOn = s.cls.searchlights > 0 && w.light < 0.4 && !!t && w.ships[t.id].depth < 1 && s.cls.year < 1950 && !(s.radarOk && s.radarOn && s.cls.radar.some((r) => r.fc)) && w.t - s.lastFired < 90 && Math.hypot(t.x - s.x, t.y - s.y) < beamReach(w, w.ships[t.id]);
  const y = s.cls.type;
  if (s.landing && !comb(w, s) && beachhead(w, s, steer)) { avoid(w, s); return; }
  if (s.cls.sweep || s.lay) { if (mineCraft(w, s, t)) { avoid(w, s); return; } }
  if (s.order) { const p = comb(w, s); if (p) { evade(s, p); avoid(w, s); return; } if (obey(w, s, t, steer)) { avoid(w, s); return; } }
  if (w.strip && !s.order && !comb(w, s) && besiege(w, s, steer)) { avoid(w, s); return; }
  if (!s.order && y !== 'SS' && y !== 'CV' && y !== 'AK' && y !== 'PT' && y !== 'PG' && !comb(w, s) && screen(w, s, t)) { avoid(w, s); return; }
  if (s.cls.year > 1950 && y !== 'CV' && y !== 'AK') { if (y === 'SS') modernSub(w, s, t); else modernShip(w, s, t); }
  else if (y === 'SS') submarine(w, s, t); else if (y === 'DD') destroyer(w, s, t); else if (y === 'PT') torpedoBoat(w, s, t); else if (y === 'CV' || y === 'AK') flee(w, s); else battleship(w, s, t);
  avoid(w, s);
}

function pickTarget(w: World, s: Ship): Contact | null {
  let best: Contact | null = null, bs = -1e9;
  for (const c of w.contacts[s.side].values()) {
    const o = w.ships[c.id]; if (o.sunk || o.out || !knows(s, c)) continue;
    const d = Math.hypot(c.x - s.x, c.y - s.y);
    let v = -d / 10000 + (c.id === s.targetId ? 0.5 : 0) - (w.t - c.t) / 200;
    const me = s.cls.type, him = o.cls.type;
    if (me !== 'DD' && me !== 'SS' && s.cls.year < 1950 && o.depth > 1) continue;
    if ((me === 'BB' || me === 'CA') && him === 'BB') v += 1.2;
    // Raiders and submarines are after the big prizes, not the escorts.
    if ((me === 'CA' || me === 'BB') && (him === 'AK' || him === 'CV')) v += me === 'CA' ? 1.6 : 0.4;
    if (me === 'PT') v += Math.min(1.5, o.cls.full / 5000);
    if (s.cls.type === 'DD' && o.cls.type === 'SS') v += 2;
    if (me === 'SS') v += him === 'CV' ? 2 : him === 'BB' ? 1.5 : him === 'CA' || him === 'CL' ? 1 : him === 'AK' ? 1.1 : him === 'PT' ? -2 : 0;
    if (v > bs) { bs = v; best = c; }
  }
  return best;
}
function steer(s: Ship, hdg: number, throttle: number) { s.waypoint = null; s.helm = null; s.orderHdg = wrap(hdg); s.throttle = throttle; }

function patrol(w: World, s: Ship, throttle: number) {
  const m = s.mind;
  if (w.t > m.until || Math.hypot(m.x - s.x, m.y - s.y) < 1500) {
    // Head for the general area of the fight, not an exact enemy position.
    const e = w.enemies(s); if (!e.length) return;
    const o = e[Math.floor(w.rng.next() * e.length)];
    m.x = o.x + w.rng.gauss() * 6000; m.y = o.y + w.rng.gauss() * 6000; m.until = w.t + 900;
  }
  steer(s, bearing(s.x, s.y, m.x, m.y), throttle);
}

/** Torpedo tracks seen close aboard: turn to run parallel to them. */
function comb(w: World, s: Ship): TorpRun | null {
  for (const p of w.torps) if (p.tgt === s.id && Math.hypot(p.x - s.x, p.y - s.y) < 4000) return p;
  for (const p of w.torps) {
    if (w.ships[p.from].side === s.side || p.aliveT < 0) continue;
    const dx = s.x - p.x, dy = s.y - p.y, d = Math.hypot(dx, dy), seen = (p.w.wake ? 2200 : 700) * Math.max(0.35, w.light);
    if (d < seen && Math.abs(wrap(Math.atan2(dx, dy) - p.hdg)) < 0.6) return p;
  }
  return null;
}
function evade(s: Ship, p: TorpRun) { if (p.w.homing) return steer(s, Math.atan2(s.x - p.x, s.y - p.y), 1); const a = wrap(p.hdg - s.hdg); steer(s, Math.abs(a) < Math.PI / 2 ? p.hdg : p.hdg + Math.PI, 1); }

function battleship(w: World, s: Ship, t: Contact | null) {
  const p = comb(w, s); if (p) return evade(s, p);
  if (!t) return patrol(w, s, 0.8);
  const o = w.ships[t.id], d = Math.hypot(t.x - s.x, t.y - s.y), b = bearing(s.x, s.y, t.x, t.y);
  const reach = s.cls.type === 'CL' ? 10500 : s.cls.type === 'CA' ? 17000 : 19000, big = o.cls.type === 'BB';
  const want = big ? Math.min(reach, w.weather.vis * 0.75) : Math.min(o.cls.type === 'AK' ? 8000 : 14000, reach, w.weather.vis * 0.7);
  if (w.t > s.mind.until || !s.mind.zig) { s.mind.zig = Math.sign(wrap(s.hdg - b)) || 1; if (w.rng.chance(0.15)) s.mind.zig *= -1; s.mind.until = w.t + w.rng.range(240, 480); }
  // Hold the target far enough off the bow that every turret bears.
  const off = clamp(62 + ((want - d) / want) * 90, 38, 125) * DEG + Math.sin(w.t / 70 + s.id) * 0.12;
  const hurt = s.hp < s.maxHp * 0.25 || s.engine < 0.3;
  steer(s, hurt ? b + Math.PI + 0.5 * s.mind.zig : b + off * s.mind.zig, hurt ? 1 : 0.88);
  if (hurt && s.cls.smoke) s.smokeOn = d > 3000;
}

function destroyer(w: World, s: Ship, t: Contact | null) {
  const p = comb(w, s); if (p) return evade(s, p);
  s.smokeOn = false;
  if (!t) return patrol(w, s, 0.45);
  const o = w.ships[t.id], age = w.t - t.t, tx = t.x + t.vx * Math.min(age, 60), ty = t.y + t.vy * Math.min(age, 60), d = Math.hypot(tx - s.x, ty - s.y), b = bearing(s.x, s.y, tx, ty);
  if (o.cls.type === 'SS') {
    if (o.depth < 2 && t.live) return steer(s, b + (d > 2500 ? 0.35 : 0) * (s.id % 2 ? 1 : -1), 0.9);
    // Lead the run so the pattern falls ahead of the boat, then open out and come round again.
    if (s.mind.mode === 'open' && w.t < s.mind.until) return steer(s, s.mind.zig, 0.5);
    if (d < 90) { s.mind.mode = 'open'; s.mind.until = w.t + 55; s.mind.zig = s.hdg; return; }
    if (age > 300 && d < 600) { t.t = -1e9; w.contacts[s.side].delete(t.id); return; }
    const lead = d / Math.max(4, s.spd) + o.depth / 2.6 + 6;
    return steer(s, bearing(s.x, s.y, tx + t.vx * lead, ty + t.vy * lead), d > 3500 ? 0.7 : d > 500 ? 0.42 : 0.5);
  }
  const torpsLeft = s.cls.batteries.some((q) => q.id === 'torp' && q.mounts.some((m) => s.mounts[m].ammo > 0 && s.mounts[m].hp > 0));
  const weave = Math.sin(w.t / 28 + s.id * 2) * 0.5;
  if (['BB', 'CV', 'CA', 'CL'].includes(o.cls.type)) {
    if (torpsLeft && s.hp > s.maxHp * 0.35) return steer(s, d > 4200 ? b + weave * 0.8 : b + 80 * DEG * (s.id % 2 ? 1 : -1), 1);
    s.smokeOn = d < 14000; return steer(s, b + Math.PI + weave, 1);
  }
  steer(s, d > 6000 ? b + 0.5 + weave * 0.4 : b + 75 * DEG * (s.id % 2 ? 1 : -1) + weave * 0.3, 0.9);
}

/** Escorts keep station on a carrier or convoy until something comes close enough to fight. */
function screen(w: World, s: Ship, t: Contact | null) {
  const v = w.ships.filter((o) => o.side === s.side && !o.sunk && (o.cls.type === 'CV' || o.cls.type === 'AK')).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0]; if (!v || s.cls.type === 'BB' && w.ships.some((o) => o.side !== s.side && !o.sunk && o.cls.type === 'BB')) return false;
  if (t) { const o = w.ships[t.id], d = Math.hypot(t.x - v.x, t.y - v.y); if (d < (o.cls.type === 'SS' ? 9000 : s.cls.year > 1950 ? 22000 : 24000)) return false; }
  const n = w.ships.filter((o) => o.side === s.side && !o.sunk && o !== v && o.cls.type !== 'SS' && o.cls.type !== 'CV' && o.cls.type !== 'AK'), i = n.indexOf(s), r = (s.cls.year > 1950 ? 3500 : 1700) * (s.cls.type === 'DD' ? 1.2 : 0.8), a = v.hdg + ((i + 0.5) / n.length - 0.5) * 3.6, x = v.x + Math.sin(a) * r + Math.sin(v.hdg) * v.spd * 60, y = v.y + Math.cos(a) * r + Math.cos(v.hdg) * v.spd * 60, d = Math.hypot(x - s.x, y - s.y);
  steer(s, d < 500 ? v.hdg : bearing(s.x, s.y, x, y), clamp((v.spd + (d - v.spd * 60) / 60) / (s.cls.speed * KTS), 0.25, 1)); s.smokeOn = false; return true;
}

/** Creep in slowly to stay unseen, fire from close abeam, then run for it behind smoke. */
function torpedoBoat(w: World, s: Ship, t: Contact | null) {
  const left = s.cls.batteries.some((q) => q.id === 'torp' && q.mounts.some((m) => s.mounts[m].ammo > 0 && s.mounts[m].hp > 0)); s.smokeOn = false;
  if (!t) return patrol(w, s, left ? 0.35 : 0.8);
  const age = Math.min(60, w.t - t.t), tx = t.x + t.vx * age, ty = t.y + t.vy * age, d = Math.hypot(tx - s.x, ty - s.y), b = bearing(s.x, s.y, tx, ty), weave = Math.sin(w.t / 9 + s.id * 2) * 0.35;
  if (!left) { s.smokeOn = d < 4000; return steer(s, b + Math.PI + weave, 1); }
  // The tubes point nearly straight ahead, so aim the boat at the torpedo intercept point.
  const lead = d / (27 * KTS), ax = tx + t.vx * lead, ay = ty + t.vy * lead, spotted = w.contact(1 - s.side, s.id)?.live;
  steer(s, bearing(s.x, s.y, ax, ay) + (d > 1800 && spotted ? weave : 0), spotted || w.light > 0.5 ? 1 : d > 2500 ? 0.55 : 0.3);
}

/** Carriers and merchantmen keep clear of surface ships, zigzag, and otherwise hold their course. */
function flee(w: World, s: Ship) {
  const p = comb(w, s); if (p) return evade(s, p);
  let x = 0, y = 0, near = 1e9; for (const c of w.contacts[s.side].values()) { const o = w.ships[c.id]; if (o.sunk || o.out) continue; const d = Math.max(500, Math.hypot(c.x - s.x, c.y - s.y)); near = Math.min(near, d); x += (s.x - c.x) / (d * d); y += (s.y - c.y) / (d * d); }
  const m = s.mind; if (!m.mode.startsWith('base')) { m.mode = 'base' + s.hdg; }
  const zig = Math.sin(Math.floor(w.t / 240 + s.side) * 2.4) * 0.35;
  if (near > 28000 && s.mind.wind > w.t) { s.smokeOn = false; return steer(s, w.weather.dir + Math.PI, 0.95); }
  if (near < 45000 && (x || y)) { s.smokeOn = s.cls.smoke && near < 16000; const away = Math.atan2(x, y); return steer(s, away + zig * (near < 9000 ? 0.4 : 1), 1); }
  s.smokeOn = false; steer(s, +m.mode.slice(4) + zig, 0.9);
}

function submarine(w: World, s: Ship, t: Contact | null) {
  if (aiSnort(w, s, t)) return patrol(w, s, 0.3);
  const hunter = [...w.contacts[s.side].values()].filter((c) => w.ships[c.id].cls.type === 'DD' && !w.ships[c.id].sunk && w.t - c.t < 60).map((c) => ({ c, d: Math.hypot(c.x - s.x, c.y - s.y) })).sort((a, b) => a.d - b.d)[0];
  const attacked = w.charges.some((c) => Math.hypot(c.x - s.x, c.y - s.y) < 700), m = s.mind;
  if (attacked || (m.mode === 'evade' && w.t < m.until) || (hunter && hunter.d < 1300 && w.ships[hunter.c.id].spd > 4)) {
    if (m.mode !== 'evade' || attacked) { m.mode = 'evade'; m.until = w.t + 420; }
    if (w.t > m.zig) { m.zig = w.t + 45; m.x = (hunter ? bearing(hunter.c.x, hunter.c.y, s.x, s.y) : s.hdg) + w.rng.range(-1.2, 1.2); }
    s.orderDepth = 150 + 40 * Math.sin(w.t / 100); return steer(s, m.x, attacked || (hunter && hunter.d < 400) ? 0.95 : 0.4);
  }
  if (m.mode === 'evade') { m.mode = 'patrol'; m.until = 0; }
  if (s.air.length && scoutUp(w, s)) { s.orderDepth = 0; return patrol(w, s, 0.4); }
  if (!t) { s.orderDepth = w.light > 0.5 ? 12 : 0; return patrol(w, s, s.depth > 3 ? 0.5 : 0.7); }
  const d = Math.hypot(t.x - s.x, t.y - s.y);
  if (s.depth < 2 && w.contact(1 - s.side, s.id)?.live) m.mode = 'spotted' + w.t;
  s.orderDepth = m.mode.startsWith('spotted') && w.t - +m.mode.slice(7) < 900 ? 12 : d < 14000 && (w.light > 0.35 || d < 3000) ? 12 : 0;
  // Steer for a position ahead of the target, then point the tubes.
  const lead = d < 1800 ? (d / (30 * KTS)) : clamp(d / 9, 0, 900);
  steer(s, bearing(s.x, s.y, t.x + t.vx * lead, t.y + t.vy * lead), d < 2500 ? 0.45 : 0.85);
}

/** Furthest range at which any loaded weapon of a kind can reach, m. */
export function reach(s: Ship, role: 'ssm' | 'asw' | 'gun') {
  let r = 0; for (const [i, m] of s.cls.mounts.entries()) { const q = WEAPONS[m.w], st = s.mounts[i]; if (st.hp <= 0 || st.ammo <= 0) continue; if (role === 'gun' ? q.kind === 'gun' && q.cal > 70 : q.kind === 'msl' && q.role === role && !q.only) r = Math.max(r, q.engage); } return r;
}
/** Missile-age surface warfare: shoot from as far out as the sensors allow, then decide whether to close. */
function modernShip(w: World, s: Ship, t: Contact | null) {
  const p = comb(w, s); if (p) return evade(s, p); const m = s.mind; s.smokeOn = false; if (!t) { /* sprint, then stop and listen with the sonar over the stern */ if (s.cls.tow && s.cls.tow.max <= 4 && (w.t + s.id * 200) % 1000 < 420) return steer(s, s.hdg, 0); return patrol(w, s, 0.55); }
  const o = w.ships[t.id], d = Math.hypot(t.x - s.x, t.y - s.y), b = bearing(s.x, s.y, t.x, t.y), side = s.id % 2 ? 1 : -1, weave = Math.sin(w.t / 40 + s.id) * 0.3;
  if (o.cls.type === 'SS') {
    // With no homing weapon left, close to mortar range and keep the launcher pointing at the contact.
    const mortar = reach(s, 'asw') ? undefined : s.cls.mounts.find((m, i) => { const q = WEAPONS[m.w]; return q.kind === 'dc' && q.fwd && s.mounts[i].hp > 0 && s.mounts[i].ammo > 0; });
    if (mortar) { const q = WEAPONS[mortar.w] as DepthCharge, near = q.near ?? 200; return steer(s, d > q.engage! * 0.8 ? b : d < near * 1.3 ? b + Math.PI * 0.75 : b + 1.2 * side, d > q.engage! * 1.6 ? 0.6 : 0.35); }
    const r = Math.max(reach(s, 'asw'), 5000) * 0.6; return steer(s, d > r ? b : d < r * 0.5 ? b + Math.PI : b + 1.5 * side, d > 25000 ? 0.7 : 0.45); }
  const R = reach(s, 'ssm'), G = reach(s, 'gun'), guns = o.cls.belt > 100 ? 0 : G; if (w.t > m.until) { m.until = w.t + 300; m.zig = side; }
  if (R > 0) return steer(s, d > R * 0.8 ? b + weave : d > Math.min(R * 0.4, 60000) ? b + 1.35 * side + weave : b + Math.PI - 0.6 * side, d > R ? 0.9 : 0.75);
  if (guns && s.hp > s.maxHp * 0.45 && (s.cls.full > o.cls.full * 0.5 || o.hp < o.maxHp * 0.5)) return steer(s, d > guns * 0.75 ? b + weave * 0.5 : b + 1.2 * side + weave, 1);
  steer(s, b + Math.PI + weave, 1);
}

function modernSub(w: World, s: Ship, t: Contact | null) {
  const m = s.mind, c = s.cls, p = w.torps.find((q) => w.ships[q.from].side !== s.side && q.aliveT > 0 && Math.hypot(q.x - s.x, q.y - s.y) < 5000);
  // Answer a torpedo straight down the bearing it came from, then run.
  if (p && m.mode !== 'snap') { m.mode = 'snap'; for (const [i, d] of c.mounts.entries()) { const q = WEAPONS[d.w], st = s.mounts[i]; if (q.kind !== 'torp' || !q.asw || st.ammo < 1 || st.hp <= 0) continue; const n = Math.min(2, st.ammo), b = bearing(s.x, s.y, p.x, p.y); st.ammo -= n; for (let k = 0; k < n; k++) w.torps.push({ w: q, from: s.id, x: s.x + Math.sin(s.hdg) * c.L * 0.55, y: s.y + Math.cos(s.hdg) * c.L * 0.55, hdg: b + (k - 0.5) * 0.12, run: 0, aliveT: 5, depth: s.depth, tgt: -1, spin: 0 }); w.msg(s.side, `${s.name}: snapshot down the bearing`, 1); break; } }
  if (!p && aiSnort(w, s, t)) return patrol(w, s, 0.3);
  if (p) { s.orderDepth = c.maxDepth! * 0.85; return steer(s, Math.atan2(s.x - p.x, s.y - p.y) + 0.35 * (s.id % 2 ? 1 : -1), 1); }
  // Missiles breaking the surface give the position away, so get well clear of it before listening again.
  const shot = s.bats.reduce((a, b, i) => (WEAPONS[c.mounts[c.batteries[i].mounts[0]].w].kind === 'msl' ? Math.max(a, b.lastFire) : a), -999);
  if (w.t - shot > 25 && w.t - shot < 420 && t) { s.orderDepth = c.maxDepth! * 0.6; return steer(s, bearing(s.x, s.y, t.x, t.y) + 1.9 * (s.id % 2 ? 1 : -1), 0.6); }
  const quiet = clamp(6 / c.subSpeed!, 0.15, 0.4); if (!t) { s.orderDepth = 70; return patrol(w, s, quiet * 1.8); }
  const o = w.ships[t.id], d = Math.hypot(t.x - s.x, t.y - s.y), b = bearing(s.x, s.y, t.x, t.y), R = reach(s, 'ssm'), sub = o.cls.type === 'SS';
  if (R > 0 && !sub) { s.orderDepth = d < R ? 40 : 60; return steer(s, d > R * 0.7 ? b : b + 1.4, d < R ? Math.min(quiet, 7 / c.subSpeed!) : quiet * 2); }
  const lead = clamp(d / 16, 0, 1200); s.orderDepth = sub ? clamp(o.depth || 100, 60, c.maxDepth! * 0.7) : 60; if (m.mode === 'fired') return; steer(s, d > 7000 ? bearing(s.x, s.y, t.x + t.vx * lead, t.y + t.vy * lead) : b + 1.2 * (s.id % 2 ? 1 : -1), d > 15000 ? quiet * 2 : quiet);
}

/** Minesweepers clear the way ahead at sweeping speed; minelayers make for the water they are to mine, then get out. Either breaks off for a fight close by. */
function mineCraft(w: World, s: Ship, t: Contact | null): boolean {
  const q = s.cls.sweep, m = s.mind; if (comb(w, s) || (t && Math.hypot(t.x - s.x, t.y - s.y) < 9000)) { s.sweepOut = false; return false; }
  const left = s.cls.mounts.some((d, i) => (WEAPONS[d.w] as { mine?: string }).mine && s.mounts[i].ammo > 0 && s.mounts[i].hp > 0);
  if (s.lay && left) { const d = Math.hypot(s.lay.x - s.x, s.lay.y - s.y), a = Math.floor(w.t / 420) * 2.2; steer(s, d > s.lay.r * 0.75 ? bearing(s.x, s.y, s.lay.x, s.lay.y) : a, d > s.lay.r ? 0.85 : 0.5); return true; }
  if (s.lay && !left) { steer(s, bearing(s.lay.x, s.lay.y, s.x, s.y), 0.9); return true; }
  if (!q) return false; if (!m.mode.startsWith('base')) m.mode = 'base' + s.hdg; s.sweepOut = true;
  // A minehunter waits short of a mine until the disposal charge has dealt with it.
  if (q.hunt && w.mines.some((k) => { if (!k.known[s.side]) return false; const l = w.local(s, k.x, k.y); return l.x > 0 && l.x < 330 && Math.abs(l.y) < 90; })) { steer(s, +m.mode.slice(4), 0); s.throttle = s.spd > 1 ? -0.3 : 0; return true; }
  steer(s, +m.mode.slice(4), clamp(((q.hunt && w.mines.some((k) => k.known[s.side] && Math.hypot(k.x - s.x, k.y - s.y) < 700) ? 5 : q.max * 0.85)) / s.cls.speed, 0.15, 1)); return true;
}

/** Rule of the road, roughly: the smaller ship keeps out of the way. */
function avoid(w: World, s: Ship) {
  const clear = mineCourse(w, s); if (clear !== null) { s.waypoint = null; s.helm = null; s.orderHdg = wrap(clear); s.throttle = Math.min(s.throttle, 0.6); return; }
  const sx = Math.sin(s.hdg) * s.spd, sy = Math.cos(s.hdg) * s.spd;
  for (const o of w.ships) {
    if (o === s || o.sunk || Math.abs(o.depth - s.depth) > 15) continue; const dx = o.x - s.x, dy = o.y - s.y, d = Math.hypot(dx, dy); if (d > 3500) continue;
    if (o.side === s.side && (o.cls.full > s.cls.full * 1.3 || (o.cls.full > s.cls.full * 0.7 && o.id < s.id)) || o.side !== s.side) {
      const vx = Math.sin(o.hdg) * o.spd - sx, vy = Math.cos(o.hdg) * o.spd - sy, vv = vx * vx + vy * vy, t = vv > 0.01 ? clamp(-(dx * vx + dy * vy) / vv, 0, 150) : 0, cx = dx + vx * t, cy = dy + vy * t, safe = (s.cls.L + o.cls.L) * 0.75 + 50;
      if (Math.hypot(cx, cy) > safe && d > safe) continue;
      // Turn toward whichever side of the other ship we will already be on, passing astern when in doubt.
      const px = Math.hypot(cx, cy) > 30 ? -cx : -Math.sin(o.hdg), py = Math.hypot(cx, cy) > 30 ? -cy : -Math.cos(o.hdg); s.waypoint = null; s.helm = null; s.orderHdg = Math.atan2(px + sx * 4 / (1 + t * 0.03), py + sy * 4 / (1 + t * 0.03)); if (d < safe * 1.2 && Math.abs(wrap(Math.atan2(dx, dy) - s.hdg)) < 1) s.throttle = Math.min(s.throttle, 0.4); return;
    }
  }
}
