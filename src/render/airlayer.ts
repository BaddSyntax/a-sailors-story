import * as THREE from 'three';
import type { World } from '../sim/world.ts';
import type { AirObj, MslRun } from '../sim/missiles.ts';
import type { Plane } from '../sim/air.ts';
import { missileModel, plane, planeMaterial } from './planes.ts';
import { wearing } from './airmarks.ts';
import { Movers } from './movers.ts';
import { PK } from './particles.ts';
import type { View } from './view.ts';

interface AV { g: THREE.Group; mv: Movers | null; x: number; y: number; seen: number; bank: number; bare?: boolean; /** booster gone, wings out */ clean?: boolean; hdg: number }
/** Picture height: true altitude squeezed so that shadows still say how high something is. */
export const drawZ = (z: number) => 6 + 150 * (1 - Math.exp(-z / 1800)) + Math.min(z, 30) * 0.4;

/** Aircraft and missiles, their shadows and trails. */
export class AirLayer {
  v: View; map = new Map<number, AV>(); geo = new Map<string, THREE.BufferGeometry>(); mat = planeMaterial();
  constructor(v: View) { this.v = v; }
  private build(id: string, f: () => { build(): THREE.BufferGeometry } | null) { let g = this.geo.get(id); if (!g) { const q = f(); if (!q) return null; g = q.build(); this.geo.set(id, g); } return g; }
  clear() { for (const a of this.map.values()) this.v.scene.remove(a.g); this.map.clear(); }
  update(w: World, seen: (o: AirObj) => boolean, simDt: number) {
    const v = this.v, P = v.parts, near = v.mpp < 1.6, stamp = v.time;
    const each = (o: AirObj, id: string, len: number, skin = id) => {
      const vis = seen(o) && v.onScreen(o.x, o.y, 300); let a = this.map.get(o.uid); if (!vis) { if (a) { a.g.visible = false; a.seen = stamp; a.x = o.x; a.y = o.y; } return; }
      if (!a) { const g = new THREE.Group(), pl = o.kind === 'plane', bg = pl ? this.build(skin, () => plane(skin, 'flying')) : this.build('m' + id, () => { return missileModel((o as MslRun).w.id, 'boost'); }), m = new THREE.Mesh(bg!, this.mat); m.castShadow = true; g.add(m); const mv = pl ? new Movers(id, g, this.mat) : null; v.scene.add(g); a = { g, mv, x: o.x, y: o.y, seen: stamp, bank: 0, hdg: o.hdg }; this.map.set(o.uid, a); }
      if (o.kind === 'msl' && !a.clean && (o as MslRun).t > 4) { a.clean = true; (a.g.children[0] as THREE.Mesh).geometry = this.build('c' + id, () => missileModel(id, 'cruise'))!; }
      a.seen = stamp; const show = len / v.mpp > 3; a.g.visible = show; const z = o.kind === 'plane' && w.strip && (o as Plane).flight.strip && o.z < 60 ? 1.5 + ((drawZ(60) - 1.5) * o.z) / 60 : drawZ(o.z);
      if (show) { let dh = o.hdg - a.hdg; while (dh > Math.PI) dh -= 6.2832; while (dh < -Math.PI) dh += 6.2832; if (simDt > 0) a.bank += (Math.max(-1.1, Math.min(1.1, (dh / simDt) * o.v * 0.075)) - a.bank) * Math.min(1, simDt * 3); a.g.position.set(o.x + Math.sin(o.hdg) * o.v * v.lag - v.x, o.y + Math.cos(o.hdg) * o.v * v.lag - v.y, z); a.g.rotation.set(0, 0, 0); a.g.rotation.order = 'ZYX'; a.g.rotation.z = Math.PI / 2 - o.hdg; a.g.rotation.x = o.kind === 'plane' ? a.bank : 0; a.g.rotation.y = -Math.atan2(o.vz, Math.max(30, o.v)) * 0.8; a.mv?.turn(simDt); }
      a.hdg = o.hdg; const mv = Math.hypot(o.x - a.x, o.y - a.y);
      if (simDt > 0 && mv > 0.5) {
        if (o.kind === 'msl') { const m = o as MslRun, boost = m.t < 4 || m.air || m.w.speed > 500, gap = Math.max(boost ? 5 : 9, v.mpp * 7), n = Math.min(14, Math.floor(mv / gap)); if (v.mpp < 30 && mv < 4000) for (let i = 0; i <= n; i++) { const f = (i + Math.random()) / (n + 1), x = a.x + (o.x - a.x) * f, y = a.y + (o.y - a.y) * f, s = Math.max(boost ? 2.2 : 0.8, v.mpp * 1.6); P.add(PK.SMOKE, x, y, s * 0.5, s * (boost ? 4.5 : 2.2), boost ? 9 + Math.random() * 8 : 1.8, [0.86, 0.86, 0.85], boost ? 0.42 : 0.16, { drag: 0.6 }); } if (boost) { const b = Math.max(1.6, v.mpp * 2.5); P.add(PK.FLASH, o.x - Math.sin(o.hdg) * m.w.len * 0.6, o.y - Math.cos(o.hdg) * m.w.len * 0.6, b, b * 1.2, 0.06, [1, 0.7, 0.35], 0.9); } a.x = o.x; a.y = o.y; }
        else { const p = o as Plane; if (near && p.hp < p.type.hp * 0.75) P.add(PK.SMOKE, o.x, o.y, 1.2, 7, 7, [0.1, 0.1, 0.1], 0.5); if (near && p.dip) P.add(PK.RING, o.x + (Math.random() - 0.5) * 4, o.y + (Math.random() - 0.5) * 4, 3, 13, 1, [0.8, 0.88, 0.9], 0.18); a.x = o.x; a.y = o.y; }
      }
    };
    for (const p of w.planes) if (p.bolt === undefined) { /* the Ohka is gone from under its bomber */ const gone = p.type.id === 'g4m2e' && !p.stores.some((q) => q.n > 0), a = gone ? this.map.get(p.uid) : undefined; if (a && !a.bare) { v.scene.remove(a.g); this.map.delete(p.uid); } const home = p.flight.flag ?? w.ships[p.flight.home]?.cls, id = gone ? 'betty' : p.type.id; each(p, id, p.type.len, wearing(id, p.type.nation, home?.nation, home?.year)); const b = gone ? this.map.get(p.uid) : undefined; if (b) b.bare = true; } for (const m of w.missiles) each(m, m.w.id, m.w.len);
    for (const [id, a] of this.map) if (a.seen !== stamp) { v.scene.remove(a.g); this.map.delete(id); }
  }
}
