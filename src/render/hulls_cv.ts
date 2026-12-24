import { kievIsland } from './hulls_soviet.ts';
import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { PAINT } from './mounts.ts';
import { dome } from './mounts_mod.ts';
import { circle, crt, dish, lattice, panel, pit, tower, whip, windows } from './hulls_mod.ts';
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

function enterprise(c: ShipClass) {
  const wood = hex(0x4f5d69), { y, g, p, Z } = flat(c, { paint: 'USA', side: hex(0x4f5f70), deck: wood, kind: K.FLIGHT, roof: hex(0x5f6e7d), box: [[-106, 92, 11.6, 11.8]], edge: mirror([[-121, 11], [-118, 13], [-96, 14.4], [92, 14.4], [108, 12.6], [120, 10.6]]) });
  dashes(y, -112, 112, 0, Z); two((s) => dashes(y, -112, 104, s * 10.4, Z, 0.16, 0, 9)); wires(y, [-104, -98, -92, -86, -80, -74, -68, 74, 81, 88], 12, Z); for (const x of [-119.6, 118.6]) g.box(x, 0, Z - 0.02, 2, 21, 0.05, p.steel, p.roof); for (const x of [98, 106, 113, -112]) two((s) => g.tube([x, s * 4.6, y.z(x)], [x, s * 7, Z - 1], 0.42, 0.34, p.steel, 8));
  for (const [a, b] of [[-78, -46], [-42, 36], [50, 74]] as const) two((s) => { if (s < 0 && a === -42) return; g.box((a + b) / 2, s * 15.6, Z - 1.8, b - a, 2, 0.3, p.steel, p.roof, K.GRATE); g.box((a + b) / 2, s * 16.6, Z - 1.5, b - a, 0.1, 0.95, p.steel, shade(p.steel, 1.2)); });
  g.box(12, -14.6, Z - 1.4, 56, 5.4, 1.4, p.steel, p.roof, K.DECK); y.offset(-13.6, () => {
    const g = y.g;
    y.tier(-13, 38, 3, 2.8, Z, Z + 2.9, { ch: 1 }); y.tier(8, 30, 2.8, 2.4, Z + 2.9, Z + 5.8, { ch: 1 }); y.tier(12, 28, 2.6, 2.2, Z + 5.8, Z + 8.6, { ch: 1 }); y.tier(14, 27, 3, 2.4, Z + 8.6, Z + 11.2, { ch: 1 }); windows(y, 17, 27, 2.3, Z + 9.4); y.coam([[15, -2.6], [26, -2.2], [26, 2.2], [15, 2.6]], Z + 11.2, 1);
    y.funnel(-1.5, Z + 2.6, Z + 15.4, 7.4, 2.3, 0.2, 1.1); y.director(24, 0, Z + 11.2, Z + 14.6, 1.5, 2, true); y.director(-10, 0, Z + 5, Z + 8.6, 1.5, 2, true); y.tub(34, 0, Z, Z + 2.9, 2.7); y.tub(-9, 0, Z, Z + 2.9, 2.7);
    two((s) => { g.tube([18, s * 1.6, Z + 11], [16, 0, Z + 22], 0.28, 0.22, p.steel, 7); y.light(10, s * 2.2, Z + 5.9); }); y.mast(16, Z + 11, Z + 27, [[Z + 18, 3.6], [Z + 22, 2.4]], 0); y.turn('search', 17, 0, Z + 20, 4.8, () => y.g.box(17, 0, Z + 20, 0.4, 4.8, 4.4, shade(p.steel, 0.85), shade(p.steel, 1.25), K.GRATE)); y.flag('USA', 14.6, Z + 24, 2.4);
  }); y.crane(-20, -13, Z, 7, 8, 0, Z + 9); y.anchors(104, 113, 1.4, 2, 0.8); return y;
}
function illustrious(c: ShipClass) {
  const { y, g, p, Z } = flat(c, { paint: 'Britain', side: hex(0x747f84), deck: hex(0x5b6365), kind: K.DECK, box: [[-104, 92, 12.8, 12.4]], edge: mirror([[-114, 7.6], [-108, 11.6], [-92, 14], [84, 14], [98, 11], [108, 7.4]]) });
  dashes(y, -104, 100, 0, Z); two((s) => dashes(y, -90, 82, s * 9.6, Z, 0.18, 0, 8)); wires(y, [-100, -93, -86, -60, -53, -46, 20, 27], 11.6, Z); g.prism([[-114, -7.5], [-107, -11.6], [-107, 11.6], [-114, 7.5]], Z - 0.05, Z + 0.03, p.steel, shade(p.roof, 0.9)); circle(g, 30, 0, Z, 4, 0.35);
  g.box(18, -14.6, Z - 1.3, 72, 5, 1.3, p.steel, p.roof, K.DECK); y.offset(-13, () => {
    const g = y.g;
    y.tier(-18, 49, 2.9, 2.7, Z, Z + 2.8, { ch: 1 }); y.tier(12, 43, 2.8, 2.5, Z + 2.8, Z + 5.4, { ch: 1 }); y.tier(18, 37, 2.7, 2.3, Z + 5.4, Z + 8, { ch: 1 }); y.tier(20, 35, 2.9, 2.4, Z + 8, Z + 10.4, { ch: 1 }); windows(y, 24, 35, 2.4, Z + 8.8); y.coam([[21, -2.6], [34, -2.2], [34, 2.2], [21, 2.6]], Z + 10.4, 1);
    y.funnel(4, Z + 2.6, Z + 13.4, 5.6, 2.3, 0.3, 1.1); y.director(29, 0, Z + 10.4, Z + 13.4, 1.4, 1.8, false); y.director(-10, 0, Z + 2.8, Z + 6, 1.3, 1.7, false); y.tub(45, 0, Z, Z + 2.8, 2.6); y.tub(40, 0, Z + 2.8, Z + 5.4, 2.6); y.tub(-14, 0, Z, Z + 2.8, 2.6);
    two((s) => { g.tube([17.4, s * 1.8, Z + 5], [16, 0, Z + 18], 0.3, 0.22, p.steel, 7); y.light(14, s * 2, Z + 5.5); }); y.mast(16, Z + 5, Z + 27, [[Z + 16, 4], [Z + 21, 2.6]], 0); g.cyl(16, 0, Z + 13, Z + 14.6, 1.3, 1.3, p.steel, p.roof); y.flag('Britain', 14.4, Z + 22, 2.4); for (let i = 0; i < 3; i++) y.raft(-4 + i * 3, 2.4, Z + 2.9);
  }); y.crane(-22, -13, Z, 6, -10, 0, Z + 8); two((s) => { for (const x of [-20, 6, 20]) y.boat(x, s * 15.2, 8.4, 9, 2.6); }); y.anchors(96, 105, 1.3, 1.8, 0.8); return y;
}
/** Invincible: slab sides carried up to the flight deck, and a very long island with two broad funnels, plated mainmast between them and a white dome at each end. */
function invincible(c: ShipClass) {
  const deck = hex(0x4c5553), side = hex(0x7d878c), edge: P2[] = [[-103, -13], [-98, -15.4], [62, -15.4], [76, -8], [84, 1], [84, 13.4], [70, 15.4], [-98, 15.4], [-103, 13]], { y, g, p, Z } = flat(c, { paint: 'rn80', side, deck, kind: K.DECK, box: [[-98, 70, 10, 8]], edge }), S = p.steel;
  // Plating that flares from the hull out to the flight deck edge.
  const rim = (x: number, s: number) => { let w = 0; edge.forEach((a, i) => { const b = edge[(i + 1) % edge.length], lo = Math.min(a[0], b[0]), hi = Math.max(a[0], b[0]); if (x >= lo && x <= hi && hi > lo) { const v = (a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])) * s; if (v > w) w = v; } }); return w; };
  two((s) => { const n = 60; for (let i = 0; i < n; i++) { const a = -102.9 + (186.8 * i) / n, b = -102.9 + (186.8 * (i + 1)) / n, f = (x: number): [V3, V3] => { const w = rim(x, s), h = y.hb(x) - 0.1; return [[x, s * h, Z - 3.6], [x, s * Math.max(h, w - 0.05), Z - 1.05]]; }, [A, B] = f(a), [C, D] = f(b); if (s > 0) g.quad(C, A, B, D, side, K.HULL); else g.quad(A, C, D, B, side, K.HULL); } });
  // The ramp: a curved wedge at the port bow.
  const n = 14, x0 = 56, x1 = 84, rise = (k: number) => 2.4 * k * k; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b, za = Z + rise(a) + 0.02, zb = Z + rise(b) + 0.02, L0 = 1.4, L1 = 12.6; g.quad([xa, L0, za], [xb, L0, zb], [xb, L1, zb], [xa, L1, za], shade(deck, 1.06), K.DECK); g.quad([xa, L1, za], [xb, L1, zb], [xb, L1, Z], [xa, L1, Z], S, K.STEEL); g.quad([xa, L0, Z], [xb, L0, Z], [xb, L0, zb], [xa, L0, za], S, K.STEEL); } g.quad([x1, 1.4, Z], [x1, 12.6, Z], [x1, 12.6, Z + 2.42], [x1, 1.4, Z + 2.42], shade(S, 0.85), K.STEEL);
  dashes(y, -96, 54, 6.4, Z + 0.01, 0.5, 0, 9); for (const yy of [0.6, 12.4]) dashes(y, -96, 56, yy, Z + 0.01, 0.2, 0, 4); for (const x of [-84, -66, -48, -30, -12, 6]) circle(g, x, 6.4, Z + 0.01, 4.2, 0.35);
  // Openings in the side: boat bays amidships, mooring ports, ventilation.
  const hole = (x: number, s: number, z: number, l: number, h: number) => { const w = Math.min(y.hb(x - l / 2), y.hb(x + l / 2)); g.box(x, s * (w - 0.02), z, l, 0.16, h, DK, DK, K.DARK); for (const k of [-1, 1]) { g.box(x + (k * l) / 2, s * (w + 0.02), z, 0.14, 0.22, h, shade(side, 1.15)); } g.box(x, s * (w + 0.02), z + h - 0.05, l, 0.22, 0.14, shade(side, 1.15)); g.box(x, s * (w + 0.02), z - 0.1, l, 0.22, 0.14, shade(side, 1.15)); };
  two((s) => { hole(-7, s, 5.9, 10.4, 5); y.boat(-7, s * (y.hb(-7) - 0.7), 6.6, 8.2, 2.4); for (const [x, l] of [[-16.2, 6], [22.6, 6], [-44.6, 7.6], [31.4, 7.6]]) hole(x, s, 7, l, 1.6); for (const x of [-16.2, 22.6]) hole(x, s, 9.7, 6, 1.4); for (const x of [-100, -92.4]) hole(x, s, 6.7, x < -95 ? 4 : 3.6, 2.2); for (const x of [-57.4, -50.8, 37.2, 41.6]) hole(x, s, 6.9, 2.3, 2.1); hole(41.6, s, 9.7, 3, 2.2); for (const [a, b] of [[-67, -52], [-38, -30], [48, 56], [62, 67]]) for (let x = a; x <= b; x += 1.7) g.box(x, s * (y.hb(x) + 0.01), 10, 0.36, 0.1, 0.36, DK, DK, K.DARK); });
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
  y.fit('t909', -46.6, I, Z + 6.6, Math.PI); y.fit('t909', 39.6, I, Z + 6.6); y.fit('t1022', 30.2, I, Z + 17.6); y.fit('t992', -6.5, I, Z + 28); y.fit('t1006', 25, I, Z + 25.7); y.fit('uaa1', 22.4, I, Z + 29.4); y.fit('scot', -35.4, I, Z + 9.2); y.fit('scot', 27.4, I, Z + 14); y.fit('t670', -2.6, I + 1.4, Z + 5.6, Math.PI / 2); y.fit('corvus', -16.4, I, Z + 5.6, -Math.PI / 2); y.fit('corvus', 2.2, I, Z + 5.6, -Math.PI / 2); y.fit('corvus', -51.6, I, Z + 3.6, Math.PI);
  g.cyl(82, -5, Z - 3, Z + 0.95, 2.6, 2.6, S, p.roof, K.DECK, 1, 28); y.anchors(90, 98, 1.3, 2, 0.8); return y;
}
function tarawa(c: ShipClass) {
  const deck = hex(0x474d50), { y, g, p, Z } = flat(c, { paint: 'usn80', side: hex(0x7d868b), deck, kind: K.DECK, box: [[-124, 112, 16.1, 15.4]], edge: [[-116, -17.4], [-114, -17.9], [108, -17.9], [112, -16.4], [112, -7], [126, -6.4], [126, 6.4], [112, 7], [112, 16.4], [108, 17.9], [-116, 17.9], [-127, 8.6], [-127, -8.6]] });
  // Slab sides all the way up, a gate in the stern for the landing craft, vents and boat pockets along the sides.
  g.box(-126.6, 0, 3, 0.5, 21, 9.4, shade(p.steel, 0.82), p.roof, K.SLAT); two((s) => { g.box(-126.2, s * 11.6, 2, 1.4, 1.6, 12, p.steel, p.roof); for (const x of [-34, 30, 58]) { g.box(x, s * 15.7, 9.4, 15, 0.3, 4.6, shade(p.steel, 0.4), p.dark, K.DARK); y.boat(x, s * 16.2, 10.2, 10, 2.8); } });
  g.box(-60, 17.6, Z - 7.6, 15.6, 0.4, 7.2, shade(p.steel, 0.35), p.dark, K.DARK); for (const x of [-67.4, -52.6]) g.box(x, 22.8, Z - 1.6, 0.7, 10.6, 1.4, p.steel, p.roof); g.box(112, 0, 12.2, 8, 12, Z - 13.3, p.steel, p.roof);
  // Landing spots, the tram line that wheels follow, and the foul line along the island.
  for (const x of [-79, -42, -4, 31, 60, 88]) { circle(g, x, 9.6, Z + 0.01, 5.2, 0.35); g.box(x, 9.6, Z + 0.012, 0.35, 5, 0.03, WHITE, WHITE, K.CANVAS); g.box(x + 9, 9.6, Z + 0.012, 5, 0.35, 0.03, WHITE, WHITE, K.CANVAS); } dashes(y, -108, 106, 9.6, Z + 0.005, 0.25, 0, 5); dashes(y, -108, 106, -1.4, Z + 0.01, 0.3, 0, 4); two((s) => g.box(-4, s * 17.2, Z + 0.01, 220, 0.25, 0.03, WHITE, WHITE, K.CANVAS));
  y.offset(-9.6, () => {
    const g = y.g; y.tier(-38, 37, 7, 6.6, Z, Z + 3.2, { ch: 1 }); y.tier(-37, 36, 6.8, 6.4, Z + 3.2, Z + 6.4, { ch: 1 }); y.tier(-34, 34.6, 6.4, 6.2, Z + 6.4, Z + 9.2, { ch: 1 }); y.tier(8, 34, 6.2, 5.8, Z + 9.2, Z + 12.2, { ch: 1 }); windows(y, 20, 34, 5.8, Z + 10.4); y.tier(10, 32, 5.4, 5, Z + 12.2, Z + 14.8, { ch: 1 }); windows(y, 20, 32, 5, Z + 13.2); y.tier(-31, -12, 5.6, 5.6, Z + 9.2, Z + 12, { ch: 1 }); g.box(-46.4, 0, Z, 6, 5, 2.6, p.steel, p.roof);
    // Two square uptakes, black at the lip.
    for (const x of [2.5, -22]) { g.prism(quad(x, 0, 4, 3.4), Z + 9, Z + 17, p.steel, DK, K.STEEL, quad(x, 0, 3.6, 3)); g.prism(quad(x, 0, 3.7, 3.1), Z + 17, Z + 18.2, DK, DK, K.DARK); for (const q of [-1.6, 1.6]) pit(y, x + q, 0, Z + 18.2, 1.1); two((s) => g.box(x, s * 3.5, Z + 12.4, 5, 0.2, 2.6, shade(p.steel, 0.55), p.steel, K.SLAT)); }
    lattice(y, 13, 0, Z + 14.8, Z + 28, 1.9, 1, 4); y.mast(13, Z + 27, Z + 36.5, [[Z + 29.4, 4.6], [Z + 32, 3.2]], 0); g.box(13.6, 0, Z + 26, 4.4, 5, 0.3, p.steel, p.roof, K.GRATE); lattice(y, -11, 0, Z + 9.2, Z + 26, 1.8, 0.9, 5); y.mast(-11, Z + 25, Z + 34, [[Z + 28, 3.6]], 0);
    panel(y, 25, 0, Z + 17.2, 5.4, 5, 0.25, 0.4); panel(y, -11, 0, Z + 27, 7.6, 2.6, 0.1, 0.3); panel(y, 15.6, 0, Z + 27.4, 3.4, 1.2, 0.1, 0.8); dome(g, 18.6, 3.6, Z + 14.8, 1.5, 2.6, WHITE); dish(y, 29, -2.6, Z + 14.8, 1.3, 0, 1.4); two((s) => { dome(g, -28, s * 3.6, Z + 12, 1.1, 1.5, WHITE); whip(y, 34, s * 5.6, Z + 9.2, 9); crt(y, -34, s * 5, Z + 6.4); });
    y.flag('USA', -14, Z + 28, 2.8);
  }); y.crane(-45, -13, Z, 8, -58, -13, Z + 9); for (let x = 46; x < 108; x += 15) whip(y, x, -18.2, Z - 0.6, 9); for (let x = -112; x < -56; x += 14) whip(y, x, -18.2, Z - 0.6, 9); y.anchors(108, 118, 1.6, 2, 0.9); return y;
}
function kiev(c: ShipClass) {
  const deck = hex(0x566b66), { y, g, p, Z } = flat(c, { paint: 'ussr', side: hex(0x8697a0), deck, fore: hex(0x74483c), kind: K.DECK, box: [[-128, 50, 15.2, 15]], edge: [[-134, -13], [-128, -16.2], [48, -16.2], [60, -9], [62, 14], [48, 22.6], [-104, 22.6], [-134, 13.4]] });
  dashes(y, -112, 56, 5.4, Z + 0.01, 0.5, 0.08, 9); for (const k of [-6.4, 6.4]) dashes(y, -112, 52, 5.4 + k, Z + 0.01, 0.2, 0.08, 4); for (const x of [-100, -76, -52, -28, -4, 20]) circle(g, x, 5.4 + (x + 112) * 0.08, Z + 0.01, 4.6, 0.35);
  // Overhang and its supports on the port side.
  for (let x = -96; x < 46; x += 11.8) g.tube([x, 15, Z - 4.6], [x, 21.4, Z - 1.1], 0.4, 0.34, p.steel, 6);
  y.offset(-10.8, () => { kievIsland(y, Z); y.flag('USSR', -13, Z + 24, 2.8);
  }); lattice(y, 48, -8, Z, Z + 6, 1.6, 1, 2); two((s) => { for (const x of [-60, -30]) y.boat(x, s * 15.8, 9, 9, 2.6); }); y.breakwater(108, 5, 1.2); y.anchors(114, 125, 1.6, 2, 0.9); return y;
}
const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const HULLS_CV: Record<string, Entry> = { enterprise: e(enterprise, 'USA', [[-1.5, -13.6, 32]]), illustrious: e(illustrious, 'Britain', [[4, -13, 26.2]]), invincible: e(invincible, 'rn80', [[12.6, -12.2, 33.6], [-24.8, -12.2, 30.8]]), tarawa: e(tarawa, 'usn80', [[2.5, -9.6, 35], [-22, -9.6, 35]]), kiev: e(kiev, 'ussr', [[-6, -10.8, 38]]) };
