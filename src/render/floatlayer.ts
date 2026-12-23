import * as THREE from 'three';
import type { Floats } from '../sim/floats.ts';
import type { ShipModel } from './shipmodel.ts';
import { plane, planeMaterial } from './planes.ts';
import { Movers } from './movers.ts';

let mat: THREE.MeshStandardMaterial | null = null; const geos = new Map<string, { g: THREE.BufferGeometry; low: number }>(), wire = new THREE.MeshBasicMaterial({ color: 0x14181b }), rope = new THREE.CylinderGeometry(0.06, 0.06, 1, 5).rotateX(Math.PI / 2);
const model = (id: string, run: boolean) => { const k = id + run; let q = geos.get(k); if (!q) { const g = plane(id, run ? 'flying' : 'parked').build(); g.computeBoundingBox(); geos.set(k, (q = { g, low: g.boundingBox!.min.z })); } return q; };
interface FV { g: THREE.Group; still: THREE.Mesh; live: THREE.Group; mv: Movers }
/** Floatplanes on their catapults, alongside and on the hook, with the catapults and cranes that work them. */
export class FloatLayer {
  root = new THREE.Group(); private m: ShipModel; private map = new Map<number, FV>(); private lines: THREE.Mesh[];
  constructor(m: ShipModel) { this.m = m; mat ??= planeMaterial(); this.lines = m.spins.filter((q) => q.s.kind === 'crane').map(() => { const l = new THREE.Mesh(rope, wire); l.visible = false; this.root.add(l); return l; }); }
  pose(f: Floats, dt: number) {
    let a = 0, b = 0; for (const q of this.m.spins) { if (q.s.kind === 'cat') q.a = f.cats[a++].a; else if (q.s.kind === 'crane') { const c = f.cranes[b], l = this.lines[b++]; q.a = c.a; q.k = c.reach / q.s.l!; const tip = q.s.z + q.s.up!, h = Math.max(0.1, tip - c.hook); l.visible = c.who >= 0; l.position.set(q.s.x + Math.cos(c.a) * c.reach, q.s.y + Math.sin(c.a) * c.reach, tip - h / 2); l.scale.z = h; } }
    const seen = new Set<number>(); for (const p of f.planes) {
      seen.add(p.id); let v = this.map.get(p.id), s = model(p.type, false); if (!v) { const g = new THREE.Group(), still = new THREE.Mesh(s.g, mat!), live = new THREE.Group(), body = new THREE.Mesh(model(p.type, true).g, mat!); still.castShadow = still.receiveShadow = body.castShadow = true; live.add(body); g.add(still, live); this.root.add(g); this.map.set(p.id, (v = { g, still, live, mv: new Movers(p.type, live, mat!) })); }
      v.still.visible = !p.running; v.live.visible = p.running; if (p.running) { v.mv.turn(dt); } v.g.position.set(p.x, p.y, p.z - s.low); v.g.rotation.set(0, 0, p.r);
    }
    for (const [k, v] of this.map) if (!seen.has(k)) { this.root.remove(v.g); this.map.delete(k); }
  }
  dispose() { this.map.clear(); }
}
