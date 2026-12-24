import type { MountDef } from './shipdef.ts';
import type { Layout, Solid } from './shipplan.ts';
import { WEAPONS } from './weapons.ts';
import { SWEEPS } from './sweeps.ts';

/* Room for training mounts on ships built from plans. A turret may sweep into nothing: houses are cut back
   from it where the plan allows, and what cannot be cut is reported by plancheck. */
interface Body { back: number; fore: number; half: number; lo: number; hi: number; r: number; /** radius of the ring it stands on */ foot: number; known: boolean }
const table = new Map<string, Body>();
export function bodyOf(w: string): Body {
  if (!table.size) for (const l of SWEEPS.trim().split('\n')) { const [id, ...v] = l.split(' '), [back, fore, half, lo, hi, foot] = v.map(Number); table.set(id, { back, fore, half, lo, hi, foot, r: Math.max(Math.hypot(Math.max(back, fore), half * 0.55), half), known: true }); }
  let b = table.get(w); if (!b) { const s = WEAPONS[w].size; table.set(w, (b = { back: s * 0.8, fore: s * 0.7, half: s * 0.5, lo: 0.3, hi: Math.max(1.6, s * 0.4), r: s * 0.85, foot: s * 0.5, known: false })); } return b;
}
/** Radius of the barbette or stand under a big gun: a hand wider than the ring of the mount. */
export const barbette = (w: string) => { const k = WEAPONS[w], b = bodyOf(w), rule = k.size * (k.kind === 'gun' && k.cal > 200 ? 0.6 : 0.52); return b.known ? Math.max(rule * 0.8, Math.min(b.foot + 0.1, b.half + 0.1)) : rule; };
const DEG = Math.PI / 180, GAP = 0.25, isHull = (m: MountDef) => { const k = WEAPONS[m.w]; return m.z < 0 || (k.kind === 'torp' && k.size < 1); }, cased = (w: string) => /\d[a-z]*c$/.test(w) && WEAPONS[w].kind === 'gun';
/** Does the mount turn at all? Launchers in fixed racks, rails and throwers do not. */
export const trains = (w: string) => { const q = WEAPONS[w]; return q.kind === 'gun' || (!!q.train && (q as { launcher?: string }).launcher !== 'vls'); };
/** Bearings a mount passes through, at rest first. */
export function bearings(m: MountDef, step = 10): Turn[] { return angles(m, step).map((d) => [Math.cos(d * DEG), Math.sin(d * DEG)]); }
type Turn = [number, number];
function angles(m: MountDef, step: number) { const r = [m.stow ?? m.face]; if (!trains(m.w)) return r; const a = Math.min(180, m.arc), n = Math.ceil(a / step); for (let i = -n; i <= n; i++) r.push(m.face + (a * i) / n); return r; }
/** Is a point, measured from the axis, inside the mount when trained to `d`? `grow` widens the body all round. */
function covers(b: Body, x: number, y: number, [c, s]: Turn, grow = 0) { const u = x * c - y * s, v = x * s + y * c; return u > -b.back - grow && u < b.fore + grow && Math.abs(v) < b.half + grow; }
const swept = (b: Body, m: MountDef, x: number, y: number, bs: Turn[], grow = 0) => Math.hypot(x, y) < b.r + grow && bs.some((d) => covers(b, x, y, d, grow));
/** Points round the outline of a solid, in its bites too. */
export function outline(s: Solid, step = 0.5): [number, number][] {
  const o: [number, number][] = [], cx = (s.x0 + s.x1) / 2, L = s.x1 - s.x0; if (s.round) { const n = Math.max(8, Math.ceil((L * 3.2) / step)); for (let i = 0; i < n; i++) { const t = (i / n) * 6.2832; o.push([cx + (Math.cos(t) * L) / 2, s.y + Math.sin(t) * s.h0]); } }
  else { const c = [[s.x0, -s.h0], [s.x1, -s.h1], [s.x1, s.h1], [s.x0, s.h0]]; for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); for (let j = 0; j < n; j++) o.push([a[0] + ((b[0] - a[0]) * j) / n, s.y + a[1] + ((b[1] - a[1]) * j) / n]); } }
  return s.bites ? o.map(([x, y]) => bitten(s, x, y)) : o;
}
/** Moves a point of the wall out of the bites taken from the house. */
export function bitten(s: Solid, x: number, y: number): [number, number] { for (const [bx, by, r] of s.bites ?? []) { const d = Math.hypot(x - bx, y - by); if (d < r) { if (Math.abs(by - s.y) > 0.5) { const w = Math.sqrt(Math.max(0, r * r - (x - bx) ** 2)); y = by - Math.sign(by - s.y) * w; } else x = bx + Math.sign(x - bx || 1) * r; } } return [x, y]; }
const overlaps = (m: MountDef, b: Body, z0: number, z1: number) => z1 > m.z + /* what is sunk into the deck does not hit it */ Math.max(b.lo, -0.15) + 0.3 && z0 < m.z + b.hi - 0.1;
function hits(m: MountDef, b: Body, s: Solid, bs: Turn[]) { if (!overlaps(m, b, s.z0, s.z1) || s.x0 > m.x + b.r || s.x1 < m.x - b.r) return false; return outline(s).some(([x, y]) => swept(b, m, x - m.x, y - m.y, bs)); }
const turning = (ms: MountDef[]) => ms.filter((m) => !isHull(m) && !cased(m.w));
/** Cuts houses back from the mounts that turn beside them. Returns true when anything was changed. */
export function settle(l: Layout, mounts: MountDef[]): boolean {
  let did = false; const ms = turning(mounts), L = l.p.dim[0], X = (v: number) => (v / 100 - 0.5) * L;
  // Whatever stands on a roof keeps the roof under it.
  const props: [number, number, number, string][] = l.items.flatMap(({ q, U, oy }): [number, number, number, string][] => { const f = (xs: number | number[], y: number, r: number) => [xs].flat().flatMap((x): [number, number, number, string][] => (y ? [1, -1] : [0]).map((s) => [X(x), oy + s * y * U, r, `${q[0] === 'g' ? q[1] : KIND[q[0]] ?? q[0]} at ${x.toFixed(1)}%`])); return q[0] === 'g' ? f(q[2], q[3] ?? 0, 0.8) : q[0] === 'm' ? f(q[1], q[4]?.y ?? 0, 0.6) : q[0] === 'f' ? [-0.5, -0.25, 0, 0.25, 0.5].flatMap((u) => f(q[1] + (u * Math.max(0, q[3] - q[4]) * 100) / L, q[5]?.y ?? 0, q[4] / 2)) : q[0] === 'k' ? f(q[1], q[2], 0.6) : []; });
  for (const m of ms) { const k = bodyOf(m.w), r = Math.max(0.6, Math.min(WEAPONS[m.w].size * 0.5, k.r * 0.6)); props.push([m.x, m.y, r, `${m.w} at ${((m.x / L) * 100 + 50).toFixed(1)}%`]); }
  for (const m of ms) {
    const b = bodyOf(m.w), bs = bearings(m); for (const s of l.solids) {
      if (s.thin || s.fd || !hits(m, b, s, bs)) continue; const len = s.x1 - s.x0, cx = (s.x0 + s.x1) / 2, fore = m.x > cx, on = props.filter(([x, y, r]) => (x !== m.x || y !== m.y) && x > s.x0 - r && x < s.x1 + r && Math.abs(y - s.y) < Math.max(s.h0, s.h1) && Math.abs(l.top(x, y) - s.z1) < 0.05);
      if (s.round && Math.abs(m.y - s.y) < 0.5) continue; const wide = Math.max(s.h0, s.h1), inside = Math.abs(m.y - s.y) < wide * 0.9 && (fore ? m.x > s.x1 - len * 0.35 : m.x < s.x0 + len * 0.35);
      const recess = () => { // A hollow in the side wall.
        const side = Math.sign(m.y - s.y); let r = 0; for (const [c, n] of bs) for (const a of [-1, 1]) for (const u of [-b.back, b.fore]) { const v = a * Math.min(b.half, Math.sqrt(Math.max(0, b.r * b.r - u * u))), y = -u * n + v * c; if (-side * y > 0.2) r = Math.max(r, Math.hypot(u, v)); } r = Math.min(b.r, Math.max(r, b.half)) + GAP;
        const deep = r - (Math.abs(m.y - s.y) - wide); if (deep > wide - 0.2 || on.some(([x, y, q]) => Math.hypot(x - m.x, y - m.y) < r + q)) return false; const bites = [...(s.bites ?? []), [m.x, m.y, r] as [number, number, number]]; if (hits(m, b, { ...s, bites }, bs)) return false; s.bites = bites; return true;
      };
      const shorten = () => { // The end wall moves back.
        const most = Math.min(5, len * 0.45), keep = fore ? Math.max(s.x1 - most, ...on.map(([x, , r]) => Math.min(s.x1, x + r))) : Math.min(s.x0 + most, ...on.map(([x, , r]) => Math.max(s.x0, x - r))), t = { ...s }, w = (s.h1 - s.h0) / len;
        while (fore ? t.x1 > keep : t.x0 < keep) { if (fore) { t.x1 = Math.max(keep, t.x1 - 0.2); t.h1 = s.h0 + w * (t.x1 - s.x0); } else { t.x0 = Math.min(keep, t.x0 + 0.2); t.h0 = s.h1 - w * (s.x1 - t.x0); } if (!hits(m, b, t, bs)) { if (fore) { s.x1 = t.x1 - GAP; s.h1 = t.h1; } else { s.x0 = t.x0 + GAP; s.h0 = t.h0; } return true; } } return false;
      };
      if (inside ? !s.round && shorten() : (Math.abs(m.y - s.y) > 0.5 && recess()) || (!s.round && shorten())) did = true; else { const h = on.filter(([x, y, q]) => Math.hypot(x - m.x, y - m.y) < b.r + q + 1.5).map((q) => q[3]); if (h.length) l.held.set(`${s.part}:${m.w}`, [...new Set(h)].slice(0, 3).join(', ')); }
    }
  }
  return did;
}
/** Tells whether a turret or a set of tubes passes through a point at this height, or a light mount lies there at rest: no rails there. */
export function sweeper(mounts: MountDef[]): (x: number, y: number, z: number) => boolean {
  const ms = turning(mounts).map((m) => ({ m, b: bodyOf(m.w), bs: bodyOf(m.w).r > 2.2 && trains(m.w) ? bearings(m) : bearings(m).slice(0, 1) })); return (x, y, z) => ms.some(({ m, b, bs }) => Math.hypot(x - m.x, y - m.y) < b.r + 0.2 && z + 1.05 > m.z + b.lo - 0.05 && z < m.z + b.hi && swept(b, m, x - m.x, y - m.y, bs, 0.2));
}
/** Tells whether something of radius `r` between two heights would stand in the way of any mount. */
export function crosser(mounts: MountDef[]): (x: number, y: number, z0: number, z1: number, r: number) => boolean {
  const ms = turning(mounts).map((m) => ({ m, b: bodyOf(m.w), bs: bearings(m, 15) })); return (x, y, z0, z1, r) => ms.some(({ m, b, bs }) => z1 > m.z + 0.1 && z0 < m.z + b.hi && Math.hypot(x - m.x, y - m.y) < b.r + r && (z1 > m.z + b.lo + 0.1 ? swept(b, m, x - m.x, y - m.y, bs, r) : Math.hypot(x - m.x, y - m.y) < b.foot + r));
}
type Clash = [number, string, MountDef?];
const lite = (w: string) => WEAPONS[w].kind === 'dc', DIP = 0.15;
/** How deep a mount sweeps into what stands round it, with a word on what that is. */
export function trouble(l: Layout, m: MountDef, ms: MountDef[]): Clash[] {
  const out: Clash[] = [], L = l.p.dim[0], pc = (x: number) => `${((x / L) * 100 + 50).toFixed(1)}%`, tag = (o: MountDef) => `${o.w} at ${pc(o.x)}${o.y ? (o.y > 0 ? ' port' : ' starboard') : ''}`, b = bodyOf(m.w), bs = bearings(m);
  const deep = (P: [number, number][]) => { let g = 0; for (const [x, y] of P) while (g < 8 && swept({ ...b, back: b.back - g, fore: b.fore - g, half: b.half - g, r: b.r - g }, m, x, y, bs)) g += 0.05; return g; };
  for (const s of l.solids) if (hits(m, b, s, bs)) { const g = deep(outline(s, 0.3).map(([x, y]) => [x - m.x, y - m.y])); if (g > DIP) out.push([g, `the ${s.fd ? 'flight deck' : KIND[l.items[s.part].q[0]] ?? 'house'} from ${pc(s.x0)} to ${pc(s.x1)}, ${s.z0.toFixed(1)} to ${s.z1.toFixed(1)} m up${l.held.has(`${s.part}:${m.w}`) ? `, which cannot be cut back for ${l.held.get(`${s.part}:${m.w}`)}` : ''}`]); }
  for (const o of ms) {
    if (o === m) continue; const e = bodyOf(o.w), d = Math.hypot(o.x - m.x, o.y - m.y); if (d > b.r + e.r + 1 || (d < 1.6 && Math.abs(o.z - m.z) > 1.5)) continue;
    // The barbette or stand of a higher mount.
    const kw = WEAPONS[o.w], big = kw.kind === 'gun' && kw.cal > 100 && kw.size >= 2.9, R = big ? barbette(o.w) : 0.5, foot = l.foot(o.x, o.y, R, o.z + 0.2)[0];
    if (o.z - foot > 0.9 && overlaps(m, b, foot, o.z) && d < b.r + R) { const P: [number, number][] = []; for (let i = 0; i < 24; i++) P.push([o.x - m.x + Math.cos(i * 0.2618) * R, o.y - m.y + Math.sin(i * 0.2618) * R]); const g = deep(P); if (g > DIP) out.push([g, `the barbette of ${tag(o)}, ${d.toFixed(1)} m off`, o]); }
    if (d > b.r + e.r || m.z + b.lo + 0.2 > o.z + e.hi || o.z + e.lo + 0.2 > m.z + b.hi) continue; const t = o.stow ?? o.face, c = Math.cos(t * DEG), n = Math.sin(t * DEG), P: [number, number][] = [];
    for (let i = 0; i <= 8; i++) for (const [u, v] of [[-e.back + ((e.back + e.fore) * i) / 8, e.half], [-e.back + ((e.back + e.fore) * i) / 8, -e.half], [-e.back, (e.half * (i - 4)) / 4], [e.fore, (e.half * (i - 4)) / 4], [0, 0]]) if (Math.hypot(u, v) <= e.r + 0.05) P.push([o.x - m.x + u * c + v * n, o.y - m.y - u * n + v * c]);
    // Tubes one behind the other are laid on the same target, so they turn alike.
    if (m.w === o.w && WEAPONS[m.w].kind === 'torp' && Math.abs(m.y - o.y) < 0.6 && d > b.half * 2 && !bs.some(([c, n]) => Math.abs(d * c) < b.back + b.fore - 0.3 && Math.abs(d * n) < b.half * 2)) continue;
    const g = deep(P); if (g > (lite(o.w) || lite(m.w) ? 0.8 : DIP * 2)) out.push([g, `${tag(o)}, ${d.toFixed(1)} m off`, o]);
  }
  return out;
}
const KIND: Record<string, string> = { h: 'house', b: 'bridge', f: 'funnel', t: 'platform', m: 'mast' };
const light = (m: MountDef) => { const k = WEAPONS[m.w]; return k.kind === 'dc' || (k.kind === 'gun' && k.cal < 65); };
/** Shifts a mount by less than a metre where that is all it needs to turn freely, light guns by a little more. A superfiring turret may also rise a little. Fills `l.nudge`. */
export function nudge(l: Layout, mounts: MountDef[]): boolean {
  const ms = turning(mounts), L = l.p.dim[0]; let did = false; const cost = (m: MountDef, all: MountDef[], lt: boolean) => { let v = trouble(l, m, all).reduce((a, q) => a + q[0], 0); if (lt) for (const o of all) if (o !== m && Math.hypot(o.x - m.x, o.y - m.y) < bodyOf(o.w).r + bodyOf(m.w).r + 1) v += trouble(l, o, [o, m]).reduce((a, q) => a + (q[2] ? q[0] : 0), 0); return v; };
  for (const m of [...ms.filter((q) => !light(q)), ...ms.filter(light)]) {
    if (m.y < 0 || !m.from) continue; const lt = light(m), now = cost(m, ms, lt); if (now < 0.1) continue; const k = WEAPONS[m.w], kb = bodyOf(m.w), side = m.y > 0.3, most = lt ? 2.4 : Math.min(1, L * 0.01), hb = l.deck(m.x).hb - (k.kind === 'torp' ? 0.6 : kb.half * 0.6) - m.y, out = side ? Math.max(0, Math.min(k.kind === 'gun' && k.cal > 170 ? 0.6 : lt ? 2.4 : 1.6, hb)) : 0, back = side && lt ? 1.6 : 0;
    const level = (x: number, y: number) => l.foot(x, y, Math.min(k.size * 0.5, kb.r * 0.6), 999), [lo0, hi0] = level(m.x, m.y), twin = side ? ms.find((o) => o.from === m.from && o.y < 0) : undefined, rest = ms.filter((o) => o !== twin && o !== m), up = k.kind === 'gun' && k.cal > 100 && ms.some((o) => o !== m && m.z - o.z > 1 && Math.hypot(o.x - m.x, o.y - m.y) < 20) ? Math.max(0, 7 - Math.round((l.nudge.get(m.from)?.[2] ?? 0) / 0.2)) : 0; let best = now - 0.1, to: [number, number, number] | null = null;
    for (let dz = 0; dz <= up; dz++) for (let dy = -back; dy <= out + 0.01; dy += 0.2) for (let i = 0; i <= Math.round(most / 0.2); i++) for (const s of i ? [1, -1] : [1]) {
      const dx = s * i * 0.2, far = Math.hypot(dx, dy, dz * 0.4) * 0.1; if (far >= best || Math.max(m.y ? 0.6 : 0, m.y + dy) !== m.y + dy) continue; let z = m.z; if (dx || dy) { const [lo, hi] = level(m.x + dx, m.y + dy); if (hi - lo > Math.max(0.35, hi0 - lo0 + 0.1)) continue; if (lt) z += l.top(m.x + dx, m.y + dy) - l.top(m.x, m.y); else if (Math.abs(hi - hi0) > 0.3) continue; }
      const q = { ...m, x: m.x + dx, y: m.y + dy, z: z + dz * 0.2 }, v = cost(q, [...rest, q, ...(twin ? [{ ...twin, x: q.x, y: -q.y, z: q.z }] : [])], lt) + far; if (v < best) { best = v; to = [dx, dy, dz * 0.2]; }
    }
    // Further out a hollow in the house may do for tubes, which the next settling tries.
    if (!to && side && k.kind === 'torp' && out > 0.2 && trouble(l, m, ms).some((q) => !q[2])) to = [0, out, 0];
    if (to) { const o = l.nudge.get(m.from) ?? [0, 0, 0]; if (Math.abs(o[0] + to[0]) > most + 0.01) continue; l.nudge.set(m.from, [o[0] + to[0], o[1] + to[1], o[2] + to[2]]); did = true; for (const q of twin ? [m, twin] : [m]) { q.x += to[0]; q.y += Math.sign(q.y) * to[1]; q.z += to[2]; } }
  }
  return did;
}
/** What still stands in the way of a mount as it trains, for plancheck. */
export function sweepFaults(l: Layout, mounts: MountDef[]): string[] {
  const L = l.p.dim[0], ms = turning(mounts); return ms.flatMap((m) => (m.y < 0 ? [] : trouble(l, m, ms).map(([g, w]) => `${m.w} at ${((m.x / L) * 100 + 50).toFixed(1)}%${m.y ? ' port' : ''}: sweeps ${g.toFixed(1)} m into ${w}`)));
}
