import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { SHIPS } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { DEG, wrap } from '../sim/math.ts';
import { TestRange, sortOf, type Pose, type Rig } from '../ui/range.ts';

const rig = (id: string) => { const c = SHIPS[id], body = new THREE.Group(), root = new THREE.Group(); root.add(body); const r = { c, root, body, hull: new THREE.Mesh(new THREE.BoxGeometry(c.L, c.B, 6)), groups: [{ idx: c.mounts.map((_, i) => i), model: { tx: 0, tz: 1, ys: [0], muzzle: 3 } }], last: [] as Pose[], pose(p: Pose[]) { this.last = p; } }; return r as Rig & { last: Pose[] }; };
const run = (t: TestRange, s: number) => { for (let i = 0; i < s * 15; i++) t.step(1 / 15); };

test('weapons follow the pointer inside their arcs and fire if they bear', () => {
  for (const id of ['iowa', 'fletcher', 'arleighburke', 'nimitz', 'kirov']) {
    const r = rig(id), t = new TestRange(r, new THREE.Texture()); t.point(new THREE.Ray(new THREE.Vector3(20, -200, 100), new THREE.Vector3(0, 0, -1))); run(t, 8);
    r.c.mounts.forEach((d, i) => { const w = WEAPONS[d.w], off = Math.abs(wrap(r.last[i].brg - d.face * DEG)); if (w.train) assert.ok(off <= d.arc * DEG + 0.01, `${id} ${d.w} is trained outside its arc`); if (w.kind === 'gun') assert.ok(r.last[i].elev <= w.maxElev + 0.01); });
    for (const s of TestRange.sorts(r)) assert.ok(t.fire(s) >= 0); assert.ok(t.fire() > 0, id); run(t, 8); assert.ok(r.c.mounts.some((d) => sortOf(WEAPONS[d.w])));
  }
});
test('every trial that should sink a ship does so within a minute and a half', () => {
  for (const id of ['iowa', 'fletcher', 'nimitz', 'u_viic'].filter((q) => q in SHIPS)) for (const k of ['flood', 'capsize', 'burn'] as const) { const r = rig(id), t = new TestRange(r, new THREE.Texture()); t.start(k); run(t, 90); assert.match(t.state, /Sinking|Capsized/, `${id} ${k}: ${t.state}`); assert.ok(r.root.position.z < -1); }
});
test('on a rolling ship shells leave along the barrels, and the guns are laid against the roll', () => {
  const r = rig('fletcher'), t = new TestRange(r, new THREE.Texture()); t.point(new THREE.Ray(new THREE.Vector3(0, -120, 100), new THREE.Vector3(0, 0, -1))); const q = t as unknown as { shots: { at: THREE.Vector3; v: THREE.Vector3; kind: string }[] };
  const level: number[] = [], heeled: number[] = [];
  for (const [roll, out] of [[0, level], [-0.2, heeled]] as const) {
    r.body.rotation.set(roll, 0.03, 0); if (!roll) r.body.rotation.set(0, 0, 0); r.root.position.z = 2; r.root.updateMatrixWorld(true); run(t, 8); q.shots.length = 0; t.fire('Guns'); let seen = 0;
    for (let i = 0; i < 90 && !seen; i++) { t.step(1 / 60); for (const s of q.shots) if (s.kind === 'shell') { seen++; const near = Math.min(...r.c.mounts.map((d, k) => { const p = r.last[k], e = p.elev * DEG, u = new THREE.Vector3(Math.cos(p.brg) * Math.cos(e), -Math.sin(p.brg) * Math.cos(e), Math.sin(e)), m = r.body.localToWorld(new THREE.Vector3(d.x, d.y, d.z + 1).addScaledVector(u, 3)), v = s.v.clone().normalize(), a = v.angleTo(u.applyQuaternion(r.body.quaternion)); return a < 0.06 ? s.at.clone().sub(m).cross(v).length() : 99; })); assert.ok(near < 0.6, `a shell passes ${near.toFixed(1)} m from its muzzle`); out.push(Math.asin(s.v.z / s.v.length())); } }
    assert.ok(seen > 0);
  }
  assert.ok(Math.abs(level[0] - heeled[0]) < 0.05, `${level[0]} ${heeled[0]}`);
});

test('each weapon aboard can be fired by itself, to port if it cannot bear to starboard', () => {
  for (const id of ['fletcher', 'iowa', 'kongo', 'ticonderoga']) for (const w of new Set(SHIPS[id].mounts.map((d) => d.w))) { const r = rig(id), t = new TestRange(r, new THREE.Texture()); assert.ok(t.fire('#' + w) > 0, `${id} ${w}`); t.dispose(); }
});
