import * as THREE from 'three';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { liftShape } from './liftshape.ts';
import { overSide } from '../sim/deck.ts';
import type { DeckSpec } from '../sim/deck.ts';
import { doorOf, roofOf } from '../sim/liftdoor.ts';
import { hullAt } from '../sim/shipdef.ts';
import type { ShipClass } from '../sim/ships.ts';

/* What belongs to the lifts of a carrier: the gap each one leaves in the edge of the deck, the plate that rides in it, the
   door in the ship's side and the hangar behind. The plate is flat and hangs on nothing but thin rails on the hull. */
type Lift = DeckSpec['lifts'][number];
/** How far out the deck reaches at x beside a lift: the inner edge of the lift, with its cut corner. */
const inner = (q: Lift, x: number) => { const i = Math.abs(q.y) - q.w / 2, c = q.cut ?? 0, b = q.x + q.l / 2; return !c || x < b - c ? i : i + q.w * (0.4 + (0.32 * (x - (b - c))) / c); };
/** Half width of the deck once the lifts at its edge are taken out. */
export function rimLess(lifts: Lift[], x: number, s: number, r: number) { for (const q of lifts) if (Math.sign(q.y) === s && x > q.x - q.l / 2 && x < q.x + q.l / 2) r = Math.min(r, inner(q, x)); return r; }
/** Outline of the flight deck with a gap for every lift that hangs over the side. */
export function gapped(edge: P2[], sp: DeckSpec, m = 0.04): P2[] {
  let e = edge; for (const q of sp.lifts) {
    if (!overSide(sp, q)) continue; const s = Math.sign(q.y), a = q.x - q.l / 2 - m, b = q.x + q.l / 2 + m, cut = q.cut ? [b - m - q.cut - 1e-3, b - m - q.cut + 1e-3] : [], at = [a, ...cut, b], o: P2[] = []; const put = (p: P2) => { const l = o[o.length - 1]; if (!l || Math.hypot(l[0] - p[0], l[1] - p[1]) > 0.003) o.push(p); };
    e.forEach((A, i) => { const B = e[(i + 1) % e.length], dx = B[0] - A[0], t = [0, ...at.map((x) => (Math.abs(dx) < 1e-6 ? -1 : (x - A[0]) / dx)).filter((v) => v > 0 && v < 1).sort((u, v) => u - v), 1], P = (k: number): P2 => [A[0] + dx * k, A[1] + (B[1] - A[1]) * k];
      for (let k = 1; k < t.length; k++) { const u = P(t[k - 1]), v = P(t[k]), x = (u[0] + v[0]) / 2, n = (p: P2): P2 => [p[0], s * (inner(q, p[0] + Math.sign(x - p[0]) * 2e-3) - m)]; if (x > a && x < b && ((u[1] + v[1]) / 2) * s > inner(q, x) - m) { put(n(u)); put(n(v)); } else { put(u); put(v); } } }); e = o;
  } return e;
}
/** Where straight lines across the ship go through the hull as it is drawn: distance to port of each hit, and the colour there. */
type Hit = { y: number; c: V3; k: number };
function probe(h: Geo, at: [number, number][]): Hit[][] {
  const o = at.map((): Hit[] => []), p = h.p, x0 = Math.min(...at.map((q) => q[0])), x1 = Math.max(...at.map((q) => q[0])), z0 = Math.min(...at.map((q) => q[1])), z1 = Math.max(...at.map((q) => q[1]));
  for (let i = 0; i < p.length; i += 9) {
    const ax = p[i], az = p[i + 2], bx = p[i + 3], bz = p[i + 5], cx = p[i + 6], cz = p[i + 8]; if (Math.max(ax, bx, cx) < x0 || Math.min(ax, bx, cx) > x1 || Math.max(az, bz, cz) < z0 || Math.min(az, bz, cz) > z1) continue; const d = (bx - ax) * (cz - az) - (cx - ax) * (bz - az); if (Math.abs(d) < 1e-9) continue;
    at.forEach(([x, z], n) => { const u = ((x - ax) * (cz - az) - (cx - ax) * (z - az)) / d, v = ((bx - ax) * (z - az) - (x - ax) * (bz - az)) / d; if (u < 0 || v < 0 || u + v > 1) return; const j = i; o[n].push({ y: p[i + 1] + u * (p[i + 4] - p[i + 1]) + v * (p[i + 7] - p[i + 1]), c: [h.c[j], h.c[j + 1], h.c[j + 2]], k: h.k[i / 3] }); });
  } return o;
}
/** Colour and covering of the flight deck around a point: that of the largest flat face at the height of the deck. */
export function deckLook(h: Geo, z: number): { col: V3; kind: number } {
  let best = 0, col: V3 = hex(0x4e575a), kind: number = K.DECK; const p = h.p; for (let i = 0; i < p.length; i += 9) { if (Math.abs(p[i + 2] - z) > 0.03 || Math.abs(p[i + 5] - z) > 0.03 || Math.abs(p[i + 8] - z) > 0.03) continue; const a = (p[i + 3] - p[i]) * (p[i + 7] - p[i + 1]) - (p[i + 6] - p[i]) * (p[i + 4] - p[i + 1]); if (a > best) { best = a; col = [h.c[i], h.c[i + 1], h.c[i + 2]]; kind = h.k[i / 3]; } } return { col, kind };
}
/** The plate of a lift, about its own middle, its top at height 0. */
export function plateGeo(q: Lift, look: { col: V3; kind: number }) { const g = new Geo(), st = shade(look.col, 0.8); g.prism(liftShape({ ...q, x: q.x, y: q.y }, 0.07), -0.5, 0, st, look.col, look.kind); return g; }

/** The corner of the deck that stays beside a lift with a cut corner: the well is cleared as a rectangle, and this fills what the lift does not take. */
export function cornerGeo(q: Lift, look: { col: V3; kind: number }) { const g = new Geo(), st = shade(look.col, 0.8), s = Math.sign(q.y), i = Math.abs(q.y) - q.w / 2 - 0.04, b = q.x + q.l / 2, a = b - q.cut!, r: P2[] = [[a, s * i], [b, s * i], [b, s * (i + q.w * 0.72)], [a, s * (i + q.w * 0.4)]]; g.prism(s > 0 ? r : r.reverse(), -1, 0, st, look.col, look.kind); g.prism(s > 0 ? r : r, -1.03, -1, st, st, K.STEEL); return g; }
export interface Bay { /** inside of the hangar, seen only from inside */ hall: Geo; /** steel around the doors: frames, sills, rails */ steel: Geo; /** boxes that are always open */ cuts: [V3, V3][]; /** which of them is the door to each lift at the edge */ gates: number[]; /** clear width to either side of the hangar */ wall: number }
const HALL = hex(0xa9b1b0), FLOOR = hex(0x565e61), ROOF = hex(0x8d9696), LAMP: V3 = [2.2, 2.15, 1.95];
const cache = new Map<string, Bay>();
export function bayOf(c: ShipClass, sp: DeckSpec, h: Geo): Bay { let b = cache.get(c.id); if (!b) cache.set(c.id, (b = make(c, sp, h))); return b; }
function make(c: ShipClass, sp: DeckSpec, h: Geo): Bay {
  const H = sp.hangar, hall = new Geo(), steel = new Geo(), z0 = H.z, z1 = roofOf(sp), cuts: [V3, V3][] = [], gates: number[] = [], edge = sp.lifts.filter((q) => overSide(sp, q)), well = sp.lifts.filter((q) => q.door === undefined && q.bay === undefined && !overSide(sp, q));
  const xa = Math.min(H.x0, ...well.map((q) => q.x - q.l / 2 - 0.4), ...edge.map((q) => q.x - q.l / 2 - 2)), xb = Math.max(H.x1, ...well.map((q) => q.x + q.l / 2 + 0.4), ...edge.map((q) => q.x + q.l / 2 + 2)), W = Math.max(H.half + 0.6, ...well.map((q) => Math.abs(q.y) + q.w / 2 + 0.3));
  /* narrower where the hull is */ const lim = (x: number) => { const a = hullAt(c, x), b = hullAt(c, x, true); return Math.max(2, Math.min(W, a.z > z0 + 0.5 ? b.hb + (a.hb - b.hb) * Math.min(1, z0 / a.z) - 0.35 : Math.max(a.hb, W) )); };
  const doors = edge.map((q) => ({ q, s: Math.sign(q.y), ...doorOf(sp, q) })), xs = [...new Set([xa, xb, ...Array.from({ length: 24 }, (_, i) => xa + ((xb - xa) * (i + 0.5)) / 24), ...well.flatMap((q) => [q.x - q.l / 2, q.x + q.l / 2]), ...doors.flatMap((d) => [d.x0, d.x1])].map((v) => +v.toFixed(3)))].sort((a, b) => a - b);
  /** a face that looks to the point `to` */ const face = (g: Geo, a: V3, b: V3, d: V3, e: V3, to: V3, col: V3, kind: number = K.STEEL) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = (u[1] * v[2] - u[2] * v[1]) * (to[0] - a[0]) + (u[2] * v[0] - u[0] * v[2]) * (to[1] - a[1]) + (u[0] * v[1] - u[1] * v[0]) * (to[2] - a[2]); if (n > 0) g.quad(a, b, d, e, col, kind); else g.quad(e, d, b, a, col, kind); };
  for (let i = 0; i + 1 < xs.length; i++) {
    const a = xs[i], b = xs[i + 1], m = (a + b) / 2, wa = lim(a), wb = lim(b), mid: V3 = [m, 0, (z0 + z1) / 2]; face(hall, [a, -wa, z0], [b, -wb, z0], [b, wb, z0], [a, wa, z0], mid, FLOOR);
    for (const s of [1, -1]) { const d = doors.find((o) => o.s === s && m > o.x0 && m < o.x1), lo = d ? d.z1 : z0; face(hall, [a, s * wa, lo], [b, s * wb, lo], [b, s * wb, z1], [a, s * wa, z1], mid, HALL); }
    // The deck above, left open at the lifts inside the ship.
    const holes = well.filter((q) => m > q.x - q.l / 2 && m < q.x + q.l / 2).sort((p, q) => p.y - q.y); const strip = (u: (w: number) => number, v: (w: number) => number) => face(hall, [a, u(wa), z1], [b, u(wb), z1], [b, v(wb), z1], [a, v(wa), z1], mid, ROOF); if (!holes.length) strip((w) => -w, (w) => w); else { let last: ((w: number) => number) = (w) => -w; for (const q of holes) { const lo = q.y - q.w / 2, hi = q.y + q.w / 2; strip(last, () => lo); last = () => hi; } strip(last, (w) => w); }
  }
  for (const [x, e] of [[xa, 1], [xb, -1]]) { const w = lim(x); face(hall, [x, -w, z0], [x, w, z0], [x, w, z1], [x, -w, z1], [x + e, 0, z0 + 1], shade(HALL, 0.85)); }
  for (const q of well) { const x = [q.x - q.l / 2, q.x + q.l / 2], y = [q.y - q.w / 2, q.y + q.w / 2], to: V3 = [q.x, q.y, (z1 + sp.z) / 2], t = sp.z - 0.03, c1 = shade(HALL, 0.7); for (const u of x) face(hall, [u, y[0], z1], [u, y[1], z1], [u, y[1], t], [u, y[0], t], to, c1); for (const v of y) face(hall, [x[0], v, z1], [x[1], v, z1], [x[1], v, t], [x[0], v, t], to, c1); }
  // Frames on the walls, beams and lamps under the roof, a line down either side of the floor.
  const shut = (x: number, m = 0.6) => well.some((q) => Math.abs(q.x - x) < q.l / 2 + m); for (let x = Math.ceil(xa / 6) * 6; x < xb - 1; x += 6) { const w = lim(x); if (!shut(x)) { hall.box(x, 0, z1 - 0.45, 0.3, w * 2, 0.44, shade(ROOF, 0.8)); for (const y of [-0.45, 0.45]) face(hall, [x + 1.8, y * w - 0.25, z1 - 0.05], [x + 4.2, y * w - 0.25, z1 - 0.05], [x + 4.2, y * w + 0.25, z1 - 0.05], [x + 1.8, y * w + 0.25, z1 - 0.05], [x, 0, z0], LAMP); } for (const s of [1, -1]) if (!doors.some((d) => d.s === s && x > d.x0 - 0.4 && x < d.x1 + 0.4)) hall.box(x, s * (w - 0.16), z0, 0.3, 0.3, z1 - z0, shade(HALL, 0.88)); }
  /* everything of the hull that happens to lie inside the hangar is out of the way */ let ia = xa, ib = xb; while (lim(ia) < W - 1 && ia < 0) ia += 2; while (lim(ib) < W - 1 && ib > 0) ib -= 2; const wi = Math.min(H.half - 0.25, lim(ia) - 0.05, lim(ib) - 0.05); cuts.push([[ia, -wi, z0 - 0.05], [ib, wi, z1]]);
  for (const d of doors) {
    const { q, s, x0, x1, y: ye } = d, zs = [z0 - 0.5, z0 + 0.05, z0 + (d.z1 - z0) * 0.33, z0 + (d.z1 - z0) * 0.67, d.z1, (d.z1 + sp.z) / 2, sp.z - 1.05], cols = [x0 - 0.35, x0, x1, x1 + 0.35, q.x - q.l / 2 - 0.05, q.x + q.l / 2 + 0.05], hits = probe(h, cols.flatMap((x) => zs.map((z): [number, number] => [x, z])));
    /** the ship's side at column i, height k: the outermost plating that does not lie beyond the edge of the deck */ const at = (i: number, k: number, max = ye + 0.3) => hits[i * zs.length + k].map((o) => ({ ...o, y: o.y * s })).filter((o) => o.y > H.half * 0.7 && o.y < max).sort((a, b) => b.y - a.y)[0], skin = (i: number, k: number) => Math.min(ye, at(i, k)?.y ?? Math.min(ye, W)), tone = at(1, 2)?.c ?? hex(0x8a959c), w = Math.min(W, lim(x0), lim(x1)), st = shade(tone, 0.92);
    gates.push(cuts.length); cuts.push([[x0, Math.min(s * (w - 1.2), s * (ye + 0.1)), z0 - 0.02], [x1, Math.max(s * (w - 1.2), s * (ye + 0.1)), d.z1]]);
    const V = (i: number, k: number, o = 0): V3 => [cols[i], s * (skin(i, k) + o), zs[k]], IN: V3 = [q.x, s * w, z0 + 2];
    for (const i of [1, 2]) for (let k = 1; k < 4; k++) face(steel, [cols[i], s * w, zs[k]], [cols[i], s * w, zs[k + 1]], V(i, k + 1), V(i, k), IN, st); face(steel, [x0, s * w, d.z1], [x1, s * w, d.z1], V(2, 4), V(1, 4), IN, st);
    // Floor of the doorway, out to where the plate comes down.
    const ledge: P2[] = [[x0, s * (w - 0.1)], [x1, s * (w - 0.1)], [x1, s * (ye - 0.03)], [x0, s * (ye - 0.03)]]; steel.prism(ledge, z0 - 0.4, z0 + 0.01, st, FLOOR, K.STEEL);
    // Rounded corners and a frame.
    const r = Math.min(2.4, Math.max(0.5, (x1 - x0) / 2 - 5.6)), yz = (i: number, z: number) => { let k = 1; while (k < 3 && zs[k + 1] < z) k++; const f = Math.max(0, Math.min(1, (z - zs[k]) / (zs[k + 1] - zs[k]))); return skin(i, k) + (skin(i, k + 1) - skin(i, k)) * f; };
    for (const [i, X, e] of [[1, x0, 1], [2, x1, -1]] as const) for (const [Z, u] of [[z0, 1], [d.z1, -1]] as const) { const P = (t: number): V3 => { const z = Z + u * r * (1 - Math.sin(t)); return [X + e * r * (1 - Math.cos(t)), s * (yz(i, z) + 0.02), z]; }, C: V3 = [X, s * (yz(i, Z) + 0.02), Z]; for (let n = 0; n < 5; n++) { const A = P((n / 5) * Math.PI / 2), B = P(((n + 1) / 5) * Math.PI / 2); steel.tri(C, A, B, st, K.STEEL); steel.tube(A, B, 0.09, 0.09, shade(st, 0.8), 4, K.STEEL, false); } }
    for (const [Z, k] of [[z0, 1], [d.z1, 4]] as const) steel.tube([x0 + r, s * (skin(1, k) + 0.02), Z], [x1 - r, s * (skin(2, k) + 0.02), Z], 0.09, 0.09, shade(st, 0.8), 4, K.STEEL, false); for (const i of [1, 2]) steel.tube([cols[i], s * (yz(i, z0 + r) + 0.02), z0 + r], [cols[i], s * (yz(i, d.z1 - r) + 0.02), d.z1 - r], 0.09, 0.09, shade(st, 0.8), 4, K.STEEL, false);
    /* thin rails on the plating beside the door */ for (const i of [0, 3]) for (let k = 0; k + 1 < zs.length; k++) steel.tube(V(i, k, 0.06), V(i, k + 1, 0.06), 0.11, 0.11, shade(st, 0.7), 4, K.STEEL, false);
    // A side that reaches out beyond the inner edge of the lift is cut back, and the cut is lined.
    const far = (i: number, k: number) => Math.max(ye, at(i, k, ye + q.w)?.y ?? 0); if ([4, 5].some((i) => zs.some((_, k) => far(i, k) > ye + 0.4))) {
      cuts.push([[q.x - q.l / 2, Math.min(s * (ye - 0.02), s * (ye + q.w)), z0 - 0.5], [q.x + q.l / 2, Math.max(s * (ye - 0.02), s * (ye + q.w)), sp.z + 0.3]]); for (const i of [4, 5]) for (let k = 0; k + 1 < zs.length; k++) face(steel, [cols[i], s * (ye - 0.05), zs[k]], [cols[i], s * (ye - 0.05), zs[k + 1]], [cols[i], s * far(i, k + 1), zs[k + 1]], [cols[i], s * far(i, k), zs[k]], [q.x, s * ye, z0 + 1], st); const O: V3 = [q.x, s * (ye + 5), z0 + 3], B = (u: number, v: number, lo: number, hi: number) => face(steel, [u, s * (ye - 0.04), lo], [v, s * (ye - 0.04), lo], [v, s * (ye - 0.04), hi], [u, s * (ye - 0.04), hi], O, tone); B(cols[4], x0, z0 - 0.5, d.z1); B(x1, cols[5], z0 - 0.5, d.z1); B(cols[4], cols[5], d.z1, sp.z - 1); face(steel, [cols[4], s * (ye - 0.05), z0 - 0.48], [cols[5], s * (ye - 0.05), z0 - 0.48], [cols[5], s * far(5, 0), z0 - 0.48], [cols[4], s * far(4, 0), z0 - 0.48], O, st);
    }
  }
  return { hall, steel, cuts, gates, wall: W };
}
/** Light in the hangar comes from its own lamps. */
export function hallMaterial() { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.FrontSide }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.15;'); }; return m; }
