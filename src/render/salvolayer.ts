import * as THREE from 'three';
import { climb, height } from '../sim/salvo.ts';
import type { Charge, Shell, Ship, World } from '../sim/world.ts';
import { drawZ } from './airlayer.ts';
import { PK } from './particles.ts';
import { planeMaterial } from './planes.ts';
import { roundModel } from './rounds.ts';
import type { View } from './view.ts';

const MAX = 160;
/** Rounds that a rocket motor drives, not a mortar or a spigot. */
export const isRocket = (id: string) => /^(lcrocket|ukup|bm14|jprocket|rbu|fqf|bofors375|alfa|mousetrap)/.test(id);
/** Seconds the motor of such a rocket burns. */
export const BURN = 1.6;

/** Anti-submarine rockets, mortar bombs and thrown depth charges in the air. */
export class SalvoLayer {
  private v: View; private map = new Map<string, THREE.InstancedMesh>(); private mat = planeMaterial(); private o = new THREE.Object3D(); private puff = new WeakMap<Charge, number>(); private puffs = new WeakMap<Shell, number>();
  constructor(v: View) { this.v = v; this.o.rotation.order = 'ZYX'; }
  clear() { for (const m of this.map.values()) m.count = 0; }
  private mesh(id: string) { let m = this.map.get(id); if (!m) { m = new THREE.InstancedMesh(roundModel(id).build(), this.mat, MAX); m.frustumCulled = false; m.castShadow = true; m.count = 0; this.v.scene.add(m); this.map.set(id, m); } return m; }
  /** Flame and smoke blown out behind the rails. */
  private away(x: number, y: number, dx: number, dy: number) { const P = this.v.parts, R = Math.random; P.add(PK.FLASH, x, y, 2.4, 5, 0.14, [1, 0.7, 0.35], 0.9); for (let i = 0; i < 3; i++) { const q = 5 + R() * 13, a = (R() - 0.5) * 5; P.add(PK.SMOKE, x, y, 0.8, 3 + R() * 3.4, 2.6 + R() * 3, [0.82, 0.81, 0.79], 0.36, { vx: -dx * q - dy * a, vy: -dy * q + dx * a, drag: 1.4 }); } }
  update(w: World, seen: (s: Ship) => boolean, simDt: number) {
    const v = this.v, P = v.parts, o = this.o, near = v.mpp < 14; this.clear(); if (!near) return;
    for (const c of w.charges) {
      if (c.air <= 0 || c.wait !== undefined || !c.T || !v.onScreen(c.x, c.y, 200) || (w.ships[c.from] && !seen(w.ships[c.from]) && !w.ships.some((s) => s.side === 0 && !s.sunk && Math.hypot(s.x - c.x, s.y - c.y) < 4000))) continue;
      const m = this.mesh(c.w.id); if (m.count >= MAX) continue; const t = c.T - c.air, x = c.x + c.vx * v.lag, y = c.y + c.vy * v.lag, sp = Math.hypot(c.vx, c.vy), hot = isRocket(c.w.id), z = drawZ(height(c));
      // Seen from far up a rocket is thinner than a pixel, so it is drawn larger, the more so the farther off.
      const l = hot ? 1.8 : 1.1, k = Math.max(1, (v.mpp * (hot ? 9 : 4)) / l), f = Math.max(1, (v.mpp * 2.2) / 0.24); o.position.set(x - v.x, y - v.y, z); o.rotation.set(0, -Math.atan2(climb(c), Math.max(8, sp)) * 0.8, Math.atan2(c.vy, c.vx)); o.scale.set(k, Math.min(f, k), Math.min(f, k)); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix);
      if (simDt <= 0 || !hot) continue; const n = (this.puff.get(c) ?? 0) + sp * simDt, gap = Math.max(4, v.mpp * 5); let d = n; const s = Math.max(0.9, v.mpp * 1.3), lit = t < BURN;
      while (d > gap) { d -= gap; const b = d / Math.max(1, sp); P.add(PK.SMOKE, x - c.vx * b, y - c.vy * b, s * 0.5, s * (lit ? 3.6 : 1.8), lit ? 4 + Math.random() * 3 : 1.4, [0.86, 0.86, 0.85], lit ? 0.42 : 0.17, { drag: 0.8, z }); } this.puff.set(c, d);
      if (lit) { const b = Math.max(1.2, v.mpp * 2.6); P.add(PK.FLASH, x - c.vx / Math.max(1, sp) * 1.4, y - c.vy / Math.max(1, sp) * 1.4, b, b * 1.2, 0.07, [1, 0.72, 0.36], 0.95); }
    }
    // Rockets for the shore and against ships: the same, from the launcher's rails to where the shell of a gun would fall.
    for (const p of w.shells) {
      if (!p.gun.rocket || w.t < p.t0) continue; const T = p.t1 - p.t0, t = w.t + v.lag - p.t0, u = Math.min(1, t / T), x = p.x0 + (p.x1 - p.x0) * u, y = p.y0 + (p.y1 - p.y0) * u; if (!v.onScreen(x, y, 200)) continue;
      const m = this.mesh(p.gun.id); if (m.count >= MAX) continue; const vx = (p.x1 - p.x0) / T, vy = (p.y1 - p.y0) / T, sp = Math.hypot(vx, vy), l = 1.2, k = Math.max(1, (v.mpp * 8) / l), f = Math.max(1, (v.mpp * 2) / p.gun.cal * 1000);
      o.position.set(x - v.x, y - v.y, drawZ(6 + 4.9 * T * T * u * (1 - u))); o.rotation.set(0, -Math.atan2(9.81 * (T / 2 - t), Math.max(8, sp)) * 0.8, Math.atan2(vy, vx)); o.scale.set(k, Math.min(f, k), Math.min(f, k)); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix);
      if (simDt <= 0) continue; const lit = t < BURN, gap = Math.max(5, v.mpp * 6), s = Math.max(0.9, v.mpp * 1.3), first = !this.puffs.has(p); let d = (this.puffs.get(p) ?? 0) + (first ? Math.min(t * sp, gap * 6) : sp * simDt); if (first) this.away(p.x0, p.y0, vx / sp, vy / sp);
      for (let n = 0; d > gap; n++) { d -= gap; if (n > 30) { d = 0; break; } if (!lit) continue; const b = d / Math.max(1, sp); P.add(PK.SMOKE, x - vx * b, y - vy * b, s * 0.5, s * 3.4, 3 + Math.random() * 3, [0.86, 0.86, 0.85], 0.38, { drag: 0.8, z: o.position.z }); } this.puffs.set(p, d);
      if (lit) { const b = Math.max(1.2, v.mpp * 2.6); P.add(PK.FLASH, x - (vx / sp) * 1.2, y - (vy / sp) * 1.2, b, b * 1.2, 0.07, [1, 0.72, 0.36], 0.95); }
    }
    for (const m of this.map.values()) m.instanceMatrix.needsUpdate = true;
  }
}
