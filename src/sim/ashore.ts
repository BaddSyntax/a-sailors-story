import { chuteStep, dropTick, falling, paraWing, sendPara, type Chute, type Para } from './airborne.ts';
import { newPlane } from './support.ts';
import type { Craft, CraftDef, Zone } from './landing.ts';
import type { Shell, Ship, World } from './world.ts';
import type { Flight, Plane } from './air.ts';
import type { Gun, Missile } from './weapons.ts';
import { WEAPONS } from './weapons.ts';
import { BOMBS, PLANES } from './planedefs.ts';
import { PACE, ramped } from './boarding.ts';
import { CRAFT, clearOf, fromShore, landTroops, seaLimit, settled, shoreAt, sunken, toShore } from './landing.ts';
import { launch } from './air.ts';
import { hurtAir } from './missiles.ts';
import { parked, siegeStaff, stripHit } from './airfield.ts';
import { bearing, clamp, DEG, wrap } from './math.ts';

/* The fight for an island: who holds what, how the troops go forward, and the fire they call for.
   Men are counted as fractions so that losses add up; what is shown is rounded. */

export type SiteKind = 'trench' | 'bunker' | 'mortar' | 'gun' | 'aa' | 'hq';
interface Post { name: string; men: number; /** share of a blast or of rifle fire that gets through */ hard: number; range: number; /** seconds between shots, 0 for steady fire */ every: number; /** men lost a second by a squad in the open, all guns firing */ bite: number }
export const POSTS: Record<SiteKind, Post> = {
  trench: { name: 'Trench line', men: 24, hard: 0.5, range: 430, every: 0, bite: 0.025 },
  bunker: { name: 'Machine-gun bunker', men: 7, hard: 0.24, range: 640, every: 0, bite: 0.031 },
  mortar: { name: 'Mortar pit', men: 10, hard: 0.6, range: 2600, every: 14, bite: 0 },
  gun: { name: 'Field gun', men: 8, hard: 0.42, range: 4200, every: 9, bite: 0 },
  aa: { name: 'Anti-aircraft gun', men: 6, hard: 0.7, range: 2600, every: 4, bite: 0 },
  hq: { name: 'Command post', men: 26, hard: 0.26, range: 450, every: 0, bite: 0.027 },
};
export interface Site { id: number; kind: SiteKind; x: number; y: number; /** the way it looks, compass */ face: number; /** which objective it guards */ goal: number; men: number; men0: number; /** 0 fighting, 1 heads down */ supp: number; next: number; /** last time it was hit */ hitT: number }
/** Things on the island worth destroying that do not shoot back. `r`: radius, m; `hp`: about how many five-inch shells close by. */
export type WorkKind = 'fuel' | 'hangar' | 'tower' | 'radar' | 'depot' | 'barracks';
export const WORKS: Record<WorkKind, { name: string; r: number; hp: number; /** size of the explosion when it goes */ bang: number; gone: string }> = {
  fuel: { name: 'Fuel tank', r: 10, hp: 1.6, bang: 5, gone: 'is burning' }, hangar: { name: 'Hangar', r: 14, hp: 4, bang: 2, gone: 'is wrecked' }, tower: { name: 'Control tower', r: 5, hp: 2.2, bang: 1.5, gone: 'is down' },
  radar: { name: 'Radar station', r: 6, hp: 1.4, bang: 1.5, gone: 'is off the air' }, depot: { name: 'Ammunition depot', r: 9, hp: 4.5, bang: 9, gone: 'has blown up' }, barracks: { name: 'Barracks', r: 12, hp: 2.4, bang: 1.5, gone: 'is wrecked' },
};
export interface Work { id: number; kind: WorkKind; x: number; y: number; /** the way its front looks, compass */ face: number; hp: number; hp0: number; /** when it was destroyed */ t: number }
/** An objective, and the place short of it where the troops line up. */
export interface Goal { name: string; x: number; y: number; ax: number; ay: number; /** direction of the attack */ dir: number; held: boolean }
export interface Squad { uid: number; kind: 'rifle' | 'tank'; x: number; y: number; hdg: number; v: number; men: number; men0: number; supp: number; st: 'move' | 'ready' | 'assault' | 'hold'; slot: number; /** time it came ashore */ t0: number; next: number; fireT: number; /** a machine on legs that came ashore as a craft and fights here: its number, and the share of a blow that gets through its armor */ mech?: number; tough?: number; /** its men are still coming out of an aircraft: the way out, compass, since when, and when the last of them is out */ out?: { x: number; y: number; hdg: number; t0: number; t1: number } }
/** A ship's guns working for the troops. */
export interface Mission { ship: number; x: number; y: number; rounds: number; fired: number; t0: number; bats: { i: number; auto: boolean; ammo: 'AP' | 'HE' | 'N'; last: number }[]; before: number }
export interface Ground { /** parachute troops to be had; not looked up yet when undefined */ para?: Para | null; chutes?: Chute[];
  zone: Zone; /** the side coming ashore */ side: number; sites: Site[]; goals: Goal[]; squads: Squad[]; /** objective being attacked */ cur: number; phase: 'land' | 'gather' | 'assault' | 'won'; t0: number; /** the player has told them to stay where they are */ halt: boolean; /** men lost: the landing force, the garrison */ lost: [number, number];
  /** a practice island: taking it, or failing to, ends nothing */ drill?: boolean; /** no aircraft yet: a depot instead of an airstrip */ /** a beach on the page of a ship: they form up on it and go no farther */ show?: boolean; bare?: boolean; works?: Work[]; missions: Mission[]; pits: { x: number; y: number; r: number }[]; said: number; slots: number;
}
export const SQUAD = 26;
const alive = (g: Ground, i: number) => g.sites.filter((s) => s.goal === i && s.men > 0);
export const strength = (g: Ground) => g.squads.reduce((a, s) => a + s.men, 0);
export const garrison = (g: Ground, goal = -1) => g.sites.reduce((a, s) => a + (goal < 0 || s.goal === goal ? s.men : 0), 0);

/** Lay out the defence of an island for a landing by `z.side`. */
export function newGround(w: World, z: Zone): Ground {
  const R = w.rng, D = z.deep, P = (a: number, inland: number) => fromShore(z, a, -inland), goal = (name: string, a: number, i: number, pa: number, pi: number): Goal => { const p = P(a, i), q = P(pa, pi), dir = bearing(q.x, q.y, p.x, p.y), k = Math.min(640, Math.hypot(p.x - q.x, p.y - q.y) * 0.78); return { name, x: p.x, y: p.y, ax: p.x - Math.sin(dir) * k, ay: p.y - Math.cos(dir) * k, dir, held: false }; };
  const W = z.w, goals = [goal('the beach', 0, 190, 0, 0), goal('the ridge', -W * 0.07, D * 0.33, 0, 190), goal('the airstrip', W * 0.06, D * 0.56, -W * 0.07, D * 0.33), goal('the headquarters', -W * 0.04, D * 0.78, W * 0.06, D * 0.56)];
  const sites: Site[] = [], put = (kind: SiteKind, g: number, a: number, i: number, face = z.hdg + Math.PI) => { const p = P(a + R.gauss() * 14, i + R.gauss() * 9), men = Math.round(POSTS[kind].men * R.range(0.85, 1.12)); sites.push({ id: sites.length, kind, x: p.x, y: p.y, face: wrap(face), goal: g, men, men0: men, supp: 0, next: R.range(2, 14), hitT: -99 }); };
  for (const k of [-0.24, -0.12, 0.01, 0.13, 0.25]) { put('trench', 0, W * k, 205); put('bunker', 0, W * (k + 0.05), 165); } put('gun', 0, -W * 0.17, 330); put('gun', 0, W * 0.18, 330);
  const at = (g: number, l: [SiteKind, number, number][]) => { const q = goals[g], sn = Math.sin(q.dir), cs = Math.cos(q.dir); for (const [kind, fwd, side] of l) { const x = q.x + sn * fwd + cs * side, y = q.y + cs * fwd - sn * side, men = Math.round(POSTS[kind].men * R.range(0.85, 1.12)); sites.push({ id: sites.length, kind, x: x + R.gauss() * 6, y: y + R.gauss() * 6, face: wrap(q.dir + Math.PI), goal: g, men, men0: men, supp: 0, next: R.range(2, 14), hitT: -99 }); } };
  at(1, [['trench', -40, -170], ['trench', -40, 10], ['trench', -30, 190], ['bunker', 0, -90], ['bunker', 0, 110], ['mortar', 190, -60], ['mortar', 200, 60], ['gun', 120, 200], ['aa', 130, -210]]);
  at(2, [['trench', -120, -240], ['trench', -120, 220], ['bunker', -90, -20], ['aa', 60, -330], ['aa', 60, 330], ['mortar', 170, 10]]);
  at(3, [['trench', -90, -130], ['trench', -90, 120], ['bunker', -60, 0], ['bunker', 40, -170], ['hq', 30, 20], ['aa', 90, 160]]);
  return { zone: z, side: z.side, sites, goals, squads: [], cur: 0, phase: 'land', t0: w.t, halt: false, lost: [0, 0], missions: [], pits: [], said: -999, slots: 0 };
}

/** A practice island gets what is usually worth attacking: a fuel farm, an ammunition depot, barracks, and if aircraft exist an airfield with hangars, tower and radar. */
export function addWorks(g: Ground, year: number) {
  const z = g.zone, l: Work[] = [], q = g.goals[2], put = (kind: WorkKind, x: number, y: number, face = z.hdg + Math.PI) => { const hp = WORKS[kind].hp; l.push({ id: l.length, kind, x, y, face: wrap(face), hp, hp0: hp, t: -1 }); }, at = (kind: WorkKind, a: number, i: number) => { const p = fromShore(z, a, -i); put(kind, p.x, p.y); }, W = z.w, D = z.deep;
  g.drill = true; if (year < 1914) { g.bare = true; q.name = 'the magazines'; } g.works = l;
  if (year >= 1900) for (let i = 0; i < 6; i++) at('fuel', W * 0.23 + (i % 3) * 36, D * 0.41 + Math.floor(i / 3) * 40);
  for (let i = 0; i < 4; i++) at('depot', (g.bare ? W * 0.06 - 31 : -W * 0.2) + (i % 2) * 62, D * (g.bare ? 0.55 : 0.6) + Math.floor(i / 2) * 70); for (let i = 0; i < 6; i++) at('barracks', W * 0.1 + (i % 3) * 44, D * 0.735 + Math.floor(i / 3) * 46);
  if (!g.bare) { const h = z.hdg + Math.PI / 2, on = (a: number, b: number): [number, number] => [q.x + Math.sin(h) * a - Math.cos(h) * b, q.y + Math.cos(h) * a + Math.sin(h) * b]; for (const a of [-250, -205, -160]) put('hangar', ...on(a, -87), h - Math.PI / 2); put('tower', ...on(-90, -84), h - Math.PI / 2); if (year >= 1938) at('radar', -W * 0.15, D * 0.45); }
  // A few guns to look after the fuel. Before there were aircraft nobody had anything against them.
  const f = fromShore(z, W * 0.23 + 36, -D * 0.41 - 20), kinds: [SiteKind, number, number][] = [['bunker', 0, -80], ['aa', -95, 10], ['aa', 95, 10]]; for (const [kind, a, b] of kinds) { const p = POSTS[kind]; g.sites.push({ id: g.sites.length, kind, x: f.x + Math.cos(z.hdg) * a + Math.sin(z.hdg) * b, y: f.y - Math.sin(z.hdg) * a + Math.cos(z.hdg) * b, face: wrap(z.hdg + Math.PI), goal: 2, men: p.men, men0: p.men, supp: 0, next: 5, hitT: -99 }); }
  if (g.bare) g.sites = g.sites.filter((s) => s.kind !== 'aa').map((s, id) => ({ ...s, id }));
  /* some defence, but one that a single landing ship can beat with a little gunfire */ let n = 0; g.sites = g.sites.filter((s) => s.goal > 0 || n++ % 2 === 0).map((s, id) => { const men = Math.max(3, Math.round(s.men0 * 0.6)); return { ...s, id, men, men0: men }; });
  // Nobody digs in on top of them.
  for (const s of g.sites) for (const k of l) { const r = WORKS[k.kind].r + 16, d = Math.hypot(s.x - k.x, s.y - k.y); if (d < r) { s.x = k.x + ((s.x - k.x) / (d || 1)) * r; s.y = k.y + ((s.y - k.y) / (d || 1)) * r; } }
}
/** A blast close to the works. What burns or blows up takes its neighbours along. */
function batter(w: World, g: Ground, x: number, y: number, R: number) {
  if (R < 5) return; for (const k of g.works ?? []) {
    if (k.hp <= 0) continue; const q = WORKS[k.kind], d = Math.max(0, Math.hypot(k.x - x, k.y - y) - q.r), reach = R * (k.kind === 'fuel' || k.kind === 'radar' ? 0.85 : 0.6); if (d > reach) continue; k.hp -= Math.min(6, (R / 30) ** 2) * (1 - d / reach) * (d < 1 ? 1.6 : 1); if (k.hp > 0) continue;
    k.hp = 0; k.t = w.t; w.events.push({ k: 'explode', x: k.x, y: k.y, size: q.bang, ship: -1, dry: true }); w.msg(g.side, `${q.name} ${q.gone}`, 1); if (k.kind === 'fuel' || k.kind === 'depot') blow(w, g, k.x, k.y, k.kind === 'fuel' ? 34 : 62, 0.2);
  }
}
/** Men, and sometimes a tank, come off a craft or an aircraft. */
export function disembark(w: World, side: number, x: number, y: number, hdg: number, men: number, tank = false, out?: Squad['out']) {
  const g = w.ground; if (!g || side !== g.side || men <= 0) return; const add = (kind: Squad['kind'], n: number, i: number) => { const s = (i - 1) * 22; g.squads.push({ uid: w.uid++, kind, x: x + Math.cos(hdg) * s + Math.sin(hdg) * 14, y: y - Math.sin(hdg) * s + Math.cos(hdg) * 14, hdg, v: 0, men: n, men0: n, supp: 0, st: 'move', slot: g.slots++, t0: w.t, next: 0, fireT: -99, out: out && { ...out, t0: out.t0 + i * n * PACE } }); };
  let i = 0; if (tank && men > 12) { add('tank', 4, i++); men -= 4; } const n = Math.max(1, Math.round(men / SQUAD)); for (let k = 0; k < n; k++) add('rifle', men / n, i++);
}
/** A fighting walker joins the troops ashore. The craft goes on being what is seen of it. */
export function enlist(w: World, c: Craft, men: number) { const g = w.ground!; g.squads.push({ uid: w.uid++, kind: 'tank', x: c.x, y: c.y, hdg: c.hdg, v: 0, men, men0: men, supp: 0, st: 'move', slot: g.slots++, t0: w.t, next: 0, fireT: -99, mech: c.uid, tough: clamp(110 / c.def.hp, 0.1, 1) }); }
/** What a craft carries besides men. */
export const bringsTank = (d: CraftDef) => !!d.tank || ['lcac', 'lcu', 'lcm8', 'lcm9', 'lebed', 'type726'].includes(d.id);

/** Where a squad stands in the line at the assault position. */
function place(g: Ground, s: Squad, order: number, n: number) {
  const q = g.goals[g.cur], wide = Math.min(12, Math.max(4, Math.ceil(n / 3))), row = Math.floor(order / wide), col = order % wide, side = (col - (Math.min(wide, n - row * wide) - 1) / 2) * 46, sn = Math.sin(q.dir), cs = Math.cos(q.dir), back = row * 42 + (s.kind === 'tank' ? -26 : 0); const x = q.ax - sn * back + cs * side, y = q.ay - cs * back - sn * side; if (clearOf(g.zone, x, y) < -30) return { x, y }; /* too many for the strip of sand: the last rows stand on it, not in the sea */ const p = toShore(g.zone, x, y); return fromShore(g.zone, p.a, shoreAt(g.zone, p.a) - 34 - (row % 3) * 16);
}
const near = <T extends { x: number; y: number }>(l: T[], x: number, y: number) => { let b: T | null = null, d = 1e12; for (const q of l) { const e = Math.hypot(q.x - x, q.y - y); if (e < d) { d = e; b = q; } } return { q: b, d }; };
function lose(g: Ground, s: Squad, n: number) { const k = Math.min(s.men, n * (s.tough ?? 1)); s.men -= k; g.lost[0] += k; }
function hurt(w: World, g: Ground, s: Site, n: number) { if (s.men <= 0) return; const k = Math.min(s.men, n); s.men -= k; g.lost[1] += k; s.hitT = w.t; if (s.men < s.men0 * 0.22) { g.lost[1] += s.men; s.men = 0; w.msg(g.side, `${POSTS[s.kind].name} at ${g.goals[s.goal].name} silenced`, 0); } }

/** Every simulation step: squads walk. Once a second everything else. */
export function groundStep(w: World, dt: number) {
  const g = w.ground; if (!g) return; chuteStep(w, dt, (x, y) => clearOf(g.zone, x, y) < 0, (s, side) => { g.zone.ashore[side] += s.men; w.landed[side] += s.men; disembark(w, side, s.x, s.y, s.hdg, s.men); });
  for (const s of g.squads) { if (s.v > 0) { s.x += Math.sin(s.hdg) * s.v * dt; s.y += Math.cos(s.hdg) * s.v * dt; } if (s.mech !== undefined) follow(w, s, dt); }
  if (w.tick % 10 === 0) { if (g.phase !== 'won') { advance(w, g); defend(w, g); } missions(w, g); outcome(w, g); if (w.tick % 300 === 0) { if (w.strip) siegeStaff(w); else staff(w, g); } }
}

/** The walker goes where its squad goes, and falls with it. */
function follow(w: World, s: Squad, dt: number) {
  const c = w.craft.find((q) => q.uid === s.mech); if (!c || s.men < 1) { s.men = 0; if (c) { w.craft.splice(w.craft.indexOf(c), 1); w.events.push({ k: 'craft', x: c.x, y: c.y, len: c.def.len, dead: true }); w.events.push({ k: 'dirt', x: c.x, y: c.y, cal: 250 }); w.msg(c.side, `${c.def.name} knocked out ashore`, 2); } return; }
  const dx = s.x - c.x, dy = s.y - c.y, d = Math.hypot(dx, dy), step = Math.min(d, 3.4 * dt); if (d > 0.05) { c.x += (dx / d) * step; c.y += (dy / d) * step; } c.v = step / dt > 0.3 ? step / dt : 0; const to = c.v > 0.3 ? bearing(0, 0, dx, dy) : s.hdg; c.hdg = wrap(c.hdg + clamp(wrap(to - c.hdg), -0.35 * dt, 0.35 * dt));
}

function advance(w: World, g: Ground) {
  g.squads = g.squads.filter((s) => s.men >= 1); const all = g.squads, goal = g.goals[g.cur], foes = alive(g, g.cur); if (!all.length) return; if (g.phase === 'land' && !g.show) { g.phase = 'assault'; g.t0 = w.t; w.msg(g.side, 'First troops ashore', 1); }
  /* where nobody was ever dug in, the place is taken when they stand on it */ const bare = !g.sites.some((s) => s.goal === g.cur) && !(g.phase === 'assault' && all.filter((s) => s.st === 'ready').length >= all.length * 0.6);
  if (!foes.length && !bare && !g.show) {
    goal.held = true; if (g.cur === g.goals.length - 1) { g.phase = 'won'; if (g.drill) w.msg(g.side, `${g.zone.name} is yours`, 2); for (const s of all) { s.st = 'hold'; s.v = 0; } return; }
    g.cur++; g.phase = 'gather'; g.t0 = w.t; all.forEach((s, i) => { s.slot = i; }); g.slots = all.length; w.msg(g.side, `Troops ashore: ${goal.name} taken. Moving up to the assault position for ${g.goals[g.cur].name}`, 1);
  }
  if (g.phase === 'gather') {
    const ready = all.filter((s) => s.st === 'ready').length, need = garrison(g, g.cur) * 1.5, men = strength(g), more = coming(w, g) > 0, fit = men >= need || (!more && w.t - g.t0 > 240);
    if (!g.halt && fit && ready >= Math.max(1, all.length * 0.7)) { g.phase = 'assault'; g.t0 = w.t; w.msg(g.side, `Troops ashore: in position. Attacking ${g.goals[g.cur].name}`, 2); }
    else if (w.t - g.said > 420 && ready >= all.length * 0.7 && (!fit || g.halt)) { g.said = w.t; w.msg(g.side, g.halt ? `Troops ashore: in position before ${g.goals[g.cur].name}, waiting for your word` : `Troops ashore: too few to attack ${g.goals[g.cur].name}. Send more, or soften it up`, 1); }
  }
  const hot = alive(g, g.cur); all.forEach((s, i) => {
    if (s.out) { if (w.t < s.out.t1) { s.v = 0; return; } s.out = undefined; } s.supp = Math.max(0, s.supp - 0.03); const big = (s.tough ?? 1) < 0.2; let tx = s.x, ty = s.y, stop = 6, pace = s.kind === 'tank' ? 2.6 : 2;
    const t = near(hot, s.x, s.y), fight = g.phase === 'assault' && t.q;
    if (fight) { s.st = 'assault'; stop = big ? 600 : s.kind === 'tank' ? 160 : 34; tx = t.q!.x; ty = t.q!.y; if (t.d < 480) pace *= t.q!.supp > 0.5 ? 0.75 : 0.42; if (g.halt && t.d < 520) pace = 0; }
    else { const p = place(g, s, i, all.length); tx = p.x; ty = p.y; }
    const d = Math.hypot(tx - s.x, ty - s.y); if (d < stop) { s.v = 0; if (!fight) { s.st = 'ready'; s.hdg = g.goals[g.cur].dir; } } else { if (!fight) s.st = 'move'; s.hdg = bearing(s.x, s.y, tx, ty); s.v = pace * (1 - 0.8 * s.supp); }
    // Fire of the squad: it keeps heads down, and close in it kills.
    const e = near(g.sites.filter((q) => q.men > 0), s.x, s.y); if (!e.q || e.d > (big ? 2600 : s.kind === 'tank' ? 900 : 450)) return; const q = e.q, k = (1 - 0.7 * s.supp) * clamp(1.25 - e.d / 520, 0.25, 1), close = e.d < 60;
    if (s.kind === 'tank') { if (w.t > s.next) { s.next = w.t + 9; s.fireT = w.t; tracer(w, s.x, s.y, q.x, q.y, big ? 400 : 105); q.supp = Math.min(1, q.supp + 0.35); if (w.rng.chance(0.55)) { w.events.push({ k: 'dirt', x: q.x + w.rng.gauss() * 4, y: q.y + w.rng.gauss() * 4, cal: big ? 400 : 90 }); hurt(w, g, q, (big ? 9 : 1.8) * POSTS[q.kind].hard); } } return; }
    s.fireT = w.t; hurt(w, g, q, s.men * 0.0034 * k * (close ? 1.1 : POSTS[q.kind].hard)); q.supp = Math.min(1, q.supp + (s.men / SQUAD) * 0.03 * k); if ((w.tick / 10 + s.uid) % 3 === 0) tracer(w, s.x, s.y, q.x + w.rng.gauss() * 6, q.y + w.rng.gauss() * 6, 8);
  });
  // Squads do not stand on top of each other.
  for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), r = (a.tough ?? 1) < 0.2 || (b.tough ?? 1) < 0.2 ? 40 : 24; if (d > r) continue; const k = d > 0.1 ? (r - d) * 0.12 / d : 0, ex = d > 0.1 ? dx * k : 1, ey = d > 0.1 ? dy * k : 0; a.x -= ex; a.y -= ey; b.x += ex; b.y += ey; }
}
function tracer(w: World, x0: number, y0: number, x1: number, y1: number, cal: number) { const d = Math.hypot(x1 - x0, y1 - y0); w.tracers.push({ x0, y0, x1, y1, t0: w.t + w.rng.next() * 0.6, t1: w.t + 0.6 + d / 700, cal }); }

function defend(w: World, g: Ground) {
  for (const s of g.sites) {
    if (s.men <= 0) continue; s.supp = Math.max(0, s.supp - 0.014); const P = POSTS[s.kind], k = (s.men / s.men0) * (1 - s.supp);
    if (!P.every) {
      const e = near(g.squads, s.x, s.y); if (e.q && e.d < P.range) { const q = e.q; if (q.kind === 'tank') { if (s.kind === 'trench' && e.d < 150 && w.rng.chance(0.004 * k)) lose(g, q, 9); continue; } lose(g, q, P.bite * k * clamp(1.3 - e.d / P.range, 0.3, 1) * (q.v > 0 ? 1 : q.st === 'assault' ? 0.55 : 0.3)); q.supp = Math.min(1, q.supp + 0.05 * k); if ((w.tick / 10 + s.id) % 2 === 0) tracer(w, s.x, s.y, q.x + w.rng.gauss() * 7, q.y + w.rng.gauss() * 7, 9); }
      else if (s.kind === 'bunker') { const c = nearCraft(w, g, s, P.range); if (c) { c.hp -= 0.9 * k; if (w.rng.chance(0.4)) tracer(w, s.x, s.y, c.x, c.y, 9); wreck(w, c); } }
      continue;
    }
    if (w.t < s.next) continue; s.next = w.t + P.every * w.rng.range(0.8, 1.3) * (1 + s.supp * 2); if (s.supp > 0.85) continue;
    if (s.kind === 'mortar') { const e = near(g.squads, s.x, s.y); if (!e.q || e.d > P.range || e.d < 120) continue; const x = e.q.x + w.rng.gauss() * 32, y = e.q.y + w.rng.gauss() * 32; w.events.push({ k: 'dirt', x, y, cal: 82 }); blow(w, g, x, y, 17, 0, false); }
    else if (s.kind === 'gun') {
      const c = nearCraft(w, g, s, P.range); if (c) { const d = Math.hypot(c.x - s.x, c.y - s.y); tracer(w, s.x, s.y, c.x, c.y, 76); if (w.rng.chance(0.055 * (1 - d / (P.range * 1.1)) * (c.def.air ? 0.7 : 1))) { c.hp -= 62; w.events.push({ k: 'craft', x: c.x, y: c.y, len: c.def.len, dead: false }); wreck(w, c); } else w.events.push({ k: 'splash', x: c.x + w.rng.gauss() * 45, y: c.y + w.rng.gauss() * 45, cal: 76, from: -1 }); continue; }
      const e = near(g.squads.filter((q) => q.kind === 'tank'), s.x, s.y), f = e.q && e.d < 1500 ? e : near(g.squads, s.x, s.y); if (!f.q || f.d > 1500) continue; tracer(w, s.x, s.y, f.q.x, f.q.y, 76); if (f.q.kind === 'tank') { if (w.rng.chance(0.12)) { w.events.push({ k: 'dirt', x: f.q.x, y: f.q.y, cal: 200 }); lose(g, f.q, 9); w.msg(g.side, 'A tank has been knocked out ashore', 1); } } else { const x = f.q.x + w.rng.gauss() * 22, y = f.q.y + w.rng.gauss() * 22; w.events.push({ k: 'dirt', x, y, cal: 76 }); blow(w, g, x, y, 15, 0, false); }
    } else {
      let best: Plane | null = null, bd = P.range; for (const p of w.planes) { if (p.dead || p.side !== g.side || p.z > 2200) continue; const d = Math.hypot(p.x - s.x, p.y - s.y); if (d < bd) { bd = d; best = p; } } if (!best) continue; const p = best; tracer(w, s.x, s.y, p.x, p.y, 23); if (w.rng.chance(0.085 * (1 - bd / (P.range * 1.15)) * clamp(110 / Math.max(35, p.v), 0.4, 1.6))) { w.events.push({ k: 'flak', x: p.x, y: p.y, z: p.z, size: 1 }); hurtAir(w, p, w.rng.range(0.3, 0.9), -1); }
    }
  }
}
function nearCraft(w: World, g: Ground, s: Site, range: number) { let b: Craft | null = null, d = range; for (const c of w.craft) { if (c.side !== g.side || sunken(c) || c.st === 'out' || c.st === 'dock' || c.st === 'lower' || c.st === 'hoist') continue; const e = Math.hypot(c.x - s.x, c.y - s.y) + (c.troops ? 0 : 900); if (e < d) { d = e; b = c; } } return b; }
function wreck(w: World, c: Craft) { if (c.hp > 0) return; w.events.push({ k: 'craft', x: c.x, y: c.y, len: c.def.len, dead: true }); w.msg(c.side, `${c.def.name} lost to fire from the shore${c.troops ? ` with ${c.troops} men` : ''}`, 2); w.drowned[c.side] += c.troops; c.troops = 0; const i = w.craft.indexOf(c), l = w.ships[c.home]?.landing; if (i >= 0) w.craft.splice(i, 1); if (l?.lane === c.uid) l.lane = -1; }

/** A blast on the ground, `R` metres across its deadly radius. `dig`: how well it reaches men under cover. */
function blow(w: World, g: Ground, x: number, y: number, R: number, dig: number, both = true) {
  if (both) batter(w, g, x, y, R); if (both) for (const s of g.sites) { if (s.men <= 0) continue; const d = Math.hypot(s.x - x, s.y - y), P = POSTS[s.kind]; if (d < R * 3.2) { s.supp = Math.min(1, s.supp + 0.75 * (1 - d / (R * 3.2))); s.hitT = w.t; } if (d < R) { const near = 1 - d / R, direct = d < R * 0.22 ? 2.2 : 0; hurt(w, g, s, s.men0 * near * Math.min(1, P.hard * (0.8 + dig)) * (0.7 + direct)); } }
  for (const s of g.squads) { const d = Math.hypot(s.x - x, s.y - y), r = R + 8; if (d < r * 2.6) s.supp = Math.min(1, s.supp + 0.4 * (1 - d / (r * 2.6))); if (d < r * (s.kind === 'tank' ? 0.25 : 1)) { const n = s.men0 * (both ? 0.34 : s.v > 0 ? 0.1 : 0.05) * (1 - d / r) * (s.kind === 'tank' ? 3 : 1); lose(g, s, n); if (both && w.t - g.said > 20) { g.said = w.t; w.msg(g.side, 'Check fire! Shells are falling on our own troops', 2); } } }
}
/** A nuclear burst over or near the island. */
export function shoreBlast(w: World, x: number, y: number, R: number) {
  const g = w.ground; if (!g) return; blow(w, g, x, y, R, 0.8); if (clearOf(g.zone, x, y) < 0) g.pits.push({ x, y, r: R * 0.12 }); const s = w.strip; if (!s) return; const d = Math.hypot(s.x - x, s.y - y); if (d > R * 1.5) return;
  for (const q of s.air) { const lost = Math.round((q.ready + q.turn.length) * clamp(1.4 - d / R, 0, 1)), up = Math.min(q.ready, lost); q.ready -= up; q.turn.splice(0, lost - up); s.burnt += lost; } if (d < R * 0.4) s.holes = 2;
}
/** A shell or bomb coming down. True if it fell on the island. */
export function groundHit(w: World, p: Shell) {
  const g = w.ground; if (!g || clearOf(g.zone, p.x1, p.y1) >= 0) return false; const cal = p.gun.cal, light = cal < 60, R = light ? 3 : p.bomb ? 7 * Math.cbrt(p.gun.mass / 1.5) : cal * 0.24;
  w.events.push({ k: 'dirt', x: p.x1, y: p.y1, cal: p.bomb ? Math.max(150, R * 6) : cal }); blow(w, g, p.x1, p.y1, R, p.ap ? 0.5 : clamp(cal / 500, 0, 0.8)); if (!light) { g.pits.push({ x: p.x1, y: p.y1, r: R * 0.16 }); if (g.pits.length > 220) g.pits.shift(); } if (w.strip) stripHit(w, p, R); return true;
}

/** Cruise missiles that can be given a place on land instead of a ship. */
const LAND = /^(tasm|mst|mk57mst|kalibr|uksk|cps|brahmos|yj18|otomat|nsm|harpoon13)/;
export const landAttack = (m: Missile) => m.role === 'ssm' && LAND.test(m.id);
/** Is there land of the island under this place? */
export const onIsland = (w: World, x: number, y: number) => !!w.ground && clearOf(w.ground.zone, x, y) < 0;
/** A cruise missile comes down on the place it was sent to. */
export function strikeHit(w: World, x: number, y: number, q: Missile) {
  const g = w.ground!, R = 7 * Math.cbrt(q.warhead); w.events.push({ k: 'dirt', x, y, cal: Math.max(200, R * 6) }); blow(w, g, x, y, R, 0.8); g.pits.push({ x, y, r: R * 0.16 }); if (g.pits.length > 220) g.pits.shift(); if (w.strip) stripHit(w, { x1: x, y1: y, ap: false, bomb: true, gun: { cal: 500, mass: q.warhead * 1.5 } } as Shell, R);
}
const strikers = (s: Ship) => s.cls.batteries.map((d, i) => ({ i, d, q: WEAPONS[s.cls.mounts[d.mounts[0]].w] })).filter((b): b is typeof b & { q: Missile } => b.q.kind === 'msl' && landAttack(b.q) && b.d.mounts.some((m) => s.mounts[m].hp > 0 && s.mounts[m].ammo > 0));
/** Send `n` cruise missiles at a place on the island. Returns the reason if it cannot be done. */
export function callMissile(w: World, s: Ship, x: number, y: number, id: string, n = 2): string | null {
  const g = w.ground; if (!g) return 'Nobody ashore to support'; if (s.sunk || s.out) return 'The ship is lost'; const b = strikers(s).find((q) => q.q.id === id); if (!b) return 'None left'; const d = Math.hypot(x - s.x, y - s.y); if (d > b.q.range) return 'Out of range'; if (d < b.q.min) return 'Too near for it';
  const own = near(g.squads, x, y).d; if (own < 260) return `Own troops ${Math.round(own)} m from there`; const t = s.bats[b.i]; t.auto = false; t.targetId = -1; t.airId = -1; t.aim = { x, y }; t.salvo = Math.min(n, rounds(s, [b])); w.msg(s.side, `${s.name}: missiles for a target ashore, ${(d / 1852).toFixed(1)} nm`, 1); return null;
}

// ---- Fire support ------------------------------------------------------------------------
const gunBats = (s: Ship) => s.cls.batteries.map((d, i) => ({ i, d, g: WEAPONS[s.cls.mounts[d.mounts[0]].w] })).filter((q): q is typeof q & { g: Gun } => q.g.kind === 'gun' && q.g.cal >= 76 && q.d.mounts.some((m) => s.mounts[m].hp > 0 && s.mounts[m].ammo > 0));
const rounds = (s: Ship, bats: { i: number }[]) => bats.reduce((a, q) => a + s.cls.batteries[q.i].mounts.reduce((b, m) => b + s.mounts[m].ammo, 0), 0);
/** How close own troops may be, metres. */
export const danger = (cal: number) => 90 + cal * 0.9;
/** Call on a ship's guns. Returns the reason if it cannot be done. */
export function callFire(w: World, s: Ship, x: number, y: number, gun = ''): string | null {
  const g = w.ground; if (!g) return 'Nobody ashore to support'; if (s.sunk || s.out) return 'The ship is lost'; if (s.depth > 2) return 'Submerged'; const d = Math.hypot(x - s.x, y - s.y), all = gunBats(s); if (!all.length) return 'No guns fit for it'; const reach = all.filter((q) => q.g.maxRange > d * 1.02 && (!gun || q.g.id === gun)), main = Math.max(...reach.map((q) => q.g.cal)), bats = reach.filter((q) => q.g.cal === main); if (!bats.length) return `Out of range: ${(d / 1852).toFixed(1)} nm, guns reach ${(Math.max(...all.map((q) => q.g.maxRange)) / 1852).toFixed(1)}`;
  const big = Math.max(...bats.map((q) => q.g.cal)), own = near(g.squads, x, y); if (own.d < danger(big)) return `Own troops ${Math.round(own.d)} m from there`; stopFire(w, s);
  g.missions.push({ ship: s.id, x, y, rounds: big > 200 ? 18 : big > 140 ? 40 : 60, fired: 0, t0: w.t, before: rounds(s, bats), bats: bats.map((q) => { const b = s.bats[q.i], m = { i: q.i, auto: b.auto, ammo: b.ammo, last: b.lastFire }; b.auto = false; b.targetId = -1; b.aim = { x, y }; b.ammo = 'HE'; b.solutionFor = -9; return m; }) }); w.msg(s.side, `${s.name}: fire mission, ${(d / 1852).toFixed(1)} nm`, 1); return null;
}
export function stopFire(w: World, s: Ship) { const g = w.ground, i = g?.missions.findIndex((m) => m.ship === s.id) ?? -1; if (i < 0) return; const m = g!.missions[i]; for (const q of m.bats) { const b = s.bats[q.i]; b.auto = q.auto; b.ammo = q.ammo; b.aim = null; b.salvo = 0; } g!.missions.splice(i, 1); }
function missions(w: World, g: Ground) {
  for (const m of g.missions.slice()) {
    const s = w.ships[m.ship]; m.fired = m.before - rounds(s, m.bats); const over = s.sunk || s.out || m.fired >= m.rounds, big = Math.max(...m.bats.map((q) => (WEAPONS[s.cls.mounts[s.cls.batteries[q.i].mounts[0]].w] as Gun).cal)), own = near(g.squads, m.x, m.y).d < danger(big) * 0.8;
    if (over || own || (m.fired <= 0 && w.t - m.t0 > 90)) { stopFire(w, s); w.msg(s.side, `${s.name}: ${own ? 'ceasing fire, own troops too close' : m.fired <= 0 ? 'the guns will not bear, fire mission dropped' : `fire mission complete, ${m.fired} rounds`}`, own ? 2 : 1); continue; }
    if (m.fired <= 0 && Math.round(w.t - m.t0) === 25) w.msg(s.side, `${s.name}: guns do not bear. Turn to open the arcs`, 1);
    // Somebody ashore or overhead corrects the fall of shot.
    const eyes = near(g.squads, m.x, m.y).d < 2500 || w.planes.some((p) => p.side === g.side && Math.hypot(p.x - m.x, p.y - m.y) < 9000) || Math.hypot(s.x - m.x, s.y - m.y) < Math.min(9000, w.weather.vis);
    for (const q of m.bats) { const b = s.bats[q.i]; if (b.auto || b.targetId >= 0 || !b.aim) { b.auto = false; b.targetId = -1; b.aim = { x: m.x, y: m.y }; } b.salvo = Math.max(b.salvo, 1); if (eyes && b.lastFire - q.last > 6) { q.last = b.lastFire; b.errR = b.errR * 0.55 + w.rng.gauss() * 9; b.errD = b.errD * 0.55 + w.rng.gauss() * 5; } }
  }
}
const bombLoad = (type: string) => PLANES[type].loads.find((l) => l.role === 'strike' && l.stores.some((q) => BOMBS[q.w]));
/** Send aircraft with bombs or rockets against a place on the island. */
export function callAir(w: World, s: Ship, type: string, n: number, x: number, y: number): string | null {
  const g = w.ground, l = bombLoad(type); if (!g || !l) return 'No bombs for it'; const own = near(g.squads, x, y).d; if (own < 170) return `Own troops ${Math.round(own)} m from there`; const no = launch(w, s, type, l.id, n, { x, y }); if (no) return no; w.flights[w.flights.length - 1].ground = { x, y }; return null;
}
export interface Help { ship: Ship; kind: 'guns' | 'air' | 'msl'; type: string; label: string; ready: number; /** why not */ no: string | null }
/** Everything of one side that can hit a place on the island, best first. */
export function helpAt(w: World, side: number, x: number, y: number): Help[] {
  const out: Help[] = []; for (const s of w.ships) {
    if (s.side !== side || s.sunk || s.out) continue; const all = gunBats(s), d = Math.hypot(x - s.x, y - s.y), busy = w.ground?.missions.some((m) => m.ship === s.id); for (const id of new Set(all.map((q) => q.g.id))) { const b = all.filter((q) => q.g.id === id), g = b[0].g; out.push({ ship: s, kind: 'guns', type: id, label: g.name, ready: rounds(s, b), no: busy ? 'Firing now' : g.maxRange > d * 1.02 ? null : `${((d - g.maxRange) / 1852).toFixed(1)} nm out of range` }); }
    for (const b of strikers(s)) out.push({ ship: s, kind: 'msl', type: b.q.id, label: b.q.name.replace(/[,(].*/, '').trim(), ready: rounds(s, [b]), no: d > b.q.range ? 'Out of range' : d < b.q.min ? 'Too near for it' : null });
    for (const a of s.air) if (bombLoad(a.type)) out.push({ ship: s, kind: 'air', type: a.type, label: PLANES[a.type].name, ready: a.ready, no: a.ready ? null : 'None ready' });
  } return out.sort((a, b) => (a.no ? 1 : 0) - (b.no ? 1 : 0) || (a.kind === 'guns' ? 0 : 1) - (b.kind === 'guns' ? 0 : 1) || (a.kind === 'guns' ? (WEAPONS[b.type] as Gun).cal - (WEAPONS[a.type] as Gun).cal : 0));
}

// ---- Getting there -----------------------------------------------------------------------
/** Men a helicopter or tilt-rotor lifts. */
export const LIFT: Record<string, number> = { mv22: 24, ch53e: 37, ch53d: 37, ch46: 17, ch47: 33, uh1n: 8, mh60s: 11, mh60r: 5, sh60: 5, seaking: 20, sh3: 16 };
export interface Means { ship: Ship; type: string; label: string; ready: number; men: number; air: boolean; no: string | null; /** by parachute, from the airfield behind the fleet */ para?: boolean }
/** Every way one side has of putting men ashore. */
export function meansOf(w: World, side: number): Means[] {
  const out: Means[] = []; for (const s of w.ships) {
    const l = s.landing; if (s.side !== side || s.sunk || s.out || !l) continue; const none = l.hold <= 0 ? 'All her troops are ashore' : null;
    for (const a of s.air) if (LIFT[a.type]) out.push({ ship: s, type: a.type, label: PLANES[a.type].name, ready: a.ready, men: LIFT[a.type], air: true, no: none ?? (a.ready ? null : 'None ready') });
    const boats = new Map<string, number>(); for (const q of l.stock) boats.set(q.type, q.n); l.spec.davits.forEach((v, i) => boats.set(v.craft, (boats.get(v.craft) ?? 0) + (l.davit[i] ? 1 : 0)));
    for (const [type, n] of boats) { const d = CRAFT[type], rough = w.weather.wind > seaLimit(d); out.push({ ship: s, type, label: d.name, ready: n, men: d.troops, air: false, no: none ?? (rough ? `Sea too rough: force ${Math.round(w.weather.wind)}, limit ${seaLimit(d)}` : n ? null : 'All away') }); }
  } const p = paraWing(w, side), s = w.ships.find((q) => q.side === side && !q.sunk && !q.out); if (p && s) out.push({ ship: s, type: p.type, label: 'Parachute drop, ' + PLANES[p.type].name, ready: p.ready, men: p.men, air: true, para: true, no: p.ready < 1 ? 'All have jumped' : w.weather.wind > 6 ? 'Too much wind to jump' : null });
  return out;
}
/** Fly troops to a landing zone. */
export function flyTroops(w: World, s: Ship, type: string, n: number, x: number, y: number): string | null {
  const l = s.landing, g = w.ground; if (!l || l.hold <= 0) return 'No troops left aboard'; const z = g?.zone ?? w.zones[0]; if (!z) return 'No shore to land them on'; if (clearOf(z, x, y) > -50) return 'Pick a landing zone on dry land'; const per = LIFT[type] ?? 0; n = Math.min(n, Math.ceil(l.hold / per));
  if (g) { const q = near(g.sites.filter((e) => e.men > 0), x, y); if (q.d < 260) return `Too close to the enemy: ${POSTS[q.q!.kind].name.toLowerCase()} ${Math.round(q.d)} m away`; }
  const load = PLANES[type].loads[0], no = launch(w, s, type, load.id, n, { x, y }); if (no) return no; const f = w.flights[w.flights.length - 1], men = Math.min(l.hold, f.size * per); l.hold -= men; f.load = { ...load, label: 'Troop lift', role: 'scout' }; f.lift = { x, y, men, per, down: 0 }; w.msg(s.side, `${s.name}: ${men} men away by ${PLANES[type].name}`, 1); return null;
}
/** Send troops by one means, or by all of them when `type` is left out. */
export function sendTroops(w: World, m: Means, n: number, x: number, y: number) { if (m.para && !m.no) return clearOf(w.ground!.zone, x, y) > -80 ? 'Pick a drop zone on dry land' : sendPara(w, m.ship.side, n, x, y, newPlane); return m.no ?? (m.air ? flyTroops(w, m.ship, m.type, n, x, y) : landTroops(w, m.ship, x, y, m.type)); }
/** Men in the aircraft in place `slot` of a lift. */
export const seats = (l: { men: number; per: number }, slot: number) => clamp(l.men - l.per * slot, 0, l.per);
/** A troop carrier over the island: down, men out, away. True while it has that to do. */
export function liftTick(w: World, f: Flight, p: Plane, go: (p: Plane, x: number, y: number, z: number, v: number) => void) {
  if (f.lift!.para) { dropTick(w, f, p, go); return; } const q = f.lift!; const busy = !p.men && p.z < 8 && w.t < p.until; if (!p.men && !busy) { p.mode = 'land'; p.until = 0; return; } const n = f.size, a = (p.slot * 6.2832) / Math.max(1, n), r = n > 1 ? 34 + n * 7 : 0, x = q.x + Math.sin(a) * r, y = q.y + Math.cos(a) * r, d = Math.hypot(x - p.x, y - p.y);
  if (busy) { go(p, p.x, p.y, 2, 0); return; } go(p, d < 6 ? p.x : x, d < 6 ? p.y : y, d < 45 ? 2 : clamp(d * 0.09, 40, 300), d > 2500 ? p.type.cruise : Math.max(14, d * 0.05));
  if (d < 30 && p.z < 3.5 && p.men) { /* down: the ramp drops and they run out behind her, one after another */ const z = w.ground?.zone ?? w.zones[0], h = wrap(p.hdg + (ramped(p.type.id) ? Math.PI : Math.PI / 2)), l = ramped(p.type.id) ? p.type.len * 0.4 : 1.6, t1 = w.t + 7 + p.men * PACE; if (z) z.ashore[p.side] += p.men; w.landed[p.side] += p.men; disembark(w, p.side, p.x + Math.sin(h) * (l + 18), p.y + Math.cos(h) * (l + 18), h, p.men, false, { x: p.x + Math.sin(h) * l, y: p.y + Math.cos(h) * l, hdg: h, t0: w.t + 2.5, t1 }); p.men = 0; p.until = t1; q.down++; if (q.down === 1) w.msg(p.side, `${p.type.name.replace(/^\S+ /, '')}s down, troops out`, 1); }
}
/** Has she any boat or aircraft left to land them with? */
const canSend = (w: World, s: Ship) => s.landing!.stock.some((q) => q.n > 0) || s.landing!.davit.some(Boolean) || w.craft.some((c) => c.home === s.id && !settled(c)) || s.air.some((a) => LIFT[a.type] && (a.ready || a.turn.length)) || w.planes.some((p) => p.flight.home === s.id && p.flight.lift);
/** Men of one side still on their way: aboard, afloat or in the air. */
export const coming = (w: World, g: Ground) => falling(g) + w.ships.reduce((a, s) => a + (s.side === g.side && !s.sunk && !s.out && s.landing && canSend(w, s) ? s.landing.hold : 0), 0) + w.craft.reduce((a, c) => a + (c.side === g.side ? c.troops : 0), 0) + w.planes.reduce((a, p) => a + (p.side === g.side && !p.dead ? p.men ?? 0 : 0), 0) + w.flights.reduce((a, f) => a + (f.side === g.side && f.lift ? Math.max(0, f.lift.men - f.lift.per * (f.size - f.left)) : 0), 0);

/** Close air support: straight in, bombs on the place, and out. */
export function supportTickAir(w: World, f: Flight, p: Plane, go: (p: Plane, x: number, y: number, z: number, v: number) => void, drop: (b: string, x: number, y: number, d: number, tof: number) => void) {
  const t = p.type, { x, y } = f.ground!, s = p.stores.find((q) => q.n > 0 && BOMBS[q.w]), d = Math.hypot(x - p.x, y - p.y); if (p.mode === 'egress') { if (w.t > p.until) p.mode = s && p.passes < 3 ? 'run' : 'land'; return; } if (!s) { p.mode = 'land'; return; }
  const b = BOMBS[s.w], helo = t.kind === 'helo', z = helo ? 90 : b.guided ? 5000 : t.kind === 'jet' ? 2600 : 1500, off = Math.abs(wrap(bearing(p.x, p.y, x, y) - p.hdg)); p.mode = 'run'; go(p, x, y, z, t.cruise * (helo ? 0.9 : 1.05)); const own = near(w.ground?.squads ?? [], x, y).d < 110, rel = b.guided ? 8500 : b.rocket ? 1800 : Math.max(300, p.v * Math.sqrt((2 * p.z) / 9.8) * 0.95);
  if (own) { p.mode = 'land'; if (p.slot === 0) w.msg(p.side, `${t.name.replace(/^\S+ /, '')}: breaking off, own troops too close`, 2); return; }
  if (d < rel && off < 0.25 && w.t > p.until) { const n = b.guided ? 1 : b.rocket ? Math.min(s.n, 8) : Math.min(s.n, 4), cep = b.guided ? b.cep : b.cep * 0.8, ex = w.rng.gauss() * cep, ey = w.rng.gauss() * cep; for (let i = 0; i < n; i++) { s.n--; const a = (i - (n - 1) / 2) * 18; drop(b.id, x + ex + Math.sin(p.hdg) * a + w.rng.gauss() * cep * 0.4, y + ey + Math.cos(p.hdg) * a + w.rng.gauss() * cep * 0.4, d, b.rocket ? d / 400 + i * 0.15 : Math.sqrt((2 * p.z) / 9.8) + i * 0.12); } w.msg(p.side, `${t.name.replace(/^\S+ /, '')}: ${b.rocket ? 'rockets' : 'bombs'} away`, 1); if (b.guided) p.until = w.t + 7; else { p.mode = 'egress'; p.passes++; p.until = w.t + 45; go(p, p.x + Math.sin(p.hdg) * 12000, p.y + Math.cos(p.hdg) * 12000, helo ? 60 : 900, t.max * 0.95); } }
}

/** With nobody aboard to command it, the staff runs the landing by itself. */
function staff(w: World, g: Ground) {
  if (g.phase === 'won' || w.ships.some((s) => s.side === g.side && !s.ai)) return; const live = g.sites.filter((s) => s.men > 0 && s.goal <= g.cur + 1); if (!live.length) return;
  for (const s of w.ships) { if (s.side !== g.side || s.sunk || s.out || s.target || g.missions.some((m) => m.ship === s.id) || [...w.contacts[s.side].values()].some((c) => c.live && !w.ships[c.id].sunk && !w.ships[c.id].out && Math.hypot(c.x - s.x, c.y - s.y) < 25000)) continue; const q = live[Math.floor(w.rng.next() * live.length)]; if (callFire(w, s, q.x, q.y)) for (const a of s.air) if (a.ready > 1 && bombLoad(a.type) && !w.flights.some((f) => f.home === s.id && f.ground)) { if (!callAir(w, s, a.type, 2, q.x, q.y)) break; } }
  const m = meansOf(w, g.side).find((q) => q.air && !q.para && !q.no && q.ready > 1), p = fromShore(g.zone, g.zone.w * 0.02, -90); if (m && g.cur > 0) flyTroops(w, m.ship, m.type, Math.min(6, m.ready), p.x, p.y);
}
function outcome(w: World, g: Ground) {
  if (w.over >= 0 || w.strip || g.drill) return; if (g.phase === 'won') { w.over = g.side; w.why = `${g.zone.name} is taken`; return; }
  const left = strength(g) + coming(w, g); if (left < Math.max(40, garrison(g, g.cur) * 0.4)) { w.over = 1 - g.side; w.why = `Too few troops left to take ${g.zone.name}`; }
}
/** One line on how the fight ashore is going. */
export function groundText(w: World, g: Ground) {
  const wk = g.works?.length ? ` Targets destroyed: ${g.works.filter((k) => k.hp <= 0).length} of ${g.works.length}.` : ''; if (g.drill) { const q = g.goals[g.cur], men = Math.round(strength(g)); return `${g.phase === 'won' ? 'The island is taken.' : !g.squads.length ? coming(w, g) ? 'Nobody ashore yet.' : 'No troops ashore.' : g.phase === 'assault' ? `${men} men attacking ${q.name}, ${Math.round(garrison(g, g.cur))} defenders left.` : `${men} men, moving up to ${q.name}.`}${w.strip ? ` Runway ${w.strip.closed ? 'out of action' : w.strip.holes > 0.05 ? 'damaged' : 'intact'}, ${parked(w.strip).length} aircraft parked.` : ''}${wk}`; }
  if (w.strip) return `${w.strip.closed ? 'Runway out of action' : w.strip.holes > 0.05 ? `Runway damaged, ${Math.round(w.strip.holes * 200)}% of what would close it` : 'Runway intact'}. ${w.strip.air.reduce((a, q) => a + q.ready + q.turn.length, 0)} aircraft on the ground, ${w.strip.burnt} burnt`;
  const q = g.goals[g.cur], men = Math.round(strength(g)); if (g.phase === 'won') return 'The island is taken'; if (!g.squads.length) return coming(w, g) ? 'Nobody ashore yet' : 'No troops left'; if (g.phase === 'assault') return `${men} men attacking ${q.name}, ${Math.round(garrison(g, g.cur))} defenders left`; const r = g.squads.filter((s) => s.st === 'ready').length; return `${men} men: ${r} of ${g.squads.length} squads in position for ${q.name}`;
}
export const FACE = DEG;
