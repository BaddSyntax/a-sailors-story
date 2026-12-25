import { Geo, K, shade } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { DK, GLASS, GUN, RED, WHITE, bar, bore, door, gunTube, hatch, hood, ringBase, rowOf, shell, stack, two } from './mountkit.ts';
import { ASW } from './mounts_asw.ts';
import { fit } from './mounts_fit.ts';
import { LIGHT } from './mounts_light.ts';
import { MEDIUM, open } from './mounts_medium.ts';
import { boxed, grid2, rack } from './mounts_msl.ts';
import { bank, revolvers, standing } from './mounts_vls.ts';

/* Mounts found on the reference sheets that no ship in the first lists carried. */
/** Barbette with a domed iron hood, as in the 1890s. `box`: half width, back, front, height of a raised house behind the guns. */
function hooded(p: Paint, o: { r: number; h: number; cal: number; l: number; ys: number[]; tz: number; slope: number; box?: [number, number, number, number] }): MountModel {
  const g = new Geo(), S = p.steel, R = o.r, H = o.h, q = o.slope; ringBase(g, p, R * 1.04, 0.12, 32); shell(g, [[0.12, R, R, R, 2], [H * 0.4, R * (1 - q * 0.08), R * 0.99, R * 0.97, 2], [H * 0.72, R * (0.92 - q * 0.42), R * 0.95, R * 0.84, 2], [H * 0.92, R * (0.72 - q * 0.75), R * 0.82, R * 0.62, 2], [H, R * (0.45 - q * 0.8), R * 0.62, R * 0.36, 2]], S, shade(p.roof, 1.05), 16);
  for (let i = 0; i < 20; i++) { const a = i * 0.314 + 0.157; g.box(Math.cos(a) * R * 0.985, Math.sin(a) * R * 0.985, H * 0.3, 0.07, 0.07, 0.06, S, S); }
  if (o.box) { const [w, b, f, h] = o.box, n = 8, pts = Array.from({ length: n }, (_, i): [number, number] => { const u = i / (n - 1); return [-b + (1 - Math.sin(u * Math.PI)) * 0.0 + (Math.abs(u - 0.5) * 2) ** 2 * w * 0.35, w - 2 * w * u]; }); stack(g, [[0.5, [[f, -w], [f, w], ...pts]], [h * 0.93, [[f - 0.1, -w], [f - 0.1, w], ...pts]], [h, [[f - 0.3, -w * 0.94], [f - 0.3, w * 0.94], ...pts.map(([x, y]): [number, number] => [x + 0.12, y * 0.94])]]], S, shade(p.roof, 1.05)); hood(g, p, -b * 0.55, 0, h, 1, 0.8, 0.4); two((s) => { door(g, p, -b + 0.02, s * w * 0.45, 0.7, '-x', 0.6, 1.4); }); }
  else hood(g, p, -R * 0.35, 0, H, 0.9, 0.8, 0.35);
  const face = R * (0.92 - q * 0.3) - 0.35; for (const y of o.ys) { g.box(face, y, o.tz - o.cal * 1.6, 0.8, o.cal * 3.4, o.cal * 4, shade(S, 0.92), S); g.box(face + 0.4, y, o.tz - o.cal * 1.1, 0.03, o.cal * 2.5, o.cal * 3, DK, DK, K.DARK); }
  return { base: g, barrel: gunTube(p, { l: o.l - face, cal: o.cal, k: [0.3, 0.62] }), ys: o.ys, tx: face, tz: o.tz, muzzle: o.l - face + 0.012 };
}
/** Remote-controlled chain gun on a slim pedestal: gun on one side, magazine on the other, sight above. */
function remote(p: Paint, cal: number, l: number): MountModel {
  const g = new Geo(), S = p.steel; g.cyl(0, 0, -0.08, 0.08, 0.72, 0.72, S, shade(p.roof, 0.9), K.STEEL, 1, 20); g.cyl(0, 0, 0.08, 0.72, 0.56, 0.56, S, p.roof, K.STEEL, 0.8, 20); for (let i = 0; i < 8; i++) g.box(Math.cos(i * 0.785) * 0.64, Math.sin(i * 0.785) * 0.64, 0.08, 0.07, 0.07, 0.05, S, S);
  g.box(-0.05, 0, 0.72, 0.95, 1.15, 0.22, shade(S, 0.94), S); two((s) => g.prism([[-0.4, s * 0.5 - 0.07], [0.35, s * 0.5 - 0.07], [0.35, s * 0.5 + 0.07], [-0.4, s * 0.5 + 0.07]], 0.94, 1.55, S, shade(p.roof, 1.1), K.STEEL, [[-0.2, s * 0.5 - 0.06], [0.2, s * 0.5 - 0.06], [0.2, s * 0.5 + 0.06], [-0.2, s * 0.5 + 0.06]])); g.box(-0.15, 0.82, 0.86, 0.75, 0.5, 0.55, S, shade(p.roof, 1.1)); g.box(0.1, 0.55, 1.35, 0.25, 0.4, 0.1, GUN, GUN);
  g.box(-0.35, -0.75, 0.86, 0.4, 0.36, 0.5, shade(S, 0.9), S); g.cyl(-0.2, -0.5, 1.5, 1.72, 0.13, 0.13, S, null, K.STEEL, 1, 10); g.box(-0.2, -0.5, 1.72, 0.42, 0.36, 0.34, shade(S, 1.05), shade(p.roof, 1.1)); g.box(0.02, -0.41, 1.8, 0.02, 0.12, 0.16, GLASS, GLASS, K.GLASS); g.box(0.02, -0.58, 1.8, 0.02, 0.12, 0.16, GLASS, GLASS, K.GLASS);
  const b = new Geo(); b.box(-0.05, 0, -0.14, 0.95, 0.24, 0.28, GUN, shade(GUN, 1.2)); b.tube([0, -0.5, 0], [0, 0.5, 0], 0.06, 0.06, S, 8); b.tube([0.4, 0, 0], [0.8, 0, 0], cal * 1.7, cal * 1.5, GUN, 10); b.tube([0.8, 0, 0], [l, 0, 0], cal * 0.95, cal * 0.85, GUN, 10); b.tube([l - 0.16, 0, 0], [l, 0, 0], cal * 1.35, cal * 1.35, GUN, 10); bore(b, l, 0, 0, cal * 0.5); return { base: g, barrel: b, ys: [0], tx: 0.02, tz: 1.42, muzzle: l + 0.012 };
}
/** Closed gunhouse for a rapid-fire twin, faceted at the front. */
function pod(p: Paint, o: { cal: number; l: number; ys: number[]; f: number; b: number; w: number; h: number; tz: number; pairs?: number }): MountModel {
  const g = new Geo(), S = p.steel; ringBase(g, p, o.w * 0.95, 0.16, 26); shell(g, [[0.16, o.f * 0.94, o.b, o.w, 3.4], [o.h * 0.42, o.f, o.b * 1.02, o.w, 3.4], [o.h * 0.72, o.f * 0.78, o.b, o.w * 0.92, 3.2], [o.h * 0.94, o.f * 0.3, o.b * 0.88, o.w * 0.72, 3], [o.h, o.f * 0.1, o.b * 0.72, o.w * 0.55, 3]], S, shade(p.roof, 1.04), 12); hatch(g, p, -o.b * 0.35, 0, o.h, 0.6, 0.6); door(g, p, -o.b * 1.01, 0, 0.3, '-x', 0.6, o.h * 0.45);
  const x = o.f * 0.55; for (const y of o.ys) { g.box(o.f * 0.8, y, o.tz - 0.18, o.f * 0.45, 0.2, 0.62, DK, shade(S, 0.8), K.DARK); } const b = new Geo(); for (const z of o.pairs === 2 ? [0.12, -0.12] : [0]) { b.tube([0, 0, z], [o.l * 0.35, 0, z], o.cal * 1.9, o.cal * 1.5, GUN, 10); b.tube([o.l * 0.35, 0, z], [o.l, 0, z], o.cal, o.cal * 0.85, GUN, 10); b.tube([o.l - o.cal * 7, 0, z], [o.l, 0, z], o.cal * 1.35, o.cal * 1.35, GUN, 10); bore(b, o.l, 0, z, o.cal * 0.5); }
  return { base: g, barrel: b, ys: o.ys, tx: x, tz: o.tz, muzzle: o.l + 0.012 };
}
const light = (p: Paint, cal: number, l: number, tz: number): MountModel => open(p, { cal, l, tz, r: 0.42, rec: 'under' });
export const SHEETS: Record<string, (p: Paint) => MountModel> = {
  // ---- Germany before 1919
  de28_40k: (p) => hooded(p, { r: 4.3, h: 2.5, cal: 0.283, l: 9.45, ys: rowOf(2, 2.45), tz: 1.55, slope: 0.25, box: [2.5, 5.3, 0.6, 2.95] }), de24_35: (p) => hooded(p, { r: 3.15, h: 2.45, cal: 0.24, l: 7.1, ys: [0], tz: 1.4, slope: 0.7 }),
  de88_45f: (p) => { const m = open(p, { cal: 0.088, l: 2.9, tz: 1.55, r: 0.75, rec: 'top', sh: { x: 0.75, w: 0.95, h: 2.35, d: 1.5, roof: 0.6, lean: 0.4, round: true } }); m.base.box(-0.95, 0, 0.1, 0.35, 0.9, 0.75, p.steel, shade(p.roof, 1.1)); return m; },
  de105_40: (p) => open(p, { cal: 0.105, l: 3.3, tz: 1.35, r: 0.85, rec: 'top', sh: { x: 0.8, w: 1.1, h: 2.2, d: 1.0, roof: 0.45, lean: 0.25, round: true } }), de52_55: (p) => light(p, 0.052, 2.3, 1.25), de5_40: (p) => light(p, 0.05, 1.65, 1.2),
  // ---- Japan
  jp15_45s: (p) => open(p, { cal: 0.152, l: 5.3, tz: 1.3, r: 1.05, rec: 'both', sh: { x: 1.0, w: 1.35, h: 2.2, d: 1.2, roof: 0.5, lean: 0.3 } }), jp10_50: (p) => open(p, { cal: 0.1, l: 3.6, tz: 1.45, r: 0.85, rec: 'under', plat: 1.0 }),
  // ---- Sweden
  se152_55c: (p) => MEDIUM.uk6_45c(p), se40t: (p) => fit(p, LIGHT.uk40t(p), { b: 0.95 }), se25t: (p) => fit(p, LIGHT.uk40t(p), { b: 0.72, z: 0.8, l: 0.72, t: 0.65 }), se53q5: (p) => ASW.ukt5(p),
  // ---- Later mounts
  us25m2: (p) => remote(p, 0.025, 2.35), il25: (p) => remote(p, 0.025, 2.35), tr35: (p) => pod(p, { cal: 0.035, l: 3.3, ys: rowOf(2, 0.56), f: 1.7, b: 1.9, w: 1.2, h: 2.05, tz: 1.3 }), fr40rc: (p) => pod(p, { cal: 0.04, l: 2.9, ys: [0], f: 1.4, b: 1.4, w: 1.15, h: 1.9, tz: 1.25 }), oe35d: (p) => pod(p, { cal: 0.035, l: 3.3, ys: rowOf(2, 0.62), f: 1.5, b: 1.75, w: 1.35, h: 2.2, tz: 1.35 }), seazenith: (p) => { const m = pod(p, { cal: 0.025, l: 1.9, ys: rowOf(2, 0.5), f: 1.15, b: 1.25, w: 1.1, h: 1.75, tz: 1.05, pairs: 2 }); return m; },
  hhq10s: (p) => boxed(p, { nx: 4, nz: 2, l: 2.4, cw: 0.29, ch: 0.3, tz: 1.5, r: 0.85, round: true, front: shade(p.steel, 0.75) }), hhq10e: (p) => boxed(p, { nx: 6, nz: 3, l: 2.4, cw: 0.29, ch: 0.3, tz: 1.75, r: 1.1, round: true, front: shade(p.steel, 0.75) }),
  rifm: (p) => revolvers(p, 'rifm'), cdome: (p) => bank(p, 'cdome', 0.36, 0.36), umkhonto: (p) => standing(p, 'umkhonto', 0.17, 0.35),
  gabriel5: (p) => rack(p, { l: 5.9, r: 0.36, at: grid2(2, 2, 0.8, 0.84), el: 0.6, rings: 5, front: RED, lip: 1.1 }), hf3: (p) => rack(p, { l: 6.7, r: 0.52, at: grid2(2, 1, 1.25, 0), el: 0.3, rings: 6, front: WHITE }), hf2: (p) => { const m = rack(p, { l: 5.0, r: 0.02, at: [[0, 0]], el: 0.35, wide: 1.1, rings: 0, z: 1.25 }), g = m.base, C = Math.cos(0.35), T = Math.sin(0.35); for (const y of [0.52, -0.52]) { const c = shade(p.steel, 1.06), P = (x: number, a: number, b: number): [number, number, number] => [x * C - b * T, y + a, 1.62 + x * T + b * C], w = 0.45; for (const [a, b, d, e] of [[-w, w, w, w], [w, w, w, -w], [w, -w, -w, -w], [-w, -w, -w, w]]) { g.quad(P(-2.5, a, b), P(2.5, a, b), P(2.5, d, e), P(-2.5, d, e), c, K.CANVAS); g.quad(P(-2.5, d, e), P(2.5, d, e), P(2.5, a, b), P(-2.5, a, b), c, K.CANVAS); } for (const [x, s] of [[2.5, 1], [-2.5, -1]]) { const q = [P(x, -w, -w), P(x, w, -w), P(x, w, w), P(x, -w, w)]; if (s > 0) g.quad(q[0], q[1], q[2], q[3], WHITE, K.CANVAS); else g.quad(q[3], q[2], q[1], q[0], shade(c, 0.7), K.CANVAS); } for (const x of [-2.2, -1.1, 0, 1.1, 2.2]) two((s) => bar(g, P(x, s * (w + 0.02), -w), P(x, s * (w + 0.02), w), 0.045, shade(c, 0.85), 4)); } return m; },
};

