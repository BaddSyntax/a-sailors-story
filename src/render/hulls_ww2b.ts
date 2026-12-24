import { K, hex, shade } from './geo.ts';
import type { ShipClass } from '../sim/ships.ts';
import { GLASS, boats, bridge, finish, lay, quad, rafts, two, vents } from './kit.ts';
import type { Entry } from './kit.ts';
import type { Yard } from './yard.ts';

const USN = hex(0x5e6d7c), USDECK = hex(0x46545f), KM = hex(0x8d9496), RN = hex(0x737f84), IJN = hex(0x62696c);
const box = (y: Yard, x: number, yy: number, z: number, l: number, w: number, h: number) => y.g.box(x, yy, z, l, w, h, y.p.steel, shade(y.p.roof, 1.1));
/** Radar aerial: a mattress of rods on the mast. */
export const mattress = (y: Yard, x: number, z: number, w: number, h: number) => { y.turn('search', x, 0, z, w, () => { const g = y.g, c = shade(y.p.steel, 0.8); g.box(x, 0, z, 0.12, w, 0.1, c, c); g.box(x, 0, z + h, 0.12, w, 0.1, c, c); for (let i = 0; i <= 6; i++) g.box(x, -w / 2 + (w * i) / 6, z, 0.1, 0.1, h, c, c); g.box(x + 0.1, 0, z, 0.04, w, h, shade(c, 0.8), c, K.GRATE); }); };
/** Mk 37 director with its radar. */
export const mk37 = (y: Yard, x: number, z: number, up = 1.6) => { const p = y.p; y.g.cyl(x, 0, z, z + up, 1.5, 1.5, p.steel, p.roof); y.turn('track', x, 0, z + up, 2, () => { const g = y.g; g.box(x, 0, z + up, 3.2, 3.4, 2, p.steel, shade(p.roof, 1.1)); g.tube([x - 0.3, -2.7, z + up + 1.2], [x - 0.3, 2.7, z + up + 1.2], 0.25, 0.25, p.steel, 7); g.box(x + 0.5, 0, z + up + 2.1, 0.35, 2.6, 1.3, shade(p.steel, 0.8), p.roof, K.GRATE); }); };
export const mk34 = (y: Yard, x: number, z: number, up: number) => { const p = y.p; y.g.cyl(x, 0, z, z + up, 1.3, 1.2, p.steel, p.roof); y.turn('track', x, 0, z + up, 2, () => { const g = y.g; g.box(x, 0, z + up, 2.6, 2.8, 1.7, p.steel, p.roof); g.tube([x, -3.4, z + up + 0.8], [x, 3.4, z + up + 0.8], 0.3, 0.3, p.steel, 7); g.box(x + 0.4, 0, z + up + 1.7, 0.6, 3.2, 0.7, shade(p.steel, 0.85), p.roof, K.GRATE); }); };
function planes(y: Yard, x: number, z: number, w: number, crane: number) { two((s) => { y.catapult(x, s * w, z + 1, 18, s > 0 ? 0.08 : -0.08); }); y.crane(crane, 0, z, 6, crane - 8, 3, z + 9); }

export function cruiserUS(c: ShipClass, o: { b0: number; b1: number; f: number[]; aft: number; w: number; hi: number; low?: boolean }) {
  const { y, g, d } = lay(c, { paint: 'USA', side: USN, deck: USDECK, kind: K.DECK, rake: [4, 3] }), z = d(0), w = o.w;
  y.tier(o.aft - 8, o.b1 + 3, w * 0.86, w * 0.7, z, z + 2.5, { ch: 2 }); y.tier(o.b0 - 4, o.b1 + 2, w * 0.66, w * 0.5, z + 2.5, z + 5.1, { ch: 1.6 }); const t = bridge(y, o.b0, o.b1 - 1, w * 0.46, z + 5.1, 2, 2.5); mk34(y, o.b0 + 4, t, 2.2); mk37(y, o.b1 - 3.4, t - 2.5, 0.8);
  y.mast(o.b0 + 0.6, t, 39, [[33, 3.2]], 1.8); mattress(y, o.b0 + 0.6, 34.6, 4.4, 1.9); for (const x of o.f) { y.tier(x - 3.4, x + 3.4, w * 0.42, w * 0.42, z + 2.5, z + 5, { ch: 1 }); y.funnel(x, z + 4.8, o.hi, 2.5, 1.7, 0.4, 1.1); two((s) => y.light(x - 4.4, s * 2.6, z + 6.4)); }
  y.tier(o.aft - 5, o.aft + 6, w * 0.44, w * 0.44, z + 2.5, z + 5, { ch: 1.1 }); mk34(y, o.aft + 1, z + 5, 1.6); mk37(y, o.aft - 3.2, z + 5, 0.2); y.mast(o.aft + 5, z + 5, 34, [[28, 2.6]], 0); g.box(o.f[1] - 6, 0, z + 2.5, 2.4, w * 0.6, 1.4, y.p.steel, y.p.roof); vents(y, [o.f[0] - 4.8], 2.8, z + 2.5);
  rafts(y, [o.b1 + 6, -c.L * 0.33], w * 0.7, z + 0.1); boats(y, [o.f[1] - 3], w * 0.72, z + 2.5, 8); if (!o.low) planes(y, -c.L * 0.42, d(-c.L * 0.42), w * 0.55, -c.L * 0.47); else { two((s) => { y.catapult(-9, s * 5.4, z + 3.2, 17, s * 0.3); }); y.tier(-26, -18, 6.4, 6.4, z, z + 6, { ch: 0.8 }); y.crane(-15, 0, z + 2.4, 7, -9, 6, z + 11); }
  return finish(y, [o.aft + 4.4, 30, 2.6], { water: c.L * 0.36 });
}
const baltimore = (c: ShipClass) => cruiserUS(c, { b0: 14, b1: 29, f: [9, -6], aft: -28, w: 9.8, hi: 24 }), cleveland = (c: ShipClass) => cruiserUS(c, { b0: 11, b1: 27, f: [7.5, -6.5], aft: -20, w: 9, hi: 23 });
export const HULLS_WW2B: Record<string, Entry> = {
};
