import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2 } from './geo.ts';
import type { Mover } from './geo.ts';
import { plane, planeMaterial, stance } from './planes.ts';
import { rotors } from './planes_helo.ts';
import { moverGeo, swing } from './movers.ts';
import type { ShipUniforms } from './shipmodel.ts';
import { SHEDS } from '../sim/sheds.ts';
import { PLANES } from '../sim/planedefs.ts';
import { newDeck, slotAt } from '../sim/deck.ts';
import type { Deck, DeckPlane } from '../sim/deck.ts';
import type { ShipClass } from '../sim/ships.ts';

const EX = new THREE.Vector3(1, 0, 0), WHY = new THREE.Vector3(0, 1, 0), ZED = new THREE.Vector3(0, 0, 1), Q = new THREE.Quaternion();
const CAP = 96, geos = new Map<string, THREE.BufferGeometry>(); let mat: THREE.MeshStandardMaterial | null = null, plate: THREE.MeshStandardMaterial | null = null;
const lift0 = (t: string) => stance(t) ?? (PLANES[t].kind === 'prop' ? 1.75 : 2.1);
/** An aircraft standing on its wheels, or with the engine running. */
function standing(id: string, st: 'parked' | 'folded' | 'run') {
  const k = id + st; let q = geos.get(k); if (q) return q; const g = new Geo(), dark = hex(0x1d2124), z = lift0(id), kind = PLANES[id].kind;
  g.add(plane(id, st === 'run' && kind === 'jet' ? 'parked' : st), 0, 0, z);
  if (kind === 'jet' && stance(id) === undefined) { g.tube([4.6, 0, 0], [4.6, 0, 1.6], 0.22, 0.12, dark, 5); for (const s of [1, -1]) g.tube([-1.5, s * 1.9, 0], [-1.5, s * 1.6, 1.5], 0.4, 0.2, dark, 6); }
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

/** Rotors and propellers of an aircraft with its engines running on deck. */
const live = new Map<string, Mover[]>();
const running = (id: string) => { let l = live.get(id); if (!l) live.set(id, (l = PLANES[id].kind === 'jet' ? [] : [...rotors(id), ...plane(id, 'run').movers])); return l; };
/** A lift well or hangar: what is seen through the hole, and the plate that rides up and down. */
interface Well { cut: [THREE.Vector3, THREE.Vector3]; in: THREE.Group; plate: THREE.Mesh | null; depth: number; open: number }
interface Batch { m: THREE.InstancedMesh; n: number }
/** Aircraft on the flight deck, on the lifts, and below when the hangar is open to view. */
export class DeckLayer {
  root = new THREE.Group(); c: ShipClass; first: Deck; hangar = false; private batches = new Map<string, Batch>(); private o = new THREE.Object3D(); private col = new THREE.Color(); private wells: Well[]; private room: THREE.Mesh | null = null; private spin = new Map<string, number>(); private u: ShipUniforms;
  constructor(c: ShipClass, u: ShipUniforms) {
    this.c = c; this.u = u; this.o.rotation.order = 'ZYX'; this.first = newDeck(c.id, c.air)!; mat ??= planeMaterial(); plate ??= new THREE.MeshStandardMaterial({ color: 0x3a4147, roughness: 0.9 });
    const sp = this.first.spec, dark = new THREE.MeshStandardMaterial({ color: 0x1b2024, roughness: 1, side: THREE.BackSide }), V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    this.wells = sp.lifts.map((l) => {
      const g = new THREE.Group(); g.visible = false; this.root.add(g); const box = (x: number, y: number, z0: number, z1: number, lx: number, ly: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(lx, ly, z1 - z0), dark); m.position.set(x, y, (z0 + z1) / 2); m.receiveShadow = true; g.add(m); };
      if (l.door !== undefined) { const s = SHEDS[c.id], w = s.w! / 2, h = s.h!; box(l.door + 7.6, l.y, sp.z - 0.04, sp.z + h + 0.1, 16.2, w * 2 + 0.2); return { cut: [V(l.door - 1.1, l.y - w, sp.z), V(l.door + 15.6, l.y + w, sp.z + h)], in: g, plate: null, depth: 0, open: 0 }; }
      const depth = sp.z - sp.hangar.z, side = Math.abs(l.y) + l.w / 2 > sp.hangar.half + 3, m = new THREE.Mesh(new THREE.BoxGeometry(l.l - 0.1, l.w - 0.1, 0.4), plate!); m.receiveShadow = m.castShadow = true; m.position.set(l.x, l.y, sp.z - 0.17); g.add(m);
      if (!side) box(l.x, l.y, sp.hangar.z - 0.5, sp.z - 0.02, l.l + 0.1, l.w + 0.1); return { cut: [V(l.x - l.l / 2, l.y - l.w / 2, sp.hangar.z - 0.4), V(l.x + l.l / 2, l.y + l.w / 2, sp.z + 0.3)], in: g, plate: m, depth, open: 0 };
    }); this.pose(this.first, 0);
  }
  private put(k: string, geo: () => THREE.BufferGeometry, dim: number) {
    let b = this.batches.get(k); if (!b) { const m = new THREE.InstancedMesh(geo(), mat!, CAP); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.setColorAt(0, this.col.setScalar(1)); this.root.add(m); this.batches.set(k, (b = { m, n: 0 })); } if (b.n >= CAP) return;
    this.o.updateMatrix(); b.m.setMatrixAt(b.n, this.o.matrix); b.m.setColorAt(b.n++, this.col.setScalar(dim));
  }
  private one(p: DeckPlane, z: number, dt: number) {
    const o = this.o, open = p.running && !p.folded, s = open ? 'run' : p.folded ? 'folded' : 'parked', dim = this.hangar ? 1 : 1 - 0.6 * p.low; o.position.set(p.x, p.y, z + p.h); o.rotation.set(0, 0, p.r); this.put(p.type + s, () => standing(p.type, s), dim); if (!open) return;
    const c = Math.cos(p.r), n = Math.sin(p.r), up = lift0(p.type); running(p.type).forEach((m, i) => { const k = `${p.type}~${i}`; let a = this.spin.get(k) ?? 0; if (!this.done.has(k)) { this.done.add(k); this.spin.set(k, (a = (a + swing(m, dt)) % 6.2832)); } o.position.set(p.x + m.x * c - m.y * n, p.y + m.x * n + m.y * c, z + p.h + up + m.z); o.rotation.set(m.axis === 'x' ? a : 0, m.axis === 'y' ? a : 0, p.r + (m.axis === 'z' ? a : 0)); if (m.tilt) o.quaternion.setFromAxisAngle(ZED, p.r).multiply(Q.setFromAxisAngle(EX, m.tilt)).multiply(Q.setFromAxisAngle(WHY, a)); this.put(k, () => moverGeo(m), dim); });
  }
  private done = new Set<string>();
  pose(d: Deck, dt: number) {
    this.done.clear(); for (const b of this.batches.values()) b.n = 0; const sp = d.spec, h = sp.hangar, u = this.u; let n = 0;
    if (this.hangar && !this.room) { this.room = new THREE.Mesh(hangarGeo(this.c, d), mat!); this.room.castShadow = this.room.receiveShadow = true; this.root.add(this.room); } if (this.room) this.room.visible = this.hangar;
    d.lifts.forEach((l, i) => {
      const w = this.wells[i], shed = !w.plate; w.open = shed ? Math.max(0, Math.min(1, w.open + (l.who >= 0 ? dt : -dt) / 3)) : l.low; w.in.visible = !this.hangar && w.open > 0.005; if (w.plate) w.plate.position.z = sp.z - 0.17 - l.low * w.depth;
      if (w.in.visible && n < 4) { u.uCutA.value[n].copy(w.cut[0]); u.uCutB.value[n].copy(w.cut[1]); if (shed) u.uCutB.value[n].z = sp.z + (w.cut[1].z - sp.z) * w.open; n++; }
    }); u.uCuts.value = n;
    for (const p of d.planes) {
      if (this.hangar) { if (p.low < 0.02 || (p.st === 'hangar' && !slotAt(h, p.slot).shown)) continue; this.one(p, h.z + 0.1 + (1 - p.low) * 6, dt); continue; }
      const w = this.wells[p.lift]; if (p.low > 0.98 && !(w && w.open > 0.02 && (p.st !== 'hangar' || !w.plate))) continue; this.one(p, sp.z + 0.02 - p.low * (w?.depth ?? 0), dt);
    }
    for (const b of this.batches.values()) { b.m.count = b.n; b.m.visible = b.n > 0; b.m.instanceMatrix.needsUpdate = true; b.m.instanceColor!.needsUpdate = true; }
  }
  dispose() { for (const b of this.batches.values()) b.m.dispose(); this.room?.geometry.dispose(); }
}
