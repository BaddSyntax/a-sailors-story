import test from 'node:test';
import assert from 'node:assert/strict';
import type { Box3, BufferGeometry } from 'three';
import { SHIPS } from '../sim/ships.ts';
import { specOf } from '../sim/deck.ts';
import { GEAR } from '../sim/floatgear.ts';
import { hullAt } from '../sim/shipdef.ts';
import { PLANES } from '../sim/planedefs.ts';
import { HOLDS, berths, hasHangar, holdsOf, opening } from '../render/hangarview.ts';
import { CUTS } from '../render/shipmodel.ts';
import { plane } from '../render/planes.ts';

test('every ship that works aircraft from a deck or keeps one in a hangar can be looked into, and no other', () => {
  let n = 0; for (const c of Object.values(SHIPS)) { const want = !!c.air?.length && (!!specOf(c.id) || !!GEAR[c.id]?.shed || c.id in HOLDS); assert.equal(hasHangar(c), want, c.id); if (want) n++; } assert.ok(n > 180, String(n)); for (const id of ['fletcher', 'iowa', 'typeVII']) assert.equal(hasHangar(SHIPS[id]), false, id);
});
test('no ship needs more cuts than the hull can take', () => { for (const c of Object.values(SHIPS)) assert.ok(opening(c).length + 2 <= CUTS, c.id); });
test('hangars lie inside their ships', () => {
  for (const c of Object.values(SHIPS)) for (const h of holdsOf(c)) { assert.ok(h.x1 - h.x0 > 5 && h.h > 1, c.id); assert.ok(h.x0 > -c.L / 2 && h.x1 < c.L / 2, `${c.id}: ${h.x0} to ${h.x1} of ${c.L}`); for (const x of [h.x0, h.x1]) assert.ok(Math.abs(h.y) + h.half < Math.max(hullAt(c, x).hb, hullAt(c, x, true).hb) + 1, `${c.id} sticks out at ${x}`); }
});
test('floatplanes fit into their hangars with the wings folded, and do not stand in each other', () => {
  for (const c of Object.values(SHIPS)) { if (!c.air?.length || specOf(c.id)) continue; for (const h of holdsOf(c)) for (const [t] of c.air) { const g: BufferGeometry = plane(t, 'folded').build(); g.computeBoundingBox(); const b: Box3 = g.boundingBox!, l = b.max.x - b.min.x, w = b.max.y - b.min.y; assert.ok(w < h.half * 2 + (GEAR[c.id].shed ? 2 : 0.4), `${c.id}: ${PLANES[t].name} is ${w.toFixed(1)} m wide`); assert.ok(l < h.x1 - h.x0 + 0.5, `${c.id}: ${t} is ${l.toFixed(1)} m long`); const q = berths(h, 6, l, w); for (const [i, a] of q.entries()) for (const o of q.slice(i + 1)) assert.ok(Math.abs(a[0] - o[0]) > l * 0.95 || Math.abs(a[1] - o[1]) > w * 0.95, c.id); } }
});
