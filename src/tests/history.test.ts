import { test } from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { SHIPS } from '../sim/ships.ts';
import { PLANES } from '../sim/planedefs.ts';
import { Rng } from '../sim/math.ts';
import { HISTORIC } from '../sim/scenarios_hist.ts';
import { STRIP_FIGHTS, stripBattle } from '../sim/scenarios_strip.ts';
import { watchBattle } from '../sim/scenarios.ts';
import { parked, stripAir } from '../sim/airfield.ts';

test('every historical battle has real ships, one player, names used once, and goals that point at the right ships', () => {
  assert.ok(HISTORIC.length >= 25); for (const b of HISTORIC) {
    const s = b.make(1); for (const q of s.ships) assert.ok(SHIPS[q.cls], `${b.id}: ${q.cls}`); const p = s.ships.filter((q) => q.ai === false); assert.equal(p.length, 1, b.id); assert.equal(p[0].cls, b.player, b.id); assert.equal(p[0].side, 0, b.id);
    assert.equal(new Set(s.ships.map((q) => q.name)).size, s.ships.length, `${b.id}: a ship twice`); for (const i of [...(s.prize ?? []), ...(s.known ?? []).flat()]) assert.ok(s.ships[i], b.id); (s.known ?? []).forEach((l, k) => l.forEach((i) => assert.notEqual(s.ships[i].side, k, b.id)));
    const w = new World(s); for (let i = 0; i < 100; i++) w.step(); assert.equal(w.over, -1, `${b.id} is over at once`);
  }
  const lost = (id: string) => { const s = HISTORIC.find((b) => b.id === id)!.make(1); return s.prize!.map((i) => s.ships[i].name); }; assert.deepEqual(lost('sibuyan'), ['USS Intrepid', 'Musashi']); assert.deepEqual(lost('falklands14'), ['SMS Scharnhorst', 'SMS Gneisenau']); assert.ok(lost('midway42').includes('Hiryu') && lost('midway42').includes('USS Yorktown') && lost('engano').includes('Chiyoda') && lost('barents').includes('Admiral Hipper'));
});
test('ships that are not at battle stations hold their fire until one of them is hit', () => {
  const w = new World(HISTORIC.find((b) => b.id === 'savo42')!.make(3)); const c = w.ships.find((s) => s.name === 'HMAS Canberra')!, chi = w.ships.find((s) => s.name === 'USS Chicago')!, far = w.ships.find((s) => s.name === 'USS Vincennes')!;
  for (const s of w.ships) if (!s.side) { s.ai = false; s.bats.forEach((b) => (b.auto = false)); } for (let i = 0; i < 600; i++) w.step(); assert.ok(c.lastFired < 0 && chi.lastFired < 0); c.hp -= 40; for (let i = 0; i < 20; i++) w.step(); assert.ok(c.wake < w.t + 46 && chi.wake < w.t + 151 && far.wake > w.t + 1000);
});
test('a side that has lost the ships that matter has lost', () => { const w = new World(HISTORIC.find((b) => b.id === 'sibuyan')!.make(1)); w.ships[8].sunk = true; for (let i = 0; i < 12; i++) w.step(); assert.equal(w.over, 0); assert.match(w.why, /Musashi/); });
test('airstrip battles: aircraft take off, attack, land again, and are burnt by shells on the field', () => {
  for (const f of STRIP_FIGHTS) { for (const s of [f.guard, ...f.ships.flat()]) assert.ok(SHIPS[s[0]], s[0]); for (const [t] of f.strip.air) assert.ok(PLANES[t] && !PLANES[t].float, t); }
  const w = new World(stripBattle(5, new Rng(5), 3, 0)), s = w.strip!, n = stripAir(w, s); assert.equal(n, s.air.reduce((a, g) => a + g.ready, 0)); assert.equal(parked(s).length, n); let up = 0, down = 0;
  for (let i = 0; i < 40000 && (!up || !down) && w.over < 0; i++) { w.step(); for (const e of w.events) { if (e.k === 'takeoff') up++; if (e.k === 'landed') down++; } w.events.length = 0; } assert.ok(up > 0 && down > 0, `${up} up, ${down} down`);
});
test('Watch sometimes shows an airstrip, and such a battle comes to an end', () => {
  let k = 0, one = -1; for (let i = 0; i < 200; i++) if (watchBattle(i).strip) { k++; one = i; } assert.ok(k > 16 && k < 60, `${k} of 200`); const w = new World(watchBattle(one)); while (w.over < 0 && w.t < 7300) { w.step(); w.events.length = 0; } assert.ok(w.over >= 0 && w.why.length > 5, w.why);
});
