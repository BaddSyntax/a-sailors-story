import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS } from '../sim/ships.ts';
import { asSister, sistersOf } from '../sim/sisters.ts';
import { loadsOf } from '../sim/shiploads.ts';
import { wingsOf } from '../sim/wings.ts';
import { outfit } from '../sim/outfit.ts';
import { classTitle } from '../sim/classnames.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { PLANES } from '../sim/planedefs.ts';

test('every class lists its ships once, with the one it is shown by', () => {
  for (const c of Object.values(SHIPS)) { const l = sistersOf(c), n = l.map((s) => s.name); assert.equal(new Set(n).size, n.length, `${c.id}: ${n.filter((q, i) => n.indexOf(q) !== i)}`); assert.ok(n.includes(c.name.replace(/ \([^)]*\)$/, '')), `${c.id}: own name`); for (const s of l) { const q = asSister(c, s.name); assert.equal(q.id, c.id); if (q !== c) assert.equal(q.name, s.name); } }
});
test('no two classes read the same in the list', () => { const l = Object.values(SHIPS).map(classTitle); assert.deepEqual(l.filter((t, i) => l.indexOf(t) !== i), []); });
test('loads and air groups of ships are made of things that exist', () => {
  let n = 0; for (const c of Object.values(SHIPS)) { for (const l of loadsOf(c)) { const q = outfit(c, { load: l.id }); for (const m of q.mounts) assert.ok(WEAPONS[m.w], `${c.id} ${l.id}: ${m.w}`); if (l.id) n++; } wingsOf(c).forEach((w, i) => { for (const [t, k] of outfit(c, { wing: i }).air ?? []) assert.ok(PLANES[t] && k > 0, `${c.id} ${w.name}: ${t}`); }); } assert.ok(n > 20);
});
