import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { LESSONS, say } from '../sim/lessons.ts';
import type { Look } from '../sim/lessons.ts';
import { SHIPS } from '../sim/ships.ts';

/** Plays a lesson the way a pupil would, one order a second. */
function playThrough(id: string, seed: number) {
  const l = LESSONS.find((q) => q.id === id)!, w = new World(l.make(seed)), s = w.ships.find((q) => !q.ai)!, c: Look = { w, s, t: 0, mpp: 0.2, sel: -1, paused: false, follow: true, panel: '', mem: {} }, log: string[] = [];
  s.bats.forEach((b, i) => { b.auto = ['aa', 'sam'].includes(iconOf(w, i)); }); l.start?.(w, s);
  l.steps.forEach((q, i) => {
    c.mem = {}; c.t = 0; const t0 = w.t; q.begin?.(c); if (!q.done) { q.mark?.(c); return; }
    for (let k = 0; ; k++) { q.now?.(c); q.mark?.(c); if (q.done(c)) break; q.act?.(c); if (q.done(c)) break; assert.ok(c.t < (q.max ?? 30), `${id} seed ${seed}, step ${i + 1} not done after ${c.t.toFixed(0)} s: ${q.text.slice(0, 60)} [${q.now?.(c) ?? ''}]`); if (!c.paused) for (let j = 0; j < 10; j++) { w.events.length = 0; w.step(); } else assert.ok(k < 5); c.t = w.t - t0; assert.ok(!s.sunk && !s.out, `${id}: lost her ship in step ${i + 1}`); }
    log.push(`${i + 1}:${c.t.toFixed(0)}s`);
  });
  assert.ok(w.over < 0, `${id}: the battle ended under the lesson`); return log.join(' ');
}
const iconOf = (w: World, i: number) => { const c = w.ships.find((q) => !q.ai)!.cls; return ICON(c.mounts[c.batteries[i].mounts[0]].w); };
import { WEAPONS } from '../sim/weapons.ts';
const ICON = (id: string) => WEAPONS[id].icon;

for (const l of LESSONS) test(`lesson: ${l.title}`, () => { for (const seed of [1, 7, 4242]) { const r = playThrough(l.id, seed); if (process.env.SHOW) console.log(l.id, seed, r); } });
test('lessons are complete: a ship, a first card, wording for phone and computer', () => {
  assert.equal(new Set(LESSONS.map((l) => l.id)).size, LESSONS.length); assert.ok(LESSONS.length >= 12);
  for (const l of LESSONS) { assert.ok(SHIPS[l.ship], l.id); assert.ok(l.minutes >= 2 && l.minutes <= 5); assert.ok(l.steps.length >= 4); for (const q of l.steps) for (const t of [q.text, q.why ?? ''])  for (const p of [true, false]) { const v = say(t, p); assert.ok(!/[{}|]/.test(v), v); assert.ok(v.length < 420, v); } }
  assert.equal(say('{Tap|Click} it', true), 'Tap it'); assert.equal(say('{Tap|Click} it', false), 'Click it');
});
