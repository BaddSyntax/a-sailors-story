import type { Contact, Ship, World } from './world.ts';
import { clamp, DEG, KTS } from './math.ts';
import { WEAPONS } from './weapons.ts';
import { coastWatch } from './airfield.ts';
import type { AirObj, MslRun } from './missiles.ts';
import { starlit } from './undersea.ts';
import { cavNoise, snorting } from './subs.ts';
import { baffled, clearRadar, jamming, linked, towRange } from './ew.ts';

/** Geometric horizon in metres for a height in metres, with normal refraction. */
export const horizon = (h: number) => 3570 * Math.sqrt(Math.max(0, h));
export const radarHorizon = (h: number) => 4120 * Math.sqrt(Math.max(0, h));

/** Radar working and switched on. */
export const radarUp = (s: Ship) => s.radarOk && s.radarOn && !s.sunk;
/** Only the island of a big ship is out of the water: a small target, but her radar works. */
export const islandUp = (s: Ship) => !!s.cls.semi && s.depth > 1 && s.depth < s.cls.top - 8;
/** Range at which a ship's warning receivers pick up another ship's radar: well beyond the range of the radar itself. */
export const esmRange = (w: World, s: Ship, o: Ship) => (s.cls.year < 1950 || s.depth > 1 || o.depth > 1 || !(radarUp(o) || jamming(w, o)) || !(s.cls.ecm || s.cls.maxDepth) ? 0 : 1.2 * (radarHorizon(s.cls.top) + radarHorizon(o.cls.top)));

/** Height above the water of something this high on her: a big ship that dives keeps her island out for a long way, a boat only a mast. */
export const eyeHeight = (s: Ship) => (s.cls.semi ? Math.max(0, s.cls.eye - s.depth) : s.depth > 1 ? (s.depth < 14 ? 1 : 0) : s.cls.eye);
export const topHeight = (s: Ship) => (s.cls.semi ? Math.max(0, s.cls.top - s.depth) : s.depth > 1 ? (s.depth < 14 ? 0.8 : 0) : s.cls.top);

/** Total smoke opacity along a line of sight. */
export function smokeBetween(w: World, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1; let o = 0;
  for (const p of w.smoke) {
    const t = clamp(((p.x - ax) * dx + (p.y - ay) * dy) / L2, 0, 1), d = Math.hypot(ax + dx * t - p.x, ay + dy * t - p.y);
    if (d < p.r) o += p.op * (1 - d / p.r) * 1.2;
  }
  return o;
}

/* Sighting by night after the charts D2 and D5 of Seekrieg 5: how far one ship makes out another depends on the height of the lookout, the size of the target, the clearness of the air and the moon. */
const YD = 0.9144;
/** Size of a target from -1, boats and surfaced submarines, over 1, destroyers, to 4, battleships. */
export const targetSize = (o: Ship) => (o.cls.type === 'SS' || o.depth > 3 || o.cls.full < 500 ? -1 : clamp(Math.log10(o.cls.full / 1500) * 2.45, -1, 4));
/** How clear the air is: 0 haze, 1 very clear, 2 exceptionally clear. */
const clearness = (w: World) => clamp(w.weather.vis >= 24000 ? 1 + (w.weather.vis - 24000) / 16000 : (w.weather.vis - 6000) / 18000, 0, 2);
const between = (k: number, a: number, b: number, c: number) => (k < 1 ? a + (b - a) * k : b + (c - b) * (k - 1));
/** Moonlight that comes through the clouds, 0 to 1. */
export const moonlight = (w: World) => clamp((w.moon * (1 - 0.8 * w.weather.cloud)) / 0.5, 0, 1);
/** How far a searchlight shows a target. */
export const beamReach = (w: World, o: Ship) => { const s = targetSize(o), k = clamp((s + 1) / 5, 0, 1); return between(clearness(w), 1500 + 2500 * k, 2000 + 4000 * k, 3500 + 6500 * k) * YD; };
/** Where the beam of a searchlight ends. */
export function lit(w: World, o: Ship) {
  return w.ships.some((s) => s.lightOn && !s.sunk && s.side !== o.side && s.depth < 1 && s.targetId === o.id && Math.hypot(s.x - o.x, s.y - o.y) < beamReach(w, o));
}
const burning = (o: Ship) => o.fire > 1 || o.out;
/** A burning ship or a star shell beyond the target shows it as a black shape. */
const behind = (s: Ship, o: Ship, x: number, y: number) => { const a = o.x - s.x, b = o.y - s.y, c = x - s.x, d = y - s.y, R = Math.hypot(a, b), Q = Math.hypot(c, d); return Q > R + 300 && Q < R + 9000 && a * c + b * d > R * Q * 0.992; };
/** Range at which a ship is made out in the dark, with three chances in four, m. */
export function nightRange(w: World, s: Ship, o: Ship) {
  const h = Math.sqrt(eyeHeight(s) * 3.28), z = targetSize(o), k = clearness(w), good = 1280 + 547 * h + 380 * z, v = s.spd / KTS, u = o.spd / KTS;
  let r = between(k, good * 0.65, good, 2764 + 862 * h + 780 * z) * YD * (0.6 + 0.4 * moonlight(w)) * (u < 10 ? 0.8 : u > 29 ? 1.2 : 1) * (v < 1 ? 1.4 : v < 15 ? 1.1 : 1) * (s.cls.type === 'AK' ? 0.85 : 1);
  // Japanese lookouts had the best night glasses and the most practice.
  if (s.cls.nation === 'Japan' && s.cls.year < 1950) r *= 1.25;
  if (w.ships.some((q) => q !== o && q !== s && !q.sunk && burning(q) && behind(s, o, q.x, q.y)) || w.stars.some((q) => w.t > q.t0 && w.t < q.until && behind(s, o, q.x, q.y))) r *= 2.5;
  if (w.weather.vis < 6000) r = Math.min(r, w.weather.vis * 0.6); return r;
}
/** Range at which a ship gives itself away in the dark, by its own light or somebody else's, m. */
export function glareRange(w: World, o: Ship) {
  const k = clearness(w); let r = 0; if (w.t - o.lastFired < 12) r = o.cls.mounts.some((m) => { const g = WEAPONS[m.w]; return g.kind === 'gun' && g.cal >= 152; }) ? between(k, 10000, 15000, 22000) : between(k, 8000, 12000, 17500);
  if (burning(o)) r = Math.max(r, between(k, 24000, 33000, 58000)); if (o.lightOn) r = Math.max(r, between(k, 20000, 28000, 50000)); if (starlit(w, o) || lit(w, o)) r = Math.max(r, 16000); return r * YD;
}

export function visualRange(w: World, s: Ship, o: Ship) {
  const eye = eyeHeight(s), top = topHeight(o);
  if (!eye || !top) return 0;
  const geo = horizon(eye) + horizon(top);
  if (o.depth > 1 && islandUp(o)) return Math.min(geo, w.weather.vis * 0.35 * Math.max(0.1, w.light));
  if (o.depth > 1) return Math.min(geo, (snorting(o) ? 3000 : 1700) * w.light * Math.max(0.15, 1 - w.weather.wind * 0.12)); // a periscope and its feather, or a snorkel and its exhaust
  const size = Math.sqrt(o.cls.L / 250), day = w.weather.vis * Math.sqrt(size) * (o.cls.type === 'SS' ? 0.6 : 1), dusk = clamp((w.light - 0.27) / 0.6, 0, 1); if (dusk >= 1) return Math.min(geo, day);
  const dark = Math.min(day, nightRange(w, s, o)); return Math.min(geo, Math.max(dark + (day - dark) * dusk * dusk, Math.min(glareRange(w, o), w.weather.vis * 1.4)));
}
/** Luck of the lookouts after chart D4: some see farther than the chart says for a couple of minutes, others are late. Whoever has the target already keeps it a little longer. */
function luck(w: World, s: Ship, o: Ship, has: boolean) {
  if (w.light > 0.6) return 1; const n = Math.floor(w.t / 120), x = Math.sin((s.id + 1) * 12.9898 + (o.id + 1) * 78.233 + n * 37.719 + w.hour0 * 4.17) * 43758.5453, u = x - Math.floor(x), k = u < 0.1 ? 1.6 : u < 0.4 ? 1.35 : u < 0.75 ? 1.1 : u < 0.95 ? 0.85 : 0.6; return has ? Math.max(1.15, k) : k;
}
/** Gun radar that can lay the guns on a target nobody sees. */
const blindFire = (s: Ship) => radarUp(s) && s.cls.radar.some((r) => r.fc);
/** May this ship's guns open up on a contact? Until the fifties she has to see it herself, or have it on her own gun radar: a report from another ship is not enough. */
export const sighted = (w: World, s: Ship, c: Contact) => s.cls.year >= 1950 || w.t - (c.eyes[s.id] ?? -999) < 20;

export function radarRange(w: World, s: Ship, o: Ship) {
  if (!radarUp(s) || (s.depth > 1 && !islandUp(s)) || (o.depth > 1 && !snorting(o) && !islandUp(o))) return 0;
  if (o.depth > 1 && !islandUp(o)) return s.cls.year < 1943 ? 0 : (s.cls.year > 1950 ? 9000 : 3500) * clamp(1.2 - w.weather.wind * 0.18, 0, 1); // the head of a snorkel, lost among the waves in any sea
  let best = 0; const jam = s.cls.year > 1950 ? clearRadar(w, s.side, s.x, s.y) : 1;
  for (const r of s.cls.radar) {
    const clutter = 1 - w.weather.rain * 0.2 - Math.max(0, w.weather.wind - 4) * (o.cls.full < 5000 ? 0.06 : 0.015);
    best = Math.max(best, Math.min(r.range * 1000 * clamp(Math.pow((islandUp(o) ? 1500 : o.cls.full) / 45000, 0.22), 0.25, 1.05) * clutter * jam, radarHorizon(Math.max(1, r.h - s.depth)) + radarHorizon(topHeight(o))));
  }
  return best;
}

export function sonarRange(w: World, s: Ship, o: Ship) {
  const n = s.cls.sonar; if (!n) return 0;
  if (s.cls.year > 1950 || o.cls.year > 1950) return modernSonar(w, s, o);
  const own = s.spd / KTS, layer = Math.abs(s.depth - o.depth) > 70 && Math.min(s.depth, o.depth) < 60 ? 0.6 : 1, sea = 1 - w.weather.wind * 0.05;
  let r = 0;
  if (n.active && o.depth > 2) r = n.active * clamp(1.6 - own / 18, 0, 1) * layer * sea;
  if (n.passive) r = Math.max(r, n.passive * clamp(1.15 - own / (s.cls.type === 'SS' ? 9 : 16), 0, 1) * layer * sea * clamp(Math.max((o.spd / KTS) / (o.depth > 2 ? 22 : 14), snorting(o) ? 0.8 : 0) * cavNoise(o), 0, 1.3) * (snorting(s) ? 0.4 : 1));
  return r;
}

/** Radiated noise relative to a merchant ship at 15 knots. */
export const shipNoise = (o: Ship) => { const v = o.spd / KTS; return (o.cls.noise ?? 1) * (o.cls.maxDepth ? (0.35 + Math.pow(Math.max(0, v - 4) / 12, 1.6) * (o.depth > 150 ? 0.6 : 1)) * cavNoise(o) + (snorting(o) ? 2 : 0) : 0.5 + Math.pow(v / 18, 1.4)); };
function modernSonar(w: World, s: Ship, o: Ship) {
  const n = s.cls.sonar!, own = s.spd / KTS, sub = !!s.cls.maxDepth, layer = Math.abs(s.depth - o.depth) > 60 && Math.min(s.depth, o.depth) < 90 ? (sub && o.depth < 3 ? 0.78 : 0.5) : 1, sea = 1 - w.weather.wind * (sub ? 0.025 : 0.045); let r = 0;
  if (n.active && o.depth > 2 && !sub) r = n.active * clamp(1.5 - own / 24, 0, 1) * layer * sea; if (n.passive) r = Math.max(r, n.passive * (snorting(s) ? 0.4 : 1) * Math.sqrt(shipNoise(o)) * clamp(1.25 - own / (sub ? 18 : 24), 0.05, 1) * layer * sea); if (baffled(s, o.x, o.y)) r = Math.min(r, 1500); return Math.max(r, towRange(s, n.passive, shipNoise(o), sea));
}

export const airHorizon = (h: number, o: AirObj) => radarHorizon(h) + radarHorizon(Math.max(1, o.z));
const airRadar = (s: Ship) => s.cls.airR ?? (s.cls.radar.length ? ({ USA: s.cls.full > 6000 ? 130 : 75, Britain: 90, Germany: 25, Japan: 30, USSR: 100, Russia: 200, China: 250, Netherlands: 200 } as Record<string, number>)[s.cls.nation] ?? (s.cls.year > 1955 ? 180 : 60) : 0);
/** One warning per raid, with a bearing from the nearest ship. */
function vampire(w: World, side: number, o: AirObj) {
  const n = w.ships.filter((s) => s.side === side && !s.sunk).sort((a, b) => Math.hypot(a.x - o.x, a.y - o.y) - Math.hypot(b.x - o.x, b.y - o.y))[0]; if (!n || w.t - w.vampT[side] < 25) return; w.vampT[side] = w.t;
  const b = Math.round(((Math.atan2(o.x - n.x, o.y - n.y) / DEG + 360) % 360)) % 360; w.msg(side, `VAMPIRE! Missiles inbound, bearing ${String(b).padStart(3, '0')}, ${Math.round(Math.hypot(o.x - n.x, o.y - n.y) / 1000)} km`, 2);
}
/** Aircraft and missiles each side can see. Tracks are shared by every ship and aircraft on the side. */
function updateAir(w: World) {
  const all: AirObj[] = [...w.planes, ...w.missiles];
  for (const side of [0, 1]) {
    const jam = w.ships.map((s) => (s.side === side && s.cls.year > 1950 ? clearRadar(w, side, s.x, s.y) : 1));
    const map = w.airTracks[side]; for (const c of map.values()) c.live = false;
    for (const o of all) {
      if (o.side === side || o.dead || o.z < 0) continue; let src: 'visual' | 'radar' | null = null; const big = Math.pow(o.rcs / 3, 0.25), vis = Math.min(w.weather.vis, 18000 * Math.pow(o.rcs / 8, 0.3)) * Math.max(0.06, w.light);
      for (const s of w.ships) { if (s.side !== side || s.sunk || (s.depth > 1 && !islandUp(s))) continue; const d = Math.hypot(o.x - s.x, o.y - s.y); if (d < vis && d < horizon(eyeHeight(s)) + horizon(Math.max(1, o.z))) { src = 'visual'; break; } if (radarUp(s) && d < airRadar(s) * 1000 * big * (o.kind === 'plane' ? jam[s.id] : 1) && d < airHorizon(topHeight(s), o)) src = 'radar'; }
      if (!src) for (const p of w.planes) { if (p.side !== side || p.dead || p.z < 0) continue; const d = Math.hypot(o.x - p.x, o.y - p.y); if (d < Math.min(vis, 9000)) { src = 'visual'; break; } if (p.type.radar && (p.type.job === 'Airborne early warning' || p.type.job.includes('ighter')) && d < p.type.radar * big * (o.z < 200 ? 0.6 : 1) && d < airHorizon(p.z, o)) { src = 'radar'; break; } }
      if (!src && w.strip?.side === side) { const d = Math.hypot(o.x - w.strip.x, o.y - w.strip.y); if (d < vis || (w.strip.flag.year >= 1942 && d < Math.min(120000, airHorizon(45, o)))) src = d < vis ? 'visual' : 'radar'; }
      const old = map.get(o.uid); if (!src) { if (old && w.t - old.t > 20) map.delete(o.uid); continue; } if (!old && o.kind === 'msl' && w.t > 1 && (o as MslRun).w.role !== 'sam' && (o as MslRun).w.role !== 'aam') vampire(w, side, o); map.set(o.uid, { uid: o.uid, t: w.t, firstT: old?.firstT ?? w.t, src, live: true });
    }
    for (const id of map.keys()) if (!w.air(id)) map.delete(id);
  }
}
/** Range at which an aircraft finds a ship, by eye or by radar. */
function planeSees(w: World, p: World['planes'][number], o: Ship): 'visual' | 'radar' | null {
  const d = Math.hypot(o.x - p.x, o.y - p.y), size = Math.sqrt(o.cls.L / 250), low = Math.max(20, p.z); if (islandUp(o)) return d < Math.min(horizon(low) + horizon(topHeight(o)), w.weather.vis * 0.7 * Math.max(0.08, w.light)) ? 'visual' : p.type.radar && d < Math.min(p.type.radar * 0.5, horizon(low) + horizon(topHeight(o))) ? 'radar' : null; if (o.depth > 14) return null;
  if (o.depth > 1) return d < (snorting(o) ? 4000 : 1800) * w.light && p.z < 1500 ? 'visual' : snorting(o) && p.type.radar && d < Math.min(p.type.radar * 0.1, 12000) * clamp(1.2 - w.weather.wind * 0.18, 0, 1) ? 'radar' : null; if (d > horizon(low) + horizon(o.cls.top)) return null;
  if (d < Math.min(w.weather.vis, 34000 * size) * Math.max(0.08, Math.pow(w.light, 0.8)) * (w.weather.cloud > 0.8 && p.z > 2000 ? 0.7 : 1)) return 'visual'; return p.type.radar && d < p.type.radar * clamp(Math.pow(o.cls.full / 8000, 0.25), 0.2, 1.3) ? 'radar' : null;
}

/** Whether an aircraft's radar shows a ship. */
export function planeRadar(w: World, p: World['planes'][number], o: Ship) {
  const d = Math.hypot(o.x - p.x, o.y - p.y); return !!p.type.radar && o.depth < 1 && !o.sunk && d < horizon(Math.max(20, p.z)) + horizon(o.cls.top) && d < p.type.radar * clamp(Math.pow(o.cls.full / 8000, 0.25), 0.2, 1.3);
}
/** How far a dipping sonar hears a boat. */
export const dipRange = (p: World['planes'][number], o: Ship) => (p.type.sonar ?? 0) * Math.min(1, 0.6 + shipNoise(o));

export function updateContacts(w: World) {
  updateAir(w);
  for (const side of [0, 1]) {
    const map = w.contacts[side];
    for (const c of map.values()) c.live = false;
    for (const o of w.ships) {
      if (o.side === side) continue;
      if (o.sunk) { map.delete(o.id); continue; }
      const had = map.get(o.id), eyes: Record<number, number> = had?.eyes ?? {}; let src: Contact['src'] | null = null, err = 1e9; const own: number[] = []; let link = false;
      for (const s of w.ships) {
        if (s.side !== side || s.sunk) continue;
        const d = Math.hypot(o.x - s.x, o.y - s.y);
        const see = d < visualRange(w, s, o) * (o.depth > 1 ? 1 : luck(w, s, o, w.t - (eyes[s.id] ?? -999) < 5)) && smokeBetween(w, s.x, s.y, o.x, o.y) < 1.3;
        let got = see; if (see) { eyes[s.id] = w.t; src = 'visual'; err = Math.min(err, d * 0.004); }
        if (d < radarRange(w, s, o)) { if (src !== 'visual') src = 'radar'; err = Math.min(err, d * 0.0025 + 15); got = true; if (blindFire(s)) eyes[s.id] = w.t; }
        if (!got && d < sonarRange(w, s, o)) { got = true; src ??= 'sonar'; if (src === 'sonar') err = Math.min(err, s.cls.sonar!.active && o.depth > 2 ? 12 + d * 0.02 : d * (s.cls.year > 1950 ? 0.05 : 0.09)); }
        if (got) { own.push(s.id); link ||= linked(s); }
      }
      if (w.strip?.side === side && o.depth < 1 && !src) { const q = coastWatch(w, w.strip, o.x, o.y, o.cls.top); if (q) { src = q; err = 150; link = true; } }
      if (!src) for (const s of w.ships) { if (s.side !== side || s.sunk) continue; const d = Math.hypot(o.x - s.x, o.y - s.y); if (d < esmRange(w, s, o)) { own.push(s.id); link ||= linked(s); src = 'esm'; err = Math.min(err, 300 + d * 0.05); } }
      for (const p of w.planes) {
        if (p.side !== side || p.dead || p.z < 0) continue; const d = Math.hypot(o.x - p.x, o.y - p.y); const q = planeSees(w, p, o); if (q) { link = true; if (q === 'visual' && p.flight.home >= 0) eyes[p.flight.home] = w.t; if (src !== 'visual') src = q; if (err > 1000) err = 1e9; err = Math.min(err, q === 'visual' ? d * 0.006 + 20 : d * 0.004 + 60); if (q === 'visual' && err < 60) break; continue; }
        if (p.dip && p.type.sonar && o.depth > 2 && d < dipRange(p, o)) { link = true; src ??= 'sonar'; err = Math.min(err, 40 + d * 0.02); }
      }
      if (o.depth > 2) for (const b of w.buoys) { const d = Math.hypot(o.x - b.x, o.y - b.y); if (b.side === side && w.t - b.t0 > 20 && d < b.range * Math.min(1.4, Math.sqrt(shipNoise(o)) + 0.25)) { b.heard = { id: o.id, t: w.t, d }; if (src && src !== 'sonar') continue; link = true; src = 'sonar'; err = Math.min(err, 80 + d * 0.04); } }
      if (!src) { const old = map.get(o.id); if (old && w.t - old.t > (w.ships.some((s) => s.side === side && s.deck && !s.deck.spec.small && !s.sunk) ? 3600 : 900)) map.delete(o.id); continue; }
      const old = map.get(o.id), k = old && w.t - old.t < 5 ? 0.25 : 1;
      const vx = Math.sin(o.hdg) * o.spd, vy = Math.cos(o.hdg) * o.spd, noise = err * 0.35;
      if (!old) w.events.push({ k: 'msg', side, level: 1, text: `${src === 'visual' ? 'Lookouts' : src === 'radar' ? 'Radar' : src === 'esm' ? 'Radar warning' : 'Sonar'}: new contact${src === 'visual' ? `, ${o.cls.cls}` : ''}` });
      map.set(o.id, {
        id: o.id, x: o.x + w.rng.gauss() * noise * (src === 'visual' ? 0 : 1), y: o.y + w.rng.gauss() * noise * (src === 'visual' ? 0 : 1),
        vx: old ? old.vx + (vx - old.vx) * k * 0.4 : vx * 0.6, vy: old ? old.vy + (vy - old.vy) * k * 0.4 : vy * 0.6, err, t: w.t, src, live: true, firstT: old?.firstT ?? w.t, own, eyes, linked: link,
      });
    }
  }
}
