import * as THREE from 'three';
import type { Mover } from './geo.ts';
import { DOMES } from './planes_dome.ts';
import { Geo } from './geo.ts';
import { rotors } from './planes_helo.ts';
import { plane } from './planes.ts';
import { swayed } from './planes_base.ts';

const cache = new Map<string, Mover[]>();
/** Everything on an aircraft that goes round in flight: rotors, tail rotors, propellers and radar dishes. */
export function movers(skin: string): Mover[] {
  let l = cache.get(skin); if (l) return l; const id = skin.split('@')[0]; l = [...rotors(id), ...plane(skin, 'flying').movers]; const d = DOMES[id]; if (d) { const g = new Geo(); d.build(g); l.push({ g, x: d.x, y: 0, z: d.z, axis: 'z', rate: -0.63, blades: 0, r: 0 }); } cache.set(skin, l); return l;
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
  parts: { o: THREE.Mesh; m: Mover; a: number }[] = []; /** how far the wings are back, and the engines forward, 0 to 1, and where they are going */ back = 0; goal = 0;
  constructor(/** type, or type@marking */ id: string, to: THREE.Object3D, mat: THREE.Material) {
    for (const m of movers(id)) {
      const o = new THREE.Mesh(moverGeo(m), mat); o.position.set(m.x, m.y, m.z); attitude(m, 0, o.quaternion); o.castShadow = m.r > 3 || !m.blades; o.receiveShadow = !m.blades; to.add(o); this.parts.push({ o, m, a: 0 });
      if (m.blades) { const b = new THREE.Mesh(circle, blur); b.scale.setScalar(m.r); b.position.set(m.x, m.y, m.z); if (m.tip) { b.position.set(0, 0, 0); b.scale.setScalar(m.r); o.add(b); continue; } if (m.axis === 'x') b.rotation.y = Math.PI / 2; if (m.axis === 'y') b.rotation.x = Math.PI / 2 + (m.tilt ?? 0); to.add(b); }
    }
  }
  /** True for an aircraft with wings that swing, or engines that tip over. */
  get swings() { return this.parts.some((p) => p.m.wing || p.m.tip); }
  /** Share of the travel for a speed (m/s) of an aircraft whose top speed is `top`: spread below about 45 % of it, all the way back at 85 %. Tilting engines start sooner. */
  aim(v: number, top: number) { const f = v / Math.max(1, top); this.goal = Math.max(0, Math.min(1, this.parts.some((p) => p.m.tip) ? (f - 0.2) / 0.4 : (f - 0.45) / 0.4)); }
  place(k: number) { this.back = k; for (const { o, m } of this.parts) if (m.wing) { const [x, y, c, n] = swayed(m.wing, k); o.position.set(x, y, 0); o.rotation.set(0, 0, Math.atan2(n, c)); } else if (m.tip) { const a = m.tip.a * k, x = m.x - m.tip.x, z = m.z - m.tip.z; o.position.set(m.tip.x + x * Math.cos(a) + z * Math.sin(a), m.y, m.tip.z - x * Math.sin(a) + z * Math.cos(a)); if (!m.blades) o.rotation.set(0, a, 0); } }
  turn(dt: number) { if (this.back !== this.goal) this.place(this.back + Math.max(-dt * 0.14, Math.min(dt * 0.14, this.goal - this.back))); for (const p of this.parts) if (!p.m.wing) { p.a = (p.a + swing(p.m, dt)) % 6.2832; attitude(p.m, p.a, p.o.quaternion); if (p.m.tip) p.o.quaternion.premultiply(T.setFromAxisAngle(AX.y, p.m.tip.a * this.back)); } }
}
