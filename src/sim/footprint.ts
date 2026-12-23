/* What each carrier aircraft covers on deck. The lengths are cut into six slices, each as wide as the aircraft is
   there, wings folded and wings spread (rotors turning for helicopters). Measured from the models: node src/tests/foot.ts */
export const AIRWINGS = ['hellcat', 'corsair', 'helldiver', 'avenger', 'wildcat', 'dauntless', 'swordfish', 'fulmar', 'zero', 'val', 'kate', 'f14', 'fa18', 'a6', 'ea6', 'a7', 'e2', 's3', 'sharrier', 'av8b', 'yak38', 'seaking', 'sh3', 'sh60', 'ka27', 'ka25'];
/** Tail end, nose, then the half width of each slice from the tail: folded, spread. */
export const SLICES: Record<string, [number[], number[]]> = {
  hellcat: [[-5.74, 4.4, 2.82, 2.43, 2.43, 2.42, 1.98, 1.75], [-5.74, 4.4, 2.82, 0.57, 1.69, 6.52, 6.53, 1.75]],
  corsair: [[-5.55, 4.6, 2.5, 0.48, 0.56, 2.78, 2.8, 1.75], [-5.55, 4.6, 2.5, 0.48, 0.56, 6.23, 6.25, 1.75]],
  helldiver: [[-6.3, 4.8, 2.95, 1.86, 4.69, 4.69, 3.33, 1.32], [-6.3, 4.8, 2.95, 1.86, 5.35, 7.58, 7.55, 1.32]],
  avenger: [[-7.08, 5.2, 3.25, 2.96, 2.96, 2.96, 2.67, 1.73], [-7.08, 5.2, 3.25, 1.14, 3.04, 8.25, 8.23, 1.73]],
  wildcat: [[-4.8, 4.07, 2.25, 2.28, 2.28, 2.27, 1.86, 1.29], [-4.8, 4.07, 2.08, 0.52, 2.98, 5.8, 5.79, 1.29]],
  dauntless: [[-5.9, 4.2, 2.72, 1.62, 2.28, 6.31, 6.33, 1.44], [-5.9, 4.2, 2.72, 1.62, 2.28, 6.31, 6.33, 1.44]],
  swordfish: [[-6.65, 4.3, 2.3, 1.87, 1.87, 1.82, 1.77, 1.42], [-6.65, 4.3, 2.3, 0.49, 0.56, 6.82, 6.93, 1.42]],
  fulmar: [[-7, 5.1, 2.7, 2.43, 2.43, 2.42, 1.98, 1.44], [-7, 5.1, 2.7, 2.39, 1.12, 7.07, 7.01, 1.44]],
  zero: [[-5.18, 3.9, 2.25, 2.25, 0.47, 5.5, 5.5, 1.27], [-5.18, 3.9, 2.25, 2.25, 0.47, 5.86, 6, 1.27]],
  val: [[-5.8, 4.4, 2.38, 0.99, 0.5, 5.55, 5.57, 1.83], [-5.8, 4.4, 2.38, 0.99, 0.5, 6.84, 7.18, 1.83]],
  kate: [[-5.85, 4.42, 2.65, 0.56, 3.25, 3.29, 3.29, 1.43], [-5.85, 4.42, 2.65, 0.56, 3.3, 7.76, 7.7, 1.43]],
  f14: [[-9.5, 10.1, 5.15, 4.58, 3.7, 2.76, 1.5, 0.58], [-9.5, 10.1, 5, 9.72, 8.78, 2.76, 1.5, 0.58]],
  fa18: [[-8.5, 8.52, 3.2, 4.06, 4.06, 1.44, 0.92, 0.55], [-8.5, 8.52, 3.2, 5.84, 5.86, 1.44, 0.92, 0.55]],
  a6: [[-8.3, 8.34, 3.12, 1.22, 3.79, 3.84, 3.46, 1.47], [-8.3, 8.34, 3.12, 1.22, 8.05, 7.7, 3.46, 1.47]],
  ea6: [[-8.95, 9.06, 3.12, 0.86, 3.82, 4.31, 1.64, 1], [-8.95, 9.06, 3.12, 0.86, 8.05, 6.6, 1.64, 1]],
  a7: [[-6.95, 6.72, 2.76, 3.52, 3.59, 3.57, 1.12, 0.67], [-6.95, 6.72, 2.76, 5.92, 5.92, 3.89, 1.12, 0.67]],
  e2: [[-8.72, 8.68, 4.65, 4.63, 4.58, 4.54, 5.19, 1.03], [-8.72, 8.68, 4.26, 3.36, 12.28, 12.28, 5.19, 1.03]],
  s3: [[-8.1, 8.02, 4.1, 3.2, 4.25, 4.27, 3.13, 1.02], [-8.1, 8.02, 4.1, 3.2, 10.48, 10.48, 3.13, 1.02]],
  sharrier: [[-7.5, 7.22, 2.1, 0.66, 3.85, 2.89, 1.19, 0.48], [-7.5, 7.22, 2.1, 0.66, 3.85, 2.89, 1.19, 0.48]],
  av8b: [[-7.05, 7.02, 2.12, 4.62, 4.62, 3.89, 1.21, 0.48], [-7.05, 7.02, 2.12, 4.62, 4.62, 3.89, 1.21, 0.48]],
  yak38: [[-8.1, 8.7, 1.9, 2.29, 2.3, 2.04, 1.03, 0.42], [-8.1, 8.7, 1.9, 3.65, 3.65, 2.04, 1.03, 0.42]],
  seaking: [[-10.13, 7, 1.9, 2.29, 1.74, 2.19, 2.43, 1.13], [-10.13, 11.9, 3.13, 7.74, 9.3, 9.45, 9.19, 7.4]],
  sh3: [[-10.16, 7, 1.9, 2.29, 1.74, 2.19, 2.43, 1.13], [-10.16, 11.9, 3.07, 7.74, 9.3, 9.45, 9.19, 7.4]],
  sh60: [[-9.1, 6.6, 2.15, 2.15, 1.28, 1.99, 1.66, 1.21], [-9.1, 10.43, 2.15, 6.45, 8, 8.18, 7.99, 6.41]],
  ka27: [[-7.25, 4.9, 2, 2.08, 1.28, 1.86, 1.26, 1.04], [-7.25, 8.65, 5.75, 7.44, 7.95, 7.95, 7.41, 5.89]],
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
/** Do two footprints come within `gap` of each other? Positions and headings in the ship's axes. */
export function meets(A: Foot, ax: number, ay: number, ar: number, B: Foot, bx: number, by: number, br: number, gap = 0): boolean {
  const X = bx - ax, Y = by - ay, m = A.R + B.R + gap; if (X * X + Y * Y > m * m) return false; const ca = Math.cos(ar), sa = Math.sin(ar), cb = Math.cos(br), sb = Math.sin(br), c = Math.abs(ca * cb + sa * sb), s = Math.abs(ca * sb - sa * cb);
  for (const [p, l, w] of A.b) for (const [q, k, v] of B.b) { const dx = X + q * cb - p * ca, dy = Y + q * sb - p * sa; if (Math.abs(dx * ca + dy * sa) > l + k * c + v * s + gap || Math.abs(dy * ca - dx * sa) > w + k * s + v * c + gap || Math.abs(dx * cb + dy * sb) > k + l * c + w * s + gap || Math.abs(dy * cb - dx * sb) > v + l * s + w * c + gap) continue; return true; }
  return false;
}
/** How far the nose of a stowed aircraft reaches ahead of its middle. */
const NOSE = new Map<string, number>();
export const nose = (type: string) => { let n = NOSE.get(type); if (n === undefined) NOSE.set(type, (n = Math.max(...foot(type, false).b.map(([x, l]) => x + l)))); return n; };
