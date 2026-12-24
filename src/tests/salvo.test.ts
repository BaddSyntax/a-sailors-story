import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { height, ripple } from '../sim/salvo.ts';
import { makeWeather } from '../sim/weather.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { World } from '../sim/world.ts';

const throwers = Object.values(WEAPONS).flatMap((q) => (q.kind === 'dc' && q.fwd ? [q] : []));
const setup = (id: string, x: number, y: number) => {
  const c = Object.values(SHIPS).find((c) => c.mounts.some((m) => m.w === id)); if (!c) return null; const i = c.mounts.findIndex((m) => m.w === id), bi = c.batteries.findIndex((b) => b.mounts.includes(i)), a = (c.mounts[i].face * Math.PI) / 180;
  const w = new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, 1), depth: 3000, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 0 }, { cls: 'liberty', side: 1, x: 90000, y: 0, hdg: 0, speed: 0, target: true, ai: false }] }), s = w.ships[0], b = s.bats[bi]; b.auto = false; b.aim = { x: Math.sin(a) * y + Math.cos(a) * x, y: Math.cos(a) * y - Math.sin(a) * x }; b.dcDepth = 40; return { w, s, bi, i, b };
};
/** Let the crews load, which takes them up to a few minutes. */
const ready = (w: World) => { for (let k = 0; k < 4000 && w.ships[0].mounts.some((m) => m.load > 0); k++) { w.step(); w.events.length = 0; } };
test('every rocket launcher and mortar ripples off a full salvo that climbs, comes down round the aim point and goes off', () => {
  let n = 0;
  for (const q of throwers) {
    const far = Math.max((q.near ?? 60) * 1.3, q.fwd! * 0.6), t = setup(q.id, 0, far); if (!t) continue; n++; const { w, s, bi, b } = t; ready(w); const crew = s.cls.batteries[bi].mounts, was = crew.map((m) => s.mounts[m].ammo); w.fire(s, bi); let up = 0, out = 0, plop = 0, under = 0, away = 0, first = 0, last = 0;
    for (let k = 0; k < 2400 && (k < 200 || w.charges.length); k++) { w.step(); for (const e of w.events) { if (e.k === 'rocket') { away++; first ||= w.t; last = w.t; } else if (e.k === 'plop') { plop++; out = Math.max(out, Math.hypot(e.x - b.aim!.x, e.y - b.aim!.y)); } else if (e.k === 'under') under++; } w.events.length = 0; for (const c of w.charges) if (c.wait === undefined) up = Math.max(up, height(c)); }
    const mounts = crew.filter((m, k) => s.mounts[m].ammo < was[k]).length; assert.ok(mounts > 0, `${q.id} did not fire`); assert.equal(away, mounts * q.tubes, `${q.id}: ${away} away from ${mounts} mounts`); assert.equal(plop, away, q.id); assert.equal(under, away, q.id); assert.ok(up > 15, `${q.id} rises ${up} m`); assert.ok(out < (q.scatter ?? 38) * 6, `${q.id} falls ${out} m off`); const run = (q.tubes - 1) * ripple(q); if (q.tubes > 1) assert.ok(last - first > run - 0.3 && last - first < run + (mounts > 1 ? 9 : 0.5), `${q.id} takes ${last - first} s`);
  }
  assert.ok(n >= 12, String(n));
});
test('a launcher that cannot reach says why, and keeps its rockets', () => {
  const t = setup('rbu6000', 0, 20000)!, { w, s, bi, i } = t, was = s.mounts[i].ammo; ready(w); w.fire(s, bi); const said: string[] = []; for (let k = 0; k < 40; k++) { w.step(); for (const e of w.events) if (e.k === 'msg') said.push(e.text); w.events.length = 0; } assert.equal(s.mounts[i].ammo, was); assert.ok(said.some((q) => /out of range/.test(q)), said.join('|')); assert.equal(said.filter((q) => /out of range/.test(q)).length, 1);
});
test('a rocket ship lets off a barrage at a place on the shore side or at a ship', () => {
  for (const id of ['lsmr501', 'carronade']) {
    const w = new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, 1), depth: 3000, ships: [{ cls: id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 0 }, { cls: 'liberty', side: 1, x: 0, y: 5000, hdg: 0, speed: 0, target: true, ai: false }] }), s = w.ships[0], bi = s.cls.batteries.findIndex((b) => b.id === 'rock'), n = s.cls.batteries[bi].mounts.length; assert.ok(n >= 8, id); const q = WEAPONS.lcrocket; assert.ok(q.kind === 'gun'); for (const b of s.bats) b.auto = false;
    ready(w); s.bats[bi].aim = { x: 0, y: 4500 }; w.fire(s, bi); let shots = 0, first = 0, last = 0, down = 0; for (let k = 0; k < 1400; k++) { w.step(); for (const e of w.events) { if (e.k === 'muzzle' && e.gun === q) { shots++; first ||= w.t; last = w.t; } if (e.k === 'splash' && e.cal === q.cal) down++; } w.events.length = 0; }
    assert.ok(shots >= n * 6 && shots <= n * 12, `${id}: ${shots} rockets from ${n} launchers`); assert.ok(last - first > 5 && last - first < 14, `${id} ${last - first} s`); assert.ok(down > shots * 0.8, `${id} ${down} of ${shots} seen to land`);
  }
});
