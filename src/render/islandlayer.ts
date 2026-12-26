import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { V3 } from './geo.ts';
import { OVER } from './sea.ts';
import { loneUniforms, shipMaterial } from './shipmodel.ts';
import type { ShipUniforms } from './shipmodel.ts';
import { PK } from './particles.ts';
import type { View } from './view.ts';
import { Flags } from './flagcloth.ts';
import { plane, planeMaterial } from './planes.ts';
import { wearing } from './airmarks.ts';
import { PLANES } from '../sim/planedefs.ts';
import { parked } from '../sim/airfield.ts';
import { windMs } from '../sim/weather.ts';
import { clearOf, fromShore } from '../sim/landing.ts';
import type { Zone } from '../sim/landing.ts';
import { PACE } from '../sim/boarding.ts';
import { SQUAD } from '../sim/ashore.ts';
import type { Ground, SiteKind, Squad, Work } from '../sim/ashore.ts';
import type { World } from '../sim/world.ts';

/* An island in close-up: the ground, the garrison's works, the airstrip, and every man of the landing force. */

/** Ground of an island as a grid; `d` is the distance inland from the waterline, negative at sea. */
export function isleGround(z: Zone) {
  const step = 30, half = z.w / 2 + 460, n = Math.ceil((half * 2) / step), m = Math.ceil((z.deep + 980) / step), p: number[] = [], d: number[] = [], ix: number[] = [];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const q = fromShore(z, -half + i * step, 460 - j * step); p.push(q.x - z.x, q.y - z.y, 0.04); d.push(-clearOf(z, q.x, q.y)); if (i < n && j < m) { const b = i * (m + 1) + j; ix.push(b, b + m + 1, b + 1, b + 1, b + m + 1, b + m + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('d', new THREE.Float32BufferAttribute(d, 1)); g.setIndex(ix); return g;
}
const BAG = hex(0x8d7f5c), PIT = hex(0x2a241b), CON = hex(0x8a887e), WOOD = hex(0x5c4a33), GUN = hex(0x3b4238), IRON = hex(0x22262a), ROOF = hex(0x55604a), DUST = hex(0x857657), PALE = hex(0xb9b4a4), OLIVE = hex(0x4c5238), RUB = hex(0x24262a);
const ring = (g: Geo, r: number, open = 0.5) => { g.cyl(0, 0, 0.02, 0.06, r, r, PIT, PIT, K.CANVAS, 1, 18); for (let i = 0; i < 18; i++) { const a = open + ((6.2832 - open * 2) * (i + 0.5)) / 18; for (const [h, k] of [[0, 1.02], [0.38, 1], [0.76, 0.97]]) g.box(Math.cos(a) * r * k, Math.sin(a) * r * k, h, 0.75, (r * 6.2832) / 18, 0.38, shade(BAG, 0.88 + ((i * 7) % 5) * 0.06), BAG, K.CANVAS, a); } };
const man = (g: Geo, x: number, y: number) => { g.box(x, y, 0, 0.34, 0.52, 1.3, OLIVE, OLIVE, K.CANVAS); g.cyl(x, y, 1.3, 1.62, 0.17, 0.17, OLIVE, shade(OLIVE, 0.8), K.CANVAS, 0.6, 8); };
/** The garrison's works, facing +x. */
function work(kind: SiteKind) {
  const g = new Geo(); if (kind === 'trench') {
    const p: [number, number][] = []; for (let i = 0; i <= 10; i++) p.push([i % 2 ? 2.2 : -0.6, -32 + i * 6.4]); for (let i = 0; i < 10; i++) { const [a, b] = p[i], [c, d] = p[i + 1], l = Math.hypot(c - a, d - b), r = Math.atan2(d - b, c - a), x = (a + c) / 2, y = (b + d) / 2; g.box(x, y, 0.02, l + 1.2, 1.7, 0.05, PIT, PIT, K.CANVAS, r); for (const s of [1, -1]) for (let k = 0; k < 6; k++) { const f = (k + 0.5) / 6; g.box(a + (c - a) * f + Math.sin(r) * s * 1.15, b + (d - b) * f - Math.cos(r) * s * 1.15, 0, l / 6 + 0.1, 0.75, s > 0 ? 0.75 : 0.45, shade(BAG, 0.85 + ((i + k * 3) % 5) * 0.06), BAG, K.CANVAS, r); } if (i % 2) man(g, x, y); }
  } else if (kind === 'bunker') { g.prism([[4.4, -2], [4.4, 2], [2.6, 3.8], [-3.6, 3.8], [-3.6, -3.8], [2.6, -3.8]], 0, 1.7, CON, shade(CON, 0.95), K.CANVAS, [[4, -1.8], [4, 1.8], [2.3, 3.4], [-3.4, 3.4], [-3.4, -3.4], [2.3, -3.4]]); g.prism([[4.9, -2.3], [4.9, 2.3], [2.9, 4.2], [-3.9, 4.2], [-3.9, -4.2], [2.9, -4.2]], 1.7, 2.1, CON, shade(CON, 0.8), K.CANVAS); g.box(4.1, 0, 1, 0.5, 2.8, 0.45, IRON, IRON, K.DARK); g.tube([4, 0, 1.2], [5.6, 0, 1.25], 0.07, 0.05, IRON); g.box(-4.6, 1.5, 0, 1.8, 1.5, 0.1, PIT, PIT, K.CANVAS); }
  else if (kind === 'mortar') { for (const y of [-6, 6]) { const o = new Geo(); ring(o, 2.7); o.box(-0.4, 0, 0.05, 0.9, 0.9, 0.12, IRON, IRON); o.tube([-0.4, 0, 0.1], [0.5, 0, 1.35], 0.11, 0.11, GUN, 8); o.tube([0.3, 0.45, 0.05], [0.2, 0, 1], 0.04, 0.04, GUN); o.tube([0.3, -0.45, 0.05], [0.2, 0, 1], 0.04, 0.04, GUN); man(o, -1.3, 0.7); man(o, -1, -1.1); o.box(-1.9, 0, 0, 0.6, 1, 0.45, WOOD, WOOD, K.CANVAS); g.add(o, 0, y); } }
  else if (kind === 'gun') { ring(g, 5, 0.7); for (const s of [1, -1]) { g.tube([-0.2, s * 0.75, 0.55], [-0.2, s * 1.0, 0.55], 0.55, 0.55, RUB, 12); g.tube([-0.3, s * 0.3, 0.45], [-3.6, s * 1.5, 0.15], 0.1, 0.08, GUN); } g.box(0.3, 0, 0.35, 0.09, 2.3, 1.25, GUN, GUN); g.tube([-1, 0, 1], [3.4, 0, 1.25], 0.13, 0.08, GUN, 8); g.box(-0.8, 0, 0.75, 1.1, 0.4, 0.4, GUN, GUN); man(g, -1.6, 1); man(g, -2.2, -0.9); g.box(-3.6, -2.2, 0, 1.2, 1, 0.6, WOOD, WOOD, K.CANVAS); }
  else if (kind === 'aa') { ring(g, 3.6); g.cyl(0, 0, 0, 0.7, 1.1, 1.1, GUN, GUN, K.STEEL, 0.5, 10); g.box(-0.2, 0, 0.7, 1.6, 1.3, 0.55, GUN, shade(GUN, 1.2)); for (const y of [-0.28, 0.28]) g.tube([0.3, y, 1.1], [2.5, y, 2.5], 0.07, 0.05, IRON, 6); g.box(-0.7, 0.55, 1.2, 0.5, 0.5, 0.5, OLIVE, OLIVE, K.CANVAS); man(g, -1.9, -1.2); }
  else { g.box(0, 0, 0, 17, 10, 3.4, PALE, PALE, K.CANVAS); g.prism([[-9.2, -5.8], [9.2, -5.8], [9.2, 5.8], [-9.2, 5.8]], 3.4, 5.4, ROOF, shade(ROOF, 1.12), K.SLAT, [[-8.4, -0.3], [8.4, -0.3], [8.4, 0.3], [-8.4, 0.3]]); for (const x of [-6, -2, 2, 6]) for (const s of [1, -1]) g.box(x, s * 5, 1.2, 1.5, 0.12, 1.2, IRON, IRON, K.GLASS); g.tube([-12, 6, 0], [-12, 6, 19], 0.22, 0.08, GUN, 6); for (const a of [0.5, 2.6, 4.7]) g.tube([-12, 6, 15], [-12 + Math.cos(a) * 9, 6 + Math.sin(a) * 9, 0], 0.03, 0.03, IRON, 4); for (const [x, y] of [[13, -9], [13, 0], [4, 14], [-7, -13]]) g.prism([[x - 3, y - 2.2], [x + 3, y - 2.2], [x + 3, y + 2.2], [x - 3, y + 2.2]], 0, 2.4, OLIVE, shade(OLIVE, 1.2), K.CANVAS, [[x - 3, y - 0.1], [x + 3, y - 0.1], [x + 3, y + 0.1], [x - 3, y + 0.1]]); for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.2832; if (Math.abs(a - 3.14) > 0.3) g.box(Math.cos(a) * 22, Math.sin(a) * 19, 0, 0.9, 4.6, 0.8, BAG, BAG, K.CANVAS, a); } }
  return g;
}
const TANKW = hex(0xb8bcb4), SOOT = hex(0x1c1a18), BRICK = hex(0x7d6a55);
/** Fuel tanks, sheds and the like, front towards +x. `gone`: what is left of them. */
function target(kind: Work['kind'], gone: boolean, i: number) {
  const g = new Geo(), c = (v: V3) => (gone ? SOOT : v);
  if (kind === 'fuel') { for (let k = 0; k < 20; k++) { const a = (k / 20) * 6.2832; g.box(Math.cos(a) * 14, Math.sin(a) * 14, 0, 2.4, 4.8, 1.3, DUST, shade(DUST, 1.1), K.CANVAS, a); } if (gone) { g.cyl(0, 0, 0, 2.6, 9.6, 8.6, SOOT, PIT, K.STEEL, 1, 26); g.box(5, 4, 0, 7, 0.5, 5.5, SOOT, SOOT, K.STEEL, 0.7); g.box(-6, 3, 0, 6, 0.5, 4.2, SOOT, SOOT, K.STEEL, 2.2); } else { g.cyl(0, 0, 0, 8.2, 9.5, 9.5, i % 3 === 1 ? shade(TANKW, 0.85) : TANKW, TANKW, K.STEEL, 1, 30); g.cyl(0, 0, 8.2, 9.3, 9.5, 1.2, TANKW, TANKW, K.STEEL, 1, 30); for (const z of [2.7, 5.4]) g.cyl(0, 0, z, z + 0.12, 9.58, 9.58, IRON, IRON, K.STEEL, 1, 30); for (let k = 0; k < 9; k++) g.box(Math.cos(0.4 + k * 0.13) * 9.9, Math.sin(0.4 + k * 0.13) * 9.9, 0.7 + k * 0.85, 0.8, 1.4, 0.1, IRON, IRON, K.STEEL, 0.4 + k * 0.13); g.tube([9.5, 0, 0.6], [15.5, 0, 0.6], 0.25, 0.25, IRON, 8); } }
  else if (kind === 'hangar') { if (gone) { g.box(-10.6, 0, 0, 0.5, 30, 3, SOOT, SOOT, K.SLAT); g.box(0, -14.6, 0, 20, 0.5, 2.1, SOOT, SOOT, K.SLAT); for (let k = -2; k <= 2; k++) g.tube([-10, k * 6, 3], [6, k * 6 + 2, 0.3], 0.18, 0.18, IRON, 6); g.box(1, 3, 0, 13, 11, 0.6, SOOT, PIT, K.CANVAS, 0.3); } else { const y = 15, a = 11; g.prism([[-a, -y], [a, -y], [a, y], [-a, y]], 0, 5, ROOF, ROOF, K.SLAT); g.prism([[-a - 0.4, -y - 0.4], [a + 0.4, -y - 0.4], [a + 0.4, y + 0.4], [-a - 0.4, y + 0.4]], 5, 8.6, ROOF, shade(ROOF, 1.15), K.SLAT, [[-2, -y - 0.4], [2, -y - 0.4], [2, y + 0.4], [-2, y + 0.4]]); g.box(a + 0.1, 0, 0, 0.3, 22, 4.6, IRON, IRON, K.DARK); for (const s of [-1, 1]) g.box(a + 0.5, s * 12.6, 0, 0.3, 4.4, 4.8, shade(ROOF, 1.25), ROOF, K.SLAT); } }
  else if (kind === 'tower') { if (gone) { g.box(0, 0, 0, 7, 7, 2.6, SOOT, PIT, K.CANVAS); g.box(5, 2, 0, 6, 4, 1.4, SOOT, SOOT, K.CANVAS, 0.5); } else { g.box(0, 0, 0, 7, 7, 9, PALE, PALE, K.CANVAS); for (const z of [2, 5]) for (const s of [-1.8, 1.8]) g.box(3.5, s, z, 0.12, 1.2, 1.4, IRON, IRON, K.GLASS); g.prism([[-4.6, -4.6], [4.6, -4.6], [4.6, 4.6], [-4.6, 4.6]], 9, 9.25, IRON, IRON); g.prism([[-3.2, -3.2], [3.2, -3.2], [3.2, 3.2], [-3.2, 3.2]], 9.25, 11.8, IRON, ROOF, K.GLASS, [[-3.7, -3.7], [3.7, -3.7], [3.7, 3.7], [-3.7, 3.7]]); g.prism([[-4, -4], [4, -4], [4, 4], [-4, 4]], 11.8, 12.1, ROOF, ROOF); g.tube([0, 0, 12.1], [0, 0, 17], 0.08, 0.04, IRON, 6); } }
  else if (kind === 'radar') { g.box(-4, 0, 0, 5, 7, gone ? 1.2 : 3, c(CON), c(CON), K.CANVAS); if (gone) g.tube([0, 0, 0.3], [9, 4, 0.8], 0.5, 0.3, SOOT, 8); else { for (const [x, y] of [[2, 1.6], [2, -1.6], [-1, 1.6], [-1, -1.6]]) g.tube([x, y, 0], [0.5 + (x - 0.5) * 0.4, y * 0.4, 9], 0.14, 0.11, GUN, 6); for (const z of [3, 6]) g.box(0.5, 0, z, 2.6, 2.4, 0.12, GUN, GUN); g.box(0.5, 0, 9, 1.6, 1.6, 0.5, GUN, GUN); for (let k = -3; k <= 3; k++) g.box(1.6 - k * k * 0.09, k * 1.1, 9.4, 0.14, 1, 3.2, shade(IRON, 1.6), IRON, K.SLAT, -k * 0.16); } }
  else if (kind === 'depot') { if (gone) { g.cyl(0, 0, 0.02, 0.1, 13, 13, PIT, SOOT, K.CANVAS, 1, 24); for (let k = 0; k < 12; k++) { const a = k * 2.4, r = 7 + (k % 4) * 3; g.box(Math.cos(a) * r, Math.sin(a) * r, 0, 2 + (k % 3), 1.4, 0.7 + (k % 2), k % 2 ? CON : SOOT, SOOT, K.CANVAS, a); } } else { g.prism([[-11, -8.5], [8, -8.5], [8, 8.5], [-11, 8.5]], 0, 4.6, hex(0x566040), hex(0x5f6a46), K.CANVAS, [[-6, -4], [6.5, -4], [6.5, 4], [-6, 4]]); g.box(8.1, 0, 0, 0.8, 9, 4.3, CON, CON, K.CANVAS); g.box(8.55, 0, 0, 0.12, 3.6, 3, IRON, IRON, K.DARK); for (const s of [-1, 1]) g.box(12, s * 6.4, 0, 7, 0.7, 2, CON, CON, K.CANVAS, s * 0.25); for (let k = 0; k < 4; k++) g.box(12 + k * 1.6, -3 + (k % 2) * 1.2, 0, 1.3, 0.9, 0.8, WOOD, WOOD, K.CANVAS); g.tube([-2, 0, 4.4], [-2, 0, 5.6], 0.35, 0.35, CON, 8); } }
  else if (gone) { g.box(0, 0, 0, 10, 24, 0.5, SOOT, PIT, K.CANVAS); for (const s of [-1, 1]) g.box(0, s * 11.6, 0, 9, 0.5, 2.2, SOOT, SOOT, K.CANVAS); for (let k = -2; k <= 2; k++) g.box(k, k * 4, 0.4, 6, 0.3, 0.3, WOOD, SOOT, K.CANVAS, k * 0.5); }
  else { g.box(0, 0, 0, 9, 24, 3, BRICK, BRICK, K.CANVAS); g.prism([[-5.2, -12.6], [5.2, -12.6], [5.2, 12.6], [-5.2, 12.6]], 3, 5.6, ROOF, shade(ROOF, 1.1), K.SLAT, [[-0.3, -12.6], [0.3, -12.6], [0.3, 12.6], [-0.3, 12.6]]); for (const s of [-1, 1]) for (let k = -3; k <= 3; k++) if (k || s < 0) g.box(s * 4.5, k * 3.3, 1.1, 0.12, 1.5, 1.1, IRON, IRON, K.GLASS); g.box(4.55, 0, 0, 0.12, 1.4, 2.2, WOOD, WOOD, K.CANVAS); }
  return g;
}
/** A dirt strip along +x with a tower, sheds and fuel. */
function strip(plain = false) {
  const g = new Geo(); g.box(0, 0, 0.0, 940, 30, 0.05, DUST, DUST, K.CANVAS); g.box(-120, -62, 0.0, 420, 12, 0.05, DUST, DUST, K.CANVAS); for (const x of [-325, 85]) g.box(x, -38, 0.0, 12, 52, 0.05, DUST, DUST, K.CANVAS); for (let x = -440; x <= 440; x += 40) for (const s of [1, -1]) g.box(x, s * 15.6, 0.05, 1.2, 0.5, 0.3, PALE, PALE, K.CANVAS); for (const s of [1, -1]) for (let i = -2; i <= 2; i++) g.box(s * 452, i * 4.6, 0.055, 18, 1.4, 0.01, PALE, PALE, K.CANVAS);
  if (plain) return g; for (const x of [-250, -205, -160]) { g.prism([[x - 15, -98], [x + 15, -98], [x + 15, -76], [x - 15, -76]], 0, 4, ROOF, ROOF, K.SLAT); g.prism([[x - 15.4, -98.4], [x + 15.4, -98.4], [x + 15.4, -75.6], [x - 15.4, -75.6]], 4, 7.4, ROOF, shade(ROOF, 1.15), K.SLAT, [[x - 15.4, -89], [x + 15.4, -89], [x + 15.4, -85], [x - 15.4, -85]]); g.box(x, -75.8, 0, 20, 0.3, 3.9, IRON, IRON, K.DARK); }
  g.box(-90, -84, 0, 7, 7, 9, PALE, PALE, K.CANVAS); g.prism([[-94, -88], [-86, -88], [-86, -80], [-94, -80]], 9, 12, IRON, ROOF, K.GLASS); for (const x of [0, 12, 24]) g.cyl(x, -92, 0, 5, 4.6, 4.6, PALE, shade(PALE, 0.9), K.STEEL, 1, 18); return g;
}
/** Olive battle tank, +x forward. */
function tank() { const g = new Geo(), c = hex(0x5b5a42); for (const s of [1, -1]) { g.box(0, s * 1.45, 0, 7.4, 0.62, 1.05, RUB, RUB); g.box(0, s * 1.5, 1.05, 7.2, 0.75, 0.12, c, shade(c, 1.08)); } g.prism([[-3.6, -1.2], [2.4, -1.2], [3.7, -0.9], [3.7, 0.9], [2.4, 1.2], [-3.6, 1.2]], 0.45, 1.35, c, shade(c, 1.06)); g.box(-2.6, 0, 1.35, 1.7, 2.2, 0.08, IRON, IRON, K.SLAT); g.prism([[-2.3, -1.3], [0.5, -1.45], [1.7, -0.7], [1.7, 0.7], [0.5, 1.45], [-2.3, 1.3]], 1.35, 2.2, c, shade(c, 1.12)); g.cyl(-0.7, -0.55, 2.2, 2.42, 0.42, 0.42, c, shade(c, 0.9), K.STEEL, 0.9, 10); g.tube([1.6, 0, 1.75], [6.2, 0, 1.85], 0.1, 0.07, c, 8); return g; }
export function soldier() { const g = new Geo(), c = hex(0xffffff); g.box(0, 0, 0, 0.32, 0.52, 1.32, c, c, K.CANVAS); g.box(-0.24, 0, 0.75, 0.22, 0.36, 0.5, shade(c, 0.7), shade(c, 0.75), K.CANVAS); g.cyl(0.02, 0, 1.32, 1.64, 0.18, 0.17, shade(c, 0.8), shade(c, 0.85), K.CANVAS, 0.6, 8); g.tube([0, -0.26, 0.95], [0.75, -0.2, 1.05], 0.035, 0.025, [0.12, 0.12, 0.12], 4); return g; }
const rnd = (a: number, b: number) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); };
/** Place of one man in his squad, metres fore-and-aft and sideways: strung out on the move, in line to fight. */
export function rank(s: Squad, i: number): [number, number] { const line = s.st !== 'move', n = Math.max(1, Math.ceil(s.men0)), j = rnd(s.uid, i) - 0.5, k = rnd(i, s.uid) - 0.5; return line ? [j * 5 - (i % 2) * 4, (i - (n - 1) / 2) * 1.65 + k] : [-i * 1.5 + 14 + j, (i % 2 ? 3 : -3) + k * 2]; }
const MAX = 2600;
/** Aircraft standing beside the runway. */
class Dispersal {
  root = new THREE.Group(); private mat = planeMaterial(); private kinds = new Map<string, { m: THREE.InstancedMesh; low: number }>(); private o = new THREE.Object3D(); private key = '';
  clear() { for (const k of this.kinds.values()) { this.root.remove(k.m); k.m.geometry.dispose(); k.m.dispose(); } this.kinds.clear(); this.key = ''; }
  update(w: World, v: View) {
    const s = w.strip; this.root.visible = !!s; if (!s) return; this.root.position.set(s.x - v.x, s.y - v.y, 0.06); const key = s.air.map((g) => g.ready + g.turn.length).join(); if (key === this.key) return; this.key = key; const l = parked(s), o = this.o;
    for (const g of s.air) {
      let k = this.kinds.get(g.type); if (!k) { const q = plane(wearing(g.type, PLANES[g.type].nation, s.flag.nation, s.flag.year), 'parked').build(); q.computeBoundingBox(); const m = new THREE.InstancedMesh(q, this.mat, 60); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; k = { m, low: q.boundingBox!.min.z }; this.kinds.set(g.type, k); this.root.add(m); }
      let n = 0; for (const p of l) if (p.type === g.type && n < 60) { o.position.set(p.x - s.x, p.y - s.y, -k.low); o.rotation.z = Math.PI / 2 - p.r; o.updateMatrix(); k.m.setMatrixAt(n++, o.matrix); } k.m.count = n; k.m.instanceMatrix.needsUpdate = true;
    }
  }
}

export class IslandLayer {
  private v: View; root = new THREE.Group(); private u: ShipUniforms = loneUniforms(); private mat = shipMaterial(this.u); private g: Ground | null = null; private works: THREE.Mesh[] = []; private goods: { k: Work; m: THREE.Mesh; gone: boolean }[] = []; private men: THREE.InstancedMesh; private tanks: THREE.InstancedMesh; private pits: THREE.InstancedMesh; private pm: THREE.ShaderMaterial; private o = new THREE.Object3D(); private col = new THREE.Color(); private smoke = 0; /** at the headquarters mast: the garrison's flag, and the other once it is taken */ private flags: Flags[] = [];
  constructor(v: View) {
    this.v = v; const lit = new THREE.MeshLambertMaterial({ color: 0xffffff }); this.men = new THREE.InstancedMesh(soldier().build(), lit, MAX); this.tanks = new THREE.InstancedMesh(tank().build(), this.mat, 60); for (const m of [this.men, this.tanks]) { m.castShadow = true; m.frustumCulled = false; m.count = 0; this.root.add(m); } this.men.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    this.pm = new THREE.ShaderMaterial({ ...OVER, side: THREE.DoubleSide, uniforms: { light: { value: new THREE.Color(1, 1, 1) } }, vertexShader: 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 light;varying vec2 p;void main(){float r=length(p)+.12*sin(atan(p.y,p.x)*7.)+.07*sin(atan(p.y,p.x)*13.+2.);float a=smoothstep(1.,.62,r);vec3 c=mix(vec3(.055,.045,.035),vec3(.30,.25,.18),smoothstep(.25,.6,r));gl_FragColor=vec4(c*light,a*.88);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
    this.pits = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.4, 2.4), this.pm, 230); this.pits.frustumCulled = false; this.pits.renderOrder = -8; this.pits.count = 0; this.root.add(this.pits);
  }
  private park = new Dispersal();
  clear() { this.park.clear(); for (const f of this.flags) { this.root.remove(f.root); f.dispose(); } this.flags = []; for (const m of this.works) { this.root.remove(m); m.geometry.dispose(); } this.works = []; this.goods = []; this.g = null; this.men.count = this.tanks.count = this.pits.count = 0; this.root.visible = false; }
  private build(g: Ground) {
    this.clear(); this.g = g; const at = (q: Geo, x: number, y: number, rot: number) => { const m = new THREE.Mesh(q.build(), this.mat); m.castShadow = m.receiveShadow = true; m.userData = { x, y }; m.rotation.z = rot; this.root.add(m); this.works.push(m); }; for (const s of g.sites) at(work(s.kind), s.x, s.y, Math.PI / 2 - s.face); for (const k of g.works ?? []) { at(target(k.kind, k.hp <= 0, k.id), k.x, k.y, Math.PI / 2 - k.face); this.goods.push({ k, m: this.works[this.works.length - 1], gone: k.hp <= 0 }); } if (g.bare) return; const f = g.goals[2]; at(strip(!!g.works), f.x, f.y, -g.zone.hdg); this.works[this.works.length - 1].renderOrder = -8.5; /* over the ground, under the craters */
  }
  private hoist(w: World, g: Ground, dt: number) {
    const hq = g.sites.find((s) => s.kind === 'hq'); if (!hq) return; if (!this.flags.length) for (const own of [false, true]) { const c = w.ships.find((s) => (s.side === g.side) === own)?.cls, f = new Flags([{ nation: (own ? undefined : w.strip?.flag.nation) ?? c?.nation ?? (own ? 'USA' : 'Japan'), x: 0, z: 18.4, s: 2.6 }], c?.year ?? 1944); this.flags.push(f); this.root.add(f.root); }
    const taken = g.goals[hq.goal].held, a = Math.PI / 2 - hq.face, x = hq.x - 12 * Math.cos(a) - 6 * Math.sin(a), y = hq.y - 12 * Math.sin(a) + 6 * Math.cos(a), b = windMs(w.weather.wind), near = this.v.mpp < 1.3;
    this.flags.forEach((f, i) => { f.root.visible = near && taken === (i === 1); f.root.position.set(x - this.v.x, y - this.v.y, 0); if (f.root.visible && dt > 0) f.blow(dt, Math.sin(w.weather.dir) * b, Math.cos(w.weather.dir) * b); });
  }
  update(w: World, dt: number) {
    const g = w.ground, v = this.v, near = v.mpp; this.root.visible = !!g && near < 9; if (!g || near >= 9) return; if (this.g !== g) this.build(g); this.hoist(w, g, dt); if (!this.park.root.parent) this.root.add(this.park.root); this.park.update(w, v); this.pm.uniforms.light.value.copy(v.lightC);
    for (const q of this.goods) if (!q.gone && q.k.hp <= 0) { q.gone = true; q.m.geometry.dispose(); q.m.geometry = target(q.k.kind, true, q.k.id).build(); }
    this.works.forEach((m) => { const q = m.userData as { x: number; y: number }; m.position.set(q.x - v.x, q.y - v.y, 0); m.visible = near < 5; });
    const o = this.o; let n = 0, k = 0; o.rotation.set(0, 0, 0); this.pits.count = g.pits.length; g.pits.forEach((p, i) => { o.position.set(p.x - v.x, p.y - v.y, 0.4); o.rotation.z = p.x; o.scale.setScalar(p.r); o.updateMatrix(); this.pits.setMatrixAt(i, o.matrix); }); this.pits.instanceMatrix.needsUpdate = true;
    for (const s of g.squads) {
      const lag = v.lag * s.v, x = s.x + Math.sin(s.hdg) * lag, y = s.y + Math.cos(s.hdg) * lag; if (!v.onScreen(x, y, 60)) continue; const sn = Math.sin(s.hdg), cs = Math.cos(s.hdg), rot = Math.PI / 2 - s.hdg;
      if (s.mech !== undefined) continue; if (s.kind === 'tank') { if (k < 60) { o.position.set(x - v.x, y - v.y, 0); o.rotation.z = rot; o.scale.setScalar(1); o.updateMatrix(); this.tanks.setMatrixAt(k++, o.matrix); } continue; }
      if (near > 1.6) continue; const down = s.v === 0 && s.st !== 'move', big = Math.max(1.1, near * 4.6);
      for (let i = 0, m = Math.min(Math.round(s.men), SQUAD * 2); i < m && n < MAX; i++) { const [a, b] = rank(s, i), step = s.v > 0 ? Math.sin(w.t * 6 + i) * 0.12 : 0; if (s.out) { /* out of the aircraft one by one, straight away from it, then each to his place */ const e = s.out, X = x + sn * a + cs * b, Y = y + cs * a - sn * b, q = (w.t + v.lag - e.t0 - i * PACE) * 3; if (q < 0) continue; const ex = e.x + Math.sin(e.hdg) * 5, ey = e.y + Math.cos(e.hdg) * 5, l = Math.hypot(X - ex, Y - ey), f = Math.min(1, Math.max(0, q - 5) / Math.max(l, 0.1)), go = Math.min(q, 5); if (f < 1) { const h = q < 5 ? e.hdg : Math.atan2(X - ex, Y - ey); o.position.set((q < 5 ? e.x + Math.sin(e.hdg) * go : ex + (X - ex) * f) - v.x, (q < 5 ? e.y + Math.cos(e.hdg) * go : ey + (Y - ey) * f) - v.y, 0); o.rotation.order = 'ZYX'; o.rotation.set(0, 0.12, Math.PI / 2 - h); o.scale.setScalar(big); o.updateMatrix(); this.men.setMatrixAt(n, o.matrix); const c = 0.8 + rnd(s.uid + 9, i) * 0.35; this.men.setColorAt(n++, this.col.setRGB(0.62 * c, 0.6 * c, 0.36 * c)); continue; } } o.position.set(x - v.x + sn * (a + step) + cs * b, y - v.y + cs * (a + step) - sn * b, down ? 0.25 : 0); o.rotation.set(0, down ? 1.35 : 0, 0); o.rotation.order = 'ZYX'; o.rotation.z = rot + (rnd(i, s.uid + 3) - 0.5) * 0.4; o.scale.setScalar(big); o.updateMatrix(); this.men.setMatrixAt(n, o.matrix); const c = 0.8 + rnd(s.uid + 9, i) * 0.35; this.men.setColorAt(n++, this.col.setRGB(0.62 * c, 0.6 * c, 0.36 * c)); }
      o.rotation.set(0, 0, 0);
    }
    this.men.count = n; this.tanks.count = k; this.men.instanceMatrix.needsUpdate = this.tanks.instanceMatrix.needsUpdate = true; if (this.men.instanceColor) this.men.instanceColor.needsUpdate = true;
    // Positions that have been knocked out go on burning.
    if (dt > 0 && (this.smoke += dt) > 0.35) { this.smoke = 0; const wx = Math.sin(w.weather.dir) * 4, wy = Math.cos(w.weather.dir) * 4; for (const { k } of this.goods) { if (k.hp > 0 || !v.onScreen(k.x, k.y, 400)) continue; const oil = k.kind === 'fuel', age = w.t - k.t, R = Math.random; if (age > (oil ? 2400 : 600)) continue; if (age < (oil ? 1500 : 180)) for (let i = 0; i < (oil ? 3 : 1); i++) v.parts.add(PK.FLASH, k.x + (R() - 0.5) * 9, k.y + (R() - 0.5) * 9, 3 + R() * 2, 7 + R() * 5, 0.55, [1, 0.5, 0.14], 0.9, { z: 3 + R() * 5, vz: 4, vx: wx * 0.3, vy: wy * 0.3 }); if (R() < (oil ? 0.95 : 0.5)) v.parts.add(PK.SMOKE, k.x, k.y, oil ? 7 : 3, (oil ? 26 : 13) + R() * 12, oil ? 26 : 15, oil ? [0.035, 0.033, 0.032] : [0.1, 0.095, 0.09], oil ? 0.8 : 0.5, { z: oil ? 9 : 4, vz: oil ? 9 : 4, vx: wx, vy: wy, drag: 0.05 }); } for (const s of g.sites) if (s.men <= 0 && w.t - s.hitT < 900 && v.onScreen(s.x, s.y, 200) && Math.random() < 0.6) v.parts.add(PK.SMOKE, s.x, s.y, 2, 12 + Math.random() * 9, 14, [0.1, 0.095, 0.09], 0.5, { vx: Math.sin(w.weather.dir) * 4, vy: Math.cos(w.weather.dir) * 4, drag: 0.1 }); }
  }
}
export type { V3 };
