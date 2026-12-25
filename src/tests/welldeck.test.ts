import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { AMPH, CRAFT } from '../sim/landing.ts';
import { hullAt } from '../sim/shipdef.ts';
import { hasWell, loadOf, planOf } from '../render/welldeck.ts';

const all = Object.keys(AMPH).map((k) => SHIPS[k]).filter(hasWell);
test('docks and vehicle decks lie inside their ships', () => {
  assert.ok(all.length > 20, String(all.length)); for (const c of all) { const p = planOf(c); assert.ok(p.cars || p.dock, c.id); for (const r of [p.dock, p.cars]) { if (!r) continue; assert.ok(r.x1 - r.x0 > 14, `${c.id} ${r.x0} ${r.x1}`); assert.ok(p.top - r.z > 0.8, `${c.id}: ${(p.top - r.z).toFixed(1)} m high`); for (const x of [Math.max(r.x0, -c.L * 0.49), r.x1]) assert.ok(r.half < Math.max(hullAt(c, x).hb, hullAt(c, x, true).hb), `${c.id} sticks out at ${x}`); } }
});
test('what stands in them fits, and nothing stands in anything else', () => {
  for (const c of all) { const p = planOf(c), l = loadOf(c); assert.ok(l.length > 0, c.id); for (const s of l) { const r = s.wet ? p.dock! : p.cars!; assert.ok(s.x - s.len / 2 >= r.x0 && s.x + s.len / 2 <= r.x1 && Math.abs(s.y) + s.wide / 2 <= r.half, `${c.id}: ${s.kind} at ${s.x.toFixed(0)}`); }
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j]; if (a.wet === b.wet) assert.ok(Math.abs(a.x - b.x) >= (a.len + b.len) / 2 || Math.abs(a.y - b.y) >= (a.wide + b.wide) / 2, `${c.id}: ${a.kind} in ${b.kind}`); }
    if (p.dock && AMPH[c.id].stock.some(([t]) => !CRAFT[t].swims)) assert.ok(l.some((s) => s.wet), `${c.id}: empty dock`); }
});
