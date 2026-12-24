import { bank } from './mounts_asw.ts';
import { shade } from './geo.ts';
import { MEDIUM, open } from './mounts_medium.ts';
import { port, round, table } from './mounts_plan.ts';
import type { MountModel, Paint } from './mounts.ts';
import { stack } from './mountkit.ts';

/** A gun on a turntable under a low dome that covers the breech and the crew. */
function domed(p: Paint, r: number, cal: number, l: number): MountModel { const m = table(p, { r, cal, l }), h = m.tz + cal * 1.7, at = (k: number): [number, number][] => Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return [Math.cos(a) * r * 0.92 * k, Math.sin(a) * r * 0.92 * k]; }); stack(m.base, [[0.2, at(1)], [h * 0.55, at(0.98)], [h * 0.85, at(0.8)], [h, at(0.45)]], shade(p.steel, 0.96), p.roof); return m; }
/* Mounts for the weapons in sim/weapons_france.ts. */
const FRANCE: Record<string, (p: Paint) => MountModel> = {
  fr194sbc: (p) => port(p, 0.194, 1.8, 0.32), fr164_19c: (p) => port(p, 0.165, 1.9, 0.3), fr194_20c: (p) => port(p, 0.194, 2.1, 0.34), fr240_19c: (p) => port(p, 0.24, 2.3, 0.42), fr274_18c: (p) => port(p, 0.274, 2.4, 0.48), fr340_21c: (p) => port(p, 0.34, 2.9, 0.56), fr164_28c: (p) => port(p, 0.165, 3, 0.22), fr138_21c: (p) => port(p, 0.139, 2.2, 0.21),
  fr194_20: (p) => open(p, { cal: 0.194, l: 3, tz: 1.3, r: 1, rec: 'under', tray: false }), fr240_19: (p) => table(p, { r: 2.5, cal: 0.24, l: 3.6 }), fr274_18: (p) => table(p, { r: 2.8, cal: 0.274, l: 3.9 }),
  fr274_28: (p) => round(p, { f: 3, b: 3, w: 3, h: 2.2, cal: 0.274, l: 4.4, gap: 0, n: 1, q: 2 }), fr274_20t: (p) => round(p, { f: 4.8, b: 4.8, w: 4.8, h: 2.7, cal: 0.274, l: 1.6, gap: 2.3, q: 2 }), fr240_19t: (p) => round(p, { f: 4, b: 4, w: 4, h: 2.4, cal: 0.24, l: 1.4, gap: 2, q: 2 }),
  fr240_28: (p) => domed(p, 2.7, 0.24, 5.4), fr340_21: (p) => domed(p, 3.7, 0.34, 5.8), fr340_28: (p) => domed(p, 4, 0.34, 7.6), fr370_28: (p) => domed(p, 4.3, 0.37, 8.2), fr420_22: (p) => domed(p, 4.6, 0.42, 7.4),
  fr164_28: (p) => open(p, { cal: 0.165, l: 3.8, tz: 1.3, r: 1, rec: 'under', sh: { x: 0.9, w: 1.2, h: 2, d: 0.9, lean: 0.15 } }), fr138_21: (p) => open(p, { cal: 0.139, l: 2.4, tz: 1.2, r: 0.8, rec: 'under', tray: false }), fr138_30: (p) => open(p, { cal: 0.139, l: 3.5, tz: 1.3, r: 0.9, rec: 'under', sh: { x: 0.85, w: 1.1, h: 2, d: 0.8, lean: 0.15 } }),
  fr138_45o: (p) => open(p, { cal: 0.139, l: 5.2, tz: 1.35, r: 1, rec: 'under', sh: { x: 1, w: 1.25, h: 2.2, d: 1.3, lean: 0.2 } }), fr100_26: (p) => open(p, { cal: 0.1, l: 2.2, tz: 1.2, r: 0.7, rec: 'under', tray: false }), fr90_24: (p) => open(p, { cal: 0.09, l: 1.9, tz: 1.2, r: 0.6, rec: 'under', tray: false }), fr65_50: (p) => open(p, { cal: 0.065, l: 2.7, tz: 1.3, r: 0.5, rec: 'under', tray: false }),
  fr45s: (p) => MEDIUM.uk18s(p), fr45d: (p) => bank(p, { n: 2, l: 6.4, r: 0.25, ring: 0.9 }),
  fr100_45c: (p) => port(p, 0.1, 2.7, 0.15),
};
Object.assign(MEDIUM, FRANCE);
