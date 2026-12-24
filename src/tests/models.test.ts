import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { buildHull } from '../render/hulls.ts';
import { mountModel } from '../render/mounts.ts';
import { hullAt } from '../sim/shipdef.ts';

test('every ship builds a clean model and every weapon has one', () => {
  for (const c of Object.values(SHIPS)) {
    const h = buildHull(c); assert.ok(h.geo.p.length > 9000, c.id); assert.ok(h.geo.p.every(Number.isFinite), `${c.id} geometry`); assert.equal(h.geo.p.length / 3, h.geo.k.length);
    for (const m of c.mounts) if (m.z > 0) assert.ok(mountModel(m.w, h.paint).base.p.length > 0, `${c.id}: no model for ${m.w}`);
  }
});

test('nothing on the forecastle of an Iowa or Montana reaches past her side', () => {
  for (const c of Object.values(SHIPS).filter((q) => /iowa|montana|kentucky/.test(q.id) && q.L > 200)) {
    const p = buildHull(c).geo.p; let out = 0; for (let i = 0; i < p.length; i += 3) { const x = p[i]; if (x < c.L * 0.2 || x > c.L * 0.46) continue; const h = hullAt(c, x); if (p[i + 2] > h.z + 0.2 && p[i + 2] < h.z + 3) out = Math.max(out, Math.abs(p[i + 1]) - h.hb); }
    assert.ok(out < 1.5, `${c.id}: ${out.toFixed(1)} m over the side`);
  }
});
