import { K, hex, shade } from './geo.ts';
import type { V3 } from './geo.ts';
import { BLACK, GLASS, GREY, M, RUST, WHITE, dome } from './gearparts.ts';
import type { GearMaker, Kit } from './gearparts.ts';
import { bar, face, oct } from './gear_us.ts';

const PI = Math.PI, DOME = shade(WHITE, 1.02), GUM = hex(0x3a3d40);
const ped2 = (b: Kit, z: number, r: number) => { b.cyl(0, z - 0.12, r); b.cyl(z - 0.12, z, r * 1.1); };
/** Framed wire mattress with dipoles. */
const bed = (t: Kit, w: number, h: number, z: number, nu: number, nv: number, len: number, up: boolean, x = 0.05, stem = 0.16) => { const at = (u: number, v: number): V3 => [x, (u * w) / 2, z + (v * h) / 2]; t.slab(x - 0.03, 0, z, 0.04, w, h, 0, t.m, K.WIRE); for (const v of [-1, 0, 1]) t.rod(at(-1, v), at(1, v), 0.045); const n = Math.max(2, Math.round(w / 1.1)); for (let i = 0; i <= n; i++) t.rod(at((i / n) * 2 - 1, -1), at((i / n) * 2 - 1, 1), 0.035); t.dipoles(at, nu, nv, len, up, 0.024, stem); return at; };
const mattress = (w: number, h: number, nu: number, nv: number, len: number, up: boolean, ph = 0.8): GearMaker => M((b, t) => { b.ped(ph, 0.32); t.cyl(0, 0.25, 0.32); t.box(-0.25, 0, 0.15, 0.3, 0.6, h * 0.65); bed(t, w, h, h / 2 + 0.25, nu, nv, len, up); for (const s of [1, -1]) t.rod([-0.3, 0, h * 0.6], [0, s * w * 0.3, h * 0.6 + 0.2], 0.05); return ph; });
/** Turning rangefinder hood: round-cornered house on a cylinder, long arms with end boxes. */
const hood = (arm: number, l: number, w: number, h: number, r: number, add: (t: Kit) => void = () => {}, ph = 0.8, hd?: number): GearMaker => M((b, t) => { b.cyl(0, ph, Math.min(l, w) * 0.42); t.cyl(0, 0.12, Math.min(l, w) * 0.46); t.house([[l * 0.5, w * 0.28], [l * 0.36, w * 0.5], [-l * 0.36, w * 0.5], [-l * 0.5, w * 0.3]], 0.05, h, 0.12, t.s, 0.25); t.arms(h * 0.55, arm, r, 0, hd); for (const y of [0.25, -0.25]) t.slab(l * 0.47, y * w, h * 0.62, 0.05, w * 0.18, 0.24, 0.12, BLACK, K.GLASS); t.cyl(h, h + 0.22, 0.42, { x: -l * 0.18 }); add(t); return ph; });
/** Japanese stacked tower: rangefinder below, open sight house above. */
const jpTower = (arm: number, r0: number, r: number, h: number, add: (t: Kit) => void = () => {}, ph = 0.8): GearMaker => M((b, t) => { b.cyl(0, ph, r0 * 0.8); t.cyl(0, 0.2, r0 * 0.9); t.cyl(0.2, h, r0, { k: 0.95 }); if (arm) t.arms(h * 0.55, arm, r, 0, r * 2.4); t.box(r0 * 0.75, 0, h * 0.25, r0 * 0.6, r0 * 1.1, h * 0.6); for (const y of [0.3, -0.3]) t.slab(r0 * 1.06, y * r0, h * 0.62, 0.05, r0 * 0.35, 0.26, 0, BLACK, K.GLASS); add(t); return ph; });
const net = (w: number, h: number, o: { n?: number; kind?: number; ribs?: number; bars?: number; ph?: number; pr?: number; d?: number; t?: number; box?: number } = {}): GearMaker => M((b, t) => { const ph = o.ph ?? 0.8, pr = o.pr ?? 0.42, z = h / 2 + 0.4; b.ped(ph, pr); t.cyl(0, 0.3, pr); t.box(-pr * 0.8, 0, 0.2, pr * 0.9, pr * 1.6, Math.min(1.2, h * 0.6)); const at = t.dish({ w, h, z, d: o.d ?? w * 0.16, dv: h * 0.12, n: o.n ?? 3, t: o.t ?? 0.03, kind: o.kind ?? K.WIRE, ribs: o.ribs ?? 8, bars: o.bars ?? 1, N: 14, M: h > 2 ? 6 : 4, rim: Math.max(0.045, w * 0.008) }); for (const s of [1, -1]) t.rod([-pr * 0.8, s * pr * 0.5, z * 0.55], at(s * 0.55, 0.1, -0.05), 0.055); t.horn(0.22, [w * 0.31, 0, z - h * 0.25], w * 0.12, h * 0.2, 0, 0.35, 0.25); return ph; });
/** Slotted flat plate leaning back on a cabin, optionally with its twin behind. */
const plate = (w: number, h: number, lean: number, n: number, two = false): GearMaker => M((b, t) => { b.ped(1.1, 0.7); t.cyl(0, 0.4, 0.75); t.box(two ? 0 : -0.35, 0, 0.35, 0.8, 1.2, h * 0.5); for (const q of two ? [0, 1] : [0]) { const k = q ? -1 : 1, T = lean + q * 0.25, c = Math.cos(T), s = Math.sin(T), z = h / 2 + 0.55, x = 0.25 + s * h * 0.3, at = (u: number, v: number, o = 0): V3 => [k * (x + o * c - v * (h / 2) * s), u * (w / 2) * k, z + o * s + v * (h / 2) * c]; t.slab(...at(0, 0), 0.14, w, h, T, t.m, K.STEEL, q * PI, t.s); for (let i = 0; i < n; i++) { const v = ((i + 0.5) / n) * 2 - 1; t.rod(at(-0.96, v, 0.1), at(0.96, v, 0.1), 0.065, undefined, 3, shade(t.s, 0.92), false); } for (const e of [1, -1]) { t.rod(at(e, -1), at(e, 1), 0.08); t.rod(at(e * 0.45, -0.8, -0.12), at(e * 0.45, 0.8, -0.12), 0.08); t.rod([-0.3 * k, e * 0.4 * k, h * 0.4], at(e * 0.45, 0.1, -0.12), 0.08); } } return 1.1; });
const tracker = (r: number, w: number, z: number, o: { cam?: number; dome?: boolean; ph?: number } = {}): GearMaker => M((b, t) => { const ph = o.ph ?? 0.7; ped2(b, ph, w * 0.42); t.yoke(w, z, 0.7, 0.24); t.box(-0.2, 0, z - 0.45, 0.8, w * 0.72, 0.9); if (o.dome) t.drum([0, 0, z], [0.35, 0, z + 0.03], r, { seg: 22, face: DOME, nose: r * 0.4 }); else t.bowl(0.28, 0, z + 0.05, r, { d: r * 0.35, back: 0.4 }); if (o.cam) for (let i = 0; i < o.cam; i++) { const y = (i ? 1 : -1) * (w / 2 + 0.3); t.box(0, y, z - 0.15, 0.6, 0.35, 0.4, t.m); t.drum([0.28, y, z + 0.05], [0.36, y, z + 0.05], 0.13, { seg: 10, face: GLASS }); } return ph; });
const yagis = (w: number, rowsN: number, gap: number, n: number, l: number, up: boolean, e: number, ph = 1): GearMaker => M((b, t) => { b.ped(ph, 0.45); t.cyl(0, 0.35, 0.45); t.rod([-0.3, 0, 0.1], [-0.3, 0, 0.7 + gap * (rowsN - 1)], 0.13, 0.1, 6); for (let j = 0; j < rowsN; j++) { const z = 0.65 + gap * j; t.truss([-0.3, -w / 2, z], [-0.3, w / 2, z], 0.25, Math.round(w), 0.032); for (let i = 0; i < n; i++) t.yagi(-0.5, (((i + 0.5) / n) * 2 - 1) * (w / 2) * 0.98, z, l, 5, e, up, 0.026); } for (const s of [1, -1]) if (rowsN > 1) t.rod([-0.3, s * w * 0.42, 0.65], [-0.3, s * w * 0.42, 0.65 + gap * (rowsN - 1)], 0.04); return ph; });

export const AXIS: Record<string, GearMaker> = {
  fumo23: mattress(4, 2, 8, 3, 0.36, true),
  fumo26: mattress(6.6, 3.2, 10, 4, 0.5, true),
  fumo25: mattress(4, 1.9, 8, 3, 0.36, true, 1),
  fumo21: mattress(6, 1.3, 10, 2, 0.4, true),
  fumo61: M((b, t) => { b.cyl(0, 0.7, 0.14); t.cyl(0, 0.12, 0.16); t.rod([-0.05, 0, 0.05], [-0.05, 0, 0.9], 0.05); bed(t, 1.4, 1, 0.65, 6, 4, 0.16, false, 0.02, 0.1); return 0.7; }),
  fumo63: M((b, t) => { b.ped(0.7, 0.28); t.cyl(0, 0.25, 0.28); t.rod([-0.1, 0, 0.1], [-0.1, 0, 2.3], 0.08); bed(t, 4, 2.2, 1.35, 12, 6, 0.2, false, 0.02, 0.12); return 0.7; }),
  fumb7: M((b, t) => { b.cyl(0, 0.5, 0.1); t.cyl(0, 0.1, 0.14); t.box(-0.02, 0, 0.08, 0.05, 0.42, 0.3, t.m, 0, K.WIRE); t.rod([0.02, 0, 0.23], [0.24, 0, 0.23], 0.035); for (const z of [0.1, 0.38]) t.rod([0, -0.21, z], [0, 0.21, z], 0.02); return 0.5; }),
  fumb4: M((b) => { b.cyl(0, 0.2, 0.12); b.rod([0, 0, 0.15], [0, 0, 1.2], 0.05); for (let i = 0; i < 4; i++) { const a = i * 1.5708, c = Math.cos(a), s = Math.sin(a); b.rod([0, 0, 0.85], [c * 0.4, s * 0.4, 0.85], 0.03); b.path([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]): V3 => [c * 0.4 - s * u * 0.25, s * 0.4 + c * u * 0.25, 0.85 + v * 0.25]), 0.02, b.s, true); for (const v of [-0.12, 0, 0.12]) b.rod([c * 0.4 + s * 0.25, s * 0.4 - c * 0.25, 0.85 + v], [c * 0.4 - s * 0.25, s * 0.4 + c * 0.25, 0.85 + v], 0.012, 0.012, 3); b.rod([c * 0.52, s * 0.52, 0.65], [c * 0.52, s * 0.52, 1.05], 0.025); b.rod([c * 0.4, s * 0.4, 0.85], [c * 0.52, s * 0.52, 0.85], 0.02); } }),
  sl8: M((b, t) => { b.cyl(0, 1, 1.35); b.cyl(1, 1.15, 1.5); t.cyl(0, 0.2, 1.45); t.ball(1.35, 1.65, { col: t.s, cut: 0.25, h: 1.55, seg: 24 }); t.arms(1.35, 4.2, 0.2, 0.1, 0.5); t.box(1.35, 0, 1.15, 0.65, 0.9, 0.75); for (const y of [0.22, -0.22]) t.slab(1.69, y, 1.6, 0.05, 0.28, 0.24, 0, BLACK, K.GLASS); return 1.15; }),
  derange10: hood(10.5, 4.6, 3.6, 2.3, 0.42, (t) => { bed(t, 4, 2, 3.35, 8, 3, 0.36, true, 1.5); for (const s of [1, -1]) { t.rod([0.6, s * 1.2, 2.2], [1.45, s * 1.2, 4.2], 0.07); t.rod([1.45, s * 1.2, 2.2], [1.45, s * 1.2, 4.2], 0.07); } }, 0.9, 1.05),
  derange7: hood(7, 3.8, 3, 2.1, 0.32, undefined, 0.9, 0.85),
  derange6: hood(6, 3.4, 2.7, 1.9, 0.28, undefined, 0.8, 0.75),
  derange4: M((b, t) => { b.cyl(0, 0.7, 0.55); t.cyl(0, 0.15, 0.7); t.g.ring(0, 0, 0.1, 0.95, 1, 0.07, t.s, 20); t.arms(1.15, 4, 0.17, 0, 0.42); t.box(-0.1, 0, 0.6, 0.5, 0.7, 0.75, t.m); return 0.7; }),
  wackel: M((b, t) => { b.cyl(0, 0.7, 1.1); t.cyl(0, 0.9, 1.35, { k: 0.95 }); t.cyl(0.9, 1.05, 1.1); t.arms(1.35, 4, 0.18, 0, 0.44); t.box(0, 0, 1, 0.9, 1, 0.75); t.box(0.7, 0.5, 1, 0.4, 0.3, 0.45, t.m); return 0.7; }),
  ghg: M((b) => { b.g.skin([0, 0.5, 0.9, 1].map((k): V3[] => Array.from({ length: 20 }, (_, i): V3 => { const w = (i / 20) * 2 * PI, q = [1, 1, 0.92, 0.001][Math.round(k > 0.95 ? 3 : k > 0.7 ? 2 : k > 0.2 ? 1 : 0)]; return [Math.cos(w) * 1.9 * q, Math.sin(w) * 0.85 * q, -1.35 * k]; })), () => RUST, K.STEEL); for (let i = 0; i < 24; i++) { const w = (i / 24) * 2 * PI; b.rod([Math.cos(w) * 1.91, Math.sin(w) * 0.86, -0.25], [Math.cos(w) * 1.91, Math.sin(w) * 0.86, -0.95], 0.045, 0.045, 4, GREY, false); } }),
  sgeraet: M((b) => { b.cyl(-0.6, 0.05, 0.14); b.pod(1.6, 0.7, 1.7, { neck: 0, blunt: 0.4, col: RUST }); }),
  t21: M((b, t) => { b.ped(0.7, 0.3); t.cyl(0, 0.25, 0.3); t.box(-0.35, 0, 0.15, 0.5, 0.8, 0.85); bed(t, 3.3, 1.8, 1.15, 6, 4, 0.42, false, 0.05, 0.2); for (const s of [1, -1]) t.rod([-0.45, s * 0.3, 0.9], [0, s * 1, 1.6], 0.05); return 0.7; }),
  t21b: M((b, t) => { b.ped(0.7, 0.3); t.cyl(0, 0.25, 0.3); t.box(-0.35, 0, 0.15, 0.5, 0.8, 0.85); bed(t, 6, 1.8, 1.15, 10, 4, 0.42, false, 0.05, 0.2); for (const s of [1, -1]) t.rod([-0.45, s * 0.3, 0.9], [0, s * 1.8, 1.6], 0.05); return 0.7; }),
  t22: M((b, t) => { b.cyl(0, 0.6, 0.32); t.cyl(0, 0.15, 0.35); t.box(-0.2, 0, 0.1, 0.55, 0.6, 1.6); for (const z of [0.5, 1.35]) { t.drum([0.05, 0, z], [0.95, 0, z], 0.08, { r2: 0.43, seg: 16, face: BLACK }); } return 0.6; }),
  t13: M((b, t) => { b.cyl(0, 0.6, 0.18); t.cyl(0, 0.1, 0.18); for (const s of [1, -1]) t.rod([0, s * 0.12, 0.05], [0, s * 0.12, 3.6], 0.035); for (let i = 0; i < 9; i++) t.rod([0, -0.12, 0.2 + i * 0.41], [0, 0.12, 0.2 + i * 0.41], 0.025, 0.025, 3); for (let i = 0; i < 4; i++) { const z = 0.45 + i * 0.9; for (const [x, w] of [[-0.35, 0.95], [0.3, 0.8]]) { t.rod([0, 0, z], [x, 0, z], 0.03); t.rod([0, -0.12, z], [0, 0.12, z], 0.025, 0.025, 3); t.rod([x, -w / 2, z], [x, w / 2, z], 0.028); } t.rod([0.3, 0, z], [0.3, 0, z + 0.1], 0.025); t.rod([0.3, -0.4, z + 0.1], [0.3, 0.4, z + 0.1], 0.02); } return 0.6; }),
  e27: M((b, t) => { b.cyl(0, 0.4, 0.09); t.cyl(0, 0.08, 0.12); t.g.skin([[-0.02, 0.001], [0, 0.12], [0.12, 0.2], [0.22, 0.38]].map(([x, r]): V3[] => Array.from({ length: 14 }, (_, i): V3 => [x, Math.cos((i / 14) * 2 * PI) * r, 0.42 + Math.sin((i / 14) * 2 * PI) * r])), () => t.s, K.STEEL); t.rod([0, 0, 0.05], [0, 0, 0.42], 0.04); t.rod([-0.02, 0, 0.42], [0.2, 0, 0.42], 0.03); return 0.4; }),
  t94: M((b, t) => { b.cyl(0, 0.9, 1.1); b.cyl(0.9, 1, 1.3); t.cyl(0, 0.15, 1.35); t.house([[1.35, 0.75], [1.05, 1.1], [-1.2, 1.1], [-1.4, 0.8]], 0.1, 1.95, 0.1, t.s, 0.3); t.arms(1.25, 4.8, 0.24, -0.1, 0.6); for (const y of [0.4, -0.4]) t.slab(1.24, y, 1.35, 0.05, 0.4, 0.3, 0.15, BLACK, K.GLASS); t.box(-0.4, 0, 1.95, 0.8, 0.9, 0.3, t.m); return 1; }),
  t91: M((b, t) => { b.cyl(0, 0.7, 0.85); t.g.ring(0, 0, 0, 1, 1.1, 0.07, t.s, 20); t.cyl(0, 0.12, 1.1); t.box(0, 0, 0.1, 0.8, 0.9, 1.1, t.m); t.arms(1.3, 3, 0.13, 0, 0.34); return 0.7; }),
  t95: M((b, t) => { b.cyl(0, 0.5, 0.5); t.cyl(0, 0.12, 0.65); t.g.ring(0, 0, 0.1, 0.75, 0.65, 0.05, t.s, 16, 0.6, 5.7); t.box(0.1, 0, 0.12, 0.4, 0.5, 0.85, t.m); t.box(0.1, 0, 0.97, 0.5, 0.65, 0.3); t.drum([0.3, 0, 1.12], [0.5, 0, 1.13], 0.08, { seg: 8, face: GLASS }); return 0.5; }),
  jprange15: jpTower(15.5, 2.1, 0.5, 2.4, (t) => { t.cyl(2.4, 2.7, 1.3); for (const s of [1, -1]) { bed2(t, s); } }, 1),
  jprange10: jpTower(10.4, 1.8, 0.4, 2.1, (t) => { t.cyl(2.1, 2.35, 1.1); }),
  jprange8: jpTower(8.4, 1.6, 0.34, 2, (t) => { t.cyl(2, 2.2, 1); }),
  jprange6: jpTower(6.4, 1.35, 0.27, 1.8, (t) => { t.cyl(1.8, 1.98, 0.8); }),
  jprange3: M((b, t) => { b.cyl(0, 0.8, 0.45); t.cyl(0, 0.25, 0.55); t.box(0, 0, 0.2, 0.5, 0.8, 0.6, t.m); t.arms(0.85, 3.2, 0.14, 0, 0.36); return 0.8; }),
  t98dir: jpTower(0, 1.3, 0.2, 1.7, (t) => { t.cyl(1.7, 2, 0.9); t.box(0.2, 0, 2, 0.9, 1.3, 0.5); t.slab(0.67, 0, 2.27, 0.05, 1.1, 0.25, 0, BLACK, K.GLASS); }),
  t0phone: M((b) => { b.pod(4.4, 3, 1.1, { neck: 0, blunt: 0.45, col: RUST }); for (let i = 0; i < 16; i++) { const w = (i / 16) * 2 * PI; b.cyl(-1.14, -1.02, 0.12, { x: Math.cos(w) * 1.2, y: Math.sin(w) * 0.85, col: GREY, seg: 8 }); } }),
  t93sonar: M((b) => { b.cyl(-0.5, 0.05, 0.13); b.pod(1.5, 0.75, 1.5, { neck: 0, blunt: 0.4, col: RUST }); }),
  ops11: yagis(7.4, 2, 1.9, 8, 1.9, true, 1.05, 1.1),
  ops14: net(4.4, 1.6, { n: 3.2 }),
  ops16: net(2.8, 0.7, { n: 4, ph: 0.6, pr: 0.28, ribs: 6, bars: 0 }),
  ops18: net(3.6, 0.6, { n: 0, ph: 0.6, pr: 0.3, ribs: 7, bars: 0 }),
  ops20: bar(2.2, 0.26, 0.22),
  ops28: net(2.9, 0.95, { n: 3, ph: 0.65, pr: 0.32, ribs: 6, kind: K.STEEL }),
  ops24: plate(4.6, 3.2, 0.25, 14),
  ops12: plate(4.6, 3.4, 0.35, 12),
  fcs1: tracker(0.85, 1.25, 1.35, { cam: 1 }),
  fcs2: M((b, t) => { ped2(b, 0.8, 0.75); t.yoke(2, 1.45, 0.9, 0.3); t.ball(1.55, 0.98, { col: DOME, h: 0.98, x: 0.1 }); t.cyl(0.2, 0.75, 0.6, { col: t.m }); t.drum([0, -1.15, 1.95], [0.45, -1.15, 1.96], 0.15, { seg: 10, face: GLASS }); t.box(0, -1.15, 1.62, 0.4, 0.2, 0.2, t.m); return 0.8; }),
  fcs3: M((b) => { face(b, 1.6, 1.6, 0.2, GREY); b.slab(0.02, 0, 2.15, 0.5, 0.95, 0.95, 0, b.s, K.STEEL, 0, DOME); b.box(-0.35, 0, 1.55, 0.5, 1.3, 1.1); }),
  opy2: M((b) => { face(b, 2.2, 2.8, 0.25, GREY); }),
  nolr: M((b) => { b.cyl(0, 0.3, 0.32); for (const [z, r] of [[0.3, 0.55], [0.68, 0.45], [1.06, 0.32]]) { b.cyl(z, z + 0.32, r, { col: DOME, seg: 18 }); b.cyl(z + 0.32, z + 0.4, r * 1.06, { seg: 18 }); } b.ball(1.45, 0.25, { cut: 1, h: 0.2, col: DOME }); }),
  oqs4: M((b) => { b.pod(9.5, 4.2, 3.9, { neck: 0.42, blunt: 0.35, col: GUM }); }),
  nora: dome(0.75, 0.95),
  t346: M((b) => { b.box(-0.3, 0, 0, 0.5, 4, 4); const N = 10, q = (i: number, z: number): V3 => { const u = (i / N) * 2 - 1; return [-0.05 + 0.42 * (1 - u * u), u * 1.88, z]; }; b.g.skin([0.12, 3.88].map((z) => Array.from({ length: N + 1 }, (_, i) => q(i, z))), () => shade(b.s, 0.92), K.STEEL, false); for (const z of [0.12, 3.88]) for (let i = 0; i < N; i++) b.g.tri([-0.05, 0, z], q(i, z), q(i + 1, z), b.l, K.STEEL); b.path([[-0.05, -1.95, 0.05], [-0.05, 1.95, 0.05], [-0.05, 1.95, 3.95], [-0.05, -1.95, 3.95]], 0.05, b.l, true); }),
  t346a: M((b) => { oct(b, 4.3, 4.3, 0.2, 0); }),
  t346b: M((b) => { face(b, 4.6, 4.6, 0.25, shade(b.s, 0.88)); }),
  t382: plate(4.5, 3.4, 0.17, 16, true),
  t381: plate(4.6, 4, 0.35, 18),
  t517: yagis(7, 2, 1.8, 6, 1.8, true, 1.35, 1.1),
  t515: yagis(6, 2, 1.6, 4, 2, false, 1.4),
  t518: net(7.4, 3.6, { n: 3, ph: 1.1, pr: 0.7, ribs: 11, bars: 2, kind: K.BARS }),
  t354: net(4.4, 1.6, { n: 3, ribs: 8, kind: K.MESH }),
  t360: net(3.6, 1.6, { n: 3 }),
  t362: net(3, 0.9, { n: 3, ph: 0.65, pr: 0.32, ribs: 6, kind: K.STEEL }),
  t363: net(4.4, 2, { n: 3 }),
  t351: M((b) => { b.cyl(0, 0.6, 0.35); b.cyl(0.6, 0.72, 0.8); b.cyl(0.72, 1.2, 1, { col: DOME, seg: 22 }); b.ball(1.2, 1, { cut: 1, h: 0.4, col: DOME, seg: 22 }); }),
  t364: M((b) => { b.cyl(0, 0.5, 1.1); b.cyl(0.5, 0.75, 1.35); b.cyl(0.75, 1.7, 1.4, { col: DOME, seg: 24 }); b.ball(1.7, 1.4, { cut: 1, h: 1.05, col: DOME, seg: 24 }); }),
  t352: M((b, t) => { b.ped(0.7, 0.35); t.cyl(0, 0.25, 0.35); t.box(-0.2, 0, 0.2, 0.3, 0.5, 0.45); t.dish({ w: 3, h: 0.95, z: 0.8, d: 0.6, dv: 0.12, n: 5, N: 14, M: 5, col: t.s, rim: 0.045 }); t.horn(0.22, [1.1, 0, 0.65], 0.4, 0.3, 0, 0.35, 0.2); return 0.7; }),
  t344: tracker(0.75, 1.2, 1.3, { cam: 1 }),
  t345: M((b, t) => { ped2(b, 0.7, 0.8); t.cyl(0, 0.3, 0.9); t.house([[0.6, 0.85], [-0.8, 0.85]], 0.3, 1.4, 0.12); t.bowl(0.55, 0, 1.5, 0.7, { d: 0.24, back: 0.6 }); for (const s of [1, -1]) t.drum([0.3, s * 0.75, 1.75], [0.65, s * 0.75, 1.77], 0.2, { seg: 12, face: GLASS }); t.box(0, 0, 1.4, 0.8, 1.7, 0.6); return 0.7; }),
  t342: M((b, t) => { ped2(b, 0.8, 0.9); t.yoke(2, 1.7, 0.9, 0.3); t.drum([-0.5, 0, 1.7], [0.45, 0, 1.75], 0.85, { r2: 0.98, seg: 22, nose: 0.35, face: DOME }); t.box(0, 1.25, 1.5, 0.6, 0.3, 0.4, t.m); return 0.8; }),
  t347: tracker(0.62, 1.05, 1.1, { cam: 2 }),
  t347g: tracker(0.62, 1.05, 1.15, { cam: 1, dome: true }),
  t348: tracker(0.55, 0.95, 1, { cam: 2, dome: true }),
  t343: tracker(0.95, 1.35, 1.35, { cam: 1, ph: 0.8 }),
  t349: tracker(0.6, 1.2, 1.1, { cam: 1, dome: true }),
  t726: M((b) => { b.box(0, 0, 0, 1.3, 1.5, 0.14, b.m); b.box(-0.25, 0, 0.14, 0.4, 1.4, 0.35); for (let i = 0; i < 6; i++) for (const q of [0, 1, 2]) b.drum([-0.35 + q * 0.28, -0.55 + i * 0.22, 0.3], [0.2 + q * 0.28, -0.55 + i * 0.22, 0.95], 0.085, { seg: 8, face: BLACK }); b.slab(0.2, 0, 0.68, 0.06, 1.4, 0.75, 0.87, b.s); }),
  t984ew: M((b) => { b.box(-0.35, 0, 0, 0.14, 1.4, 1.5); b.box(0, 0, 0.1, 0.65, 1.3, 1.25); for (const y of [0.33, -0.33]) { b.slab(0.34, y, 0.95, 0.06, 0.5, 0.45, 0, GREY); b.drum([0.3, y, 0.4], [0.42, y, 0.4], 0.2, { seg: 12, nose: 0.14, face: DOME }); } }),
  cnsat: dome(1, 1.2, undefined, 0.85),
  dts: M((b, t) => { ped2(b, 0.6, 0.4); t.yoke(1.1, 0.8, 0.5, 0.18); t.ball(0.82, 0.42, { col: t.s }); t.drum([0.25, 0, 0.85], [0.44, 0, 0.86], 0.26, { seg: 14, face: GLASS }); return 0.6; }),
  sjd: M((b) => { b.pod(7.2, 3.2, 2.8, { neck: 0.45, blunt: 0.35, col: RUST }); }),
};
/** Yamato carried a Type 21 mattress on each arm of the great rangefinder. */
function bed2(t: Kit, s: number) { const y = s * 4.4, at = (u: number, v: number): V3 => [0.35, y + u * 1.6, 2.75 + v * 0.85]; t.slab(0.32, y, 2.75, 0.04, 3.2, 1.7, 0, t.m, K.WIRE); for (const v of [-1, 0, 1]) t.rod(at(-1, v), at(1, v), 0.045); for (const u of [-1, 0, 1]) t.rod(at(u, -1), at(u, 1), 0.045); t.dipoles(at, 4, 3, 0.45, false, 0.025, 0.16); for (const u of [-0.6, 0.6]) t.rod([0, y + u * 1.6, 1.4], [0.33, y + u * 1.6, 2.6], 0.07); }
