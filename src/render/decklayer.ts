import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2 } from './geo.ts';
import { plane, planeMaterial, rotor, rotorX } from './planes.ts';
import { PLANES } from '../sim/planedefs.ts';
import { newDeck, slotAt } from '../sim/deck.ts';
import type { Deck, DeckPlane } from '../sim/deck.ts';
import type { ShipClass } from '../sim/ships.ts';

const CAP = 96, geos = new Map<string, THREE.BufferGeometry>(); let mat: THREE.MeshStandardMaterial | null = null, plate: THREE.MeshStandardMaterial | null = null;
const lift0 = (t: string) => (PLANES[t].kind === 'prop' ? 1.75 : 2.1);
/** An aircraft standing on its wheels, or with the engine running. */
function standing(id: string, st: 'parked' | 'folded' | 'run') {
  const k = id + st; let q = geos.get(k); if (q) return q; const g = new Geo(), dark = hex(0x1d2124), z = lift0(id), kind = PLANES[id].kind;
  g.add(plane(id, st === 'run' ? (kind === 'prop' ? 'flying' : 'parked') : st), 0, 0, z);
  if (kind === 'jet') { g.tube([4.6, 0, 0], [4.6, 0, 1.6], 0.22, 0.12, dark, 5); for (const s of [1, -1]) g.tube([-1.5, s * 1.9, 0], [-1.5, s * 1.6, 1.5], 0.4, 0.2, dark, 6); } else for (const s of [1, -1]) g.tube([1.2, s * 1.5, 0.35], [1.2, s * 1.72, 0.35], 0.36, 0.36, dark, 8);
  q = g.build(); geos.set(k, q); return q;
}
/** The hangar with the flight deck lifted off: hull outline, side bays, walls, bulkhead tracks and lift wells. */
function hangarGeo(c: ShipClass, d: Deck) {
  const g = new Geo(), h = d.spec.hangar, steel = hex(0x59656e), floor = hex(0x434c52), wall = hex(0x8a959c), half = c.B / 2, out: P2[] = [], N = 26;
  const w = (u: number) => half * (u > 0.4 ? 1 - Math.pow((u - 0.4) / 0.6, 2) * 0.94 : u < -0.8 ? 1 - (-0.8 - u) * 1.6 : 1); for (let i = 0; i <= N; i++) { const u = -0.98 + (1.96 * i) / N; out.push([(u * c.L) / 2, -w(u)]); } for (let i = N; i >= 0; i--) { const u = -0.98 + (1.96 * i) / N; out.push([(u * c.L) / 2, w(u)]); }
  g.prism(out, h.z - 5, h.z, steel, shade(steel, 0.85), K.DECK); const cx = (h.x0 + h.x1) / 2, l = h.x1 - h.x0;
  g.box(cx, 0, h.z, l, h.half * 2, 0.06, floor, floor, K.CANVAS); for (const s of [1, -1]) { g.box(cx, s * (h.half + 0.25), h.z, l + 1, 0.5, 4.6, wall, shade(wall, 1.1)); for (let x = h.x0 + 6; x < h.x1; x += 12) g.box(x, s * (h.half + 1.1), h.z, 0.5, 1.6, 4.2, wall, wall); } for (const x of [h.x0, h.x1]) g.box(x, 0, h.z, 0.5, h.half * 2 + 1, 4.6, wall, shade(wall, 1.1));
  for (const f of [0.34, 0.67]) g.box(h.x0 + l * f, 0, h.z + 0.06, 0.35, h.half * 2, 0.03, hex(0xb49a3a), hex(0xb49a3a), K.CANVAS); for (let x = h.x0 + 3; x < h.x1 - 2; x += 5) g.box(x, h.lane, h.z + 0.06, 2.4, 0.16, 0.02, hex(0x8f9a9e), hex(0x8f9a9e), K.CANVAS);
  for (const q of d.spec.lifts) { g.box(q.x, q.y, h.z + 0.02, q.l + 1, q.w + 1, 0.06, hex(0xb49a3a), hex(0xb49a3a), K.CANVAS); g.box(q.x, q.y, h.z + 0.06, q.l, q.w, 0.05, floor, shade(floor, 1.35), K.CANVAS); }
  return g.build();
}

interface Batch { m: THREE.InstancedMesh; n: number }
/** Aircraft on the flight deck, on the lifts, and below when the hangar is open to view. */
export class DeckLayer {
  root = new THREE.Group(); c: ShipClass; first: Deck; hangar = false; private batches = new Map<string, Batch>(); private o = new THREE.Object3D(); private col = new THREE.Color(); private wells: THREE.Mesh[]; private room: THREE.Mesh | null = null; private spin = 0;
  constructor(c: ShipClass) {
    this.c = c; this.first = newDeck(c.id, c.air)!; mat ??= planeMaterial(); plate ??= new THREE.MeshStandardMaterial({ color: 0x3a4147, roughness: 0.9 });
    this.wells = this.first.spec.lifts.map((l) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(l.l, l.w), plate!.clone()); m.position.set(l.x, l.y, this.first.spec.z + 0.07); m.receiveShadow = true; m.visible = false; this.root.add(m); return m; }); this.pose(this.first, 0);
  }
  private put(k: string, geo: () => THREE.BufferGeometry, x: number, y: number, z: number, r: number, dim: number) {
    let b = this.batches.get(k); if (!b) { const m = new THREE.InstancedMesh(geo(), mat!, CAP); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.setColorAt(0, this.col.setScalar(1)); this.root.add(m); this.batches.set(k, (b = { m, n: 0 })); } if (b.n >= CAP) return;
    this.o.position.set(x, y, z); this.o.rotation.set(0, 0, r); this.o.updateMatrix(); b.m.setMatrixAt(b.n, this.o.matrix); b.m.setColorAt(b.n++, this.col.setScalar(dim));
  }
  private one(p: DeckPlane, z: number) {
    const s = p.running ? 'run' : p.folded ? 'folded' : 'parked', dim = this.hangar ? 1 : 1 - 0.82 * p.low, kind = p.running && p.folded ? 'folded' : s; this.put(p.type + kind, () => standing(p.type, kind), p.x, p.y, z + p.h, p.r, dim);
    if (PLANES[p.type].kind === 'helo' && !p.folded) { const q = rotorX(p.type); if (!geos.has('r' + p.type)) geos.set('r' + p.type, rotor(p.type)!.build()); this.put('r' + p.type, () => geos.get('r' + p.type)!, p.x + Math.cos(p.r) * q, p.y + Math.sin(p.r) * q, z + p.h + lift0(p.type), p.running ? this.spin * 2 : p.r, dim); }
  }
  pose(d: Deck, dt: number) {
    this.spin += dt * 9; for (const b of this.batches.values()) b.n = 0; const sp = d.spec, h = sp.hangar;
    if (this.hangar && !this.room) { this.room = new THREE.Mesh(hangarGeo(this.c, d), mat!); this.room.castShadow = this.room.receiveShadow = true; this.root.add(this.room); } if (this.room) this.room.visible = this.hangar;
    for (const p of d.planes) { if (this.hangar ? p.low < 0.02 : p.low > 0.98) continue; if (this.hangar && p.st === 'hangar' && !slotAt(h, p.slot).shown) continue; this.one(p, this.hangar ? h.z + 0.1 + (1 - p.low) * 6 : sp.z + 0.02); }
    d.lifts.forEach((l, i) => { const w = this.wells[i]; w.visible = !this.hangar && l.low > 0.01; (w.material as THREE.MeshStandardMaterial).color.setScalar(0.09 * (1 - l.low * 0.88)); });
    for (const b of this.batches.values()) { b.m.count = b.n; b.m.visible = b.n > 0; b.m.instanceMatrix.needsUpdate = true; b.m.instanceColor!.needsUpdate = true; }
  }
  dispose() { for (const b of this.batches.values()) b.m.dispose(); this.room?.geometry.dispose(); }
}
