import * as THREE from 'three';
import { climb, height } from '../sim/salvo.ts';
import type { Charge, Ship, World } from '../sim/world.ts';
import { drawZ } from './airlayer.ts';
import { PK } from './particles.ts';
import { planeMaterial } from './planes.ts';
import { roundModel } from './rounds.ts';
import type { View } from './view.ts';

const MAX = 160;
/** Rounds that a rocket motor drives, not a mortar or a spigot. */
export const isRocket = (id: string) => /^(rbu|fqf|bofors375|alfa|mousetrap)/.test(id);
/** Seconds the motor of such a rocket burns. */
export const BURN = 1.6;

/** Anti-submarine rockets, mortar bombs and thrown depth charges in the air. */
export class SalvoLayer {
  private v: View; private map = new Map<string, THREE.InstancedMesh>(); private mat = planeMaterial(); private o = new THREE.Object3D(); private puff = new WeakMap<Charge, number>();
  constructor(v: View) { this.v = v; this.o.rotation.order = 'ZYX'; }
  clear() { for (const m of this.map.values()) m.count = 0; }
  private mesh(id: string) { let m = this.map.get(id); if (!m) { m = new THREE.InstancedMesh(roundModel(id).build(), this.mat, MAX); m.frustumCulled = false; m.castShadow = true; m.count = 0; this.v.scene.add(m); this.map.set(id, m); } return m; }
  update(w: World, seen: (s: Ship) => boolean, simDt: number) {
    const v = this.v, P = v.parts, o = this.o, near = v.mpp < 14; this.clear(); if (!near) return;
    for (const c of w.charges) {
      if (c.air <= 0 || c.wait !== undefined || !c.T || !v.onScreen(c.x, c.y, 200) || (w.ships[c.from] && !seen(w.ships[c.from]) && !w.ships.some((s) => s.side === 0 && !s.sunk && Math.hypot(s.x - c.x, s.y - c.y) < 4000))) continue;
      const m = this.mesh(c.w.id); if (m.count >= MAX) continue; const t = c.T - c.air, x = c.x + c.vx * v.lag, y = c.y + c.vy * v.lag, sp = Math.hypot(c.vx, c.vy), hot = isRocket(c.w.id), z = drawZ(height(c));
      // Seen from far up a rocket is thinner than a pixel, so it is drawn larger, the more so the farther off.
      const l = hot ? 1.8 : 1.1, k = Math.max(1, (v.mpp * (hot ? 9 : 4)) / l), f = Math.max(1, (v.mpp * 2.2) / 0.24); o.position.set(x - v.x, y - v.y, z); o.rotation.set(0, -Math.atan2(climb(c), Math.max(8, sp)) * 0.8, Math.atan2(c.vy, c.vx)); o.scale.set(k, Math.min(f, k), Math.min(f, k)); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix);
      if (simDt <= 0 || !hot) continue; const n = (this.puff.get(c) ?? 0) + sp * simDt, gap = Math.max(4, v.mpp * 5); let d = n; const s = Math.max(0.9, v.mpp * 1.3), lit = t < BURN;
      while (d > gap) { d -= gap; const b = d / Math.max(1, sp); P.add(PK.SMOKE, x - c.vx * b, y - c.vy * b, s * 0.5, s * (lit ? 3.6 : 1.8), lit ? 4 + Math.random() * 3 : 1.4, [0.86, 0.86, 0.85], lit ? 0.42 : 0.17, { drag: 0.8 }); } this.puff.set(c, d);
      if (lit) { const b = Math.max(1.2, v.mpp * 2.6); P.add(PK.FLASH, x - c.vx / Math.max(1, sp) * 1.4, y - c.vy / Math.max(1, sp) * 1.4, b, b * 1.2, 0.07, [1, 0.72, 0.36], 0.95); }
    }
    for (const m of this.map.values()) m.instanceMatrix.needsUpdate = true;
  }
}
