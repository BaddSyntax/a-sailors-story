import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, kingfisher, mountsBase } from './yard.ts';
import { FLEET } from './hulls_ww2.ts';
import { FLEET_MOD } from './hulls_mod.ts';

function iowa(c: ShipClass) {
  const p = PAINT.USA, y = new Yard(c, p, hex(0x8a7c66), K.TEAK), g = y.g;
  y.hull(hex(0x6a7784), hex(0x1a1c1f), hex(0x6e322b), 0.9, 8, 2.5); y.rails(-132, 130, 2.6);
  mountsBase(y, (w) => (w === 'us16_50' ? -5.7 : w === 'us40q' ? 2.9 : w === 'us5_38t' ? -2.2 : 0));
  y.tier(-56, 31, 9.6, 8.2, 6.4, 9.4, { ch: 2.5 }); y.tier(-37, 16, 14.2, 14.2, 6.4, 9.4, { ch: 3 }); y.tier(-51, 28, 7.6, 7.2, 9.4, 12.2, { ch: 2 }); y.tier(-26, 6, 11.9, 11.9, 9.4, 12.2, { ch: 2 });
  y.tier(-36, 26, 5.6, 6, 12.2, 15.0, { ch: 2 }); y.tier(-10, 20, 5, 5, 15, 17.6, { ch: 1.6 });
  // Armored conning tower, bridge wings and the tall forward tower.
  g.cyl(23, 0, 9, 21, 2.9, 2.7, p.steel, p.roof, K.STEEL, 1, 24); y.tier(14, 27, 8.2, 5.4, 17.6, 20, { ch: 2.6 }); y.tier(3, 14.5, 4.2, 3.4, 17.6, 25, { ch: 1.2 }); y.tier(4, 13.5, 4.8, 4.2, 25, 25.6, { ch: 1.4, rail: false }); y.coam([[4, -4.8], [13.5, -4.2], [13.5, 4.2], [4, 4.8]], 25.6, 0.9);
  g.cyl(8.4, 0, 25, 32, 2.6, 2.6, p.steel, p.roof, K.STEEL, 0.85, 20); y.director(8.4, 0, 31.4, 35.4, 2.4, 4.1, true);
  y.funnel(-4.2, 12, 28, 4.6, 3.3, 1.2, 1.6); y.funnel(-29.5, 12, 26, 4.6, 3.3, 1.2, 1.6);
  y.mast(1.6, 25, 46, [[36, 5.2], [40, 3]], 0); g.cyl(1.6, 0, 41.5, 41.8, 2.7, 2.7, shade(p.steel, 0.8), shade(p.steel, 1.2), K.GRATE, 1, 24); g.tube([1.6, 0, 41.8], [2.5, 0, 42.6], 0.12, 0.05, p.steel);
  y.mast(-34.6, 14, 38, [[33, 3.6]], 0);
  y.director(18, 0, 20, 25.4, 1.9, 2.4, true); y.director(-49.5, 0, 12.2, 18.6, 1.9, 2.4, true); for (const s of [1, -1]) y.director(-10, s * 8.3, 12.2, 19.6, 1.9, 2.2, true);
  g.cyl(-43.5, 0, 12.2, 21.5, 3.6, 3.6, p.steel, p.roof, K.STEEL, 0.55, 20); y.director(-43.5, 0, 21, 25, 2.2, 4, true);
  for (const s of [1, -1]) { y.light(-3.8, s * 5.2, 21); y.light(-28.5, s * 5.2, 19.5); y.boat(-17, s * 7.8, 12.5, 8.5, 2.4); for (let i = 0; i < 4; i++) y.raft(-41 + i * 2.6, s * 6.4, 12.4); for (let i = 0; i < 3; i++) y.raft(18 + i * 2.6, s * 8.6, 9.6); }
  for (const s of [1, -1]) { g.box(-120.5, s * 6.2, 6.6, 20.5, 1.7, 1.1, p.steel, shade(p.roof, 1.1), K.GRATE, s * 0.06); for (const d of [0.55, -0.55]) g.box(-120.5, s * 6.2 + d, 7.7, 20.5, 0.16, 0.14, p.dark, shade(p.steel, 1.3), K.STEEL, s * 0.06); g.cyl(-120.5, s * 6.2, 6.3, 6.7, 1.9, 1.9, p.steel, p.roof); g.add(kingfisher(hex(0x3d5063), hex(0x9aa3a8)), -118, s * 6.2, 9.8, s * 0.06); }
  g.cyl(-133.3, 0, 6.3, 10.5, 0.7, 0.7, p.steel); g.tube([-133.3, 0, 10.3], [-124.5, 0, 14.6], 0.35, 0.15, shade(p.steel, 1.1), 6); g.tube([-133.3, 0, 7.5], [-126, 0, 13.8], 0.12, 0.12, p.steel, 5);
  y.anchors(98, 124, 1.5, 1.9, 1); y.breakwater(84, 8, 1.4);
  y.clutter(-128, 128, 95, [[59.5, 0, 22], [39, 0, 20], [-64, 0, 22], [-20, 0, 46], [15, 0, 24], [-120, 6, 11], [-120, -6, 11], [111, 0, 9], [-128, 0, 5]]);
  y.flag('USA', -33.6, 35, 3.2);
  return y;
}

function bismarck(c: ShipClass) {
  const p = PAINT.Germany, y = new Yard(c, p, hex(0x94826a), K.TEAK), g = y.g;
  y.hull(hex(0x878e91), hex(0x1b1c1e), hex(0x5a2b27), 0.9, 6, 4); y.rails(-122, 121, 2.5);
  mountsBase(y, (w) => (w === 'de38_52' ? -5.0 : w === 'de15_55' ? -2.4 : w === 'de37' ? 2.0 : 0));
  y.tier(-51, 40, 10.6, 9.6, 5.8, 9.2, { ch: 3, deck: true }); y.tier(-47, 21, 15.2, 14.6, 5.8, 9.2, { ch: 4.5, deck: true });
  y.tier(-45, -11, 6.4, 7.6, 9.2, 12, { ch: 2 }); y.tier(-41, -28, 4.8, 4.8, 12, 14.6, { ch: 1.6 }); y.tier(4, 36, 7.4, 6.6, 9.2, 12.4, { ch: 2.4 }); y.tier(5, 31, 6.4, 5.4, 12.4, 15.6, { ch: 2.2 }); y.tier(7, 28, 5.2, 4.6, 15.6, 18.6, { ch: 1.8 });
  // Tower foremast with admiral's bridge wings, conning tower and domed directors.
  y.tier(8, 19, 3.8, 3.4, 18.6, 26, { ch: 1.4 }); y.tier(17, 20, 11, 11, 18.6, 19, { ch: 0.8, rail: false }); y.tier(9, 18, 4.8, 4.6, 26, 26.5, { ch: 1.4, rail: false }); y.coam([[9, -4.8], [18, -4.6], [18, 4.6], [9, 4.8]], 26.5, 0.9);
  y.director(13.5, 0, 26, 32.4, 2.3, 5.3, true); g.cyl(26, 0, 15, 20.4, 2.7, 2.4, p.steel, p.roof, K.STEEL, 1, 22); y.director(26, 0, 20, 23.6, 1.9, 3.6, true);
  g.cyl(-38, 0, 14.4, 18, 2.4, 2.4, p.steel, p.roof); y.director(-38, 0, 17.6, 21.4, 2.1, 5.2, true);
  for (const s of [1, -1]) { y.director(17, s * 6.7, 12.4, 18, 1.8, 2.3); g.cyl(17, s * 6.7, 18, 19.4, 1.8, 1.8, p.steel, shade(p.roof, 1.3), K.STEEL, 0.4, 18); }
  y.director(-26.5, 0, 14, 19.4, 1.8, 2.2); y.director(-47, 0, 12, 16.4, 1.7, 2.2);
  y.funnel(-2.5, 9.2, 25.4, 5.4, 3.9, 0, 1.5);
  // Hangars either side of the funnel, the athwartships catapult, cranes and boats.
  for (const s of [1, -1]) { y.tier(-9.6, 3.4, 3, 3, 9.2, 14.4, { ch: 0.4, y: 7.4 * s, rail: false }); y.light(-2.5, s * 5.2, 18); y.light(4.6, s * 5.2, 18.6); g.cyl(-10.8, s * 11.4, 9.2, 13, 0.9, 0.9, p.steel); g.tube([-10.8, s * 11.4, 13], [-20.5, s * 9.6, 16], 0.35, 0.15, shade(p.steel, 1.1), 6); y.boat(-15.5, s * 6.4, 13, 11, 2.9); y.boat(-26.5, s * 8.9, 9.8, 9, 2.6); y.boat(3.5, s * 9.6, 14.7, 10, 2.6); for (let i = 0; i < 3; i++) y.raft(30 + i * 2.4, s * 8.2, 9.4); }
  g.box(-13, 0, 9.2, 2.2, 32, 1.1, p.steel, shade(p.roof, 1.1), K.GRATE); for (const d of [0.6, -0.6]) g.box(-13 + d, 0, 10.3, 0.16, 32, 0.12, p.dark, shade(p.steel, 1.3));
  g.add(kingfisher(hex(0x4a5548), hex(0x9fb0b6)), -13, 4, 12.6, Math.PI / 2, 1);
  y.mast(6.6, 18, 44, [[35, 4]], 0); y.mast(-21.8, 12, 47, [[30, 5.4], [37, 3]], 4); g.tube([-21.8, 0, 28], [-31.5, 0, 38], 0.13, 0.09, p.steel, 5);
  y.anchors(94, 112, 1.6, 2.6, 1); y.breakwater(86, 7, 1.2); y.breakwater(98, 4, 0.9);
  y.cross(103.5, 10, K.TEAK); y.cross(-104, 11, K.TEAK);
  y.clutter(-116, 116, 80, [[69, 0, 21], [50, 0, 20], [-57, 0, 20], [-75, 0, 21], [-14, 0, 40], [18, 0, 32], [103, 0, 12], [-104, 0, 9]]);
  y.flag('Germany', -22.8, 40, 3.2);
  return y;
}

function fletcher(c: ShipClass) {
  const p = { ...PAINT.USA, roof: hex(0x687583) }, y = new Yard(c, p, hex(0x75828f), K.DECK), g = y.g;
  y.hull(hex(0x6a7784), hex(0x1a1c1f), hex(0x5c2a25), 0.35, 1.8, 0.4); y.rails(-52, 54, 1.9);
  mountsBase(y, (w) => (w === 'us5_38s' ? -1.75 : w === 'us40t' ? 2.1 : w === 'us20' ? 1.25 : w === 'mk15' ? -1.5 : 0));
  y.tier(-34.5, 33, 2.9, 3.3, 3.0, 5.8, { ch: 0.8 }); y.tier(12, 28, 4.5, 4.2, 3.4, 5.9, { ch: 1.2 }); y.tier(-18, -2.5, 3.5, 3.5, 3, 5.6, { ch: 0.8 });
  y.tier(13.5, 27.4, 3.5, 3.2, 5.8, 8.4, { ch: 1 }); y.tier(15.5, 24.4, 3.1, 2.9, 8.4, 11, { ch: 1 }); y.tier(16.2, 25, 4.3, 3.2, 11, 11.4, { ch: 1.2, rail: false }); y.coam([[16.2, -4.3], [23.4, -4.3], [25, -2.4], [25, 2.4], [23.4, 4.3], [16.2, 4.3]], 11.4, 1); g.cyl(22.2, 0, 11.3, 13.4, 1.3, 1.3, p.steel, p.roof);
  y.director(19.6, 0, 11.4, 16, 1.75, 2.1, true); y.tier(-28.5, -23.4, 2.1, 2.1, 5.8, 8.4, { ch: 0.7 });
  y.funnel(8.8, 5.6, 14.8, 2.1, 1.45, 0.7, 0.9); y.funnel(-5.6, 5.4, 14.2, 2.1, 1.45, 0.7, 0.9);
  y.mast(14.3, 8, 29, [[21, 3.4], [25, 1.8]], 0); g.box(14.3, 0, 26, 0.35, 2.6, 1.5, shade(p.steel, 0.9), shade(p.steel, 1.3), K.GRATE); g.box(14.3, 0, 29, 0.3, 1.1, 0.5, p.steel, shade(p.steel, 1.4));
  for (const s of [1, -1]) { y.light(-3.4, s * 2.3, 9); y.boat(9.6, s * 4.3, 6.3, 7.6, 2.0); y.raft(4.6, s * 3.6, 4.0, 0); y.raft(-15, s * 4.3, 3.2); y.raft(-24.5, s * 3.9, 3.2); y.raft(-34.8, s * 3.7, 3.2); for (let i = 0; i < 3; i++) g.cyl(-6 - i * 1.2, s * 2.7, 5.6, 6.7, 0.32, 0.32, p.steel, shade(p.roof, 1.3)); g.tube([-54.5, s * 1.4, 3.2], [-52.2, s * 1.4, 3.2], 0.45, 0.45, hex(0x8a8d8a), 10); }
  y.anchors(44, 50.5, 0.8, 0.9, 0.55); y.breakwater(42.5, 1.6, 0.8);
  y.clutter(-50, 50, 26, [[37.6, 0, 7], [30, 0, 7], [2.4, 0, 6], [-11.3, 0, 6], [-31, 0, 6], [-39.3, 0, 7], [18, 0, 11], [-20, 0, 7], [47, 0, 3]]);
  y.flag('USA', 13.4, 23, 1.7);
  return y;
}

function typeVII(c: ShipClass) {
  const p = PAINT.uboat, y = new Yard(c, p, hex(0x55524b), K.SLAT), g = y.g;
  y.hull(hex(0x6b7377), hex(0x4b5154), hex(0x2f3335), 0.18, 2.6, 2);
  // Saddle tanks bulging either side of the pressure hull.
  for (const s of [1, -1]) { const n = 24; for (let i = 0; i < n; i++) { const f = (t: number) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1), 2.6)), 0.7), a = i / n, b = (i + 1) / n, X = (t: number) => -21 + 43 * t; g.tube([X(a), s * 1.7, -0.75], [X(b), s * 1.7, -0.75], 0.25 + 1.12 * f(a), 0.25 + 1.12 * f(b), hex(0x5c6467), 10, K.HULL, false); } }
  const tower: P2[] = [[5.2, 0], [4.8, 0.75], [3.4, 1.15], [0.6, 1.25], [-0.2, 1.1]], t = [...tower, ...tower.slice(1).map(([a, b]): P2 => [a, -b]).reverse()];
  g.prism(t, 1.4, 4.6, p.steel, hex(0x4b453b), K.SLAT); y.coam(t, 4.6, 1.15); y.tier(-3.2, 0.2, 1.6, 1.3, 4.2, 4.6, { ch: 0.8, rail: false, kind: K.SLAT, col: hex(0x4b453b) }); g.ring(-1.4, 0, 4.6, 5.5, 1.75, 0.06, shade(p.steel, 1.1), 16, 1.2, 5.08);
  g.tube([2.2, 0, 4.6], [2.2, 0, 7.4], 0.16, 0.1, p.dark, 8); g.tube([1.4, 0.05, 4.6], [1.4, 0.05, 6.6], 0.16, 0.12, p.steel, 8); g.box(3.7, 0, 4.6, 0.5, 0.5, 1.2, p.steel, p.dark); g.cyl(2.9, -0.55, 4.6, 4.75, 0.36, 0.36, p.dark, shade(p.steel, 1.1));
  for (const x of [-22, -13.5, -7, 12, 21]) { g.cyl(x, 0, y.z(x), y.z(x) + 0.12, 0.45, 0.45, p.steel, shade(p.roof, 1.1)); }
  for (const s of [1, -1]) { for (let x = -26; x < 28; x += 9) for (const d of [-0.25, 0.25]) g.cyl(x + d, s * (y.hb(x) - 0.25), y.z(x), y.z(x) + 0.3, 0.1, 0.1, p.dark, p.steel); g.tube([5.5, s * 0.4, 5.6], [32, s * 0.05, 2.7], 0.03, 0.03, p.dark, 4); g.tube([-3, s * 0.9, 5.2], [-32.5, s * 0.05, 1.2], 0.03, 0.03, p.dark, 4); g.prism([[27.5, s * 0.8], [29.5, s * 0.8], [29.2, s * 2.4], [28.1, s * 2.4]], -1.4, -1.2, hex(0x3b4042), hex(0x3b4042)); g.prism([[-29.5, s * 0.4], [-27.5, s * 0.6], [-27.8, s * 2.7], [-29, s * 2.7]], -2.2, -2, hex(0x3b4042), hex(0x3b4042)); }
  g.tube([31, 0, 2.3], [33.2, 0, 3.3], 0.06, 0.06, p.dark, 5); y.flag('Germany', -3.2, 6.6, 0.8);
  return y;
}

export interface HullModel { geo: Geo; paint: string; funnels: V3[] }
const BUILD: Record<string, { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] }> = {
  iowa: { f: iowa, paint: 'USA', funnels: [[-5.4, 0, 28.5], [-30.7, 0, 26.5]] }, bismarck: { f: bismarck, paint: 'Germany', funnels: [[-2.5, 0, 26]] },
  fletcher: { f: fletcher, paint: 'USA', funnels: [[8.1, 0, 15], [-6.3, 0, 14.4]] }, typeVII: { f: typeVII, paint: 'uboat', funnels: [[-30, 0, 0.4]] }, ...FLEET, ...FLEET_MOD,
};
export const buildHull = (c: ShipClass): HullModel => { const b = BUILD[c.id]; return { geo: b.f(c).g, paint: b.paint, funnels: b.funnels }; };
