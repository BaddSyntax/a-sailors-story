import test from 'node:test';
import assert from 'node:assert/strict';
import { Rig } from '../ui/cam3.ts';
import type { Look3, Mark } from '../ui/cam3.ts';
import { shotsOf } from '../ui/shots.ts';
import { shellAt } from '../render/flight.ts';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';

const own: Mark = { x: 5000, y: -3000, z: 0, size: 250, hdg: 1 }, foe: Mark = { x: 19000, y: 4000, z: 0, size: 180, hdg: 2 };
/** Angle between where the eye looks and a mark, radians. */
const off = (e: { x: number; y: number; z: number; yaw: number; pitch: number }, m: Mark) => { const k = Math.cos(e.pitch), f = [Math.sin(e.yaw) * k, Math.cos(e.yaw) * k, Math.sin(e.pitch)], d = [m.x - e.x, m.y - e.y, m.z - e.z], l = Math.hypot(...d); return Math.acos(Math.min(1, (f[0] * d[0] + f[1] * d[1] + f[2] * d[2]) / l)); };
const settle = (r: Rig) => { let e = null; for (let i = 0; i < 120; i++) e = r.step(0.05, own, foe); return e!; };

test('every view keeps what it is about in the picture, above the water', () => {
  const r = new Rig(); assert.equal(r.step(0.1, own, foe), null);
  for (const m of ['target', 'back', 'orbit', 'free', 'shot'] as Look3[]) { r.set(m, own); const e = settle(r); assert.ok(e.z >= 2, m); if (m !== 'free') assert.ok(off(e, m === 'back' ? foe : own) < 0.4, `${m}: ${off(e, own)}`); if (m === 'target') { assert.ok(off(e, foe) < 0.2); assert.ok(Math.hypot(e.x - own.x, e.y - own.y) < 700); } if (m === 'back') { assert.ok(off(e, own) < 0.2); assert.ok(Math.hypot(e.x - foe.x, e.y - foe.y) < 700); } }
  r.set('top', own); assert.equal(r.step(0.1, own, foe), null);
});
test('turning, zooming and flying never put the eye under water or give a bad number', () => {
  for (const m of ['target', 'back', 'orbit', 'free', 'shot'] as Look3[]) { const r = new Rig(); r.set(m, own); settle(r); for (let i = 0; i < 300; i++) { r.drag(Math.sin(i) * 90, Math.cos(i * 1.7) * 90); r.zoom(1 + Math.sin(i * 0.7) * 0.3); r.pan(Math.cos(i) * 40, Math.sin(i * 2.1) * 40, 0.001); const e = r.step(0.03, own, foe)!; assert.ok(e.z >= 2 && [e.x, e.y, e.z, e.yaw, e.pitch, e.d].every(Number.isFinite), m); } }
});
test('shells climb and fall, and can be followed from the muzzle to the end', () => {
  const w = new World({ title: '', seed: 3, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, 1), depth: 3000, ships: [{ cls: 'iowa', side: 0, x: 0, y: 0, hdg: 0, ai: true, speed: 15 }, { cls: 'bismarck', side: 1, x: 15000, y: 0, hdg: 0, ai: true, speed: 15 }] } as ConstructorParameters<typeof World>[0]);
  let l: ReturnType<typeof shotsOf> = []; for (let i = 0; i < 6000 && !l.length; i++) { w.step(); l = shotsOf(w, (f) => f === 0, () => 0); } assert.ok(l.length, 'Iowa opened fire'); const s = l[0]; let top = 0, last = s.at()!; for (let i = 0; i < 4000; i++) { const q = s.at(); if (!q) break; last = q; top = Math.max(top, q.z); w.step(); } assert.equal(s.at(), null); assert.ok(top > 300, `rose to ${top}`); assert.ok(last.z < 60, `came down to ${last.z}`);
  const p = { x0: 0, y0: 0, x1: 100, y1: 0, t0: 0, t1: 10, bomb: true } as Parameters<typeof shellAt>[0]; assert.ok(Math.abs(shellAt(p, 0).z - 490.5) < 1 && shellAt(p, 10).z < 0.01);
});
