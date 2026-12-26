import { liftOf, liftRate } from './elevation.ts';
import { guard } from './airguard.ts';
import { fired, mayShoot, struck } from './score.ts';
import type { Ship, World } from './world.ts';
import { DT } from './world.ts';
import type { Missile } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { approach, bearing, clamp, DEG, KTS, wrap } from './math.ts';
import { hullAt } from './shipdef.ts';
import { CELLS, cellOf, lidOf } from './cells.ts';
import { approachOf, POPUP, slopeOf, surfaceReach } from './flightpath.ts';
import { nukesLeft, spentNuke } from './nuclear.ts';
import { DRY, exitOf, hatOf, hatsOf } from './hatches.ts';
import type { Exit } from './hatches.ts';
import { radarHorizon, radarUp, smokeBetween } from './sensors.ts';
import { cloudEcho, fireChaff, jamming, knows, seduced } from './ew.ts';
import { ignite } from './fires.ts';
import { missileHit, missilePoints, blast } from './damage.ts';
import { landAttack, onIsland, strikeHit } from './ashore.ts';
import type { Plane } from './air.ts';

/** Anything in the air that can be tracked and shot at. */
export interface AirObj { uid: number; kind: 'plane' | 'msl'; side: number; x: number; y: number; z: number; hdg: number; v: number; vz: number; hp: number; rcs: number; dead: boolean }
export interface MslRun extends AirObj {
  /** its target has seen it coming; share of chance that a decoy takes it */ met?: boolean; spoil?: number; /** mount and round number, for a launcher whose tubes lie side by side */ out?: [number, number]; /** climbing for the last dive */ up?: boolean; /** in the last dive */ down?: boolean; /** the radar it was homing on has gone silent */ deaf?: boolean;
  kind: 'msl'; w: Missile; from: number; t: number; run: number; phase: 'boost' | 'cruise' | 'search' | 'term'; tx: number; ty: number; /** ship id being homed on, or air uid */ tgt: number; air: boolean; nuke: boolean; nextJam: number; fooled: number; /** has pointed at its target; when it flew past */ on?: boolean; past?: number;
  /** sent to a place on land, and blind to ships */ land?: boolean;
  /** still on its way up out of a submarine, its rocket not yet lit in the air */ swim?: Exit;
  /** aircraft steering it by radio, and the aimer's error */ ctl?: number; ex?: number; ey?: number;
}
export interface AirTrack { uid: number; t: number; firstT: number; src: 'visual' | 'radar'; live: boolean }

export const mountPos = (w: World, s: Ship, mi: number) => { const m = s.cls.mounts[mi]; return w.toWorld(s, m.x, m.y); };

export function launchMissile(w: World, s: Ship, m: Missile, x: number, y: number, z: number, hdg: number, tgt: { x: number; y: number; id: number; air?: boolean }, nuke = false, v0 = 30, swim?: Exit, out?: [number, number]): MslRun {
  const r: MslRun = { uid: w.uid++, kind: 'msl', side: s.side, x, y, z, hdg, v: v0, vz: 0, hp: 0.6, rcs: m.rcs, dead: false, w: m, from: s.id, t: 0, run: 0, phase: 'boost', tx: tgt.x, ty: tgt.y, tgt: tgt.id, air: !!tgt.air, ...(tgt.id < 0 && !tgt.air && landAttack(m) && onIsland(w, tgt.x, tgt.y) ? { land: true } : {}), nuke: nuke && !!m.nuke, nextJam: 0, fooled: 0 };
  if (out) r.out = out; if (swim) { r.swim = swim; r.vz = swim === 'hatch' ? 24 : 3; if (z >= 0) w.events.push({ k: 'breach', x, y, len: m.len }); } w.missiles.push(r); if (!swim) w.events.push({ k: 'mlaunch', x, y, dir: hdg, len: m.len, ship: s.id, vls: m.launcher === 'vls', sub: s.depth > 2 }); s.shots++; fired(s, m.id, tgt.air ? -1 : tgt.id); return r;
}
/** Can this launcher be used against something in the air at distance `d`? A missile with its own seeker may be sent over the horizon at a target somebody else is holding. */
const inView = (s: Ship, m: Missile, o: AirObj, d: number) => (!!m.active && s.cls.year >= 2005 && s.depth < 1) || d < radarHorizon(s.cls.top * 0.7) + radarHorizon(Math.max(1, o.z));
export const inFlight = (w: World, side: number, tgt: number, air: boolean, x = NaN, y = NaN) => w.missiles.filter((q) => q.side === side && q.air === air && !q.dead && q.past === undefined && (q.tgt === tgt || (!air && Math.hypot(q.tx - x, q.ty - y) < 6000))).length;

/** One battery of missile launchers for one tick. */
export function missileBattery(w: World, s: Ship, bi: number) {
  const def = s.cls.batteries[bi], b = s.bats[bi], mw = WEAPONS[s.cls.mounts[def.mounts[0]].w] as Missile, sam = mw.role === 'sam';
  const o = sam && b.airId >= 0 ? w.air(b.airId) : null, reach = sam && !o && b.targetId >= 0 ? surfaceReach(mw) : 0, a = sam && !reach ? null : w.aimPoint(s, b); let tx = 0, ty = 0, ok = false, id = -1;
  if (o && !o.dead) { const d = Math.hypot(o.x - s.x, o.y - s.y), tof = d / mw.speed; tx = o.x + Math.sin(o.hdg) * o.v * tof; ty = o.y + Math.cos(o.hdg) * o.v * tof; const r = Math.hypot(tx - s.x, ty - s.y); ok = r < mw.range && d > mw.min && o.z < mw.ceil && inView(s, mw, o, d); id = o.uid; }
  else if (a && (mw.role !== 'ssm' || a.id < 0 || w.ships[a.id].depth < 3)) { const d = Math.hypot(a.x - s.x, a.y - s.y), tof = d / mw.speed; tx = a.x + a.vx * tof; ty = a.y + a.vy * tof; ok = d > mw.min && Math.hypot(tx - s.x, ty - s.y) < (reach || mw.range); id = a.id; /* a missile led by the ship's own radar goes no farther than that can see */ if (reach && (!mw.active || a.id < 0) && (a.id < 0 || d > radarHorizon(s.cls.top * 0.8) + radarHorizon(w.ships[a.id].cls.top * 0.5))) ok = false; if (b.salvo > 0 && (mw.only || mw.ballistic)) { const no = mw.only && b.ammo !== mw.only ? 'nuclear release needed' : !ok ? (d <= mw.min ? `target inside the least range of ${Math.round(mw.min / 1000)} km` : 'target out of range') : ''; if (no) { b.salvo = 0; ok = false; w.msg(s.side, `${s.name}: ${mw.name.replace(/[,(].*/, '').trim()}, ${no}`, 1); } } }
  const below = s.depth > 2, wet = below && (DRY.test(mw.id) || !(s.cls.maxDepth && s.depth < 60 && s.spd < 9 && mw.role !== 'sam')), brg = bearing(s.x, s.y, tx, ty);
  b.wait = Math.max(0, b.wait - DT); let ready = false;
  for (const mi of def.mounts) {
    const m = s.mounts[mi], md = s.cls.mounts[mi]; m.load = s.magFlooded ? Math.max(1, m.load) : Math.max(0, m.load - DT); if (mw.id === 'regulus' && s.depth > 2) m.load = Math.max(m.load, 60); /* struck down into the hangar before she dives, and run out again when she is up */ m.recoil = Math.max(0, m.recoil - DT * 0.35);
    if (m.hp <= 0) { m.onTarget = false; continue; }
    const face = md.face * DEG, want = tx || ty ? wrap(brg - s.hdg) : (md.stow ?? md.face) * DEG;
    if (mw.train) { const off = clamp(wrap(want - face), -md.arc * DEG, md.arc * DEG), cur = approach(wrap(m.brg - face), off, mw.train * DEG * DT); m.brg = wrap(face + cur); m.elev = approach(m.elev, ok ? 35 : 0, 25 * DT); m.onTarget = ok && Math.abs(wrap(want - m.brg)) < 0.12; }
    else { if (mw.raise) m.elev = approach(m.elev, ok && !wet && (b.salvo > 0 || w.t - b.lastFire < 6) ? liftOf(mw) : 0, liftRate(mw) * DT); m.onTarget = ok && (!mw.raise || m.elev > liftOf(mw) - 1) && (mw.launcher === 'vls' || mw.launcher === 'tube' || Math.abs(wrap(want - face)) <= md.arc * DEG + 0.01); }
    const hats = hatsOf(s.cls, md), idle = b.salvo <= 0 || !m.onTarget || m.ammo <= 0 || wet; if (hats && idle && w.t - b.lastFire > 3) m.open = Math.max(0, m.open - DT / 3); const lids = !hats && mw.launcher === 'vls' && !!CELLS[s.cls.mounts[mi].w];
    /* the lid over the next cell swings up just before the shot */ if (lids) { if (idle || ready) { if (idle && w.t - b.lastFire > 1.2) m.open = Math.max(0, m.open - DT); if (!idle) continue; } else if (m.load < 0.8 && b.wait < 0.8) { ready = true; const own = s.cls.mounts[mi].w, l = lidOf(own, (md.rounds ?? (WEAPONS[own] as Missile).rounds) - m.ammo); if (m.cell !== l) { m.cell = l; m.open = 0; } m.open = Math.min(1, m.open + DT / 0.6); if (m.open < 1) continue; } }
    if (idle || m.load > 0 || b.wait > 0) continue;
    const own = WEAPONS[md.w] as Missile, k = (md.rounds ?? own.rounds) - m.ammo, out = exitOf(s.cls, md), hat = hats ? hatOf(md, hats, k) : -1;
    if (hats) { /* the hatch has to be open first */ if (m.cell !== hat) { m.cell = hat; m.open = 0; } m.open = Math.min(1, m.open + DT / (mw.ballistic ? 4 : 2.2)); if (m.open < 1) return; }
    const [cx, cy] = hats ? [hats[hat].x - md.x, hats[hat].y - md.y] : cellOf(md.w, k), p = out === 'tube' || out === 'burn' ? w.toWorld(s, s.cls.L / 2 + 3, 0) : w.toWorld(s, md.x + cx, md.y + cy), h = out === 'tube' || out === 'burn' ? s.hdg : mw.launcher === 'vls' || mw.launcher === 'tube' ? brg : mw.train ? s.hdg + m.brg : s.hdg + face;
    if (!hats) m.cell = lids ? lidOf(md.w, k) : k; const nk = b.ammo === 'N' && nukesLeft(s, bi) > 0; m.ammo--; if (nk) spentNuke(s, bi); m.recoil = 1; b.wait = mw.gap; b.salvo--; b.lastFire = w.t; s.lastFired = w.t;
    m.load = mw.reload && m.ammo % mw.tubes === 0 ? mw.reload : mw.gap;
    launchMissile(w, s, mw, p.x, p.y, out ? -s.depth + (out === 'hatch' ? 2 : md.z) : below ? 0 : md.z, h, { x: tx, y: ty, id, air: !!o }, nk, out ? (out === 'hatch' ? 1 : 9) : 30, out ?? undefined, out || hats || mw.launcher === 'vls' ? undefined : [mi, k]);
    if (!sam || w.t - b.saidT > 40) w.msg(s.side, `${s.name}: ${mw.name.replace(/[,(].*/, '').trim()} away${nk ? ', NUCLEAR' : ''}`, nk ? 2 : sam ? 0 : 1); b.saidT = w.t; return;
  }
}

/** Which mounts have tracking channels free, and what each should shoot at. Runs once a second. */
export function autoSam(w: World, s: Ship) {
  if (s.depth > 1 || !radarUp(s)) return;
  s.cls.batteries.forEach((def, bi) => {
    const mw = WEAPONS[s.cls.mounts[def.mounts[0]].w]; if (mw.kind !== 'msl' || mw.role !== 'sam') return;
    const b = s.bats[bi]; if (!b.auto) { if (b.airId >= 0 && !w.air(b.airId)) b.airId = -1; return; }
    b.airId = -1; b.salvo = 0; const alive = def.mounts.filter((i) => s.mounts[i].hp > 0 && s.mounts[i].ammo > 0); if (!alive.length) return;
    const guided = new Set(w.missiles.filter((q) => q.from === s.id && q.w === mw).map((q) => q.tgt)), chan = mw.active ? 99 : mw.channels * alive.length * (s.director > 0.5 ? 1 : 0.5); let best = -1, bs = -1e9;
    for (const c of w.airTracks[s.side].values()) {
      const o = w.air(c.uid); if (!c.live || !o || !mayShoot(w, s, bi, o) || w.t - c.firstT < 6 || o.z > mw.ceil) continue;
      const d = Math.hypot(o.x - s.x, o.y - s.y), closing = Math.cos(wrap(bearing(o.x, o.y, s.x, s.y) - o.hdg)); if (d < mw.min || d > mw.range * (closing > 0 ? 1.15 : 0.55) || !inView(s, mw, o, d)) continue;
      if (!guided.has(o.uid) && guided.size >= chan) continue;
      const msl = o.kind === 'msl', have = inFlight(w, s.side, o.uid, true); if (have >= (msl ? 2 : o.hp > 1.4 ? 2 : 1)) continue;
      const v = (msl ? 2.5 : 1) - (d / Math.max(120, o.v)) / 60 + closing * 0.8 - have * 0.7 + (s.airPick === o.uid ? 3 : 0); if (v > bs) { bs = v; best = o.uid; }
    }
    if (best >= 0) { b.airId = best; b.targetId = -1; b.salvo = 1; } else pinch(w, s, bi, mw);
  });
}

/** With nothing in the air and no anti-ship missiles left, a ship may send anti-aircraft missiles at an enemy in sight, but keeps half of them. */
function pinch(w: World, s: Ship, bi: number, mw: Missile) {
  const b = s.bats[bi], reach = surfaceReach(mw); b.targetId = -1; b.aim = null; if (!reach || /* a target of a test drive only defends itself */ s.target || s.tight || s.cls.mounts.some((d, i) => { const q = WEAPONS[d.w]; return q.kind === 'msl' && q.role === 'ssm' && s.mounts[i].hp > 0 && s.mounts[i].ammo > 0; }) || [...w.airTracks[s.side].values()].some((c) => { const o = w.air(c.uid); return c.live && o && o.side !== s.side; })) return;
  const left = s.cls.batteries[bi].mounts.reduce((a, i) => a + s.mounts[i].ammo, 0), all = s.cls.batteries[bi].mounts.reduce((a, i) => a + (s.cls.mounts[i].rounds ?? mw.rounds), 0); if (left <= all / 2) return; let best = -1, bd = Math.min(reach, 30000);
  for (const c of w.contacts[s.side].values()) { const o = w.ships[c.id]; if (o.sunk || o.out || o.depth > 1 || (!s.ai && c.id !== s.targetId) || !knows(s, c) || w.t - c.t > 25 || w.t - c.firstT < 15 || o.cls.full < 150 || inFlight(w, s.side, o.id, false, c.x, c.y) >= 2) continue; const d = Math.hypot(c.x - s.x, c.y - s.y); if (d > mw.min && d < bd) { bd = d; best = c.id; } }
  if (best >= 0) { b.targetId = best; b.salvo = 1; }
}

/** Anti-ship missiles under automatic control: enough to saturate the target, no more. */
export function autoSsm(w: World, s: Ship, bi: number, mw: Missile) {
  const b = s.bats[bi], sub = mw.role === 'asw'; if (mw.ballistic || (mw.only && b.ammo !== mw.only)) { b.targetId = -1; b.salvo = 0; return; } let best = -1, bs = -1e9;
  for (const c of w.contacts[s.side].values()) {
    const o = w.ships[c.id]; if (o.sunk || o.out || (!s.ai && c.id !== s.targetId) || !knows(s, c) || w.t - c.t > (sub ? 25 : 60) || (sub ? o.depth < 2 : o.depth > 2)) continue;
    if (!sub && (c.firstT > w.t - 15 || o.cls.full < 150)) continue;
    const d = Math.hypot(c.x - s.x, c.y - s.y); if (d > mw.engage || d < mw.min) continue;
    // Nuclear shots go one at a time and never near a friend.
    if (b.ammo === 'N' && mw.nuke && w.ships.some((q) => q.side === s.side && !q.sunk && Math.hypot(q.x - c.x, q.y - c.y) < 2600 * Math.cbrt(mw.nuke!))) continue;
    const need = b.ammo === 'N' && mw.nuke ? (sub ? 1 : 3) : sub ? 2 : Math.ceil(o.maxHp / missilePoints(mw.warhead) * 0.55 + (o.cls.defense ?? 0)), have = sub ? w.torps.filter((q) => q.w.id === mw.payload && Math.hypot(q.x - c.x, q.y - c.y) < 3000).length + inFlight(w, s.side, o.id, false) : inFlight(w, s.side, o.id, false, c.x, c.y);
    if (have >= need) continue; const v = (c.id === s.targetId ? 0.5 : 0) + o.cls.full / 60000 - d / mw.range + (o.hp / o.maxHp < 0.3 ? -0.6 : 0); if (v > bs) { bs = v; best = c.id; }
  }
  b.targetId = best; b.aim = null; b.salvo = best >= 0 ? 1 : 0;
}

function seekShip(w: World, m: MslRun): Ship | null {
  let best: Ship | null = null, bs = 0;
  for (const s of w.ships) {
    if (s.sunk || s.side === m.side || s.depth > 1.5) continue; const d = Math.hypot(s.x - m.x, s.y - m.y); if (d > m.w.seek || d > radarHorizon(m.z) + radarHorizon(s.cls.top)) continue;
    if (m.w.role === 'arm' && !radarUp(s)) continue; const off = Math.abs(wrap(bearing(m.x, m.y, s.x, s.y) - m.hdg)); if (off > 0.75) continue;
    // Expected target first, otherwise the biggest echo near the middle of the scan.
    const v = (s.id === m.tgt ? 2 : 1) * Math.pow(s.cls.full / 5000, 0.35) * (1 - off * 0.7) * (0.8 + 0.4 * w.rng.next()); if (v > bs) { bs = v; best = s; }
  }
  // Chaff laid before the seeker woke up can pull it away from the ship altogether.
  if (m.w.role === 'ssm') { const c = seduced(w, m, bs); if (c) { m.tx = c.x; m.ty = c.y; return null; } }
  return best;
}

/** From the hatch or the torpedo tube to the surface, and a little way into the air before the rocket lights. */
function rise(w: World, m: MslRun) {
  m.t += DT; const wet = m.z < 0;
  if (wet) { m.vz = approach(m.vz, m.swim === 'hatch' ? 21 : m.swim === 'burn' ? 24 : 11, (m.swim === 'burn' ? 14 : 8) * DT); m.v = approach(m.v, m.swim === 'hatch' ? 1 : m.swim === 'burn' ? 30 : 12, 12 * DT); } else m.vz -= 9.81 * DT;
  m.z += m.vz * DT; m.x += Math.sin(m.hdg) * m.v * DT; m.y += Math.cos(m.hdg) * m.v * DT;
  if (wet && m.z >= 0) { w.events.push({ k: 'breach', x: m.x, y: m.y, len: m.w.len }); m.vz = Math.max(m.vz, 13); }
  if (m.z < 0 || (m.swim !== 'burn' && m.vz > 5)) return;
  m.swim = undefined; m.t = 0; m.v = Math.max(m.v, 20); w.events.push({ k: 'mlaunch', x: m.x, y: m.y, dir: m.hdg, len: m.w.len, ship: m.from, vls: true, sub: false });
}
/** Up out of the air and down on the place it was sent to. The warheads of one missile fall round it. */
function arc(w: World, m: MslRun) {
  const q = m.w, d = Math.hypot(m.tx - m.x, m.ty - m.y), all = m.run + d, p = m.run / Math.max(1, all), top = Math.min(all * 0.24, 700000); m.t += DT; m.v = approach(m.v, q.speed, 45 * DT);
  const step = Math.min(d, m.v * DT * clamp(m.t / 30, 0.03, 1)), P = Math.min(1, (m.run + step) / Math.max(1, all)), z = Math.max(m.t < 30 ? m.z + m.v * DT * 0.9 : 0, 4 * top * P * (1 - P)); m.vz = (z - m.z) / DT; m.z = p > 0.6 ? 4 * top * P * (1 - P) : z; m.hdg = bearing(m.x, m.y, m.tx, m.ty); m.x += Math.sin(m.hdg) * step; m.y += Math.cos(m.hdg) * step; m.run += step;
  if (d - step > 1) return; m.dead = true; const { rv, cep } = q.ballistic!;
  if (!m.nuke) { w.events.push({ k: 'explode', x: m.x, y: m.y, size: 3, ship: m.from }); return; }
  for (let i = 0; i < rv; i++) { const a = (i / rv) * 6.283, r = rv > 1 ? 900 * Math.cbrt(q.nuke! / 10) * 0.55 : 0; blast(w, m.tx + Math.cos(a) * r + w.rng.gauss() * cep * 0.85, m.ty + Math.sin(a) * r + w.rng.gauss() * cep * 0.85, 200, q.nuke!, m.from); }
}

export function moveMissiles(w: World) {
  for (const m of w.missiles) {
    if (m.dead) continue; if (m.swim) { rise(w, m); continue; } if (m.w.ballistic) { arc(w, m); continue; } if (m.past !== undefined && w.t - m.past > 40) { m.dead = true; w.events.push({ k: 'splash', x: m.x, y: m.y, cal: 380, from: m.from }); continue; } const q = m.w; m.t += DT; const dash = !!q.sprint && m.phase === 'term', accel = m.air || dash ? 220 : q.speed > 1500 ? 160 : 90, low = dash ? q.sprint! : m.z < 200 && q.slow ? q.slow : q.speed; m.v = approach(m.v, low, accel * DT); const step = m.v * DT; m.run += step;
    if (m.run > q.range * 1.15 || m.t > 2600) { m.dead = true; continue; }
    if (m.air) { flyAt(w, m, step); continue; }
    // Without its controller, or with smoke in the way, a radio-guided bomb just falls into the sea.
    if (q.command) { const p = w.planes.find((o) => o.uid === m.ctl), s = w.ships[m.tgt]; if (!p || p.dead || Math.hypot(p.x - m.x, p.y - m.y) > q.range * 2.2 || smokeBetween(w, p.x, p.y, s.x, s.y) > 1 || m.t > 90) { m.dead = true; w.events.push({ k: 'splash', x: m.x, y: m.y, cal: 380, from: m.from }); continue; } }
    const d = Math.hypot(m.tx - m.x, m.ty - m.y); let hdg = bearing(m.x, m.y, m.tx, m.ty), z = q.alt;
    if (m.phase === 'boost') { z = Math.max(q.alt, 120); if (m.t > 5) m.phase = 'cruise'; }
    if (q.role === 'asw') { if (d < step * 1.5) { drop(w, m); m.dead = true; continue; } }
    else if (m.land) { if (d < 1500) z = Math.max(4, d * 0.09); if (d < step * 1.5) { m.dead = true; if (m.nuke) blast(w, m.tx, m.ty, 0, q.nuke!, m.from); else strikeHit(w, m.tx, m.ty, q); continue; } }
    else if (m.phase === 'cruise' && d < (q.alt > 5000 ? 60000 : q.seek * 1.15)) m.phase = 'search';
    const way = q.command || q.role === 'asw' ? 'skim' : approachOf(q);
    if (m.phase === 'search') { z = way === 'hilo' ? Math.max(q.term, 120) : q.alt; if (d < step * 2) { m.tx = m.x + Math.sin(m.hdg) * 30000; m.ty = m.y + Math.cos(m.hdg) * 30000; } if (w.tick % 5 === 0) { const s = seekShip(w, m); if (s) { m.phase = 'term'; m.tgt = s.id; m.nextJam = w.t + 2; } } }
    if (m.phase === 'term') {
      const s = w.ships[m.tgt]; z = way === 'dive' ? q.alt : q.command ? Math.max(q.term, (Math.hypot(s.x - m.x, s.y - m.y) - 150) * (q.alt / q.range)) : q.term;
      if (s.sunk || s.depth > 1.5) { m.phase = 'search'; m.tx = m.x + Math.sin(m.hdg) * 20000; m.ty = m.y + Math.cos(m.hdg) * 20000; }
      else {
        const R = Math.hypot(s.x - m.x, s.y - m.y), tof = R / m.v; if (q.role === 'arm' && !radarUp(s)) { /* the set it was homing on is silent: it goes on to where it last heard it, and an early one loses its way */ if (!m.deaf) { m.deaf = true; const e = q.id === 'agm45' ? 260 : 45; m.tx = s.x + w.rng.gauss() * e; m.ty = s.y + w.rng.gauss() * e; } } else if (m.fooled <= w.t) { m.deaf = false; m.tx = s.x + Math.sin(s.hdg) * s.spd * tof; m.ty = s.y + Math.cos(s.hdg) * s.spd * tof; if (q.command) { m.tx += m.ex!; m.ty += m.ey!; } }
        hdg = bearing(m.x, m.y, m.tx, m.ty);
        if (w.t > m.nextJam && m.fooled <= w.t && q.role === 'ssm') { m.nextJam = w.t + 7; defend(w, s, m); }
        if (R < s.cls.L + step * 2) { for (let k = 1; k <= 12; k++) { const x = m.x + Math.sin(m.hdg) * step * k / 12, y = m.y + Math.cos(m.hdg) * step * k / 12, l = w.local(s, x, y); if (Math.abs(l.x) < s.cls.L / 2 && Math.abs(l.y) <= hullAt(s.cls, l.x).hb + 0.5) { m.dead = true; if (m.nuke) blast(w, x, y, 0, q.nuke!, m.from); else w.credit(m.from, s, () => missileHit(w, s, q, l.x, l.y, wrap(m.hdg - s.hdg)), q.id); break; } } if (m.dead) continue; if (q.command && Math.hypot(m.tx - m.x, m.ty - m.y) < step * 1.5) { m.dead = true; w.events.push({ k: 'splash', x: m.x, y: m.y, cal: 380, from: m.from }); continue; } if (m.nuke && R < 350) { m.dead = true; blast(w, m.x, m.y, 30, q.nuke!, m.from); continue; } }
      }
    }
    // What lies behind it is out of sight for good: it flies on, looks ahead for something else, and comes down.
    if (q.role !== 'asw' && !q.command && (m.phase === 'search' || m.phase === 'term')) { const off = Math.abs(wrap(hdg - m.hdg)); if (off < 0.5 || m.t > 60) m.on = true; if (m.on && off > 1.05) { m.past ??= w.t; m.fooled = 0; m.phase = 'search'; m.tx = m.x + Math.sin(m.hdg) * 40000; m.ty = m.y + Math.cos(m.hdg) * 40000; hdg = m.hdg; } }
    // The last of it: a steep dive, a climb and a dive, or straight down at the ship from wherever it flies.
    let dive = 0; if (m.phase === 'term' && way !== 'skim' && way !== 'hilo' && !m.past) { const s = w.ships[m.tgt], R = Math.max(1, Math.hypot(m.tx - m.x, m.ty - m.y) - s.cls.L * 0.2), deck = Math.min(8, q.term + 3); if (way === 'pop' && !m.up && R < POPUP.from && R > 1500) m.up = true; if (way === 'pop' && m.up && !m.down) z = POPUP.top; if ((way !== 'pop' || m.up) && (m.down || R * slopeOf(way) < m.z)) { m.down = true; dive = ((m.z - deck) / R) * m.v; } }
    const turn = (m.phase === 'boost' && m.t < 1.5 ? 0.05 : m.phase === 'term' ? 0.35 : 0.22) * DT * 1.6; m.hdg = wrap(m.hdg + clamp(wrap(hdg - m.hdg), -turn, turn));
    m.vz = dive ? -Math.min(dive, m.v * 0.95) : clamp((z - m.z) * 0.6, -m.v * 0.5, m.v * 0.6); m.z += m.vz * DT; m.x += Math.sin(m.hdg) * step; m.y += Math.cos(m.hdg) * step;
  }
  w.missiles = w.missiles.filter((m) => !m.dead);
}

/** Chaff and jamming. A decoyed missile chases the cloud, then may look again. */
function defend(w: World, s: Ship, m: MslRun) {
  if (!s.cls.ecm) return; if (w.t - s.chaffT > 12) fireChaff(w, s); const cover = Math.min(1, w.clouds.reduce((a, c) => a + (c.side === s.side && Math.hypot(c.x - s.x, c.y - s.y) < 1500 ? cloudEcho(w, c) + 0.25 : 0), 0)), jam = jamming(w, s) ? 0.3 : 0;
  if (w.rng.chance(clamp(s.cls.ecm * (0.75 * cover + jam) * (radarUp(s) ? 1 : 0.85), 0, 0.7))) { const a = w.rng.range(0, 6.28), d = w.rng.range(250, 600) + s.cls.L; m.tx = s.x + Math.sin(a) * d; m.ty = s.y + Math.cos(a) * d; m.fooled = w.t + 60; w.msg(s.side, `${s.name}: missile decoyed`, 1); }
}

/** Seconds until a missile at this speed can be where its target will be then. */
function meet(o: AirObj, m: MslRun) {
  const v = Math.max(100, m.v), x = o.x - m.x, y = o.y - m.y, z = o.z - m.z, vx = Math.sin(o.hdg) * o.v, vy = Math.cos(o.hdg) * o.v, A = vx * vx + vy * vy - v * v, B = 2 * (x * vx + y * vy), C = x * x + y * y + z * z, D = B * B - 4 * A * C, d = Math.sqrt(C);
  if (Math.abs(A) < 1) return B < 0 ? -C / B : d / v; if (D < 0) return d / (v + o.v); const q = Math.sqrt(D), a = (-B - q) / (2 * A), b = (-B + q) / (2 * A), l = Math.min(a, b), h = Math.max(a, b); return l > 0 ? l : h > 0 ? h : d / (v + o.v);
}
function flyAt(w: World, m: MslRun, step: number) {
  const o = w.air(m.tgt); if (!o || o.dead) { m.dead = true; if (m.z > 0) w.events.push({ k: 'flak', x: m.x, y: m.y, z: m.z, size: 0.5 }); return; }
  const d = Math.hypot(o.x - m.x, o.y - m.y, o.z - m.z), t = meet(o, m), px = o.x + Math.sin(o.hdg) * o.v * t, py = o.y + Math.cos(o.hdg) * o.v * t, L = Math.hypot(px - m.x, py - m.y, o.z - m.z) || 1, k = Math.min(1, step / L);
  m.hdg = bearing(m.x, m.y, px, py); m.x += (px - m.x) * k; m.y += (py - m.y) * k; m.vz = ((o.z - m.z) * k) / DT; m.z += (o.z - m.z) * k;
  const gap = Math.hypot(o.x - m.x, o.y - m.y, o.z - m.z); if (o.kind === 'plane') guard(w, m, o as Plane, gap); if (gap > (m.v + o.v) * DT * 1.05) return;
  m.dead = true; let pk = m.w.pk; if (o.z < 30) pk *= 0.72; if (o.v > 550) pk *= 0.7; if (o.v > 1500) pk *= 0.55; if (o.kind === 'plane') { pk *= o.v > 200 ? 0.85 : 1; pk *= (1 - escortJam(w, o)) * (1 - (m.spoil ?? 0)); }
  if (m.nuke) { blast(w, m.x, m.y, m.z, m.w.nuke!, m.from); return; } const hit = w.rng.chance(pk); w.events.push({ k: 'flak', x: m.x, y: m.y, z: m.z, size: 1.6 }); if (hit) { struck(w.ships[m.from], m.w.id, -1); hurtAir(w, o, 2, m.from); }
}
const escortJam = (w: World, o: AirObj) => w.planes.reduce((a, p) => (p.side === o.side && p.type.jam && Math.hypot(p.x - o.x, p.y - o.y) < 60000 ? Math.max(a, p.type.jam) : a), 0);

export function hurtAir(w: World, o: AirObj, dmg: number, from: number) {
  if (o.dead) return; o.hp -= dmg; if (o.hp > 0) return; o.dead = true; w.events.push({ k: 'airkill', x: o.x, y: o.y, z: o.z, hdg: o.hdg, v: o.v, plane: o.kind === 'plane', type: o.kind === 'plane' ? (o as Plane).type.id : '' });
  const s = w.ships[from]; if (s) s.airKills++;
  // A missile broken up close aboard still showers its target with wreckage and burning fuel.
  if (o.kind === 'msl' && !(o as MslRun).air) { const m = o as MslRun, t = m.phase === 'term' && m.tgt >= 0 ? w.ships[m.tgt] : null; if (t && !t.sunk && Math.hypot(t.x - o.x, t.y - o.y) < 450 && w.rng.chance(o.v > 500 ? 0.45 : 0.2)) { t.hp -= t.maxHp * 0.02 * clamp((m.w.warhead / t.cls.full) * 12, 0.2, 2); { const l = w.local(t, o.x, o.y); ignite(w, t, l.x, l.y, 0.5, 'open'); } if (w.rng.chance(0.15)) t.radarOk = false; w.msg(t.side, `${t.name}: hit by missile fragments`, 1); } }
  if (o.kind === 'plane') { const p = o as Plane; w.msg(1 - o.side, `${p.type.name.replace(/^\S+ /, '')} shot down`, 1); w.msg(o.side, `${p.type.name.replace(/^\S+ /, '')} lost`, 1); } else if ((o as MslRun).w.role === 'ssm') w.msg(1 - o.side, 'Incoming missile destroyed', 1);
}

/** An anti-submarine missile releases its payload over the datum. */
function drop(w: World, m: MslRun) {
  if (m.nuke) return blast(w, m.x, m.y, -90, m.w.nuke!, m.from);
  const t = WEAPONS[m.w.payload ?? 'mk46air']; if (t.kind !== 'torp') return; w.events.push({ k: 'launch', x: m.x, y: m.y });
  w.torps.push({ w: t, from: m.from, x: m.x, y: m.y, hdg: m.hdg, run: 200, aliveT: -4, depth: 40, tgt: -1, spin: w.rng.chance(0.5) ? 1 : -1, as: m.w.id });
}

/** Steer homing torpedoes. Straight runners return at once. */
export function homeTorpedo(w: World, p: World['torps'][number]) {
  const q = p.w; if (!q.homing) return;
  if (p.tgt >= 0) { const s = w.ships[p.tgt]; if (s.sunk || Math.hypot(s.x - p.x, s.y - p.y) > q.acq! * 1.5) p.tgt = -1; }
  if (p.tgt < 0 && w.tick % 5 === 0 && p.run > 150) {
    let bd = q.acq!; for (const s of w.ships) { if (s.sunk || s.side === w.ships[p.from].side || (s.depth > 3 && !q.asw) || (q.homing === 'passive' && s.spd < 3)) continue; const d = Math.hypot(s.x - p.x, s.y - p.y, (s.depth - p.depth) * 2), off = Math.abs(wrap(bearing(p.x, p.y, s.x, s.y) - p.hdg)); if (d < bd && (off < 1 || d < 300)) { bd = d; p.tgt = s.id; } }
    if (p.tgt >= 0) { const s = w.ships[p.tgt]; w.msg(s.side, `${s.name}: torpedo homing on us!`, 2); if (s.decoys > 0) { s.decoys--; if (w.rng.chance(q.homing === 'wake' ? 0.1 : 0.4)) { p.tgt = -1; p.run += 1500; p.hdg += w.rng.range(1.5, 4); w.msg(s.side, `${s.name}: torpedo took the decoy`, 1); } } }
  }
  if (p.tgt < 0) { if (p.spin) p.hdg += p.spin * 0.25 * DT; return; }
  const s = w.ships[p.tgt], d = Math.hypot(s.x - p.x, s.y - p.y), t = d / (q.speed * KTS); p.hdg = wrap(p.hdg + clamp(wrap(bearing(p.x, p.y, s.x + Math.sin(s.hdg) * s.spd * t * 0.8, s.y + Math.cos(s.hdg) * s.spd * t * 0.8) - p.hdg), -0.5 * DT, 0.5 * DT)); p.depth = approach(p.depth, s.depth, 12 * DT);
}
