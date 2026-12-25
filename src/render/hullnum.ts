import { hullText } from './repaint.ts';
import { K, hex } from './geo.ts';
import type { Geo, V3 } from './geo.ts';
import type { NumOpt, Plan } from '../sim/shipplan.ts';

/* Hull numbers and pennants: one set of strokes for figures and letters, and the habits of each navy. */
/** Polylines in a box one by one: x, z, x, z ... */
const GLYPH: Record<string, number[][]> = {
  '0': [[0, .2, 0, .8, .25, 1, .75, 1, 1, .8, 1, .2, .75, 0, .25, 0, 0, .2]], '1': [[1, 0, 1, 1, 0, .8]], '2': [[0, .74, 0, .84, .22, 1, .78, 1, 1, .84, 1, .6, 0, 0, 1, 0]], '3': [[0, .84, .22, 1, .78, 1, 1, .84, 1, .64, .8, .52, .4, .52], [.8, .52, 1, .4, 1, .16, .78, 0, .22, 0, 0, .16]], '4': [[.75, 0, .75, 1, 0, .32, 1, .32]],
  '5': [[1, 1, .06, 1, 0, .55, .75, .6, 1, .42, 1, .18, .75, 0, .22, 0, 0, .16]], '6': [[.95, .86, .75, 1, .25, 1, 0, .8, 0, .2, .25, 0, .75, 0, 1, .2, 1, .4, .75, .56, 0, .52]], '7': [[0, 1, 1, 1, .4, 0]], '8': [[.25, .53, 0, .7, 0, .85, .22, 1, .78, 1, 1, .85, 1, .7, .75, .53, .25, .53, 0, .38, 0, .16, .22, 0, .78, 0, 1, .16, 1, .38, .75, .53]], '9': [[.05, .14, .25, 0, .75, 0, 1, .2, 1, .8, .75, 1, .25, 1, 0, .8, 0, .6, .25, .44, 1, .48]],
  A: [[0, 0, .5, 1, 1, 0], [.18, .34, .82, .34]], B: [[0, 0, 0, 1, .75, 1, 1, .84, 1, .68, .75, .53, 0, .53], [.75, .53, 1, .38, 1, .16, .75, 0, 0, 0]], C: [[1, .8, .75, 1, .25, 1, 0, .8, 0, .2, .25, 0, .75, 0, 1, .2]], D: [[0, 0, 0, 1, .7, 1, 1, .76, 1, .24, .7, 0, 0, 0]], E: [[1, 1, 0, 1, 0, 0, 1, 0], [0, .52, .8, .52]], F: [[1, 1, 0, 1, 0, 0], [0, .52, .8, .52]], G: [[1, .8, .75, 1, .25, 1, 0, .8, 0, .2, .25, 0, .75, 0, 1, .2, 1, .48, .55, .48]], H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, .52, 1, .52]], I: [[.5, 0, .5, 1]],
  J: [[1, 1, 1, .2, .75, 0, .25, 0, 0, .2]], K: [[0, 0, 0, 1], [1, 1, 0, .4], [.36, .62, 1, 0]], L: [[0, 1, 0, 0, 1, 0]], M: [[0, 0, 0, 1, .5, .4, 1, 1, 1, 0]], N: [[0, 0, 0, 1, 1, 0, 1, 1]], O: [[0, .2, 0, .8, .25, 1, .75, 1, 1, .8, 1, .2, .75, 0, .25, 0, 0, .2]], P: [[0, 0, 0, 1, .75, 1, 1, .84, 1, .62, .75, .46, 0, .46]], Q: [[0, .2, 0, .8, .25, 1, .75, 1, 1, .8, 1, .2, .75, 0, .25, 0, 0, .2], [.6, .3, 1, 0]], R: [[0, 0, 0, 1, .75, 1, 1, .84, 1, .66, .75, .5, 0, .5], [.5, .5, 1, 0]], S: [[1, .84, .78, 1, .22, 1, 0, .84, 0, .68, .22, .54, .78, .48, 1, .34, 1, .16, .78, 0, .22, 0, 0, .16]],
  T: [[0, 1, 1, 1], [.5, 0, .5, 1]], U: [[0, 1, 0, .2, .25, 0, .75, 0, 1, .2, 1, 1]], V: [[0, 1, .5, 0, 1, 1]], W: [[0, 1, .25, 0, .5, .7, .75, 0, 1, 1]], X: [[0, 0, 1, 1], [0, 1, 1, 0]], Y: [[0, 1, .5, .48, 1, 1], [.5, .48, .5, 0]], Z: [[0, 1, 1, 1, 0, 0, 1, 0]], '-': [[.1, .5, .9, .5]],
};
/** Width of a sign as a share of its height, so that a 1 does not stand in a gap. */
const wide = (c: string) => (c === '1' ? 0.27 : c === 'I' ? 0.16 : c === ' ' ? 0.24 : c === 'M' || c === 'W' ? 0.7 : 0.56);
export const textWidth = (t: string, h: number, gap = 0.24) => [...t].reduce((a, c) => a + wide(c) * h, 0) + (t.length - 1) * gap * h;
/** Paints text on a surface. `at(u, v)` gives the point u to the right of the middle and v above it, as the reader sees it. */
export function paintText(g: Geo, text: string, h: number, col: V3, at: (u: number, v: number) => V3, o: { bold?: number; gap?: number } = {}) {
  const t = h * (o.bold ?? 0.15), gap = o.gap ?? 0.24; let x0 = -textWidth(text, h, gap) / 2;
  for (const ch of text) { const w = wide(ch) * h; for (const l of GLYPH[ch] ?? []) for (let k = 0; k + 3 < l.length; k += 2) {
    const P = (j: number): [number, number] => [x0 + t / 2 + l[j] * (w - t), -h / 2 + t / 2 + l[j + 1] * (h - t)], a = P(k), b = P(k + 2), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uz = (b[1] - a[1]) / d, e = t * 0.36, q = (p: [number, number], m: number, n: number) => at(p[0] + ux * m - uz * n, p[1] + uz * m + ux * n); g.quad(q(a, -e, -t / 2), q(b, e, -t / 2), q(b, e, t / 2), q(a, -e, t / 2), col, K.CANVAS);
  } x0 += w + gap * h; }
}
const INKS = { white: hex(0xd9dcda), black: hex(0x1d2124), red: hex(0x9c2a22), grey: hex(0x596267) }, SHADE = hex(0x202427);
export interface NumStyle { ink: V3; shadow: boolean; h: number; /** middle, m from the bow */ x: number; z: number; /** height of the number on the quarter, 0 for none */ stern: number }
/** How this navy painted its numbers in that year. `free` is the height of the bow above water. */
export function numStyle(p: Plan, o: NumOpt, text: string, free: (x: number) => number): NumStyle {
  const L = p.dim[0], n = p.nation as string, y = p.year, F = free(L * 0.4), big = !['DD', 'PG', 'PT'].includes(p.type); let ink: keyof typeof INKS = 'white', shadow = y > 1947, h = Math.min(4, F * 0.42), stern = 0;
  if (n === 'USA') { if (y < 1920) h = 0.9; else if (y < 1942) { h = Math.min(2.2, F * 0.36); shadow = true; stern = 0.7; } else if (y < 1948) { h = big ? 0.8 : 0.7; stern = big ? 0 : 0.42; } else { h = Math.min(4.2, F * 0.44); stern = big ? 1.2 : 0.9; } }
  else if (['Britain', 'Australia', 'New Zealand', 'India', 'Pakistan', 'Canada'].includes(n)) { h = y < 1920 ? Math.min(1.8, F * 0.36) : y < 1948 ? 1.3 : Math.min(2.8, F * 0.36); ink = y < 1920 || (y > 1947 && y < 2030) ? 'black' : 'white'; shadow = false; stern = y < 1920 ? 0 : h * 0.75; }
  else if (n === 'Italy' && y > 1925 && y < 1946) { ink = 'red'; h = 1.3; stern = 1; } else if (n === 'Germany') h = Math.min(2.8, F * (y < 1946 ? 0.3 : 0.38)); else if (n === 'Japan') { h = Math.min(3, F * 0.36); stern = y > 1947 ? h * 0.5 : 0; } else if (n === 'France') { h = Math.min(2.8, F * 0.38); stern = h * 0.6; }
  if (o.h) h = o.h; if (o.ink) ink = o.ink; if (o.shadow !== undefined) shadow = !!o.shadow; if (o.stern !== undefined) stern = o.stern;
  const w = textWidth(text, h), x = o.x !== undefined ? (o.x / 100 - 0.5) * L : L / 2 - Math.max(L * 0.075, F * 0.9) - w / 2, under = p.fd?.sides === 'hull' ? (p.fd.flare ?? p.fd.z - 6) - 0.2 : 99 /* below the spread of an overhanging deck */, z = o.z ?? Math.max(h * 0.6 + 0.5, Math.min(under - h / 2, free(x) * (h < 1 ? 0.62 : 0.56))); return { ink: INKS[ink], shadow, h, x, z, stern };
}
/** The number on both bows, and on the quarters where that was the custom, lying on the plating and reading the right way round from either beam. */
export function hullNumber(g: Geo, p: Plan, skin: (x: number, z: number) => [number, number], free: (x: number) => number) {
  if (!p.num) return; const [own, o] = typeof p.num === 'string' ? [p.num, {}] as [string, NumOpt] : p.num, text = hullText(own, (c) => c in GLYPH); if (!text) return; const s = numStyle(p, o, text, free);
  const put = (x: number, z: number, h: number, shadow: boolean) => { for (const k of [1, -1]) for (const [du, dv, out, col] of [...(shadow ? [[h * 0.075, -h * 0.065, 0.06, SHADE]] : []), [0, 0, 0.1, s.ink]] as [number, number, number, V3][]) paintText(g, text, h, col, (u, v) => { const X = x - k * (u + du), Z = z + v + dv, [y, xx] = skin(X, Z); return [xx, k * (y + out), Z]; }); };
  put(s.x, s.z, s.h, s.shadow); if (s.stern) { const x = -p.dim[0] * 0.5 + Math.max(p.dim[0] * 0.05, textWidth(text, s.stern) / 2 + 1.6); put(x, Math.max(s.stern * 0.6 + 0.4, Math.min(free(x) * 0.6, p.fd?.sides === 'hull' ? (p.fd.flare ?? p.fd.z - 6) - 0.2 - s.stern / 2 : 99)), s.stern, s.shadow && s.stern > 1.3); }
}
