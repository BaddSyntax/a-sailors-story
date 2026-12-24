/* What each carrier aircraft covers on deck. The lengths are cut into six slices, each as wide as the aircraft is
   there, wings folded and wings spread (rotors turning for helicopters). Measured from the models: node src/tests/foot.ts */
export const AIRWINGS = ['hellcat', 'corsair', 'helldiver', 'avenger', 'wildcat', 'dauntless', 'swordfish', 'fulmar', 'zero', 'val', 'kate', 'f14', 'fa18', 'a6', 'ea6', 'a7', 'e2', 's3', 'sharrier', 'av8b', 'yak38', 'seaking', 'sh3', 'sh60', 'ka27', 'ka25'];
/** Tail end, nose, then the half width of each slice from the tail: folded, spread. */
export const SLICES: Record<string, [number[], number[]]> = {
  hellcat: [[-5.83, 4.32, 2.82, 2.43, 2.43, 2.43, 1.98, 1.75], [-5.83, 4.32, 2.82, 0.86, 1.11, 6.52, 6.53, 1.75]],
  corsair: [[-5.55, 4.44, 2.5, 0.49, 0.56, 2.76, 2.8, 1.75], [-5.55, 4.44, 2.5, 0.49, 0.56, 6.21, 6.25, 1.75]],
  helldiver: [[-6.48, 4.67, 2.95, 2.35, 3.69, 4.69, 3.34, 1.32], [-6.48, 4.67, 2.95, 2.35, 4.37, 7.58, 7.58, 1.32]],
  avenger: [[-7.23, 5.07, 3.25, 2.96, 2.96, 2.96, 2.67, 1.73], [-7.23, 5.07, 3.25, 1.37, 2.6, 8.25, 8.23, 1.73]],
  wildcat: [[-4.83, 4.02, 2.08, 2.28, 2.28, 2.27, 1.86, 1.29], [-4.83, 4.02, 2.08, 0.53, 2.68, 5.8, 5.79, 1.29]],
  dauntless: [[-5.91, 4.12, 2.72, 1.91, 1.21, 6.3, 6.33, 1.62], [-5.91, 4.12, 2.72, 1.91, 1.21, 6.3, 6.33, 1.62]],
  swordfish: [[-6.63, 4.28, 2.3, 1.87, 1.86, 1.81, 1.75, 1.62], [-6.63, 4.28, 2.3, 0.5, 0.57, 6.89, 6.93, 1.62]],
  fulmar: [[-6.97, 5.01, 2.7, 2.43, 2.43, 2.42, 1.98, 1.85], [-6.97, 5.01, 2.7, 2.42, 0.68, 7.07, 7.03, 1.85]],
  zero: [[-5.12, 3.85, 2.25, 2.25, 0.47, 5.5, 5.5, 1.84], [-5.12, 3.85, 2.25, 2.25, 0.47, 5.86, 6, 2.18]],
  val: [[-5.7, 4.37, 2.38, 0.99, 0.51, 5.55, 5.57, 1.89], [-5.7, 4.37, 2.38, 0.99, 0.51, 7.1, 7.19, 1.89]],
  kate: [[-5.72, 4.43, 2.65, 0.47, 3.25, 3.29, 3.29, 1.43], [-5.72, 4.43, 2.65, 0.47, 3.09, 7.76, 7.61, 1.43]],
  f14: [[-9.5, 10.1, 5.15, 4.58, 3.7, 2.76, 1.5, 0.6], [-9.5, 10.1, 5, 9.72, 8.78, 2.76, 1.5, 0.6]],
  fa18: [[-8.5, 8.52, 3.2, 4.06, 4.06, 1.44, 0.92, 0.55], [-8.5, 8.52, 3.2, 5.84, 5.86, 1.44, 0.92, 0.55]],
  a6: [[-8.3, 8.4, 3.12, 1.22, 3.79, 3.84, 3.44, 1.46], [-8.3, 8.4, 3.12, 1.22, 8.05, 7.7, 3.44, 1.46]],
  ea6: [[-8.95, 9.12, 3.12, 0.86, 3.83, 4.31, 1.61, 1], [-8.95, 9.12, 3.12, 0.86, 8.05, 6.4, 1.61, 1]],
  a7: [[-6.95, 6.76, 2.76, 3.52, 3.59, 3.57, 1.12, 0.67], [-6.95, 6.76, 2.76, 5.92, 5.92, 3.77, 1.12, 0.67]],
  e2: [[-8.72, 8.73, 4.65, 4.63, 4.58, 4.54, 4.92, 1.03], [-8.72, 8.73, 4.26, 3.37, 12.28, 12.28, 4.92, 1.03]],
  s3: [[-8.1, 8.07, 4.1, 3.2, 4.25, 4.27, 3.13, 1.02], [-8.1, 8.07, 4.1, 3.2, 10.48, 10.48, 3.13, 1.02]],
  sharrier: [[-7.5, 7.25, 2.1, 0.66, 3.85, 2.89, 1.19, 0.47], [-7.5, 7.25, 2.1, 0.66, 3.85, 2.89, 1.19, 0.47]],
  av8b: [[-7.05, 7.07, 2.12, 4.62, 4.62, 3.89, 1.21, 0.48], [-7.05, 7.07, 2.12, 4.62, 4.62, 3.89, 1.21, 0.48]],
  yak38: [[-8.1, 8.7, 1.9, 2.29, 2.3, 2.04, 1.03, 0.42], [-8.1, 8.7, 1.9, 3.65, 3.65, 2.04, 1.03, 0.42]],
  seaking: [[-10.15, 7.12, 1.9, 2.29, 1.74, 2.22, 2.43, 1.1], [-10.15, 11.9, 3.09, 7.74, 9.3, 9.45, 9.19, 7.4]],
  sh3: [[-10.18, 7.12, 1.9, 2.29, 1.74, 2.22, 2.43, 1.1], [-10.18, 11.9, 3.03, 7.74, 9.3, 9.45, 9.19, 7.4]],
  sh60: [[-9.12, 6.72, 2.15, 2.15, 1.28, 1.99, 1.66, 1.16], [-9.12, 10.43, 2.15, 6.45, 8, 8.18, 7.99, 6.41]],
  ka27: [[-7.25, 5.02, 2, 2.08, 1.28, 1.86, 1.26, 0.99], [-7.25, 8.65, 5.75, 7.44, 7.95, 7.95, 7.41, 5.89]],
  ka25: [[-7.17, 4.3, 1.54, 1.88, 0.83, 1.83, 1.06, 0.83], [-7.17, 8.57, 5.69, 7.36, 7.87, 7.87, 7.34, 5.83]],
};
/** Rectangles in the aircraft's own axes: middle, half length, half width. */
export interface Foot { b: [number, number, number][]; /** reach from the origin */ R: number }
export const box = (hl: number, hw: number): Foot => ({ b: [[0, hl, hw]], R: Math.hypot(hl, hw) });
const make = (q: number[]): Foot => {
  const n = q.length - 2, d = (q[1] - q[0]) / n, b: [number, number, number][] = []; let i = 0; while (i < n) { let j = i, w = q[2 + i]; while (j + 1 < n && Math.max(w, q[3 + j]) - Math.min(...q.slice(2 + i, 4 + j)) < 0.35) w = Math.max(w, q[3 + j++]); b.push([q[0] + d * (i + (j - i + 1) / 2), (d * (j - i + 1)) / 2, w]); i = j + 1; }
  return { b, R: Math.max(...b.map(([x, l, w]) => Math.hypot(Math.abs(x) + l, w))) };
};
const FEET = new Map<string, [Foot, Foot]>();
export function foot(type: string, spread: boolean): Foot { let f = FEET.get(type); if (!f) { const s = SLICES[type]; f = s ? [make(s[0]), make(s[1])] : [box(6, 3), box(6, 7)]; FEET.set(type, f); } return f[spread ? 1 : 0]; }
/** Work done so far, in outline comparisons. Searches are cut into pieces by this count, never by the clock, so that a battle runs the same everywhere. */
export const work = { n: 0 };
/** Do two footprints come within `gap` of each other? Positions and headings in the ship's axes. */
export function meets(A: Foot, ax: number, ay: number, ar: number, B: Foot, bx: number, by: number, br: number, gap = 0): boolean {
  const X = bx - ax, Y = by - ay, m = A.R + B.R + gap; work.n++; if (X * X + Y * Y > m * m) return false; work.n += 4; const ca = Math.cos(ar), sa = Math.sin(ar), cb = Math.cos(br), sb = Math.sin(br), c = Math.abs(ca * cb + sa * sb), s = Math.abs(ca * sb - sa * cb);
  for (const [p, l, w] of A.b) for (const [q, k, v] of B.b) { const dx = X + q * cb - p * ca, dy = Y + q * sb - p * sa; if (Math.abs(dx * ca + dy * sa) > l + k * c + v * s + gap || Math.abs(dy * ca - dx * sa) > w + k * s + v * c + gap || Math.abs(dx * cb + dy * sb) > k + l * c + w * s + gap || Math.abs(dy * cb - dx * sb) > v + l * s + w * c + gap) continue; return true; }
  return false;
}
/** How far the nose of a stowed aircraft reaches ahead of its middle. */
const NOSE = new Map<string, number>();
export const nose = (type: string) => { let n = NOSE.get(type); if (n === undefined) NOSE.set(type, (n = Math.max(...foot(type, false).b.map(([x, l]) => x + l)))); return n; };
