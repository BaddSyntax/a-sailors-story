import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { BRIEFS } from '../sim/scenarios.ts';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { Torpedo } from '../sim/weapons.ts';
import { cellOf } from '../sim/cells.ts';
import { KTS } from '../sim/math.ts';
import { damageTick, flow, torpedoHit, wreck } from '../sim/damage.ts';
import { burn, plant, reach } from '../sim/stores.ts';
import { callSupport } from '../sim/support.ts';
import { fireChaff, how, knows } from '../sim/ew.ts';

const quiet = (id: string) => { const w = new World(BRIEFS.find((b) => b.id === id)!.make(1)); for (const s of w.ships) { s.ai = false; s.bats.forEach((b) => (b.auto = false)); } return w; };
const run = (w: World, sec: number) => { for (let i = 0; i < sec * 10; i++) { w.events.length = 0; w.step(); } };

test('fire and shellfire wreck a ship but leave her afloat; water sinks her', () => {
  const w = quiet('duel'), [a, b] = w.ships; a.hp = 1; a.fire = 5; run(w, 120); assert.ok(a.out && !a.sunk, 'burnt out, still floating');
  for (const x of [-90, -40, 0, 40, 90]) { flow(b, x, 1, 2, 60); flow(b, x, -1, 2, 60); } run(w, 400); assert.ok(b.sunk, 'flooded ship sinks');
});
test('torpedoes on one side: a destroyer founders, a carrier rolls over, a battleship needs a beating', () => {
  const fish = WEAPONS.g7e4 as Torpedo, hits = (cls: string, n: number) => { let sunk = 0, over = 0; for (let seed = 1; seed <= 12; seed++) { const q = BRIEFS.find((q) => q.id === 'duel')!.make(seed); q.ships[1] = { ...q.ships[1], cls }; const w = new World(q), t = w.ships[1], tick = (m: number) => { for (let k = 0; k < m && !t.sunk; k++) { w.t += 1; damageTick(w, t, 1); w.events.length = 0; } }; for (let k = 0; k < n && !t.sunk; k++) { torpedoHit(w, t, fish, (w.rng.next() - 0.5) * t.cls.L * 0.8, 1); tick(30); } tick(1200); sunk += +t.sunk; over += +(t.capsized !== 0); } return { sunk, over }; };
  assert.ok(hits('fletcher', 2).sunk >= 10); assert.ok(hits('essex', 6).over >= 7); assert.ok(hits('bismarck', 3).sunk <= 1); assert.ok(hits('bismarck', 9).sunk >= 9);
});
test('fuel burns with the cube of speed and full bunkers give the listed range', () => {
  for (const c of Object.values(SHIPS)) { const m = /([\d,]+) nm at ([\d.]+)/.exec(c.range), p = plant(c); if (!m || p.kind === 'nuclear') continue; const s = { cls: c, spd: +m[2] * KTS, depth: 0, energy: 1, fuel: p.bunkers } as never, nm = +m[1].replace(/,/g, ''); assert.ok(p.bunkers > 0 && p.bunkers < c.full * 0.6, `${c.id}: ${p.bunkers.toFixed(0)} t of fuel`); assert.ok(Math.abs(reach(s) - nm) / nm < 0.02, `${c.id}: ${reach(s)} nm`); }
  const c = SHIPS.fletcher, at = (k: number) => burn({ cls: c, spd: k * KTS, depth: 0, energy: 1 } as never); assert.ok(at(30) / at(15) > 5, 'full speed is expensive');
});
test('every missile leaves from a cell its launcher really has', () => {
  for (const c of Object.values(SHIPS)) for (const m of c.mounts) { const q = WEAPONS[m.w]; if (q.kind === 'msl') for (let k = 0; k < (m.rounds ?? q.rounds); k++) assert.ok(cellOf(q.id, k).every(Number.isFinite), `${c.id} ${m.w} ${k}`); }
  const q = BRIEFS.find((b) => b.id === 'burke')!.make(1); for (const s of q.ships) s.ai = true; const w = new World(q); run(w, 240); const b = w.ships[0], used = b.cls.mounts.map((m, i) => [m.w, ((WEAPONS[m.w] as { rounds: number }).rounds ?? 0) - b.mounts[i].ammo]).filter(([id, n]) => String(id).startsWith('sm2') && +n > 0); assert.ok(used.length === 2, 'both SM-2 launchers fire');
});
test('a captain who ignores the flagship is relieved of command', () => {
  const w = quiet('northcape'), me = w.ships[1]; w.ships[0].ai = true; w.ships[4].x = 400000; w.ships[4].y = 400000; me.orderHdg = 0; me.throttle = 1; for (let i = 0; i < 60 && w.over < 0; i++) run(w, 60); assert.equal(w.over, 1); assert.match(w.why, /Relieved/);
});
test('shore aircraft answer a call, and chaff runs out', () => {
  const w = quiet('reforger'), s = w.ships[0], n = w.support.find((q) => q.side === 0 && q.type === 'p3')!.ready; assert.equal(callSupport(w, s, 'p3', 'asw', 1, { x: 20000, y: 0 }), null); assert.equal(w.support.find((q) => q.side === 0 && q.type === 'p3')!.ready, n - 1); assert.ok(w.planes.some((p) => p.type.id === 'p3'));
  let k = 0; while (fireChaff(w, s)) k++; assert.equal(k, s.cls.chaff); assert.equal(w.clouds.length, k);
});
test('data links pass a contact to ships that cannot see it', () => {
  const s = { id: 1, cls: SHIPS.spruance, sunk: false, out: false, depth: 0 } as never, c = { own: [0], linked: true } as never; assert.ok(knows(s, c)); assert.equal(how(s, c), 'by data link'); assert.ok(!knows({ ...(s as object), depth: 100 } as never, c), 'a deep submarine hears nothing');
});
test('a wreck stops fighting', () => { const w = quiet('duel'), s = w.ships[1]; wreck(w, s); run(w, 5); assert.ok(s.out); s.bats.forEach((b) => (b.auto = true)); const n = s.shots; run(w, 60); assert.equal(s.shots, n); });
