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

const built = new WeakMap<Mover, THREE.BufferGeometry>(), blur = new THREE.MeshBasicMaterial({ color: 0x20262a, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }), circle = new THREE.CircleGeometry(1, 40);
export const moverGeo = (m: Mover) => { let g = built.get(m); if (!g) built.set(m, (g = m.g.build())); return g; };
/** The turning parts of one flying aircraft, to hang on its body. */
export class Movers {
  parts: { o: THREE.Mesh; m: Mover }[] = [];
  constructor(id: string, to: THREE.Object3D, mat: THREE.Material) {
    for (const m of movers(id)) {
      const o = new THREE.Mesh(moverGeo(m), mat); o.position.set(m.x, m.y, m.z); o.rotation.x = m.tilt ?? 0; o.castShadow = m.r > 3 || !m.blades; to.add(o); this.parts.push({ o, m });
      if (m.blades) { const b = new THREE.Mesh(circle, blur); b.scale.setScalar(m.r); b.position.set(m.x, m.y, m.z); if (m.axis === 'x') b.rotation.y = Math.PI / 2; if (m.axis === 'y') b.rotation.x = Math.PI / 2 + (m.tilt ?? 0); to.add(b); }
    }
  }
  turn(dt: number) { for (const { o, m } of this.parts) o.rotation[m.axis] = (o.rotation[m.axis] + swing(m, dt)) % 6.2832; }
}
