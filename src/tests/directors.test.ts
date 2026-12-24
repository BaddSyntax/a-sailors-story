import test from 'node:test';
import assert from 'node:assert/strict';
import { GEARS } from '../sim/gear.ts';
import { SHIPS } from '../sim/ships.ts';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { launchMissile } from '../sim/missiles.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { Missile } from '../sim/weapons.ts';
import { gearModel } from '../render/gearkit.ts';
import { buildHull } from '../render/hulls.ts';
import { aimsOf, blindOf, clearOf, headOf, share, speedOf, usesOf } from '../render/directors.ts';
import type { Aim, Tracker } from '../render/directors.ts';

const world = (a: string, b: string) => new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, 0), depth: 3000, ships: [{ cls: a, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 0 }, { cls: b, side: 1, x: 9000, y: 0, hdg: 0, ai: false, speed: 0 }] });
const track = (c: string): Tracker[] => { const h = buildHull(SHIPS[c]); return h.spins.filter((s) => s.kind === 'track' && usesOf(s.gear ?? '').length).map((s) => ({ s, blind: blindOf(s, h.geo.p) })); };

test('every director serves something, turns at a sensible speed and keeps its parts when it tips', () => {
  let n = 0; for (const g of Object.values(GEARS)) {
    if (g.move !== 'track') continue; if (g.kind === 'director' && g.id !== 'sirius') assert.ok(usesOf(g.id).length, g.id); assert.ok(speedOf(g.id) > 0.1 && speedOf(g.id) < 1.5, g.id);
    const m = gearModel(g.id, 'USA'), h = headOf(g.id, m); if (!h) continue; n++; assert.equal(h.body.p.length + h.head.p.length, m.top!.p.length, g.id); assert.equal(h.head.p.length, h.head.n.length); assert.equal(h.head.p.length, h.head.k.length * 3);
  }
  assert.ok(n > 65, `${n} sets tip`);
});
test('directors spread over their targets, and each keeps to its own work', () => {
  const aims: Aim[] = [{ use: 'sam', brg: 0.3, elev: 0.4, key: 'a1', w: 'sm2vls' }, { use: 'sam', brg: 0.9, elev: 0.2, key: 'a2', w: 'sm2vls' }, { use: 'main', brg: 1.6, elev: 0, key: 's1' }];
  const got = share(track('arleighburke'), aims).filter((a) => a), keys = new Set(got.map((a) => a!.key)); assert.ok(keys.has('a1') && keys.has('a2'), [...keys].join());
  const ds = track('iowa'), out = share(ds, [{ use: 'main', brg: 1.5, elev: 0, key: 's1' }, { use: 'aa', brg: -1.5, elev: 0.6, key: 'a1' }]); ds.forEach((d, i) => { const g = d.s.gear!; if (g === 'mk38') assert.equal(out[i]?.key, 's1'); if (g === 'mk51') assert.ok(!out[i] || out[i]!.key === 'a1'); });
  assert.ok(out.some((a) => a?.key === 'a1') && out.some((a) => a?.key === 's1'));
});
test('a set does not look through its own ship', () => {
  for (const id of ['iowa', 'belknap', 'sovremennyy']) for (const d of track(id)) { const seen = d.blind!.filter((b) => !b).length; assert.ok(seen >= 10, `${id} ${d.s.gear} sees ${seen}`); const c = clearOf(d.blind, 2.9); assert.ok(share([d], [{ use: usesOf(d.s.gear!)[0], brg: c, elev: 0, key: 'x' }])[0], `${id} ${d.s.gear}`); }
});
test('the aims are the targets of guns and of missiles that still need guiding', () => {
  const w = world('perry', 'kashin'), s = w.ships[0]; w.contacts[0].set(1, { id: 1, x: 9000, y: 0, vx: 0, vy: 0, t: 0, live: true, err: 0 } as never); for (const b of s.bats) b.targetId = 1;
  const a = aimsOf(w, s); assert.ok(a.some((q) => (q.use === 'main' || q.use === 'sec' || q.use === 'ssm') && Math.abs(q.brg - Math.PI / 2) < 0.01), JSON.stringify(a));
  const foe = launchMissile(w, w.ships[1], WEAPONS.harpoon as Missile, 0, 60000, 100, 3, { x: 0, y: 0, id: 0 }), sm = launchMissile(w, s, WEAPONS.sm1mr as Missile, 0, 0, 10, 0, { x: 0, y: 60000, id: foe.uid, air: true }); const lit = () => aimsOf(w, s).find((q) => q.use === 'sam');
  assert.ok(lit() && Math.abs(lit()!.brg) < 0.01); sm.w = WEAPONS.sm2vls as Missile; assert.ok(!lit(), 'SM-2 needs no light yet'); sm.y = 55000; assert.ok(lit(), 'but does at the end'); sm.dead = true; assert.ok(!lit());
});

/** Points no more than `st` apart over the triangles of a part, thinned to one in every 25 mm. The fourth number is the joined piece they belong to. */
const cover = (p: number[], st: number) => { const o: number[][] = [], had = new Set<number>(), up = Array.from({ length: p.length / 9 }, (_, i) => i), root = (i: number) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, id = (x: number, y: number, z: number, k: number) => (Math.round(x * k) + 1024) * 4194304 + (Math.round(y * k) + 1024) * 2048 + Math.round(z * k) + 1024, at = new Map<string, number>(); for (let i = 0; i < p.length; i += 3) { const k = `${Math.round(p[i] * 1000)},${Math.round(p[i + 1] * 1000)},${Math.round(p[i + 2] * 1000)}`, t = Math.floor(i / 9), w = at.get(k); if (w === undefined) at.set(k, t); else up[root(t)] = root(w); }
  for (let i = 0; i < p.length; i += 9) { const v = [0, 3, 6].map((k) => p.slice(i + k, i + k + 3)), d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), n = Math.max(1, Math.ceil(Math.max(d(v[0], v[1]), d(v[1], v[2]), d(v[0], v[2])) / st)); for (let a = 0; a <= n; a++) for (let b = 0; b <= n - a; b++) { const q = [0, 1, 2].map((k) => (v[0][k] * a + v[1][k] * b + v[2][k] * (n - a - b)) / n), t = root(i / 9), k = id(q[0], q[1], q[2], 40); if (had.has(k)) continue; had.add(k); q.push(t); o.push(q); } } return o; };
const TOUCH = 0.08, cell = (x: number, y: number, z: number) => ((x + 2048) * 4096 + y + 2048) * 4096 + z + 2048, near = (g: Map<number, number[][]>, q: number[], f: (w: number[]) => boolean | void) => { const [x, y, z] = q.map((v) => Math.floor(v / TOUCH)); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let c = -1; c < 2; c++) for (const w of g.get(cell(x + a, y + b, z + c)) ?? []) if (Math.hypot(w[0] - q[0], w[1] - q[1], w[2] - q[2]) < TOUCH && f(w)) return true; return false; };
const put = (g: Map<number, number[][]>, q: number[]) => { const k = cell(Math.floor(q[0] / TOUCH), Math.floor(q[1] / TOUCH), Math.floor(q[2] / TOUCH)), l = g.get(k); if (l) l.push(q); else g.set(k, [q]); };
test('whatever tips stays joined to the level part at 0, 40 and 80 degrees', () => {
  const loose: string[] = []; for (const id of Object.keys(GEARS)) {
    const m = gearModel(id, 'USA'), h = headOf(id, m); if (!h) continue; const body = new Map<number, number[][]>(), tz = m.tz; for (const q of cover(h.body.p, 0.045)) put(body, q); for (const q of cover(m.base.p.map((v, i) => (i % 3 === 2 ? v - tz : v)), 0.045)) put(body, q);
    // The head may be several pieces, as with twin dishes on arms: each must be held by itself.
    const pts = cover(h.head.p, 0.045), up = Array.from({ length: h.head.p.length / 9 }, (_, i) => i), root = (i: number) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, own = new Map<number, number[][]>(); for (const q of pts) { near(own, q, (w) => { up[root(w[3])] = root(q[3]); }); put(own, q); }
    const all = new Set(pts.map((q) => root(q[3]))); for (const deg of [0, 40, 80]) { const e = Math.min((deg * Math.PI) / 180, h.up), c = Math.cos(e), s = Math.sin(e), held = new Set<number>(); for (const q of pts) { const r = root(q[3]); if (!held.has(r) && near(body, [h.x + q[0] * c - q[2] * s, q[1], h.z + q[0] * s + q[2] * c], () => true)) held.add(r); } if (held.size < all.size) loose.push(`${id} at ${deg}: ${all.size - held.size} of ${all.size}`); }
  }
  assert.deepEqual(loose, []);
});
