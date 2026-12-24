import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { CELLS } from '../sim/cells.ts';

const mir = (p: P2[]): P2[] => [...p, ...p.map(([x, y]): P2 => [x, -y]).reverse()], WHITE = hex(0xb9bdbb), DK = hex(0x17191b);
/** Rounded cap built from stacked rings. */
export function dome(g: Geo, x: number, y: number, z: number, r: number, h: number, col: V3, seg = 18) {
  const n = 5; let r0 = r, z0 = z; for (let i = 1; i <= n; i++) { const a = (i / n) * Math.PI / 2, r1 = Math.max(0.02, Math.cos(a) * r), z1 = z + Math.sin(a) * h; g.cyl(x, y, z0, z1, r0, r0, col, i === n ? col : null, K.CANVAS, r1 / r0, seg); r0 = r1; z0 = z1; }
}
/** Outline of a rectangle with rounded corners. */
export const soft = (x: number, y: number, a: number, b: number, r: number, n = 4): P2[] => { const o: P2[] = []; for (const [sx, sy, q] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= n; i++) { const t = (q + i / n) * 1.5708; o.push([x + sx * (a - r) + Math.cos(t) * r, y + sy * (b - r) + Math.sin(t) * r]); } return o; };
const softLid = (l: number, w: number, r: number, col: V3) => { const g = new Geo(); g.prism(soft(-l / 2, 0, l / 2, w / 2, r, 2), 0, 0.12, shade(col, 0.75), shade(col, 1.1)); g.prism(soft(-l / 2, 0, l * 0.36, w * 0.34, r * 0.7, 1), 0.12, 0.17, shade(col, 0.85), col); return g; };
/** Flat hatch over a launch tube, hinged at x = 0 and reaching back to -l. */
const lid = (l: number, w: number, col: V3, round = false) => { const g = new Geo(); if (round) { g.cyl(-l / 2, 0, 0, 0.12, l / 2, w / 2, shade(col, 0.8), shade(col, 1.08), K.STEEL, 1, 14); g.cyl(-l / 2, 0, 0.12, 0.17, l * 0.3, w * 0.3, col, shade(col, 0.95), K.STEEL, 1, 8); } else { g.box(-l / 2, 0, 0, l, w, 0.09, shade(col, 0.7), shade(col, 1.12)); g.box(-l / 2, 0, 0.09, l * 0.7, w * 0.62, 0.03, col, shade(col, 0.98)); } return g; };

export function modernMount(id: string, p: Paint): MountModel | null {
  const S = shade(p.steel, 1.02), none = { ys: [] as number[], tx: 0, tz: 0, muzzle: 0 };
  switch (id) {
    case 'tasmcap': { const g = new Geo(); for (const [x, y] of CELLS.tasmcap) g.cyl(x, y, -0.35, -0.02, 0.5, 0.5, DK, DK, K.DARK, 1, 16); return { base: g, barrel: null, ...none, cells: CELLS.tasmcap, lid: lid(1.1, 1.1, shade(p.steel, 1.25), true), hinge: 0.55 }; }
    case 'ssn7': { const g = new Geo(); for (const [x, y] of CELLS.ssn7) g.cyl(x, y, -0.4, -0.02, 1.15, 0.75, DK, DK, K.DARK, 1, 18); return { base: g, barrel: null, ...none, cells: CELLS.ssn7, lid: lid(2.5, 1.7, shade(p.steel, 1.3), true), hinge: 1.25 }; }
    case 'ssn19': { const g = new Geo(); g.prism(soft(0, 0, 10.7, 7.75, 1.4), -0.6, 0, p.steel, shade(p.roof, 0.98), K.DECK); for (const [x, y] of CELLS.ssn19) { g.prism(soft(x, y, 1.95, 1.5, 0.7), 0, 0.12, S, shade(p.roof, 0.72)); g.cyl(x + 0.1, y, 0.11, 0.14, 1.05, 1.05, DK, DK, K.DARK, 1, 16); } return { base: g, barrel: null, ...none, cells: CELLS.ssn19, lid: softLid(3.6, 2.75, 0.62, shade(p.steel, 0.98)), hinge: 1.8, lidZ: 0.12 }; }
    case 'san6s': { const g = new Geo(); for (const [x, y] of CELLS.san6s) { g.cyl(x, y, 0, 0.18, 2.3, 2.3, S, shade(p.roof, 0.85), K.STEEL, 1, 22); g.cyl(x, y, 0.18, 0.2, 0.86, 0.86, DK, DK, K.DARK, 1, 14); for (let i = 0; i < 8; i++) { const a = i * 0.785; g.box(x + Math.cos(a) * 1.75, y + Math.sin(a) * 1.75, 0.18, 0.3, 0.3, 0.1, S, S); } } return { base: g, barrel: null, ...none, cells: CELLS.san6s, lid: lid(1.96, 1.96, S, true), hinge: 0.98, lidZ: 0.2 }; }
    case 'san6': { const g = new Geo(); g.prism(soft(0, 0, 7.5, 6.9, 1.2), -1.4, 0, p.steel, shade(p.roof, 0.98), K.DECK); for (const [x, y] of CELLS.san6) { g.cyl(x, y, 0, 0.18, 1.85, 1.85, S, shade(p.roof, 0.85), K.STEEL, 1, 20); g.cyl(x, y, 0.18, 0.2, 0.86, 0.86, DK, DK, K.DARK, 1, 14); for (let i = 0; i < 8; i++) { const a = i * 0.785; g.box(x + Math.cos(a) * 1.4, y + Math.sin(a) * 1.4, 0.18, 0.3, 0.3, 0.1, S, S); } } return { base: g, barrel: null, ...none, cells: CELLS.san6, lid: lid(1.96, 1.96, S, true), hinge: 0.98, lidZ: 0.2 }; }
    case 'san9': { const g = new Geo(); g.box(0, 0, -0.6, 6.4, 6.2, 0.6, p.steel, p.roof, K.DECK); for (const [x, y] of CELLS.san9) { g.cyl(x, y, 0, 0.16, 1.25, 1.25, S, shade(p.roof, 0.88), K.STEEL, 1, 22); g.cyl(x, y, 0.17, 0.18, 0.5, 0.5, DK, DK, K.DARK, 1, 14); } return { base: g, barrel: null, ...none, cells: CELLS.san9, lid: lid(1.15, 1.15, S, true), hinge: 0.57, lidZ: 0.17 }; }
  }
  return null;
}
