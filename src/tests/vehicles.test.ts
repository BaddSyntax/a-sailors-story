import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AMPH, CRAFT } from '../sim/landing.ts';
import { VEHICLES } from '../sim/vehicles.ts';
import { LAND_ROWS, LAND_SIZE } from '../sim/landveh.ts';
import { ART } from '../render/vehicles.ts';
import { BARE, drawn } from '../render/vehkit.ts';

const box = (p: number[]) => { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < p.length; i += 3) for (let j = 0; j < 3; j++) { a[j] = Math.min(a[j], p[i + j]); b[j] = Math.max(b[j], p[i + j]); } return { a, b, d: b.map((q, i) => q - a[i]) }; };
test('every vehicle has a model, facts and figures', () => { for (const id in LAND_SIZE) { assert.ok(ART[id], `${id} has no model`); assert.ok(CRAFT[id] && VEHICLES[id], id); } for (const id in ART) assert.ok(CRAFT[id] && VEHICLES[id], `${id} has no facts`); });
test('models have the real size, stand on the ground and stay light', () => {
  const bad: string[] = []; BARE.on = true; for (const [id, s] of Object.entries(LAND_SIZE)) { if (!ART[id]) continue; /* heights in books are to the roof, or to the top of a loose machine gun */ BARE.mg = true; const g = drawn(ART[id]).g, top = box(g.p).b[2]; BARE.mg = false; const q = box(drawn(ART[id]).g.p), n = g.k.length / 3, off = (want: number, got: number, by: number) => Math.abs(got / want - 1) > by && Math.abs(got - want) > 0.06; assert.ok(g.p.every(Number.isFinite), id); const e = [off(s.long, q.d[0], ART[id].up ? 0.4 : 0.05) && `long ${q.d[0].toFixed(2)} not ${s.long}`, off(s.beam, q.d[1], ART[id].up ? 1.5 : 0.05) && `wide ${q.d[1].toFixed(2)} not ${s.beam}`, !ART[id].up && (s.h < q.b[2] - 0.35 || s.h > top + 0.3) && `high ${q.b[2].toFixed(2)} to ${top.toFixed(2)} not ${s.h}`, Math.abs(q.a[2]) > 0.05 && `bottom at ${q.a[2].toFixed(2)}`, n > 7500 && `${n} triangles`].filter(Boolean); if (e.length) bad.push(`${id}: ${e.join(', ')}`); }
  BARE.on = false; assert.equal(bad.join('\n'), '');
});
test('nothing that cannot swim is sent through the water', () => { for (const a of Object.values(AMPH)) for (const [t] of [...a.stock, ...a.davits.map((d) => [d.craft, 1] as const)]) assert.ok(!CRAFT[t].land, t); });

test('no two land vehicles share an id', () => {
  const ids = LAND_ROWS.map((r) => r[0]);
  assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), []);
});
