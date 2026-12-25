/** Fittings common to Soviet and Chinese ships: raked blocks cut from a side profile, marks and openings that lie on the hull plating, rails for missile trolleys. */
import { hullText } from './repaint.ts';
import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { gearModel } from './gearkit.ts';
import { GLASS, openRail, pipe, platform } from './fittings.ts';
import { middles, rect, tower4 } from './hulls_escort.ts';
import { DK, WHITE, two } from './kit.ts';
import type { Yard } from './yard.ts';

export const SIDE = hex(0x8697a0), DECK = hex(0x74483c), GOLD = hex(0xc9b34a), INK = hex(0xe2e4e0), ROOF = hex(0x6b483d), GREEN = hex(0x4c5f4d), WELL = hex(0x4a2f28), PIT = hex(0x08080a);

/** Point on the ship's side at a given height, following the same lines as Yard.hull. `s` 1 port, -1 starboard; `out` stands it off the plating. */
export function skinAt(y: Yard, X: number, z: number, s: number, flare: number, nose = false, out = 0): V3 {
  const L = y.c.L; let x = X; const zz = (q: number) => Math.max(1, y.z(Math.max(-L * 0.4999, Math.min(L * 0.4999, q))));
  for (let i = 0; i < 6; i++) { const o = zz(x), u = Math.max(0, x / L * 2 - 0.72) / 0.28; x = X + y.rakeB * (z < 0 ? 1 : nose ? 1 - Math.pow(Math.min(1, z / o), y.stem) : 1 - z / o) * u * u; x = Math.min(x, L * 0.4999); }
  const a = y.hb(x), b = y.wl(x), h = Math.max(0, Math.min(1, (z - 0.5) / (zz(x) - 0.5))), fl = 1 + (flare - 1) * Math.min(1, Math.max(0, (x / L - 0.08) / 0.2));
  return [X, s * (b + (a - b) * Math.pow(0.06 + 0.94 * h, fl) + out), z];
}
/** Strip or patch lying on the ship's side, cut into short pieces so that it follows the curve. */
export function patch(y: Yard, x0: number, x1: number, z0: number, z1: number, s: number, flare: number, col: V3, o: { nose?: boolean; out?: number; kind?: number } = {}) {
  const n = Math.max(1, Math.ceil((x1 - x0) / 3)), q = (x: number, z: number) => skinAt(y, x, z, s, flare, o.nose, o.out ?? 0.06);
  for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n, Q = [q(a, z0), q(b, z0), q(b, z1), q(a, z1)]; if (s > 0) Q.reverse(); y.g.quad(Q[0], Q[1], Q[2], Q[3], col, o.kind ?? K.CANVAS); }
}
/** Hull number on both bows that lies on the plating. `x` is the middle of the number. */
export function hullNo(y: Yard, text: string, x: number, z: number, h: number, flare: number, nose = false, ink: V3 = INK) {
  text = hullText(text, (c) => '0123456789'.includes(c)); if (!text) return;
  const seg: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' }, w = h * 0.58, t = h * 0.17, at = middles(text, w, t, h * 0.28);
  const put = (d: number, dz: number, col: V3, out: number) => two((s) => [...text].forEach((ch, i) => { const cx = x - s * (at[i] + d), bar = (u: number, v: number, l: number, k: number) => patch(y, cx - s * u - l / 2, cx - s * u + l / 2, z + v + dz - k / 2, z + v + dz + k / 2, s, flare, col, { nose, out });
    for (const q of seg[ch]) { if (q === 'a') bar(0, h / 2 - t / 2, w, t); else if (q === 'd') bar(0, -h / 2 + t / 2, w, t); else if (q === 'g') bar(0, 0, w, t); else bar(ch === '1' ? 0 : (q === 'b' || q === 'c' ? 1 : -1) * (w / 2 - t / 2), (q === 'b' || q === 'f' ? 1 : -1) * h / 4, t, h / 2); } }));
  put(h * 0.1, -h * 0.07, hex(0x24282b), 0.05); put(0, 0, ink, 0.09);
}
/** Row of round ports along the plating. */
export const ports = (y: Yard, x0: number, x1: number, z: number, flare: number, step = 2.2, nose = false) => { let i = 0; for (let x = x0; x < x1; x += step) { if (i++ % 7 === 5) continue; two((s) => patch(y, x - 0.17, x + 0.17, z - 0.17, z + 0.17, s, flare, DK, { nose, kind: K.DARK, out: 0.05 })); } };
/** Knuckle or rubbing strake: a line along the plating through [x, z] points. */
export function strake(y: Yard, pts: P2[], flare: number, nose = false, r = 0.09) { const col = shade(SIDE, 1.1); two((s) => { let a: V3 | null = null; for (let i = 0; i < pts.length - 1; i++) { const n = Math.ceil(Math.abs(pts[i + 1][0] - pts[i][0]) / 5); for (let j = i ? 1 : 0; j <= n; j++) { const t = j / n, b = skinAt(y, pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t, s, flare, nose); if (a) y.g.tube(a, b, r, r, col, 4, K.HULL, false); a = b; } } }); }
/** Stockless anchor in its hawse on both bows. */
export const anchor = (y: Yard, x: number, z: number, flare: number, nose = false, k = 1) => two((s) => { const g = y.g, a = skinAt(y, x, z, s, flare, nose), rust = hex(0x2f2c2b); patch(y, x - 1.1 * k, x + 1.1 * k, z - 0.9 * k, z + 1.1 * k, s, flare, shade(SIDE, 0.55), { nose, out: 0.04 }); g.tube([a[0], a[1] - s * 0.2, z + 0.9 * k], [a[0], a[1] + s * 0.25, z - 0.4 * k], 0.2 * k, 0.24 * k, rust, 7); g.tube([a[0] - 0.95 * k, a[1] + s * 0.25, z - 0.1 * k], [a[0], a[1] + s * 0.3, z - 0.55 * k], 0.14 * k, 0.26 * k, rust, 6); g.tube([a[0] + 0.95 * k, a[1] + s * 0.25, z - 0.1 * k], [a[0], a[1] + s * 0.3, z - 0.55 * k], 0.14 * k, 0.26 * k, rust, 6); });

/** Block cut from a side profile of [x, z] points and carried across the ship, `w` metres to each side; `top` is the half-width at the highest point, for walls that lean in. */
export function profile(g: Geo, pts: P2[], w: number, col: V3, roof: V3, o: { top?: number; yy?: number; kind?: number } = {}) {
  let ar = 0; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; ar += a[0] * b[1] - b[0] * a[1]; }); if (ar < 0) pts = [...pts].reverse();
  const lo = Math.min(...pts.map((q) => q[1])), hi = Math.max(...pts.map((q) => q[1])), hw = (z: number) => w + ((o.top ?? w) - w) * ((z - lo) / (hi - lo || 1)), yy = o.yy ?? 0, P = (q: P2, s: number): V3 => [q[0], yy + s * hw(q[1]), q[1]];
  for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts.map((q) => new THREE.Vector2(q[0], q[1])), [])) { const cr = (pts[b][0] - pts[a][0]) * (pts[c][1] - pts[a][1]) - (pts[b][1] - pts[a][1]) * (pts[c][0] - pts[a][0]), [i, j, k] = cr > 0 ? [a, b, c] : [a, c, b]; g.tri(P(pts[i], -1), P(pts[j], -1), P(pts[k], -1), col, K.STEEL); g.tri(P(pts[i], 1), P(pts[k], 1), P(pts[j], 1), col, K.STEEL); }
  pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], flat = b[0] < a[0] && Math.abs(b[1] - a[1]) < Math.abs(b[0] - a[0]) * 0.5; if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 0.01) return; g.quad(P(a, -1), P(a, 1), P(b, 1), P(b, -1), flat ? roof : col, flat ? o.kind ?? K.DECK : K.STEEL); });
}
/** Row of windows in the side walls of a block, `hw` out from its middle. */
export const row = (y: Yard, x0: number, x1: number, hw: number, z: number, step = 1.4, w = 0.9, h = 0.75) => { for (let x = x0; x <= x1; x += step) two((s) => y.g.box(x, s * (hw + 0.02), z, w, 0.08, h, GLASS, GLASS, K.GLASS)); };
/** Louvred air intake in a side wall. */
export const louvre = (y: Yard, x0: number, x1: number, z0: number, z1: number, yy: number) => { const g = y.g, s = Math.sign(yy), S = y.p.steel, n = Math.max(3, Math.round((z1 - z0) / 0.55)); g.box((x0 + x1) / 2, yy, z0, x1 - x0, 0.12, z1 - z0, DK, DK, K.DARK); for (let i = 0; i <= n; i++) g.box((x0 + x1) / 2, yy + s * 0.09, z0 + ((z1 - z0 - 0.1) * i) / n, x1 - x0, 0.12, 0.12, shade(S, 0.62)); };
/** Shelf held to a wall by struts, for a fitting that stands off the side. `yw` is the wall. */
export const shelf = (y: Yard, x: number, yw: number, yo: number, z: number, l: number) => { const g = y.g, S = y.p.steel, a = Math.min(yw, yo), b = Math.max(yw, yo), s = Math.sign(yo - yw) || 1; g.box(x, (a + b) / 2, z - 0.16, l, b - a, 0.16, S, y.p.roof, K.GRATE); for (const d of [-0.4, 0.4]) pipe(g, [x + l * d, yo - s * 0.25, z - 0.12], [x + l * d, yw, z - Math.abs(yo - yw) * 0.85 - 0.3], 0.07, S, 5); };
/** Yard on a mast with its small aerials, tied back to the mast at `x`. */
export const arm = (y: Yard, x: number, z: number, w: number) => { const g = y.g, c = shade(y.p.steel, 0.95); g.tube([x, -w, z], [x, w, z], 0.12, 0.12, c, 6); two((s) => { g.cyl(x, s * w, z, z + 1.2, 0.14, 0.12, WHITE); g.cyl(x, s * w * 0.6, z - 0.9, z, 0.18, 0.18, c); pipe(g, [x, s * w * 0.8, z], [x, 0, z + 1.4], 0.05, c, 4); }); };
/** Two trolley rails let into the deck along a line of [x, y]. */
export const tram = (g: Geo, pts: P2[], z: (x: number) => number, col: V3 = WELL) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, n = Math.max(1, Math.ceil(l / 12)); for (const o of [-0.45, 0.45]) for (let j = 0; j < n; j++) { const P = (t: number, k: number): V3 => { const x = a[0] + dx * t; return [x - (dy / l) * (o + k), a[1] + dy * t + (dx / l) * (o + k), z(x) + 0.03]; }; g.quad(P(j / n, -0.09), P((j + 1) / n, -0.09), P((j + 1) / n, 0.09), P(j / n, 0.09), col, K.CANVAS); } } };
/** Whip aerial on its insulated foot. */
export const whip = (y: Yard, x: number, yy: number, z: number, h: number, lean = 0) => { y.g.cyl(x, yy, z, z + 0.7, 0.2, 0.14, y.p.steel, y.p.steel, K.STEEL, 1, 7); y.g.tube([x, yy, z + 0.6], [x, yy + lean, z + h], 0.07, 0.03, y.p.dark, 4, K.STEEL, false); };
/** Platform with lattice legs under it, standing on a deck. */
export function stool(y: Yard, x: number, yy: number, z0: number, z1: number, a: number, b = a * 0.8) { tower4(y, [x - a, x + a, a], z0, [x - b, x + b, b], z1, 2, 0.12, yy); platform(y, x, yy, z1 - 0.18, b * 2 + 1.2, b * 2 + 1.2); }
/** Motor boat in a recess in the ship's side: dark pocket, cradle arms, boat. */
export function pocket(y: Yard, x0: number, x1: number, z0: number, z1: number, s: number, flare: number, l = 10) {
  const g = y.g, S = y.p.steel, m = (x0 + x1) / 2, h = Math.abs(skinAt(y, m, z0, s, flare)[1]), t = Math.abs(skinAt(y, m, z1, s, flare)[1]), o = Math.max(h, t); patch(y, x0, x1, z0, z1, s, flare, hex(0x15191b), { kind: K.DARK, out: 0.05 });
  for (const x of [x0, x1]) g.box(x, s * o, z0 - 0.1, 0.35, 0.7, z1 - z0 + 0.2, S); for (const z of [z0 - 0.15, z1]) g.box(m, s * o, z, x1 - x0, 0.7, 0.2, S); y.boat(m, s * (o - 0.35), z0 + 1.9, l, 2.6); for (const x of [m - l * 0.32, m + l * 0.32]) { g.box(x, s * (o + 0.1), z0, 0.4, 0.5, 1.8, S); pipe(g, [x, s * (o - 0.3), z1 - 0.1], [x, s * (o + 0.5), z0 + 3.4], 0.12, S); }
}
/** Deck house standing on another, given by half outline from bow to stern. */
export const plan = (h: P2[], yy = 0): P2[] => [...h.map(([a, b]): P2 => [a, b + yy]), ...[...h].reverse().map(([a, b]): P2 => [a, yy - b])];
export const rail = (y: Yard, x0: number, x1: number, a: number, b: number, z: number) => openRail(y, rect(x0, x1, a, b), z);
/** Fit a fixed array against a leaning wall: `lean` is how far the wall tips back, rad. */
export function tilted(y: Yard, id: string, x: number, yy: number, z: number, face: number, lean: number) { const o = new Geo(), c = Math.cos(lean), s = Math.sin(lean); o.add(gearModel(id, y.paint).base); for (const a of [o.p, o.n]) for (let i = 0; i < a.length; i += 3) { const u = a[i], w = a[i + 2]; a[i] = u * c - w * s; a[i + 2] = u * s + w * c; } y.fitted.push({ id, x, y: yy, z }); y.g.add(o, x, yy, z, face); }
