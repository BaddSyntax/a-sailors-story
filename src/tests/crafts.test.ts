import test from 'node:test';
import assert from 'node:assert/strict';
import { CRAFTS, SETS } from '../render/crafts.ts';
import { plane } from '../render/planes.ts';
import { AIR_FLEET } from '../sim/planes_all.ts';
import { BOMBS, PLANES } from '../sim/planedefs.ts';
import { callSupport } from '../sim/support.ts';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { WEAPONS } from '../sim/weapons.ts';

test('every table-built aircraft has data and a model of the right size', () => {
  assert.deepEqual(Object.keys(CRAFTS).sort(), Object.keys(AIR_FLEET).sort()); const bad: string[] = [];
  for (const id of Object.keys(CRAFTS)) {
    const t = PLANES[id], g = plane(id, 'flying'), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < g.p.length; i++) { lo[i % 3] = Math.min(lo[i % 3], g.p[i]); hi[i % 3] = Math.max(hi[i % 3], g.p[i]); assert.ok(Number.isFinite(g.p[i]), id); } /* wings that swing are parts of their own */ for (const m of g.movers) if (m.wing) for (let i = 0; i < m.g.p.length; i++) { const k = i % 3, v = m.g.p[i] + [m.x, m.y, m.z][k]; lo[k] = Math.min(lo[k], v); hi[k] = Math.max(hi[k], v); }
    const len = hi[0] - lo[0], span = hi[1] - lo[1], tris = g.p.length / 9; if (Math.abs(len - t.len) > t.len * 0.12) bad.push(`${id}: model ${len.toFixed(1)} m long, data ${t.len}`); if (t.kind !== 'helo' && Math.abs(span - t.span) > t.span * 0.05) bad.push(`${id}: model span ${span.toFixed(1)}, data ${t.span}`); if (t.kind === 'helo' && !g.movers.some((m) => m.axis === 'z' && Math.abs(m.r * 2 - t.span) < 0.4)) bad.push(`${id}: rotor is not ${t.span} m across`);
    if (Math.abs(hi[0] + lo[0]) > t.len * 0.25) bad.push(`${id}: not centred, x from ${lo[0].toFixed(1)} to ${hi[0].toFixed(1)}`); if (tris > (t.span > 24 || t.len > 24 ? 12500 : 9000)) bad.push(`${id}: ${tris} triangles`); if (t.kind !== 'jet' && !t.slung && !g.movers.length) bad.push(`${id}: nothing turns`);
  } assert.deepEqual(bad, []);
});
test('no two tables use the same id', () => { const n = Object.values(SETS).flatMap((q) => Object.keys(q)); assert.deepEqual(n.filter((x, i) => n.indexOf(x) !== i), []); });
test('aircraft carry weapons that exist', () => { for (const t of Object.values(PLANES)) { assert.ok(t.loads.length, t.id); for (const l of t.loads) for (const s of l.stores) assert.ok(WEAPONS[s.w] || BOMBS[s.w], `${t.id}: ${s.w}`); } });
test('the Ohka cannot be ordered, but goes to its target from a Betty', () => {
  const w = new World({ title: 'x', seed: 3, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, 0), depth: 2000, ships: [{ cls: 'yamato', side: 0, x: 0, y: 0, hdg: 0, ai: false }, { cls: 'fletcher', side: 1, x: 0, y: 15000, hdg: 0, ai: false }] });
  w.support = [{ side: 0, type: 'g4m2e', ready: 1, turn: [] }, { side: 0, type: 'ohka', ready: 1, turn: [] }]; w.fields = [{ x: -60000, y: -10000 }, { x: 0, y: 90000 }]; for (let i = 0; i < 100; i++) w.step();
  assert.ok(callSupport(w, w.ships[0], 'ohka', 'ram', 1, { id: 1 })); assert.equal(callSupport(w, w.ships[0], 'g4m2e', 'ohka', 1, { id: 1 }), null); let far = 0; for (let j = 0; j < 40000 && !far; j++) { w.step(); if (w.missiles.length) far = Math.hypot(w.missiles[0].x - w.ships[1].x, w.missiles[0].y - w.ships[1].y); } assert.ok(far > 25000, `let go at ${far} m`);
});
