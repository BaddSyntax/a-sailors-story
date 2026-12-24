/* Checks on ships built from plans. Used by plans.test.ts and tools/plan.mjs. */
import { PLANS, isCase, layoutOf, shp } from '../sim/shipplan.ts';
import { formOf } from '../sim/hullform.ts';
import type { Plan } from '../sim/shipplan.ts';
import { SHIPS } from '../sim/ships.ts';
import { hullAt } from '../sim/shipdef.ts';
import { GEARS } from '../sim/gear.ts';
import type { ShipClass } from '../sim/shipdef.ts';
import type { Layout } from '../sim/shipplan.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { bodyOf, sweepFaults } from '../sim/sweep.ts';
import { buildHull } from '../render/hulls.ts';
import { mountModel } from '../render/mounts.ts';

const radius = new Map<string, number>();
/** Reach of the turning part of a mount, without the barrels. */
export function reachOf(w: string) { let r = radius.get(w); if (r === undefined) { const p = mountModel(w, 'USA').base.p; r = 0; for (let i = 0; i < p.length; i += 3) r = Math.max(r, Math.hypot(p[i], p[i + 1])); r = Math.min(r || 9, WEAPONS[w].size * 1.2); radius.set(w, r); } return r; }
const LIMIT: Record<string, number> = { BB: 90000, CV: 90000, CA: 75000, CG: 75000, CL: 65000, DD: 42000, PG: 30000, PT: 20000, AK: 50000, SS: 30000 };
/** How far from its mast an aerial may stand: hulls_plan draws a stayed bracket up to 5.4 m long, and a wide aerial needs one to swing clear. */
const reach = (id: string) => Math.max(2.5, Math.min(5.2, GEARS[id].w / 2 + 1.6));
/** Radars and directors: each stands on something, can turn a full circle, and keeps clear of its neighbours and the guns. */
/** Stands on a platform drawn round a mast: within its length, and at its height. */
const onDeck = (l: Layout, L: number, x: number, z: number) => l.items.some(({ q }) => { if (q[0] !== 'm' || !q[4]?.decks) return false; const d = q[4].decks, m = (q[1] / 100 - 0.5) * L; for (let i = 0; i < d.length; i += 4) if (x > m + d[i + 1] - 0.2 && x < m + d[i + 2] + 0.2 && Math.abs(z - d[i]) < 0.4) return true; return false; });
function gearFaults(fit: { id: string; x: number; y: number; z: number }[], l: Layout, c: ShipClass, bad: (w: string) => void) {
  const L = c.L, up = fit.filter((f) => f.z > 0 && GEARS[f.id].move !== 'fixed'), at = (f: { x: number }) => `at ${((f.x / L) * 100 + 50).toFixed(1)}%`, masts = l.items.map((q) => q.q).filter((q) => q[0] === 'm') as [string, number, number, string, { rake?: number }?][];
  up.forEach((f, i) => {
    const g = GEARS[f.id], r = g.w / 2, z0 = f.z + 0.8, z1 = f.z + 0.8 + g.h, onMast = masts.some((m) => Math.abs((m[1] / 100 - 0.5) * L - f.x) < reach(f.id) && m[2] >= f.z - 3) && f.z - l.top(f.x, f.y) > 4 || onDeck(l, L, f.x, f.z);
    if (!onMast && f.z - l.top(f.x, f.y) > 4.1) bad(`${f.id} ${at(f)} hangs ${(f.z - l.top(f.x, f.y)).toFixed(1)} m in the air`); if (l.top(f.x, f.y) > f.z + 0.3 && !onMast) bad(`${f.id} ${at(f)} is buried`);
    for (const s of l.solids) { const dx = Math.max(s.x0 - f.x, 0, f.x - s.x1), dy = Math.max(Math.abs(f.y - s.y) - Math.max(s.h0, s.h1), 0); if (s.z0 < z1 && s.z1 > z0 + 0.3 && Math.hypot(dx, dy) < r * 0.95 && !(onMast && s.thin)) bad(`${f.id} ${at(f)} cannot turn: ${l.items[s.part]?.q[0] ?? 'flight deck'} ${l.items[s.part]?.q[1] ?? ''} in the way`); }
    for (const o of up.slice(i + 1)) { const q = GEARS[o.id], d = Math.hypot(f.x - o.x, f.y - o.y); if (d < (r + q.w / 2) * 0.95 && f.z < o.z + 0.8 + q.h && o.z < z1) bad(`${f.id} ${at(f)} touches ${o.id} ${at(o)} (${d.toFixed(1)} m apart)`); }
    for (const m of c.mounts) { const k = WEAPONS[m.w], d = Math.hypot(f.x - m.x, f.y - m.y); if (m.z > 0 && !isCase(m.w) && d < (g.w + k.size) * 0.45 && m.z < z1 && m.z + Math.max(1.2, k.size * 0.4) > f.z) bad(`${f.id} ${at(f)} touches ${m.w} ${at(m)}`); }
  });
}
/** Tonnes the drawn underwater body displaces. */
export const drawnTonnes = (p: Plan) => formOf(p).tonnes();
export interface Fault { id: string; what: string; hard: boolean }
export function check(id: string, draw = true): { faults: Fault[]; tris: number; bytes: number; tonnes: number } {
  const p = PLANS[id], c = SHIPS[id], l = layoutOf(id), faults: Fault[] = [], bad = (what: string, hard = true) => faults.push({ id, what, hard }); let tris = 0;
  const [L, B, T] = p.dim, cb = p.t[1] / 1.025 / (L * B * T), tonnes = drawnTonnes(p); if (cb < (p.hull.twin || p.hull.tri ? 0.08 : 0.33) || cb > /* tankers and bulk carriers are nearly boxes */ (p.hull.form === 'box' ? 0.87 : 0.78)) bad(`displacement ${p.t[1]} t does not fit ${L} x ${B} x ${T} m (block ${cb.toFixed(2)})`); if (L / B < (p.hull.twin || p.hull.tri ? 1.8 : p.hull.disc /* she was round */ ? 1 : 3) || L / B > 13) bad('length to beam ' + (L / B).toFixed(1)); if (Math.abs(tonnes / p.t[1] - 1) > 0.03) bad(`drawn hull displaces ${Math.round(tonnes)} t against ${p.t[1]}: look at length, beam and draught`, Math.abs(tonnes / p.t[1] - 1) > 0.1);
  if (p.t[1] < p.t[0]) bad('full displacement below standard'); if (p.hull.bow === 'ram' && (p.hull.rake ?? 0) < 0) bad('ram bow the wrong way round: rake is how far the ram stands out ahead of the deck'); const hp = shp(p); if (hp / p.t[1] < 0.15 || hp / p.t[1] > 120) bad('power ' + p.power, false);
  for (const { q } of l.items) for (const v of [q[0] === 'g' ? q[2] : q[1]].flat()) if (typeof v === 'number' && (v < 0 || v > 100)) bad(`${q[0]} at ${v}%`);
  // Nothing may hang in the air: houses need something under them, aerials a roof or a mast.
  for (const s of l.solids) { if (s.fd) continue; const x = (s.x0 + s.x1) / 2, under = Math.max(l.deck(x).z, ...l.solids.filter((q) => q !== s && q.z1 <= s.z0 + 0.4 && q.x0 < s.x1 && q.x1 > s.x0 && Math.abs(q.y - s.y) < q.h0 + s.h0).map((q) => q.z1)); /* a platform may reach out from the wall of a house */ const wall = l.solids.some((q) => q !== s && !q.thin && q.z0 < s.z0 - 0.5 && q.z1 > s.z0 - 0.1 && Math.abs(q.y - s.y) < q.h0 + s.h0 && q.x0 < s.x1 + 0.3 && q.x1 > s.x0 - 0.3 && s.x1 - s.x0 < 8); if (s.z0 - under > 0.5 && !wall) bad(`${l.items[s.part].q[0]} at ${(x / L * 100 + 50).toFixed(1)}% hangs ${(s.z0 - under).toFixed(1)} m in the air`); }
  for (const { q } of l.items) if (q[0] === 'g' && (q[4] ?? 0) > 4 && !l.items.some(({ q: m }) => m[0] === 'm' && [q[2]].flat().some((x) => Math.abs(m[1] - x) * L / 100 < reach(q[1]))) && ![q[2]].flat().every((x) => onDeck(l, L, (x / 100 - 0.5) * L, q[4]!))) bad(`${q[1]} at ${q[2]}% hangs in the air`);
  const ms = c.mounts, used = new Set(c.batteries.flatMap((b) => b.mounts)); if (used.size !== ms.length) bad('mounts outside any battery'); for (const b of c.batteries) if (!b.label || b.label === b.id) bad(`battery ${b.id} has no label`);
  ms.forEach((m, i) => {
    const k = WEAPONS[m.w], tag = `${m.w} at ${(m.x / L * 100 + 50).toFixed(1)}%${m.y ? (m.y > 0 ? ' port' : ' starboard') : ''}`; if (![m.x, m.y, m.z, m.face, m.arc].every(Number.isFinite)) return bad(`${tag}: not a number`);
    if (m.z > 0 && !isCase(m.w)) {
      const out = Math.abs(m.y) - (p.fd ? l.reach(m.x, m.y) : hullAt(c, m.x).hb) - 0.6; if (out > 0) bad(`${tag}: ${(out + 0.6).toFixed(1)} m past the ship's side`);
      const r = Math.min(k.size * 0.5, reachOf(m.w) * 0.6), [lo, hi] = l.foot(m.x, m.y, r, /* a gun on the main deck of a carrier, below the flight deck */ p.fd && m.z < p.fd.z - 3 ? p.fd.z - 1.5 : /* tubes may lie under a platform */ k.kind === 'torp' ? m.z + bodyOf(m.w).hi + 0.1 : 999); const ledge = p.fd && hi <= l.deck(m.x).z + 0.01 && l.solids.some((q) => q.fd && Math.abs(q.z1 - m.z) < 0.4 && m.x >= q.x0 - 0.1 && m.x <= q.x1 + 0.1 && Math.abs(m.y - q.y) < q.h0) /* on a gallery outside the plating the height of the main deck inside does not matter */; if (!ledge && hi > m.z + 0.55) bad(`${tag}: ${(hi - m.z).toFixed(1)} m deep in a house`); if (m.z - Math.max(lo, l.deck(m.x).z) > 8.5) bad(`${tag}: stands ${(m.z - lo).toFixed(1)} m up on nothing`); const over = Math.abs(m.y) - l.reach(m.x, m.y); if (over > 1.2 + k.size * 0.25) bad(`${tag}: ${over.toFixed(1)} m outboard`);
      for (const s of l.solids) if (s.thin && s.z0 < m.z + 1.5 && s.z1 > m.z + 0.4 && Math.abs(m.x - (s.x0 + s.x1) / 2) < (s.x1 - s.x0) / 2 + r && Math.abs(m.y - s.y) < s.h0 + r * 0.8) bad(`${tag}: inside a funnel or mast`);
    }
    if (k.kind === 'gun' && m.arc < (m.y ? 24 : 75)) bad(`${tag}: arc only ${m.arc} either side`); if (k.kind === 'gun' && !m.y && !isCase(m.w) && m.x > L * 0.2 && m.face === 180) bad(`${tag}: forward gun faces aft`, false); if (k.kind === 'gun' && !m.y && m.x < -L * 0.25 && m.face === 0) bad(`${tag}: after gun faces forward`, false);
    for (let j = i + 1; j < ms.length; j++) { const o = ms[j]; if (m.z < 0 || o.z < 0 || /* fired from the same launcher */ (m.w === 'sm1mr' && o.w === 'harpoon13')) continue; const q = WEAPONS[o.w], d = Math.hypot(m.x - o.x, m.y - o.y), a = Math.min(reachOf(m.w), m.y || k.size > 3 ? 99 : 99) * 0.66, b = reachOf(o.w) * 0.66, dz = Math.abs(m.z - o.z), low = m.z < o.z ? k : q, h = low.kind === 'gun' ? Math.max(1.3, low.size * 0.45) : 1.6; if (d < a + b && dz < h) bad(`${tag} overlaps ${o.w} at ${(o.x / L * 100 + 50).toFixed(1)}% (${d.toFixed(1)} m apart)`); }
  });
  for (const f of sweepFaults(l, ms)) bad(f);
  if (draw) { const h = buildHull(c); tris = h.geo.p.length / 9; for (const m of ms) if (m.z > 0) { const q = mountModel(m.w, h.paint); if (!q.base.p.length) bad(`no model for ${m.w}`, false); } if (!h.geo.p.every(Number.isFinite)) bad('geometry is not finite'); gearFaults(h.fitted, l, c, bad); if (tris > LIMIT[c.type]) bad(`${Math.round(tris)} triangles in the hull`); if (h.funnels.some((f) => !f.every(Number.isFinite))) bad('funnel position'); }
  return { faults, tris, bytes: JSON.stringify(p).length, tonnes };
}
