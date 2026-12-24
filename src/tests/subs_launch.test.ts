import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS, type Missile } from '../sim/weapons.ts';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { exitOf, hatsOf, SLBM } from '../sim/hatches.ts';
import { towKind } from '../sim/ew.ts';

const boat = (cls: string, depth: number, d: number, foe = 'liberty') => { const w = new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 2, 1), depth: 3000, ships: [{ cls, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 3 }, { cls: foe, side: 1, x: 0, y: d, hdg: 0, speed: 0, target: true, ai: false }] }), s = w.ships[0]; s.depth = s.orderDepth = depth; s.throttle = 0.1; return { w, s }; };
const shoot = (cls: string, id: string, depth: number, d: number, nuke = false, foe?: string) => {
  const { w, s } = boat(cls, depth, d, foe), bi = s.cls.batteries.findIndex((b) => s.cls.mounts[b.mounts[0]].w === id); assert.ok(bi >= 0, `${cls} has no ${id}`); s.bats.forEach((b) => { b.auto = false; }); const b = s.bats[bi]; b.aim = { x: 0, y: d }; b.salvo = 1; if (nuke) b.ammo = 'N'; const seen: string[] = []; let low = 0, lit = 0, open = 0;
  for (let i = 0; i < 700 && !lit; i++) { w.step(); if (b.salvo > 0) b.aim = { x: 0, y: d }; open = Math.max(open, ...s.mounts.map((m) => m.open)); for (const m of w.missiles) { low = Math.min(low, m.z); if (m.swim) seen.push('swim'); } for (const e of w.events) { if (e.k === 'breach') seen.push('breach'); if (e.k === 'mlaunch') lit = w.t; } w.events.length = 0; }
  return { w, s, seen, low, lit, open };
};
test('every ballistic missile submarine carries her missiles, one to a hatch', () => { for (const [id, m] of Object.entries(SLBM)) { const c = SHIPS[id], d = c.mounts.find((q) => q.w === m); assert.ok(d, id); assert.equal(hatsOf(c, d!)!.length, d!.rounds, id); } });
test('a Harpoon swims up from the torpedo tube, breaks the surface and lights there', () => { const r = shoot('sturgeon', 'harpoonsub', 40, 40000); assert.ok(r.low < -35); assert.ok(r.seen.includes('breach')); assert.ok(r.lit > 2); assert.equal(r.open, 0); });
test('Granit leaves by an open hatch', () => { const r = shoot('oscar2', 'granit24', 40, 90000); assert.ok(r.open >= 1); assert.ok(r.seen.includes('breach')); assert.ok(r.lit > 0); });
test('Trident needs release, then opens its hatch and comes down with all its warheads', () => {
  assert.equal(shoot('ohio_d5', 'tridentd5', 40, 200000).lit, 0); const r = shoot('ohio_d5', 'tridentd5', 40, 200000, true); assert.ok(r.open >= 1 && r.lit > 0); let n = 0, top = 0; for (let i = 0; i < 9000 && !n; i++) { r.w.step(); for (const m of r.w.missiles) top = Math.max(top, m.z); n += r.w.events.filter((e) => e.k === 'nuke').length; r.w.events.length = 0; } assert.equal(n, 8); assert.ok(top > 30000);
});
test('the first Soviet missiles need the boat on the surface', () => { assert.equal(shoot('su_golf1', 'r13', 20, 100000, true).lit, 0); assert.ok(shoot('su_golf1', 'r13', 0, 100000, true).lit > 0); });
test('no missile leaves through the sail unless the tubes are in it', () => { for (const c of Object.values(SHIPS)) if (c.maxDepth) for (const m of c.mounts) { const q = WEAPONS[m.w]; if (q.kind !== 'msl' || (q as Missile).launcher === 'arm' || q.launcher === 'box') continue; assert.ok(exitOf(c, m) || hatsOf(c, m) || /^(ssn3|regulus|r11fm|r13)/.test(q.id) || m.z > 0, `${c.id} ${m.w}`); } });
test('Grisha lets her sonar down when stopped', () => { const { w, s } = boat('grisha', 0, 90000); assert.equal(towKind(s.cls.tow!.name), 'dip'); s.throttle = 0; s.towOut = true; for (let i = 0; i < 1200; i++) w.step(); assert.equal(s.tow, 1); });
test('Sea Lance and SUBROC reach a submarine from a torpedo tube', () => {
  const r = shoot('la_sealance', 'sealance', 40, 30000, false, 'victor3'); assert.ok(r.lit > 0 && r.seen.includes('breach')); let fish = 0; for (let i = 0; i < 1500 && !fish; i++) { r.w.step(); fish = r.w.torps.filter((q) => q.w.id === 'mk54').length; } assert.ok(fish > 0);
  assert.equal(shoot('sturgeon', 'subroc', 40, 30000, false, 'victor3').lit, 0); assert.ok(shoot('sturgeon', 'subroc', 40, 30000, true, 'victor3').lit > 0);
});
