import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { ShipClass } from '../sim/ships.ts';
import { Yard, kingfisher, mountsBase } from './yard.ts';
import { plane } from './planes.ts';

const BOOT = hex(0x1a1c1f), RED = hex(0x6a3029);
const both = (f: (s: number) => void) => { f(1); f(-1); };

/** Flight-deck numeral built from bars, readable from astern (top toward the bow). */
function numeral(y: Yard, d: string, x: number, yy: number, z: number, h: number, col: V3) {
  const w = h * 0.55, t = h * 0.13, seg: Record<string, string> = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg' };
  [...d].forEach((c, i) => { const cy = yy - (i - (d.length - 1) / 2) * (w + h * 0.22); const bar = (dx: number, dy: number, l: number, b: number) => y.g.box(x + dx, cy + dy, z, l, b, 0.02, col, col, K.CANVAS); for (const s of seg[c]) { if (s === 'a') bar(h / 2 - t / 2, 0, t, w); else if (s === 'd') bar(-h / 2 + t / 2, 0, t, w); else if (s === 'g') bar(0, 0, t, w); else if (s === 'b') bar(h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'c') bar(-h / 4, -w / 2 + t / 2, h / 2, t); else if (s === 'e') bar(-h / 4, w / 2 - t / 2, h / 2, t); else bar(h / 4, w / 2 - t / 2, h / 2, t); } });
}

function essex(c: ShipClass) {
  const p = { ...PAINT.USA, roof: hex(0x5f6e7d) }, y = new Yard(c, p, hex(0x66727d), K.DECK), g = y.g, white = hex(0xb4b9b8), wood = hex(0x54626e), Z = 16.2;
  y.hull(hex(0x6a7784), BOOT, RED, 0.4, 7, 5); y.rails(108, 128, 2.4);
  y.tier(-118, 100, 12.4, 12.4, 8.3, 15, { ch: 2, rail: false }); y.tier(100, 112, 11, 8, 9.5, 14.8, { ch: 1, rail: false });
  // Flight deck: planking laid athwartships and stained blue, with steel round-downs at the ends.
  const half: P2[] = [[-131, 12.2], [-129, 14.8], [-104, 16.2], [-60, 16.4], [92, 16.4], [112, 14.8], [126, 12.4], [128, 11]];
  g.prism([...half.map(([a, b]): P2 => [a, -b]), ...[...half].reverse()], 15, Z, shade(p.steel, 0.9), wood, K.FLIGHT);
  g.box(-129.8, 0, Z - 0.02, 2.4, 24.8, 0.05, p.steel, p.roof); g.box(127, 0, Z - 0.02, 2, 22.6, 0.05, p.steel, p.roof);
  for (let x = -122; x < 124; x += 7.2) g.box(x, 0, Z + 0.01, 3.6, 0.32, 0.02, white, white, K.CANVAS); both((s) => { for (let x = -122; x < 118; x += 9) g.box(x, s * 11.3, Z + 0.01, 4.5, 0.18, 0.02, white, white, K.CANVAS); });
  const line = (x: number, yy: number, l: number, w: number) => g.box(x, yy, Z + 0.005, l, w, 0.03, p.dark, hex(0x23282d));
  for (const [x, l, w] of [[66, 14.8, 13.4], [-58, 14.8, 13.4]]) { line(x - l / 2, 0, 0.18, w); line(x + l / 2, 0, 0.18, w); line(x, w / 2, l, 0.18); line(x, -w / 2, l, 0.18); g.box(x, 0, Z + 0.003, l - 0.3, w - 0.3, 0.012, shade(wood, 0.9), shade(wood, 0.92), K.FLIGHT); }
  g.box(8, 21.2, 15.5, 18.3, 9.8, 0.7, p.steel, shade(wood, 1.08), K.FLIGHT); for (const x of [-0.8, 16.8]) g.box(x, 21.2, 13.4, 0.8, 9.6, 2, p.steel, p.roof);
  for (let i = 0; i < 11; i++) { line(-116 + i * 6.6, 0, 0.09, 26); both((s) => g.box(-116 + i * 6.6, s * 13.4, Z, 0.7, 0.5, 0.18, p.steel, p.dark)); } for (let i = 0; i < 4; i++) { line(-30 + i * 9, 0, 0.12, 24); both((s) => g.box(-30 + i * 9, s * 12.6, Z, 0.5, 1.0, 0.5, p.steel, p.roof)); }
  both((s) => { line(98, s * 5.2, 52, 0.3); line(98, s * 5.2 + 0.7, 52, 0.12); });
  numeral(y, '9', 116, 0, Z + 0.02, 11, white); numeral(y, '9', -123, 0, Z + 0.02, 8, white);
  // Catwalks, gun galleries and sponsons along both edges.
  both((s) => { for (const [a, b] of s > 0 ? [[-112, -92], [-84, -76], [-46, -2], [18, 36], [64, 90]] : [[-112, -90], [-78, -38], [58, 92]]) { g.box((a + b) / 2, s * 17.3, 14.5, b - a, 2, 0.35, p.steel, p.roof, K.GRATE); g.box((a + b) / 2, s * 18.25, 14.8, b - a, 0.12, 0.95, p.steel, shade(p.steel, 1.25)); } });
  for (const m of c.mounts) if (Math.abs(m.y) > 18) { const r = m.w === 'us5_38o' ? 4 : 3; g.cyl(m.x, m.y, m.z - 0.7, m.z, r, r, p.steel, p.roof, K.DECK); g.box(m.x, m.y * 0.86, m.z - 0.8, r * 1.8, Math.abs(m.y) * 0.3, 0.75, p.steel, p.roof, K.DECK); g.ring(m.x, m.y, m.z - 0.1, m.z + 1.05, r, 0.12, p.steel); g.cyl(m.x, m.y * 0.9, m.z - 4, m.z - 0.7, 1.2, 1.2, p.steel, null, K.STEEL, 2); } else if (m.w === 'us5_38t') g.cyl(m.x, m.y, 15.5, m.z, 2.5, 2.5, p.steel, p.roof, K.DECK); else if (m.w === 'us40q') { if (Math.abs(m.y) < 5) y.tub(m.x, m.y, 9, m.z, 3); }
  g.box(-31, -13, Z, 9, 6, 2.4, p.steel, p.roof, K.DECK); g.box(-26, -13, Z, 5, 5.4, 2.5, p.steel, p.roof); g.box(38, -13, Z, 6, 5.6, 2.5, p.steel, p.roof); y.offset(-13, () => { y.coam([[33.8, -2.8], [40.5, -2.8], [40.5, 2.8], [33.8, 2.8]], 18.7, 0.9); y.coam([[-28.5, -2.8], [-21.8, -2.8], [-21.8, 2.8], [-28.5, 2.8]], 18.7, 0.9); });
  // Island.
  y.offset(-12.6, () => {
    y.tier(-15, 31, 3.4, 3.2, Z, 19.4, { ch: 1 }); y.tier(-10.5, 27, 3.0, 2.8, 19.4, 22.6, { ch: 1 }); y.tier(-4, 22, 2.8, 2.6, 22.6, 25.6, { ch: 1 }); y.tier(9, 21, 3.5, 2.8, 25.6, 28.2, { ch: 1.2 }); y.tier(11, 19, 2.4, 2.1, 28.2, 30.6, { ch: 0.8 });
    y.tub(29.5, 0, 17, 19.6, 2.9); y.tub(25, 0, 20, 23, 2.8); y.tub(-12.5, 0, 17, 19.6, 2.9); y.tub(-8, 0, 20, 23, 2.8);
    y.funnel(1.5, 22, 34.5, 4.9, 2.4, 0.4, 1.3); y.director(16, 0, 30.4, 35.5, 1.8, 2.3, true); y.director(-6.6, 0, 25, 30.4, 1.8, 2.3, true);
    y.mast(8.6, 28, 47, [[36, 4], [41, 2.6]], 1.6); y.g.box(10, 0, 37.5, 0.5, 5.2, 5, shade(p.steel, 0.8), shade(p.steel, 1.25), K.GRATE); y.g.cyl(8.6, 0, 36.6, 37, 2.6, 2.6, p.steel, p.roof, K.GRATE); y.g.box(8.6, 0, 47, 0.4, 1.6, 0.8, p.steel, shade(p.steel, 1.4)); y.g.box(-1.5, 0, 36.4, 0.4, 3.2, 1.5, p.steel, shade(p.steel, 1.3), K.GRATE);
    both((s) => { y.light(6, s * 2.4, 26); for (let i = 0; i < 4; i++) y.raft(-2 + i * 2.6, s * 3.1, 20.2); }); y.flag('USA', 7.6, 42, 2.8);
  });
  g.tube([-20, -16.8, 15], [-20, -16.8, 27], 0.5, 0.3, p.steel, 8); for (const x of [-70, -92, 88, 104]) g.tube([x, -17.6, 14.6], [x, -21.5, 25], 0.12, 0.05, p.steel, 5);
  // Deck park: strike aircraft ranged aft with wings folded, a few fighters spotted forward.
  const put = (id: string, x: number, yy: number, rot: number, st: 'parked' | 'folded' = 'folded') => { g.add(plane(id, st), x, yy, Z + 1.75, rot); both((s) => g.tube([x + Math.cos(rot) * 1.2 - Math.sin(rot) * s * 1.5, yy + Math.sin(rot) * 1.2 + Math.cos(rot) * s * 1.5, Z + 0.35], [x + Math.cos(rot) * 1.2 - Math.sin(rot) * s * 1.72, yy + Math.sin(rot) * 1.2 + Math.cos(rot) * s * 1.72, Z + 0.35], 0.36, 0.36, p.dark, 8)); };
  for (let i = 0; i < 4; i++) for (const yy of [-11, -5.4, 0.2, 5.8, 11.2]) put(i < 2 ? 'avenger' : 'helldiver', -118 + i * 12.6 + (Math.abs(yy) > 8 ? 2 : 0), yy, y.r.range(-0.04, 0.04));
  for (let i = 0; i < 3; i++) for (const yy of [-10.6, -5.2, 0.2, 5.6, 11]) put('hellcat', -67 + i * 10.6, yy, y.r.range(-0.04, 0.04));
  for (const [x, yy, r] of [[56, -12, 0.5], [66, -12, 0.5], [76, -12, 0.5], [22, 11.6, -0.5], [34, 11.6, -0.5]] as const) put('hellcat', x, yy, r); put('hellcat', 90, 2.8, 0, 'parked');
  for (const [x, yy] of [[48, -5], [70, -7], [-32, 9], [14, 9]]) { g.box(x, yy, Z, 2.2, 1.2, 0.9, hex(0xa58a2c), hex(0xb89a36)); }
  y.anchors(112, 122, 1.4, 2, 0.8); y.clutter(110, 128, 8, [[129, 0, 5]]);
  return y;
}

function atlanta(c: ShipClass) {
  const p = { ...PAINT.USA, roof: hex(0x647280) }, y = new Yard(c, p, hex(0x6d7b89), K.DECK), g = y.g;
  y.hull(hex(0x66737f), BOOT, RED, 0.4, 4, 1.5); y.rails(-80, 80, 2.1); mountsBase(y, (w) => (w === 'us5_38t' ? -2.1 : w === 'us11q' ? 2.2 : w === 'us20' ? 1.2 : w === 'mk15q' ? -1.5 : 0));
  y.tier(27, 48.5, 4.4, 3.4, 4.6, 8.4, { ch: 1 }); y.tier(24, 40, 3.6, 3, 8.4, 10.4, { ch: 1 }); y.tier(-30, 29, 5.2, 4.8, 4.2, 7.2, { ch: 1.2 }); y.tier(-45.5, -28, 3.2, 4, 4.2, 6.6, { ch: 1 }); y.tier(-36.5, -27, 3.2, 3.4, 6.6, 8.7, { ch: 0.9 });
  y.tier(12, 30, 4.8, 4, 7.2, 10.6, { ch: 1.2 }); y.tier(14, 28.5, 4.2, 3.6, 10.6, 13.4, { ch: 1.2 }); y.tier(16, 28, 4.6, 3, 13.4, 14.2, { ch: 1.4 }); y.tier(16.5, 23, 2.6, 2.4, 14.2, 17, { ch: 0.8 }); y.director(19, 0, 17, 21.8, 1.8, 2.2, true);
  y.tier(-28.5, -14, 3.8, 4, 7.2, 11, { ch: 1 }); y.tier(-22, -15, 2.4, 2.4, 11, 13.4, { ch: 0.8 }); y.director(-18.8, 0, 13.4, 18, 1.8, 2.2, true);
  y.funnel(9.2, 7, 20.5, 2.7, 1.9, 0.9, 1.1); y.funnel(-7.4, 7, 20, 2.7, 1.9, 0.9, 1.1); y.tier(5.5, 12, 3.2, 3.2, 7.2, 10.2, { ch: 0.8 }); y.tier(-11.5, -4, 3.2, 3.2, 7.2, 10.2, { ch: 0.8 });
  y.mast(13.6, 13, 37, [[27, 4], [31, 2.2]], 1.6); g.box(13.6, 0, 33, 0.4, 3.2, 2.4, shade(p.steel, 0.9), shade(p.steel, 1.3), K.GRATE); y.mast(-11.4, 10, 31, [[24, 3.2]], 0);
  both((s) => { y.light(7, s * 2.9, 13); y.light(-5.2, s * 2.9, 13); y.boat(4, s * 6.4, 7.4, 8, 2.3); y.boat(-3, s * 3.6, 7.4, 7, 2, false); y.crane(-3.6, s * 3.9, 7, 4, 3.6, s * 5.8, 15); for (let i = 0; i < 4; i++) { y.raft(17 + i * 2.5, s * 5.3, 7.4); y.raft(-34 - i * 2.6, s * 4.4, 4.4); } g.tube([-80, s * 1, 5], [-77, s * 1, 5], 0.45, 0.45, hex(0x8a8d8a), 10); });
  y.anchors(62, 74.5, 1.1, 1.4, 0.7); y.breakwater(59, 4, 1.1); y.clutter(-79, 78, 44, [[52, 0, 9], [-50.5, 0, 9], [-22.5, 5.8, 6], [-22.5, -5.8, 6], [-12.5, 6.1, 6], [-12.5, -6.1, 6], [0, 0, 30], [40, 0, 10], [-38, 0, 9], [70, 0, 5]]);
  y.flag('USA', -12.2, 26, 2.2); return y;
}

function pt109(c: ShipClass) {
  const p = PAINT.pt, y = new Yard(c, p, hex(0x5a6850), K.DECK), g = y.g, dk = p.dark, glass = hex(0x2b3a3e);
  y.hullKind = K.CANVAS; y.hull(hex(0x55634b), hex(0x2a2d28), hex(0x4a2f2a), 0.08, 1.5, 0); y.tier(-6.6, -2.2, 1.3, 1.45, 1.4, 2.5, { ch: 0.25, rail: false }); y.tier(2.0, 6.6, 1.45, 1.1, 1.7, 3.0, { ch: 0.35, rail: false });
  // Open cockpit with wheel, windscreen and the two machine-gun turrets.
  g.box(0.7, 0.25, 1.6, 2.6, 2.3, 0.14, p.steel, hex(0x4b4436), K.SLAT); y.coam([[-0.7, -1.0], [2.1, -1.0], [2.1, 1.5], [-0.7, 1.5]], 1.7, 1.15); g.box(2.0, 0.5, 2.9, 0.08, 1.7, 0.45, glass, glass); g.box(1.6, 0.55, 1.7, 0.35, 0.9, 0.9, p.steel, dk); g.tube([1.35, 0.35, 2.4], [1.35, 0.9, 2.4], 0.05, 0.05, hex(0x6b5436), 5);
  for (const m of c.mounts) if (m.w === 'us50t') g.cyl(m.x, m.y, 1.4, m.z, 0.85, 0.85, p.steel, p.roof, K.STEEL, 1, 18);
  for (let i = 0; i < 3; i++) { g.box(3 + i * 1.1, 0.02, 3.0, 0.7, 1.5, 0.05, dk, shade(p.roof, 1.2)); both((s) => g.box(3 + i * 1.1, s * 1.34, 2.3, 0.42, 0.06, 0.3, glass, glass, K.DARK)); }
  g.box(-4.4, 0, 2.5, 1.6, 1.1, 0.1, dk, shade(p.roof, 1.2)); g.box(-8.0, 0, 1.35, 1.8, 2.6, 0.35, p.steel, shade(p.roof, 0.92)); for (const yy of [-0.8, 0, 0.8]) g.cyl(-8, yy, 1.7, 1.95, 0.22, 0.22, dk, shade(p.roof, 0.8));
  g.tube([-0.9, 0.35, 1.7], [-0.9, 0.35, 5.9], 0.07, 0.04, dk, 6); g.tube([-0.9, -0.5, 4.6], [-0.9, 1.2, 4.6], 0.03, 0.03, dk, 4); y.light(1.9, 1.25, 2.8);
  y.raft(-1.7, -1.4, 1.65, 0); g.box(9.9, 0, 2.2, 0.5, 0.5, 0.05, p.steel, dk); g.cyl(10.6, 0, 2.3, 2.55, 0.12, 0.12, dk, p.steel); g.box(5.0, 0.0, 3.05, 0.9, 0.8, 0.04, dk, shade(p.roof, 0.8));
  both((s) => { for (const x of [-10.8, -6.5, 0, 6.5]) g.cyl(x, s * (y.hb(x) - 0.22), y.z(x), y.z(x) + 0.22, 0.07, 0.07, dk, p.steel); for (const d of [0.6, 1.3]) g.tube([-12.1, s * d, 0.75], [-12.5, s * d, 0.6], 0.14, 0.14, dk, 8); g.tube([-11.7, s * 1.9, 1.5], [-11.0, s * 1.9, 1.5], 0.24, 0.24, shade(p.steel, 0.8), 8); }); y.rails(7.5, 11.6, 1.2);
  y.flag('USA', -1.0, 5.4, 0.55); return y;
}

function gato(c: ShipClass) {
  const p = PAINT.ussub, y = new Yard(c, p, hex(0x3c3f3e), K.SLAT), g = y.g, slat = hex(0x3c3f3e);
  y.hull(hex(0x59646b), hex(0x3a4145), hex(0x2c3134), 0.16, 3.4, 2.5);
  // Rounded casing over the ballast tanks.
  both((s) => { const n = 26; for (let i = 0; i < n; i++) { const f = (t: number) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1), 2.8)), 0.7), X = (t: number) => -34 + 68 * t; g.tube([X(i / n), s * 2.1, -0.9], [X((i + 1) / n), s * 2.1, -0.9], 0.3 + 1.75 * f(i / n), 0.3 + 1.75 * f((i + 1) / n), hex(0x4c565c), 12, K.HULL, false); } });
  const tw: P2[] = [[12.2, 0], [11.9, 0.9], [10.4, 1.45], [6.4, 1.5], [5.6, 1.3]], t = [...tw, ...tw.slice(1).map(([a, b]): P2 => [a, -b]).reverse()];
  g.prism(t, 2.2, 6.4, p.steel, slat, K.SLAT); y.coam(t, 6.4, 1.1); y.tier(11, 15.4, 1.35, 1.2, 4.7, 5.05, { ch: 0.7, rail: false, kind: K.SLAT, col: slat }); y.tier(2.6, 6.5, 1.3, 1.5, 4.7, 5.05, { ch: 0.8, rail: false, kind: K.SLAT, col: slat }); g.cyl(13.4, 0, 2.4, 4.7, 0.9, 0.7, p.steel, null); g.cyl(4.6, 0, 2.4, 4.7, 0.7, 0.6, p.steel, null); g.ring(14.2, 0, 5.9, 5.98, 1.3, 0.06, p.steel, 14, -1.9, 1.9); g.ring(4.4, 0, 5.9, 5.98, 1.4, 0.06, p.steel, 14, 1.3, 4.98);
  for (const [x, r, h] of [[9.6, 0.42, 9.2], [8.3, 0.42, 9.2], [7.0, 0.28, 10]]) { g.tube([x, 0, 6.4], [x, 0, h], r, r * 0.7, p.steel, 10); g.tube([x, 0, h], [x, 0, h + 1.1], 0.12, 0.09, p.dark, 6); } g.box(7.0, 0, 10, 0.3, 1.5, 0.7, p.steel, shade(p.roof, 1.5), K.GRATE); g.box(11.2, 0, 6.4, 0.6, 0.8, 1.3, p.steel, p.dark); both((s) => g.box(8.9, s * 0.65, 6.4, 3.4, 0.3, 1.2, p.steel, p.roof));
  g.cyl(-2.6, 0, 2.3, 2.55, 1.3, 1.3, p.steel, p.roof, K.DECK); for (const x of [-32, -22, -12, 19, 28, 34]) { g.cyl(x, 0, y.z(x), y.z(x) + 0.12, 0.42, 0.42, p.steel, shade(p.roof, 1.35)); g.box(x + 3, 0, y.z(x + 3), 1.4, 0.9, 0.06, p.dark, shade(slat, 0.7)); }
  both((s) => { for (let x = -38; x < 42; x += 10) for (const d of [-0.3, 0.3]) g.cyl(x + d, s * (y.hb(x) - 0.25), y.z(x), y.z(x) + 0.35, 0.12, 0.12, p.dark, p.steel); g.prism([[37, s * 1.1], [39, s * 1.1], [38.7, s * 3.7], [37.4, s * 3.7]], 2.0, 2.2, hex(0x465056), hex(0x465056)); g.prism([[-43, s * 0.3], [-40.8, s * 0.5], [-41.1, s * 3.7], [-42.5, s * 3.7]], -2.3, -2.1, hex(0x343a3d), hex(0x343a3d)); g.tube([12, s * 0.5, 7.6], [44, s * 0.06, 4.1], 0.025, 0.025, p.dark, 4); g.tube([6, s * 0.5, 7.6], [-44, s * 0.06, 1.3], 0.025, 0.025, p.dark, 4); });
  y.flag('USA', 5.6, 8.6, 0.9); return y;
}

function grafspee(c: ShipClass) {
  const p = PAINT.Germany, y = new Yard(c, p, hex(0x94826a), K.TEAK), g = y.g;
  y.hull(hex(0x878e91), BOOT, hex(0x5a2b27), 0.6, 4, 3.5); y.rails(-90, 90, 2.3); mountsBase(y, (w) => (w === 'de28_52' ? -4.4 : w === 'de37' ? 1.8 : w === 'de15s' ? -1.7 : 0));
  y.tier(-35, 38, 6.4, 6.0, 6.9, 9.7, { ch: 1.8, deck: true }); y.tier(-34.5, -16, 4.4, 5, 9.7, 11.6, { ch: 1.2 }); y.tier(9, 33, 5.4, 4.6, 9.7, 12, { ch: 1.6 }); y.tier(14, 27.5, 4.4, 4.0, 12, 14.6, { ch: 1.4 });
  // Tubular tower mast with its stacked platforms, armored conning tower ahead of it.
  g.cyl(25, 0, 12, 17.4, 2, 1.8, p.steel, p.roof); y.tier(16.5, 25.5, 3.4, 3.0, 14.6, 17, { ch: 1.2 }); g.cyl(20.5, 0, 14, 29, 2.1, 1.8, p.steel, p.roof, K.STEEL, 1, 18); y.tier(16.6, 24.6, 3.4, 2.8, 20.6, 21.2, { ch: 1, rail: false }); y.coam([[16.6, -3.4], [24.6, -2.8], [24.6, 2.8], [16.6, 3.4]], 21.2, 0.9); y.tier(17, 24, 4, 3.4, 25.4, 26, { ch: 1, rail: false }); y.coam([[17, -4], [24, -3.4], [24, 3.4], [17, 4]], 26, 0.9); y.director(20.5, 0, 28, 33.4, 2.0, 5.2, true); g.tube([20.5, 0, 33.4], [20.5, 0, 38], 0.12, 0.06, p.steel);
  y.funnel(3.2, 9.7, 22.5, 3.4, 2.8, 0, 1.4); g.cyl(3.2, 0, 17.4, 17.9, 5, 4.2, p.steel, p.roof, K.GRATE); y.mast(-3, 10, 36, [[27, 3.6]], 0); y.tier(-28, -18.5, 2.8, 2.8, 11.6, 14, { ch: 0.8 }); y.director(-23, 0, 13.6, 18, 1.9, 5, true); g.tube([-23, 0, 18], [-23, 0, 25], 0.14, 0.07, p.steel);
  both((s) => { y.light(3.2, s * 4.2, 17.9); y.director(12.5, s * 5.2, 12, 14.8, 1.2, 1.4); y.crane(9.2, s * 6.9, 9.7, 5, -2, s * 7.6, 18); y.boat(-8, s * 5.4, 10, 9.6, 2.6); y.boat(0.5, s * 7.6, 10.2, 8.4, 2.3); y.boat(-16.6, s * 7.4, 7.2, 7.4, 2.1); for (let i = 0; i < 3; i++) y.raft(34 - i * 2.3, s * 5.2, 9.9); });
  y.catapult(11.5, 0, 12.9, 13, 0.42); g.add(kingfisher(hex(0x4c5a4a), hex(0x9fb0b6)), 11.8, 0.2, 16.2, 0.42, 0.95);
  y.anchors(70, 83, 1.2, 1.9, 0.8); y.breakwater(61, 5, 1.1); y.cross(74, 8, K.TEAK); y.cross(-79, 7.5, K.TEAK);
  y.clutter(-86, 86, 52, [[45.5, 0, 17], [-42.5, 0, 17], [0, 0, 37], [-68, 5.7, 6], [-68, -5.7, 6], [74, 0, 9], [-79, 0, 8]]); y.flag('Germany', -3.8, 31, 2.6); return y;
}

function hood(c: ShipClass) {
  const p = PAINT.Britain, y = new Yard(c, p, hex(0x8f7f69), K.TEAK), g = y.g;
  y.hull(hex(0x737f84), BOOT, RED, 0.8, 3, 3.5); y.rails(-128, 128, 2.6); mountsBase(y, (w) => (w === 'uk15_42' ? -4.7 : w === 'ukpom' ? 3.1 : 0));
  y.tier(-54, 51, 9.6, 8, 7, 9.7, { ch: 3, deck: true }); y.tier(-30, 28, 13, 12.6, 7, 9.7, { ch: 4, deck: true }); y.tier(-46, -33, 5.4, 6, 9.7, 12.4, { ch: 1.6 }); y.tier(-41, -34, 3, 3, 12.4, 15.6, { ch: 1 });
  // Conning tower and bridge block under the big tripod with its spotting top.
  y.tier(26, 50, 7.4, 5, 9.7, 12.6, { ch: 2.2 }); g.cyl(45, 0, 9, 19.6, 3.6, 3.3, p.steel, p.roof, K.STEEL, 1, 24); y.director(45, 0, 19.2, 22.4, 2.2, 4.6); y.tier(26, 41, 5.8, 5, 12.6, 15.8, { ch: 1.8 }); y.tier(28, 40, 5, 4.4, 15.8, 19, { ch: 1.6 }); y.tier(31, 39, 6.2, 5, 19, 19.6, { ch: 1.6, rail: false }); y.coam([[31, -6.2], [39, -5], [39, 5], [31, 6.2]], 19.6, 0.9);
  g.tube([31, 0, 16], [31, 0, 48], 0.55, 0.3, p.steel, 10); both((s) => g.tube([25, s * 4.2, 12], [31, s * 0.6, 34], 0.4, 0.3, p.steel, 8)); y.tier(28, 35, 3.6, 2.8, 33.4, 36, { ch: 1.2 }); y.director(32, 0, 36, 39.6, 1.5, 2.6, true); y.tier(28.6, 33.4, 2.2, 2.2, 26.4, 28.6, { ch: 0.7 }); g.tube([31, -5.5, 41.5], [31, 5.5, 41.5], 0.12, 0.12, p.steel, 5);
  y.funnel(22.2, 9.7, 26.4, 4.1, 3.3, 0, 1.5); y.funnel(1.6, 9.7, 26.4, 4.1, 3.3, 0, 1.5); y.mast(-30.4, 9.7, 47, [[29, 3.8], [38, 4.8]], 4); g.cyl(-30.4, 0, 27.4, 28, 2.4, 2.4, p.steel, p.roof); y.crane(-29, 0, 11, 6, -11, 2.4, 19);
  g.box(11.8, 0, 9.7, 5.2, 7, 3.4, p.steel, p.roof); y.director(11.8, 0, 13, 17, 1.6, 2.2); both((s) => { for (const x of [9.6, 14]) y.light(x, s * 3.4, 13.2); y.light(-34.8, s * 2.4, 15.8); });
  both((s) => { y.boat(-12, s * 3.6, 10, 15, 3.6); y.boat(-22, s * 5.6, 10, 12, 3.1); y.boat(5.4, s * 6.2, 10, 11, 2.8); y.boat(-10, s * 7.8, 10, 10.5, 2.6); for (let i = 0; i < 6; i++) y.raft(27 + i * 2.6, s * 8.6, 7.4); for (let i = 0; i < 5; i++) y.raft(-46 + i * 2.6, s * 8.6, 7.4); for (const x of [-26, -14, -1, 8]) g.box(x, s * 12.2, 9.7, 2.6, 1.3, 1.1, p.steel, shade(p.roof, 1.12)); });

  y.anchors(98, 118, 1.6, 2.4, 1); y.breakwater(88, 7, 1.2); y.breakwater(97, 4, 0.8);
  y.clutter(-126, 126, 86, [[72, 0, 18], [57.5, 0, 16], [-69.5, 0, 17], [-87, 0, 18], [0, 0, 55], [108, 0, 9]]); y.flag('Britain', -31.4, 34, 3.2); return y;
}

function princewales(c: ShipClass) {
  const p = PAINT.Britain, y = new Yard(c, p, hex(0x8b7c67), K.TEAK), g = y.g;
  y.hull(hex(0x737f84), BOOT, RED, 0.8, 3, 4); y.rails(-110, 110, 2.5); mountsBase(y, (w) => (w === 'uk14_45q' ? -5.4 : w === 'uk14_45t' ? -4.4 : w === 'uk525' ? -2.5 : w === 'ukpom' ? 3.1 : 0));
  y.tier(-48, 29, 9.2, 8.6, 6.9, 10, { ch: 2.4 }); y.tier(-41, -24, 12.4, 12.4, 6.9, 10, { ch: 2.4 }); y.tier(4, 23, 12.4, 12.2, 6.9, 10, { ch: 2.4 }); y.tier(-47, -28, 6, 7, 10, 12.8, { ch: 1.8 }); y.tier(-46, -39, 3.6, 3.6, 12.8, 16, { ch: 1.2 });
  // Slab-sided bridge tower, hangars either side of the fore funnel, catapult deck across the ship.
  y.tier(7, 30, 7.4, 6.6, 10, 13.4, { ch: 1.6 }); y.tier(12, 30, 6.4, 6, 13.4, 19.4, { ch: 1.2 }); y.tier(13, 31, 7.4, 6.6, 19.4, 20.2, { ch: 1.4 }); y.tier(14, 26, 4.6, 4.2, 20.2, 23, { ch: 1 }); y.director(15.5, 0, 23, 29.6, 2.1, 4.4, true); y.director(22.5, 0, 22.6, 27, 1.8, 3.2, true); both((s) => { y.director(14, s * 6, 20.2, 24, 1.5, 1.9, true); y.tier(3, 13, 2.8, 2.8, 10, 15, { ch: 0.4, y: 7.2 * s, rail: false }); });
  y.funnel(2.4, 10, 25.4, 3.7, 3.1, 0, 1.5); y.funnel(-23, 10, 25, 3.7, 3.1, 0, 1.5); both((s) => { y.light(-19.2, s * 4.4, 17.4); y.light(-1.8, s * 4.4, 17.4); }); for (const x of [2.4, -23]) g.cyl(x, 0, 16.6, 17.2, 5, 5.2, p.steel, p.roof, K.GRATE);
  g.box(-10.5, 0, 9.4, 9, 29, 0.6, p.steel, p.roof, K.DECK); y.catapult(-10.5, 0, 10.2, 27, Math.PI / 2); g.add(kingfisher(hex(0x5a655c), hex(0xa7b2b4)), -10.5, 5, 13.6, Math.PI / 2, 1.1); both((s) => y.crane(-4.8, s * 9.2, 10, 6.5, -15, s * 10.8, 19));
  y.mast(9.4, 13, 45, [[32, 6], [39, 4.4]], 3.4); y.mast(-42.6, 16, 42, [[31, 5], [36, 3]], 2.4); y.director(-36, 0, 12.6, 17, 1.7, 2.6, true);
  both((s) => { y.boat(-31, s * 4.6, 13.2, 10, 2.7); y.boat(-16.4, s * 3.4, 10.2, 11, 2.8); for (let i = 0; i < 5; i++) { y.raft(25 - i * 2.6, s * 13.2, 7.3); y.raft(-44 + i * 2.6, s * 13.2, 7.3); } });

  y.anchors(80, 100, 1.5, 2.2, 1); y.breakwater(73, 6, 1.1);
  y.clutter(-108, 108, 74, [[50.5, 0, 18], [35.5, 0, 15], [-58.5, 0, 18], [-9, 0, 42], [90, 0, 9], [18, 11.8, 8], [18, -11.8, 8], [-34, 11.8, 9], [-34, -11.8, 9]]); y.flag('Britain', -43.4, 33, 3); return y;
}

function fubuki(c: ShipClass) {
  const p = PAINT.Japan, lino = hex(0x6a4636), y = new Yard(c, p, lino, K.DECK), g = y.g;
  y.deckAt = (x) => (x > 34 || x < -47 ? [hex(0x666d70), K.DECK] : [lino, K.DECK]);
  y.hull(hex(0x656c6f), BOOT, hex(0x5a2a26), 0.3, 3.4, 0.4); y.rails(-56, 56, 1.9); mountsBase(y, (w) => (w === 'jp127' ? -2 : w === 'jp25t' ? 1.5 : w === 't90' ? -1.6 : 0));
  // Brass strips holding the linoleum.
  for (let x = -46; x < 14; x += 1.9) g.box(x, 0, y.z(x) + 0.01, 0.07, y.hb(x) * 1.85, 0.015, hex(0x9a7a3e), hex(0x9a7a3e), K.BRASS);
  y.tier(-37.5, -27.5, 2.9, 2.6, 2.9, 5.8, { ch: 0.8 }); y.tier(-10.2, -1, 2.3, 2.3, 2.9, 5.2, { ch: 0.7 }); y.tier(8, 17.8, 2.6, 2.8, 2.9, 5.6, { ch: 0.8 }); y.tier(17, 31, 3.4, 2.8, 5.1, 7.8, { ch: 0.9 });
  y.tier(18.4, 28.4, 3, 2.6, 7.8, 10.4, { ch: 0.9 }); y.tier(20, 28, 3.4, 2.4, 10.4, 12.9, { ch: 1.2 }); y.tier(20.6, 26.4, 2.4, 1.9, 12.9, 14.8, { ch: 0.8 }); y.director(23.6, 0, 14.8, 17.6, 1.15, 1.7); g.cyl(26, 0, 14.8, 15.9, 0.7, 0.7, p.steel, p.roof);
  y.funnel(12.4, 5.4, 14.4, 2.2, 1.55, 1.1, 0.9); y.funnel(-6.2, 5, 12.8, 2.0, 1.45, 1.0, 0.9); for (const [x, z] of [[14.4, 6], [-4.2, 5.4], [9.4, 5.6]]) both((s) => { g.cyl(x, s * 1.7, z - 0.6, z + 1.8, 0.45, 0.45, p.steel, p.dark); });
  y.mast(18.4, 7.6, 25, [[18, 3.2]], 1.8); y.mast(-26.2, 5.6, 19, [[14.6, 2.6]], 1.6); g.box(-9.2, 0, 5.2, 1.4, 1.4, 1.6, p.steel, p.roof); y.light(-9.2, 0, 6.8); y.light(-20, 0, 4.6);
  both((s) => { y.boat(9.4, s * 4.1, 5.6, 7, 1.9); y.boat(-0.6, s * 4.2, 3.2, 6.6, 1.8, false); for (const x of [-10, -19, -28]) g.box(x + 0.6, s * 4.4, 2.95, 6.8, 0.75, 0.85, p.steel, shade(p.roof, 1.05)); y.raft(-38.6, s * 3.6, 3.1); g.tube([-58.4, s * 1.2, 3.2], [-56.4, s * 1.2, 3.2], 0.4, 0.4, hex(0x8a8d8a), 8); });
  y.anchors(45.5, 52, 0.8, 0.9, 0.5); y.breakwater(45, 2.4, 0.8); y.clutter(-55, 54, 24, [[39, 0, 7], [-42.5, 0, 7], [-33, 0, 7], [2.8, 0, 6], [-14.8, 0, 6], [-23, 0, 6], [18, 0, 16], [-6, 0, 6], [48, 0, 4], [-54, 0, 6]]);
  y.flag('Japan', -26.8, 16.4, 1.6); return y;
}

function liberty(c: ShipClass) {
  const p = PAINT.merch, y = new Yard(c, p, hex(0x74695c), K.DECK), g = y.g;
  y.hull(hex(0x747e81), BOOT, RED, 0.25, 3.5, 3); y.rails(-64, 64, 2.4); mountsBase(y, (w) => (w === 'us5_38o' ? 3 : w === 'us3_50' ? 2.3 : w === 'us20' ? 1.25 : 0));
  // Three-island midships house, five hatches with their booms, gun tubs at the ends.
  y.tier(-9, 9, 7.8, 7.8, 3.4, 6, { ch: 0.8 }); y.tier(-8.4, 8.6, 7.2, 7.2, 6, 8.5, { ch: 0.8 }); y.tier(-7.6, 8.4, 6.4, 6.4, 8.5, 11, { ch: 0.8 }); y.tier(1.4, 8, 5, 4.6, 11, 13.4, { ch: 0.8 }); y.tier(2.4, 7.6, 7.6, 7.2, 13.4, 13.7, { ch: 0.8, rail: false }); y.coam([[2.4, -7.6], [7.6, -7.2], [7.6, 7.2], [2.4, 7.6]], 13.7, 0.9);
  y.funnel(-2.4, 11, 19, 2.2, 1.7, 0, 0.7); for (const [x, yy] of [[-6, 3.6], [-6, -3.6], [0, 4.4], [0, -4.4]]) { g.cyl(x, yy, 11, 13.4, 0.5, 0.5, p.steel, null); g.tube([x, yy, 13.4], [x + 0.8, yy, 13.8], 0.5, 0.75, p.steel, 10); }
  for (const x of [17.5, 34, 49.5]) y.hatch(x, y.z(x), x === 34 ? 13 : 9.6, 6.1); for (const x of [-18.5, -39]) y.hatch(x, y.z(x), 10.5, 6.1);
  y.derricks(26, 3.4, 18, 0, [-9, 9]); y.derricks(42.6, 3.9, 18, 0, [-8, 7]); y.derricks(-29, 3.4, 18, 0, [9, -9]); for (const x of [22.6, 29.4, 39.6, 45.4, -25.4, -32.6]) y.winches(x, y.z(x), 2.4);
  y.tier(-64, -56, 4.6, 5.6, 4.8, 7.4, { ch: 1.2 }); g.box(57.4, 0, 5, 2, 3, 1.2, p.steel, p.roof); both((s) => { y.boat(-4.6, s * 7.6, 9.6, 7.6, 2.3); y.boat(4.4, s * 7.6, 9.6, 7.6, 2.3); y.raft(26, s * 6.4, 3.6, 0.2); y.raft(-29, s * 6.4, 3.6, 0.2); g.box(13, s * 6.2, 3.4, 5.8, 2.4, 2.1, hex(0x5d6146), hex(0x66694c), K.CANVAS); g.box(-13.6, s * 5.6, 3.4, 6.2, 2.5, 2.4, hex(0x5d6146), hex(0x595d42), K.CANVAS); });
  // Deck cargo: crated aircraft and vehicles lashed on the hatches.
  for (const [x, yy] of [[34, 1.6], [34, -1.6], [-18.5, 1.6], [-18.5, -1.6]]) { g.box(x, yy, 4.7, 9, 2.6, 2.4, hex(0x8a7a55), hex(0x93835e), K.TEAK); for (const d of [-3, 0, 3]) g.box(x + d, yy, 7.1, 0.2, 2.6, 0.08, hex(0x6b5d3f), hex(0x6b5d3f)); }
  y.anchors(55.5, 61.5, 1.2, 1.8, 0.7); y.clutter(-62, 62, 26, [[0, 0, 13], [17.5, 0, 8], [34, 0, 9], [49.5, 0, 7], [-18.5, 0, 8], [-39, 0, 8], [-60, 0, 7], [60, 0, 5]]); y.flag('USA', -8.4, 14, 1.8); return y;
}

function toamaru(c: ShipClass) {
  const p = PAINT.merchJ, y = new Yard(c, p, hex(0x6b5148), K.DECK), g = y.g;
  y.hull(hex(0x666c6d), BOOT, RED, 0.25, 4, 3.5); y.rails(-76, 76, 2.5); mountsBase(y, (w) => (w === 'jp8_40' ? 2.4 : w === 'jp25t' ? 1.6 : 0));
  // Raised catwalk linking poop, bridge and forecastle over the tank deck, with cargo pipes and valves.
  g.box(-10, 0, 5.2, 58, 1.7, 0.18, p.steel, p.roof, K.GRATE); g.box(44, 0, 5.2, 44, 1.7, 0.18, p.steel, p.roof, K.GRATE); for (let x = -36; x < 66; x += 5) if (x < 6 || x > 26) both((s) => g.tube([x, s * 0.7, 2.8], [x, s * 0.7, 5.2], 0.1, 0.1, p.steel, 5));
  both((s) => { for (const [d, r] of [[2.2, 0.28], [3.0, 0.22], [3.7, 0.22]]) g.tube([-36, s * d, 3.3], [66, s * d, 3.3], r, r, shade(p.steel, 0.82), 6); for (let x = -31; x < 64; x += 9.4) if (x < 4 || x > 27) { g.cyl(x, s * 6.2, 2.7, 3.7, 1.0, 1.0, p.steel, shade(p.roof, 1.2)); g.cyl(x + 3, s * 6.6, 2.7, 3.5, 0.35, 0.35, p.dark, p.steel); g.tube([x, s * 3.7, 3.3], [x, s * 5.4, 3.3], 0.14, 0.14, p.steel, 5); } });
  y.tier(8, 24, 8.6, 8.4, 2.7, 5.6, { ch: 1 }); y.tier(8.8, 23, 7.8, 7.6, 5.6, 8.2, { ch: 1 }); y.tier(9.4, 22, 6.6, 6.2, 8.2, 10.8, { ch: 1 }); y.tier(12, 21.4, 5, 4.4, 10.8, 13.2, { ch: 1 }); y.tier(14, 21, 9, 8.6, 13.2, 13.5, { ch: 1, rail: false }); y.coam([[14, -9], [21, -8.6], [21, 8.6], [14, 9]], 13.5, 0.9);
  y.tier(-66, -42, 6.6, 7.6, 5.3, 8, { ch: 1.2 }); y.tier(-62, -44, 5, 6, 8, 10.6, { ch: 1.2 }); y.funnel(-52, 10.6, 19.4, 3, 2.2, 0.4, 1); for (const [x, yy] of [[-46.5, 3], [-46.5, -3], [-58, 3], [-58, -3]]) { g.cyl(x, yy, 10.6, 12.8, 0.55, 0.55, p.steel, null); g.tube([x, yy, 12.8], [x + 0.9, yy, 13.2], 0.5, 0.8, p.steel, 10); }
  // Goal-post masts for oiling at sea.
  for (const [x, z] of [[-24, 2.8], [44, 2.8]]) { both((s) => g.tube([x, s * 5.4, z], [x, s * 5.4, z + 17], 0.5, 0.34, p.steel, 8)); g.tube([x, -5.4, z + 16], [x, 5.4, z + 16], 0.4, 0.4, p.steel, 6); both((s) => { g.tube([x + 1, s * 5.4, z + 2], [x + 11, s * 8.2, z + 8], 0.2, 0.13, shade(p.steel, 1.15), 6); g.tube([x - 1, s * 5.4, z + 2], [x - 11, s * 8.2, z + 8], 0.2, 0.13, shade(p.steel, 1.15), 6); }); }
  y.mast(17, 13, 26, [[21, 3]], 0); both((s) => { y.boat(12, s * 8, 8.6, 7.6, 2.3); y.boat(-49, s * 7, 8.6, 7.6, 2.3); y.boat(-58, s * 6.4, 8.6, 7, 2.1); }); g.box(62, 0, 2.9, 4, 4, 1.2, p.steel, p.roof);
  y.anchors(68, 75, 1.2, 1.7, 0.7); y.clutter(-77, 76, 16, [[-53, 0, 14], [0, 0, 66], [71, 0, 6], [-73.5, 0, 6]]); y.flag('Japan', -63, 13.5, 1.9); return y;
}

type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
export const FLEET: Record<string, Entry> = {
  essex: { f: essex, paint: 'USA', funnels: [[1.1, -12.6, 35]] }, atlanta: { f: atlanta, paint: 'USA', funnels: [[8.3, 0, 21], [-8.3, 0, 20.5]] }, pt109: { f: pt109, paint: 'pt', funnels: [[-12.4, 0.9, 0.7], [-12.4, -0.9, 0.7]] },
  gato: { f: gato, paint: 'ussub', funnels: [[-30, 2, 0.6], [-30, -2, 0.6]] }, grafspee: { f: grafspee, paint: 'Germany', funnels: [[3.2, 0, 23]] }, hood: { f: hood, paint: 'Britain', funnels: [[22.2, 0, 27], [1.6, 0, 27]] },
  princewales: { f: princewales, paint: 'Britain', funnels: [[2.4, 0, 26], [-23, 0, 25.5]] }, fubuki: { f: fubuki, paint: 'Japan', funnels: [[11.3, 0, 15], [-7.2, 0, 13.4]] }, liberty: { f: liberty, paint: 'merch', funnels: [[-2.4, 0, 19.5]] }, toamaru: { f: toamaru, paint: 'merchJ', funnels: [[-52.4, 0, 20]] },
};
