import * as THREE from 'three';
import type { ShipClass } from '../sim/shipdef.ts';
import { towKind } from '../sim/ew.ts';
import { Dipper } from '../render/dipper.ts';
import { Geo, hex, type V3 } from '../render/geo.ts';
import { loneUniforms, shipMaterial } from '../render/shipmodel.ts';

/** The sonar a ship trails or lets down over her stern, for the encyclopedia. The line is drawn shorter than it is: a real one runs far out of the picture. */
export class TowShow {
  root = new THREE.Group(); out = false; k = 0; kind: ReturnType<typeof towKind>; private mat = shipMaterial(loneUniforms()); private line: THREE.Mesh | null = null; private end: THREE.Mesh | null = null; private dip: Dipper | null = null; private far = 0; private low = 0; private z0 = 0;
  constructor(c: ShipClass, hull: THREE.BufferGeometry) {
    this.kind = towKind(c.tow!.name); const sub = !!c.maxDepth, x0 = -c.L / 2 + (sub ? 1.2 : 0.2), ray = new THREE.Raycaster(new THREE.Vector3(-c.L / 2 + 1.5, 0, 60), new THREE.Vector3(0, 0, -1)), m = new THREE.Mesh(hull, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); this.z0 = sub ? -c.T * 0.5 : (ray.intersectObject(m, false)[0]?.point.z ?? 2.5) + 0.6; this.root.position.set(x0, sub ? c.B * 0.4 : 0, 0);
    if (this.kind === 'dip') { this.root.position.x = -c.L / 2 - 0.7; this.dip = new Dipper(this.root, this.mat, 0, 0, this.z0 + 0.6); const g = new Geo(), s = hex(0x6d777a); g.tube([1.6, 0.3, this.z0 - 0.6], [0, 0, this.z0 + 0.75], 0.09, 0.07, s, 8); g.tube([1.6, -0.3, this.z0 - 0.6], [0, 0, this.z0 + 0.75], 0.09, 0.07, s, 8); this.root.add(new THREE.Mesh(g.build(), this.mat)); return; }
    const arr = this.kind === 'array', L = (this.far = arr ? 260 : 95), D = (this.low = arr ? 16 : 22), g = new Geo(), n = 60, at = (f: number): V3 => [-L * f, 0, this.z0 - (this.z0 + D) * (1 - Math.exp(-f * (arr ? 9 : 3.2))) / (1 - Math.exp(-(arr ? 9 : 3.2)))];
    for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, fat = arr && a >= 0.55; g.tube(at(a), at(b), fat ? 0.12 : 0.05, fat ? 0.12 : 0.05, fat ? hex(0x3c4a44) : hex(0x121517), fat ? 10 : 6, 0, true); if (fat && i % 3 === 0) { const p = at(a); g.tube([p[0] + 0.15, 0, p[2]], [p[0] - 0.15, 0, p[2]], 0.13, 0.13, hex(0xb8832e), 10); } }
    this.line = new THREE.Mesh(g.build(), this.mat); this.root.add(this.line); const e = new Geo();
    if (arr) e.tube([0, 0, 0], [-6, 0, 0.1], 0.05, 0.02, hex(0xb8832e), 6); else { const c1 = hex(0xc9c3ae), c2 = hex(0x3a4245); e.tube([1.7, 0, -0.6], [1.1, 0, -0.6], 0.2, 0.62, c2, 18); e.tube([1.1, 0, -0.6], [-0.6, 0, -0.6], 0.62, 0.62, c1, 18); e.tube([-0.6, 0, -0.6], [-2.4, 0, -0.6], 0.62, 0.14, c1, 18); e.box(0.3, 0, -0.1, 0.5, 0.12, 0.4, c2); for (const a of [0, 1.5708, 3.1416, 4.7124]) e.tube([-1.7, 0, -0.6], [-2.4, Math.cos(a) * 1, -0.6 + Math.sin(a) * 1], 0.16, 0.05, c2, 6); }
    this.end = new THREE.Mesh(e.build(), this.mat); this.root.add(this.end);
  }
  step(dt: number) {
    const slow = this.kind === 'dip' ? 7 : 6; if (this.dip) { this.dip.step(dt, this.out, (this.z0 + 9) / 1.5, slow); this.k = this.dip.k; return; }
    this.k = Math.max(0, Math.min(1, this.k + (this.out ? dt : -dt) / slow)); this.root.visible = this.k > 0.01; const k = Math.max(0.01, this.k); this.line!.scale.set(k, 1, 1); this.end!.position.set(-this.far * k, 0, -this.low);
  }
  dispose() { this.root.traverse((o) => { const g = (o as THREE.Mesh).geometry; if (g && !this.dip) g.dispose(); }); this.mat.dispose(); this.root.removeFromParent(); }
}
