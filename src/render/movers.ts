import * as THREE from 'three';
import type { Mover } from './geo.ts';
import { DOMES } from './planes_dome.ts';
import { Geo } from './geo.ts';
import { rotors } from './planes_helo.ts';
import { plane } from './planes.ts';

const cache = new Map<string, Mover[]>();
/** Everything on an aircraft that goes round in flight: rotors, tail rotors, propellers and radar dishes. */
export function movers(id: string): Mover[] {
  let l = cache.get(id); if (l) return l; l = [...rotors(id), ...plane(id, 'flying').movers]; const d = DOMES[id]; if (d) { const g = new Geo(); d.build(g); l.push({ g, x: d.x, y: 0, z: d.z, axis: 'z', rate: -0.63, blades: 0, r: 0 }); } cache.set(id, l); return l;
}
/** How far a part turns in one picture. Blades never jump so far that they seem to stand still or run backwards. */
export const swing = (m: Mover, dt: number) => { const a = m.rate * dt; if (!m.blades) return a; const top = (6.2832 / m.blades) * 0.31; return Math.max(-top, Math.min(top, a)); };

const AX = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) }, T = new THREE.Quaternion();
/** Attitude of a part turned through `a`, with the lean of its axis. */
export const attitude = (m: Mover, a: number, q: THREE.Quaternion) => { q.setFromAxisAngle(AX.y, -(m.pitch ?? 0)); if (m.tilt) q.multiply(T.setFromAxisAngle(AX.x, m.tilt)); return q.multiply(T.setFromAxisAngle(AX[m.axis], a)); };
const built = new WeakMap<Mover, THREE.BufferGeometry>(), blur = new THREE.MeshBasicMaterial({ color: 0x20262a, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }), circle = new THREE.CircleGeometry(1, 40);
export const moverGeo = (m: Mover) => { let g = built.get(m); if (!g) built.set(m, (g = m.g.build())); return g; };
/** The turning parts of one flying aircraft, to hang on its body. */
export class Movers {
  parts: { o: THREE.Mesh; m: Mover; a: number }[] = [];
  constructor(id: string, to: THREE.Object3D, mat: THREE.Material) {
    for (const m of movers(id)) {
      const o = new THREE.Mesh(moverGeo(m), mat); o.position.set(m.x, m.y, m.z); attitude(m, 0, o.quaternion); o.castShadow = m.r > 3 || !m.blades; to.add(o); this.parts.push({ o, m, a: 0 });
      if (m.blades) { const b = new THREE.Mesh(circle, blur); b.scale.setScalar(m.r); b.position.set(m.x, m.y, m.z); if (m.axis === 'x') b.rotation.y = Math.PI / 2; if (m.axis === 'y') b.rotation.x = Math.PI / 2 + (m.tilt ?? 0); to.add(b); }
    }
  }
  turn(dt: number) { for (const p of this.parts) { p.a = (p.a + swing(p.m, dt)) % 6.2832; attitude(p.m, p.a, p.o.quaternion); } }
}
