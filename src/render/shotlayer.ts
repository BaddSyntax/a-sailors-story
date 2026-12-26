import * as THREE from 'three';
import type { World } from '../sim/world.ts';
import type { View } from './view.ts';
import { shellAt, tracerZ } from './flight.ts';
import { planeMaterial } from './planes.ts';
import { roundModel } from './rounds.ts';

const SHELLS = 400, LINES = 900, FISH = 60, UP = new THREE.Vector3(1, 0, 0);

/** Shells, tracer and torpedoes as solid things. From overhead these are strokes on the plot, so this shows only in the 3D views. */
export class ShotLayer {
  private v: View; private shells: THREE.InstancedMesh | null = null; private lines!: THREE.InstancedMesh; private fish = new Map<string, THREE.InstancedMesh>(); private mat = planeMaterial(); private o = new THREE.Object3D(); private d = new THREE.Vector3(); private c = new THREE.Color();
  constructor(v: View) { this.v = v; }
  private make() {
    const pts = [[0, -0.5], [0.42, -0.5], [0.5, -0.4], [0.5, 0.05], [0.4, 0.28], [0.2, 0.44], [0, 0.5]].map(([r, z]) => new THREE.Vector2(r, z)), g = new THREE.LatheGeometry(pts, 14).rotateZ(-Math.PI / 2), s = (this.shells = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0x6d6a62, roughness: 0.45, metalness: 0.4, emissive: 0xffb060, emissiveIntensity: 0.07 }), SHELLS));
    this.lines = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }), LINES); for (const m of [s, this.lines]) { m.frustumCulled = false; m.count = 0; this.v.scene.add(m); }
  }
  clear() { if (this.shells) { this.shells.count = this.lines.count = 0; } for (const m of this.fish.values()) m.count = 0; }
  private lay(m: THREE.InstancedMesh, x: number, y: number, z: number, dx: number, dy: number, dz: number, l: number, w: number) { const o = this.o; o.position.set(x - this.v.x, y - this.v.y, z); o.quaternion.setFromUnitVectors(UP, this.d.set(dx, dy, dz).normalize()); o.scale.set(l, w, w); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix); }
  update(w: World, on: boolean, mine: (from: number) => boolean) {
    this.clear(); if (!on) return; const v = this.v; if (!this.shells) this.make(); const S = this.shells!, L = this.lines;
    for (const p of w.shells) {
      const t = w.t + v.lag - p.t0; if (t < 0 || p.gun.rocket || S.count >= SHELLS) continue; const q = shellAt(p, t); if (!v.onScreen(q.x, q.y, 50)) continue; const px = v.scaleAt(q.x, q.y, q.z), cal = p.gun.cal / 1000, b = Math.max(cal, px * (cal > 0.2 ? 2.4 : 1.5)); if (p.gun.bolt) { if (L.count < LINES) { this.lay(L, q.x, q.y, q.z, q.vx, q.vy, q.vz, Math.max(26, b * 9), b * 1.6); L.setColorAt(L.count - 1, this.c.setRGB(...p.gun.bolt)); } continue; }
      this.lay(S, q.x, q.y, q.z, q.vx, q.vy, q.vz, Math.max(cal * 3.6, b * 3), b);
      if (px > cal * 0.4 && L.count < LINES) { const sp = Math.hypot(q.vx, q.vy, q.vz) || 1, l = Math.min(sp * 0.06, 40); this.lay(L, q.x - (q.vx / sp) * l * 0.5, q.y - (q.vy / sp) * l * 0.5, q.z - (q.vz / sp) * l * 0.5, q.vx, q.vy, q.vz, l, b * 0.6); L.setColorAt(L.count - 1, this.c.setRGB(0.9, 0.5, 0.2)); }
    }
    for (const p of w.tracers) {
      const T = p.t1 - p.t0, u = (w.t + v.lag - p.t0) / T; if (u < 0 || u > 1 || L.count >= LINES) continue; const beam = p.cal === 1, a = beam ? 0 : Math.max(0, u - (p.cal < 60 ? 0.1 : 0.03)), b = beam ? 1 : u, f = (k: number) => [p.x0 + (p.x1 - p.x0) * k, p.y0 + (p.y1 - p.y0) * k, tracerZ(p, k)], A = f(a), B = f(b), x = (A[0] + B[0]) / 2, y = (A[1] + B[1]) / 2, z = (A[2] + B[2]) / 2; if (!v.onScreen(x, y, 300)) continue;
      const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], l = Math.hypot(dx, dy, dz); if (l < 0.01) continue; this.lay(L, x, y, z, dx, dy, dz, l, Math.max(p.cal / 1000, v.scaleAt(x, y, z) * (beam ? 1.6 : 1.3))); L.setColorAt(L.count - 1, beam ? this.c.setRGB(0.5, 1.4, 1.8) : p.cal < 60 ? this.c.setRGB(2.4, 1.1, 0.35) : this.c.setRGB(1.6, 1.2, 0.7));
    }
    for (const p of w.torps) {
      if (p.aliveT < 0 || !mine(p.from) && p.depth > 12 || !v.onScreen(p.x, p.y, 50)) continue; let m = this.fish.get(p.w.id); if (!m) { m = new THREE.InstancedMesh(roundModel(p.w.id).build(), this.mat, FISH); m.frustumCulled = false; m.count = 0; v.scene.add(m); this.fish.set(p.w.id, m); }
      if (m.count < FISH) { const s = Math.sin(p.hdg), c = Math.cos(p.hdg), k = p.w.speed * 0.5144 * v.lag; this.lay(m, p.x + s * k, p.y + c * k, -Math.min(p.depth, 6), s, c, 0, 1, 1); m.instanceMatrix.needsUpdate = true; }
    }
    S.instanceMatrix.needsUpdate = L.instanceMatrix.needsUpdate = true; if (L.instanceColor) L.instanceColor.needsUpdate = true;
  }
}
