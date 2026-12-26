import { Nest } from './nest.ts';
import { Leaves, bayGeo } from './launchbay.ts';
import { solid } from '../sim/stowage.ts';
import { guardsFor } from '#extra/guards.ts';
import type { Guards } from '#extra/guards.ts';
import { skinFor } from './tailcode.ts';
import { liftShape } from './liftshape.ts';
import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { Mover } from './geo.ts';
import { plane, planeMaterial, stance, afterburner, nozzles } from './planes.ts';
import { rotors } from './planes_helo.ts';
import { attitude, moverGeo, swing } from './movers.ts';
import { CUTS, loneUniforms, shipMaterial } from './shipmodel.ts';
import type { ShipUniforms } from './shipmodel.ts';
import { bayOf, deckLook, hallMaterial, plateGeo, cornerGeo } from './liftbay.ts';
import type { Bay } from './liftbay.ts';
import { SHEDS } from '../sim/sheds.ts';
import { PLANES } from '../sim/planedefs.ts';
import { box, foot, meets } from '../sim/footprint.ts';
import { JBD, TUG, hitch, hook, newDeck, overSide, seat, shielded, wireEnd } from '../sim/deck.ts';
import { hullAt } from '../sim/shipdef.ts';
import type { Bed } from '../sim/stowage.ts';
import { Puffs, bar, deflector, flameGeo, flameMat, gate, pusher, rotorBlade, tailDown, tractor } from './deckgear.ts';
import { railFloor } from '../sim/deck.ts';
import { JETS } from './planes_jets.ts';
import type { Deck, DeckPlane } from '../sim/deck.ts';
import { wearing } from './airmarks.ts';
import { walks } from '../sim/boarding.ts';
import { soldier } from './islandlayer.ts';
import { dipAt } from '../sim/flightdeck.ts';
import type { ShipClass } from '../sim/ships.ts';

const ZED = new THREE.Vector3(0, 0, 1), WYE = new THREE.Vector3(0, 1, 0), Q = new THREE.Quaternion(), BQ = new THREE.Quaternion(), V = new THREE.Vector3(), FLAT = { a: 0, x: 0, z: 0 };
const CAP = 96, geos = new Map<string, THREE.BufferGeometry>(); let mat: THREE.MeshStandardMaterial | null = null, hallMat: THREE.MeshStandardMaterial | null = null;
const feet = new Map<string, number>();
/** Height of the model's middle over the deck: what its gear says, else down to the lowest point of the standing model. */
const lift0 = (t: string) => { let h = stance(t) ?? feet.get(t); if (h === undefined) { h = PLANES[t].kind === 'jet' ? 2.1 : 0; if (!h) { const p = plane(t, 'folded').p; for (let i = 2; i < p.length; i += 3) h = Math.max(h, -p[i]); } feet.set(t, h); } return h; };
/** An aircraft standing on its wheels, or with the engine running. */
export function standing(skin: string, st: 'parked' | 'folded' | 'run') {
  const k = skin + st, id = skin.split('@')[0]; let q = geos.get(k); if (q) return q; const g = new Geo(), dark = hex(0x1d2124), z = lift0(id), kind = PLANES[id].kind;
  g.add(plane(skin, st === 'run' && kind === 'jet' ? 'parked' : st), 0, 0, z);
  if (kind === 'jet' && stance(id) === undefined) { g.tube([4.6, 0, 0], [4.6, 0, 1.6], 0.22, 0.12, dark, 5); for (const s of [1, -1]) g.tube([-1.5, s * 1.9, 0], [-1.5, s * 1.6, 1.5], 0.4, 0.2, dark, 6); }
  q = g.build(); geos.set(k, q); return q;
}
const cached = (k: string, f: () => Geo) => { let q = geos.get(k); if (!q) geos.set(k, (q = f().build())); return q; };
const nestLift = () => { const g = new Geo(), y = hex(0xb49a3a), d = hex(0x3b4146); g.box(0, 0, -0.5, 22, 21.6, 0.58, shade(d, 0.8), d, K.DECK); for (const s of [1, -1]) { g.box(0, s * 10.5, 0.08, 21.6, 0.4, 0.03, y, y, K.CANVAS); g.box(s * 10.7, 0, 0.08, 0.4, 21.2, 0.03, y, y, K.CANVAS); } return g; };
/** The hangar of the aircraft that start through the bow, below and forward of the big one: a place for each, their lift from above, and the catapult down the middle. */
function nestGeo(g: Geo, d: Deck, out: P2[], steel: V3, floor: V3, wall: V3, /** the big hangar is lifted off as well */ low = false) {
  const h = d.spec.hangar, n = h.nest!, x0 = h.annex!.x1 + 0.3, A = low ? n.x0 : x0, m = (A + n.x1) / 2, yel = hex(0xb49a3a), t = d.spec.rails!.find((q) => q.door)!, end = t.x + t.l, bar = (x: number, y: number, l: number, w: number, c = yel) => g.box(x, y, n.z + 0.06, l, w, 0.03, c, c, K.CANVAS);
  g.prism(out, n.z - 4, n.z - 0.05, steel, shade(steel, 0.85), K.DECK); g.box(m, 0, n.z - 0.05, n.x1 - A, n.half * 2, 0.08, floor, floor, K.CANVAS); g.box((n.x1 + end) / 2, 0, n.z - 0.05, end - n.x1, t.door![1] * 2, 0.08, floor, floor, K.CANVAS);
  for (const s of [1, -1]) { g.box(m, s * (n.half + 0.25), n.z, n.x1 - A, 0.5, 4.6, wall, shade(wall, 1.1)); g.box((n.x1 + end) / 2, s * (t.door![1] + 0.25), n.z, end - n.x1, 0.5, 4.6, wall, shade(wall, 1.1)); g.box(n.x1, s * (n.half + t.door![1]) / 2, n.z, 0.5, n.half - t.door![1], 4.6, wall, shade(wall, 1.1)); bar((x0 + end) / 2, s * (t.door![1] - 1.2), end - x0, 0.3); } if (low) g.box(A, 0, n.z, 0.5, n.half * 2 + 1, 4.6, wall, shade(wall, 1.1)); else {
  /* the wall aft, and the way through it to the rest of them */ g.box(x0 + 0.1, 0, n.z + 8, 0.7, n.half * 2, h.z - n.z - 8, shade(wall, 0.8), shade(wall, 1.1)); g.box(x0 - 11.6, 0, n.z, 0.4, n.half * 2, 8, shade(wall, 0.25)); g.box(x0 - 5.8, 0, n.z - 0.05, 11.6, n.half * 2, 0.07, shade(floor, 0.5), shade(floor, 0.5), K.CANVAS); for (const s of [1, -1]) g.box(x0 - 5.8, s * n.half, n.z, 11.6, 0.3, 8, shade(wall, 0.4)); } bar(t.x + t.l / 2, 0, t.l - 2, 1.2, hex(0x24282b)); /* their lift, let into the wall that parts the two */ for (const [x, y, l, w] of [[x0 + 11.2, 11, 22.4, 0.5], [x0 + 11.2, -11, 22.4, 0.5], [x0 + 22.4, 0, 0.5, 22.5]]) bar(x, y, l, w);
  if (low) for (const b of n.beds) for (const s of [1, -1]) bar(b.x, b.y + s * 5.1, 21, 0.2, hex(0x8f9a9e));
}
/** The hangar with the flight deck lifted off: hull outline, side bays, walls, bulkhead tracks and lift wells. */
function hangarGeo(c: ShipClass, d: Deck, /** only the deck itself, inside the lines of the hull, which stays below it */ keel = false, /** only what lies under the big hangar */ low = false) {
  const g = new Geo(), h = d.spec.hangar, steel = hex(keel ? 0x78848b : 0x59656e), floor = hex(keel ? 0x8b979b : 0x434c52), wall = hex(0x8a959c), half = c.B / 2, out: P2[] = [], N = 26;
  const w = (u: number) => half * (u > 0.4 ? 1 - Math.pow((u - 0.4) / 0.6, 2) * 0.94 : u < -0.8 ? 1 - (-0.8 - u) * 1.6 : 1); for (let i = 0; i <= N; i++) { const u = -0.98 + (1.96 * i) / N; out.push([(u * c.L) / 2, -w(u)]); } for (let i = N; i >= 0; i--) { const u = -0.98 + (1.96 * i) / N; out.push([(u * c.L) / 2, w(u)]); }
  if (keel) { out.length = 0; const b = (x: number) => { const a = hullAt(c, x), l = hullAt(c, x, true); return Math.max(0.05, (a.z > h.z ? l.hb + ((a.hb - l.hb) * h.z) / a.z : a.hb) - 0.05); }; for (let i = 0; i <= N; i++) { const x = (-0.495 + (0.98 * i) / N) * c.L; out.push([x, -b(x)]); } for (let i = N; i >= 0; i--) { const x = (-0.495 + (0.98 * i) / N) * c.L; out.push([x, b(x)]); } }
  /* a hangar farther down begins where this floor ends */ const ns = h.nest, cutX = low ? ns!.x0 - 1 : h.annex ? h.annex.x1 + 0.3 : 0, side = (s: number): P2[] => out.flatMap((a, i): P2[] => { const b = out[(i + 1) % out.length], u = s * (a[0] - cutX), v = s * (b[0] - cutX), m = u / (u - v), k: P2 = [a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m]; return u >= 0 ? (v >= 0 ? [a] : [a, k]) : v >= 0 ? [k] : []; });
  if (d.spec.rails?.some((q) => q.beds)) g.add(bayGeo(d.spec), 0, 0, 0); if (low) { nestGeo(g, d, side(1), steel, floor, wall, true); return g.build(); }
  g.prism(ns ? side(-1) : out, keel ? h.z - 0.2 : h.z - 5, h.z + (keel ? 0.02 : 0), steel, shade(steel, 0.85), K.DECK); if (ns) nestGeo(g, d, side(1), steel, floor, wall); const cx = (h.x0 + h.x1) / 2, l = h.x1 - h.x0;
  g.box(cx, 0, h.z, l, h.half * 2, 0.06, floor, floor, K.CANVAS); for (const s of [1, -1]) { /* open at the lifts in the ship's side */ const gap = d.spec.lifts.filter((q) => overSide(d.spec, q) && Math.sign(q.y) === s).map((q) => [q.x - q.l / 2, q.x + q.l / 2]).sort((a, b) => a[0] - b[0]); let x0 = h.x0 - 0.5; for (const [a, b] of [...gap, [h.x1 + 0.5, 0]]) { if (a > x0) g.box((x0 + a) / 2, s * (h.half + 0.25), h.z, a - x0, 0.5, 4.6, wall, shade(wall, 1.1)); x0 = b; } for (let x = h.x0 + 6; x < h.x1; x += 12) if (!gap.some(([a, b]) => x > a - 0.4 && x < b + 0.4)) g.box(x, s * (h.half + 1.1), h.z, 0.5, 1.6, 4.2, wall, wall); } for (const x of h.annex ? [h.x0] : [h.x0, h.x1]) g.box(x, 0, h.z, 0.5, h.half * 2 + 1, 4.6, wall, shade(wall, 1.1));
  if (h.annex) { const { x1, half: b } = h.annex, m = (h.x1 + x1) / 2, n = x1 - h.x1; g.box(m, 0, h.z, n, b * 2, 0.06, floor, floor, K.CANVAS); for (const s of [1, -1]) { g.box(m, s * (b + 0.25), h.z, n, 0.5, 4.6, wall, shade(wall, 1.1)); g.box(h.x1, s * (b + h.half + 0.5) / 2, h.z, 0.5, h.half - b + 0.5, 4.6, wall, shade(wall, 1.1)); } g.box(x1, 0, h.z, 0.5, b * 2 + 1, 4.6, wall, shade(wall, 1.1)); g.box(h.x1 + 0.6, 0, h.z + 0.06, 0.5, b * 2, 0.03, hex(0xb49a3a), hex(0xb49a3a), K.CANVAS); }
  for (const f of [0.34, 0.67]) g.box(h.x0 + l * f, 0, h.z + 0.06, 0.35, h.half * 2, 0.03, hex(0xb49a3a), hex(0xb49a3a), K.CANVAS); for (let x = h.x0 + 3; x < h.x1 - 2; x += 5) g.box(x, d.lane, h.z + 0.06, 2.4, 0.16, 0.02, hex(0x8f9a9e), hex(0x8f9a9e), K.CANVAS);
  for (const q of d.spec.lifts) { if (q.bay !== undefined) continue; g.box(q.x, q.y, h.z + 0.02, q.l + 1, q.w + 1, 0.06, hex(0xb49a3a), hex(0xb49a3a), K.CANVAS); g.box(q.x, q.y, h.z + 0.06, q.l, q.w, 0.05, floor, shade(floor, 1.35), K.CANVAS); }
  return g.build();
}

/** Rotors and propellers of an aircraft with its engines running on deck. */
const live = new Map<string, Mover[]>();
const running = (id: string) => { let l = live.get(id); if (!l) live.set(id, (l = PLANES[id].kind === 'jet' ? [] : [...rotors(id), ...plane(id, 'run').movers])); return l; };
/** A lift well or hangar: what is seen through the hole, and the plate that rides up and down. */
interface Well { /** the door in the ship's side, for a lift at the edge */ door?: [THREE.Vector3, THREE.Vector3]; cut: [THREE.Vector3, THREE.Vector3]; in: THREE.Group; plate: THREE.Mesh | null; depth: number; open: number }
interface Batch { m: THREE.InstancedMesh; n: number }
/** Aircraft on the flight deck, on the lifts, and below when the hangar is open to view. */
export class DeckLayer {
  root = new THREE.Group(); c: ShipClass; first: Deck; hangar = false; private batches = new Map<string, Batch>(); private o = new THREE.Object3D(); private col = new THREE.Color(); private wells: Well[]; private room: THREE.Mesh | null = null; private spin = new Map<string, number>(); private u: ShipUniforms;
  /** steam from the catapults; its light is the light of day */ steam: Puffs | null = null; private flame: THREE.InstancedMesh | null = null; /** machines that keep watch on deck */ private watch: Guards | null = null; private burn = 0; private clock = 0; private nest: Nest | null = null; /** blades of each helicopter: how far spread, how fast they turn, and where they are */ private rotor = new Map<number, { open: number; spin: number; a: number }>();
  /** the hangar as seen through a lift or a door in the side, and what is always cut out of the ship for it */ private hall: THREE.Group | null = null; private bay: Bay | null = null; /** how far each door in the ship's side is up, on a carrier that dives: shut unless its lift is at work */ private doors: number[] = []; private skin: THREE.MeshStandardMaterial;
  constructor(c: ShipClass, u: ShipUniforms, hull: Geo) {
    this.c = c; this.u = u; this.o.rotation.order = 'ZYX'; this.first = newDeck(c.id, c.air)!; mat ??= planeMaterial(); const lone = loneUniforms(); this.skin = shipMaterial({ ...u, uAO: lone.uAO, uAORect: lone.uAORect, uCutA: lone.uCutA, uCutB: lone.uCutB, uCuts: lone.uCuts });
    const sp = this.first.spec, dark = new THREE.MeshStandardMaterial({ color: 0x1b2024, roughness: 1, side: THREE.BackSide }), V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const look = deckLook(hull, sp.z); if (!sp.small) { hallMat ??= hallMaterial(); const b = (this.bay = bayOf(c, sp, hull)), k = (this.hall = new THREE.Group()), a = new THREE.Mesh(b.hall.build(), hallMat), e = new THREE.Mesh(b.steel.build(), this.skin); e.castShadow = e.receiveShadow = true; k.add(a, e); this.root.add(k); }
    this.wells = sp.lifts.map((l) => {
      const g = new THREE.Group(); g.visible = false; this.root.add(g); const box = (x: number, y: number, z0: number, z1: number, lx: number, ly: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(lx, ly, z1 - z0), dark); m.position.set(x, y, (z0 + z1) / 2); m.receiveShadow = true; g.add(m); };
      if (l.door !== undefined) { const s = SHEDS[c.id], w = s.w! / 2, h = s.h!, D = s.deep ?? 15.6; box(l.door + D / 2 - 0.2, l.y, sp.z - 0.04, sp.z + h + 0.1, D + 0.6, w * 2 + 0.2); return { cut: [V(l.door - 1.1, l.y - w, sp.z), V(l.door + D, l.y + w, sp.z + h)], in: g, plate: null, depth: 0, open: 0 }; }
      const own = l.bay !== undefined, depth = own ? -railFloor(sp.rails![l.bay!], 0) : sp.z - sp.hangar.z, side = overSide(sp, l), pg = plateGeo(l, look).build(), m = new THREE.Mesh(pg, this.skin); m.receiveShadow = m.castShadow = true; m.position.z = sp.z; (side ? this.root : g).add(m); if (side && l.cut) { const e = new THREE.Mesh(cornerGeo(l, look).build(), this.skin); e.position.z = sp.z; e.receiveShadow = e.castShadow = true; this.root.add(e); }
      if (sp.small || own) box(l.x, l.y, (own ? sp.z - depth : sp.hangar.z) - 0.5, sp.z - 0.02, l.l + 0.1, l.w + 0.1); return { cut: [V(l.x - l.l / 2, l.y - l.w / 2, (own ? sp.z - depth : sp.hangar.z) - 0.4), V(l.x + l.l / 2, l.y + l.w / 2, side ? sp.z - 1.02 : sp.z + 0.3)], in: g, plate: m, depth, open: 0 };
    }); if (sp.rails?.some((q) => q.sunk)) { this.leaves = new Leaves(sp, mat); this.root.add(this.leaves.m); } if (sp.launch.some((l) => l.cat)) { this.steam = new Puffs(260); this.flame = new THREE.InstancedMesh(flameGeo(), flameMat(), 24); this.flame.frustumCulled = false; this.flame.renderOrder = 5; this.root.add(this.steam.mesh, this.flame); } this.watch = guardsFor(c.id, this.first); if (this.watch) this.root.add(this.watch.root); this.pose(this.first, 0);
  }
  private packed: Bed[] | null = null; private leaves: Leaves | null = null; private under: THREE.Mesh | null = null; /** the floor of the hangar is off as well, down to the one below it */ low = false;
  private put(k: string, geo: () => THREE.BufferGeometry, dim: number) {
    let b = this.batches.get(k); if (!b) { const m = new THREE.InstancedMesh(geo(), mat!, CAP); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.setColorAt(0, this.col.setScalar(1)); this.root.add(m); this.batches.set(k, (b = { m, n: 0 })); } if (b.n >= CAP) return;
    this.o.updateMatrix(); b.m.setMatrixAt(b.n, this.o.matrix); b.m.setColorAt(b.n++, this.col.setScalar(dim));
  }
  /** A bar from one point to another. */
  private rod(k: string, geo: () => THREE.BufferGeometry, a: [number, number, number], b: [number, number, number], dim = 1) { const o = this.o, x = b[0] - a[0], y = b[1] - a[1], h = Math.hypot(x, y), l = Math.hypot(h, b[2] - a[2]); if (l < 0.02) return; o.position.set(...a); o.rotation.set(0, -Math.atan2(b[2] - a[2], h), Math.atan2(y, x)); o.scale.set(l, 1, 1); this.put(k, geo, dim); o.scale.set(1, 1, 1); }
  /** Catapults, wires, tractors and the men who push. */
  private gear(d: Deck, z: number, dt: number) {
    const sp = d.spec, o = this.o; this.clock += dt; sp.rails?.forEach((q, i) => { if (!q.door) return; const [x, w, h] = q.door, e = d.rails[i].open; if (e > 0.99) return; o.position.set(x, q.y, z + q.z + h * e); o.rotation.set(0, 0, 0); o.scale.set(1, w * 2, h * (1 - e)); this.put('gate', () => cached('gate', gate), 1); o.scale.set(1, 1, 1); });
    sp.launch.forEach((t, i) => {
      const shield = shielded(t); if (!shield && !t.cat) return; const c = Math.cos(t.r), s = Math.sin(t.r), v = d.jbd[i], up = v * v * (3 - 2 * v); if (shield) { o.position.set(t.x - c * JBD.d, t.y - s * JBD.d, z + 0.03); o.rotation.set(0, up * 0.88, t.r); this.put('jbd', () => cached('jbd', deflector), 1); } if (!t.cat) return;
      // Steam: a little from the slot while an aircraft waits, then wisps all along it as the piston goes by.
      const age = d.now - d.shot[i], S = this.steam!, puff = (x: number, a: number, seed: number, k: number) => { if (a < 0 || a > 6) return; const j = Math.sin(seed * 12.9898 + i) * 43758.5453, r = j - Math.floor(j), life = 2.6 + r * 3.2, f = a / life; if (f < 1) S.add(t.x + c * x - 3.4 * a, t.y + s * x + (r - 0.5) * (0.5 + a * 0.8), z + 0.25 + a * (0.35 + r * 0.5), 0.8 + a * (1.1 + r), k * (0.35 + 0.65 * r) * Math.min(1, a * 5) * (1 - f) ** 1.5); };
      if (age >= 0 && age < 8) for (let n = 0; n < 44; n++) { const x = 5 + (n / 43) * (t.run - 8); puff(x, age - Math.sqrt((2 * x) / 26), n + 1, 0.6); }
      if (d.planes.some((p) => p.track === i && (p.st === 'ready' || p.st === 'spread'))) for (let n = 0; n < 5; n++) { const T = this.clock * 0.5 + n * 0.2, a = (T - Math.floor(T)) * 2; puff(6 + ((n * 7 + Math.floor(T) * 3) % 5), a, n + Math.floor(T) * 5, 0.2); }
    });
    if (sp.wires) { const l = sp.land, c = Math.cos(l.r), n = Math.sin(l.r), at = (a: number, b: number): [number, number, number] => [l.x + c * a - n * b, l.y + n * a + c * b, z + 0.1]; sp.wires.forEach((w, i) => { const m = at(w + d.wires[i], 0); for (const e of [1, -1]) this.rod('wire', () => cached('wire', () => bar(0.055, hex(0x1d1f20), 5)), at(w, e * wireEnd(sp, w, e)), m); }); }
    for (const p of d.planes) if (p.touch >= 0 && p.low < 0.5) { const c = Math.cos(p.r), n = Math.sin(p.r), H = hook(p.type), a = H - Math.min(2.6, H * 0.35), up = lift0(p.type) - 0.55; this.rod('hook', () => cached('hook', () => bar(0.07, hex(0xb9bcb6), 6)), [p.x - c * a, p.y - n * a, z + p.h + up], [p.x - c * H, p.y - n * H, z + p.h + 0.1]); }
    for (const t of d.tugs) {
      o.position.set(t.x, t.y, z); o.rotation.set(0, 0, t.r); this.put('tug', () => cached('tug', tractor), 1); const p = t.st === 'on' ? d.planes.find((q) => q.id === t.job) : undefined, back = TUG.l / 2 + 0.2, c = Math.cos(t.r), n = Math.sin(t.r); if (!p) continue; const h = hitch(p), nx = JETS[p.type]?.gear?.nx ?? (h.x - p.x) * Math.cos(p.r) + (h.y - p.y) * Math.sin(p.r) - TUG.ahead - 3; this.rod('bar', () => cached('bar', () => bar(0.08, hex(0xd8ae28), 6)), [t.x - c * back, t.y - n * back, z + 0.5], [p.x + Math.cos(p.r) * nx, p.y + Math.sin(p.r) * nx, z + 0.35]);
    }
    if (!sp.small) for (const p of d.planes) { if (p.st !== 'move' || p.running || p.low > 0.5 || p.plan?.tow || p.v < 0.05) continue; const l = PLANES[p.type].len, c = Math.cos(p.r), n = Math.sin(p.r); for (const e of [1, -1]) for (const x of [-0.05, -0.17, -0.29]) { const y = e * (x < -0.2 ? 1.1 : 1.5), X = x * l; o.position.set(p.x + X * c - y * n, p.y + X * n + y * c, z); o.rotation.set(0, 0, p.r); this.put('man', () => cached('man', pusher), 1); } }
  }
  private fire(p: DeckPlane, z: number) {
    const F = this.flame; if (!F || !p.full || p.folded || !afterburner(p.type)) return; const c = Math.cos(p.r), n = Math.sin(p.r), up = lift0(p.type), o = this.o; for (const { x, y, z: h, r: r0 } of nozzles(p.type)) { const r = r0 * 1.25; if (this.burn >= 24) return; const k = 1 + 0.14 * Math.sin(this.clock * 47 + y * 3 + this.burn); o.position.set(p.x + x * c - y * n, p.y + x * n + y * c, z + p.h + up + h); o.rotation.set(0, 0, p.r); /* the deflector turns it aside */ o.scale.set((p.st === 'ready' ? Math.max(1, Math.min(5.6, JBD.d + x + 0.5)) : 5.6) * k, r, r); o.updateMatrix(); F.setMatrixAt(this.burn++, o.matrix); } o.scale.set(1, 1, 1);
  }
  /** Helicopters spread their blades before the rotor starts, and stop it before they fold. */
  private heli(p: DeckPlane, z: number, dt: number) {
    const o = this.o, dim = this.hangar ? 1 : 1 - 0.3 * p.low; let q = this.rotor.get(p.id); if (!q) this.rotor.set(p.id, (q = { open: p.folded ? 0 : 1, spin: p.running ? 1 : 0, a: 0 })); if (!p.folded) { q.open = Math.min(1, q.open + dt / 5); if (q.open >= 1) q.spin = Math.min(1, Math.max(0, q.spin + (p.running ? dt : -dt) / 7)); } else { q.spin = Math.max(0, q.spin - dt / 4); if (!q.spin) q.open = Math.max(0, q.open - dt / 5); }
    o.position.set(p.x, p.y, z + p.h); o.rotation.set(0, 0, p.r); if (q.open <= 0) { this.put(p.type + 'folded', () => standing(this.skinOf(p.type), 'folded'), dim); return; } this.put(p.type + 'run', () => standing(this.skinOf(p.type), 'run'), dim); const c = Math.cos(p.r), n = Math.sin(p.r), up = lift0(p.type), e = q.open * q.open * (3 - 2 * q.open), T = 6.2832;
    running(p.type).forEach((m, i) => {
      if (i === 0) q.a = (q.a + swing(m, dt) * q.spin * q.spin) % T; const a = i === 0 ? q.a : Math.sign(m.rate) * Math.abs(q.a) * (m.axis === 'z' ? 1 : 3); o.position.set(p.x + m.x * c - m.y * n, p.y + m.x * n + m.y * c, z + p.h + up + m.z);
      if (m.axis === 'z' && m.r > 3 && e < 1) { for (let b = 0; b < m.blades; b++) { const f = Math.PI + (b - (m.blades - 1) / 2) * 0.11; let g = ((b / m.blades) * T + a - f) % T; if (g > Math.PI) g -= T; if (g < -Math.PI) g += T; o.rotation.set(0, 0, p.r + f + g * e); this.put(p.type + '~blade', () => cached(p.type + '~blade', () => rotorBlade(m.r)), dim); } const X = o.position.x, Y = o.position.y, Z = o.position.z, low = running(p.type).reduce((v, q) => (q.axis === 'z' && q.r > 3 ? Math.min(v, q.z) : v), m.z); /* the shaft between two rotors, or into the roof */ this.rod('shaft', () => cached('shaft', () => bar(0.13, hex(0x4a5053), 8)), [X, Y, Z - (m.z - low) - 0.95], [X, Y, Z], dim); return; }
      o.quaternion.setFromAxisAngle(ZED, p.r).multiply(attitude(m, a, Q)); this.put(`${p.type}~${i}`, () => moverGeo(m), dim);
    });
  }
  /** in the markings of the ship's navy */ private skinOf(t: string) { return skinFor(t, this.c); }
  private one(p: DeckPlane, z: number, dt: number) {
    if (PLANES[p.type].kind === 'helo') { this.heli(p, z, dt); return; } this.fire(p, z);
    const o = this.o, open = p.running && !p.folded, s = open ? 'run' : p.folded ? 'folded' : 'parked', dim = this.hangar ? 1 : 1 - 0.3 * p.low, B = this.lift(p, dt), base = (x: number, y: number, h: number) => { V.set(x, y, h).applyQuaternion(BQ); o.position.set(p.x + V.x + B.x * Math.cos(p.r), p.y + V.y + B.x * Math.sin(p.r), z + p.h + V.z + B.z); }; BQ.setFromAxisAngle(ZED, p.r).multiply(Q.setFromAxisAngle(WYE, B.a));
    base(0, 0, 0); o.quaternion.copy(BQ); this.put(p.type + s, () => standing(this.skinOf(p.type), s), dim); if (!open) return; const up = lift0(p.type);
    running(p.type).forEach((m, i) => { const k = `${p.type}~${i}`; let a = this.spin.get(k) ?? 0; if (!this.done.has(k)) { this.done.add(k); this.spin.set(k, (a = (a + swing(m, dt)) % 6.2832)); } base(m.x, m.y, up + m.z); o.quaternion.copy(BQ).multiply(attitude(m, a, Q)); this.put(k, () => moverGeo(m), dim); });
  }
  private tails = new Map<number, number>();
  /** Tail-wheel aircraft sit nose up. The tail rises as the take-off run gathers speed and comes down as they slow after landing: the lean to take off, and how that moves the middle of the aircraft. */
  private lift(p: DeckPlane, dt: number) {
    if (p.st === 'rail') return { a: p.tilt ?? 0, x: 0, z: 0 };
    const t = tailDown(p.type); if (!t || (p.st !== 'roll' && p.st !== 'trap')) { this.tails.delete(p.id); return FLAT; } const f = Math.max(0, Math.min(1, (p.v - 7) / 15)), to = p.h > 0.05 ? 1 : f * f * (3 - 2 * f); let k = this.tails.get(p.id) ?? (p.st === 'trap' ? 1 : 0); k += Math.max(-0.5 * dt, Math.min(0.9 * dt, to - k)); this.tails.set(p.id, k);
    const a = t.a * k, c = Math.cos(a), n = Math.sin(a), h = lift0(p.type) + t.z; return { a, x: t.x - t.x * c - h * n - 1.95 * (Math.sin(t.a) - Math.sin(t.a - a)), z: h + t.x * n - h * c };
  }
  private done = new Set<string>();
  /** aircraft at rest in the hangar can be seen through its doors */ stocked = false;
  /** more to be cut out of the ship, for a look inside */ cuts: [number[], number[]][] = []; /** the hangar of an escort is open from above */ peek = false; /** how many stand side by side there */ rows = 1; /** the hull stays in sight under the open hangar */ keel = false;
  pose(d: Deck, dt: number) {
    this.done.clear(); this.burn = 0; for (const b of this.batches.values()) b.n = 0; const sp = d.spec, h = sp.hangar, u = this.u; let n = 0;
    if (this.hangar && !this.room) { this.room = new THREE.Mesh(hangarGeo(this.c, d, this.keel), mat!); this.room.castShadow = this.room.receiveShadow = true; this.root.add(this.room); } if (this.room) this.room.visible = this.hangar && !this.low; if (this.low && !this.under) { this.under = new THREE.Mesh(hangarGeo(this.c, d, this.keel, true), mat!); this.under.castShadow = this.under.receiveShadow = true; this.root.add(this.under); } if (this.under) this.under.visible = this.hangar && this.low; if (this.leaves) { this.leaves.m.visible = !this.hangar && !this.peek; if (this.leaves.m.visible) this.leaves.pose(d, sp.z); }
    d.lifts.forEach((l, i) => {
      const w = this.wells[i], shed = !w.plate; w.open = shed ? Math.max(0, Math.min(1, w.open + (l.who >= 0 ? dt : -dt) / 3)) : l.low; w.in.visible = !this.hangar && !this.peek && w.open > 0.005; if (w.plate) { w.plate.position.z = sp.z - l.low * w.depth; w.plate.visible = !this.hangar && !this.peek; }
      if ((w.in.visible || (this.peek && shed)) && n < CUTS) { u.uCutA.value[n].copy(w.cut[0]); u.uCutB.value[n].copy(w.cut[1]); if (shed && this.peek) u.uCutA.value[n].z += 0.15; /* its doors stand open while one looks in */ else if (shed) u.uCutB.value[n].z = sp.z + (w.cut[1].z - sp.z) * w.open; n++; }
    });
    if (this.hall) { const on = !this.hangar && (sp.lifts.some((l) => overSide(sp, l)) || this.wells.some((w) => w.in.visible)); this.hall.visible = on; if (on) { const G = this.bay!.gates, shuts = !!this.c.maxDepth; if (shuts) { let k = 0; sp.lifts.forEach((l, i) => { if (!overSide(sp, l)) return; const q = d.lifts[i], busy = q.who >= 0 || (q.low > 0.01 && q.low < 0.99); this.doors[k] = Math.max(0, Math.min(1, (this.doors[k] ?? 0) + (busy ? dt : -dt) / 3)); k++; }); } this.bay!.cuts.forEach(([a, b], i) => { if (n >= CUTS) return; const k = shuts ? G.indexOf(i) : -1, open = k < 0 ? 1 : this.doors[k]; if (open < 0.01) return; u.uCutA.value[n].set(...a); u.uCutB.value[n].set(...b); /* the door runs up into the wall above */ if (k >= 0) u.uCutB.value[n].z = a[2] + (b[2] - a[2]) * open; n++; }); } } /* the roof of the hangar farther down, and of the tunnel */ if (this.hangar && h.nest && n < CUTS) { u.uCutA.value[n].set(h.annex!.x1 + 0.3, -this.c.B, h.nest.z + 4.6); u.uCutB.value[n++].set(this.c.L / 2 + 40, this.c.B, sp.z + 6); } for (const [a, b] of this.cuts) if (n < CUTS) { u.uCutA.value[n].set(a[0], a[1], a[2]); u.uCutB.value[n++].set(b[0], b[1], b[2]); } u.uCuts.value = n; let bay = 0, nb = 0, seats: { x: number; y: number; z: number }[] = [];
    if (h.nest) { const T = h.nest.beds[0].t, i = sp.rails!.findIndex((q) => q.door), q = d.planes.find((p) => p.st === 'rail' && p.id === d.rails[i].who && p.type === T), fresh = !this.nest; this.nest ??= new Nest(sp); this.nest.step(dt, d.planes.filter((p) => p.type === T && p.st === 'hangar' && !!p.hid && p.bay === undefined && p.low > 0.98).length, q, fresh); if (this.hangar) seats = this.nest.seats().filter((q) => this.low || q.x > h.annex!.x1 + 10); if (this.hangar && this.nest.plate > 0.05) { this.o.position.set(this.nest.x, 0, h.nest.z + this.nest.plate); this.o.rotation.set(0, 0, 0); this.put('nestlift', () => cached('nestlift', nestLift), 1); } }
    /* all struck below for a dive: packed wall to wall, with no lane left */ const shut = this.hangar && !this.low && !sp.small && !!this.c.maxDepth && d.planes.every((p) => p.low > 0.98) ? (this.packed ??= solid(h, this.c.air!.filter(([t]) => t !== h.nest?.beds[0].t))) : null, used = new Map<string, number>();
    for (const p of d.planes) {
      if (p.st === 'rail') { const nest = h.nest, i = d.rails.findIndex((q) => q.who === p.id); if (this.hangar && sp.rails?.[i]?.beds) { this.one({ ...p, low: 0 }, sp.z + 0.02, dt); continue; } if (this.hangar && nest && i >= 0 && sp.rails![i].door) this.one({ ...p, ...(this.nest && p.type === nest.beds[0].t ? (({ x, y }) => ({ x, y }))(this.nest.onWay(p)) : {}), low: 0 }, sp.z + 0.1, dt); if (!this.hangar && !this.peek) { const i = d.rails.findIndex((q) => q.who === p.id); if (i >= 0 && /* nothing to be seen under shut plates */ !(sp.rails![i].beds && d.rails[i].open < 0.01) && (sp.rails![i].t || d.rails[i].open > 0.05)) this.one({ ...p, low: 0 }, sp.z + 0.02, dt); } continue; }
      if (this.hangar) { if (p.bay !== undefined && p.st === 'hangar') { const q = sp.rails![p.bay], k = d.planes.filter((o) => o.bay === p.bay && o.st === 'hangar').indexOf(p), b = q.beds![k] ?? { x: q.x - 13, y: q.y, r: q.r }; this.one({ ...p, x: b.x, y: b.y, r: b.r, h: 0 }, sp.z + railFloor(q, 0) + 0.02, dt); continue; } if (h.nest && p.hid && p.low > 0.98 && p.st === 'hangar' && p.type === h.nest.beds[0].t) { const b = seats[nb++]; if (b) this.one({ ...p, x: b.x, y: b.y, r: 0 }, b.z + 0.1, dt); continue; } if (shut) { const k = used.get(p.type) ?? 0, b = shut.filter((q) => q.type === p.type)[k]; used.set(p.type, k + 1); if (b) this.one({ ...p, x: b.x, y: b.y, r: 0 }, h.z + 0.1, dt); continue; } if (p.low < 0.02 || p.hid || this.low) continue; this.one(p, h.z + 0.1 + (1 - p.low) * 6, dt); continue; }
      if (this.peek && p.low > 0.98) { /* until it comes out, each stands behind its own door */ const X = p.x, Y = p.y, R = p.r; if (p.st === 'hangar' && sp.lifts[0].door === undefined) { if (this.rows > 1) { const i = bay++; p.x = sp.lifts[0].x + Math.floor(i / this.rows) * h.step; p.y = ((i % this.rows) - (this.rows - 1) / 2) * 3.9; } } else if (sp.lifts[0].door !== undefined) { const k = d.planes.indexOf(p), i = p.lift >= 0 ? p.lift : k; if (i >= sp.lifts.length || (p.lift < 0 && d.planes.some((o) => o !== p && o.lift === i && o.low > 0.02))) continue; const q = seat(sp, i, p.type), b = foot(p.type, true).b, a = SHEDS[this.c.id].door! + 0.4 - Math.min(...b.map(([x, k]) => x - k)); p.x = Math.max(q.x, a); p.y = q.y; p.r = q.r; } this.one(p, h.z + 0.02, dt); p.x = X; p.y = Y; p.r = R; continue; }
      const w = this.wells[p.lift]; if (p.low > 0.98 && !(this.stocked && this.hall?.visible ? p.st !== 'hangar' || (!p.hid && !sp.lifts.some((l) => meets(foot(p.type, true), p.x, p.y, p.r, box(l.l / 2, l.w / 2), l.x, l.y, 0, 0.3)) && this.wells.some((o) => Math.abs((o.cut[0].x + o.cut[1].x) / 2 - p.x) < 17)) : w && (w.open > 0.02 || overSide(sp, sp.lifts[p.lift])) && (p.st !== 'hangar' || !w.plate) && Math.abs((w.cut[0].x + w.cut[1].x) / 2 - p.x) < 22)) continue; this.one(p, sp.z + 0.02 - dipAt(sp, p.x) - p.low * (w?.depth ?? sp.z - h.z), dt);
    }
    this.board(d, sp.z + 0.02); this.watch?.pose(d, dt, this.hangar); if (this.watch) this.watch.root.visible = !(this.hangar && this.low); if (!this.hangar) this.gear(d, sp.z + 0.02, dt); if (this.steam) this.steam.done(); if (this.flame) { this.flame.count = this.burn; this.flame.visible = this.burn > 0; this.flame.instanceMatrix.needsUpdate = true; } if (this.rotor.size > d.planes.length + 8) for (const k of this.rotor.keys()) if (!d.planes.some((p) => p.id === k)) this.rotor.delete(k);
    for (const b of this.batches.values()) { b.m.count = b.n; b.m.visible = b.n > 0; b.m.instanceMatrix.needsUpdate = true; b.m.instanceColor!.needsUpdate = true; }
  }
  private men: THREE.InstancedMesh | null = null;
  /** Troops on their way from the island to the helicopters. */
  private board(d: Deck, z: number) {
    const l = this.hangar ? [] : d.planes.filter((p) => p.stick && p.low < 0.5 && (p.st === 'spread' || p.st === 'ready')); if (this.men) this.men.count = 0; if (!l.length) return;
    if (!this.men) { this.men = new THREE.InstancedMesh(soldier().build(), new THREE.MeshLambertMaterial({ color: 0xffffff }), 200); this.men.castShadow = true; this.men.frustumCulled = false; this.root.add(this.men); }
    const m = this.men, o = this.o; let n = 0; for (const p of l) for (let i = 0; i < p.stick!.n && n < 200; i++) { const q = walks(p.stick!, i, d.now); if (!q) continue; o.position.set(q.x, q.y, z - dipAt(d.spec, q.x)); o.rotation.set(0, 0.06, q.r); o.scale.setScalar(1.05); o.updateMatrix(); m.setMatrixAt(n, o.matrix); const c = 0.85 + ((i * 7) % 5) * 0.07; m.setColorAt(n++, this.col.setRGB(0.62 * c, 0.6 * c, 0.36 * c)); } o.scale.setScalar(1); m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }
  dispose() { this.skin.dispose(); if (this.men) { this.men.geometry.dispose(); (this.men.material as THREE.Material).dispose(); } this.hall?.children.forEach((q) => (q as THREE.Mesh).geometry.dispose()); for (const w of this.wells) w.plate?.geometry.dispose(); for (const b of this.batches.values()) b.m.dispose(); this.room?.geometry.dispose(); this.under?.geometry.dispose(); this.leaves?.dispose(); this.steam?.dispose(); this.flame?.geometry.dispose(); }
}
