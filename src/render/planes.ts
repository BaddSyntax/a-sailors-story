import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';

/** Outline description for a propeller aircraft seen mostly from above. Metres. */
interface Prop { len: number; span: number; chord: number; tip: number; body: number; tail: number; nose: 'radial' | 'inline'; col: V3; belly: V3; canopy: [number, number]; fold: 'back' | 'up' | 'none'; foldAt: number; gull?: number; mark: 'star' | 'cross' | 'sun' | 'roundel' }

export function insignia(g: Geo, x: number, y: number, z: number, r: number, mark: Prop['mark']) {
  const w = hex(0xd9d9d2);
  if (mark === 'star') { g.box(x, y, z, r * 0.62, r * 4, 0.012, w, w, K.CANVAS); g.cyl(x, y, z, z + 0.016, r, r, hex(0x24325a), hex(0x24325a), K.CANVAS, 1, 16); const p: P2[] = []; for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, k = i % 2 ? 0.38 : 0.95; p.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]); } g.prism(p, z, z + 0.024, w, w, K.CANVAS); }
  else if (mark === 'cross') { const b = hex(0x1b1b1b); g.box(x, y, z, r * 2, r * 0.7, 0.01, w, w, K.CANVAS); g.box(x, y, z, r * 0.7, r * 2, 0.01, w, w, K.CANVAS); g.box(x, y, z + 0.01, r * 2, r * 0.36, 0.01, b, b, K.CANVAS); g.box(x, y, z + 0.01, r * 0.36, r * 2, 0.01, b, b, K.CANVAS); }
  else { const rings: [number, number][] = mark === 'sun' ? [[1, 0xa8262a]] : [[1.2, 0xc9b23a], [1, 0x24325a], [0.62, 0xd9d9d2], [0.36, 0xa8262a]]; rings.forEach(([k, c], i) => g.cyl(x, y, z, z + 0.012 + i * 0.006, r * k, r * k, hex(c), hex(c), K.CANVAS, 1, 16)); }
}

function propPlane(o: Prop, folded: boolean, flying: boolean): Geo {
  const g = new Geo(), dk = hex(0x1b1f23), h = o.span / 2, L = o.len, nose = L * 0.4, wx = L * 0.13, b = o.body, foldY = h * o.foldAt;
  const zw = -b * 0.25, wing = (y0: number, y1: number, s: number, out: Geo, X0 = 0, Y0 = 0) => {
    const ch = (y: number) => o.chord + (o.tip - o.chord) * Math.pow(y / h, 1.3), pts: P2[] = [];
    for (let i = 0; i <= 6; i++) { const y = y0 + ((y1 - y0) * i) / 6, e = y > h * 0.93 ? 0.55 : 1; pts.push([wx + ch(y) * 0.42 * e - X0, s * y - Y0]); }
    for (let i = 6; i >= 0; i--) { const y = y0 + ((y1 - y0) * i) / 6, e = y > h * 0.93 ? 0.55 : 1; pts.push([wx - ch(y) * 0.58 * e - X0, s * y - Y0]); }
    out.prism(pts, zw, zw + 0.16, o.belly, o.col, K.CANVAS); const a = y0 + (y1 - y0) * 0.45, d = y1 - (y1 - y0) * 0.06;
    out.prism([[wx - ch(a) * 0.40 - X0, s * a - Y0], [wx - ch(d) * 0.38 - X0, s * d - Y0], [wx - ch(d) * 0.42 - X0, s * d - Y0], [wx - ch(a) * 0.44 - X0, s * a - Y0]], zw + 0.16, zw + 0.17, dk, shade(o.col, 0.6), K.CANVAS);
  };
  // Fuselage, engine and tail.
  g.tube([-L * 0.56, 0, b * 0.35], [-L * 0.1, 0, 0.05], b * 0.18, b * 0.92, o.col, 12, K.CANVAS); g.tube([-L * 0.1, 0, 0.05], [nose * 0.72, 0, 0], b * 0.92, b, o.col, 12, K.CANVAS);
  if (o.nose === 'radial') { g.tube([nose * 0.62, 0, 0], [nose, 0, 0], b * 1.08, b * 1.02, o.col, 14, K.CANVAS); g.tube([nose, 0, 0], [nose + 0.02, 0, 0], b * 0.86, b * 0.86, dk, 14, K.DARK); g.tube([nose, 0, 0], [nose + 0.45, 0, 0], b * 0.36, b * 0.1, dk, 8); for (const s of [1, -1]) g.box(nose * 0.58, s * b * 0.98, -b * 0.3, 0.35, 0.12, 0.5, dk, dk, K.DARK); }
  else g.tube([nose * 0.7, 0, 0], [nose + 0.6, 0, 0], b * 0.95, b * 0.12, o.col, 12, K.CANVAS);
  const [c0, c1] = o.canopy; g.tube([c0, 0, b * 0.72], [c1, 0, b * 0.72], b * 0.42, b * 0.5, hex(0x7f949c), 8, K.CANVAS); for (let x = c0 + 0.5; x < c1; x += 0.7) g.tube([x, 0, b * 0.72], [x + 0.07, 0, b * 0.72], b * 0.53, b * 0.53, o.col, 8, K.CANVAS);
  const t = o.tail / 2; g.prism([[-L * 0.42, -0.2], [-L * 0.45, -t * 0.9], [-L * 0.5, -t], [-L * 0.565, -t * 0.9], [-L * 0.58, -0.3], [-L * 0.58, 0.3], [-L * 0.565, t * 0.9], [-L * 0.5, t], [-L * 0.45, t * 0.9], [-L * 0.42, 0.2]], b * 0.4, b * 0.4 + 0.1, o.belly, o.col, K.CANVAS); g.box(-L * 0.52, 0, b * 0.4, L * 0.12, 0.1, 1.5, o.col, o.col, K.CANVAS);
  if (flying) { g.cyl(nose + 0.3, 0, -0.02, 0, 0.12, L * 0.17, hex(0x3a3f42), hex(0x4c5254), K.GRATE, 1, 16); } else for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.4; g.tube([nose + 0.3, 0, 0], [nose + 0.3, Math.cos(a) * L * 0.17, Math.sin(a) * L * 0.17], 0.13, 0.07, dk, 4); }
  for (const s of [1, -1]) {
    wing(b * 0.5, folded ? foldY : h, s, g);
    if (!folded) insignia(g, wx - 0.1, s * h * 0.68, zw + 0.17, Math.min(0.75, o.tip * 0.42), o.mark);
    else if (o.fold === 'back') { const w = new Geo(); wing(foldY, h, 1, w, wx, foldY); g.add(w, wx - o.chord * 0.25, s * (foldY + 0.15), 0.75, Math.PI / 2 + s * 0.06); }
    else if (o.fold === 'up') { const l = h - foldY; g.prism([[wx + o.chord * 0.36, s * foldY], [wx + o.chord * 0.36, s * (foldY - 0.22)], [wx - o.chord * 0.5, s * (foldY - 0.22)], [wx - o.chord * 0.5, s * foldY]], zw, zw + l * 0.8, o.belly, o.col, K.CANVAS); }
  }
  return g;
}
const BLUE = hex(0x2c3f57), GREY = hex(0x9aa5ab);
const SPEC: Record<string, Prop> = {
  hellcat: { len: 10.2, span: 13.06, chord: 3.0, tip: 1.7, body: 0.78, tail: 5.6, nose: 'radial', col: BLUE, belly: GREY, canopy: [-0.7, 1.1], fold: 'back', foldAt: 0.3, mark: 'star' },
  helldiver: { len: 11.2, span: 15.16, chord: 3.3, tip: 1.8, body: 0.8, tail: 6.0, nose: 'radial', col: BLUE, belly: GREY, canopy: [-2.4, 1.6], fold: 'up', foldAt: 0.42, mark: 'star' },
  avenger: { len: 12.2, span: 16.5, chord: 3.7, tip: 2.0, body: 0.95, tail: 6.6, nose: 'radial', col: BLUE, belly: GREY, canopy: [-2.6, 2.0], fold: 'back', foldAt: 0.3, mark: 'star' },
  corsair: { len: 10.2, span: 12.5, chord: 2.9, tip: 1.7, body: 0.75, tail: 5.0, nose: 'radial', col: BLUE, belly: GREY, canopy: [-1.6, 0.0], fold: 'up', foldAt: 0.45, mark: 'star' },
  ar196: { len: 11.0, span: 12.4, chord: 2.6, tip: 2.0, body: 0.7, tail: 4.4, nose: 'radial', col: hex(0x4c5a4a), belly: hex(0x9fb0b6), canopy: [-2.4, 1.2], fold: 'none', foldAt: 1, mark: 'cross' },
  walrus: { len: 11.5, span: 14.0, chord: 1.9, tip: 1.6, body: 0.75, tail: 4.2, nose: 'inline', col: hex(0x5a655c), belly: hex(0xa7b2b4), canopy: [1.0, 3.2], fold: 'none', foldAt: 1, mark: 'roundel' },
  kingfisher: { len: 10.2, span: 10.95, chord: 1.9, tip: 1.5, body: 0.62, tail: 3.8, nose: 'radial', col: hex(0x3d5063), belly: GREY, canopy: [-1.6, 1.5], fold: 'none', foldAt: 1, mark: 'star' },
};

interface Jet { len: number; span: number; w: number; col: number; belly?: number; nose: number; canopy: [number, number, number]; wing: P2[]; tail: P2[]; fins: [number, number, number, number][]; intakes?: [number, number, number, number]; eng?: [number, number, number][]; exhaust?: [number, number, number]; foldY?: number; folded?: P2[]; swept?: P2[]; dome?: [number, number]; pods?: [number, number, number, number][]; deck?: [number, number] }
/** x forward and y outboard, in metres from the middle of the aircraft; half planforms are mirrored. */
function jet(o: Jet, state: string): Geo {
  const g = new Geo(), c = hex(o.col), b = hex(o.belly ?? 0xb9bfc1), dk = hex(0x23272a), L = o.len / 2, lite = shade(c, 1.07);
  // Fuselage: ogival nose, slab body, tapering tail.
  const seg: [number, number, number][] = [[L, 0.06, 0], [L - o.nose * 0.35, o.w * 0.42, 0.02], [L - o.nose, o.w * 0.72, 0.06], [L * 0.35, o.w, 0.1], [-L * 0.45, o.w, 0.1], [-L * 0.86, o.w * 0.62, 0.12]]; for (let i = 0; i < seg.length - 1; i++) { const [x0, r0, z0] = seg[i], [x1, r1, z1] = seg[i + 1]; g.tube([x1, 0, z1], [x0, 0, z0], r1, r0, i < 1 ? shade(c, 0.8) : c, 14, K.CANVAS); }
  const mir = (pts: P2[], z: number, t: number, col: V3) => { for (const s of [1, -1]) { const p = pts.map(([x, y]): P2 => [x, y * s]); g.prism(p, z, z + t, b, col, K.CANVAS); } };
  const clip = (pts: P2[], y1: number): P2[] => { const out: P2[] = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; if (p[1] <= y1) out.push(p); if ((p[1] <= y1) !== (q[1] <= y1)) { const f = (y1 - p[1]) / (q[1] - p[1]); out.push([p[0] + (q[0] - p[0]) * f, y1]); } }); return out; };
  if (state === 'folded' && o.swept) mir(o.swept, 0.12, 0.16, lite); else if (state === 'folded' && o.foldY) { mir(clip(o.wing, o.foldY), 0.12, 0.16, lite); const xs = o.wing.filter((p) => p[1] > o.foldY! * 0.9).map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), h = o.span / 2 - o.foldY; for (const s of [1, -1]) g.prism([[x0, s * o.foldY], [x1 + 0.3, s * o.foldY], [x1 + 0.3, s * (o.foldY - 0.22)], [x0, s * (o.foldY - 0.22)]], 0.15, 0.15 + h * 0.85, b, lite, K.CANVAS); } else { mir(o.wing, 0.12, 0.16, lite); }
  mir(o.tail, 0.14, 0.12, lite);
  if (state !== 'folded') for (const s of [1, -1]) { const ys = Math.max(...o.wing.map((p) => p[1])), xm = o.wing.filter((p) => p[1] > ys * 0.6).reduce((a, p) => a + p[0], 0) / Math.max(1, o.wing.filter((p) => p[1] > ys * 0.6).length); if (s > 0) insignia(g, xm, s * ys * 0.7, 0.29, Math.min(0.55, o.span * 0.045), 'star'); }
  for (const [x, y, l, h] of o.fins) for (const s of y ? [1, -1] : [1]) { const p: P2[] = [[x + l / 2, y * s - 0.07], [x + l / 2, y * s + 0.07], [x - l / 2, y * s + 0.09], [x - l / 2, y * s - 0.09]]; g.prism(p, 0.1, h * 0.55, c, lite, K.CANVAS); g.prism(p.map(([a, q]): P2 => [x - l * 0.18 + (a - x) * 0.6, q]), h * 0.55, h, c, shade(c, 0.9), K.CANVAS); }
  if (o.intakes) { const [x, y, l, w] = o.intakes; for (const s of [1, -1]) { g.box(x, s * y, -0.55, l, w, 1.15, c, lite, K.CANVAS); g.box(x + l / 2 + 0.03, s * y, -0.45, 0.06, w * 0.8, 0.9, dk, dk, K.DARK); } }
  if (o.deck) g.box(o.deck[0], 0, -0.3, o.deck[1], 3.4, 0.75, c, lite, K.CANVAS);
  for (const [x, y, r] of o.eng ?? []) for (const s of [1, -1]) { g.tube([x - r * 2.4, s * y, -0.75], [x + r * 1.8, s * y, -0.75], r * 0.7, r, c, 12, K.CANVAS); g.tube([x + r * 1.8, s * y, -0.75], [x + r * 1.85, s * y, -0.75], r * 0.85, r * 0.85, dk, 12, K.DARK); }
  if (o.exhaust) { const [x, y, r] = o.exhaust; for (const s of y ? [1, -1] : [1]) g.tube([x - r * 1.5, s * y, 0.05], [x, s * y, 0.05], r * 0.82, r, dk, 12, K.STEEL); }
  const [c0, c1, cw] = o.canopy; g.tube([c0, 0, o.w * 0.72], [(c0 + c1) / 2, 0, o.w * 0.8], cw * 0.7, cw, hex(0x26343c), 10, K.CANVAS); g.tube([(c0 + c1) / 2, 0, o.w * 0.8], [c1, 0, o.w * 0.5], cw, cw * 0.4, hex(0x33444d), 10, K.CANVAS); g.tube([(c0 + c1) / 2, 0, o.w * 0.8], [(c0 + c1) / 2 + 0.1, 0, o.w * 0.8], cw * 1.04, cw * 1.04, c, 10, K.CANVAS);
  for (const [x, y, l, r] of o.pods ?? []) for (const s of [1, -1]) g.tube([x - l / 2, s * y, -0.35], [x + l / 2, s * y, -0.35], r, r * 0.35, hex(0xd6d6cf), 8, K.CANVAS);
  if (o.dome) { const [x, r] = o.dome; g.box(x, 0, 0.8, 1.2, 0.3, 1.1, c, c, K.CANVAS); g.cyl(x, 0, 1.9, 2.5, r, r, c, lite, K.CANVAS, 1, 30); g.cyl(x, 0, 2.5, 2.62, r * 0.75, r * 0.7, c, shade(c, 0.93), K.CANVAS, 1, 26); g.box(x, 0, 2.52, r * 1.96, 0.5, 0.03, dk, dk, K.CANVAS); for (const s of [1, -1]) { const ex = x + 3.2, ey = o.span * 0.19; g.tube([ex - 3.4, s * ey, 0], [ex, s * ey, 0], 0.35, 0.55, c, 10, K.CANVAS); if (state === 'flying') g.cyl(ex + 0.25, s * ey, 0.0, 0.04, 0.15, 2.05, hex(0x3a3f42), hex(0x4c5254), K.GRATE, 1, 16); else for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.5; g.tube([ex + 0.2, s * ey, 0], [ex + 0.2, s * ey + Math.cos(a) * 2, Math.sin(a) * 2], 0.16, 0.1, dk, 4); } } }
  return g;
}
interface Helo { len: number; w: number; rotor: number; blades: number; col: number; boom: number; coax?: boolean; fold: boolean; mark: number; radome?: boolean; sponson?: boolean }
function helo(o: Helo, state: string): Geo {
  const g = new Geo(), c = hex(o.col), lite = shade(c, 1.08), dk = hex(0x24292c), L = o.len, nose = L * 0.42, cab = L * 0.55;
  g.tube([nose - cab, 0, 0], [nose - 1, 0, 0], o.w, o.w, c, 14, K.CANVAS); g.tube([nose - 1, 0, 0], [nose, 0, -0.2], o.w, o.w * 0.45, c, 14, K.CANVAS); g.tube([nose - 1.5, 0, o.w * 0.25], [nose - 0.35, 0, o.w * 0.1], o.w * 0.88, o.w * 0.55, hex(0x2b3b43), 12, K.CANVAS); g.box(nose - 1.15, 0, o.w * 0.5, 1.4, 0.12, o.w * 0.5, c, c, K.CANVAS);
  g.tube([nose - cab, 0, 0.1], [-L * 0.58, 0, o.boom], o.w * 0.75, 0.28, c, 10, K.CANVAS); g.box(nose - cab * 0.55, 0, o.w * 0.75, cab * 0.55, o.w * 1.05, 0.65, c, lite, K.CANVAS); for (const s of [1, -1]) { g.tube([nose - cab * 0.25, s * o.w * 0.42, o.w * 1.05], [nose - cab * 0.19, s * o.w * 0.42, o.w * 1.05], 0.3, 0.3, dk, 10, K.DARK); if (o.sponson) g.tube([nose - cab * 0.75, s * (o.w + 0.75), -0.7], [nose - cab * 0.35, s * (o.w + 0.75), -0.7], 0.4, 0.28, c, 8, K.CANVAS); }
  if (o.coax) { g.box(-L * 0.52, 0, 0.3, 1.1, 3.6, 0.12, c, lite, K.CANVAS); for (const s of [1, -1]) g.box(-L * 0.53, s * 1.8, -0.2, 1.4, 0.12, 1.6, c, lite, K.CANVAS); } else { g.box(-L * 0.55, 0, 0.2, 1.1, 0.16, 2.0, c, lite, K.CANVAS); g.box(-L * 0.53, 0.8, 0.9, 0.8, 1.7, 0.1, c, lite, K.CANVAS); }
  if (o.radome) g.cyl(nose - 0.9, 0, -o.w - 0.35, -o.w * 0.6, 0.9, 0.9, dk, dk, K.CANVAS); insignia(g, nose - cab * 0.95, 0, o.w * 0.8 + 0.1, 0.42, o.mark ? 'sun' : 'star');
  if (state !== 'flying') { const zs = o.coax ? [1.7, 2.7] : [1.75]; g.cyl(nose - cab * 0.5, 0, 0.9, zs[zs.length - 1] + 0.15, 0.24, 0.2, dk, dk); for (const z of zs) for (let i = 0; i < o.blades; i++) { const a = o.fold ? Math.PI + (i - (o.blades - 1) / 2) * 0.1 : (i / o.blades) * 6.283; g.prism([[0.4, -0.2], [o.rotor * 0.98, -0.2], [o.rotor * 0.98, 0.2], [0.4, 0.2]].map(([x, yy]): P2 => [nose - cab * 0.5 + x * Math.cos(a) - yy * Math.sin(a), x * Math.sin(a) + yy * Math.cos(a)]), z, z + 0.06, dk, hex(0x33393c), K.CANVAS); } }
  return g;
}
/** Turning rotor, drawn as its own mesh so it can spin. */
export function rotor(id: string): Geo | null { const o = HELOS[id]; if (!o) return null; const g = new Geo(); for (const [z, off] of o.coax ? [[1.7, 0], [2.7, 0.5]] : [[1.75, 0]]) for (let i = 0; i < o.blades; i++) { const a = ((i + off) / o.blades) * 6.283; g.prism([[0.3, -0.22], [o.rotor, -0.26], [o.rotor, 0.26], [0.3, 0.22]].map(([x, yy]): P2 => [x * Math.cos(a) - yy * Math.sin(a), x * Math.sin(a) + yy * Math.cos(a)]), z, z + 0.05, hex(0x2c3134), hex(0x3a4043), K.CANVAS); } g.cyl(0, 0, 0.9, 2, 0.28, 0.22, hex(0x24292c), hex(0x24292c)); return g; }
export const rotorX = (id: string) => { const o = HELOS[id]; return o ? o.len * 0.42 - o.len * 0.275 : 0; };
const GULL = 0x8d9599, LOWVIS = 0x767f85;
const JETS: Record<string, Jet> = {
  f14: { len: 19.1, span: 19.5, w: 0.95, col: GULL, nose: 4.5, canopy: [2.2, 6.4, 0.5], wing: [[3.2, 1], [2.6, 2.6], [1.2, 9.75], [-0.4, 9.75], [-2.2, 2.6], [-4.5, 2.2], [-4.5, 1]], swept: [[4.6, 1], [1.2, 2.6], [-5.6, 5.8], [-6.9, 5.4], [-5.8, 2.2], [-5.8, 1]], tail: [[-5.4, 1.6], [-7.6, 4.9], [-9.1, 5.0], [-8.4, 1.6]], fins: [[-6.8, 1.55, 3.4, 2.7]], intakes: [-2.8, 1.62, 12.4, 1.05], deck: [-4.2, 9.2], exhaust: [-9.3, 1.5, 0.62], pods: [[1.4, 0.45, 3.9, 0.19]] },
  fa18: { len: 17.1, span: 11.4, w: 0.8, col: LOWVIS, nose: 4, canopy: [2.6, 6.0, 0.48], wing: [[5.6, 0.6], [2.6, 1.6], [1.5, 1.9], [0.2, 5.7], [-2.0, 5.7], [-2.5, 0.8]], tail: [[-5.4, 1.1], [-7.4, 3.4], [-8.6, 3.4], [-8.0, 1.1]], fins: [[-4.8, 1.35, 2.7, 2.6]], intakes: [-2.1, 1.05, 9.6, 0.75], exhaust: [-8.2, 0.55, 0.52], foldY: 4.1, pods: [[-0.8, 5.75, 2.9, 0.1]] },
  a6: { len: 16.7, span: 16.2, w: 1.15, col: GULL, nose: 2.6, canopy: [2.4, 5.0, 0.75], wing: [[2.8, 1], [0.1, 8.1], [-1.4, 8.1], [-2.2, 1]], tail: [[-5.2, 0.4], [-6.9, 3.1], [-8.0, 3.1], [-7.4, 0.4]], fins: [[-6.4, 0, 2.6, 3.0]], intakes: [2.4, 1.15, 5.4, 0.7], foldY: 3.8, pods: [[0.2, 2.6, 3.9, 0.18], [-0.1, 4.2, 3.9, 0.18]] },
  ea6: { len: 18.2, span: 16.2, w: 1.15, col: GULL, nose: 2.6, canopy: [1.6, 6.2, 0.75], wing: [[2.2, 1], [-0.5, 8.1], [-2.0, 8.1], [-2.8, 1]], tail: [[-5.8, 0.4], [-7.5, 3.1], [-8.6, 3.1], [-8.0, 0.4]], fins: [[-7.0, 0, 2.8, 3.1]], intakes: [2.4, 1.15, 5.4, 0.7], foldY: 3.8, pods: [[-0.4, 2.6, 4.2, 0.24], [-0.7, 4.2, 4.2, 0.24]] },
  a7: { len: 14.1, span: 11.8, w: 0.85, col: GULL, nose: 1.8, canopy: [2.6, 5.0, 0.46], wing: [[2.4, 0.8], [-0.8, 5.9], [-2.2, 5.9], [-2.0, 0.8]], tail: [[-3.8, 0.7], [-5.7, 2.75], [-6.9, 2.75], [-6.4, 0.7]], fins: [[-4.8, 0, 3.0, 2.9]], exhaust: [-6.9, 0, 0.55], foldY: 3.7, pods: [[-0.1, 2.5, 2.8, 0.17]] },
  e2: { len: 17.5, span: 24.6, w: 1.05, col: GULL, nose: 2, canopy: [5.2, 7.4, 0.8], wing: [[2.4, 0.9], [1.8, 12.3], [0.4, 12.3], [-0.6, 0.9]], tail: [[-6.6, 0.3], [-6.9, 4.0], [-8.2, 4.0], [-8.4, 0.3]], fins: [[-7.6, 3.9, 1.9, 1.6], [-7.6, 1.5, 1.7, 1.3]], foldY: 3.4, dome: [-0.8, 3.65] },
  s3: { len: 16.3, span: 20.9, w: 1.25, col: GULL, nose: 2.2, canopy: [4.2, 6.6, 0.9], wing: [[2.0, 1.1], [-0.4, 10.45], [-1.8, 10.45], [-2.4, 1.1]], tail: [[-5.0, 0.4], [-6.6, 4.1], [-7.7, 4.1], [-7.4, 0.4]], fins: [[-6.0, 0, 3.0, 3.4]], eng: [[0.9, 2.5, 0.75]], foldY: 4.2 },
};
const HELOS: Record<string, Helo> = {
  sh3: { len: 16.7, w: 1.15, rotor: 9.45, blades: 5, col: 0x8d9599, boom: 1.0, fold: true, mark: 0, sponson: true },
  sh60: { len: 15.3, w: 1.15, rotor: 8.2, blades: 4, col: 0x767f85, boom: 0.8, fold: true, mark: 0, radome: true },
  ka27: { len: 11.3, w: 1.2, rotor: 7.95, blades: 3, col: 0x7f949c, boom: 0.3, coax: true, fold: true, mark: 1, radome: true },
  ka25: { len: 9.8, w: 1.1, rotor: 7.85, blades: 3, col: 0x7b9097, boom: 0.3, coax: true, fold: true, mark: 1, radome: true },
};
/** Painted metal with panel lines, exhaust grime and a little wear. */
export function planeMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.08, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;varying vec3 vPN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vPN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vP;varying vec3 vPN;float ph(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float pn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ph(i),ph(i+vec2(1,0)),f.x),mix(ph(i+vec2(0,1)),ph(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      {float px=max(fwidth(vP.x),fwidth(vP.y)),n=1.-smoothstep(.05,.22,px);vec2 q=vP.xy/vec2(1.35,.95);q.x+=floor(q.y)*.37;float l=min(smoothstep(0.,.018+px*.6,.5-abs(fract(q.x)-.5)),smoothstep(0.,.025+px*.8,.5-abs(fract(q.y)-.5)));
      diffuseColor.rgb*=mix(1.,mix(.72,1.,l),n*.8)*(.9+.2*ph(floor(q)))*(.84+.32*pn(vP.xy*vec2(.35,1.6)));
      float soot=smoothstep(.45,.9,pn(vec2(vP.x*.25,vP.y*3.)))*smoothstep(1.,-5.,vP.x)*smoothstep(1.8,.2,abs(vP.y));diffuseColor.rgb*=1.-.3*soot;}`);
  }; return m;
}
const cache = new Map<string, Geo>();
/** state: parked on deck, folded for stowage, or flying with a turning propeller. */
export function plane(id: string, state: 'parked' | 'folded' | 'flying'): Geo {
  const k = id + state; let g = cache.get(k); if (!g) { g = JETS[id] ? jet(JETS[id], state) : HELOS[id] ? helo(HELOS[id], state) : propPlane(SPEC[id], state === 'folded', state === 'flying'); cache.set(k, g); } return g;
}
/** A missile, nose forward, centred on its middle. */
export function missileGeo(len: number, dia: number, id = ''): Geo {
  const k = `m${id}${len}/${dia}`; let g = cache.get(k); if (g) return g; g = new Geo(); const L = len / 2, r = dia / 2, big = dia > 0.6, body = hex(id.startsWith('ss') || id.startsWith('sa') ? 0x8f9896 : 0xd9dad5), dk = hex(0x3a3f42);
  g.tube([-L, 0, 0], [L * 0.72, 0, 0], r, r, body, 10, K.CANVAS); g.tube([L * 0.72, 0, 0], [L, 0, 0], r, r * 0.12, big ? dk : body, 10, K.CANVAS); g.tube([-L - 0.02, 0, 0], [-L, 0, 0], r * 0.7, r * 0.7, dk, 10, K.DARK); const f = big ? 2.4 : 2.6;
  for (const s of [1, -1]) { g.prism([[L * 0.1, s * r * 0.6], [-L * 0.12, s * r * f * (big ? 1.5 : 1)], [-L * 0.28, s * r * f * (big ? 1.5 : 1)], [-L * 0.3, s * r * 0.6]], -0.02, 0.03, body, body, K.CANVAS); g.prism([[-L * 0.72, s * r * 0.6], [-L * 0.86, s * r * f], [-L, s * r * f], [-L, s * r * 0.6]], -0.02, 0.03, body, body, K.CANVAS); g.box(-L * 0.86, 0, s > 0 ? r * 0.8 : -r * f, len * 0.12, 0.04, r * (f - 0.8), body, body, K.CANVAS); }
  cache.set(k, g); return g;
}
