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
  kingfisher: { len: 10.2, span: 10.95, chord: 1.9, tip: 1.5, body: 0.62, tail: 3.8, nose: 'radial', col: hex(0x3d5063), belly: GREY, canopy: [-1.6, 1.5], fold: 'none', foldAt: 1, mark: 'star' },
};
const cache = new Map<string, Geo>();
/** state: parked on deck, folded for stowage, or flying with a turning propeller. */
export function plane(id: string, state: 'parked' | 'folded' | 'flying'): Geo {
  const k = id + state; let g = cache.get(k); if (!g) { g = propPlane(SPEC[id], state === 'folded', state === 'flying'); cache.set(k, g); } return g;
}
