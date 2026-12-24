import { K, hex, shade } from './geo.ts';
import type { Geo, P2, V3 } from './geo.ts';
import { PAINT } from './mounts.ts';
import type { Paint } from './mounts.ts';
import type { ShipClass } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { Yard, mountsBase } from './yard.ts';

/* Shared parts for ships drawn from the kit: the same hull, turret and fitting code as the hand-built ones,
   with the repeated work (barbettes, chains, breakwater, deck fittings, colours) done from the class data. */
export type Entry = { f: (c: ShipClass) => Yard; paint: string; funnels: V3[]; /** paint of the guns let into the side, where it differs */ side?: string };
export const BOOT = hex(0x1b1d1f), RED = hex(0x6a3029), WHITE = hex(0xc3c7c5), DK = hex(0x17191b), GLASS = hex(0x27343b), TEAK = hex(0x8f7f69), GREY = hex(0x6d767a), LINO = hex(0x5a4338);
export const two = (f: (s: number) => void) => { f(1); f(-1); };
export interface Lay { paint: string; /** hull side */ side: V3; deck?: V3; kind?: number; boot?: V3; red?: V3; margin?: number; rake?: [number, number]; flare?: number }
export function lay(c: ShipClass, o: Lay): { y: Yard; g: Geo; p: Paint; d: (x: number) => number } {
  const p = PAINT[o.paint], wood = c.type === 'BB' || c.type === 'CA', y = new Yard(c, p, o.deck ?? (wood ? TEAK : shade(p.roof, 0.9)), o.kind ?? (wood && !o.deck ? K.TEAK : K.DECK)), L = c.L;
  y.hull(o.side, o.boot ?? BOOT, o.red ?? RED, o.margin ?? (wood ? 0.6 : 0.3), o.rake?.[0] ?? L * 0.02, o.rake?.[1] ?? L * 0.01, o.flare ?? 1); y.rails(-L * 0.485, L * 0.485, L > 150 ? 2.6 : 2.1);
  mountsBase(y, (w) => { const k = WEAPONS[w]; return k.kind === 'gun' && k.cal > 150 && k.barrels > 1 && !w.endsWith('c') ? -k.size * 0.62 : k.kind === 'gun' && k.cal < 60 && k.barrels > 1 ? (c.year > 1955 ? -k.size * 0.6 : k.size * 0.95) : k.kind === 'gun' && k.cal > 90 && !w.endsWith('c') ? -k.size * 0.42 : 0; });
  return { y, g: y.g, p, d: (x) => y.z(x) };
}
/** Bridge block: decks stacked on `z`, each narrower than the last, with a windowed top. */
export function bridge(y: Yard, x0: number, x1: number, w: number, z: number, n: number, h = 2.7, open = true) {
  const g = y.g; for (let i = 0; i < n; i++) { const a = x0 + i * 0.7, b = x1 - i * 0.9, k = w * (1 - i * 0.13); y.tier(a, b, k, k * 0.82, z + i * h, z + (i + 1) * h, { ch: Math.min(1.6, k * 0.4) }); if (i) { g.box(b + 0.03, 0, z + i * h + 1.3, 0.07, k * 1.3, 0.75, GLASS, GLASS, K.DARK); two((s) => g.box((a + b) / 2, s * (k * 0.91 + 0.04), z + i * h + 1.3, (b - a) * 0.45, 0.07, 0.6, GLASS, GLASS, K.DARK)); } }
  const t = z + n * h, a = x0 + n * 0.7, b = x1 - n * 0.9, k = w * (1 - n * 0.13); if (open) y.coam([[a, -k], [b, -k * 0.7], [b, k * 0.7], [a, k]], t, 1.1); return t;
}
/** Boats in a row on both sides. */
export const boats = (y: Yard, xs: number[], yy: number, z: number, l = 9) => { for (const x of xs) two((s) => { y.boat(x, s * yy, z + 0.3, l, l * 0.27); two((q) => y.g.tube([x + q * l * 0.32, s * (yy - 1.1), z], [x + q * l * 0.32, s * yy, z + 2.7], 0.13, 0.1, y.p.steel, 5)); }); };
export const vents = (y: Yard, xs: number[], yy: number, z: number, r = 0.55) => { for (const x of xs) two((s) => { y.g.cyl(x, s * yy, z, z + 2.1, r, r, y.p.steel, null); y.g.tube([x - r * 0.4, s * yy, z + 2.3], [x + r * 1.4, s * yy, z + 2.5], r * 1.1, r * 1.35, y.p.steel, 9); y.g.tube([x + r * 1.39, s * yy, z + 2.5], [x + r * 1.42, s * yy, z + 2.5], r * 1.15, r * 1.15, DK, 9, K.DARK); }); };
export const rafts = (y: Yard, xs: number[], yy: number, z: number) => { for (const x of xs) two((s) => y.raft(x, s * yy, z)); };
/** Anchors, breakwater, deck fittings and ensign. */
export function finish(y: Yard, flag: [number, number, number], o: { water?: number; keep?: [number, number, number][]; n?: number } = {}) {
  const c = y.c, L = c.L, big = L > 130, x0 = L * (big ? 0.38 : 0.39), x1 = L * (big ? 0.455 : 0.45); y.anchors(x0, x1, Math.min(1.7, y.hb(x0) * 0.25), Math.max(0.5, y.hb(x1) * 0.7), big ? 0.9 : 0.55);
  if (o.water) y.breakwater(o.water, Math.min(6, y.hb(o.water) * 0.8), big ? 1.2 : 0.7);
  const keep: [number, number, number][] = [...(o.keep ?? []), [L * 0.42, 0, L * 0.05]]; for (const m of c.mounts) if (m.z > 0) keep.push([m.x, m.y, WEAPONS[m.w].size * 1.25 + 1]);
  const [a, b, w] = c.superstr; for (let x = a; x <= b; x += Math.max(3, w * 0.7)) keep.push([x, 0, Math.max(w * 1.25, y.hb(x) * 0.86)]);
  y.clutter(-L * 0.48, L * 0.48, o.n ?? Math.round(L / 2.6), keep); y.flag(c.nation, ...flag); return y;
}
export const quad = (x: number, yy: number, a: number, b: number): P2[] => [[x - a, yy - b], [x + a, yy - b], [x + a, yy + b], [x - a, yy + b]];
