import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { World } from '../sim/world.ts';
import { makeWeather } from '../sim/weather.ts';
import { nukesLeft, nuclearRounds } from '../sim/nuclear.ts';
import { hatsOf } from '../sim/hatches.ts';

const world = (cls: string, r = 60000) => new World({ title: '', seed: 5, hour: 12, moon: 1, weather: makeWeather('clear', 2, 1), depth: 3000, ships: [{ cls, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 5 }, { cls: 'liberty', side: 1, x: 0, y: r, hdg: 90, speed: 0, target: true, ai: false }] });
test('no ship has more than two nuclear torpedoes or anti-submarine rockets of a kind', () => { let n = 0; for (const c of Object.values(SHIPS)) for (const m of c.mounts) { const w = WEAPONS[m.w]; if ((w.kind === 'torp' || (w.kind === 'msl' && w.role === 'asw')) && w.nuke && !(w.kind === 'msl' && w.only)) { n++; assert.ok(nuclearRounds(w, m.rounds ?? w.rounds) <= 2, c.id); } if (m.w === 'subroc') assert.ok(m.rounds! <= 2, c.id); } assert.ok(n > 20); });
test('after its two nuclear rounds a launcher goes back to plain ones', () => { const w = world('knox', 7000), s = w.ships[0], bi = s.cls.batteries.findIndex((b) => WEAPONS[s.cls.mounts[b.mounts[0]].w].id.startsWith('asroc')); assert.equal(nukesLeft(s, bi), 2); s.bats[bi].ammo = 'N'; s.bats[bi].auto = false; s.bats[bi].aim = { x: 0, y: 7000 }; let hot = 0; const seen = new Set<number>(); s.bats[bi].salvo = 5; for (let i = 0; i < 40000 && seen.size < 4; i++) { w.step(); for (const m of w.missiles) if (!seen.has(m.uid)) { seen.add(m.uid); if (m.nuke) hot++; } if (s.bats[bi].salvo <= 0) s.bats[bi].salvo = 5; s.bats[bi].aim = { x: s.x, y: s.y + 7000 }; } assert.ok(seen.size >= 3, `${seen.size}`); assert.equal(hot, 2); assert.equal(s.bats[bi].ammo, 'AP'); assert.equal(nukesLeft(s, bi), 0); });
test('the missile battleship fires Polaris from her sixteen hatches', () => { const w = world('kentucky56', 1200000), s = w.ships[0], mi = s.cls.mounts.findIndex((m) => m.w === 'polarisa1'), bi = s.cls.batteries.findIndex((b) => b.mounts.includes(mi)); assert.equal(hatsOf(s.cls, s.cls.mounts[mi])!.length, 16); const b = s.bats[bi]; b.auto = false; b.ammo = 'N'; b.aim = { x: 0, y: 1200000 }; b.salvo = 1; for (let i = 0; i < 4000 && !w.missiles.length; i++) w.step(); assert.equal(w.missiles.length, 1); assert.ok(w.missiles[0].nuke); assert.equal(s.mounts[mi].ammo, 15); });
