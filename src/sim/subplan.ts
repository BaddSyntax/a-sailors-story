import { cls } from './shipdef.ts';
import type { MountDef, Nation, ShipClass } from './shipdef.ts';
import { WEAPONS } from './weapons.ts';
import { GEARS } from './gear.ts';
import { SUBS, subHull } from './ships_mod.ts';
import { PLANES } from './planedefs.ts';
import { GEAR } from './floatgear.ts';
import './weapons_plan.ts';
import './weapons_subs.ts';

import { ASTOR, SLBM, SUBROC, cutOf } from './hatches.ts';
import type { Hat } from './hatches.ts';
/* Submarines as short plans. A plan says what can be read off a side view; the class data and the drawn boat both come
   from it. Positions along the boat are percent of the length from the stern (0) to the bow (100). Heights are metres
   above the surfaced waterline and half widths are metres, unless a line says otherwise. */

/** old: narrow casing on a rounded hull with saddle tanks. fleet: long broad deck, twin screws. snort: streamlined, flush deck.
 *  drop: teardrop, one screw. tube: long round hull. double: round but wider than deep, with a flat back. */
export type SubForm = 'old' | 'fleet' | 'snort' | 'drop' | 'tube' | 'double';
/** conning tower or platform: after end, fore end, half width, height of the top; then the ends at the top where the walls slope */
export type Tower = [number, number, number, number, number?, number?];
export interface SubPlan {
  id: string; name: string; cls: string; nation: Nation; role?: string; /** one version of a class built or refitted in several: id of the family's first version, what this one is called ("Flight IIA"), and how it differs. The first version names itself. */ batch?: [string, string, string]; year: number; blurb: string; /** hull colour */ col?: number;
  /** length, beam, draft */ dim: [number, number, number]; /** surfaced and submerged displacement */ t: [number, number]; /** speed surfaced and submerged */ kts: [number, number]; power: string; crew: number; range: string; /** diving depth, m */ depth?: number;
  /** submerged endurance, nautical miles; 0 for a nuclear boat */ batt?: number; noise?: number; /** reach of the listening gear, m */ hear?: number;
  form: SubForm; /** top of the boat, pairs of position and height. For the round forms one number: the freeboard. */ deck: number[] | number;
  /** length of the rounded nose, percent */ nose?: number; /** round hulls: where the stern begins to narrow. Boats: how fine the ends are, 1 being usual */ run?: number; /** casing: from, to, half width, height */ cas?: [number, number, number, number];
  /** humps and casings over missiles and turtlebacks: from, to, half width, height above the hull, lengths of the slopes aft and forward, percent */ hump?: [number, number, number, number, number?, number?][];
  /** missile hatches: from, to, rows, half spacing, radius (or half width) and, for oblong covers, half length */ hat?: [number, number, number, number, number, number?][]; /** hatches at the front of the list that hold no missiles */ spare?: number;
  tower: Tower; /** open bridge on top, or a closed sail */ open?: 0 | 1; /** periscope standards on the tower */ shear?: Tower; /** gun platforms and steps; the seventh number is the height of the underside when it overhangs, the eighth picks bare 0, rail 1 or bulwark 2 */ lv?: [number, number, number, number, number?, number?, number?, (0 | 1 | 2)?][];
  /** domes and fairings on the deck: position, length m, half width m, height above the deck, metres to each side for a pair */ dome?: [number, number, number, number, number?][]; /** towed array pod on the upper rudder: length, radius, m */ pod?: [number, number];
  /** periscopes, masts and aerials: position, top, sort. p periscope, s snorkel, e warning receiver, w whip, c housed, or a gear id */ up: [number, number, string?][];
  /** missile containers that tilt up out of the deck, one each side: from, to, percent. The missiles themselves are entered under guns. */ cont?: [number, number][];
  /** windows in the front of the sail */ glass?: 1; /** wireless masts on the casing: position, top, and the radar on it if any */ poles?: [number, number, string?][]; /** no jumping wire */ nowire?: 1; cutter?: 1;
  /** bow planes: position, height */ bp?: [number, number]; /** planes on the sail: position, height, half span */ sp?: [number, number, number]; /** upper rudder: height above the water */ fin?: number; /** X-shaped tail */ cross?: 1; /** torpedo tubes angled out amidships, so none show on the bow */ mid?: 1;
  /** aircraft: types and numbers; place of one inside the hangar and of the door; catapult or stand from, to, percent; half width and height of the door;
   *  crane: position, side in metres, reach. `wet`: no catapult, hoisted out and flown off the water */
  hangar?: { air: [string, number][]; x: number; door: number; cat: [number, number]; w: number; h: number; crane: [number, number, number]; wet?: 1 };
  /** mines: weapon and how many. They leave through round doors in the stern (height of their middle, half spacing), through upright shafts
   *  (from, to, how many in a row, half spacing, radius), or over rails inside the casing and out of doors at its after end. */
  mines?: { w: string; n: number; tubes?: [number, number]; shafts?: [number, number, number, number, number][]; rails?: 1; /** charges carried against the sides */ saddle?: 1 };
  /** torpedo tubes or charges outside the hull, one each side: from, to, half spacing, height of the axis, radius */ ext?: [number, number, number, number, number][]; /** built without weapons */ unarmed?: 1;
  /** torpedoes: weapon, bow tubes, stern tubes, beam or deck tubes, how many carried */ torp: [string, number, number?, number?, number?][];
  /** guns and missiles: weapon, position, side as half widths in m, rounds */ guns?: [string, number, number?, number?][]; labels?: Record<string, string>; fix?: Partial<Omit<ShipClass, 'mounts' | 'batteries' | 'id'>>;
}

/** Fair curve through pairs of position and value that never overshoots them. */
export function fair(p: number[]) {
  const n = p.length / 2, X = (i: number) => p[i * 2], Y = (i: number) => p[i * 2 + 1], h: number[] = [], s: number[] = [], m: number[] = []; for (let i = 0; i < n - 1; i++) { h.push(X(i + 1) - X(i) || 1e-6); s.push((Y(i + 1) - Y(i)) / h[i]); }
  for (let i = 0; i < n; i++) m.push(n === 1 ? 0 : i === 0 ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : (2 * s[i - 1] * s[i]) / (s[i - 1] + s[i]));
  return (x: number) => { if (x <= X(0)) return Y(0); if (x >= X(n - 1)) return Y(n - 1); let i = 0; while (X(i + 1) < x) i++; const t = (x - X(i)) / h[i], a = t * t, b = a * t; return Y(i) * (2 * b - 3 * a + 1) + h[i] * m[i] * (b - 2 * a + t) + Y(i + 1) * (3 * a - 2 * b) + h[i] * m[i + 1] * (b - a); };
}
const W = { old: [0, 0.06, 7, 0.27, 17.5, 0.62, 34, 0.95, 50, 1, 64, 0.935, 78, 0.67, 89, 0.38, 100, 0.15], fleet: [0, 0.07, 4, 0.24, 11, 0.52, 22, 0.82, 36, 0.98, 50, 1, 64, 0.95, 76, 0.74, 87, 0.45, 94, 0.27, 100, 0.13], snort: [0, 0.05, 6, 0.24, 16, 0.55, 32, 0.9, 50, 1, 66, 0.98, 79, 0.76, 90, 0.46, 100, 0.2] };
const KEEL = { old: [0, 0.14, 7, 0.47, 17.5, 0.8, 34, 0.97, 50, 1, 78, 0.98, 89, 0.92, 100, 0.72], fleet: [0, 0.05, 4, 0.26, 11, 0.6, 22, 0.9, 36, 1, 78, 1, 90, 0.94, 100, 0.76], snort: [0, 0.38, 5, 0.6, 16, 0.85, 34, 0.98, 50, 1, 80, 0.99, 91, 0.94, 100, 0.84] };
export type BoatForm = 'old' | 'fleet' | 'snort';
export const isBoat = (p: SubPlan): p is SubPlan & { form: BoatForm; deck: number[] } => p.form === 'old' || p.form === 'fleet' || p.form === 'snort';
/** Lines of a plan: deck height, keel depth and half beam at a position in percent. */
export interface SubLines { deck: (u: number) => number; keel: (u: number) => number; hb: (u: number) => number; /** casing: height it adds, and half width */ cas: (u: number) => number; casing?: [number, number, number, number]; axis: number; tail: number; /** half the depth of a round hull */ vr: number; /** roundness of the section above and below its widest part, 2 being an ellipse, and the length of the nose in percent */ nt: number; nb: number; nose: number }
/** How the half width of a section falls away towards its top and bottom. */
const curveTo = (k: number, n: number) => Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, k), n)), 1 / n);
/** Displacement of the closed hull, tonnes. The casing and the space right under the deck of a boat flood, so they do not count. */
export function tonnes(p: SubPlan, l: SubLines = subLines(p)) {
  const [L, , T] = p.dim, n = 50, k = 12, boat = isBoat(p); let v = 0;
  for (let i = 0; i < n; i++) { const u = ((i + 0.5) / n) * 100, hi = Math.max(l.deck(u) - l.cas(u), 0.02 - l.keel(u)), top = hi - (boat ? Math.max(0, hi) * (p.form === 'snort' ? 0.5 : 0.35) : 0), lo = -l.keel(u), m = boat ? Math.min(hi - 0.02, -T * 0.2) : (hi + lo) / 2, dz = (top - lo) / k; let a = 0; for (let j = 0; j < k; j++) { const z = lo + (j + 0.5) * dz; a += z > m ? curveTo((z - m) / (hi - m), l.nt) : curveTo((m - z) / Math.max(0.01, m - lo), l.nb); } v += a * dz * 2 * l.hb(u) * (L / n); }
  return v * 1.025;
}
const cache = new Map<string, SubLines>();
export function subLines(p: SubPlan): SubLines {
  let l = cache.get(p.id); if (l) return l; let lo = -1.35, hi = 1; const off = (s: number) => tonnes(p, linesAt(p, s)) - p.t[1];
  // Fuller or leaner in the bilge and towards the ends, until the hull displaces what the boat did.
  if (off(hi) < 0) lo = hi; else if (off(lo) > 0) hi = lo; else for (let i = 0; i < 9; i++) { const s = (lo + hi) / 2; if (off(s) > 0) hi = s; else lo = s; } l = linesAt(p, (lo + hi) / 2); cache.set(p.id, l); return l;
}
/** The lines at a given fullness, from -1.35 for the leanest to 1. */
function linesAt(p: SubPlan, s: number): SubLines {
  const [, B, T] = p.dim, nb = 2.05 + (s > 0 ? 0.6 : 0.4) * s; let l: SubLines;
  if (isBoat(p)) {
    const d = fair(p.deck), k = fair(KEEL[p.form]), w = fair(W[p.form]), c = p.cas ?? (p.form === 'old' ? [6, 97, B * 0.19, 0.6] : p.form === 'fleet' ? [4, 97, B * 0.24, 0.7] : undefined) as SubLines['casing'];
    l = { deck: d, keel: (u) => k(u) * T, hb: (u) => (w(u) ** (p.form === 'snort' && u > 60 ? (1 + ((p.run ?? 1) - 1) * 0.2) * (1 - s * 0.45) : (p.run ?? 1) * (1 - s * (s > 0 ? 0.35 : 0.6))) * B) / 2, casing: c, cas: (u) => (!c || u <= c[0] || u >= c[1] ? 0 : c[3] * Math.sin(Math.min(1, ((u - c[0]) / (c[1] - c[0])) * 6, ((c[1] - u) / (c[1] - c[0])) * 9) * 1.5708)), axis: T * 0.45, tail: T * 0.42, vr: B / 2, nt: p.form === 'old' ? 2.2 : p.form === 'fleet' ? 2.3 : 2.7, nb, nose: p.nose ?? (p.form === 'old' ? 6.5 : p.form === 'fleet' ? 7 : 3.4) };
  } else {
    const free = p.deck as number, vr = p.form === 'double' ? (free + T) / 2 : B / 2, axis = vr - free, N = (p.nose ?? (p.form === 'drop' ? 34 : 13)) * (1 - 0.35 * s), R = (p.run ?? (p.form === 'drop' ? 55 : 36)) * (1 - 0.3 * s), a = 0.07, r = (u: number) => (u > 100 - N ? Math.sqrt(Math.max(0, 1 - ((u - 100 + N) / N) ** 2.15)) : u < R ? a + (1 - a) * Math.sin((Math.max(0, u) / R) * Math.PI / 2) ** ((p.form === 'drop' ? 0.92 : 0.85) * (1 - 0.4 * s)) : 1);
    l = { deck: (u) => r(u) * vr - axis, keel: (u) => r(u) * vr + axis, hb: (u) => (r(u) * B) / 2, cas: () => 0, axis, tail: axis, vr, nt: p.form === 'double' ? 2.35 : 2, nb: p.form === 'double' ? nb : 2, nose: N };
  }
  return l;
}
export const X = (p: { dim: number[] }, u: number) => (u / 100 - 0.5) * p.dim[0];
/** Top of whatever is on the centre line at a position: deck, hump, platform or tower. */
export function subTop(p: SubPlan, u: number, tower = true) {
  const l = subLines(p); let z = l.deck(u); for (const [a, b, , h, s = 5, f = 5] of p.hump ?? []) if (u > a && u < b) z = Math.max(z, l.deck(u) + h * Math.sin(Math.min(1, (u - a) / s, (b - u) / f) * 1.5708));
  if (tower) for (const t of [p.tower, ...(p.lv ?? [])]) if (u >= t[0] && u <= t[1]) z = Math.max(z, t[3] - (t === p.tower && isOpen(p) ? 1 : 0)); return z;
}
/** The aircraft a boat can carry, as far as the game knows the types. */
export const planesOf = (p: SubPlan) => (p.hangar?.air ?? []).filter(([t]) => PLANES[t]);
/** Catapult, crane and hangar of a boat with a floatplane. The rails follow the slope of the deck. */
export function hangarGear(p: SubPlan): (typeof GEAR)[string] {
  const h = p.hangar!, l = subLines(p), a = Math.min(...h.cat), b = Math.max(...h.cat), len = X(p, b) - X(p, a), m = (a + b) / 2, slope = (l.deck(b) - l.deck(a)) / len, r = (v: number) => +v.toFixed(3); let z = 0; for (let i = 0; i <= 12; i++) { const u = a + ((b - a) * i) / 12; z = Math.max(z, l.deck(u) - slope * (X(p, u) - X(p, m))); }
  const [cu, cy, cl] = h.crane; return { cats: [{ x: r(X(p, m)), y: 0, z: r(z + 0.6), l: r(len), rot: 0, to: 0, slope: r(slope) }], cranes: [{ x: r(X(p, cu)), y: cy, z: r(l.deck(cu) + 0.5), l: cl, up: 5.4, rot: 0 }], shed: { x: r(X(p, h.x)), door: r(X(p, h.door)) }, ...(h.wet ? { wet: true } : {}) };
}
export const isOpen = (p: SubPlan) => (p.open ?? (p.year < 1946 ? 1 : 0)) === 1;
const LABELS: Record<string, string> = { bow: 'Bow torpedoes', stern: 'Stern torpedoes', beam: 'Trainable torpedo tubes', asw: 'Homing torpedoes', aswst: 'Homing torpedoes, stern', gun: 'Deck gun', aa: 'Light guns', ssm: 'Anti-ship missiles', mine: 'Mines', slbm: 'Ballistic missiles', rkt: 'Anti-submarine missiles', nuk: 'Nuclear torpedoes' };
/** The hatches of a boat, from forward, each with its place in percent. */
const hatches = (p: SubPlan) => (p.hat ?? []).flatMap(([a, b, n, d, r, l], g) => Array.from({ length: n }, (_, i) => (n > 1 ? b + ((a - b) * i) / (n - 1) : a)).flatMap((u) => (d ? [1, -1] : [0]).map((s) => ({ u, g, h: { x: +X(p, u).toFixed(2), y: s * d, r, ...(l ? { l, lean: 0.62 } : cutOf(p.id) ? { cut: cutOf(p.id) } : {}) } as Hat }))));
/** Every hatch belongs to the missile entered nearest to it. */
function covers(p: SubPlan, u: number): Hat[] | undefined {
  const at = (p.guns ?? []).filter(([w]) => { const k = WEAPONS[w]; return k?.kind === 'msl' && !k.train && !/^(ssn3|regulus)/.test(w); }).map((q) => q[1]), l = hatches(p).slice(p.spare ?? 0).filter((q) => Math.min(...at.map((v) => Math.abs(v - q.u))) === Math.abs(u - q.u)).map((q) => q.h); return l.length ? l : undefined;
}
function mountsOf(p: SubPlan): MountDef[] {
  const out: MountDef[] = [], [L, , T] = p.dim, late = p.year > 1945;
  for (const [w, bow, stern = 0, beam = 0, all] of p.torp) {
    const k = WEAPONS[w]; if (!k) throw new Error(`${p.id}: unknown weapon ${w}`); const n = bow + stern + beam, tot = all ?? Math.round(n * (n > 4 ? 2 : 1.7)), arc = late ? 100 : 45, share = (q: number) => Math.max(q, Math.round((tot * q) / n)), dual = k.kind === 'msl' ? (k.role === 'asw' ? 'rkt' : 'ssm') : k.kind === 'torp' && k.asw ? 'asw' : '';
    if (bow) out.push({ w, x: +(L * 0.44).toFixed(1), y: 0, z: -T * 0.5, face: 0, arc: k.kind === 'msl' ? 180 : arc, b: dual || 'bow', rounds: share(bow), ...(k.kind === 'torp' ? { tubes: bow } : {}) });
    if (stern) out.push({ w: w === 'mk14b' ? 'mk14s' : w === 'g7e4' ? 'g7e1' : w === 'g6b' ? 'g6s' : w, x: -L * 0.42, y: 0, z: -T * 0.45, face: 180, arc, b: dual === 'asw' ? 'aswst' : 'stern', rounds: share(stern), tubes: stern });
    if (beam) out.push({ w, x: -L * 0.1, y: 0, z: -0.6, face: 90, arc: 170, b: 'beam', rounds: share(beam), tubes: beam });
  }
  if (SUBROC.test(p.id)) out.push({ w: 'subroc', x: +(L * 0.44).toFixed(1), y: 0, z: -T * 0.5, face: 0, arc: 180, b: 'rkt', rounds: 2 });
  if (ASTOR.test(p.id) && p.year > 1955) out.push({ w: 'mk45f', x: +(L * 0.44).toFixed(1), y: 0, z: -T * 0.5, face: 0, arc: 100, b: 'nuk', rounds: 2, tubes: 1 });
  const sl = SLBM[p.id]; if (sl) { const h = hatches(p), m = h[Math.floor(h.length / 2)]; out.push({ w: sl, x: m.h.x, y: 0, z: 0, face: 0, arc: 180, b: 'slbm', rounds: h.length, hats: h.map((q) => q.h) }); }
  if (p.mines) {
    const { w, n, tubes, shafts, saddle } = p.mines; if (!WEAPONS[w]) throw new Error(`${p.id}: unknown weapon ${w}`); const at = (x: number, y: number, k: number) => out.push({ w, x: +x.toFixed(1), y, z: -1, face: 180, arc: 0, b: 'mine', rounds: k });
    if (shafts) { const all = shafts.reduce((a, q) => a + q[2] * (q[3] ? 2 : 1), 0); for (const [a, b, k, d] of shafts) for (const s of d ? [1, -1] : [0]) at(X(p, (a + b) / 2), s * Math.min(d, (p.cas?.[2] ?? d) + 0.4), Math.round((n * k) / all)); } else if (saddle) for (const s of [1, -1]) at(0, s * p.dim[1] * 0.5, n / 2); else if (tubes) for (const s of [1, -1]) at(-L * 0.47, s * tubes[1], n / 2); else at(-L * 0.45, 0, n);
  }
  for (const [w, u, y = 0, rounds] of p.guns ?? []) {
    const k = WEAPONS[w]; if (!k) throw new Error(`${p.id}: unknown weapon ${w}`); const x = X(p, u), aft = u < (p.tower[0] + p.tower[1]) / 2, z = +(subTop(p, u) + (k.kind === 'gun' ? 0.06 : 0)).toFixed(2), msl = k.kind !== 'gun', b = k.kind === 'torp' ? 'beam' : msl ? 'ssm' : k.kind === 'gun' && k.cal < 45 ? 'aa' : 'gun';
    for (const s of y ? [1, -1] : [0]) out.push({ w, x: +x.toFixed(2), y: s * y, z: msl && !k.train && k.kind === 'msl' && (k.launcher === 'vls' || w === 'granit24' || w === 'ssn9s') ? 0 : z, face: msl ? (w === 'ssn3c' ? 180 : 0) : aft ? 180 : 0, arc: msl ? 180 : u >= p.tower[0] && u <= p.tower[1] ? 180 : 150, b, ...(rounds ? { rounds } : {}), ...(msl && !y && covers(p, u) ? { hats: covers(p, u) } : {}) });
  }
  return out;
}
export const nuclear = (p: SubPlan) => /nuclear|reactor/.test(p.power);
function rules(p: SubPlan): Partial<ShipClass> {
  const [L, B] = p.dim, l = subLines(p), nk = nuclear(p), y = p.year, ru = p.nation === 'USSR' || p.nation === 'Russia' || p.nation === 'China', top = Math.max(p.tower[3], p.shear?.[3] ?? 0), age = Math.max(0, Math.min(1, (y - 1950) / 45));
  const hull = isBoat(p) ? Array.from({ length: 21 }, (_, i) => { const u = i * 5, c = l.casing && l.cas(u) > 0 ? Math.min(l.casing[2], l.hb(u)) : l.hb(u) * 0.55; return [i / 20, +Math.max(0.02, c / (B / 2)).toFixed(3), +Math.max(0.02, (l.hb(u) / (B / 2)) * 0.97).toFixed(3), +Math.max(0.1, l.deck(u)).toFixed(2)]; }) : subHull(L, B, l.axis, SUBS[p.id].r);
  const radar = [...p.up, ...(p.poles ?? [])].filter(([, , k]) => k && GEARS[k]?.kind === 'radar').map(([, z, k]) => ({ name: `${GEARS[k!].name} search`, range: Math.min(30, GEARS[k!].range ?? 18), h: Math.round(z), fc: false }));
  return {
    hull, citadel: [0, 0], superstr: [X(p, p.tower[0]), X(p, p.tower[1]), p.tower[2], top].map((v) => +v.toFixed(1)) as [number, number, number, number], eye: Math.round(Math.max(4, top)), top: Math.round(top + 2.5), turn: Math.round(L * (nk && y > 1970 ? 5.4 : 4.7)), accel: +(0.045 + 0.02 * Math.min(1, 60 / L)).toFixed(3), radar, searchlights: 0, smoke: false,
    sonar: { active: y > 1950 && !nk ? 4000 : 0, passive: p.hear ?? Math.round((y < 1920 ? 2500 : y < 1946 ? 9000 : (13000 + 27000 * age * age + (nk ? 3000 : 0)) * (ru ? 0.75 : 1)) / 100) * 100 },
    maxDepth: p.depth ?? (y < 1920 ? 50 : y < 1940 ? 90 : y < 1946 ? 120 : nk ? 300 : 200), battery: nk ? 1e12 : (p.batt || (y < 1920 ? 80 : y < 1946 ? 100 : 320)) * 1852,
    ...(y > 1945 ? { noise: p.noise ?? +(nk ? (ru ? 0.85 : 0.6) - (ru ? 0.55 : 0.44) * age : 0.32 - 0.16 * age).toFixed(2), decoys: y > 1960 ? 4 : 2 } : p.noise ? { noise: p.noise } : {}),
  };
}
export const SUBPLANS: Record<string, SubPlan> = {};
const HEAVY = ['hull', 'mounts', 'batteries', 'citadel', 'superstr', 'eye', 'top', 'turn', 'accel', 'radar', 'sonar'] as const;
/** The class data of a plan. The parts that need working out wait until somebody asks for them. */
export function subOf(p: SubPlan): ShipClass {
  SUBPLANS[p.id] = p; if (planesOf(p).length) GEAR[p.id] = hangarGear(p); const l = subLines(p); SUBS[p.id] = { axis: l.axis, tail: l.tail, r: (t) => l.hb(t * 100) / (p.dim[1] / 2) };
  const r = rules(p), plain = { ...(p.mines?.shafts?.some((q) => q[3]) ? { deckBeam: Math.max(...p.mines.shafts.map((q) => q[3])) + 0.3 } : {}), /* mine shafts in the saddle tanks, outside the casing */ id: p.id, name: p.name, cls: p.cls, ...(p.role ? { role: p.role } : {}), ...(p.batch ? { batch: p.batch } : {}), ...(planesOf(p).length ? { air: planesOf(p) } : {}), nation: p.nation, era: p.year < 1922 ? 'WW1' : p.year < 1950 ? 'WW2' : p.year < 1992 ? 'Cold War' : 'Modern', type: 'SS', year: p.year, blurb: p.blurb, L: p.dim[0], B: p.dim[1], T: p.dim[2], std: p.t[0], full: p.t[1], speed: p.kts[0], subSpeed: p.kts[1], power: p.power, crew: p.crew, range: p.range, belt: 0, deck: 0, turret: 0, tds: 0, maxDepth: r.maxDepth, battery: r.battery, ...('noise' in r ? { noise: r.noise } : {}), ...('decoys' in r ? { decoys: r.decoys } : {}), searchlights: 0, smoke: false } as unknown as ShipClass;
  const c = { ...plain }; let done: Partial<ShipClass> | null = null; const all = () => { if (!done) { const k = cls({ ...plain, ...r, ...p.fix, mounts: mountsOf(p) } as never, { ...LABELS, ...p.labels }); done = k; } return done; };
  for (const k of HEAVY) Object.defineProperty(c, k, { enumerable: true, configurable: true, get: () => { const v = all()[k]; Object.defineProperty(c, k, { value: v, enumerable: true, writable: true, configurable: true }); return v; } }); if (p.fix) Object.assign(c, Object.fromEntries(Object.entries(p.fix).filter(([k]) => !(HEAVY as readonly string[]).includes(k)))); return c;
}
export const subsOf = (list: SubPlan[]) => Object.fromEntries(list.map((p) => [p.id, subOf(p)]));
