import type { Contact, Ship, TorpRun, World } from './world.ts';
import { bearing, clamp, DEG, KTS, wrap } from './math.ts';

/** One decision a second for an AI captain. It only knows what its side's sensors report. */
export function captain(w: World, s: Ship) {
  const t = pickTarget(w, s);
  s.targetId = t ? t.id : -1;
  s.lightOn = s.cls.searchlights > 0 && w.light < 0.4 && !!t && w.ships[t.id].depth < 1 && !s.radarOk && Math.hypot(t.x - s.x, t.y - s.y) < 8000;
  const y = s.cls.type;
  if (y === 'SS') submarine(w, s, t); else if (y === 'DD') destroyer(w, s, t); else if (y === 'PT') torpedoBoat(w, s, t); else if (y === 'CV' || y === 'AK') flee(w, s); else battleship(w, s, t);
  avoid(w, s);
}

function pickTarget(w: World, s: Ship): Contact | null {
  let best: Contact | null = null, bs = -1e9;
  for (const c of w.contacts[s.side].values()) {
    const o = w.ships[c.id]; if (o.sunk) continue;
    const d = Math.hypot(c.x - s.x, c.y - s.y);
    let v = -d / 10000 + (c.id === s.targetId ? 0.5 : 0) - (w.t - c.t) / 200;
    const me = s.cls.type, him = o.cls.type;
    if (me !== 'DD' && me !== 'SS' && o.depth > 1) continue;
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
  for (const p of w.torps) {
    if (w.ships[p.from].side === s.side || p.aliveT < 0) continue;
    const dx = s.x - p.x, dy = s.y - p.y, d = Math.hypot(dx, dy), seen = (p.w.wake ? 2200 : 700) * Math.max(0.35, w.light);
    if (d < seen && Math.abs(wrap(Math.atan2(dx, dy) - p.hdg)) < 0.6) return p;
  }
  return null;
}
function evade(s: Ship, p: TorpRun) { const a = wrap(p.hdg - s.hdg); steer(s, Math.abs(a) < Math.PI / 2 ? p.hdg : p.hdg + Math.PI, 1); }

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
  let x = 0, y = 0, near = 1e9; for (const c of w.contacts[s.side].values()) { const o = w.ships[c.id]; if (o.sunk) continue; const d = Math.max(500, Math.hypot(c.x - s.x, c.y - s.y)); near = Math.min(near, d); x += (s.x - c.x) / (d * d); y += (s.y - c.y) / (d * d); }
  const m = s.mind; if (!m.mode.startsWith('base')) { m.mode = 'base' + s.hdg; }
  const zig = Math.sin(Math.floor(w.t / 240 + s.side) * 2.4) * 0.35;
  if (near < 45000 && (x || y)) { s.smokeOn = s.cls.smoke && near < 16000; const away = Math.atan2(x, y); return steer(s, away + zig * (near < 9000 ? 0.4 : 1), 1); }
  s.smokeOn = false; steer(s, +m.mode.slice(4) + zig, 0.9);
}

function submarine(w: World, s: Ship, t: Contact | null) {
  const hunter = [...w.contacts[s.side].values()].filter((c) => w.ships[c.id].cls.type === 'DD' && !w.ships[c.id].sunk && w.t - c.t < 60).map((c) => ({ c, d: Math.hypot(c.x - s.x, c.y - s.y) })).sort((a, b) => a.d - b.d)[0];
  const attacked = w.charges.some((c) => Math.hypot(c.x - s.x, c.y - s.y) < 700), m = s.mind;
  if (attacked || (m.mode === 'evade' && w.t < m.until) || (hunter && hunter.d < 1300 && w.ships[hunter.c.id].spd > 4)) {
    if (m.mode !== 'evade' || attacked) { m.mode = 'evade'; m.until = w.t + 420; }
    if (w.t > m.zig) { m.zig = w.t + 45; m.x = (hunter ? bearing(hunter.c.x, hunter.c.y, s.x, s.y) : s.hdg) + w.rng.range(-1.2, 1.2); }
    s.orderDepth = 150 + 40 * Math.sin(w.t / 100); return steer(s, m.x, attacked || (hunter && hunter.d < 400) ? 0.95 : 0.4);
  }
  if (m.mode === 'evade') { m.mode = 'patrol'; m.until = 0; }
  if (!t) { s.orderDepth = w.light > 0.5 ? 12 : 0; return patrol(w, s, s.depth > 3 ? 0.5 : 0.7); }
  const d = Math.hypot(t.x - s.x, t.y - s.y);
  if (s.depth < 2 && w.contact(1 - s.side, s.id)?.live) m.mode = 'spotted' + w.t;
  s.orderDepth = m.mode.startsWith('spotted') && w.t - +m.mode.slice(7) < 900 ? 12 : d < 14000 && (w.light > 0.35 || d < 3000) ? 12 : 0;
  // Steer for a position ahead of the target, then point the tubes.
  const lead = d < 1800 ? (d / (30 * KTS)) : clamp(d / 9, 0, 900);
  steer(s, bearing(s.x, s.y, t.x + t.vx * lead, t.y + t.vy * lead), d < 2500 ? 0.45 : 0.85);
}

function avoid(w: World, s: Ship) {
  for (const o of w.ships) {
    if (o === s || o.sunk || Math.abs(o.depth - s.depth) > 15) continue;
    const dx = o.x - s.x, dy = o.y - s.y, d = Math.hypot(dx, dy);
    if (d < (s.cls.L + o.cls.L) * 1.6 && Math.abs(wrap(Math.atan2(dx, dy) - s.hdg)) < 1.1) { s.orderHdg = wrap(Math.atan2(dx, dy) - 1.4 * (Math.sign(wrap(Math.atan2(dx, dy) - s.hdg)) || 1)); return; }
  }
}
