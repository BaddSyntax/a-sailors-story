import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { TestRange, type Rig } from '../ui/range.ts';

test('in the encyclopedia tubes below the waterline, which have no model, fire and the view goes on', () => {
  for (const id of ['typeVII', 'kilo', 'hindenburg']) {
    const c = SHIPS[id], root = new THREE.Group(), body = new THREE.Group(); root.add(body); let posed = 0;
    const r = new TestRange({ c, root, body, hull: new THREE.Mesh(), groups: [], pose: () => { posed++; } } as unknown as Rig, new THREE.Texture());
    assert.ok(c.mounts.some((m) => WEAPONS[m.w].kind === 'torp' && m.z <= 0), id); assert.ok(r.fire('Torpedoes') > 0, id);
    const seen = r as unknown as { shots: { kind: string }[]; due: unknown[] }; let most = 0; for (let i = 0; i < 200; i++) { r.step(0.1); most = Math.max(most, seen.shots.filter((q) => q.kind === 'torpedo').length); }
    assert.equal(posed, 200); assert.ok(most > 0, id); assert.equal(seen.due.length + seen.shots.length, 0, `${id}: all of them ran out`);
  }
});
