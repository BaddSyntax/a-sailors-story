import * as THREE from 'three';
import type { World, Ship } from '../sim/world.ts';
import { towKind } from '../sim/ew.ts';
import { PK } from './particles.ts';
import type { View } from './view.ts';

/** Metres of line astern: a towed array far behind the noise of the screws, a sonar body closer in. */
export const LINE = { array: 900, fish: 260, dip: 0 } as const;
const N = 96, STEP = 12;
interface SV { m: THREE.Mesh; pos: Float32Array; col: Float32Array; trail: [number, number][]; seen: number; ring: number }

/** What ships and submarines trail behind them to listen with: the line follows the track the ship has made. */
export class StreamLayer {
  private v: View; private map = new Map<number, SV>(); private mat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, depthTest: false });
  constructor(v: View) { this.v = v; }
  clear() { for (const s of this.map.values()) { this.v.scene.remove(s.m); s.m.geometry.dispose(); } this.map.clear(); }
  private make(): SV {
    const g = new THREE.BufferGeometry(), pos = new Float32Array(N * 6), col = new Float32Array(N * 8), ix: number[] = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2, a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 4)); g.setIndex(ix); const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; m.renderOrder = 3; this.v.scene.add(m); return { m, pos, col, trail: [], seen: 0, ring: 0 };
  }
  update(w: World, seen: (s: Ship) => boolean, simDt: number) {
    const v = this.v;
    for (const s of w.ships) {
      const q = s.cls.tow; if (!q) continue; const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), x0 = s.x - sn * s.cls.L * 0.495, y0 = s.y - cs * s.cls.L * 0.495; let e = this.map.get(s.id); if (!e) { e = this.make(); this.map.set(s.id, e); }
      const t = e.trail, h = t[0]; if (!h || Math.hypot(h[0] - x0, h[1] - y0) > 400) { t.length = 0; for (let i = 0; i < 90; i++) t.push([x0 - sn * i * STEP, y0 - cs * i * STEP]); } else if (Math.hypot(h[0] - x0, h[1] - y0) > STEP) { t.unshift([x0, y0]); if (t.length > 90) t.pop(); }
      const kind = towKind(q.name), show = s.tow > 0.02 && !s.sunk && !s.out && v.mpp < 5 && seen(s) && s.depth < 60 && v.onScreen(s.x, s.y, 1000); e.m.visible = show && kind !== 'dip'; if (!show) continue; const P = v.parts;
      if (kind === 'dip') { if (s.tow > 0.9 && simDt > 0 && (e.ring += simDt) > 1.4) { e.ring = 0; P.add(PK.RING, x0 - sn * 1.5, y0 - cs * 1.5, 1, 9, 2.2, [0.85, 0.93, 0.95], 0.35); } continue; }
      // Walk back along the track, laying down a ribbon that fades as the line sinks.
      const len = LINE[kind] * s.tow, step = len / (N - 1), X = x0 + sn * s.spd * v.lag, Y = y0 + cs * s.spd * v.lag; let px = X, py = Y, j = 0, dx = -sn, dy = -cs;
      for (let i = 0; i < N; i++) {
        const f = i / (N - 1), far = f * len, body = kind === 'array' ? f > 0.72 : f > 0.975, wd = Math.max(kind === 'fish' && body ? 0.9 : body ? 0.3 : 0.1, v.mpp * (body ? 1.3 : 0.75)), a = Math.max(0.38, 0.95 - far / (kind === 'fish' ? 340 : 700)) * (body ? 1.15 : 1);
        e.pos.set([px - v.x - dy * wd, py - v.y + dx * wd, 0.4, px - v.x + dy * wd, py - v.y - dx * wd, 0.4], i * 6); const c = body ? (kind === 'fish' ? [0.85, 0.78, 0.6] : [0.34, 0.4, 0.42]) : [0.05, 0.07, 0.08]; e.col.set([c[0], c[1], c[2], a, c[0], c[1], c[2], a], i * 8);
        let left = step; while (left > 1e-3 && j < t.length) { const d = Math.hypot(t[j][0] - px, t[j][1] - py); if (d < 0.01 || (t[j][0] - px) * dx + (t[j][1] - py) * dy < 0 && j < 2) { j++; continue; } const k = Math.min(1, left / d); dx = (t[j][0] - px) / d; dy = (t[j][1] - py) / d; px += dx * d * k; py += dy * d * k; left -= d * k; if (k >= 1) j++; }
      }
      e.m.geometry.attributes.position.needsUpdate = e.m.geometry.attributes.color.needsUpdate = true;
      if (simDt > 0 && s.depth < 3 && v.mpp < 1 && Math.random() < 0.3 && s.spd > 1) P.add(PK.FOAM, X - sn * 14, Y - cs * 14, 0.4, 1.6, 2.5, [0.8, 0.88, 0.9], 0.5);
    }
  }
}
