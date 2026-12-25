import { CARRIES_X } from '#extra/data.ts';
import { readCarries } from '../sim/carry.ts';
import { CARRIES } from '../sim/carries.ts';
import { pathWords, surfaceReach } from '../sim/flightpath.ts';
import { packOf } from '../sim/cells.ts';
/* What the encyclopedia shows on a weapon page: the mount, facts about it (sim/mountinfo.ts), and what it fires (render/rounds.ts). */
import { Geo, K, hex, shade } from '../render/geo.ts';
import type { P2, V3 } from '../render/geo.ts';
import { PAINT, mountModel } from '../render/mounts.ts';
import type { MountModel } from '../render/mounts.ts';
import { missileModel } from '../render/planes.ts';
import { BOMBS, PLANES } from '../sim/planedefs.ts';
import type { Bomb } from '../sim/planedefs.ts';
import { SHIPS } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { MOUNTINFO } from '../sim/mountinfo.ts';
import { SUB_FISH } from '../sim/weapons_subs.ts';
import { roundsOf as realRounds } from '../render/rounds.ts';
import type { DepthCharge, Gun, Missile, Torpedo, Weapon } from '../sim/weapons.ts';
import { penetration, rangeTable, solve } from '../sim/ballistics.ts';

/** One thing a weapon fires, at true size. Mass in kg. */
export interface Round { name: string; kind: string; mass: number; model: Geo }
/** Facts about a mount. Weight in tonnes, elevation in degrees, rates per barrel per minute. */
export interface MountInfo { designation: string; nation: string; year: number; weight?: number; elevation?: [number, number]; train?: number; rate?: number; crew?: number; description?: string }

const ROUNDS: ((id: string) => Round[]) | null = realRounds;
const INFO: ((id: string) => Partial<MountInfo> | undefined) | null = (id) => MOUNTINFO[id];

export type Arm = Weapon | (Bomb & { kind: 'bomb' });
/** Every weapon there is, ship and air, with the bombs. */
export const ARMS: Record<string, Arm> = { ...Object.fromEntries(Object.values(BOMBS).map((b) => [b.id, { ...b, kind: 'bomb' as const }])), ...WEAPONS };
const carried = readCarries(CARRIES + CARRIES_X);
export const shipsWith = (id: string): [ShipClass, number][] => (carried.get(id) ?? []).filter((q) => SHIPS[q[0]]).map(([c, n]) => [SHIPS[c], Math.abs(n)]);
export const planesWith = (id: string) => Object.values(PLANES).filter((p) => p.loads.some((l) => l.stores.some((s) => s.w === id)));

/** Where a weapon came from, when it is not from the first navy here that carried it. */
const FROM: Record<string, string> = { exocet: 'France', aster15: 'France', aster30: 'France', goalkeeper: 'Netherlands', ikara: 'Australia', ram: 'USA', essm: 'USA', stingray: 'USA', mk46air: 'USA', uk30: 'Britain', de15_48: 'Germany', dbomb: 'USA', helios: 'USA', captor: 'USA' };
const PRE: [RegExp, string][] = [[/^(us|mk\d|agm|aim|gp|ap1|hvar|sm\d|tasm|harpoon|dcrail|kgun|fido|gbu|vlasroc|asroc)(?!8u|12air)/, 'USA'], [/^(uk|mk8u|mk12air|sea|squid|limbo)/, 'Britain'], [/^(de|g7|g6|sc2|hs2|fritz|mineem|minelm|t5$|lut|dm2)/, 'Germany'], [/^(jp|t9|type91)/, 'Japan'], [/^(ru|ss|sa[n]|kh|r60|ak|rbu|at1|ut40|fab|minekb|mineamd|test|bazalt|rastrub|kalibr|oniks|granit|uran|shkval)/, 'USSR'], [/^(cn|hh|yj)/, 'China'], [/^(kortik|kashtan|paket|redut|tsirkon|fizik)/, 'Russia']];
const auto = new Map<string, MountInfo>();
export function infoOf(id: string): MountInfo {
  let m = auto.get(id); if (!m) {
    const q = ARMS[id], s = shipsWith(id).map((x) => x[0]).sort((a, b) => a.year - b.year), p = planesWith(id), jet = p.some((x) => x.kind !== 'prop');
    m = { designation: q.name, nation: FROM[id] ?? PRE.find((x) => x[0].test(id))?.[1] ?? s[0]?.nation ?? p[0]?.nation ?? 'USA', year: s[0]?.year ?? (p.length && p.every((x) => x.year) ? Math.min(...p.map((x) => x.year!)) : undefined) ?? (jet || /^(captor|mineamd|ut40)/.test(id) ? 1975 : 1942), elevation: q.kind === 'gun' ? [0, q.maxElev] : undefined, train: q.kind !== 'bomb' && q.train ? q.train : undefined, rate: q.kind === 'gun' ? q.rof : undefined };
    for (const [k, v] of Object.entries(INFO?.(id) ?? {})) if (v !== undefined) (m as unknown as Record<string, unknown>)[k] = v; auto.set(id, m);
  }
  return m;
}
export function armType(q: Arm): string {
  if (q.kind === 'gun') return q.cal >= 200 ? 'Heavy gun' : q.cal >= 100 ? 'Medium gun' : 'Light and anti-aircraft gun';
  if (q.kind === 'torp') return carried.has(q.id) ? carried.get(q.id)!.some((k) => k[1] > 0) ? 'Torpedo tubes' : 'Submerged torpedo tubes' : 'Air-dropped torpedo';
  if (q.kind === 'dc') return q.mine ? 'Mine' : 'Depth charge or mortar'; if (q.kind === 'bomb') return q.rocket ? 'Rocket' : 'Bomb';
  return { ssm: 'Anti-ship missile', sam: 'Anti-aircraft missile', asw: 'Anti-submarine missile', aam: 'Air-to-air missile', arm: 'Anti-radar missile' }[q.role];
}

// ---- Mounts ------------------------------------------------------------------------------
const PAINTS: Record<string, [string, string]> = { USA: ['USA', 'usn80'], Britain: ['Britain', 'rn80'], Germany: ['Germany', 'bund'], Japan: ['Japan', 'Japan'], China: ['plan', 'plan'], Netherlands: ['rn80', 'rn80'], France: ['rn80', 'rn80'], Australia: ['rn80', 'rn80'], USSR: ['ussr', 'ussr'], Russia: ['ussr', 'ussr'] };
export const paintOf = (nation: string, year: number) => (PAINTS[nation] ?? PAINTS.USA)[year > 1955 ? 1 : 0];
const box = (g: Geo) => { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < g.p.length; i++) { a[i % 3] = Math.min(a[i % 3], g.p[i]); b[i % 3] = Math.max(b[i % 3], g.p[i]); } return { a, b }; };
export const extent = box;
/** Weapons that leave from another one's launcher and have only a stub of their own. */
const HOST: Record<string, string> = { harpoon13: 'sm1mr', asroc26: 'sm2mk26' };
/** The mount as it is shown by itself, or null for a weapon only aircraft carry. */
export function standOf(id: string): MountModel | null {
  const q = ARMS[id], i = infoOf(id); if (q.kind === 'bomb') return null; const paint = paintOf(i.nation, i.year), m = mountModel(HOST[id] ?? id, paint), p = PAINT[paint];
  if (m.plain && !shipsWith(id).length) return null;
  if (!m.base.p.length) { if (q.kind === 'dc' || !shipsWith(id).length) return null; const r = roundsOf(id)[0], e = r ? box(r.model) : { a: [-3, -0.27, 0], b: [3, 0.27, 0] }; return tubeNest(Math.min(8, q.kind === 'gun' ? 1 : q.tubes), Math.max(0.3, Math.min(e.b[1] - e.a[1], 1)) * 0.5, e.b[0] - e.a[0], paint); }
  const w = box(m.base); if (w.b[0] - w.a[0] > 0.6 || !m.cells) return m;
  // Cells that share a deck with others on board get a piece of deck of their own here.
  const g = new Geo(), xs = m.cells.map((c) => c[0]), ys = m.cells.map((c) => c[1]), x0 = Math.min(...xs) - 0.9, x1 = Math.max(...xs) + 0.9, y0 = Math.min(...ys) - 0.75, y1 = Math.max(...ys) + 0.75; g.box((x0 + x1) / 2, (y0 + y1) / 2, -0.5, x1 - x0, y1 - y0, 0.5, p.steel, shade(p.roof, 0.95), K.DECK); return { ...m, base: g };
}
/** Torpedo tubes inside a hull: a cut-away nest with the muzzles forward and the breeches aft. */
function tubeNest(n: number, r: number, len: number, paint: string): MountModel {
  const g = new Geo(), p = PAINT[paint] ?? PAINT.USA, R = r * 1.14, L = Math.max(2, len) * 1.06, cols = n < 2 ? 1 : 2, rows = Math.ceil(n / cols), brass = hex(0xa8863e);
  const at: P2[] = []; for (let i = 0; i < n; i++) at.push([cols === 1 ? 0 : i % 2 ? -R * 1.25 : R * 1.25, R * 1.6 + (rows - 1 - Math.floor(i / cols)) * R * 2.6]);
  for (const x of [-L * 0.36, L * 0.36]) g.box(x, 0, 0, 0.12, R * (cols === 1 ? 2.9 : 5.3), rows * R * 2.6 + R * 0.6, shade(p.steel, 0.75), shade(p.steel, 0.9));
  for (const [y, z] of at) {
    g.tube([-L / 2, y, z], [L / 2, y, z], R, R, p.steel, 20, K.CANVAS, false); g.tube([L / 2, y, z], [L / 2 + 0.01, y, z], R * 0.9, R * 0.9, hex(0x101214), 20, K.DARK);
    for (const u of [-0.49, -0.2, 0.1, 0.49]) g.tube([L * u - 0.05, y, z], [L * u + 0.05, y, z], R * 1.1, R * 1.1, shade(p.steel, 0.8), 20, K.CANVAS);
    g.tube([-L / 2 - 0.14, y, z], [-L / 2, y, z], R * 1.02, R * 1.12, brass, 20, K.CANVAS); g.tube([-L / 2 - 0.15, y, z], [-L / 2 - 0.13, y, z], R * 1.01, R * 1.01, shade(brass, 1.15), 20, K.CANVAS); for (let k = 0; k < 4; k++) { const a = k * 1.571 + 0.785; g.tube([-L / 2 - 0.24, y, z], [-L / 2 - 0.24, y + Math.cos(a) * R * 0.5, z + Math.sin(a) * R * 0.5], 0.018, 0.018, p.dark, 5); }
    g.tube([-L / 2 - 0.26, y, z], [-L / 2 - 0.1, y, z], 0.04, 0.04, p.dark, 8);
  }
  return { base: g, barrel: null, ys: [], tx: 0, tz: 0, muzzle: L / 2 };
}

// ---- Rounds ------------------------------------------------------------------------------
/** A body of revolution along x, nose forward and centred: [x as a fraction of length from the tail, radius as a fraction of r]. */
function lathe(g: Geo, len: number, r: number, line: P2[], col: (t: number) => V3, seg = 18, dx = 0) { g.skin(line.map(([t, k]) => Array.from({ length: seg }, (_, i): V3 => { const a = (i / seg) * 6.28319; return [(t - 0.5) * len + dx, Math.cos(a) * r * k, Math.sin(a) * r * k]; })), (i) => col((line[i][0] + line[i + 1][0]) / 2), K.CANVAS); }
const BRASS = hex(0xb48a3c), COPPER = hex(0xa2633a);
function shell(cal: number, len: number, body: number, tip: number, cased: boolean, caseLen: number): Geo {
  const g = new Geo(), r = cal / 2000, L = len * cal / 1000, bc = hex(body), tc = hex(tip), cl = cased ? caseLen * cal / 1000 : 0, mid = (L * 0.88 + cl) / 2, dx = cl ? mid - L / 2 : 0;
  const nose: P2[] = [[0, 0], [0, 0.88], [0.09, 0.98], [0.1, 1.03], [0.15, 1.03], [0.16, 0.985], [0.5, 1], [0.62, 0.96], [0.73, 0.83], [0.84, 0.61], [0.93, 0.34], [0.985, 0.1], [1, 0.02]];
  lathe(g, L, r, nose, (t) => (t > 0.095 && t < 0.155 ? COPPER : t > 0.72 ? tc : t > 0.52 && t < 0.62 ? shade(bc, 1.7) : bc), 20, dx);
  if (cl) lathe(g, cl, r, [[0, 0], [0, 1.24], [0.02, 1.24], [0.025, 1.14], [0.05, 1.14], [0.055, 1.18], [0.74, 1.1], [0.83, 1.05], [1, 1.05], [1, 0.99]], () => BRASS, 20, dx - L / 2 + L * 0.12 - cl / 2);
  return g;
}
/** Diameter and length, m, colour of the body, blades. */
const FISH: Record<string, [number, number, string?]> = {
  ...Object.fromEntries(Object.entries(SUB_FISH).map(([k, f]) => [k, [f[2], f[1]]])), mk15: [0.533, 7.32], mk15q: [0.533, 7.32], mk15t: [0.533, 7.32], mk8: [0.533, 6.5], mk14b: [0.533, 6.25], mk14s: [0.533, 6.25], g7e4: [0.533, 7.19], g7e1: [0.533, 7.19], g7a4: [0.533, 7.19], g7a3: [0.533, 7.19], g7a1: [0.533, 7.19], lut21: [0.533, 7.19], t5: [0.533, 7.19], t90: [0.61, 8.5], t93q: [0.61, 9], t93t: [0.61, 9], t95: [0.533, 7.15],
  type91: [0.45, 5.5], mk13: [0.569, 4.1], fido: [0.483, 2.13], mk12air: [0.45, 4.9], mk48: [0.533, 5.84], adcap: [0.533, 5.84], spearfish: [0.533, 7], dm2a4: [0.533, 6.6], tigerfish: [0.533, 6.46], fizik: [0.533, 7.2], mk32: [0.324, 2.59], mk32f: [0.324, 2.59], mk46air: [0.324, 2.59], stingray: [0.324, 2.59], paket: [0.324, 3.1], ut40air: [0.4, 3.4], at1: [0.45, 3.8],
  ru533t4: [0.533, 7.2], ru533t2: [0.533, 7.2], ru533t5: [0.533, 7.2], ru5365: [0.533, 7.2], ru5365k: [0.533, 7.2], ruset65: [0.533, 7.8], test71: [0.533, 7.9], ru533n: [0.533, 7.6], ru65: [0.65, 9.14], shkval: [0.533, 8.2], ukt2: [0.533, 6.9], ukt1b: [0.533, 6.9], ukt4: [0.533, 7.2], ukt3: [0.533, 7.2], mk8u: [0.533, 6.58], uk18b: [0.45, 5.4], det2: [0.5, 7], det1: [0.5, 7], det1b: [0.5, 7], g6b: [0.5, 6], g6s: [0.5, 6],
};
function fish(q: Torpedo): Round {
  const [d, len] = FISH[q.id] ?? [0.533, 7], g = new Geo(), r = d / 2, late = !!q.homing && q.speed > 20 || q.speed > 60, body = hex(late ? 0x3f5a50 : 0x8b8f8e), head = hex(late ? 0x1d2022 : 0x6f5a3e), w = 0.18;
  if (q.speed > 120) lathe(g, len, r, [[0, 0], [0, 0.62], [0.05, 0.72], [0.12, 0.9], [0.2, 1], [0.72, 1], [0.86, 0.66], [0.96, 0.36], [0.97, 0.42], [1, 0.42], [1, 0]], (t) => (t > 0.95 ? hex(0xb4b8b8) : t > 0.72 ? head : body));
  else {
    lathe(g, len, r, [[0.03, 0], [0.03, 0.13], [0.07, 0.3], [0.13, 0.68], [0.19, 0.93], [0.24, 1], [0.8, 1], [0.93, 1], [0.965, 0.92], [0.985, 0.76], [0.997, 0.45], [1, 0]], (t) => (t > 1 - w ? head : t < 0.24 ? shade(body, 0.85) : body));
    for (const x of [0.24, 0.5, 1 - w]) g.tube([(x - 0.5) * len, 0, 0], [(x - 0.5) * len + 0.03, 0, 0], r * 1.008, r * 1.008, shade(body, 0.6), 18, K.CANVAS, false);
    // Four fins, and two screws turning against each other.
    for (let k = 0; k < 4; k++) { const a = k * 1.5708, c = Math.cos(a), s = Math.sin(a), at = (x: number, h: number, o: number): V3 => [(x - 0.5) * len, c * h - s * o, s * h + c * o]; for (const o of [0.008, -0.008]) g.quad(at(0.17, r * 0.75, o), at(0.065, r * 0.2, o), at(0.065, r * 0.98, o), at(0.12, r * 0.98, o), shade(body, 0.7), K.CANVAS); }
    for (const [x, h] of [[0.045, 1], [0.022, -1]]) for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.28319, c = Math.cos(a), s = Math.sin(a), at = (h1: number, t: number): V3 => [(x - 0.5) * len + t * h * 0.35, c * h1 - s * t, s * h1 + c * t], b = r * 0.2; g.quad(at(r * 0.15, -b * 0.6), at(r * 0.8, -b), at(r * 0.8, b), at(r * 0.15, b * 0.6), BRASS, K.CANVAS); }
    g.tube([-len / 2, 0, 0], [-len * 0.42, 0, 0], r * 0.08, r * 0.2, BRASS, 10, K.CANVAS);
  }
  return { name: q.name.replace(/,? ?(fixed|bow|stern|submerged|quintuple|quadruple|triple|twin|single|torpedo|STWS|Mk 32|21"|53 cm|32 cm)? ?(triple |in )?tubes?(, Type 93|, Mk 15)?$/i, '').replace(/ (quintuple|quadruple|triple|twin|single)$/i, '').replace(/^53 cm$/, '53-65 torpedo') || q.name, kind: late ? 'Homing torpedo' : 'Torpedo', mass: Math.round(len * r * r * 3.1416 * 1080), model: g };
}
function missile(q: Missile): Round { const g = new Geo(); g.add(missileModel(q.id)); return { name: q.name.replace(/, .*$/, '').replace(/ missiles.*$/, ''), kind: armType(q), mass: Math.round(q.len * q.dia * q.dia * 0.785 * 1500), model: g }; }
function charge(q: DepthCharge): Round {
  const g = new Geo(), dk = hex(0x3b4146), v = q.charge;
  if (q.mine) {
    if (q.mine === 'contact') { const r = Math.max(0.35, Math.cbrt(v / 150) * 0.44); lathe(g, r * 2, r, Array.from({ length: 13 }, (_, i): P2 => { const a = (i / 12) * Math.PI; return [0.5 - Math.cos(a) * 0.5, Math.sin(a)]; }), () => dk, 24); for (const [e, n] of [[0.35, 6], [1.0, 3]]) for (let k = 0; k < n; k++) { const a = (k / n) * 6.283, d: V3 = [Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)]; g.tube(d.map((x) => x * r * 0.97) as V3, d.map((x) => x * (r + 0.13)) as V3, 0.035, 0.028, hex(0x6a6f70), 8); } g.cyl(0, 0, -r - 0.42, -r - 0.05, 0.42, 0.42, shade(dk, 0.8), shade(dk, 1.2), K.CANVAS, 1, 14); g.tube([0, 0, -r - 0.1], [0, 0, -r * 0.9], 0.05, 0.05, dk); for (const [x, y] of [[0.3, 0.42], [-0.3, 0.42], [0.3, -0.42], [-0.3, -0.42]]) g.tube([x, y - 0.03, -r - 0.42], [x, y + 0.03, -r - 0.42], 0.1, 0.1, dk, 10); }
    else { const cap = q.mine === 'captor', L = cap ? 3.7 : 2.4, r = cap ? 0.27 : 0.33; lathe(g, L, r, [[0, 0], [0, 0.95], [0.02, 1], [0.86, 1], [0.94, 0.86], [0.99, 0.5], [1, 0]], (t) => (t > 0.86 ? hex(0x9a9d98) : dk), 20); for (const x of [-0.3, 0, 0.3]) g.tube([x * L, 0, 0], [x * L + 0.05, 0, 0], r * 1.03, r * 1.03, shade(dk, 0.7), 20, K.CANVAS, false); }
    return { name: q.name, kind: q.mine === 'contact' ? 'Moored contact mine' : q.mine === 'captor' ? 'Mine that releases a homing torpedo' : 'Bottom mine', mass: Math.round(v * (q.mine === 'contact' ? 3.6 : 1.7)), model: g };
  }
  if (q.fwd) { // rocket or spigot bomb, with a ring tail
    const R = q.id === 'hedgehog' ? [0.18, 1.18] : q.id === 'squid' || q.id === 'limbo' ? [0.305, 1.6] : q.id === 'rbu1000' ? [0.3, 1.8] : [0.212, 1.83], r = R[0] / 2, L = R[1], ob = q.id === 'hedgehog'; lathe(g, L, r, [[0, 0], [0, 0.5], [0.05, ob ? 0.28 : 0.55], [ob ? 0.5 : 0.3, ob ? 0.28 : 0.6], [ob ? 0.6 : 0.36, 1], [0.9, 1], [0.97, 0.9], [1, 0.6], [1, 0]], (t) => (t > 0.93 ? BRASS : dk)); for (let k = 0; k < 4; k++) { const a = k * 1.5708 + 0.785, c = Math.cos(a), s = Math.sin(a); g.quad([-L / 2, c * r * 0.3, s * r * 0.3], [-L * 0.34, c * r * 0.3, s * r * 0.3], [-L * 0.36, c * r, s * r], [-L / 2, c * r, s * r], shade(dk, 1.4), K.CANVAS); } g.tube([-L / 2, 0, 0], [-L * 0.38, 0, 0], r, r, shade(dk, 1.2), 16, K.CANVAS, false);
  } else { const r = q.throw === 0 && v > 200 ? 0.3 : 0.23, L = v > 200 ? 0.71 : 0.7; g.cyl(0, 0, -L / 2, L / 2, r, r, dk, shade(dk, 1.3), K.CANVAS, 1, 22); for (const z of [-L / 2, -0.03, L / 2 - 0.05]) g.cyl(0, 0, z, z + 0.05, r * 1.04, r * 1.04, shade(dk, 0.75), shade(dk, 0.9), K.CANVAS, 1, 22); g.cyl(0, 0, L / 2, L / 2 + 0.05, 0.08, 0.08, BRASS, BRASS, K.CANVAS, 1, 12); }
  return { name: q.fwd ? 'Projectile' : `${v > 200 ? '600 lb' : v > 120 ? '300 lb' : v + ' kg'} depth charge`.replace(/^600 lb depth charge$/, q.name.includes('rail') ? '600 lb depth charge' : 'Depth charge'), kind: 'Depth charge', mass: Math.round(v * 1.35), model: g };
}
function drop(q: Bomb): Round {
  const g = new Geo(), r = q.cal / 2000, rocket = q.id === 'hvar', L = rocket ? 1.83 : Math.cbrt(q.mass / 227) * 1.65, col = hex(rocket ? 0x8b8f8e : q.ap ? 0x4a4f45 : 0x4f5a42);
  lathe(g, L, r, rocket ? [[0, 0], [0, 0.6], [0.02, 0.65], [0.6, 0.65], [0.64, 1], [0.86, 1], [0.95, 0.6], [1, 0.1]] : [[0, 0], [0.02, 0.2], [0.2, 0.55], [0.36, 0.95], [0.45, 1], [0.8, 0.98], [0.92, 0.7], [0.98, 0.3], [1, 0]], (t) => (t > 0.8 && t < 0.86 ? hex(0xc7a63c) : col));
  for (let k = 0; k < 4; k++) { const a = k * 1.5708 + 0.785, c = Math.cos(a), s = Math.sin(a), h = r * (rocket ? 1.9 : 1.15); g.quad([-L / 2, c * r * 0.2, s * r * 0.2], [-L * 0.3, c * r * 0.4, s * r * 0.4], [-L * 0.36, c * h, s * h], [-L / 2, c * h, s * h], shade(col, 0.8), K.CANVAS); }
  return { name: q.name, kind: rocket ? 'Rocket' : 'Bomb', mass: q.mass, model: g };
}
const pool = new Map<string, Round[]>();
export function roundsOf(id: string): Round[] {
  let l = pool.get(id); if (l) return l; l = ROUNDS?.(id) ?? []; if (!l.length) l = plain(ARMS[id]); pool.set(id, l); return l;
}
function plain(q: Arm): Round[] {
  if (q.kind === 'bomb') return [drop(q)]; if (q.kind === 'torp') return [fish(q)]; if (q.kind === 'dc') return [charge(q)];
  if (q.kind === 'msl') { const p = q.payload ? WEAPONS[q.payload] as Torpedo : null; return [missile(q), ...(p ? [{ ...fish(p), kind: 'Carried by the missile' }] : [])]; }
  if (q.beam) return []; const big = q.cal >= 200, small = q.cal < 60, cl = small ? 5 : q.len < 45 ? 5 : 5.6, name = q.cal >= 100 ? '' : `${q.cal} mm `;
  const r: Round[] = []; if (q.ap) r.push({ name: 'Armor-piercing shell', kind: 'Shell', mass: q.mass, model: shell(q.cal, big ? 4.2 : 4, 0x2c2f31, 0x1e2022, q.casing, big ? 2.4 : cl) });
  r.push({ name: `${name}${small ? 'round' : 'High-explosive shell'}`.replace(/^./, (c) => c.toUpperCase()), kind: 'Shell', mass: q.ap ? Math.round(q.mass * 0.93 * 10) / 10 : q.mass, model: shell(q.cal, q.cal < 60 ? 4.2 : 4.4, 0x54603f, 0x9c7f3a, q.casing, big ? 2.4 : cl) }); return r;
}

// ---- Figures -----------------------------------------------------------------------------
/** mm of face-hardened armor a gun gets through at several ranges, side and deck. */
export function holes(g: Gun): { range: number; belt: number; deck: number; v: number; tof: number }[] {
  if (g.beam || g.cal < 75) return []; const top = rangeTable(g).at(-1)!.range, step = [2000, 5000, 10000].find((s) => top / s <= 7) ?? 10000, o = [];
  for (let r = step; r < top; r += step) { const s = solve(g, r)!, p = penetration(g, s.v); o.push({ range: r, belt: p * Math.pow(Math.cos(s.fall), 1.2), deck: p * Math.pow(Math.sin(s.fall), 1.2), v: s.v, tof: s.tof }); } return o;
}
const km = (m: number) => (m >= 100000 ? Math.round(m / 1000) : (m / 1000).toFixed(1)) + ' km', kg = (m: number) => `${m >= 100 ? Math.round(m).toLocaleString() : +m.toFixed(m < 1 ? 3 : 1)} kg`;
export { km, kg };
/** Rows of figures for a weapon page. */
export function figures(id: string): [string, string][] {
  const q = ARMS[id], i = infoOf(id), o: [string, string][] = [], add = (a: string, b?: string | number | false) => { if (b || b === 0) o.push([a, String(b)]); };
  if (q.kind === 'gun') { add('Caliber', q.beam ? false : `${q.cal} mm, ${q.len} calibers long`); add('Barrels', q.barrels); add('Range', km(q.maxRange)); add('Muzzle velocity', q.beam ? false : `${q.v0} m/s`); add('Shell', q.beam ? false : kg(q.mass)); add('Rate of fire', q.beam ? false : `${i.rate ?? q.rof} a minute per barrel`); add('Mount armor', q.armor ? `${q.armor} mm` : false); }
  if (q.kind === 'torp') { const [d, l] = FISH[id] ?? [0, 0]; add('Diameter', d && `${Math.round(d * 1000)} mm`); add('Length', l && `${l} m`); add('Tubes', q.tubes); add('Speed', `${q.speed} kts`); add('Range', km(q.range)); add('Warhead', kg(q.warhead) + (q.nuke ? `, or ${q.nuke} kt nuclear` : '')); add('Guidance', q.homing ? { passive: 'Passive sound homing', active: 'Active sound homing', wake: 'Wake homing' }[q.homing] : 'Straight running'); add('Reload', q.reload ? `${Math.round(q.reload / 60)} min` : false); }
  if (q.kind === 'msl') { add('Range', km(q.range)); add('Nearest', q.min ? km(q.min) : false); add('Speed', `${Math.round(q.speed)} m/s, Mach ${(q.speed / 340).toFixed(1)}${q.sprint ? `, final dash ${Math.round(q.sprint)} m/s` : ''}`); add('Warhead', q.payload ? WEAPONS[q.payload].name : kg(q.warhead) + (q.nuke ? `, or ${q.nuke} kt nuclear` : '')); add('Length', `${q.len} m`); add('Diameter', `${Math.round(q.dia * 1000)} mm`); add('Ceiling', q.ceil ? `${q.ceil.toLocaleString()} m` : false); add('Flight path', q.role === 'sam' || q.role === 'aam' ? false : pathWords(q)); add('Homes on', q.role === 'arm' ? 'Radars that are switched on' : false); add('Against ships', surfaceReach(q) ? `In a pinch, up to ${km(surfaceReach(q))}` : false); if (shipsWith(id).length) { add(q.launcher === 'vls' ? 'Cells' : 'Rails or tubes', q.tubes / packOf(id)); add('To a cell', packOf(id) > 1 ? packOf(id) : false); add('Missiles carried', q.rounds); add('Between launches', `${q.gap} s`); add('Targets at once', q.channels > 1 ? q.channels : false); } }
  if (q.kind === 'dc') { add('Charge', q.nuke ? `${q.nuke} kt nuclear` : kg(q.charge)); add('Sinks at', q.mine ? false : `${q.sink} m/s`); add('Thrown ahead', q.fwd ? `${q.fwd.toLocaleString()} m` : false); add('Thrown abeam', q.throw ? `${q.throw} m` : false); add('Barrels', q.fwd || q.throw ? q.tubes : false); add('Carried', q.rounds); add('Reload', q.reload ? `${q.reload} s` : false); add('Set off by', q.mine ? { contact: 'Touch', influence: 'Magnetism, sound or pressure', captor: 'The sound of a submarine' }[q.mine] : false); }
  if (q.kind === 'bomb') { add('Weight', kg(q.mass)); add('Warhead', q.nuke ? `${q.nuke} kt nuclear` : false); add('Diameter', `${q.cal} mm`); add('Usual miss', `${q.cep} m`); add('Guided', q.guided ? 'Yes' : false); add('Armor-piercing', q.ap && id !== 'hvar' ? 'Yes' : false); }
  add('Also carried by', MOUNTINFO[id]?.users); add('Mount weight', i.weight && `${i.weight} t`); add('Elevation', i.elevation && q.kind !== 'bomb' && !(q.kind === 'gun' && q.beam) ? (INFO?.(id)?.elevation ? `${i.elevation[0]}° to ${i.elevation[1]}°` : `Up to ${i.elevation[1]}° against ships`) : false); add('Training', i.train ? `${i.train}° a second` : false); add('Crew', i.crew || false); return o;
}
