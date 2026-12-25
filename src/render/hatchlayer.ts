import * as THREE from 'three';
import type { ShipClass } from '../sim/shipdef.ts';
import { hatsOf, rimAt, type Hat } from '../sim/hatches.ts';
import { WEAPONS, type Missile } from '../sim/weapons.ts';
import { Geo, K, hex, shade, type V3 } from './geo.ts';

/* Missile hatches of submarines. Shut, they are part of the hull; one that opens gets a cover on a hinge and a dark mouth with the ends of its missiles in it. */
const DARK = hex(0x07090a), RIM = hex(0x4a5052), CAP = hex(0x8d958f), SEAL = hex(0x5b5f58), UP = new THREE.Vector3(0, 0, 1), WIDE = 1.78;
interface One { h: Hat; mi: number; i: number; n: number; a: number; to: number; g: THREE.Group | null; lid: THREE.Object3D | null; caps: THREE.Mesh[] }

/** Where the ends of `n` missiles lie in a tube of radius `r`, and how thick they are. */
export function nest(n: number, r: number, l = 0): [number, number, number][] {
  if (n <= 1) return [[0, 0, r * 0.84]]; if (l) return Array.from({ length: n }, (_, k) => [l * (1 - (2 * k + 1) / n), 0, Math.min(r * 0.8, (l / n) * 0.86)]);
  if (n === 2) return [[r * 0.46, 0, r * 0.4], [-r * 0.46, 0, r * 0.4]]; const ring = n > 6 ? n - 1 : n, R = n > 6 ? 0.64 : 0.58, c = Math.min(0.3, R * Math.sin(Math.PI / ring) * 0.92);
  return [...(n > 6 ? [[0, 0, r * c] as [number, number, number]] : []), ...Array.from({ length: ring }, (_, k): [number, number, number] => [Math.cos((k / ring) * 6.2832) * r * R, Math.sin((k / ring) * 6.2832) * r * R, r * c])];
}
export class HatchLayer {
  root = new THREE.Group(); private all: One[] = []; private hull: THREE.Mesh; private mat: THREE.Material; private paint: V3; private made: THREE.BufferGeometry[] = [];
  static fits(c: ShipClass) { return c.mounts.some((m) => hatsOf(c, m)); }
  constructor(c: ShipClass, geo: THREE.BufferGeometry, mat: THREE.Material, paint: V3) {
    this.hull = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); this.mat = mat; this.paint = paint;
    c.mounts.forEach((m, mi) => { const hs = hatsOf(c, m); hs?.forEach((h, i) => this.all.push({ h, mi, i, n: Math.max(1, Math.ceil((m.rounds ?? (WEAPONS[m.w] as Missile).rounds) / hs.length)), a: 0, to: 0, g: null, lid: null, caps: [] })); });
  }
  /** Height of whatever is uppermost on the boat. */
  private top(x: number, y: number) { const r = new THREE.Raycaster(new THREE.Vector3(x, y, 60), new THREE.Vector3(0, 0, -1)); return r.intersectObject(this.hull, false)[0]?.point.z ?? 1; }
  private build(o: One) {
    const { x, y, r, l } = o.h, e = Math.min(0.5, r * 0.5), z = this.top(x, y), nx = -(this.top(x + e, y) - this.top(x - e, y)) / (2 * e), ny = -(this.top(x, y + e) - this.top(x, y - e)) / (2 * e), flat = Math.abs(nx) > 1.2 || Math.abs(ny) > 2.5, n = flat ? UP : new THREE.Vector3(nx * 0.5, ny, 1).normalize();
    const g = (o.g = new THREE.Group()), turn = y > 0.05 ? 0 : y < -0.05 ? Math.PI : Math.PI / 2; g.position.set(x, y, z); g.quaternion.setFromUnitVectors(UP, n).multiply(new THREE.Quaternion().setFromAxisAngle(UP, turn));
    const m = new Geo(), d = new Geo(), P = shade(this.paint, 1.12), Q = shade(this.paint, 0.62);
    if (l) { m.box(0, 0, -0.3, l * 2, r * 2, 0.36, DARK); for (const s of [1, -1]) { m.box(0, s * r, -0.3, l * 2 + 0.16, 0.14, 0.42, RIM); m.box(s * l, 0, -0.3, 0.14, r * 2 + 0.16, 0.42, RIM); } d.box(0, -r, 0, l * 2.02, r * 2.02, 0.2, P); d.box(0, -r, -0.1, l * 1.86, r * 1.8, 0.1, Q); for (const s of [-0.7, 0, 0.7]) d.box(s * l, -r, -0.18, 0.12, r * 1.7, 0.1, shade(Q, 0.8)); }
    else if (o.h.cut) { /* a round mouth in a seat of the cover's own shape */ const cut = o.h.cut, edge = (k: number, dy: number): [number, number][] => Array.from({ length: 40 }, (_, i) => { const [u, v] = rimAt(cut, (i / 40) * 6.28319); return [u * r * k, v * r * k + dy]; }), H = -r * 1.08; m.prism(edge(1.06, 0), -0.3, 0.045, RIM, shade(RIM, 0.8)); m.cyl(0, 0, -0.3, 0.06, r * 0.92, r * 0.92, DARK, DARK, K.STEEL, 1, 32); m.ring(0, 0, -0.3, 0.12, r * 0.94, r * 0.06, SEAL, 32); d.prism(edge(1.02, H), 0, 0.12, P, P); d.prism(edge(0.98, H), -0.07, 0, Q, Q); d.cyl(0, H, -0.24, -0.07, r * 0.86, r * 0.86, shade(Q, 1.2), Q, K.STEEL, 1.06, 32); d.cyl(0, H, -0.3, -0.24, r * 0.5, r * 0.5, shade(Q, 0.7), shade(Q, 0.7), K.STEEL, 1, 24); }
    else { m.cyl(0, 0, -0.3, 0.05, r, r, DARK, DARK, K.STEEL, 1, 32); m.ring(0, 0, -0.3, 0.12, r * 1.06, r * 0.08, RIM, 32); d.cyl(0, -r * 1.08, 0, 0.13, r * 1.04, r * 1.04, P, P, K.STEEL, 0.97, 32); d.cyl(0, -r * 1.08, -0.16, 0, r * 0.88, r * 0.88, Q, Q, K.STEEL, 1.08, 32); d.cyl(0, -r * 1.08, -0.2, -0.16, r * 0.5, r * 0.5, shade(Q, 0.7), shade(Q, 0.7), K.STEEL, 1, 24); }
    for (const s of [-0.4, 0.4]) d.box(s * r, -0.1, -0.06, r * 0.2, 0.42, 0.14, RIM);
    const mk = (q: Geo) => { const b = q.build(); this.made.push(b); const t = new THREE.Mesh(b, this.mat); t.castShadow = t.receiveShadow = true; return t; };
    g.add(mk(m)); const lid = (o.lid = new THREE.Group()); lid.position.set(0, l ? r : r * 1.08, 0.08); lid.add(mk(d)); g.add(lid);
    for (const [cx, cy, cr] of nest(o.n, r, l)) { const c = new Geo(); c.cyl(cx, cy, 0.05, 0.1, cr, cr, SEAL, o.n > 1 ? CAP : SEAL, K.STEEL, 0.9, 24); if (o.n === 1) for (let k = 0; k < 4; k++) c.box(cx, cy, 0.1, cr * 1.8, 0.05, 0.02, CAP, CAP, K.STEEL, (k * Math.PI) / 4); const t = mk(c); o.caps.push(t); g.add(t); }
    this.root.add(g);
  }
  pose(ms: { cell?: number; open?: number; ammo?: number }[], c: ShipClass) {
    for (const o of this.all) { const s = ms[o.mi]; o.to = s.cell === o.i ? (s.open ?? 0) : 0; if (o.a <= 0 && o.to <= 0) continue; const all = c.mounts[o.mi].rounds ?? (WEAPONS[c.mounts[o.mi].w] as Missile).rounds, gone = all - (s.ammo ?? all) - o.i * o.n; o.caps.forEach((q, k) => { q.visible = k >= gone; }); }
  }
  turn(dt: number) {
    for (const o of this.all) {
      if (o.a <= 0 && o.to <= 0) { if (o.g) o.g.visible = false; continue; } if (!o.g) this.build(o);
      o.a = o.to > o.a ? Math.min(o.to, o.a + dt * 0.9) : Math.max(o.to, o.a - dt * 0.45); o.g!.visible = o.a > 0.004; const k = o.a * o.a * (3 - 2 * o.a); o.lid!.rotation.x = -k * WIDE;
    }
  }
  dispose() { for (const g of this.made) g.dispose(); (this.hull.material as THREE.Material).dispose(); this.root.removeFromParent(); }
}
