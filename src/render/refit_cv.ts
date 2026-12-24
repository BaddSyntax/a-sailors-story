import { K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { DECKS } from '../sim/deck.ts';
import { WEAPONS } from '../sim/weapons.ts';
import type { ShipClass } from '../sim/ships.ts';
import { DK, Slip, disc, oct, oval, sym } from './slip.ts';
import type { Shell } from './slip.ts';
import type { Yard } from './yard.ts';

/* Fleet carriers. Flight deck, lifts and hangar follow sim/deck.ts; hulls, galleries, sponsons and islands are laid out from measured profiles and plans. */
type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[] };
const two = (f: (s: number) => void) => { f(1); f(-1); }, WHITE = hex(0xb9bebc), RED = hex(0x6e322b);
const ARMS: Parameters<Slip['arm']>[0] = { us5_38t: ['bar', 2.2], us5_38o: ['ring', 1.8], us40q: ['tub', 2.9], us20: ['ring', 0.45], uk45_45: ['none', 0], ukpom: ['tub', 2.7], jp127hl: ['tub', 3], jp25tr: ['tub', 1.75] };
interface Air { shell: Shell; paint: string; fore: V3; roof: V3; planks: V3; kind: number; /** thickness of the flight deck */ t: number; /** hangar sides: from, to, half-width aft and forward */ box: [number, number, number, number][]; /** walkways below the deck edge: from, to, side, width */ walk: [number, number, number, number][]; gz: number; /** roller doors and openings: middle, width, bottom, top, sides */ doors: [number, number, number, number, number[]][]; /** posts under the overhangs */ posts: number[] }
/** Half-width of the flight deck at x. */
const rim = (c: ShipClass, x: number) => { const e = DECKS[c.id].edge.filter((q) => q[1] > 0).sort((a, b) => a[0] - b[0]); if (x <= e[0][0]) return e[0][1]; for (let i = 1; i < e.length; i++) if (x <= e[i][0]) { const a = e[i - 1], b = e[i]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1); } return e[e.length - 1][1]; };

function carrier(c: ShipClass, o: Air) {
  const y = new Slip(c, o.paint, { deck: o.fore }), D = DECKS[c.id], Z = D.z; y.p = { ...y.p, roof: o.roof }; const g = y.g, p = y.p, st = p.steel; y.shell(o.shell); y.rails(c.L * 0.44, c.L * 0.49, 2.2); y.rails(-c.L * 0.49, D.edge[0][0] + 8, 2.2);
  const wall = (x: number, z: number) => { const h = o.box.find(([a, b]) => x >= a && x <= b); return Math.max(h && z > y.z(x) - 0.1 ? h[2] + ((h[3] - h[2]) * (x - h[0])) / (h[1] - h[0]) : 0, z < y.z(x) ? y.skinAt(x, z).y : 0, 0.6 * rim(c, x)); };
  for (const [a, b, w0, w1] of o.box) { const f = Math.min(y.z(a), y.z(b)) - 0.1; g.prism(sym([[b, w1], [a, w0]]), f, Z - o.t, st, p.roof, K.DECK); y.mark(sym([[b, w1], [a, w0]]), Z - o.t); }
  g.prism(D.edge as P2[], Z - o.t, Z, shade(st, 0.92), o.planks, o.kind); y.under(D.edge as P2[], Z - o.t); y.mark(D.edge as P2[], Z);
  for (const [x, w, a, b, sides] of o.doors) for (const s of sides) { const q = wall(x, (a + b) / 2) + 0.04; y.pane(x, s * q, a, w, b - a, s * Math.PI / 2, shade(st, 0.42)); for (let k = 1; k < 5; k++) y.pane(x, s * (q + 0.02), a + ((b - a) * k) / 5, w, 0.06, s * Math.PI / 2, shade(st, 0.7), 0, K.STEEL); g.box(x, s * (q + 0.05), b, w + 0.5, 0.2, 0.22, st, st); two((k) => g.box(x + k * (w / 2 + 0.12), s * (q + 0.05), a, 0.24, 0.2, b - a, st, st)); }
  for (const x of o.posts) two((s) => { const w = Math.min(y.hb(x) - 0.7, rim(c, x) - 1.4); g.tube([x, s * w, y.z(x) - 0.1], [x, s * w, Z - o.t], 0.3, 0.3, st, 8); g.tube([x, s * w, Z - o.t - 2.2], [x + 2.2, s * w, Z - o.t], 0.14, 0.14, st, 5); g.tube([x, s * w, Z - o.t - 2.2], [x, s * w * 0.4, Z - o.t], 0.14, 0.14, st, 5); });
  // Lifts: a dark seam round a plate; a deck-edge lift is a slab on its own guides.
  for (const l of D.lifts) { const out = Math.abs(l.y) > rim(c, l.x) - 1; if (out) { const s = Math.sign(l.y), i = rim(c, l.x); g.box(l.x, l.y, Z - 0.75, l.l, l.w, 0.75, st, o.planks, o.kind); y.under(disc(l.x, l.y, l.l * 0.6, l.w * 0.6, 4), Z - 0.75); for (const k of [-0.42, 0, 0.42]) g.tube([l.x + l.l * k, s * wall(l.x, 11), Z - 5], [l.x + l.l * k, l.y + s * l.w * 0.3, Z - 0.8], 0.3, 0.2, st, 6); two((k) => g.box(l.x + k * l.l * 0.48, s * (i - 0.5), y.z(l.x), 0.7, 0.7, Z - y.z(l.x) - 0.1, st, st)); } else { g.box(l.x, l.y, Z, l.l, l.w, 0.02, DK, DK); g.box(l.x, l.y, Z, l.l - 0.3, l.w - 0.3, 0.035, st, shade(o.planks, 0.93), o.kind); } }
  for (const [a, b, s, w] of o.walk) { const n = Math.max(1, Math.round((b - a) / 9)); for (let i = 0; i < n; i++) { const x0 = a + ((b - a) * i) / n, x1 = a + ((b - a) * (i + 1)) / n, r0 = rim(c, x0), r1 = rim(c, x1), q: P2[] = [[x0, s * (r0 - 0.5)], [x1, s * (r1 - 0.5)], [x1, s * (r1 + w)], [x0, s * (r0 + w)]]; y.plat(q, o.gz, { rail: 'none', t: 0.18, grate: true });
    for (const h of [0.5, 1]) g.tube([x0, s * (r0 + w - 0.05), o.gz + h], [x1, s * (r1 + w - 0.05), o.gz + h], 0.035, 0.035, shade(st, 1.15), 4); for (let k = 0; k <= 3; k++) { const x = x0 + ((x1 - x0) * k) / 3, r = r0 + ((r1 - r0) * k) / 3 + w - 0.05; g.tube([x, s * r, o.gz], [x, s * r, o.gz + 1], 0.035, 0.035, shade(st, 1.15), 4); if (k < 3) g.tube([x + 0.4, s * wall(x, o.gz - 2.2), o.gz - 2.2], [x + 0.4, s * (r - 0.3), o.gz - 0.15], 0.11, 0.09, st, 5); } } }
  // Sponsons grow out of the side below each gun.
  for (const m of c.mounts) { if (Math.abs(m.y) < rim(c, m.x) - 0.5 || m.w === 'us20' || Math.abs(m.x) > D.edge[D.edge.length / 2 - 1][0]) continue; const s = Math.sign(m.y), r = m.w === 'us5_38o' ? 3.6 : m.w === 'uk45_45' ? 3.7 : (ARMS[m.w]?.[1] ?? 2) + 0.1, z = m.z, i = wall(m.x, z - 1.5) - 0.3, half: P2[] = Array.from({ length: 13 }, (_, k): P2 => [m.x + Math.cos((k / 12) * Math.PI) * r, m.y + s * Math.sin((k / 12) * Math.PI) * r]), up: P2[] = [...half, [m.x - r, s * i], [m.x + r, s * i]], low = up.map(([a, b]): P2 => [m.x + (a - m.x) * 0.62, s * (i + (Math.abs(b) - i) * 0.12)]);
    const o1 = s > 0 ? up : [...up].reverse(), o2 = s > 0 ? low : [...low].reverse(); g.prism(o1, z - 0.5, z, st, p.roof, K.DECK); g.prism(o2, z - 3, z - 0.5, st, st, K.STEEL, o1); y.mark(up, z); if (m.w === 'us5_38o' || m.w === 'uk45_45') for (let k = 0; k < 12; k++) { const a = half[k], b = half[k + 1]; g.quad([a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z + 1], [a[0], a[1], z + 1], st, K.STEEL); g.quad([b[0], b[1], z], [a[0], a[1], z], [a[0], a[1], z + 1], [b[0], b[1], z + 1], st, K.STEEL); } }
  y.arm(ARMS); return { y, g, p, Z, wall };
}
const dash = (y: Yard, x0: number, x1: number, yy: number, z: number, w: number, step: number, col = WHITE) => { for (let x = x0; x < x1; x += step) y.g.box(x + step * 0.25, yy, z + 0.01, step * 0.5, w, 0.02, col, col, K.CANVAS); };
const wires = (y: Yard, xs: number[], w: number, z: number) => { for (const x of xs) { y.g.box(x, 0, z + 0.04, 0.08, w * 2, 0.04, DK, DK); two((s) => y.g.box(x, s * (w + 0.35), z, 0.7, 0.5, 0.18, y.p.steel, y.p.dark)); } };
/** Hinged wireless mast at the deck edge, swung out for flying. */
const whip = (y: Yard, x: number, s: number, yy: number, z: number, l: number, up: number) => { const g = y.g; g.tube([x, s * yy, z], [x, s * (yy + l), z + up], 0.26, 0.08, y.p.steel, 6); g.tube([x - 1.2, s * (yy + l * 0.72), z + up * 0.72], [x + 1.2, s * (yy + l * 0.72), z + up * 0.72], 0.06, 0.06, y.p.steel, 4); };

function essex(c: ShipClass) {
  const { y, g, p, Z } = carrier(c, { paint: 'USA', fore: hex(0x596570), roof: hex(0x5a6772), planks: hex(0x52606d), kind: K.FLIGHT, t: 1, gz: 14.8, shell: { side: hex(0x5e6c79), bottom: RED, margin: 0.3, flare: 2, full: 8, stem: [[-8.4, 6], [-5, 2.4], [0, 2.6], [11.7, 0]], stern: [[-8.4, 14], [-2, 4], [0, 1.8], [8.4, 0]] },
    box: [[-116, 98, 12.6, 12.8]], walk: [[-114, -92, 1, 2.2], [-86, -80, 1, 2], [-46, -2.5, 1, 2.2], [19, 35, 1, 2.2], [66, 90, 1, 2.2], [-114, -88, -1, 2.2], [-79, -34, -1, 2.2], [54, 92, -1, 2.2]], posts: [-126, -120, 104, 112, 120],
    doors: [[-100, 7, 8.7, 13.2, [1, -1]], [-88, 5, 8.7, 13.2, [1]], [-76, 5, 8.7, 13.2, [-1]], [-67, 5, 8.7, 13.2, [-1]], [-40, 9, 8.7, 13.2, [1]], [-26, 7, 8.7, 13.2, [1]], [8, 16, 8.7, 13.4, [1]], [37.5, 4, 8.7, 13, [-1]], [42.4, 3, 8.7, 13, [-1]], [30, 8, 8.7, 13.2, [1]], [58, 8, 8.7, 13.2, [-1]], [76, 9, 8.7, 13.2, [1, -1]], [90, 7, 8.7, 13.2, [1, -1]]] });
  for (const x of [-129.8, 127]) g.box(x, 0, Z, 2, 21.6, 0.03, p.steel, p.roof); dash(y, -122, 124, 0, Z, 0.3, 7.2); two((s) => dash(y, -122, 118, s * 11.3, Z, 0.16, 9)); wires(y, [-116, -109.4, -102.8, -96.2, -89.6, -83, -76.4, -69.8, -48, -41.4, -30, -21, -12, -3], 12.6, Z);
  two((s) => { g.box(98, s * 5.2, Z, 52, 0.7, 0.03, p.dark, p.dark); g.box(98, s * 5.2, Z, 52, 0.12, 0.05, DK, DK); }); y.scuttles(-112, 116, 5.6, 8); y.scuttles(-100, 100, 2.8, 13);
  // The four gun houses fore and aft of the island stand on deck, the inner pair raised.
  y.aside(-13, () => { for (const [a, b] of [[33.4, 39.6], [-27.6, -21.4]] as const) y.house(oct(a, b, 2.6, 2.6, 0.6), Z, 18.75, { rail: 'none', ports: 3 });
    y.house(oct(-17.2, 32, 2.9, 2.9, 1.2, 1.8), Z, 19.4, { ports: 2.6 }); y.house(oct(-10.8, 30.6, 2.8, 2.7, 1, 1.6), 19.4, 22.4, { rail: 'solid', wall: 1.1, ports: 2.6 }); y.house(oct(-5.8, 25.2, 2.4, 2.4, 0.9), 22.4, 25.2, { ports: 2.6, rail: 'solid' });
    y.house(oval(8, 21.6, 2.9, 2.7, 2.6), 25.2, 27.8, { rail: 'solid', win: [[1.2, 120]] }); y.house(oct(9, 18.4, 2.3, 2.2, 0.8), 27.8, 29.6, { rail: 'solid', wall: 1, ports: 3 }); y.house(oct(-6, -1.4, 1.9, 1.9, 0.7), 25.2, 27.6, { rail: 'none', ports: 3 });
    y.stack({ x: 3.4, z0: 25.2, z1: 34, l: 3.5, w: 2.2, rake: 0.2, cap: 'flat', capH: 1.1, bands: [0.5], pipes: 2, square: 2.6 }); y.seat('mk37fd', 15.8, 0, 30.4, 1.5); y.seat('mk37fd', -3.8, 0, 28.4, 1.5, Math.PI); y.seat('mk51', 24, 1.6, 26.2, 0.4); y.seat('mk51', -5, -1.7, 26, 0.35, Math.PI);
    y.pole(10.4, 0, 29.6, 46, 0.42, 0.14); y.legs(10.4, 37.4, -2, 1.6, 29.6, 0.24); y.plat(oct(6.2, 14.2, 1.7, 1.7, 0.8), 37.4, { rail: 'open' }); y.pole(6.9, 0, 37.4, 38.6, 0.3, 0.3); y.fit('sk', 6.9, 0, 38.6); y.pole(13.4, 0, 37.4, 38.3, 0.25, 0.25); y.fit('sm', 13.4, 0, 38.3); y.fit('sg', 10.4, 0, 46); y.yard(10.4, 44.6, 3.2); y.fit('ye', 10.4, 1.6, 44.7); y.ensign(10.3, 35.6, 2.6);
    two((s) => { y.lamp(7.4, s * 2, 28.3, 0.35); y.rafts([-4, -1, 14, 17], 2.75, 20.2); }); });
  for (const x of [-92, -74, 88, 104]) whip(y, x, -1, rim(c, x) - 0.2, Z - 1, 7, 4); y.crane(-31, -16.6, 14.8, 5, -44, -17.6, 17.6); y.cables(118, 128, 1, 1.4, 0.8); y.anchor(124.6, 8.6, true, 1.1); return y;
}

function enterprise(c: ShipClass) {
  const { y, g, p, Z } = carrier(c, { paint: 'USA', fore: hex(0x55626f), roof: hex(0x5a6975), planks: hex(0x4f5d69), kind: K.FLIGHT, t: 1.1, gz: 14.8, shell: { side: hex(0x55646f), bottom: RED, margin: 0.3, flare: 2, full: 8, stem: [[-7.9, 6], [-5, 2.6], [0, 2.8], [12, 0]], stern: [[-7.9, 13], [-2, 4], [0, 1.6], [7.8, 0]] },
    box: [[-106, 88, 11.6, 11.8]], walk: [[-104, -96, 1, 1.8], [-76, -62, 1, 1.8], [-52, -24, 1, 2.6], [-20, 54, 1, 1.8], [62, 74, 1, 1.8], [-104, -96, -1, 1.8], [-76, -24, -1, 2.6], [36, 74, -1, 2.4]], posts: [-114, 94, 101, 108, 114],
    doors: [[-96, 7, 8, 13.4, [1, -1]], [-68, 7, 8, 13.4, [1, -1]], [-56, 5, 8, 13.4, [1, -1]], [-30, 7, 8, 13.4, [1]], [-18, 7, 8, 13.4, [1]], [6, 9, 8, 13.4, [1]], [-8.6, 2.6, 9.6, 12.6, [-1]], [-5.4, 2.6, 9.6, 12.6, [-1]], [4, 2.4, 9.6, 12.6, [-1]], [7, 2.4, 9.6, 12.6, [-1]], [13.6, 2.4, 9.6, 12.6, [-1]], [16.6, 2.4, 9.6, 12.6, [-1]], [43, 6, 8, 13.6, [1, -1]], [58, 6, 8, 13.6, [1, -1]], [70, 7, 8.2, 13.4, [1, -1]]] });
  for (const x of [-119.6, 118.6]) g.box(x, 0, Z, 2, 20.6, 0.03, p.steel, p.roof); dash(y, -112, 112, 0, Z, 0.3, 7.2); two((s) => dash(y, -110, 104, s * 10.2, Z, 0.16, 9)); wires(y, [-104, -98, -92, -86, -80, -74, -68, 74, 81, 88], 12, Z); two((s) => { g.box(92, s * 4.8, Z, 48, 0.6, 0.03, p.dark, p.dark); }); y.scuttles(-100, 108, 5, 7);
  y.aside(-13.6, () => {
    y.house(oct(-13, 38, 2.8, 2.8, 1.4, 1.8), Z, 19.3, { ports: 2.4 }); y.house(oct(-6.8, 33, 2.6, 2.6, 0.8, 1.4), 19.3, 22.4, { ports: 2.6 }); y.house(oct(-6.8, 11.8, 2.4, 2.4, 0.8), 22.4, 25.8, { ports: 3, rail: 'none' }); y.house(oval(11.8, 32, 2.6, 2.5, 2.6), 22.4, 25, { rail: 'solid', ports: 2.6 }); y.house(oval(12.4, 31, 2.9, 2.7, 2.6), 25, 27.6, { rail: 'solid', wall: 1.15, win: [[1.2, 115]] }); y.house(oct(22, 27.6, 1.9, 1.9, 0.7), 27.6, 28.8, { rail: 'none', plain: true });
    y.stack({ x: 4.4, z0: 25.8, z1: 32, l: 6.8, w: 2.3, cap: 'flat', capH: 1, bands: [0.4], pipes: 2, square: 2.8 }); y.seat('mk33', 24.8, 0, 29.4, 1.3); y.seat('mk33', -4.8, 0, 26.6, 1.2, Math.PI);
    y.pole(16.6, 0, 27.6, 40, 0.42, 0.16); y.legs(16.6, 33, -2.2, 1.7, 27.6, 0.26); y.house(oct(14.6, 19.4, 1.8, 1.8, 0.8), 33, 34.4, { rail: 'solid', wall: 0.9, plain: true }); y.yard(16.6, 38.6, 3.4); y.fit('cxam', 16.6, 0, 40); y.pole(-7.8, 0, 19.3, 33, 0.26, 0.12); y.yard(-7.8, 31, 2.4); y.fit('sg', -7.8, 0, 33); y.ensign(-7.8, 27.6, 2.4); y.plat(oct(1.6, 7.2, 3, 3, 1), 28.4, { rail: 'open', grate: true }); two((s) => y.lamp(4.4, s * 2.6, 28.9, 0.3)); y.rafts([-3, 0, 3, 14, 17], 2.65, 20.2);
  });
  // Boat crane abaft the island, boats in the bay below it.
  g.tube([-18.4, -14.9, 13], [-18.4, -14.9, 25.4], 0.5, 0.34, p.steel, 10); g.tube([-18.4, -14.9, 17.4], [-30, -15.2, 20.8], 0.26, 0.14, p.steel, 7); y.wire([-18.4, -14.9, 25.4], [-30, -15.2, 20.8], 0.05); y.plat(oct(-20, -16.8, 1, 1, 0.4).map(([a, b]): P2 => [a, b - 14.9]), 13, { rail: 'none' }); g.tube([-18.4, -11.6, 10.4], [-18.4, -14.6, 12.8], 0.4, 0.4, p.steel, 7); y.pane(-32, -11.75, 8, 18, 5, -Math.PI / 2, shade(p.steel, 0.4)); for (const x of [-37, -27]) y.craft(x, -12.6, 7.9, 9, 'cabin');
  y.cables(104, 116, 1, 1.4, 0.8); y.anchor(114, 8.4, true, 1); return y;
}

function illustrious(c: ShipClass) {
  const { y, g, p, Z } = carrier(c, { paint: 'Britain', fore: hex(0x565f62), roof: hex(0x5d6669), planks: hex(0x565f62), kind: K.DECK, t: 0.9, gz: 11.5, shell: { side: hex(0x747f84), bottom: RED, margin: 0.3, flare: 1.7, full: 7, stem: [[-8.5, 6], [-4, 3.4], [0, 4.6], [11.9, 0]], stern: [[-8.5, 12], [-2, 3], [0, 0.8], [11.9, 0]], belt: [-46, 42, 0.56, 3.6, 0.22] }, box: [],
    walk: [[-60, -50, 1, 1.4], [-41, 44, 1, 1.4], [55, 62, 1, 1.4], [-60, -26, -1, 1.4], [-20, 60, -1, 1.4]], posts: [], doors: [[38, 3, 5.6, 7.8, [1, -1]], [47, 5, 5.6, 7.8, [1, -1]], [57.6, 4, 5.6, 7.8, [1, -1]], [-6, 6, 4.8, 6.8, [1, -1]], [63, 3, 5.6, 7.8, [1, -1]]] });
  dash(y, -104, 100, 0, Z, 0.3, 7.2); two((s) => dash(y, -90, 82, s * 9.6, Z, 0.18, 8)); wires(y, [-100, -93, -86, -60, -53, -46, 20, 27], 11.6, Z); y.scuttles(-104, 100, 9.4, 4); y.scuttles(-96, 96, 3.9, 4.4, [[-48, 44]]); g.box(84, 0, Z, 40, 0.8, 0.03, p.dark, p.dark);
  // Boats lie in openings cut in the side, quarterdeck openings right aft.
  for (const [a, b, s] of [[-61, -51, -1], [-50, -40.5, -1], [-20.4, -10.4, -1], [-61, -51, 1], [-34, -24, 1], [-20, -10, 1]] as const) { const x = (a + b) / 2, q = y.skinAt(x, 8).y; y.pane(x, s * (q + 0.05), 6.3, b - a, 3.4, s * Math.PI / 2, shade(p.steel, 0.36)); y.craft(x, s * (q + 0.2), 6.6, b - a - 1.6, 'cover'); g.box(x, s * (q + 0.5), 6.2, b - a, 1.3, 0.2, p.steel, p.roof); }
  { const q = y.skinAt(-22.5, 6).y; g.tube([-22.5, -q - 0.5, 3], [-22.5, -q - 0.7, 11], 0.8, 0.6, p.steel, 10); g.tube([-22.9, -q - 0.7, 7], [-38, -q - 0.9, 10.6], 0.2, 0.14, p.steel, 6); g.tube([-22.9, -q - 0.7, 10.8], [-33, -q - 0.9, 11.2], 0.14, 0.12, p.steel, 6); g.box(-38, -q - 0.4, 10.2, 0.5, 1.2, 0.3, p.steel, p.steel); }
  y.aside(-13, () => {
    y.house(oct(-4.4, 35.4, 2.8, 2.8, 1.4), Z, 17.4, { ports: 2.8 }); y.house(oct(7.4, 35, 2.6, 2.6, 1), 17.4, 19.6, { ports: 2.6 }); y.house(oct(18, 34.8, 2.9, 2.7, 1, 1.4), 19.6, 22, { rail: 'solid', win: [[1.1, 60]] }); y.house(oct(26.6, 33.6, 2.2, 2, 0.8), 22, 24, { rail: 'solid', win: [[0.9, 95]] });
    y.stack({ x: 13.6, z0: 19.6, z1: 26.8, l: 4.7, w: 2.3, cap: 'flat', capH: 0.5, bands: [0.45], pipes: 1, square: 3.4 }); y.seat('t285', 28.6, 0, 25, 1.2); y.lamp(31.8, 0, 24.5, 0.4); y.lamp(5, 0, 18.4, 0.6);
    y.pole(22.8, 0, 22, 42.4, 0.5, 0.12); y.legs(22.8, 27.8, -2.6, 1.8, 22, 0.3); y.plat(oct(21.2, 24.6, 1.5, 1.5, 0.6), 27.8, { rail: 'open' }); y.g.cyl(22.8, 0, 29.4, 32.2, 1.55, 1.55, p.steel, p.roof, K.STEEL, 1, 16); y.fit('t279', 22.8, 0, 42.4); y.yard(22.8, 37.8, 3.6); y.yard(22.8, 33.6, 2.2); y.ensign(22.7, 34.8, 2.4); y.fit('hfdf', -3, 0, 17.4); y.rafts([20, 23, 26], 2.7, 20.3);
  });
  y.seat('t285', -51, -(rim(c, -51) + 0.7), 13.6, 0.9, -2.4); y.seat('t285', 52, rim(c, 52) + 0.7, 13.6, 0.9, 0.8); for (const [x, s] of [[-40, -1], [57, -1], [-40, 1], [57, 1]] as const) whip(y, x, s, rim(c, x) - 0.2, Z - 0.6, 9, 3); y.anchor(103, 8, true, 1); g.box(-113.4, 0, 9, 0.3, 10, 2, p.steel, p.steel); return y;
}

function shokaku(c: ShipClass) {
  const { y, g, p, Z } = carrier(c, { paint: 'Japan', fore: hex(0x5b6366), roof: hex(0x626a6c), planks: hex(0x978462), kind: K.TEAK, t: 0.9, gz: 12, shell: { side: hex(0x646c6f), bottom: hex(0x64302a), margin: 0.3, flare: 2.4, full: 8, stem: [[-8.9, 6.4], [-6, 2.6], [-3, 2.2], [0, 5], [5, 3], [10.6, 0]], stern: [[-8.9, 15], [-2, 5], [0, 2.4], [7.6, 0]] },
    box: [[-112, 82, 11.6, 11.8], [82, 100, 10, 6.8]], walk: [[-110, -79, 1, 1.5], [-51, -45, 1, 1.8], [9, 50, 1, 1.8], [64, 70, 1, 1.6], [84, 98, 1, 1.2], [-110, -98, -1, 1.5], [-65, -61, -1, 1.6], [-34, -16, -1, 1.8], [64, 70, -1, 1.6], [84, 98, -1, 1.2]], posts: [-122, -117, 105, 113], doors: [] });
  two((s) => { for (let x = -106; x < 80; x += 7.2) y.pane(x, s * (11.7 + 0.05), 8.6, 3.2, 1.7, s * Math.PI / 2, shade(p.steel, 0.42)); for (const x of [-119.5, -115]) y.craft(x, s * 6.6, 7.8, 8, 'cover'); }); y.scuttles(-112, 116, 5.4, 4); y.scuttles(-100, 100, 2.9, 5);
  // Steel ends: striped round-down aft, wind fan forward.
  const X0 = -124.8, X1 = 117.4, w = hex(0xc6c8c2), r = hex(0x97322c); for (let i = 0; i < 11; i++) g.box(X0 + 3, -10 + i * 2, Z, 5.4, 1, 0.03, w, i % 2 ? w : r, K.CANVAS); g.prism([[102.4, -9.6], [X1 - 0.1, -8.8], [X1 - 0.1, 8.8], [102.4, 9.6]], Z - 0.1, Z + 0.03, p.steel, p.roof); for (let i = -5; i <= 5; i++) g.tube([103.2, i * 1.5, Z + 0.05], [116.4, 0, Z + 0.05], 0.08, 0.05, w, 4, K.CANVAS, false); for (const yy of [-4.3, 0, 4.3]) dash(y, -114, 100, yy, Z, 0.2, 5, w);
  for (const x of [-72, -56, -49, -40, -8, 4, 16, 28, 54, 70, 80]) g.box(x, 0, Z, 0.14, rim(c, x) * 2 - 0.4, 0.03, p.dark, DK); wires(y, [-112, -104, -96, -72.6, -64, -56.6, -40.6, -34], 11, Z); for (const x of [58, 63]) g.box(x, 0, Z, 0.25, 18, 0.12, p.steel, p.roof);
  // Island: narrow, half outboard, on its own sponson.
  g.prism(oct(29, 47, 2.6, 2.6, 2).map(([a, b]): P2 => [a, b - 13.8]), 11.2, Z, p.steel, p.roof, K.DECK); g.prism(oct(33, 43, 0.8, 0.8, 0.4).map(([a, b]): P2 => [a, b - 12.2]), 7.8, 11.2, p.steel, p.roof, K.STEEL, oct(29, 47, 2.6, 2.6, 2).map(([a, b]): P2 => [a, b - 13.8]));
  y.aside(-13.9, () => {
    y.house(oval(30.6, 45, 2.1, 2.1, 2.4, 1), Z, 17.2, { ports: 2.4 }); y.house(oval(31.6, 44.6, 2, 2, 2.2, 1), 17.2, 19.6, { rail: 'solid', wall: 1, ports: 2.4 }); y.house(oval(33.4, 44.2, 2.3, 2.2, 2.2, 1), 19.6, 22, { rail: 'solid', wall: 1, win: [[1.1, 125]] }); y.house(oct(34.6, 40.4, 1.7, 1.7, 0.7), 22, 22.8, { rail: 'none', plain: true });
    y.seat('t94', 37.6, 0, 23, 1.3); y.fit('t21', 37.6, 0, 26.3); y.seat('jprange3', 42, 0, 22.7, 0.5); y.pole(31.4, 0, 17.2, 35, 0.3, 0.1); y.legs(31.4, 26, -1.2, 1.3, 14.3, 0.2); y.yard(31.4, 29, 3.4); y.yard(31.4, 32.4, 2); y.lamp(33, 0, 20.2, 0.45); y.fit('hfdf', 45.8, 0, 14.3);
  });
  // Two funnels curve out and down below the flight deck.
  for (const x of [-5.4, 6.2]) { const q: V3[] = [[x, -11.6, 10.4], [x, -15, 12.1], [x - 0.4, -18, 11.7], [x - 0.9, -20.2, 9.6]]; for (let i = 0; i < 3; i++) g.tube(q[i], q[i + 1], 2.35, 2.3, i === 2 ? hex(0x1c1d1f) : p.steel, 18, K.STEEL); g.tube(q[3], [x - 0.95, -20.3, 9.5], 2, 2, hex(0x0b0b0c), 18, K.DARK); for (const k of [-1.6, 1.6]) g.tube([x + k, -11.5, 8], [x + k, -16.4, 10.2], 0.2, 0.2, p.steel, 6); }
  for (const [x, s] of [[-78, 1], [-47.7, 1], [-66, -1], [-34, -1]] as const) whip(y, x, s, rim(c, x) - 0.2, Z - 0.7, 11, 1.2); two((s) => { g.box(104.6, s * 9.9, 13.5, 1, 1.4, 0.3, p.steel, p.roof); }); y.cables(114, 123, 1, 1.3, 0.8); y.anchor(119, 7.6, true, 1.1); y.ensign(X0 + 1, 16.2, 2.2, 1.4); g.tube([X0 + 1, 0, Z], [X0 + 1, 0, 17.2], 0.09, 0.06, p.steel, 5); return y;
}

const e = (f: Entry['f'], paint: string, funnels: V3[]): Entry => ({ f, paint, funnels });
export const REFIT_CV: Record<string, Entry> = { essex: e(essex, 'USA', [[3.2, -13, 34]]), enterprise: e(enterprise, 'USA', [[4.4, -13.6, 32]]), illustrious: e(illustrious, 'Britain', [[13.6, -13, 26.8]]), shokaku: e(shokaku, 'Japan', [[-6.3, -20.5, 9.4], [5.3, -20.5, 9.4]]) };
