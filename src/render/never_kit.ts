import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { DECKS } from '../sim/deck.ts';
import { catapults, circle, line } from './hulls_mod.ts';
import { openRail, sym } from './fittings.ts';
import type { Yard } from './yard.ts';

/* Flight decks and missile houses that were to be built on to battleships. */
const two = (f: (s: number) => void) => { f(1); f(-1); }, DK = hex(0x17191b), PALE = hex(0xc3c7c5), YEL = hex(0xc9a83c), TOP = hex(0x474d50);
const box = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const mir = (q: P2[], s: number): P2[] => (s > 0 ? q : q.map(([a, b]): P2 => [a, -b]).reverse());
function lifts(y: Yard, id: string) { const Z = DECKS[id].z, g = y.g; for (const l of DECKS[id].lifts) { g.box(l.x, l.y, Z + 0.004, l.l, l.w, 0.02, DK, shade(TOP, 0.5)); g.box(l.x, l.y, Z + 0.006, l.l - 0.28, l.w - 0.28, 0.03, y.p.steel, shade(TOP, 0.93), K.DECK); } }
/** Hangar standing on the quarterdeck, from its after to its fore end, following the ship's side, with a door in the after end and lattice windows of steel along the sides. */
function hangar(y: Yard, x0: number, x1: number, half: number, T: number) {
  const g = y.g, S = y.p.steel, n = 9, w = (x: number) => Math.min(half, y.hb(x) - 0.9); for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n; g.prism([[a, -w(a)], [b, -w(b)], [b, w(b)], [a, w(a)]], Math.min(y.z(a), y.z(b)) - 0.1, T, S, y.p.roof, K.DECK); two((s) => { const m = (a + b) / 2; g.box(m, s * (w(m) + 0.02), y.z(m) + 0.5, (b - a) * 0.55, 0.14, 2.5, shade(S, 0.55), shade(S, 0.5), K.SLAT); g.box(b - 0.2, s * (w(b) + 0.08), y.z(b), 0.3, 0.3, T - y.z(b), shade(S, 0.92), S); }); }
}
/** Deck in the shape of a V: whole over the stern, then a leg up each side of the after tower with a ski jump at its end. */
export function vee(y: Yard, id: string, side: V3) {
  const D = DECKS[id], g = y.g, S = y.p.steel, Z = D.z, T = Z - 0.9, e = D.edge as P2[], [x0] = e[0], x1 = e[4][0], out = -e[4][1], w = -e[5][1], apex = e[7][0], ww = -e[7][1], col = TOP, [ra, rb, rise] = D.ramp!, plate = (q: P2[], a = T, b = Z) => g.prism(q, a, b, shade(S, 0.92), col, K.DECK);
  hangar(y, x0 + 6, apex, 14, T);
  // Plates: the stern in one, the corner beside the apex, and the two legs.
  plate([...e.slice(0, 4), [apex, -out], [apex, out], ...e.slice(-4)]); two((s) => { plate(mir([[apex, ww], [apex + 3.4, w], [apex + 3.4, out], [apex, out]], s)); plate(mir(box(apex + 3.4, x1, w, out), s)); });
  // Plating that spreads out from the ship's side to the edge, in lengths, with frames showing between.
  const rim = (x: number) => { for (let i = 1; i < 5; i++) if (x <= e[i][0]) { const a = e[i - 1], b = e[i]; return -(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1)); } return out; }, n = 22, a0 = x0 + 8; for (let i = 0; i < n; i++) { const a = a0 + ((x1 - a0) * i) / n, b = a0 + ((x1 - a0) * (i + 1)) / n; two((s) => { const lo = (x: number): V3 => [x, s * (y.hb(x) - 0.05), y.z(x) - 0.15], hi = (x: number): V3 => [x, s * (rim(x) - 0.05), T + 0.02], q = [lo(a), hi(a), hi(b), lo(b)]; if (s > 0) g.quad(q[0], q[1], q[2], q[3], side, K.HULL); else g.quad(q[3], q[2], q[1], q[0], side, K.HULL); if (!i) { const f: V3 = [a, s * 8, y.z(a) - 0.15], t: V3 = [a, s * 8, T]; if (s > 0) g.quad(f, t, hi(a), lo(a), S, K.STEEL); else g.quad(lo(a), hi(a), t, f, S, K.STEEL); } if (i % 3 === 1 && a > apex) g.box((a + b) / 2, s * (y.hb(a) * 0.3 + rim(a) * 0.7 + 0.06), T - 2.6, 3.4, 0.4, 1.5, shade(S, 0.45), S, K.SLAT); }); }
  // Closed ends and inner walls of the legs, down to the weather deck.
  two((s) => { const h = y.hb(x1) - 0.05, z = y.z(x1) - 0.1; g.prism(mir([[x1 - 0.3, w], [x1, w], [x1, h], [x1 - 0.3, h]], s), z, T, S, S); g.tri(...((s > 0 ? [[x1, h, z], [x1, out - 0.05, T], [x1, h, T]] : [[x1, -h, T], [x1, -out + 0.05, T], [x1, -h, z]]) as [V3, V3, V3]), S, K.STEEL); g.prism(mir(box(apex + 3.4, x1, w, w + 0.25), s), z, T, S, S); g.prism(mir([[apex, ww - 0.2], [apex + 3.4, w - 0.2], [apex + 3.4, w + 0.1], [apex, ww + 0.1]], s), z, T, S, S); });
  // Ski jumps.
  two((s) => { const N = 12, up = (x: number) => Z + 0.03 + rise * ((x - ra) / (rb - ra)) ** 2, q = (i: number) => ra + ((rb - ra) * i) / N, A = w, B = out; for (let i = 0; i < N; i++) { const u = q(i), v = q(i + 1), f = (a: V3, b: V3, c: V3, d: V3, k: V3, kk: number) => (s > 0 ? g.quad(a, b, c, d, k, kk) : g.quad(d, c, b, a, k, kk)); f([u, s * A, up(u)], [v, s * A, up(v)], [v, s * B, up(v)], [u, s * B, up(u)], shade(col, 1.06), K.DECK); f([u, s * A, Z], [v, s * A, Z], [v, s * A, up(v)], [u, s * A, up(u)], S, K.STEEL); f([v, s * B, Z - 0.1], [u, s * B, Z - 0.1], [u, s * B, up(u)], [v, s * B, up(v)], side, K.HULL); line(g, [u, (s * (A + B)) / 2], [v, (s * (A + B)) / 2], up((u + v) / 2) + 0.16, 0.35, PALE); } const v = rb; if (s > 0) g.quad([v, A, T], [v, B, T], [v, B, up(v)], [v, A, up(v)], shade(S, 0.9), K.STEEL); else g.quad([v, -B, T], [v, -A, T], [v, -A, up(v)], [v, -B, up(v)], shade(S, 0.9), K.STEEL); });
  // Paint, lifts, nets and a walkway below the edge.
  lifts(y, id); const m = (w + out) / 2; two((s) => { for (let x = x0 + 20; x < ra - 2; x += 5) line(g, [x, s * m], [x + 2.6, s * m], Z + 0.04, 0.35, s > 0 ? YEL : PALE); line(g, [apex + 4, s * (w + 0.5)], [ra, s * (w + 0.5)], Z + 0.04, 0.22); line(g, [x0 + 28, s * (out - 0.6)], [ra, s * (out - 0.6)], Z + 0.04, 0.22); for (let x = x0 + 30; x < ra - 4; x += 6.4) { g.box(x + 3.2, s * (out + 0.6), Z - 1, 6.4, 1.2, 0.12, S, y.p.roof, K.GRATE); g.tube([x, s * (out + 1.15), Z - 0.9], [x, s * (out + 1.15), Z], 0.04, 0.04, S, 4); g.tube([x, s * (out + 1.15), Z], [x + 6.4, s * (out + 1.15), Z], 0.035, 0.035, S, 3, K.STEEL, false); } }); for (const p of [...(D.pads ?? []), ...D.helo]) { circle(g, p.x, p.y, Z + 0.05, 4.4, 0.25); line(g, [p.x - 1.6, p.y], [p.x + 1.6, p.y], Z + 0.05, 0.25); }
  // House for the launching cells between the legs.
  const vls = y.c.mounts.filter((q) => q.w === 'sm2c' && q.x < x1); if (!vls.length) return; const hi = Math.max(...vls.map((q) => q.x)) + 3.4, lo = Math.min(...vls.map((q) => q.x)) - 3.1, zt = vls[0].z - 0.04, c = sym([[hi, w - 0.4], [lo + 5.2, w - 0.4], [lo + 5.1, 4], [lo, 4]]); g.prism(sym([[hi, w - 0.05], [lo + 5.2, w - 0.05]]), y.z(lo) - 0.2, zt, S, y.p.roof, K.DECK); g.prism(sym([[lo + 5.2, 3.7], [lo, 3.7]]), y.z(lo) - 0.2, zt, S, y.p.roof, K.DECK); openRail(y, c, zt); /* deck carried on up to the cells */ two((s) => plate(mir([[apex, 3.65], [lo + 5.2, 3.65], [lo + 5.2, w + 0.1], [apex + 3.4, w + 0.1], [apex, ww + 0.1]], s))); plate(box(apex, lo, -3.7, 3.7));
}
/** Plain rectangular helicopter deck over a hangar on the quarterdeck, its overhang carried on struts. */
export function helos(y: Yard, id: string) {
  const D = DECKS[id], g = y.g, S = y.p.steel, Z = D.z, T = Z - 0.9, e = D.edge as P2[], x0 = e[0][0], x1 = e[3][0]; hangar(y, x0 + 8, x1 - 0.4, 13.4, T); g.prism(e, T, Z, shade(S, 0.92), TOP, K.DECK); lifts(y, id);
  const rim = (x: number) => { for (let i = 1; i < 4; i++) if (x <= e[i][0]) { const a = e[i - 1], b = e[i]; return -(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])); } return -e[3][1]; }; two((s) => { for (let x = x0 + 10; x < x1; x += 7) { const h = Math.min(13.4, y.hb(x) - 0.9); g.tube([x, s * h, T - 2.4], [x, s * (rim(x) - 0.2), T], 0.17, 0.13, S, 5); } for (let x = x0 + 5; x < x1 - 5; x += 6) { const a = rim(x), b = rim(x + 6); g.prism(mir([[x, a], [x + 6, b], [x + 6, b + 1.2], [x, a + 1.2]], s), Z - 0.35, Z - 0.25, S, y.p.roof, K.GRATE); } line(g, [x0 + 6, s * 9], [x1 - 2, s * 15.4], Z + 0.03, 0.22); }); for (const p of D.helo) { circle(g, p.x, p.y, Z + 0.04, 5.6, 0.28); line(g, [p.x - 2, p.y], [p.x + 2, p.y], Z + 0.04, 0.28); }
}
/** Deck that slants out over the port side past the after tower, with a catapult and wires. */
export function angled(y: Yard, id: string, side: V3) {
  const D = DECKS[id], g = y.g, S = y.p.steel, Z = D.z, T = Z - 0.9, e = D.edge as P2[], r = D.land.r, mid = (x: number) => D.land.y + (x - D.land.x) * Math.tan(r); hangar(y, -128, -61.4, 14, T);
  g.prism([...e.slice(0, 4), e[8], ...e.slice(9)], T, Z, shade(S, 0.92), TOP, K.DECK); g.prism([e[4], e[5], e[6], e[7], e[8]], T, Z, shade(S, 0.92), TOP, K.DECK);
  const rim = (s: number, x: number) => { const l = s < 0 ? e.slice(0, 4) : [e[11], e[10], e[9], e[8], e[7]]; for (let i = 1; i < l.length; i++) if (x <= l[i][0]) { const a = l[i - 1], b = l[i]; return Math.abs(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])); } return Math.abs(l[l.length - 1][1]); };
  // Sponson: starts low on the hull where the overhang is greatest.
  two((s) => { const a0 = -126, a1 = s > 0 ? -6 : -61, n = s > 0 ? 24 : 12, low = (x: number) => (s > 0 ? Math.max(2.6, y.z(x) - 0.15 - Math.max(0, rim(s, x) - y.hb(x) - 3) * 0.32) : y.z(x) - 0.15), lo = (x: number): V3 => [x, s * (y.hb(x) - 0.12), low(x)], hi = (x: number): V3 => [x, s * (rim(s, x) - 0.05), T + 0.02]; for (let i = 0; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, q = [lo(a), hi(a), hi(b), lo(b)]; if (s > 0) g.quad(q[0], q[1], q[2], q[3], side, K.HULL); else g.quad(q[3], q[2], q[1], q[0], side, K.HULL); if (i % 4 === 2) { const m = (a + b) / 2; g.box(m, s * (y.hb(m) * 0.22 + rim(s, m) * 0.78 + 0.1), T - 2.1, 4, 0.5, 1.4, shade(S, 0.45), S, K.SLAT); } }
    for (const [x, f] of [[a0, -1], [a1, 1]]) { const p = lo(x), q = hi(x), i: V3 = [x, s * (y.hb(x) - 0.12), T]; if (f * s > 0) g.tri(p, q, i, S, K.STEEL); else g.tri(i, q, p, S, K.STEEL); } });
  // Bulkhead along the inner edge, open below for the boats and mounts abreast of the tower.
  for (let x = -58; x < -8; x += 6) g.tube([x, 10.2 + (x + 58) * 0.1, y.z(x)], [x, 10.2 + (x + 58) * 0.1, T], 0.2, 0.2, S, 6);
  lifts(y, id); catapults(g, id); const c = Math.cos(r), n = Math.sin(r), at = (x: number, w: number): P2 => [x - n * w, mid(x) + c * w]; for (const w of [6.6, -6.6]) line(g, at(-126, w * 0.98), at(w > 0 ? -7 : -10, w), Z + 0.04, 0.3); for (let x = -124; x < -86; x += 5) line(g, at(x, 0), at(x + 2.6, 0), Z + 0.04, 0.35, YEL); line(g, at(-128, 6.6), at(-128, -6.6), Z + 0.04, 0.6); for (const p of D.helo) { circle(g, p.x, p.y, Z + 0.05, 5, 0.25); line(g, [p.x - 1.6, p.y], [p.x + 1.6, p.y], Z + 0.05, 0.25); }
  for (let x = -122; x < -12; x += 6.4) { const a = rim(1, x), b = rim(1, x + 6.4); g.prism([[x, a], [x + 6.4, b], [x + 6.4, b + 1.3], [x, a + 1.3]], Z - 1.05, Z - 0.92, S, y.p.roof, K.GRATE); g.tube([x, a + 1.25, Z - 0.9], [x, a + 1.25, Z], 0.04, 0.04, S, 4); g.tube([x, a + 1.25, Z], [x + 6.4, b + 1.25, Z], 0.035, 0.035, S, 3, K.STEEL, false); }
  // Landing light board on the port edge.
  g.box(-88, rim(1, -88) + 1.5, Z - 0.9, 2.2, 1.6, 0.2, S, y.p.roof); g.box(-88, rim(1, -88) + 1.5, Z - 0.7, 0.4, 3.2, 1.5, DK, S);
}
/** Broad flat deck over a hangar, with an arm forward on each side of the after tower. The side is plated up to the deck forward; aft of that it stands open over the quarterdeck, on struts, with a landing craft to each side. */
export function marines(y: Yard, id: string, side: V3) {
  const D = DECKS[id], g = y.g, S = y.p.steel, Z = D.z, T = Z - 0.9, e = D.edge as P2[], x0 = e[0][0], x1 = e[3][0], xi = e[5][0], out = -e[3][1], w = -e[4][1], open = -82; hangar(y, x0 + 7, xi - 0.4, 12.2, T); lifts(y, id);
  g.prism([...e.slice(0, 3), [xi, -out], [xi, out], ...e.slice(-3)], T, Z, shade(S, 0.92), TOP, K.DECK); two((s) => g.prism(mir(box(xi, x1, w, out), s), T, Z, shade(S, 0.92), TOP, K.DECK));
  const rim = (x: number) => { for (let i = 1; i < 4; i++) if (x <= e[i][0]) { const a = e[i - 1], b = e[i]; return -(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])); } return out; };
  two((s) => {
    const lo = (x: number): V3 => [x, s * (y.hb(x) - 0.05), y.z(x) - 0.15], hi = (x: number): V3 => [x, s * (rim(x) - 0.05), T + 0.02], n = 9; for (let i = 0; i < n; i++) { const a = open + ((x1 - open) * i) / n, b = open + ((x1 - open) * (i + 1)) / n; if (s > 0) g.quad(lo(a), hi(a), hi(b), lo(b), side, K.HULL); else g.quad(lo(b), hi(b), hi(a), lo(a), side, K.HULL); }
    // Bulkheads at both ends of the plating, and along the inside of the arm.
    for (const x of [open, x1 - 0.2]) { const q = x === open ? 12 : w, z = y.z(x) - 0.1, a: V3 = [x, s * q, z], b: V3 = [x, s * q, T], h = hi(x), l = lo(x); for (const f of [s, -s]) if (f > 0) g.quad(a, b, h, l, S, K.STEEL); else g.quad(l, h, b, a, S, K.STEEL); } g.prism(mir(box(xi - 0.4, x1, w, w + 0.25), s), y.z(x1) - 0.1, T, S, S);
    g.box(-60, s * (out * 0.55 + y.hb(-60) * 0.45 + 0.05), T - 3.4, 13, 0.3, 2.3, shade(S, 0.5), S, K.SLAT);
    for (let x = x0 + 9; x < open - 1; x += 5.6) { const h = Math.min(12.2, y.hb(x) - 0.9); g.tube([x, s * h, T - 3], [x, s * (rim(x) - 0.3), T], 0.18, 0.14, S, 5); } if (y.hb(-94) > 14) y.boat(-94, s * (y.hb(-94) - 1.2), y.z(-94) + 0.5, 10.6, 2.9);
    // Walkway and rail under the edge, and the paint.
    for (let x = x0 + 1; x < x1 - 6; x += 6.4) { const a = rim(x), b = rim(x + 6.4); g.prism(mir([[x, a], [x + 6.4, b], [x + 6.4, b + 1.2], [x, a + 1.2]], s), Z - 1.05, Z - 0.92, S, y.p.roof, K.GRATE); g.tube([x, s * (a + 1.15), Z - 0.95], [x, s * (a + 1.15), Z - 0.05], 0.04, 0.04, S, 4); g.tube([x, s * (a + 1.15), Z - 0.05], [x + 6.4, s * (b + 1.15), Z - 0.05], 0.035, 0.035, S, 3, K.STEEL, false); }
    line(g, [-95.6, s * (out - 0.7)], [x1 + -0.6, s * (out - 0.7)], Z + 0.04, 0.22); line(g, [-117, s * 13.3], [-95.6, s * (out - 0.7)], Z + 0.04, 0.22);
  });
  const L = D.launch[0]; const lx = (x: number) => L.y + (x - L.x) * Math.tan(L.r); for (let x = L.x; x < x1 - 3; x += 5) line(g, [x, lx(x)], [x + 2.6, lx(x + 2.6)], Z + 0.04, 0.3, PALE); const l = D.lifts[0]; for (let i = 0; i < 26; i++) { const c = i % 2 ? DK : YEL, u = -l.l / 2 - 0.4 + ((l.l + 0.8) * (i + 0.5)) / 26; two((s) => g.box(l.x + u, l.y + s * (l.w / 2 + 0.35), Z + 0.01, (l.l + 0.8) / 26, 0.4, 0.03, c, c)); }
  for (const p of [...(D.pads ?? []), ...D.helo]) { circle(g, p.x, p.y, Z + 0.05, 5, 0.25); line(g, [p.x - 5, p.y], [p.x + 5, p.y], Z + 0.05, 0.2); line(g, [p.x, p.y - 5], [p.x, p.y + 5], Z + 0.05, 0.2); }
}
