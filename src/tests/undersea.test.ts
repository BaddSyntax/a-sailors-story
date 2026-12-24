import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import type { Ev, Setup } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { callSupport } from '../sim/support.ts';
import { starShell, starlit } from '../sim/undersea.ts';
import { visualRange } from '../sim/sensors.ts';

type S = Setup['ships'][number];
const ship = (cls: string, side: number, x: number, y: number, hdg: number, speed: number, o: Partial<S> = {}): S => ({ cls, side, x, y, hdg, speed, ...o });
const sea = (ships: S[], o: Partial<Setup> = {}) => new World({ title: 'Test', seed: 3, hour: 12, moon: 0.1, weather: makeWeather('clear', 2, 1), depth: 45, ships, ...o });
const run = (w: World, sec: number, see?: (e: Ev) => void) => { for (let i = 0; i < sec * 10; i++) { if (see) w.events.forEach(see); w.events.length = 0; w.step(); } };
/** Steam straight ahead at a fixed speed. */
const hold = (w: World, i: number, throttle = 0.5) => { const s = w.ships[i]; s.ai = false; s.orderHdg = s.hdg; s.throttle = throttle; s.bats.forEach((b) => (b.auto = false)); };
const field = (w: string, n: number, side = 1) => ({ w, side, x: 0, y: 3000, hdg: 0, len: 2500, wid: 260, n });
const away = (cls: string) => ship(cls, 1, 200000, 200000, 0, 5);

test('contact and influence mines hurt a ship that steams through them', () => {
  for (const id of ['mineema', 'minexvii', 'mineemc', 'minelmb', 'minekb', 'mineamd']) {
    let hit = 0; for (const seed of [1, 2, 3]) { const w = sea([ship('liberty', 0, 0, 0, 0, 10), away('liberty')], { seed, depth: 30, mines: [field(id, 220)] }), s = w.ships[0]; hold(w, 0, 0.9); run(w, 1100); if (s.flood.some((f) => f > 0.01) || s.sunk || s.hp < s.maxHp) hit++; } assert.ok(hit >= 2, `${id}: ${hit} of 3 ships hit`);
  }
});
test('a sweeper clears a lane, and a minehunter finds and destroys mines one by one', () => {
  const w = sea([ship('algerine', 0, 0, -200, 0, 10), away('liberty')], { mines: [field('mineemc', 90)] }), s = w.ships[0], n = w.mines.length; hold(w, 0, 0.6); s.sweepOut = true; run(w, 1300); assert.ok(s.cleared >= 12, `${s.cleared} of ${n} swept`);
  const h = sea([ship('avenger', 0, 0, 0, 0, 8), away('liberty')], { mines: [{ ...field('mineamd', 14), len: 1800 }] }), a = h.ships[0]; a.ai = true; run(h, 1700); assert.ok(a.cleared >= 3, `${a.cleared} hunted`); assert.ok(!a.sunk && a.hp > a.maxHp * 0.7);
});
test('minelayers lay mines that go live behind them', () => {
  for (const id of ['bremse', 'abdiel', 'konigsberg', 'grisha']) { const w = sea([ship(id, 0, 0, 0, 0, 14), away('liberty')]), s = w.ships[0]; hold(w, 0, 0.5); s.bats.forEach((b) => { b.auto = false; }); s.laying = true; run(w, 300); const n = w.mines.length; assert.ok(n >= 8, `${id} laid ${n}`); s.laying = false; run(w, 60); assert.ok(w.mines.length <= n + 2, `${id} stops`); assert.ok(s.hp === s.maxHp, `${id} clear of her own mines`); }
});
test('CAPTOR ignores ships and torpedoes a submarine', () => {
  const w = sea([ship('liberty', 0, 0, 0, 0, 10), away('liberty')], { depth: 600, mines: [field('captor', 20)] }); hold(w, 0, 0.9); run(w, 700); assert.equal(w.ships[0].hp, w.ships[0].maxHp);
  let hurt = 0, out = 0; for (const seed of [1, 2, 3]) { const q = sea([ship('victor3', 1, 0, 0, 0, 10, { depth: 100 }), ship('perry', 0, 200000, 200000, 0, 5)], { seed, depth: 600, mines: [field('captor', 20, 0)] }); hold(q, 0, 0.5); let fired = false; for (let i = 0; i < 70; i++) { run(q, 10); fired ||= q.torps.length > 0; } if (fired) out++; if (q.ships[0].flood.some((f) => f > 0.01) || q.ships[0].sunk) hurt++; } assert.equal(out, 3); assert.ok(hurt >= 1, `${hurt} hit`);
});
test('star shell lights up a ship at night', () => {
  const w = sea([ship('warspite', 0, 0, 0, 0, 10), ship('prinzeugen', 1, 0, 8500, 1.5, 12)], { hour: 0.5, depth: 2000, moon: 0, weather: makeWeather('overcast', 2, 1) }); hold(w, 0); hold(w, 1); run(w, 3); const [a, b] = w.ships; assert.ok(visualRange(w, a, b) < 8500, 'dark'); assert.equal(starShell(w, a, b.x, b.y), null); assert.ok(starShell(w, a, b.x, b.y), 'has to reload'); let lit = false, seen = false; for (let i = 0; i < 50; i++) { run(w, 1); lit ||= starlit(w, b); seen ||= starlit(w, b) && visualRange(w, a, b) > 8500; } assert.ok(lit && seen); run(w, 60); assert.ok(!starlit(w, b), 'burns out');
});
test('Fritz X and Hs 293 are steered into ships from shore-based bombers', () => {
  for (const id of ['fritzx', 'hs293']) {
    let hits = 0; const shots = new Set<string>(); for (const seed of [1, 2, 3]) {
      const w = sea([ship('z39', 1, 0, 0, 0, 10), ship('warspite', 0, 16000, 0, 0, 12)], { seed, depth: 2000, support: [[], [['do217', 6]]] }); hold(w, 0); hold(w, 1); w.ships.forEach((s) => s.mounts.forEach((m) => (m.ammo = 0))); run(w, 30); w.fields[1] = { x: -60000, y: 0 }; assert.equal(callSupport(w, w.ships[0], 'do217', id, 3, { id: 1 }), null);
      for (let i = 0; i < 1300; i++) { run(w, 1, (e) => { if (e.k === 'msg' && e.side === 0 && /GUIDED BOMB HIT/.test(e.text)) hits++; }); for (const m of w.missiles) if (m.w.id === id) shots.add(seed + '/' + m.uid); }
    } assert.ok(shots.size >= 6, `${id}: ${shots.size} released`); assert.ok(hits >= 1, `${id}: ${hits} hits from ${shots.size}`);
  }
});
test('rockets and small torpedoes can stop an incoming torpedo', () => {
  for (const id of ['gorshkov', 'neustrashimy', 'kronstadt']) { let kills = 0; for (const seed of [1, 2, 3, 4]) { const w = sea([ship(id, 0, 0, 0, 1.5, 12), ship('losangeles', 1, 0, 7000, 3.1, 6, { depth: 60 })], { seed, depth: 1500, ai: true } as Partial<Setup>); run(w, 700); kills += w.ships[0].torpKills; } assert.ok(kills >= 1, `${id}: ${kills} torpedoes stopped`); }
});
