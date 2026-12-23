import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, mountsBase } from './yard.ts';
import { plane } from './planes.ts';

const both = (f: (s: number) => void) => { f(1); f(-1); }, BOOT = hex(0x1f2022), RED = hex(0x6a2f2a), WHITE = hex(0xc6c8c2), CRIMSON = hex(0x97322c);

function shokaku(c: ShipClass) {
  const p = PAINT.Japan, tan = hex(0x9b8764), y = new Yard(c, p, hex(0x5f676a), K.DECK), g = y.g, Z = 14.3, X0 = -124.8, X1 = 117.4;
  y.hull(hex(0x6c7477), BOOT, RED, 0.4, 7.5, 5, 1.7, [2.4, 2]); y.rails(104, 126, 2.2);
  // Two closed hangar decks, recessed along the sides, with galleries of shutters and vents.
  y.tier(-112, 84, 11.6, 11.8, 7.5, 13.4, { ch: 2, rail: false }); y.tier(84, 101, 10, 6.6, 8.2, 13.2, { ch: 2, rail: false }); for (let x = -108; x < 82; x += 5.4) both((s) => g.box(x, s * 11.75, 8.4, 2.6, 0.18, 1.7, shade(p.steel, 0.55), shade(p.steel, 0.8), K.DARK));
  for (const x of [104, 113, -117, -122]) both((s) => g.tube([x, s * 5.4, y.z(x)], [x, s * 7.2, 13.4], 0.42, 0.36, p.steel, 8));
  const edge: P2[] = [[X0, 11.4], [-119, 12.3], [-57, 12.7], [-47, 14], [48, 14], [59, 12.4], [100, 10], [X1, 9]];
  g.prism([...edge.map(([a, b]): P2 => [a, -b]), ...[...edge].reverse()], 13.3, Z, shade(p.steel, 0.9), tan, K.TEAK);
  // Steel ends: red and white round-down aft, the wind fan forward.
  g.box(X0 + 2.6, 0, Z, 5.2, 23.4, 0.03, p.steel, p.roof); for (let i = 0; i < 11; i++) g.box(X0 + 2.6, -10.6 + i * 2.12, Z + 0.03, 5, 1.06, 0.015, WHITE, i % 2 ? WHITE : CRIMSON, K.CANVAS); g.prism([[102.4, -9.8], [X1 - 0.1, -8.95], [X1 - 0.1, 8.95], [102.4, 9.8]], Z - 0.02, Z + 0.03, p.steel, p.roof);
  for (let i = -5; i <= 5; i++) { const a: V3 = [116.4, 0, Z + 0.05], b: V3 = [103.2, i * 1.55, Z + 0.05]; g.tube(b, a, 0.09, 0.05, WHITE, 4, K.CANVAS, false); }
  for (const yy of [-4.3, 0, 4.3]) g.box(-9, yy, Z + 0.01, 221, 0.2, 0.02, WHITE, WHITE, K.CANVAS);
  const seam = (x: number, yy: number, l: number, w: number) => g.box(x, yy, Z + 0.005, l, w, 0.03, p.dark, hex(0x35322b));
  for (const [a, b, w] of [[-91.8, -78.6, 13], [-27.6, -14.5, 13], [34.5, 47.3, 16]]) { const m = (a + b) / 2, l = b - a, k = 1.8, o: P2[] = [[a + k, -w / 2], [b - k, -w / 2], [b, -w / 2 + k], [b, w / 2 - k], [b - k, w / 2], [a + k, w / 2], [a, w / 2 - k], [a, -w / 2 + k]]; g.prism(o, Z, Z + 0.035, p.dark, hex(0x2b2c2b)); g.prism(o.map(([q, r]): P2 => [m + (q - m) * (1 - 0.5 / l), r * (1 - 0.5 / w)]), Z, Z + 0.05, p.steel, shade(p.roof, 0.95)); }
  for (const x of [-105, -98, -72, -65, -56, -49, -40, -8, 4, 16, 28, 54, 70, 80]) seam(x, 0, 0.14, 23.6); for (let i = 0; i < 10; i++) { const x = -112 + i * 9.4; both((s) => g.box(x, s * 11.6, Z, 0.6, 0.5, 0.2, p.steel, p.dark)); } for (const x of [84, 90]) { g.box(x, 0, Z, 0.25, 15, 0.12, p.steel, p.roof); }
  // The small island, to starboard, bridge windows and masthead radar.
  y.offset(-15.4, () => {
    y.tier(31, 48, 2.6, 2.4, 12.6, 16.6, { ch: 1 }); y.tier(33, 46.5, 2.3, 2.1, 16.6, 19.2, { ch: 0.9 }); y.tier(35, 46, 2.5, 2, 19.2, 21.8, { ch: 1 }); y.tier(36, 44, 1.9, 1.7, 21.8, 23.4, { ch: 0.8 }); g.box(45.9, 0, 20.4, 0.12, 2.9, 0.65, hex(0x2c3a42), hex(0x2c3a42), K.GLASS); y.director(41.5, 0, 23.4, 26.6, 1.35, 2.3, false);
    y.mast(36.6, 21, 37, [[29, 4.2], [32.5, 2.6]], 1.5); g.box(38.2, 0, 26.6, 0.35, 3.4, 1.8, shade(p.steel, 0.85), shade(p.steel, 1.35), K.GRATE); y.light(33.8, 0, 19.3); y.light(44.4, 1.9, 23.4);
  });
  // Two funnels curving out and down below the flight deck.
  for (const x of [-5.4, 6.2]) { const pts: V3[] = [[x, -11.6, 10.6], [x, -15, 12.3], [x - 0.4, -18, 11.9], [x - 0.9, -20.2, 9.8]]; for (let i = 0; i < 3; i++) g.tube(pts[i], pts[i + 1], 2.5, 2.4, i === 2 ? hex(0x1c1d1f) : p.steel, 18, K.STEEL); for (const q of [-1.2, 0, 1.2]) g.tube([x + q, -15.2, 14.6], [x + q, -18.4, 14.1], 0.1, 0.1, p.steel, 5); g.tube(pts[3], [x - 0.95, -20.3, 9.7], 2.1, 2.1, hex(0x0b0b0c), 18, K.DARK); }
  // Gun sponsons, galleries, nets and folding wireless masts.
  for (const m of c.mounts) if (Math.abs(m.y) > 10) { const s = Math.sign(m.y), r = m.w === 'jp127hl' ? 3.3 : 2; g.cyl(m.x, m.y, m.z - 0.6, m.z, r, r, p.steel, p.roof, K.DECK, 1, 22); g.ring(m.x, m.y, m.z - 0.1, m.z + 0.95, r, 0.1, p.steel); g.box(m.x, s * 13.4, m.z - 0.7, r * 1.9, 5, 0.65, p.steel, p.roof, K.DECK); g.tube([m.x, s * 11.6, m.z - 4], [m.x, m.y + s * r * 0.5, m.z - 0.7], 0.5, 0.35, p.steel, 7); } else y.tub(m.x, m.y, y.z(m.x), m.z, 1.9);
  both((s) => { for (const [a, b] of s > 0 ? [[-110, -80], [-50, -45], [8, 48], [64, 71], [84, 98]] : [[-110, -98], [-66, -60], [-36, -12], [64, 71], [84, 98]]) { const yy = s * (a > 50 || a < -60 ? 13.2 : 14.9); g.box((a + b) / 2, yy, 12.7, b - a, 1.9, 0.3, p.steel, p.roof, K.GRATE); g.box((a + b) / 2, yy + s * 0.9, 13, b - a, 0.1, 0.9, p.steel, shade(p.steel, 1.25)); } });
  for (const [x, s] of [[-78, 1], [-47.7, 1], [-66, -1], [-34, -1]]) { g.tube([x, s * 14.6, 13.6], [x - 1.5, s * 25, 14.8], 0.26, 0.1, p.steel, 6); g.box(x - 1, s * 21.5, 14.4, 0.12, 0.12, 0.1, p.steel); g.tube([x - 1.1, s * 20.6, 14.5], [x + 1.4, s * 20.8, 14.5], 0.07, 0.07, p.steel, 4); }
  for (const x of [-119.5, -116.5]) both((s) => y.boat(x, s * 7.8, 8.2, 8, 2.2));
  // Deck park: Vals and Kates warmed up aft, Zeros ahead of them.
  const put = (id: string, x: number, yy: number, rot: number, st: 'parked' | 'folded') => { g.add(plane(id, st), x, yy, Z + 1.75, rot); both((s) => g.tube([x + 1.1 * Math.cos(rot) - Math.sin(rot) * s * 1.5, yy + 1.1 * Math.sin(rot) + Math.cos(rot) * s * 1.5, Z + 0.34], [x + 1.1 * Math.cos(rot) - Math.sin(rot) * s * 1.7, yy + 1.1 * Math.sin(rot) + Math.cos(rot) * s * 1.7, Z + 0.34], 0.34, 0.34, p.dark, 8)); };
  for (let i = 0; i < 3; i++) for (const yy of [-8, 0, 8]) put('kate', -112 + i * 10.6 + (yy ? 3 : 0), yy, y.r.range(-0.03, 0.03), 'folded'); for (let i = 0; i < 3; i++) for (const s of [1, -1]) put('val', -76 + i * 11 + (s > 0 ? 0 : 5), s * 6.2, y.r.range(-0.03, 0.03), 'folded'); for (let i = 0; i < 3; i++) both((s) => put('zero', -42 + i * 10 + (s > 0 ? 0 : 5), s * 5.8, y.r.range(-0.03, 0.03), 'parked'));
  y.anchors(110, 121.5, 1.3, 1.6, 0.8); y.flag('Japan', X0 + 1, 15.4, 2.2); return y;
}

function yamato(c: ShipClass) {
  const p = PAINT.Japan, y = new Yard(c, p, hex(0x9d8a68), K.TEAK), g = y.g; y.deckAt = (x) => (x > 88 || x < -70 ? [shade(p.roof, 0.95), K.DECK] : [y.deck, y.deckKind]);
  y.hull(hex(0x6b7275), BOOT, RED, 0.8, 8.5, 5, 1.8, [2.6, 2.2]); y.rails(-124, 126, 2.5); mountsBase(y, (w) => (w === 'jp46' ? -4 : w === 'jp155' ? -4 : w === 'jp127hl' ? -3 : w === 'jp25tr' ? 0.3 : 0));
  // Compact citadel superstructure stepping up to the tower.
  y.tier(-54, 21, 9.4, 8.2, 7.8, 10.8, { ch: 4 }); y.tier(-41, 8, 15, 14.4, 7.8, 11.9, { ch: 5 }); y.tier(-38, 4, 10, 9.6, 11.9, 14.8, { ch: 3.5 }); y.tier(-52, -36, 4.6, 6, 10.8, 13.2, { ch: 1.6 }); y.tier(3, 18, 6, 4.6, 10.8, 13.4, { ch: 2 }); y.tier(-35, -24, 3.6, 3.6, 14.8, 17.6, { ch: 1.2 });
  // Pagoda, tamed: one clean oval tower with bridge wings and the great 15 m rangefinder.
  g.cyl(-2, 0, 13, 31, 4.9, 4.1, p.steel, p.roof, K.STEEL, 0.78, 30); y.tier(-7, 6.2, 5.8, 4.6, 14.8, 17.4, { ch: 2 }); y.tier(-6, 5.6, 5.2, 4.3, 17.4, 20.4, { ch: 2 }); y.tier(-4, 5, 6.4, 3.9, 23, 23.5, { ch: 2, rail: false }); y.coam([[-4, -6], [2.4, -6.2], [5, -3.4], [5, 3.4], [2.4, 6.2], [-4, 6]], 23.5, 0.95); y.tier(-5, 3.8, 5.4, 3.5, 27.6, 28, { ch: 1.8, rail: false }); y.coam([[-5, -5], [1.8, -5.2], [3.8, -3], [3.8, 3], [1.8, 5.2], [-5, 5]], 28, 0.95); for (const [x, zz] of [[4.8, 24.6], [3.6, 29.1]]) g.box(x, 0, zz, 0.1, 5.2, 0.65, hex(0x2c3a42), hex(0x2c3a42), K.GLASS);
  g.cyl(-2, 0, 31, 33.4, 3.2, 3.2, p.steel, p.roof, K.STEEL, 0.94, 24); g.tube([-2, -7.6, 32.4], [-2, 7.6, 32.4], 0.72, 0.72, shade(p.steel, 1.05), 12); both((s) => g.tube([-2, s * 7.3, 32.4], [-1.1, s * 7.3, 32.4], 0.55, 0.55, p.dark, 10)); g.cyl(-2, 0, 33.4, 35.8, 1.6, 1.6, p.steel, shade(p.roof, 1.15), K.STEEL, 0.75, 18); both((s) => g.box(-1, s * 3.1, 34, 0.35, 2.5, 1.6, shade(p.steel, 0.85), shade(p.steel, 1.35), K.GRATE));
  // The strongly raked funnel, searchlight platforms and swept mainmast.
  y.funnel(-19.5, 13, 28.5, 5.3, 3.7, 5, 1.6); for (let i = 0; i < 3; i++) both((s) => y.light(-16.5 - i * 4.6, s * 5.6, 17.4)); both((s) => g.box(-21, s * 5.4, 16.9, 14, 2.4, 0.4, p.steel, p.roof, K.GRATE)); both((s) => { y.director(1.5, s * 8.1, 14.6, 18.6, 1.7, 2.3); y.director(-36.5, s * 6.6, 13.2, 17, 1.6, 2.1); });
  g.tube([-35, 0, 14], [-44, 0, 38], 0.62, 0.22, p.steel, 9); both((s) => g.tube([-31.5, s * 3.2, 14], [-40.2, 0, 28], 0.36, 0.28, p.steel, 7)); g.tube([-41.5, -5.4, 31.5], [-41.5, 5.4, 31.5], 0.14, 0.14, p.steel, 5); g.tube([-39, -3.4, 25], [-39, 3.4, 25], 0.14, 0.14, p.steel, 5); y.director(-41, 0, 14.2, 19.2, 2, 5, false);
  // Quarterdeck: aircraft rails, both catapults, the crane and boat hangar doors.
  both((s) => { for (const d of [0.55, -0.55]) g.tube([-75, s * (13.4 + d), y.z(-75) + 0.12], [-103, s * (8 + d), y.z(-103) + 0.12], 0.08, 0.08, p.dark, 4); g.box(-111, s * 9.4, 6.9, 21, 1.6, 1, p.steel, shade(p.roof, 1.1), K.GRATE, s * 0.22); g.cyl(-111, s * 9.4, 6.3, 6.95, 1.8, 1.8, p.steel, p.roof); y.boat(-83, s * 15.8, 7, 11, 2.8); }); g.box(-106, 0, 6.35, 14, 6.4, 0.25, p.steel, shade(p.roof, 0.8)); g.cyl(-124.5, 0, 6.2, 10, 0.75, 0.75, p.steel); g.tube([-124.5, 0, 9.8], [-113.5, 0, 14.4], 0.4, 0.18, shade(p.steel, 1.1), 7); g.tube([-124.5, 0, 7.2], [-116, 0, 13], 0.13, 0.13, p.steel, 5);
  y.breakwater(74, 11, 1.4); y.anchors(96, 121, 1.8, 1.7, 1.1); g.box(94, 0, y.z(94), 3, 2, 0.7, p.steel, shade(p.roof, 1.15)); both((s) => y.offset(0, () => { for (let i = 0; i < 4; i++) y.raft(10 + i * 2.6, s * 9.6, 8.2); }));
  y.clutter(-122, 122, 80, [[51, 0, 22], [30, 0, 22], [-64, 0, 22], [-20, 0, 40], [8, 0, 22], [-108, 0, 14], [-90, 0, 18]]); y.flag('Japan', -43.4, 33, 3); return y;
}

export const HULLS_IJN: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  shokaku: { f: shokaku, paint: 'Japan', funnels: [[-6.3, -20.5, 9.6], [5.3, -20.5, 9.6]] }, yamato: { f: yamato, paint: 'Japan', funnels: [[-24.5, 0, 29]] },
};
