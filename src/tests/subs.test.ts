import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import type { Setup } from '../sim/world.ts';
import { SHIPS } from '../sim/ships.ts';
import { makeWeather } from '../sim/weather.ts';
import { airLeft, cavitating, cavSpeed, hasSnort, noiseWord, nuclear, snorting } from '../sim/subs.ts';
import { radarRange, shipNoise, sonarRange, visualRange } from '../sim/sensors.ts';
import { KTS } from '../sim/math.ts';

type S = Setup['ships'][number];
const boat = (cls: string, depth: number, speed: number, o: Partial<S> = {}): S => ({ cls, side: 0, x: 0, y: 0, hdg: 0, depth, speed, ai: false, ...o }), other = (cls: string, y: number): S => ({ cls, side: 1, x: 0, y, hdg: 0, speed: 0, target: true });
const sea = (...ships: S[]) => new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, 0), depth: 2500, ships });
const run = (w: World, sec: number) => { for (let i = 0; i < sec * 10; i++) { w.events.length = 0; w.step(); } };

test('propellers cavitate at speed near the surface and not when deep', () => {
  for (const id of ['typeVII', 'gato', 'losangeles', 'akula', 'virginia', 'kilo']) {
    const s = sea(boat(id, 12, 0)).ships[0], shallow = cavSpeed(s); s.depth = 100; assert.ok(cavSpeed(s) > shallow * 2, id); assert.ok(shallow >= 4 && shallow <= 12, `${id} ${shallow}`);
    s.depth = 12; s.spd = (shallow + 2) * KTS; assert.ok(cavitating(s)); assert.equal(noiseWord(s), 'CAVITATING'); const loud = shipNoise(s); s.depth = 100; assert.ok(!cavitating(s)); assert.ok(loud > shipNoise(s) * 1.2, `${id}: louder`); s.spd = 3 * KTS; assert.equal(noiseWord(s), 'silent');
  }
});
test('a cavitating boat is heard farther off, by old sonar and new', () => {
  for (const [id, dd] of [['typeVII', 'fletcher'], ['victor3', 'spruance']]) { const w = sea(boat(id, 40, 5), other(dd, 8000)), [s, o] = w.ships; const at = (kts: number) => { s.spd = kts * KTS; o.cls.sonar!; return sonarRange(w, { ...o, hdg: 1.5, cls: { ...o.cls, sonar: { active: 0, passive: 10000 } } }, s); }, c = cavSpeed(s); assert.ok(at(c * 1.3) > at(c * 0.99) * 1.25, `${id}: ${at(c * 0.99)} ${at(c * 1.3)}`); }
});
test('snorkels: who has one, what it does for the battery, the air and the fuel, and what it gives away', () => {
  assert.deepEqual(['typeXXI', 'foxtrot', 'kilo', 'type212'].map((k) => hasSnort(SHIPS[k])), [true, true, true, true]); assert.deepEqual(['typeVII', 'gato', 'u35', 'losangeles', 'akula'].map((k) => hasSnort(SHIPS[k])), [false, false, false, false, false]);
  for (const id of ['typeXXI', 'foxtrot', 'kilo', 'type212']) {
    const w = sea(boat(id, 12, 5), other(id === 'typeXXI' ? 'buckley' : 'perry', 2500)), [s, o] = w.ships; s.orderDepth = 12; s.throttle = 5 / s.cls.subSpeed!; s.energy = 0.3; s.breath = 0.4; run(w, 300); assert.ok(s.energy < 0.3 && s.breath < 0.4 && !snorting(s), `${id} running down`);
    const e = s.energy, f = s.fuel, quiet = shipNoise(s), seen = visualRange(w, o, s); assert.equal(radarRange(w, o, s), 0); s.snort = true; run(w, 600); assert.ok(snorting(s)); assert.ok(s.energy > e && s.fuel < f && s.breath > 0.9, `${id} charging`); assert.ok(shipNoise(s) > quiet * 2); assert.ok(visualRange(w, o, s) > seen && radarRange(w, o, s) > 1500);
    s.throttle = 1; run(w, 120); assert.ok(s.spd < 8.2 * KTS); s.orderDepth = 40; run(w, 120); assert.ok(!snorting(s));
  }
});
test('a submerged boat uses up her air, and surfacing brings it back', () => {
  const w = sea(boat('typeVII', 40, 2)), s = w.ships[0]; assert.equal(airLeft(s), 36); run(w, 600); assert.ok(Math.abs(airLeft(s) - 36 + 1 / 6) < 0.01); s.breath = 0; const slow = w.maxSpeed(s); s.breath = 0.5; assert.ok(slow < w.maxSpeed(s) * 0.6); s.orderDepth = 0; run(w, 700); assert.ok(s.breath > 0.9); assert.equal(nuclear(SHIPS.akula), true); assert.equal(sea(boat('akula', 100, 5)).ships[0].breath, 1);
});
test('a computer-commanded diesel boat snorkels when her battery is low and she is alone', () => {
  const w = sea({ ...boat('kilo', 70, 5), ai: true }), s = w.ships[0]; s.energy = 0.1; run(w, 400); assert.ok(snorting(s), `depth ${s.depth}`); assert.ok(s.energy > 0.09); run(w, 600); assert.ok(s.energy > 0.1);
});
