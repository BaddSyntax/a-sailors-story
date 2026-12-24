import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WEAPONS } from '../sim/weapons.ts';
import { BOMBS } from '../sim/planedefs.ts';
import { MOUNTINFO } from '../sim/mountinfo.ts';
import { roundsOf } from '../render/rounds.ts';
import { mountModel } from '../render/mounts.ts';

const ids = [...Object.keys(WEAPONS), ...Object.keys(BOMBS)];
test('every weapon has its facts', () => {
  for (const id of ids) { const m = MOUNTINFO[id]; assert.ok(m, `no facts for ${id}`); assert.ok(m.designation && m.nation && m.description.length > 30, id); assert.ok(m.year > 1840 && m.year < 2027, `${id} ${m.year}`); for (const v of [m.weight, m.train, m.rate, m.crew, ...(m.elevation ?? [])]) assert.ok(v === undefined || Number.isFinite(v), id); if (m.elevation) assert.ok(m.elevation[0] <= m.elevation[1], id); }
  for (const id of Object.keys(MOUNTINFO)) assert.ok(ids.includes(id), `facts for unknown ${id}`);
});
test('every weapon has a round of sound size', () => {
  for (const id of ids) { const q = WEAPONS[id]; if (q?.kind === 'gun' && q.beam) continue; const l = roundsOf(id); assert.ok(l.length, id); for (const r of l) { assert.ok(r.name && r.mass > 0 && r.model.p.length > 0, `${id} ${r.name}`); assert.ok(r.model.p.every(Number.isFinite), id); let a = 9e9, b = -9e9; for (let i = 0; i < r.model.p.length; i += 3) { a = Math.min(a, r.model.p[i]); b = Math.max(b, r.model.p[i]); } assert.ok(b - a > 0.05 && b - a < 16, `${id} ${r.name} ${b - a}`); } }
});
test('mounts stay light enough to draw', () => {
  for (const id of Object.keys(WEAPONS)) { const m = mountModel(id, 'USA'), n = (m.base.p.length + (m.barrel?.p.length ?? 0) * m.ys.length + (m.lid?.p.length ?? 0) * (m.cells?.length ?? 0)) / 9; assert.ok(n < 3500, `${id} ${n}`); assert.ok(m.base.p.every(Number.isFinite), id); }
});
