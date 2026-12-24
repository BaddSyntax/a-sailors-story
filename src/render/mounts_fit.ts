import { Geo } from './geo.ts';
import type { MountModel, Paint } from './mounts.ts';
import { ringBase } from './mountkit.ts';

/** Changes of size against the first drawing, from the reference sheets: base length and width, base height, gun length, gun thickness across, and a round plinth [radius, height]. */
export interface Fit { b?: number; z?: number; l?: number; t?: number; pl?: [number, number] }
const scaled = (s: Geo, x: number, y: number, z: number, up = 0): Geo => { const g = new Geo(); g.c = s.c; g.k = s.k; g.movers = s.movers; for (let i = 0; i < s.p.length; i += 3) { g.p.push(s.p[i] * x, s.p[i + 1] * y, s.p[i + 2] * z + up); const a = s.n[i] / x, b = s.n[i + 1] / y, c = s.n[i + 2] / z, l = Math.hypot(a, b, c) || 1; g.n.push(a / l, b / l, c / l); } return g; };
export function fit(p: Paint, m: MountModel, f: Fit): MountModel {
  const b = f.b ?? 1, z = f.z ?? 1, l = f.l ?? 1, t = f.t ?? 1, up = f.pl?.[1] ?? 0, base = scaled(m.base, b, b, z, up); if (f.pl) ringBase(base, p, f.pl[0], up, 26);
  return { ...m, base, barrel: m.barrel && scaled(m.barrel, l, t, t), ys: m.ys.map((y) => y * b), tx: m.tx * b, tz: m.tz * z + up, muzzle: m.muzzle * l };
}
export const FIT: Record<string, Fit> = {
  us5_38o: { b: 1.15, z: 1.3, l: 1.25, pl: [2.05, 0.45] }, us5_25: { z: 1.22, l: 1.06 }, us3_50: { z: 1.22, l: 0.88 }, us3_50t: { b: 1.1, z: 1.18, l: 1.25 }, us3_50rf: { z: 1.2, l: 1.15 }, us40q: { z: 1.22 }, us40t: { z: 1.22 }, us76_62: { b: 1.05, z: 1.3, l: 1.12 }, us20: { l: 1.12 }, us20t: { l: 1.12 }, us25: { b: 1.15, z: 1.3, l: 1.25, t: 1.1 },
  uk47_40: { b: 1.08, z: 1.25, l: 1.1 }, uk4_45h: { l: 0.9 }, uk4_50: { l: 0.87 }, uk40x: { b: 1.08, z: 1.22, l: 1.18 }, uk40h: { b: 1.15, z: 1.35, l: 1.35 }, uk40s: { b: 1.1, z: 1.18, l: 1.22 }, ukpom: { b: 1.12, z: 1.14, l: 1.25 }, ukpom4: { b: 1.25, z: 1.25, l: 1.3 }, uk20b: { b: 1.15, z: 1.1, l: 1.5 }, uk05q: { b: 1.4, z: 1.3, l: 1.5, t: 1.25 },
  de37: { b: 0.95, z: 1.12, l: 0.8 }, de37s: { z: 1.22 }, de20: { b: 1.1, z: 1.06, l: 1.2 }, de20q: { b: 1.3, z: 1.06, l: 1.25 }, de27: { b: 1.2, z: 1.35, l: 1.45, t: 1.15 },
  jp25t: { b: 1.12, z: 1.08, l: 1.3 }, jp25tr: { b: 1.12, z: 1.08, l: 1.3 }, jp13t: { b: 1.2, l: 1.5 },
  se40_70: { z: 1.32 }, oe35t: { b: 1.12, z: 1.2, l: 1.15 }, se57: { z: 1.15 }, goalkeeper: { z: 1.18, l: 0.82 }, cn730: { b: 0.9, z: 1.18, l: 0.84 }, cn1130: { b: 0.95, z: 1.13, l: 0.88 }, phalanx: { l: 1.0 }, meroka: { b: 1.08, z: 1.33 }, ru30t: { z: 1.24, l: 0.86 }, ak630: { b: 1.05, z: 1.25, l: 1.05 }, ak306: { b: 0.95, z: 1.17, l: 0.95 }, palma: { b: 1.1, z: 1.55, l: 1.05, t: 1.15 }, cn37t: { b: 1.15, z: 1.25, l: 1.12 }, cn37a: { b: 0.9, z: 1.18, l: 0.7 }, ru45_85q: { z: 1.4 },
  ram: { z: 1.2 }, hhq10: { b: 1.2, z: 1.35, l: 1.2, t: 1.2 }, sadral: { z: 1.2 }, seacat: { b: 1.15, z: 1.55 }, seawolf: { b: 1.2, z: 1.5, t: 1.1 }, san4: { z: 1.45 }, san1: { z: 1.3 }, hhq61: { z: 1.35 }, san7: { z: 1.13 }, hy2t: { b: 1.15, z: 1.4, l: 1.18, t: 1.1 }, hy2: { b: 1.15, z: 1.4, l: 1.18, t: 1.1 }, ikara: { b: 1.1, z: 1.25 }, tasm: { b: 1.13, z: 1.4, l: 1.13, t: 1.15 }, ssn2: { z: 1.2 }, squid: { b: 1.45, z: 1.08 }, limbo: { b: 1.2 }, ukup: { b: 1.15, z: 1.25, l: 1.25, t: 1.15 }, uk3ha: { l: 1.35 }, uk40staag: { b: 1.2, z: 1.1, l: 1.45 }, uk40bof: { b: 1.1, z: 0.9, l: 1.2 }, oe35m: { b: 1.08, z: 1.18, l: 1.12 }, us8_71: { z: 1.25, l: 1.08 }, cn25t: { z: 1.3 }, seakiller: { z: 1.25 }, gabriel: { b: 1.12 },
};
