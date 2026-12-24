import { Geo } from './geo.ts';
import type { GearModel } from './gearparts.ts';
import type { Spin } from './yard.ts';
import { GEARS } from '../sim/gear.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { bearing, wrap } from '../sim/math.ts';
import type { Missile } from '../sim/weapons.ts';
import type { Ship, World } from '../sim/world.ts';

/** Directors, fire control radars and illuminators: what each one serves, how it moves and who looks at what. */

/** main: heaviest guns at a ship. sec: other guns at a ship. aa: guns at aircraft. sam: missile at an aircraft. ssm: missile at a ship or submarine. */
export type Use = 'main' | 'sec' | 'aa' | 'sam' | 'ssm';
/** Something a weapon is being aimed at. Bearing from the bow, clockwise; elevation; both rad. */
export interface Aim { use: Use; brg: number; elev: number; /** tells targets apart */ key: string; /** weapon doing it */ w?: string }
export interface Head { /** the part that stays level and the part that tips */ body: Geo; head: Geo; /** pivot */ x: number; z: number; /** furthest up, rad */ up: number }

type P = readonly number[];
/** Parts that tip: pivot x and z in the turning part, and which pieces go with it, by their lower and upper corner. */
const hi = (z: number) => (a: P) => a[2] >= z, front = (x: number, z: number) => (a: P) => a[0] >= x || a[2] >= z;
const TIP: Record<string, [number, number, (a: P, b: P) => boolean, number?]> = {
  mk37: [-0.1, 3.05, hi(2.15)], mk37fd: [-0.1, 3.2, hi(2.25)], mk37_25: [-0.1, 2.95, (a) => a[2] >= 2.4 || (a[0] >= 0.1 && a[2] >= 2.1)], mk33: [-0.1, 2.65, hi(1.95)], mk51: [0.05, 0.5, hi(0.45)], mk56: [0.8, 1.55, (a) => a[0] >= 0.58], mk57: [0, 0.95, hi(0.28)], mk63: [0.1, 0.55, front(0.35, 0.45)], mk46: [0, 0.7, hi(0.35)],
  spg49: [0, 2.45, hi(0.7)], spw2: [0, 0.75, front(0.35, 0.35)], spq5: [0, 2.5, hi(1.15)], spg51: [0, 0.95, (a) => a[0] >= -0.15 || (a[0] > -0.45 && a[2] >= 0.45)], spg53: [0.05, 2.7, (a) => a[2] >= 2.2 || (a[0] >= 0.25 && a[2] >= 1.7)], spg55: [0, 2.1, (a, b) => (a[0] >= 0.15 || a[2] >= 1.05) && b[2] > 1.4], spg60: [0, 1.65, front(0.5, 1.05)], spg62: [0, 0.75, front(-0.12, 0.45)],
  mk95: [0, 0.95, hi(0.35)], mk115: [0.05, 1.2, hi(0.78)], mk35: [-0.05, 0.75, front(0.05, 0.35)], headlight: [0, 2.6, front(-0.05, 1.6), 70], peelgroup: [0, 2.5, front(-0.2, 1.1), 70],
  owlscreech: [0, 1.45, hi(0.4)], hawkscreech: [0, 1.45, hi(0.55)], kitescreech: [0, 1.8, hi(0.55)], muffcob: [0, 1.15, hi(0.35)], drumtilt: [0, 0.95, hi(0.25)], basstilt: [0, 1.35, hi(0.45)], hotflash: [0, 1.5, hi(0.95)], puma: [0, 1.1, hi(0.6)], sunvisorb: [0, 1.2, hi(0.28)], tinman: [0, 0.75, hi(0.28)], teeplinth: [0, 0.95, hi(0.65)],
  t285: [-0.1, 2.2, hi(2.05)], t275: [0.1, 0.9, (a, b) => a[0] >= -0.05 && Math.min(Math.abs(a[1]), Math.abs(b[1])) > 0.75 && a[2] < 1.55], t282: [0.2, 1.2, hi(1.05)], t283: [0, 0.85, hi(0.65)], mk6m: [0.6, 0.95, (a) => a[0] >= 0.25], crbf: [0.8, 1, (a) => a[0] >= 0.65 && a[2] > 0.5], mrs3: [0.4, 1, (a) => a[0] >= 0.25],
  t901: [0, 2.1, (a, b) => a[2] >= 0.75 && b[0] > -0.7 && !(a[0] > -0.6 && a[2] < 0.9), 60], t910: [0, 1.3, (a, b) => a[2] >= 0.3 && b[2] > 0.95], t911: [0, 1.3, (a, b) => a[2] >= 0.35 && b[2] > 0.95], msp500: [0, 0.55, hi(0.22)], stir: [-0.15, 1.95, hi(0.9)], stir240: [-0.2, 2.55, hi(1.2)], stir12: [-0.35, 1.6, hi(0.95)], m45: [0, 2.6, (a) => a[2] >= 2.05], lirod: [-0.1, 0.75, hi(0.25)], mirador: [0, 0.9, hi(0.5)], gsa9: [0, 0.7, hi(0.25)],
  drbc31: [0, 2.6, front(0.25, 2.05)], drbc32: [-0.15, 1.95, (a) => a[2] >= 1.55 || (a[0] >= 0 && a[2] >= 1.15)], castor: [0, 1.05, hi(0.35)], drbr51: [0, 2.4, hi(0.5), 75], rtn10: [-0.15, 0.75, front(0.25, 0.4)], rtn20: [-0.2, 0.9, front(0.05, 0.45)], rtn30: [0, 1.2, hi(0.28)], st1802: [0, 1.05, front(0.35, 0.75)],
  ceros: [0, 1.1, (a, b) => a[2] > 0.55 && !(a[1] * b[1] > 0 && Math.min(Math.abs(a[1]), Math.abs(b[1])) > 0.25 && Math.max(Math.abs(a[1]), Math.abs(b[1])) < 0.65)], nlv200: [0, 0.8, (a, b) => a[2] >= 0.19 && !(a[2] < 0.35 && a[0] < 0 && (b[2] < 0.5 || Math.min(Math.abs(a[1]), Math.abs(b[1])) > 0.55))], elm2221: [0, 0.85, front(0.25, 0.4)],
  fcs1: [0, 1.75, hi(0.5)], fcs2: [0, 1.8, hi(0.6)], t342: [0.5, 0.7, (a) => a[0] >= 0.35], t343: [1.7, 1, (a, b) => a[0] >= 1.05 && b[0] > 1.5], t344: [0, 1.4, front(0.5, 0.85)], t345: [0.62, 0.95, (a) => a[0] >= 0.5], t347: [0.1, 0.75, (a) => a[0] >= 0.25], t347g: [0, 1, hi(0.45)], t348: [0, 1.1, hi(0.45)], t349: [0, 1, hi(0.55)], dts: [0, 0.8, hi(0.35)], fumo213: [0.5, 1.6, (a) => a[0] >= 0.55, 70],
};
const heads = new WeakMap<Geo, Head | null>();
/** Split the turning part of a set into what stays level and what tips up with the target. */
export function headOf(id: string, m: GearModel): Head | null {
  const t = TIP[id]; if (!t || !m.top) return null; let h = heads.get(m.top); if (h !== undefined) return h;
  const { p, n, c, k } = m.top, N = p.length / 9, up = Array.from({ length: N }, (_, i) => i), root = (i: number) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, at = new Map<string, number>();
  for (let i = 0; i < N; i++) for (let j = 0; j < 9; j += 3) { const s = `${Math.round(p[i * 9 + j] * 1000)},${Math.round(p[i * 9 + j + 1] * 1000)},${Math.round(p[i * 9 + j + 2] * 1000)}`, q = at.get(s); if (q === undefined) at.set(s, i); else up[root(i)] = root(q); }
  const box = new Map<number, [number[], number[]]>(); for (let i = 0; i < N; i++) { const r = root(i); let b = box.get(r); if (!b) box.set(r, (b = [[9e9, 9e9, 9e9], [-9e9, -9e9, -9e9]])); for (let j = 0; j < 9; j++) { b[0][j % 3] = Math.min(b[0][j % 3], p[i * 9 + j]); b[1][j % 3] = Math.max(b[1][j % 3], p[i * 9 + j]); } }
  const body = new Geo(), head = new Geo(); for (let i = 0; i < N; i++) { const [a, b] = box.get(root(i))!, tip = t[2](a, b), g = tip ? head : body; for (let j = 0; j < 9; j += 3) g.p.push(p[i * 9 + j] - (tip ? t[0] : 0), p[i * 9 + j + 1], p[i * 9 + j + 2] - (tip ? t[1] : 0)); g.n.push(...n.slice(i * 9, i * 9 + 9)); g.c.push(...c.slice(i * 9, i * 9 + 9)); g.k.push(...k.slice(i * 3, i * 3 + 3)); }
  h = head.p.length && body.p.length ? { body, head, x: t[0], z: t[1], up: ((t[3] ?? 80) * Math.PI) / 180 } : null; heads.set(m.top, h); return h;
}

/** Sets whose job line does not tell. */
const USES: Record<string, Use[]> = { t278: [], fumo1: [], fumo214: [], fumo25: [], fumb2: [], fumb6: [], timor: [], mk46: ['sec', 'main'], headlight: ['sam', 'ssm'], mrs3: ['aa', 'sam', 'main', 'sec'], topbow: ['main'], halfbow: ['main'], sirius: [], mk35: ['aa', 'sec', 'main'], t345: ['sam', 'aa'], hotflash: ['sam', 'aa'], castor: ['aa', 'sam', 'main', 'sec'] };
const seen = new Map<string, Use[]>();
/** What a set serves, most pressing first. Nothing for dishes that follow satellites or landing aircraft, jammers and decoy launchers. */
export function usesOf(id: string): Use[] {
  let u = seen.get(id); if (u) return u; const g = GEARS[id], j = g?.job ?? ''; u = USES[id] ?? [];
  if (!USES[id] && g && (g.kind === 'director' || g.kind === 'radar')) {
    if (/SS-N-|Regulus/.test(j)) u = ['ssm'];
    else if (/Main battery|Cruiser main|152 mm|Torpedo|Range ?find|ranging|Gunnery ranging/i.test(j) && !/Barrage/.test(j)) u = ['main', 'sec'];
    else if (/guidance|illuminator|Talos|Sea Sparrow director|^Missile director/.test(j)) u = ['sam'];
    else if (/missile|Seacat|Crotale|Barak|Aspide|Sea Sparrow/i.test(j)) u = ['sam', 'aa', 'sec', 'main'];
    else if (/High-angle|Anti-aircraft|anti-aircraft|Light|40 mm|30 mm|AK-630|Close-in|Barrage/.test(j)) u = ['aa'];
    else u = ['aa', 'sec', 'main'];
  }
  seen.set(id, u); return u;
}
/** Illuminators that belong to one kind of missile, on ships that carry several. */
const FOR: Record<string, RegExp> = { topdome: /^san6/, tombstone: /rifm|san6/, frontdome: /san7|shtil|hhq16/, popgroup: /san4/, peelgroup: /san1/, crosssword: /san9/, fansong: /san2/, hotflash: /kortik/, spg49: /talos/, spw2: /talos/, spg55: /terrier|sm1er|sm2er/, spq5: /terrier/, mk95: /ssparrow|essm|mk48|mk57$|bpdms/, mk115: /bpdms|ssparrow/, t901: /seaslug/, t910: /seawolf/, t911: /seawolf/, mrs3: /seacat/, t342: /hhq61/, t345: /hhq7/, drbr51: /masurca/, scoop: /ssn3/, trapdoor: /bazalt/, headlight: /san3|ssn14|suwn/, eyebowl: /ssn14|rastrub/ };
const fits = (id: string, a: Aim) => !a.w || (a.use !== 'sam' && a.use !== 'ssm') || !FOR[id] || FOR[id].test(a.w);
/** Turning and tipping speed, rad/s: heavy rangefinder houses are slow, illuminators quick. */
export const speedOf = (id: string) => { const g = GEARS[id]; if (!g) return 0.7; const m = usesOf(id)[0] === 'main'; return g.w > 7 ? 0.14 : m ? 0.25 : g.w > 3.5 ? 0.5 : g.year < 1950 ? 0.6 : 1.1; };

/** Directions the ship's own structure hides from a set, in steps of 10 degrees clockwise from the bow. A slim mast or a platform overhead does not count. */
export function blindOf(s: { x: number; y: number; z: number }, hull: number[], tall = 1.6): boolean[] {
  const N = 36, bad = new Array<boolean>(N).fill(false), z = s.z + tall;
  for (let i = 0; i < hull.length; i += 9) {
    if (Math.max(hull[i + 2], hull[i + 5], hull[i + 8]) < z + 0.4) continue; let lo = 9, hi = -9, near = 1e9, top = -1e9, a0 = 0;
    for (let j = 0; j < 9; j += 3) { const dx = hull[i + j] - s.x, dy = hull[i + j + 1] - s.y, d = Math.hypot(dx, dy); let a = Math.atan2(-dy, dx); if (!j) a0 = a; a = a0 + wrap(a - a0); lo = j ? Math.min(lo, a) : a; hi = j ? Math.max(hi, a) : a; near = Math.min(near, d); top = Math.max(top, hull[i + j + 2]); }
    if (near < 1.8 || near > 70 || (top - z) / near < 0.12 || (Math.min(hull[i + 2], hull[i + 5], hull[i + 8]) - z) / near > 0.5 || hi - lo > 2.4) continue; for (let q = Math.floor(lo / (6.28319 / N)); q <= Math.floor(hi / (6.28319 / N)); q++) bad[((q % N) + N) % N] = true;
  }
  const at = (i: number) => bad[((i % N) + N) % N]; return bad.map((b, i) => b && !((!at(i - 1) && !at(i + 1)) || (!at(i - 1) && !at(i + 2)) || (!at(i - 2) && !at(i + 1))));
}
const hidden = (blind: boolean[] | undefined, brg: number) => !!blind && blind[Math.floor((((brg % 6.28319) + 6.28319) % 6.28319) / (6.28319 / blind.length)) % blind.length];

/** Nearest bearing to `brg` that the set can see. */
export function clearOf(blind: boolean[] | undefined, brg: number) { if (!hidden(blind, brg)) return brg; for (let d = 0.05; d < Math.PI; d += 0.05) for (const s of [1, -1]) if (!hidden(blind, brg + s * d)) return brg + s * d; return brg; }

/** At rest no director stares into a funnel or a tower: one of a pair turns to the open side, one on the middle line looks the other way. */
export function settle(spins: Spin[], hull: number[]) {
  for (const s of spins) {
    if (s.kind !== 'track' || !s.gear || !usesOf(s.gear).length) continue; const blind = blindOf(s, hull), at = (brg: number) => [-0.1745, 0, 0.1745].filter((d) => hidden(blind, brg + d + 0.01)).length, own = -s.rest; if (at(own) < 2) continue;
    if (spins.some((o) => o !== s && o.gear === s.gear && Math.abs(o.x - s.x) < 0.5 && Math.abs(o.z - s.z) < 0.5 && Math.abs(o.y - s.y) > 2)) { for (let d = 0.1; d < Math.PI; d += 0.1) { const b = [own + d, own - d].find((q) => !at(q)); if (b !== undefined) { s.rest = -wrap(b); break; } } }
    else if (!at(own + Math.PI) && [-0.35, 0.35].some((d) => hidden(blind, own + d + 0.01))) s.rest = wrap(s.rest + Math.PI);
  }
}

export interface Tracker { s: Spin; blind?: boolean[]; /** target it is on, to stay with it */ on?: string }
/** Share the targets out among the directors: each takes the most pressing job it can do and can see, and they spread over the targets before doubling up. */
export function share(ds: Tracker[], aims: Aim[]): (Aim | null)[] {
  if (!aims.length) { for (const d of ds) d.on = undefined; return ds.map(() => null); }
  const load = new Map<string, number>(), out: (Aim | null)[] = ds.map(() => null);
  // The choosiest sets pick first, so that a set able to do anything does not take their only job.
  const order = ds.map((_, i) => i).sort((a, b) => usesOf(ds[a].s.gear ?? '').length - usesOf(ds[b].s.gear ?? '').length || a - b);
  for (const i of order) {
    const d = ds[i], id = d.s.gear, use: Use[] = id ? usesOf(id) : ['aa', 'main', 'sec']; let best: Aim | null = null, bs = -1e9;
    for (const a of aims) {
      const u = use.indexOf(a.use); if (u < 0 || (id && !fits(id, a)) || hidden(d.blind, a.brg)) continue;
      const v = -u * 2 - (load.get(a.use + a.key) ?? 0) * 5 + (d.on === a.key ? 1.5 : 0) - Math.abs(wrap(a.brg + d.s.rest)) * 0.6; if (v > bs) { bs = v; best = a; }
    }
    out[i] = best; d.on = best?.key; if (best) load.set(best.use + best.key, (load.get(best.use + best.key) ?? 0) + 1);
  }
  return out;
}

/** Seconds before the hit at which a missile that flies most of the way by itself needs its target lit up; others need it all the way. */
const LATE = /^(sm2|essm|mk57|hhq16|shtilvl)/;
/** Everything the ship's guns and missiles are aimed at just now. */
export function aimsOf(w: World, s: Ship): Aim[] {
  const out = new Map<string, Aim>(), put = (use: Use, x: number, y: number, z: number, key: string, id?: string) => { const k = use + key + (use === 'sam' || use === 'ssm' ? id : ''); if (!out.has(k)) out.set(k, { use, brg: wrap(bearing(s.x, s.y, x, y) - s.hdg), elev: Math.max(0, Math.atan2(z - s.cls.top * 0.7, Math.max(30, Math.hypot(x - s.x, y - s.y)))), key, w: id }); };
  // Missiles on their way come first.
  for (const m of w.missiles) { if (m.from !== s.id || m.dead) continue; if (m.air) { if (m.w.active) continue; const o = w.air(m.tgt); if (o && !o.dead && (!LATE.test(m.w.id) || Math.hypot(o.x - m.x, o.y - m.y, o.z - m.z) < (m.w.speed + o.v) * 14)) put('sam', o.x, o.y, o.z, 'a' + o.uid, m.w.id); } else if (m.w.role === 'asw' || m.phase === 'boost' || m.phase === 'cruise') put('ssm', m.tx, m.ty, 0, 's' + m.tgt, m.w.id); }
  let big = 0; for (const d of s.cls.batteries) { const q = WEAPONS[s.cls.mounts[d.mounts[0]].w]; if (q.kind === 'gun') big = Math.max(big, q.cal); }
  s.cls.batteries.forEach((d, i) => {
    const b = s.bats[i], q = WEAPONS[s.cls.mounts[d.mounts[0]].w]; if (q.kind !== 'gun' && q.kind !== 'msl') return;
    const sam = q.kind === 'msl' && q.role === 'sam', air = new Set<number>(); if (b.airId >= 0) air.add(b.airId); for (const mi of d.mounts) { const m = s.mounts[mi]; if (m.air >= 0 && m.hp > 0) air.add(m.air); }
    for (const id of air) { const o = w.air(id); if (o && !o.dead && !(sam && ((q as Missile).active || LATE.test(q.id)))) put(sam ? 'sam' : 'aa', o.x, o.y, o.z, 'a' + id, sam ? q.id : undefined); }
    if (sam) return; const use: Use = q.kind === 'msl' ? 'ssm' : q.cal > big * 0.8 ? 'main' : 'sec', c = b.targetId >= 0 ? w.contact(s.side, b.targetId) : undefined; if (c) put(use, c.x, c.y, 0, 's' + c.id, q.id); else if (b.aim) put(use, b.aim.x, b.aim.y, 0, 'p' + i, q.id);
  });
  // With nothing being fired at, the gun directors hold the chosen target.
  if (s.targetId >= 0) { const c = w.contact(s.side, s.targetId); if (c && w.ships[c.id].depth < 2) for (const u of ['main', 'sec'] as const) if (![...out.values()].some((a) => a.use === u)) put(u, c.x, c.y, 0, 's' + c.id); }
  return [...out.values()];
}
