import { kiev } from './hulls_kiev.ts';
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { circle, crt, lattice, panel, pit, whip, windows } from './hulls_mod.ts';
import { BOOT, DK, RED, WHITE, quad, two } from './kit.ts';
import type { Entry } from './kit.ts';
import { DECKS } from '../sim/deck.ts';
import { Yard } from './yard.ts';
import { GLASS, around, house, pipe, platform } from './fittings.ts';
import { stack } from './hulls_nato.ts';

interface Flat { paint: string; side: V3; deck: V3; kind: number; /** deck outline from stern to bow and back, counter-clockwise */ edge: P2[]; /** hangar walls: from, to, half-width aft and forward */ box: [number, number, number, number][]; roof?: V3; /** weather deck forward */ fore?: V3 }
const mirror = (h: P2[]): P2[] => [...h.map(([a, b]): P2 => [a, -b]), ...[...h].reverse()];
/** Hull, hangar sides, flight deck and lifts. The rest of the ship goes on top. */
function flat(c: ShipClass, o: Flat) {
  const p = o.roof ? { ...PAINT[o.paint], roof: o.roof } : PAINT[o.paint], y = new Yard(c, p, o.fore ?? o.deck, K.DECK), g = y.g, Z = DECKS[c.id].z; y.hull(o.side, BOOT, RED, 0.4, c.L * 0.026, c.L * 0.016); y.rails(c.L * 0.42, c.L * 0.485, 2.2);
  for (const [a, b, w0, w1] of o.box) y.tier(a, b, w0, w1, y.z((a + b) / 2) - 0.4, Z - 1, { ch: 1.4, rail: false }); g.prism(o.edge, Z - 1.1, Z, shade(p.steel, 0.9), o.deck, o.kind);
  for (const l of DECKS[c.id].lifts) { const k = 0.14; g.box(l.x, l.y, Z + 0.004, l.l, l.w, 0.02, p.dark, shade(o.deck, 0.5)); g.box(l.x, l.y, Z + 0.006, l.l - k * 2, l.w - k * 2, 0.03, p.steel, shade(o.deck, 0.93), o.kind); }
  // Shutters and vents along the hangar, and the sponsons under the guns.
  for (const [a, b, w] of o.box) for (let x = a + 5; x < b - 5; x += 8.4) two((s) => g.box(x, s * (w + 0.02), Z - 4.4, 4.2, 0.12, 2.2, shade(p.steel, 0.6), shade(p.steel, 0.8), K.DARK));
  for (const m of c.mounts) if (Math.abs(m.y) > c.B * 0.44 && m.z < Z + 1 && c.type === 'CV') { const r = m.w === 'us20' ? 1.5 : m.w.startsWith('uk45') ? 3.6 : m.w === 'us5_38o' ? 3.7 : 2.7; g.cyl(m.x, m.y, m.z - 0.7, m.z, r, r, p.steel, p.roof, K.DECK); g.box(m.x, m.y * 0.84, m.z - 0.8, r * 1.8, Math.abs(m.y) * 0.34, 0.75, p.steel, p.roof, K.DECK); if (!m.w.startsWith('uk45')) g.ring(m.x, m.y, m.z - 0.1, m.z + 0.95, r, 0.1, p.steel); g.cyl(m.x, m.y * 0.9, m.z - 3.6, m.z - 0.7, r * 0.35, r * 0.35, p.steel, null, K.STEEL, 1.9); }
  return { y, g, p, Z };
}
const dashes = (y: Yard, x0: number, x1: number, yy: number, z: number, w = 0.3, r = 0, step = 7.2) => { for (let x = x0; x < x1; x += step) { const a = yy + (x - x0) * Math.tan(r), b = yy + (x + step * 0.5 - x0) * Math.tan(r); y.g.prism([[x, a - w / 2], [x + step * 0.5, b - w / 2], [x + step * 0.5, b + w / 2], [x, a + w / 2]], z, z + 0.03, WHITE, WHITE, K.CANVAS); } };
const wires = (y: Yard, xs: number[], w: number, z: number) => { for (const x of xs) { y.g.box(x, 0, z + 0.03, 0.09, w * 2, 0.04, DK, DK); two((s) => y.g.box(x, s * (w + 0.4), z, 0.7, 0.5, 0.18, y.p.steel, y.p.dark)); } };

/** Invincible: slab sides carried up to the flight deck, and a very long island with two broad funnels, plated mainmast between them and a white dome at each end. */
function invincible(c: ShipClass) {
  const deck = hex(0x4c5553), side = hex(0x7d878c), edge: P2[] = [[-103, -13], [-98, -15.4], [62, -15.4], [76, -8], [84, 1], [84, 16.7], [-98, 16.7], [-103, 14.2]], { y, g, p, Z } = flat(c, { paint: 'rn80', side, deck, kind: K.DECK, box: [[-98, 70, 10, 8]], edge }), S = p.steel;
  // Plating that flares from the hull out to the flight deck edge.
  const rim = (x: number, s: number) => { let w = 0; edge.forEach((a, i) => { const b = edge[(i + 1) % edge.length], lo = Math.min(a[0], b[0]), hi = Math.max(a[0], b[0]); if (x >= lo && x <= hi && hi > lo) { const v = (a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])) * s; if (v > w) w = v; } }); return w; };
  two((s) => { const n = 60; for (let i = 0; i < n; i++) { const a = -102.9 + (186.8 * i) / n, b = -102.9 + (186.8 * (i + 1)) / n, f = (x: number): [V3, V3] => { const w = rim(x, s), h = y.hb(x) - 0.1; return [[x, s * h, Z - 3.6], [x, s * Math.max(h, w - 0.05), Z - 1.05]]; }, [A, B] = f(a), [C, D] = f(b); if (s > 0) g.quad(C, A, B, D, side, K.HULL); else g.quad(A, C, D, B, side, K.HULL); } });
  // The ramp: a curved wedge at the port bow.
  const n = 14, x0 = 56, x1 = 84, rise = (k: number) => 2.4 * k * k; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b, za = Z + rise(a) + 0.02, zb = Z + rise(b) + 0.02, L0 = 4.6, L1 = 16.6; g.quad([xa, L0, za], [xb, L0, zb], [xb, L1, zb], [xa, L1, za], shade(deck, 1.06), K.DECK); g.quad([xa, L1, za], [xb, L1, zb], [xb, L1, Z], [xa, L1, Z], S, K.STEEL); g.quad([xa, L0, Z], [xb, L0, Z], [xb, L0, zb], [xa, L0, za], S, K.STEEL); } g.quad([x1, 4.6, Z], [x1, 16.6, Z], [x1, 16.6, Z + 2.42], [x1, 4.6, Z + 2.42], shade(S, 0.85), K.STEEL);
  dashes(y, -96, 54, 10.6, Z + 0.01, 0.5, 0, 9); for (const yy of [5, 16.2]) dashes(y, -96, 56, yy, Z + 0.01, 0.2, 0, 4); for (const x of [-84, -66, -48, -30, -12, 6]) circle(g, x, 10.6, Z + 0.01, 4.2, 0.35);
  // Openings in the side: boat bays amidships, mooring ports, ventilation.
  const hole = (x: number, s: number, z: number, l: number, h: number) => { const w = Math.min(y.hb(x - l / 2), y.hb(x + l / 2)); g.box(x, s * (w - 0.02), z, l, 0.16, h, DK, DK, K.DARK); for (const k of [-1, 1]) { g.box(x + (k * l) / 2, s * (w + 0.02), z, 0.14, 0.22, h, shade(side, 1.15)); } g.box(x, s * (w + 0.02), z + h - 0.05, l, 0.22, 0.14, shade(side, 1.15)); g.box(x, s * (w + 0.02), z - 0.1, l, 0.22, 0.14, shade(side, 1.15)); };
  two((s) => { hole(-7, s, 5.9, 10.4, 5); y.boat(-7, s * (y.hb(-7) - 0.7), 6.6, 8.2, 2.4); for (const [x, l] of [[-16.2, 6], [22.6, 6], [-44.6, 7.6], [31.4, 7.6]]) hole(x, s, 7, l, 1.6); for (const x of [-16.2, 22.6]) hole(x, s, 9.7, 6, 1.4); for (const x of [-94.6, -88]) hole(x, s, 6.7, 3.4, 2.2); for (const x of [-57.4, -50.8, 37.2, 41.6]) hole(x, s, 6.9, 2.3, 2.1); hole(41.6, s, 9.7, 3, 2.2); for (const [a, b] of [[-67, -52], [-38, -30], [48, 56], [62, 67]]) for (let x = a; x <= b; x += 1.7) g.box(x, s * (y.hb(x) + 0.01), 10, 0.36, 0.1, 0.36, DK, DK, K.DARK); });
  const I = -12.2, W = 2.9, at = (x0: number, x1: number, w = W, ch = 0.6): P2[] => [[x1, w - ch], [x1 - ch, w], [x0 + ch, w], [x0, w - ch], [x0, ch - w], [x0 + ch, -w], [x1 - ch, -w], [x1, ch - w]];
  y.offset(I, () => {
    const g = y.g;
    // Long lower deckhouse, stepped up at both ends under the missile directors.
    house(y, at(-53, 43.6), Z, Z + 3.6, { roof: p.roof }); house(y, at(-50.4, -32.8, 2.8), Z + 3.6, Z + 6.6, { ports: false }); house(y, at(-32.9, 21.4, 2.7), Z + 3.6, Z + 5.6, { ports: false }); house(y, at(35.6, 43.2, 2.8), Z + 3.6, Z + 6.6, { ports: false });
    // Bridge: two rows of windows, the upper one the flying control position.
    house(y, at(21, 35.8, 2.8), Z + 3.6, Z + 11, { ports: false }); const br = at(26.4, 36.4, 3.1, 0.9), up = at(23.4, 36.2, 3, 0.9); house(y, br, Z + 9.2, Z + 11.4, { bare: true, rail: 'none' }); house(y, up, Z + 11.4, Z + 14, { bare: true }); around(br, 1.05, (x, yy, a) => { if (x > 28 && Math.cos(a) > -0.3) y.g.box(x + Math.cos(a) * 0.03, yy + Math.sin(a) * 0.03, Z + 10.1, 0.09, 0.82, 0.8, GLASS, GLASS, K.GLASS, a); }); around(up, 1.05, (x, yy, a) => y.g.box(x + Math.cos(a) * 0.03, yy + Math.sin(a) * 0.03, Z + 12.5, 0.09, 0.82, 0.85, GLASS, GLASS, K.GLASS, a));
    // Funnels, their tops rising forward, uptakes standing clear.
    for (const [a, b, z0, za, zf] of [[-32.4, -19.6, 5.4, 14.2, 15], [4.4, 18.6, 5.4, 16.8, 17.7]]) { stack(y, [a, b, 2.7], Z + z0, [a + 1.2, b - 1, 2.1], Z + za, Z + zf, 0.5, 0.55); for (const [k, l] of [[0.42, 2.9], [0.68, 2.9]]) { const x = a + (b - a) * k + 0.8; g.prism([[x - l / 2, -1.5], [x + l / 2, -1.5], [x + l / 2, 1.5], [x - l / 2, 1.5]], Z + za, Z + zf + 1.8, DK, hex(0x0a0a0b), K.DARK); two((s) => pit(y, x, s * 0.75, Z + zf + 1.05, 0.6)); } two((s) => { for (const [k, l] of [[0.14, 3], [0.42, 1.9], [0.62, 1.6]]) g.box(a + (b - a) * k + 0.8, s * 2.62, Z + z0 + 1.6, l, 0.3, 1.9, DK, S, K.SLAT); }); }
    // Mainmast between the funnels, foremast behind the bridge.
    stack(y, [-9.4, -4.4, 2.1], Z + 5.5, [-7.7, -5.4, 1], Z + 24.2, Z + 24.2, 0, 0.6); platform(y, -4.4, 0, Z + 24.1, 7.4, 3.4); two((s) => pipe(g, [-1.4, s * 1, Z + 24.1], [-5.6, s * 0.9, Z + 21.4], 0.12, S)); stack(y, [-7.6, -5.4, 1.1], Z + 24.2, [-7, -6, 0.5], Z + 28, Z + 28); g.box(-9, 0, Z + 14, 0.8, 1.4, 1.2, S, p.roof); two((s) => { g.tube([-6.6, 0, Z + 22.4], [-6.6, s * 4.4, Z + 22.4], 0.12, 0.1, S, 8); g.cyl(-6.6, s * 4.3, Z + 21.6, Z + 23.4, 0.14, 0.14, WHITE); });
    stack(y, [21.4, 24.2, 1.2], Z + 10.9, [21.8, 23.4, 0.7], Z + 25.6, Z + 25.6, 0, 0.6); platform(y, 23.8, 0, Z + 25.5, 4, 2.4); g.tube([22.4, 0, Z + 25.6], [22.4, 0, Z + 34.6], 0.2, 0.08, S, 10); pipe(g, [21.8, 0, Z + 25.4], [18.6, 0, Z + 29.4], 0.09, S); two((s) => { g.tube([22.5, 0, Z + 23], [22.5, s * 3.8, Z + 23], 0.11, 0.09, S, 8); g.cyl(22.5, s * 3.7, Z + 22.2, Z + 24, 0.13, 0.13, WHITE); });
    g.cyl(30.2, 0, Z + 14, Z + 17.6, 1.3, 1, S, p.roof, K.STEEL, 1, 22); platform(y, 30.2, 0, Z + 17.4, 3, 3);
    g.cyl(-35.4, 0, Z + 6.6, Z + 9.2, 0.7, 0.6, S, p.roof, K.STEEL, 1, 16); g.tube([-38.6, 0, Z + 6.6], [-38.6, 0, Z + 16.4], 0.24, 0.12, S, 10); for (const [x, z, h] of [[-41, 6.6, 12], [-33.2, 6.6, 14], [25.6, 14, 8], [34.6, 14, 6]]) whip(y, x, 1.6, Z + z, h); y.light(33.6, -2, Z + 14);
    for (const x of [-26, -13.6, 0.4]) { const l = x === -13.6 ? 6 : 9; y.boat(x, -4.5, Z + 3.4, l, 2.3); for (const k of [-0.36, 0.36]) { pipe(g, [x + l * k, -2.8, Z + 2.4], [x + l * k, -3.6, Z + 5.4], 0.16, S, 8); pipe(g, [x + l * k, -3.6, Z + 5.4], [x + l * k, -4.5, Z + 5.7], 0.13, S, 8); } } y.flag('Britain', -8.6, Z + 26, 2.4);
  });
  y.fit('t909', -46.6, I, Z + 6.6, Math.PI); y.fit('t909', 39.6, I, Z + 6.6); y.fit('t1022', 30.2, I, Z + 17.6); y.fit('t992', -6.5, I, Z + 28); y.g.cyl(25, I, Z + 25.6, Z + 26.5, 0.42, 0.36, y.p.steel, y.p.roof, K.STEEL, 1, 12); y.fit('t1006', 25, I, Z + 26.5); y.g.cyl(22.4, I, Z + 29.2, Z + 29.45, 0.9, 0.9, y.p.steel, y.p.roof, K.STEEL, 1, 16); y.fit('uaa1', 22.4, I, Z + 29.4); y.fit('scot', -35.4, I, Z + 9.2); y.fit('scot', 27.4, I, Z + 14); y.fit('t670', -2.6, I + 1.4, Z + 5.6, Math.PI / 2); y.fit('corvus', -16.4, I, Z + 5.6, -Math.PI / 2); y.fit('corvus', 2.2, I, Z + 5.6, -Math.PI / 2); y.fit('corvus', -51.6, I, Z + 3.6, Math.PI);
  g.cyl(82, -5, Z - 3, Z + 0.95, 2.6, 2.6, S, p.roof, K.DECK, 1, 28); y.anchors(90, 98, 1.3, 2, 0.8); return y;
}
const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const HULLS_CV: Record<string, Entry> = { invincible: e(invincible, 'rn80', [[12.6, -12.2, 33.6], [-24.8, -12.2, 30.8]]), kiev: e(kiev, 'ussr', [[-5.5, -10.2, 37]]) };
