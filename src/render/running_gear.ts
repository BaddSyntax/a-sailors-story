import { SHAFTS_X } from '#extra/data.ts';
import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { GEARS } from '../sim/gear.ts';
import { SUBS } from '../sim/ships_mod.ts';
import type { Yard } from './yard.ts';
import { mesh } from './fittings.ts';

/* What hangs below the waterline: shafts, brackets, propellers, rudders, bilge keels and sonar domes.
   Laid out from the number of shafts and the draft, so that every class has them. Also the turning
   aerials for ships whose builders give them none. */
const BRONZE = hex(0xa07a3c), STEEL = hex(0x5b4038), two = (f: (s: number) => void) => { f(1); f(-1); };
const COUNT: Record<string, number> = { typeVII: 2, gato: 2, pt109: 3, liberty: 1, toamaru: 1, kirov: 2, nanuchka: 3, osa: 3, sboat: 3, u35: 2, e11: 2, upholder: 2, typeXXI: 2, i19: 2, pegasus: 0, virginia: 0, astute: 0, ...SHAFTS_X };
export const shafts = (c: ShipClass) => COUNT[c.id] ?? Number(/pump jet|paddle|side wheel/i.test(c.power) || (/water ?jets/i.test(c.power) && !/shaft|screw/i.test(c.power)) ? 0 : c.power.match(/(\d) (shaft|screw)/)?.[1] ?? 1);

/** A propeller at the origin on the x axis, thrusting toward +x. `skew` sweeps the tips back round the disc. */
export function screw(r: number, n: number, hand: number, skew = 0.25, wide = 1) {
  const g = new Geo(), N = 7, hub = r * 0.2, pt = (k: number, i: number, e: number): V3 => {
    const t = i / N, q = hub * 0.8 + (r - hub * 0.8) * t, c = r * wide * (0.32 + 0.62 * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.72))) * Math.sqrt(Math.max(0.02, 1 - Math.pow(t, 6))) * (5.2 / (n + 1.4)), p = Math.atan((1.15 * 2 * r) / (6.2832 * q)), a = (k / n) * 6.2832 + hand * (skew * t * t * 2 + (e * c * 0.5 * Math.cos(p)) / q), x = -e * c * 0.5 * Math.sin(p) - t * r * 0.06;
    return [x, Math.cos(a) * q, Math.sin(a) * q];
  };
  for (let k = 0; k < n; k++) for (let i = 0; i < N; i++) for (const [a, b] of [[-1, 0], [0, 1]]) g.quad(pt(k, i, a), pt(k, i + 1, a), pt(k, i + 1, b), pt(k, i, b), shade(BRONZE, 0.86 + 0.16 * (i % 2) + 0.12 * b), K.CANVAS);
  g.tube([r * 0.22, 0, 0], [-r * 0.2, 0, 0], hub, hub * 0.92, shade(BRONZE, 0.8), 14, K.CANVAS); g.tube([-r * 0.2, 0, 0], [-r * 0.5, 0, 0], hub * 0.92, hub * 0.12, shade(BRONZE, 0.95), 14, K.CANVAS); return g;
}
/** Balanced rudder on its stock. */
const rudder = (y: Yard, x: number, yy: number, z0: number, z1: number, l: number, col: V3) => { const o = (k: number, s: number): P2[] => [[x + l * 0.42 * k + s, yy], [x + l * 0.2 * k + s, yy + l * 0.07], [x - l * 0.55 * k + s, yy + 0.03], [x - l * 0.55 * k + s, yy - 0.03], [x + l * 0.2 * k + s, yy - l * 0.07]]; y.g.prism(o(0.8, l * 0.04), z0, z1, col, shade(col, 1.1), K.CANVAS, o(1, 0)); };

export function runningGear(y: Yard) {
  if (y.c.cushion || y.driven) return;
  const { c, g } = y, L = c.L, T = c.T, n = shafts(c), spin = (x: number, yy: number, z: number, r: number, b: number, hand: number, skew: number, wide = 1) => y.spins.push({ x, y: yy, z, g: screw(r, b, hand, skew, wide), kind: 'prop', rate: hand * (r > 1.6 ? 3 : 5), face: 0, rest: 0 });
  const body = SUBS[c.id]; if (body) {
    const z = -(body.tail ?? body.axis), x = -L / 2 - 0.1, late = c.year > 1965;
    if (n === 0) { // Pump jet: a duct round the rotor, on struts from the tail cone.
      const r = c.B * 0.27, ring = 28; for (let i = 0; i < ring; i++) { const a = (i / ring) * 6.2832, b = ((i + 1) / ring) * 6.2832, q = (t: number, X: number, k: number): V3 => [x + X, Math.cos(t) * r * k, z + Math.sin(t) * r * k]; g.quad(q(a, 1.6, 1.06), q(b, 1.6, 1.06), q(b, -2, 0.86), q(a, -2, 0.86), shade(y.p.steel, 0.8), K.CANVAS); g.quad(q(a, -2, 0.8), q(b, -2, 0.8), q(b, 1.6, 0.98), q(a, 1.6, 0.98), shade(y.p.steel, 0.5), K.CANVAS); g.quad(q(a, 1.6, 0.98), q(b, 1.6, 0.98), q(b, 1.6, 1.06), q(a, 1.6, 1.06), y.p.steel, K.CANVAS); }
      for (let i = 0; i < 5; i++) { const a = i * 1.2566 + 0.3; g.tube([x + 1.2, 0, z], [x + 1.2, Math.cos(a) * r, z + Math.sin(a) * r], 0.16, 0.12, shade(y.p.steel, 0.7), 6); } spin(x - 0.6, 0, z, r * 0.8, 9, 1, 0.2, 1.3); return;
    }
    if (n === 1) spin(x, 0, z, c.B * 0.24, late ? 7 : 5, 1, late ? 0.6 : 0.2); else for (let i = 0; i < n; i++) { const s = i - (n - 1) / 2, yy = s * c.B * (n === 2 ? 0.44 : 0.3), X = n === 3 && !s ? x : x + L * 0.035; g.tube([X, yy, z], [X + L * 0.07, yy * 0.96, z + 0.1], c.B * 0.035, c.B * 0.06, shade(y.p.steel, 0.75), 10); spin(X, yy, z, c.B * (n === 2 ? 0.17 : 0.14), late ? 7 : 3, s < 0 ? -1 : 1, late ? 0.5 : 0.15); }
    return;
  }
  const sub = c.type === 'SS', ak = c.type === 'AK', late = c.year >= 1955, fast = c.type === 'PG' || c.type === 'PT', k = (x: number) => y.keel(x);
  let aft = 0; for (let i = 0; i < g.p.length; i += 3) if (g.p[i + 2] < -0.2 && g.p[i] < aft) aft = g.p[i]; // the sternpost as drawn
  if (n) {
    const D = T * (n === 1 ? (ak ? 0.66 : 1) : n === 2 ? (sub ? 0.36 : c.type === 'BB' ? 0.52 : 0.68) : n === 3 ? (fast || c.type === 'DD' ? 0.5 : 0.46) : c.type === 'CV' || c.type === 'BB' ? 0.5 : 0.58), r = D / 2, b = n === 1 && !ak ? 5 : c.type === 'CV' && late ? 5 : late && !fast ? 5 : c.std > 9000 ? 4 : 3;
    const at: [number, number][] = n === 1 ? [[ak ? -0.468 : -0.45, 0]] : n === 2 ? [[-0.446, 0.5], [-0.446, -0.5]] : n === 3 ? [[-0.45, 0], [-0.43, 0.58], [-0.43, -0.58]] : [[-0.448, 0.34], [-0.448, -0.34], [-0.405, 0.68], [-0.405, -0.68], ...(n > 4 ? [[-0.34, 0.84], [-0.34, -0.84]] as [number, number][] : [])];
    const l = Math.max(1, Math.min(L * 0.03, T * 0.75)), xr = Math.max(-0.474 * L, (y.tailX ?? -L) + l * 0.1), on = xr + 0.474 * L; // under the counter, however far that hangs over
    if (y.twinY) for (const q of at) q[1] = Math.sign(q[1]);
    for (const [u, w] of at) {
      const x = u * L + on, hb = y.wl(x), yy = y.twinY ? w * y.twinY : w * Math.max(hb, r * 2.1 / Math.max(0.34, Math.abs(w) || 1) * 0.5), z = ak ? -T * 0.58 : Math.min(-r * 1.15, -T * (n === 1 ? 1.06 : 1) + r), xf = x + L * (n === 1 ? 0.13 : 0.15), zf = Math.max(z + r * 0.1, -k(xf) * 0.86), sr = D * 0.055;
      g.tube([x, yy, z], [xf, yy * 0.94, zf], sr, sr, shade(STEEL, 1.5), 9, K.CANVAS); g.tube([xf - L * 0.03, yy * 0.95, zf + (z - zf) * 0.2], [xf + L * 0.02, yy * 0.93, zf], sr * 1.8, sr * 3, STEEL, 9, K.CANVAS);
      if (!ak) for (const q of w ? [0.5, -0.9] : [0.7, -0.7]) { const X = x + D * 0.3; let Y = yy + q * r * (w < 0 ? -1 : 1), Z = Math.min(-0.1, -k(X) * 0.5); if (y.skinHalf) { while (Z < -0.5 && Math.abs(Y) > y.skinHalf(X, Z) * 0.92) Z += 0.1; const m = y.skinHalf(X, Z) * 0.92; Y = Math.max(-m, Math.min(m, Y)); } g.tube([X, yy, z], [X, Y, Z], sr * 0.9, sr * 0.9, STEEL, 6, K.CANVAS); g.tube([X - D * 0.12, yy, z], [X + D * 0.12, yy, z], sr * 1.7, sr * 1.7, STEEL, 10, K.CANVAS); }
      spin(x, yy, z, r, b, w < 0 ? -1 : 1, late ? 0.45 : 0.12);
    }
    const pair = (late && n >= 2 && !fast) || (n >= 3 && c.year > 1925 && c.std > 20000), x = xr, zb = -T * (ak ? 0.96 : 0.88);
    if (y.twinY) two((s) => rudder(y, x, s * y.twinY, zb, -0.2, l, STEEL)); else if (pair) two((s) => rudder(y, x, s * Math.max(y.wl(-0.446 * L) * 0.36, 1), zb, -0.2, l, STEEL)); else { /* under a long counter it hangs on the sternpost, between the screws */ const X = n === 2 && !sub && x + l * 0.42 < aft ? aft - l * 0.25 : x; rudder(y, X, 0, zb, -0.2, l, STEEL); }
  }
  // Bilge keels at the turn of the bilge, and stabiliser fins on later escorts.
  if (y.twinY) return;
  if (!sub && !fast && !ak) for (let i = 0; i < 12; i++) two((s) => { const q = (j: number, o: number): V3 => { const x = (-0.17 + (0.34 * j) / 12) * L, [a, z] = y.turnOf?.(x) ?? [y.wl(x) * 0.86, -T * 0.8]; return [x, s * (a - 0.05 + o * 0.75), z + 0.05 - o * 0.7]; }, w = (j: number) => Math.min(1, j * 0.7, (12 - j) * 0.7) * Math.min(1.1, T * 0.16); g.quad(q(i, 0), q(i + 1, 0), q(i + 1, w(i + 1)), q(i, w(i)), shade(STEEL, 0.8), K.CANVAS); });
  if (late && !sub && !fast && c.type !== 'CV' && c.L > 90 && c.L < 200) two((s) => { const x = L * 0.02, [a, z] = y.turnOf?.(x) ?? [y.wl(x) * 0.88, -T * 0.86]; g.prism([[x + 1.1, s * a * 0.8], [x - 1.1, s * a * 0.8], [x - 0.9, s * (a + 1.7)], [x + 0.5, s * (a + 1.7)]], z - T * 0.06, z, STEEL, STEEL, K.CANVAS); });
  // Sonar: a bulb under the forefoot for the big sets, a small dome on the keel for the rest.
  if (late && !sub && !fast && c.type !== 'CV' && c.sonar?.active && !y.fitted.some((f) => GEARS[f.id]?.kind === 'sonar')) { const big = c.sonar.active >= 12000, rx = big ? L * 0.036 : 2, rz = big ? T * 0.24 : 0.7, x = big ? L * 0.5 - (y.rakeB < 0 ? rx * 0.8 : y.rakeB * 1.25) - rx * 0.5 : L * 0.33, z = big ? -T * 1.02 : -T, M = 12; for (let i = 0; i < M; i++) for (let j = 0; j < 16; j++) { const q = (a: number, b: number): V3 => { const u = (a / M) * Math.PI, v = (b / 16) * 6.2832; return [x + Math.cos(u) * rx, Math.sin(u) * Math.cos(v) * rz * 0.9, z + Math.sin(u) * Math.sin(v) * rz]; }; g.quad(q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1), hex(0x3b3e40), K.CANVAS); } }
}

/** Where a turning aerial goes when the tallest thing on board is no guide. */
const AT: Record<string, [number, number, number]> = {};
/** Give radar ships a turning aerial at the masthead if the builder left them without. */
export function aerials(y: Yard) {
  const c = y.c; if (y.exact || c.year < 1939 || y.spins.some((s) => s.kind === 'search') || (!c.airR && !c.radar.some((r) => !r.fc))) return; const p = y.g.p, sub = c.type === 'SS'; let X = 0, Y = 0, Z = -1;
  for (let i = 0; i < p.length; i += 3) if (p[i + 2] > Z && (Math.abs(p[i + 1]) < 1.2 || c.type === 'CV')) { X = p[i]; Y = p[i + 1]; Z = p[i + 2]; } const o = AT[c.id]; if (o) [X, Y, Z] = o;
  const col = shade(y.p.steel, 0.7), big = c.std > 9000;
  if (c.year >= 1950) { const w = sub ? 1 : big ? 3 : 2.4, s = shade(y.p.steel, 1.2); y.turn('search', X, Y, Z, 1, () => { y.g.cyl(X, Y, Z - 0.3, Z + 0.35, 0.24, 0.2, y.p.steel, y.p.roof); y.g.box(X, Y, Z + 0.35, 0.28, w, 0.3, s, shade(s, 1.1), K.CANVAS); }); return; }
  if (sub) { mesh(y, X, Y, Z - 0.3, 1.1, 0.6, { cut: 0.4, bow: 0.12, horn: false, col }); return; }
  if (c.nation === 'USA' || c.nation === 'Germany' || c.nation === 'Japan') { const us = c.nation === 'USA'; mesh(y, X, Y, Z - 0.4, us && big ? 4.6 : us ? 2.6 : big ? 4 : 2.4, us && big ? 4.2 : us ? 1.7 : big ? 2 : 1.3, { cut: 0.05, bow: 0.05, tilt: 0.02, horn: false, col }); return; }
  // British air warning: stacked dipoles on a turning masthead frame.
  y.turn('search', X, Y, Z, 2, () => { const g = y.g, w = big ? 2.6 : 1.5, h = big ? 2 : 1.3; g.tube([X, Y, Z - 0.3], [X, Y, Z + h], 0.13, 0.09, y.p.steel, 6); for (const d of [0.25, h]) { g.tube([X - 0.6, Y, Z + d], [X + 0.9, Y, Z + d], 0.06, 0.06, y.p.steel, 5); for (const q of [-0.6, 0.9]) g.tube([X + q, Y - w, Z + d], [X + q, Y + w, Z + d], 0.055, 0.055, y.p.steel, 5); } });
}
