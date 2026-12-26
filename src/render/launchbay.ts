import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { V3 } from './geo.ts';
import type { Deck, DeckSpec, Rail } from '../sim/deck.ts';
import { railFloor } from '../sim/deck.ts';

/* Launchers let into the horns of a carrier: the small plates that lie over the trough and fall in for a launch, and the closed bay behind it as it looks with the deck lifted off. */
const ROWS = 26, ACROSS = 4, T0 = 0.015, T1 = 0.966;
/** The upper side of the horn at a share of its length. */
const topOf = (q: Rail, t: number) => q.z - q.drop * Math.max(0, t) ** 1.8;
/** One plate a metre square, with a rib along its middle. The origin is its own middle. */
function leaf(): THREE.BufferGeometry { const g = new Geo(), c = hex(0x9aa4ad); g.box(0, 0, -0.06, 0.965, 0.97, 0.06, shade(c, 0.7), c, K.STEEL); g.box(0, 0, 0, 0.18, 0.9, 0.035, shade(c, 0.8), shade(c, 0.62), K.STEEL); return g.build(); }
/** The plates of every such launcher of a ship. They fall in one after another from the root to the tip, tumbling, and lie flat on the floor of the trough. */
export class Leaves {
  m: THREE.InstancedMesh; private o = new THREE.Object3D(); private was = '';
  constructor(s: DeckSpec, mat: THREE.Material) { const n = s.rails!.filter((q) => q.sunk).length * ROWS * ACROSS; this.o.rotation.order = 'ZYX'; this.m = new THREE.InstancedMesh(leaf(), mat, n); this.m.frustumCulled = false; this.m.castShadow = this.m.receiveShadow = true; const c = new THREE.Color(); for (let i = 0; i < n; i++) this.m.setColorAt(i, c.setScalar(0.86 + ((i * 7919) % 13) * 0.02)); }
  pose(d: Deck, z: number) {
    const key = d.rails.map((e) => e.open.toFixed(3)).join(); if (key === this.was) return; this.was = key; const o = this.o; let n = 0;
    d.spec.rails!.forEach((q, i) => {
      const k = q.sunk; if (!k) return; const C = Math.cos(q.r), N = Math.sin(q.r), e = d.rails[i].open, dt = (T1 - T0) / ROWS;
      for (let a = 0; a < ROWS; a++) { const t = T0 + dt * (a + 0.5), w = k.w0 + (k.w1 - k.w0) * t, len = dt * q.l, slope = Math.atan2(topOf(q, t - dt / 2) - topOf(q, t + dt / 2), len), low = Math.atan2(railFloor(q, (t - dt / 2) * q.l) - railFloor(q, (t + dt / 2) * q.l), len);
        for (let b = 0; b < ACROSS; b++) { const f = Math.max(0, Math.min(1, e * 2.2 - t - ((a * 3 + b * 5) % 7) * 0.03)), g = f * f, v = -w + ((b + 0.5) / ACROSS) * w * 2, u = t * q.l; o.position.set(q.x + C * u - N * v, q.y + N * u + C * v, z + (topOf(q, t) + 0.05) * (1 - g) + (railFloor(q, u) + 0.12) * g); o.rotation.set(Math.sin(f * Math.PI) * (b < ACROSS / 2 ? 0.7 : -0.7), slope * (1 - g) + low * g + Math.sin(f * Math.PI) * 0.8, q.r); o.scale.set(len / Math.max(0.6, Math.cos(slope * (1 - g) + low * g)), (w * 2) / ACROSS, 1); o.updateMatrix(); this.m.setMatrixAt(n++, o.matrix); } }
    }); this.m.instanceMatrix.needsUpdate = true;
  }
  dispose() { this.m.geometry.dispose(); this.m.dispose(); }
}
/** The closed bays with their roofs off: floor, walls, a place for each, the lift by the horn, and the trough that leads out. */
export function bayGeo(s: DeckSpec): Geo {
  const g = new Geo(), floor = hex(0x8b979b), wall = hex(0x8a959c), yel = hex(0xb49a3a), H = 4.4;
  s.rails?.forEach((q, i) => {
    if (!q.beds) return; const C = Math.cos(q.r), N = Math.sin(q.r), z = s.z + railFloor(q, 0), at = (u: number, v: number): [number, number] => [q.x + C * u - N * v, q.y + N * u + C * v], l = q.beds.map((b) => (b.x - q.x) * C + (b.y - q.y) * N), a = Math.min(...l) - 12, w = Math.max(...q.beds.map((b) => Math.abs((b.y - q.y) * C - (b.x - q.x) * N))) + 5.4, b = Math.max(...l) + 11.4;
    const slab = (u0: number, u1: number, v: number, half: number, zz: number, h: number, c: V3, top = c, k: number = K.CANVAS) => { const [x, y] = at((u0 + u1) / 2, v); g.box(x, y, zz, u1 - u0, half * 2, h, c, top, k, q.r); };
    slab(a, b, 0, w, z - 0.4, 0.4, shade(floor, 0.7), floor); slab(b, -1, 0, 6.2, z - 0.4, 0.4, shade(floor, 0.7), floor); for (const e of [1, -1]) { slab(a, b, e * (w + 0.2), 0.2, z - 0.4, H, wall, shade(wall, 1.1), K.STEEL); slab(b, -1, e * 6.4, 0.2, z - 0.4, H, wall, shade(wall, 1.1), K.STEEL); slab(b - 0.4, b, (e * (w + 6.2)) / 2, (w - 6.2) / 2, z - 0.4, H, wall, shade(wall, 1.1), K.STEEL); } slab(a - 0.4, a, 0, w + 0.4, z - 0.4, H, wall, shade(wall, 1.1), K.STEEL);
    for (const p of q.beds) for (const e of [1, -1]) { const u = (p.x - q.x) * C + (p.y - q.y) * N, v = (p.y - q.y) * C - (p.x - q.x) * N; slab(u - 10.5, u + 10.5, v + e * 4.85, 0.08, z, 0.03, yel); }
    for (const e of s.lifts) if (e.bay === i) { for (const k of [1, -1]) { g.box(e.x, e.y + (k * e.w) / 2, z, e.l, 0.3, 0.05, yel, yel, K.CANVAS); g.box(e.x + (k * e.l) / 2, e.y, z, 0.3, e.w, 0.05, yel, yel, K.CANVAS); } }
    const n = 14; for (let j = 0; j < n; j++) { const u0 = -1 + ((q.l + 1) * j) / n, u1 = -1 + ((q.l + 1) * (j + 1)) / n, P = (u: number, v: number, up = 0): V3 => { const [x, y] = at(u, v); return [x, y, s.z + railFloor(q, u) + up]; }, W = q.sunk?.w0 ?? 5; g.quad(P(u0, -W), P(u1, -W), P(u1, W), P(u0, W), shade(floor, 0.85), K.CANVAS); g.quad(P(u0, W), P(u1, W), P(u1, -W), P(u0, -W), shade(floor, 0.6), K.STEEL); for (const e of [1, -1]) { const A = P(u0, e * W), B = P(u1, e * W), D = P(u1, e * W, 1), E = P(u0, e * W, 1); g.quad(A, B, D, E, wall, K.STEEL); g.quad(E, D, B, A, wall, K.STEEL); } }
  }); return g;
}
