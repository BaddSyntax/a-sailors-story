import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { CELLS, CPS_TUBES, MK41, modules } from '../sim/cells.ts';
import { DK, WHITE, none, two } from './mountkit.ts';

/* Vertical launchers. Lids are drawn apart and swing open about their forward edge. */
/** Square hatch with a stiffened top, lying back from its hinge at x = 0. */
const lidSq = (p: Paint, l: number, w: number, h = 0.07): Geo => { const g = new Geo(), c = shade(p.roof, 1.16); g.box(-l / 2, 0, 0, l, w, h, shade(c, 0.72), c); g.box(-l / 2, 0, h, l * 0.62, w * 0.6, 0.025, shade(c, 0.85), shade(c, 0.93)); two((s) => g.box(-0.03, s * w * 0.3, h * 0.3, 0.1, 0.09, h * 1.1, shade(c, 0.7), shade(c, 0.8))); return g; };
const lidRd = (r: number, h: number, c: V3): Geo => { const g = new Geo(); g.cyl(-r, 0, 0, h, r, r, shade(c, 0.8), c, K.STEEL, 1, 14); g.cyl(-r, 0, h, h + 0.03, r * 0.55, r * 0.5, shade(c, 0.9), shade(c, 1.05), K.STEEL, 1, 8); g.box(-0.02, 0, 0, 0.12, r * 0.6, h * 1.1, shade(c, 0.75), shade(c, 0.85)); return g; };
const mouths = (g: Geo, cells: P2[], l: number, w: number, z = 0.012) => { for (const [x, y] of cells) g.quad([x - l / 2, y - w / 2, z], [x + l / 2, y - w / 2, z], [x + l / 2, y + w / 2, z], [x - l / 2, y + w / 2, z], DK, K.DARK); };
/** Raised rim round a rectangle. */
const rim = (g: Geo, x: number, y: number, l: number, w: number, h: number, t: number, c: V3) => { two((s) => { g.box(x + s * (l / 2 - t / 2), y, 0, t, w, h, c, shade(c, 1.1)); g.box(x, y + s * (w / 2 - t / 2), 0, l - 2 * t, t, h, c, shade(c, 1.1)); }); };
/** Exhaust uptake: a long narrow armoured flap in its frame. */
const uptake = (g: Geo, p: Paint, x: number, y: number, l: number, w: number) => { const c = shade(p.roof, 0.86); g.box(x, y, 0, l, w, 0.06, shade(c, 0.7), c); g.box(x, y, 0.06, l * 0.62, w * 0.96, 0.03, shade(c, 0.8), shade(c, 0.94)); const n = Math.max(2, Math.round(w / 0.75)); for (let i = 0; i < n; i++) g.box(x - l * 0.42, y + ((i + 0.5) / n - 0.5) * w, 0.05, 0.07, 0.14, 0.06, shade(c, 0.6), shade(c, 0.8)); };
const HL = 0.68, HW = 0.68;
/** Mk 41 modules at the given centres, with the cells of every weapon that shares them. `crane` is the middle of the three cells it takes. */
function mk41(p: Paint, id: string, mods: P2[], share: string[] = [], crane?: P2, half = false): MountModel {
  const g = new Geo(), S = p.steel, W = half ? MK41.w / 2 : MK41.w; for (const [x, y] of mods) { g.box(x, y, -0.5, MK41.l - 0.02, W, 0.51, S, shade(p.roof, 0.95), K.DECK); uptake(g, p, x, y, 0.56, W - 0.26); for (const s of [1, -1]) g.box(x + s * (MK41.l / 2 - 0.04), y, 0, 0.07, W, 0.055, S, shade(S, 1.08)); }
  const xs = mods.map((m) => m[0]), ys = mods.map((m) => m[1]); for (const y of new Set(ys)) { const q = mods.filter((m) => m[1] === y).map((m) => m[0]), a = Math.min(...q) - MK41.l / 2, b = Math.max(...q) + MK41.l / 2; if (Math.max(...xs) - Math.min(...xs) >= b - a - MK41.l - 0.1) two((s) => g.box((a + b) / 2, y + s * (W / 2 - 0.04), 0, b - a, 0.07, 0.055, S, shade(S, 1.08))); }
  if (crane) { const [x, y] = crane, w = MK41.col * 3 - 0.06; g.box(x, y, 0, HL, w, 0.09, shade(p.roof, 0.8), shade(p.roof, 1.08)); two((s) => g.box(x, y + s * w * 0.24, 0.09, HL * 0.7, w * 0.4, 0.03, S, shade(p.roof, 1.16))); two((s) => g.box(x - HL / 2, y + s * w * 0.3, 0.02, 0.09, 0.22, 0.1, shade(S, 0.8), S)); }
  mouths(g, [...CELLS[id], ...share.flatMap((q) => CELLS[q])], HL * 0.86, HW * 0.86); return { base: g, barrel: null, ...none, cells: CELLS[id], lid: lidSq(p, HL, HW), hinge: HL / 2, lidZ: 0.012 };
}
/** A weapon whose cells stand in another's modules: only its hatches are drawn. */
const guest = (p: Paint, id: string): MountModel => { const g = new Geo(); mouths(g, CELLS[id], 0.1, 0.1, 0.011); return { base: g, barrel: null, ...none, cells: CELLS[id], lid: lidSq(p, HL, HW), hinge: HL / 2, lidZ: 0.012 }; };
/** Flush bank of cells on one plate. `ex` lists exhaust strips [x, y, length, width]. */
export function bank(p: Paint, id: string, l: number, w: number, o: { ex?: [number, number, number, number][]; round?: boolean; split?: number; /** cells let straight into the hull */ bare?: boolean } = {}): MountModel {
  const g = new Geo(), L = CELLS[id], xs = L.map((c) => c[0]), ys = L.map((c) => c[1]), dx = Math.max(...xs) + l / 2 + 0.12, dy = Math.max(...ys) + w / 2 + 0.12, S = p.steel; if (!o.bare) { g.box(0, 0, -0.5, dx * 2, dy * 2, 0.51, S, shade(p.roof, 0.95), K.DECK); rim(g, 0, 0, dx * 2 + 0.1, dy * 2 + 0.1, 0.06, 0.08, S); } for (const [x, y, a, b] of o.ex ?? []) uptake(g, p, x, y, a, b); for (let i = 1; i < (o.split ?? 1); i++) g.box((i / o.split! - 0.5) * dx * 2, 0, 0, 0.05, dy * 2, 0.03, S, shade(S, 1.05));
  if (o.round) for (const [x, y] of L) g.cyl(x, y, 0, 0.015, l * 0.44, l * 0.44, DK, DK, K.DARK, 1, 16); else mouths(g, L, l * 0.86, w * 0.86); return { base: g, barrel: null, ...none, cells: L, lid: o.round ? lidRd(l / 2, 0.09, shade(p.roof, 1.14)) : lidSq(p, l, w), hinge: l / 2, lidZ: 0.014 };
}
const cap = (r: number, c: V3): Geo => { const g = new Geo(); g.cyl(-r, 0, 0, 0.05, r, r, shade(c, 0.8), c, K.STEEL, 0.8, 10); return g; };
/** Round canisters standing up through the deck, each with its frangible cap. */
export function standing(p: Paint, id: string, r: number, h: number, deck = true): MountModel {
  const g = new Geo(), L = CELLS[id], xs = L.map((c) => c[0]), ys = L.map((c) => c[1]), dx = Math.max(...xs) + r + 0.12, dy = Math.max(...ys) + r + 0.12, S = p.steel; if (deck) g.box(0, 0, -0.4, dx * 2, dy * 2, 0.46, S, shade(p.roof, 1.0), K.DECK); for (const [x, y] of L) { g.cyl(x, y, 0.05, h, r, r, S, DK, K.STEEL, 1, 10); g.cyl(x, y, h - 0.12, h - 0.02, r * 1.1, r * 1.1, shade(S, 0.9), null, K.STEEL, 1, 10); }
  return { base: g, barrel: null, ...none, cells: L, lid: cap(r * 0.98, WHITE), hinge: r * 0.98, lidZ: h };
}
/** Low drum with the cells in a circle, each under its own round lid. */
function revolver(p: Paint, id: string, R: number, h: number, r = 0.36): MountModel {
  const g = new Geo(), S = p.steel; g.cyl(0, 0, -0.4, h - 0.12, R, R, S, null, K.STEEL, 1, 28); g.cyl(0, 0, h - 0.12, h, R, R - 0.1, S, shade(p.roof, 1.05), K.STEEL, 1, 28); g.cyl(0, 0, h, h + 0.08, 0.3, 0.26, shade(S, 0.9), p.roof, K.STEEL, 1, 12);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832; g.box(Math.cos(a) * R, Math.sin(a) * R, 0.02, 0.1, 0.1, h - 0.16, shade(S, 0.9), S); } for (const [x, y] of CELLS[id]) g.cyl(x, y, h, h + 0.012, r, r, DK, DK, K.DARK, 1, 14);
  return { base: g, barrel: null, ...none, cells: CELLS[id], lid: lidRd(r + 0.02, 0.08, shade(p.roof, 1.16)), hinge: r, lidZ: h + 0.013 };
}
/** Mk 57: four cells in line fore and aft in an armoured box along the deck edge, with a gas uptake each side. */
const mk57 = (p: Paint, id: string): MountModel => { const g = new Geo(), S = p.steel, l = 4.33, w = 2.21; g.box(0, 0, -0.5, l, w, 0.51, S, shade(p.roof, 0.97), K.DECK); rim(g, 0, 0, l, w, 0.05, 0.05, S); two((s) => uptake(g, p, 0, s * 0.82, l - 0.5, 0.36)); mouths(g, CELLS[id], 0.74, 0.84); return { base: g, barrel: null, ...none, cells: CELLS[id], lid: lidSq(p, 0.94, 1.02), hinge: 0.47, lidZ: 0.012 }; };
/** Revolving magazines under round deck plates, one launch hatch to each. */
export const revolvers = (p: Paint, id: string): MountModel => { const g = new Geo(), S = p.steel; for (const [x, y] of CELLS[id]) { g.cyl(x, y, 0, 0.16, 1.7, 1.7, S, shade(p.roof, 0.85), K.STEEL, 1, 22); g.cyl(x, y, 0.16, 0.18, 0.72, 0.72, DK, DK, K.DARK, 1, 14); for (let i = 0; i < 8; i++) { const a = i * 0.785; g.box(x + Math.cos(a) * 1.35, y + Math.sin(a) * 1.35, 0.16, 0.24, 0.24, 0.09, S, S); } } return { base: g, barrel: null, ...none, cells: CELLS[id], lid: lidRd(0.8, 0.12, shade(p.roof, 1.1)), hinge: 0.8, lidZ: 0.18 }; };
const crane = (mod: P2): P2 => [mod[0] - MK41.row, mod[1] - MK41.col * 0.5];
const m2 = modules(2, 2), m4 = modules(4, 2);
export const VLS: Record<string, (p: Paint) => MountModel> = {
  sm2vls: (p) => mk41(p, 'sm2vls', m4, ['vlasroc'], crane(m4[6])), tasm61: (p) => mk41(p, 'tasm61', m4, ['vlasroc'], crane(m4[6])), tasm16: (p) => guest(p, 'tasm16'), vlasroc: (p) => guest(p, 'vlasroc'), sm2b: (p) => mk41(p, 'sm2b', m2, ['vlasroc8'], crane(m2[1])), vlasroc8: (p) => guest(p, 'vlasroc8'),
  sm2c: (p) => mk41(p, 'sm2c', m2), sm2d: (p) => mk41(p, 'sm2d', m2.slice(0, 3)), sm6: (p) => mk41(p, 'sm6', modules(3, 1)), mst24: (p) => mk41(p, 'mst24', modules(3, 1)), essm: (p) => mk41(p, 'essm', [[0, 0]]), asrocm: (p) => mk41(p, 'asrocm', [[0, 0]]), mst: (p) => mk41(p, 'mst', modules(3, 1), [], undefined, true),
  mk57: (p) => mk57(p, 'mk57'), mk57sm2: (p) => mk57(p, 'mk57sm2'), mk57mst: (p) => mk57(p, 'mk57mst'), mk57asr: (p) => mk57(p, 'mk57asr'),
  cps: (p) => { const g = new Geo(), c = shade(p.steel, 0.95); for (const [x, y] of CPS_TUBES) { g.cyl(x, y, 0.0, 0.03, 1.22, 1.22, shade(p.steel, 0.8), shade(p.steel, 0.72), K.STEEL, 1, 32); g.cyl(x, y, 0.03, 0.035, 1.08, 1.08, DK, DK, K.DARK, 1, 28); } for (const [x, y] of CELLS.cps) g.cyl(x, y, 0.035, 0.04, 0.46, 0.46, hex(0x8a8d86), hex(0x8a8d86), K.STEEL, 1, 18); return { base: g, barrel: null, ...none, cells: CPS_TUBES, lid: lidRd(1.1, 0.07, c), hinge: 1.1, lidZ: 0.045 }; },
  mstvpt: (p) => { const g = new Geo(); for (const x of [1.5, -1.5]) { g.cyl(x, 0, -0.3, 0.02, 1.22, 1.22, p.steel, shade(p.steel, 0.9), K.STEEL, 1, 28); g.cyl(x, 0, 0.02, 0.05, 0.3, 0.3, p.steel, p.roof, K.STEEL, 1, 14); } for (const [x, y] of CELLS.mstvpt) g.cyl(x, y, 0.02, 0.03, 0.27, 0.27, DK, DK, K.DARK, 1, 12); return { base: g, barrel: null, ...none, cells: CELLS.mstvpt, lid: lidRd(0.3, 0.03, shade(p.steel, 1.25)), hinge: 0.3, lidZ: 0.03 }; },
  aster30: (p) => bank(p, 'aster30', 0.58, 0.62, { ex: [1.15, -1.15].map((y) => [0, y, 5.0, 0.42]), split: 2 }), aster15: (p) => bank(p, 'aster15', 0.58, 0.62, { ex: [[0, 0, 5.0, 0.42]], split: 2 }), aster15q: (p) => bank(p, 'aster15q', 0.58, 0.62, { ex: [[0, 0, 2.4, 0.42]] }),
  oniks: (p) => { const m = bank(p, 'oniks', 0.95, 0.95, { round: true, bare: true }); return m; }, granit24: (p) => bank(p, 'granit24', 2.8, 2.2, { bare: true }),
  redut: (p) => bank(p, 'redut', 0.8, 0.8, { split: 4 }), kalibr: (p) => bank(p, 'kalibr', 0.96, 0.96), tsirkon: (p) => bank(p, 'tsirkon', 0.96, 0.96), uksk: (p) => bank(p, 'uksk', 0.96, 0.96), brahmos: (p) => bank(p, 'brahmos', 0.96, 0.96), shtilvl: (p) => bank(p, 'shtilvl', 0.8, 0.8), hhq9: (p) => bank(p, 'hhq9', 1.0, 0.92, { split: 2 }), yj18: (p) => bank(p, 'yj18', 1.0, 0.92, { split: 2 }), yj21: (p) => bank(p, 'yj21', 1.0, 0.92, { split: 2 }), hhq16: (p) => bank(p, 'hhq16', 0.8, 0.8, { ex: [[0, 0, 7.2, 0.26]], split: 2 }),
  aster30q: (p) => bank(p, 'aster30q', 0.58, 0.62, { ex: [[0, 0, 2.4, 0.42]] }), micavl: (p) => bank(p, 'micavl', 0.52, 0.52), mdcn: (p) => bank(p, 'mdcn', 0.64, 0.68, { ex: [[0, 0, 2.7, 0.46]] }), sm2q: (p) => mk41(p, 'sm2q', [[0, 0]]), tc2n: (p) => bank(p, 'tc2n', 0.64, 0.64), hhq16q: (p) => bank(p, 'hhq16q', 0.8, 0.8, { ex: [[0, 0, 3.6, 0.26]] }), sayyad: (p) => bank(p, 'sayyad', 0.86, 0.86, { round: true }), navvab: (p) => bank(p, 'navvab', 0.5, 0.5), hyunmoo: (p) => bank(p, 'hyunmoo', 1.7, 1.6, { round: true, bare: true }),
  hhq9r: (p) => revolver(p, 'hhq9r', 1.38, 0.62), rifm8: (p) => revolver(p, 'rifm8', 1.62, 0.5, 0.48), hhq9u: (p) => bank(p, 'hhq9u', 1.0, 0.92), yj18u: (p) => bank(p, 'yj18u', 1.0, 0.92), haegung: (p) => bank(p, 'haegung', 0.7, 0.7), redshark: (p) => bank(p, 'redshark', 0.7, 0.7),
  barak1: (p) => bank(p, 'barak1', 0.52, 0.52), barak8: (p) => bank(p, 'barak8', 0.7, 0.7), seaceptor: (p) => standing(p, 'seaceptor', 0.2, 0.75), seawolfvl: (p) => standing(p, 'seawolfvl', 0.25, 0.95),
  mk48vls: (p) => { const m = standing(p, 'mk48vls', 0.31, 1.7), g = m.base; for (let i = 0; i < 8; i++) { const x = (i - 3.5) * 0.95; g.box(x, 0, 0.05, 0.34, 0.8, 1.35, shade(p.steel, 0.95), DK); } two((s) => g.box(0, s * 1.07, 0.9, 7.2, 0.06, 0.12, shade(p.steel, 0.9), p.steel)); return m; },
};
