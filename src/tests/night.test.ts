import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import type { Setup } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import type { WeatherKind } from '../sim/weather.ts';
import { nightRange, sighted, visualRange } from '../sim/sensors.ts';
import { launchMissile } from '../sim/missiles.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { Missile } from '../sim/weapons.ts';

const sea = (ships: Setup['ships'], hour = 1, moon = 0, kind: WeatherKind = 'overcast') => new World({ title: 'Night', seed: 4, hour, moon, weather: makeWeather(kind, 2, 1), depth: 1000, ships });
const at = (cls: string, side: number, x: number, y: number, speed = 20) => ({ cls, side, x, y, hdg: 1.5, speed });
const mute = (w: World, side: number) => { for (const s of w.ships) if (s.side === side) { s.ai = false; s.bats.forEach((b) => (b.auto = false)); } };

test('night ranges follow the Seekrieg chart', () => {
  const w = sea([at('iowa', 0, 0, 0, 20), at('bismarck', 1, 0, 9000, 20)], 1, 1, 'overcast'), [a, b] = w.ships; w.moon = 1; w.weather.cloud = 0;
  // very clear with moonlight, large ship seen from 125 ft: about 8,700 yards
  const r = nightRange(w, a, b) / 0.9144; assert.ok(r > 7600 && r < 10200, `${r}`); w.moon = 0; assert.ok(Math.abs(nightRange(w, a, b) / 0.9144 / r - 0.6) < 0.01, 'no moon');
  const dark = visualRange(w, a, b); b.lastFired = w.t; assert.ok(visualRange(w, a, b) > dark * 2, 'gun flashes'); b.lastFired = -999; b.fire = 3; assert.ok(visualRange(w, a, b) > dark * 3, 'on fire');
});
test('a ship without gun radar does not fire at what only a friend can see', () => {
  const w = sea([at('kirishima', 0, 0, 0), at('fubuki', 0, 0, 10500), at('sanfrancisco', 1, 0, 13000)]); mute(w, 1); const [a, d, o] = w.ships; d.bats.forEach((b) => (b.auto = false)); d.ai = false;
  let known = 0; for (let i = 0; i < 600; i++) { w.step(); const c = w.contact(0, o.id); if (c && !sighted(w, a, c)) { known++; assert.ok(a.lastFired < 0 || w.t - a.lastFired > 0.2, 'fired blind'); } o.radarOn = false; } assert.ok(known > 50, `${known}`);
});
test('a missile that misses flies on and comes down', () => {
  for (const id of ['ssn2c', 'harpoon']) { const m = WEAPONS[id] as Missile, w = sea([at('osa', 0, 0, 0, 0), at('liberty', 1, 0, 24000, 0)], 12); mute(w, 0); mute(w, 1); const r = launchMissile(w, w.ships[0], m, 0, 0, 20, 0, { x: 0, y: 24000, id: 1 }); let turn = 0, h = r.hdg;
    for (let i = 0; i < 4000 && !r.dead; i++) { if (r.phase === 'term') { r.fooled = w.t + 60; r.tx = 700; r.ty = 24000; } w.step(); turn += Math.abs(Math.atan2(Math.sin(r.hdg - h), Math.cos(r.hdg - h))); h = r.hdg; } assert.ok(r.dead && turn < 4, `${id} turned ${turn}`); }
});
