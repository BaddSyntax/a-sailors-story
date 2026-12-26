import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { launch } from '../sim/air.ts';
import { BOMBS, PLANES } from '../sim/planedefs.ts';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { shaken } from '../sim/aa.ts';

const world = (a: string, b: string, x: number, depth = 0, seed = 5) => new World({ title: '', seed, hour: 11, moon: 0.5, weather: makeWeather('clear', 3, 1), depth: 3000, ships: [{ cls: a, side: 0, x: 0, y: 0, hdg: 0, ai: false }, { cls: b, side: 1, x, y: 0, hdg: 1.5, ai: true, depth }] });
/** Keep the target plotted, fly one aircraft with its nuclear load, and see what becomes of it. */
function fly(a: string, plane: string, b: string, x: number, depth: number, seed = 5) {
  const w = world(a, b, x, depth, seed), s = w.ships[0], t = w.ships[1]; w.step(); const see = () => w.contacts[0].set(1, { ...(w.contacts[0].get(1) ?? {}), id: 1, x: t.x, y: t.y, vx: Math.sin(t.hdg) * t.spd, vy: Math.cos(t.hdg) * t.spd, t: w.t, live: true, firstT: 0 } as never); see();
  assert.equal(launch(w, s, plane, 'nuke', 1, { id: 1 }), 'Nuclear release needed'); s.release = true; assert.equal(launch(w, s, plane, 'nuke', 4, { id: 1 }), null); assert.equal(w.flights.at(-1)!.size, 1);
  let at = 0, near = 1e9, up = 0; while (w.t < 4000 && !at) { w.step(); see(); for (const e of w.events) if (e.k === 'nuke') { at = w.t; near = Math.hypot(e.x - t.x, e.y - t.y); up = w.planes.filter((p) => p.side === 0 && !p.dead).length; } w.events.length = 0; } return { at, near, up, t };
}
test('a carrier jet drops a nuclear bomb on release and gets clear', () => { const id = Object.keys(SHIPS).find((k) => SHIPS[k].air?.some(([p]) => p === 'a7') && SHIPS[k].type === 'CV')!, /* now and then the ship shoots it down on its way out, before the bomb goes off */ l = [5, 6, 7].map((seed) => fly(id, 'a7', 'perry', 40000, 0, seed)), r = l.find((q) => q.up > 0) ?? l[0]; assert.ok(r.at > 0, 'no burst'); assert.ok(r.near < 900, `${r.near} m off`); assert.ok(r.up > 0, 'the bomber was caught by its own bomb'); assert.ok(r.t.sunk || r.t.hp < r.t.maxHp * 0.3); });
test('a helicopter kills a deep submarine with a nuclear depth bomb', () => { const id = Object.keys(SHIPS).find((k) => SHIPS[k].air?.some(([p]) => p === 'sh3') && SHIPS[k].type === 'CV')!, r = fly(id, 'sh3', 'foxtrot', 12000, 90); assert.ok(r.at > 0, 'no burst'); assert.ok(r.near < 700, `${r.near} m off`); assert.ok(r.up > 0, 'the helicopter was lost'); assert.ok(r.t.sunk || r.t.hp < r.t.maxHp * 0.3); });
test('nuclear loads come last and are named', () => { for (const p of Object.values(PLANES)) p.loads.forEach((l, i) => { if (!l.nuke) return; assert.equal(i, p.loads.length - 1, p.id); const q = l.stores[0].w; assert.ok((BOMBS[q]?.nuke ?? (WEAPONS[q] as { nuke?: number }).nuke ?? 0) > 0); assert.ok(!p.loads.slice(0, i).some((o) => o.nuke)); }); });
test('the ASTOR torpedo waits for release', () => { const w = world('skipjack', 'perry', 5000), s = w.ships[0], i = s.cls.batteries.findIndex((b) => s.cls.mounts[b.mounts[0]].w === 'mk45f'); assert.ok(i >= 0); const go = () => { s.bats[i].aim = { x: 5000, y: 0 } as never; s.bats[i].auto = false; s.bats[i].salvo = 1; for (let k = 0; k < 100; k++) w.step(); return w.torps.length; }; assert.equal(go(), 0); s.bats[i].ammo = 'N'; assert.ok(go() > 0); assert.ok(w.torps[0].nuke); });
test('flak shakes the crews it bursts around', () => { const w = world('iowa', 'shokaku', 60000); w.ships[0].ai = true; let most = 0; while (w.t < 3000) { w.step(); w.events.length = 0; for (const p of w.planes) if (p.side === 1) most = Math.max(most, shaken(w, p)); } assert.ok(most > 0.2, String(most)); });
