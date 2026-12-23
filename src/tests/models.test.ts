import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { buildHull } from '../render/hulls.ts';
import { mountModel } from '../render/mounts.ts';

test('every ship builds a clean model and every weapon has one', () => {
  for (const c of Object.values(SHIPS)) {
    const h = buildHull(c); assert.ok(h.geo.p.length > 9000, c.id); assert.ok(h.geo.p.every(Number.isFinite), `${c.id} geometry`); assert.equal(h.geo.p.length / 3, h.geo.k.length);
    for (const m of c.mounts) if (m.z > 0) assert.ok(mountModel(m.w, h.paint).base.p.length > 0, `${c.id}: no model for ${m.w}`);
  }
});
