import { test } from 'node:test';
import assert from 'node:assert/strict';
import '../sim/shipplan.ts';
import '../render/hulls_plan.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { elevLimits, holdElev } from '../sim/elevation.ts';
import { MOUNTINFO } from '../sim/mountinfo.ts';
import { rangeTable } from '../sim/ballistics.ts';
import { mountModel } from '../render/mounts.ts';
import { leaves } from '../render/opening.ts';
import { aaReach } from '../sim/aa.ts';
import { K } from '../render/geo.ts';

const guns = Object.values(WEAPONS).filter((w) => w.kind === 'gun');
test('no gun is laid beyond the limits of its mount', () => {
  for (const w of guns) {
    const [lo, hi] = elevLimits(w.id); assert.ok(w.train ? lo <= 5 && hi >= 5 : lo === hi || lo <= 5, `${w.id} ${lo} ${hi}`);
    assert.ok(w.maxElev <= hi + 1e-6, `${w.id}: fires at ${w.maxElev}, the mount stops at ${hi}`); for (const s of rangeTable(w)) assert.ok(s.elev <= hi + 1e-6, w.id);
    const e = MOUNTINFO[w.id]?.elevation; if (e) assert.ok(hi <= e[1] && lo >= e[0], `${w.id}: more than the facts say`);
    assert.equal(holdElev(w.id, 200), hi); assert.equal(holdElev(w.id, -90), lo);
  }
});
test('low-angle guns turn close behind the port', () => {
  for (const w of guns) { const m = mountModel(w.id, 'USA'); if (!m.barrel || elevLimits(w.id)[1] > 35) continue; for (const y of m.ys) { const h = leaves(m.base, [m.tx, y, m.tz], 0, 0, 0, m.muzzle); assert.ok(!h || h.t < 1.6, `${w.id}: ${h?.t.toFixed(1)} m behind the port`); } }
});
test('barrels at every angle come out through the opening, not through face or roof', () => {
  const bad: string[] = [];
  for (const w of guns) {
    const m = mountModel(w.id, 'USA'), [lo, hi] = elevLimits(w.id); if (!m.barrel) continue;
    for (const y of m.ys) for (let i = 0; i <= 8; i++) { const a = lo + ((hi - lo) * i) / 8, h = leaves(m.base, [m.tx, y, m.tz], (a * Math.PI) / 180, 0, 0, m.muzzle); if (h && h.kind !== K.DARK && h.t > Math.min(0.3, m.muzzle * 0.16)) { bad.push(`${w.id} at ${a.toFixed(0)} deg, ${h.t.toFixed(2)} m out`); break; } }
  }
  assert.deepEqual(bad, []);
});
test('every gun that can point at the sky shoots at aircraft', () => {
  for (const w of guns) if (elevLimits(w.id)[1] >= 60) assert.ok(aaReach(w.id) >= 800, w.id); for (const id of ['illinois', 'us13_35t', 'uk12_35t']) assert.equal(aaReach(id), 0);
});
