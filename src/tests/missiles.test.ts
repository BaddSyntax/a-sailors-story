import test from 'node:test';
import assert from 'node:assert/strict';
import { WEAPONS } from '../sim/weapons.ts';
import '../sim/ships.ts'; // brings in the weapons that ship files add
import type { Missile } from '../sim/weapons.ts';
import { SHAPES, missileGeo, missileShape, shapeOf, sizeOf } from '../render/missile_shapes.ts';
import { missileModel } from '../render/planes.ts';
import { roundsOf } from '../render/rounds.ts';

const ALL = Object.values(WEAPONS).filter((w): w is Missile => w.kind === 'msl'), DRAWN = ALL.filter((w) => w.id !== 'mxy7'); // the Ohka is an aircraft
const box = (p: number[]) => { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; p.forEach((v, i) => { a[i % 3] = Math.min(a[i % 3], v); b[i % 3] = Math.max(b[i % 3], v); }); return { a, b }; };

test('every missile has a drawing of its own', () => {
  const bad = DRAWN.filter((w) => !shapeOf(w.id)).map((w) => w.id); assert.deepEqual(bad, [], 'add these to SHAPES or SAME in render/missile_shapes.ts');
  for (const w of DRAWN) assert.equal(roundsOf(w.id)[0].model, missileGeo(w.id), w.id); assert.ok(missileModel('mxy7').p.length > 0); assert.ok(ALL.length >= 238, `only ${ALL.length} missiles loaded`);
});
test('no two drawings are the same', () => { const seen = new Map<string, string>(); for (const k in SHAPES) { const g = missileShape(k), s = [...g.p, ...g.c].map((v) => v.toFixed(2)).join(); assert.ok(!seen.has(s), `${k} is the same as ${seen.get(s)}`); seen.set(s, k); } });
test('drawings agree with the weapon data', () => {
  const bad: string[] = []; for (const w of DRAWN) { const s = sizeOf(shapeOf(w.id)!); if (Math.abs(s.l / w.len - 1) > 0.04) bad.push(`${w.id}: ${s.l.toFixed(2)} m long, data ${w.len}`); if (Math.min(Math.abs(s.d / w.dia - 1), Math.abs(s.D / w.dia - 1)) > 0.1) bad.push(`${w.id}: ${s.d.toFixed(3)} m thick, data ${w.dia}`); } assert.deepEqual(bad, []);
});
test('drawings are sound and cheap', () => {
  const bad: string[] = []; for (const k in SHAPES) for (const st of ['whole', 'boost', 'cruise'] as const) for (const n of [0, 7]) {
    const g = missileShape(k, st, n), t = g.p.length / 9, { a, b } = box(g.p), L = sizeOf(k).l; if (g.p.some((v) => !Number.isFinite(v)) || g.n.some((v) => !Number.isFinite(v))) bad.push(`${k}: not a number`);
    if (t > (n ? 300 : 740)) bad.push(`${k}: ${t} triangles`); if (Math.abs(b[0] - L / 2) > 0.13) bad.push(`${k} ${st}: nose at ${b[0].toFixed(2)}, want ${(L / 2).toFixed(2)}`); if (st === 'whole' && Math.abs(a[0] + L / 2) > 0.45) bad.push(`${k}: tail at ${a[0].toFixed(2)}`);
    if (Math.abs(a[1] + b[1]) > Math.max(0.05, sizeOf(k).D * 0.06)) bad.push(`${k}: lopsided`);
  } assert.deepEqual(bad, []);
});
test('boosters come off', () => { for (const [k, s] of Object.entries(SHAPES)) if (s.cut) { const c = box(missileShape(k, 'cruise').p); assert.ok(Math.abs(c.b[0] - c.a[0] - s.cut) < 0.12, `${k} is ${(c.b[0] - c.a[0]).toFixed(2)} m without its booster`); } });
