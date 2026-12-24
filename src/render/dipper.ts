import * as THREE from 'three';
import { Geo, hex } from './geo.ts';

/** The body of a dipping sonar, hanging from its cable; the top of it is at the origin. */
export function dome(): Geo { const g = new Geo(), c = hex(0x2b2f31), y = hex(0xd9a62e), l = hex(0x8f9798); g.cyl(0, 0, -0.25, 0, 0.1, 0.1, l, l, 0, 0.5, 12); g.cyl(0, 0, -0.95, -0.25, 0.24, 0.24, c, c, 0, 0.8, 18); g.cyl(0, 0, -1.1, -0.95, 0.25, 0.25, y, y, 0, 1, 18); g.cyl(0, 0, -1.6, -1.1, 0.2, 0.2, c, c, 0, 1.25, 18); return g; }
let D: THREE.BufferGeometry | null = null, C: THREE.BufferGeometry | null = null;
/** A sonar let down on a cable from a helicopter or from the stern of a small ship. */
export class Dipper {
  /** how far out the cable is, 0 to 1 */ k = 0; g = new THREE.Group(); private body: THREE.Mesh; private rope: THREE.Mesh;
  constructor(on: THREE.Object3D, mat: THREE.Material, x = 0, y = 0, z = 0) {
    if (!D) { D = dome().build(); const c = new Geo(); c.cyl(0, 0, -1, 0, 0.045, 0.045, hex(0x15181a), hex(0x15181a), 0, 1, 6); C = c.build(); }
    this.body = new THREE.Mesh(D, mat); this.rope = new THREE.Mesh(C!, mat); this.body.castShadow = true; this.g.position.set(x, y, z); this.g.add(this.body, this.rope); this.g.visible = false; on.add(this.g);
  }
  /** `far` metres of cable when all of it is out; the time it takes in s. */
  step(dt: number, down: boolean, far: number, time = 9) { this.k = Math.max(0, Math.min(1, this.k + (down ? dt : -dt) / time)); const l = Math.max(0.02, far * 1.5 * this.k); this.g.visible = this.k > 0; this.body.position.z = -l; this.rope.scale.z = l; }
}
