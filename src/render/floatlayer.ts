import * as THREE from 'three';
import type { Floats } from '../sim/floats.ts';
import type { ShipModel } from './shipmodel.ts';
import { plane, planeMaterial } from './planes.ts';
import { Movers } from './movers.ts';
import { wearing } from './airmarks.ts';
import { PLANES } from '../sim/planedefs.ts';
import { GEAR } from '../sim/floatgear.ts';

let mat: THREE.MeshStandardMaterial | null = null; const geos = new Map<string, { g: THREE.BufferGeometry; low: number }>(), wire = new THREE.MeshBasicMaterial({ color: 0x14181b }), rope = new THREE.CylinderGeometry(0.06, 0.06, 1, 5).rotateX(Math.PI / 2);
const model = (id: string, state: 'flying' | 'parked' | 'folded') => { const k = id + state; let q = geos.get(k); if (!q) { const g = plane(id, state).build(); g.computeBoundingBox(); geos.set(k, (q = { g, low: g.boundingBox!.min.z })); } return q; };
const cart = new THREE.BoxGeometry(3, 1.7, 0.16), iron = new THREE.MeshStandardMaterial({ color: 0x2c3235, roughness: 0.8 }), va = new THREE.Vector3(), vb = new THREE.Vector3();
interface FV { g: THREE.Group; cart: THREE.Mesh | null; still: THREE.Mesh; live: THREE.Group; mv: Movers }
/** Floatplanes on their catapults, alongside and on the hook, with the catapults and cranes that work them. */
export class FloatLayer {
  root = new THREE.Group(); /** the hangar is open to view: what stands over the opening is not drawn, and nothing is hidden inside */ open: ((x: number, y: number, z: number) => boolean) | null = null; /** a crane that folds away is out */ crane = false; /** cuts off what is still behind the hangar door */ private cut: THREE.Plane | null = null; private inside: THREE.Material | null = null; private m: ShipModel; private map = new Map<number, FV>(); private lines: THREE.Mesh[];
  constructor(m: ShipModel) { this.m = m; mat ??= planeMaterial(); if (GEAR[m.c.id]?.shed) { this.cut = new THREE.Plane(); this.inside = planeMaterial(); this.inside.clippingPlanes = [this.cut]; } this.lines = m.spins.filter((q) => q.s.kind === 'crane').map(() => { const l = new THREE.Mesh(rope, wire); l.visible = false; this.root.add(l); return l; }); }
  pose(f: Floats, dt: number) {
    this.crane = f.cranes.some((c, i) => c.who >= 0 || Math.abs(c.reach - f.gear.cranes[i].l) > 0.3);
    if (this.cut) { const d = f.gear.shed!.door, s = Math.sign(f.gear.cats[0].x - d) || 1; this.root.updateWorldMatrix(true, false); va.set(d, 0, 0).applyMatrix4(this.root.matrixWorld); vb.set(d + s, 0, 0).applyMatrix4(this.root.matrixWorld).sub(va).normalize(); this.cut.setFromNormalAndCoplanarPoint(vb, va); }
    let a = 0, b = 0; for (const q of this.m.spins) { if (q.s.kind === 'cat') q.a = f.cats[a++].a; else if (q.s.kind === 'door') q.a = f.door * q.s.rate; else if (q.s.kind === 'crane') { const c = f.cranes[b], l = this.lines[b++]; q.a = c.a; q.k = c.reach / q.s.l!; const tip = q.s.z + q.s.up!, h = Math.max(0.1, tip - c.hook); l.visible = c.who >= 0; l.position.set(q.s.x + Math.cos(c.a) * c.reach, q.s.y + Math.sin(c.a) * c.reach, tip - h / 2); l.scale.z = h; } }
    const seen = new Set<number>(); for (const p of f.planes) {
      seen.add(p.id); const skin = wearing(p.type, PLANES[p.type].nation, this.m.c.nation, this.m.c.year); let v = this.map.get(p.id), s = model(skin, p.fold ? 'folded' : 'parked'); if (!v) { const g = new THREE.Group(), still = new THREE.Mesh(s.g, mat!), live = new THREE.Group(), body = new THREE.Mesh(model(skin, 'flying').g, mat!); still.castShadow = still.receiveShadow = body.castShadow = true; live.add(body); g.add(still, live); this.root.add(g); const tr = this.cut ? new THREE.Mesh(cart, iron) : null; if (tr) g.add(tr); this.map.set(p.id, (v = { g, cart: tr, still, live, mv: new Movers(p.type, live, mat!) })); }
      const c = p.cat >= 0 ? f.gear.cats[p.cat] : undefined, rail = !!c && ['cat', 'roll', 'run', 'shot'].includes(p.st); v.still.geometry = s.g; v.still.material = p.st === 'roll' && !this.open ? this.inside! : mat!; v.g.visible = !(this.open && ['cat', 'run'].includes(p.st) && this.open(p.x, p.y, p.z)); if (v.cart) { v.cart.visible = rail && (p.st !== 'roll' || (p.x - f.gear.shed!.door) * (c!.x - f.gear.shed!.door) > 0); v.cart.position.z = s.low - 0.06; }
      v.still.visible = !p.running; v.live.visible = p.running; if (p.running) { v.mv.turn(dt); } v.g.position.set(p.x, p.y, p.z - s.low); v.g.rotation.set(0, rail ? -Math.atan(c!.slope ?? 0) : 0, p.r);
    }
    for (const [k, v] of this.map) if (!seen.has(k)) { this.root.remove(v.g); this.map.delete(k); }
  }
  dispose() { this.map.clear(); this.inside?.dispose(); }
}
