import test from 'node:test';
import assert from 'node:assert/strict';
import { GEARS } from '../sim/gear.ts';
import { SHIPS } from '../sim/ships.ts';
import { MAKERS, gearModel } from '../render/gearkit.ts';
import { Yard } from '../render/yard.ts';
import { PAINT } from '../render/mounts.ts';
import { gearOf, scanGear, shipsWith } from '../render/gearof.ts';

const span = (p: ArrayLike<number>, o: number) => { let a = Infinity, b = -Infinity; for (let i = o; i < p.length; i += 3) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); } return b - a; };
test('every item in the gear catalogue has its own model of about the stated size', () => {
  for (const id of Object.keys(MAKERS)) assert.ok(GEARS[id], id + ' is not in the catalogue');
  for (const g of Object.values(GEARS)) {
    assert.ok(MAKERS[g.id], g.id + ' has no maker'); assert.ok(g.blurb && g.blurb.length > 30, g.id + ' note'); const m = gearModel(g.id, 'USA'), q = m.top ?? m.base;
    assert.equal(!!m.top, g.move !== 'fixed', g.id + ' turning part'); assert.ok(m.base.p.length > 0 && q.p.length > 0 && Number.isFinite(m.tz), g.id); assert.ok(m.base.p.every(Number.isFinite) && q.p.every(Number.isFinite), g.id + ' geometry');
    const w = span(q.p, 1), h = span(q.p, 2); assert.ok(Math.abs(w / g.w - 1) < 1 / 3, `${g.id} width ${w.toFixed(2)}`); assert.ok(Math.abs(h / g.h - 1) < 1 / 3, `${g.id} height ${h.toFixed(2)}`);
    assert.ok((m.base.p.length + (m.top?.p.length ?? 0)) / 9 < 2400, g.id + ' triangles');
  }
});
test('nothing in a gear model hangs in the air', () => {
  const E = 0.04; for (const id in GEARS) {
    const m = gearModel(id, 'USA'), P = [...m.base.p]; if (m.top) for (let i = 0; i < m.top.p.length; i += 3) P.push(m.top.p[i], m.top.p[i + 1], m.top.p[i + 2] + m.tz);
    const key = new Map<string, number>(), up: number[] = [], f = (x: number) => { while (up[x] !== x) x = up[x]; return x; }, vs: number[] = [];
    for (let i = 0; i < P.length; i += 3) { const k = [0, 1, 2].map((q) => Math.round(P[i + q] * 500)).join(); if (!key.has(k)) { key.set(k, up.length); up.push(up.length); } vs.push(key.get(k)!); }
    for (let i = 0; i < vs.length; i += 3) { up[f(vs[i])] = f(vs[i + 1]); up[f(vs[i + 1])] = f(vs[i + 2]); }
    const box = new Map<number, number[]>(); vs.forEach((v, i) => { const c = f(v); let q = box.get(c); if (!q) box.set(c, q = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]); for (let a = 0; a < 3; a++) { q[a] = Math.min(q[a], P[i * 3 + a]); q[a + 3] = Math.max(q[a + 3], P[i * 3 + a]); } });
    const B = [...box.values()], done = new Set([0]), todo = [0]; while (todo.length) { const a = B[todo.pop()!]; B.forEach((b, j) => { if (!done.has(j) && [0, 1, 2].every((k) => a[k] <= b[k + 3] + E && b[k] <= a[k + 3] + E)) { done.add(j); todo.push(j); } }); }
    assert.equal(done.size, B.length, id + ' has a loose part');
  }
});
test('the gear a ship carries can be read from its hull, and the other way round', () => {
  // A made-up class with every item fitted through the shipbuilder's own call.
  const c = { ...SHIPS.fletcher, id: 'gear-test' }, y = new Yard(c, PAINT.USA, PAINT.USA.roof, 0); for (const id in GEARS) y.fit(id, 0, 0, 5); y.fit('sg', 3, 0, 9); const g = gearOf(c, y); assert.equal(g.size, Object.keys(GEARS).length); assert.equal(g.get('sg'), 2); assert.deepEqual(shipsWith('sps48'), [c.id]);
  while (!scanGear(500)); for (const k of Object.values(SHIPS)) for (const id of gearOf(k).keys()) { assert.ok(GEARS[id], `${k.id}: ${id}`); assert.ok(shipsWith(id).includes(k.id)); }
});
