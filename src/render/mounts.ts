import { Geo, K, hex, shade } from './geo.ts';
import type { P2, V3 } from './geo.ts';
import { modernMount } from './mounts_mod.ts';
import { plain } from './mounts_extra.ts';
import { LIGHT } from './mounts_light.ts';
import { HOUSES, ags } from './mounts_house.ts';
import { MODERN } from './mounts_modern.ts';
import { RAILS } from './mounts_rails.ts';
import { FIT, fit } from './mounts_fit.ts';
import { TURRETS } from './mounts_turret.ts';
import { MEDIUM } from './mounts_medium.ts';
import { VLS } from './mounts_vls.ts';
import { MSL } from './mounts_msl.ts';
import { ASW } from './mounts_asw.ts';
import { CELLS, partOf } from '../sim/cells.ts';
import { SHEETS } from './mounts_sheets.ts';
import { open } from './opening.ts';
import { elevLimits } from '../sim/elevation.ts';

/** A weapon mount: `base` trains, `barrel` also elevates about its trunnion. All face +x. */
export interface Door { g: Geo; x: number; y: number; z: number; /** nose down, rad */ pitch: number; turn: number; /** 'deck': stands still while the gun trains, and opens only while the barrel passes. 'house': turns with it and stays open while it is up */ on: 'deck' | 'house' }
/** How far a gun that folds away has risen, 0 to 1: `off` is how far it is trained from its rest, rad. */
export const risen = (elev: number, recoil: number, off: number) => Math.max(0, Math.min(1, Math.max(elev / 8, recoil * 6, Math.abs(off) / 0.06)));
/** How far one of its doors is open then. */
export const ajar = (d: Door, k: number) => (d.on === 'house' ? k : Math.min(1, 5 * Math.min(k, 1 - k)));
/** A door as it stands when open, for a mount shown by itself. */
export function swung(d: Door): Geo { const g = new Geo(), c = Math.cos(d.turn), n = Math.sin(d.turn); g.c = d.g.c; g.k = d.g.k; for (const [a, b] of [[d.g.p, g.p], [d.g.n, g.n]]) for (let i = 0; i < a.length; i += 3) b.push(a[i], a[i + 1] * c - a[i + 2] * n, a[i + 1] * n + a[i + 2] * c); return g; }
export interface MountModel { base: Geo; barrel: Geo | null; ys: number[]; tx: number; tz: number; muzzle: number; /** only a stand-in block, no drawing of its own */ plain?: boolean; /** nothing runs back when it fires */ rigid?: boolean; /** the barrel is the round itself, lying open on its rail: gone once it is fired, until the next is brought up. How far it points up there, rad */ round?: number; /** vertical launch tubes, and the hatch that covers each; the hatch turns about its forward edge */ /** doors that shut over the gun when it lies at rest: hinge, and how far each swings about the line of the barrel, rad */ doors?: Door[]; /** how far the trunnions sink when the barrel is folded away, m */ down?: number; cells?: P2[]; lid?: Geo; hinge?: number; lidZ?: number }
export interface Paint { steel: V3; roof: V3; dark: V3 }
export const PAINT: Record<string, Paint> = {
  USA: { steel: hex(0x8592a0), roof: hex(0x748190), dark: hex(0x1d2024) },
  Germany: { steel: hex(0xa3a9aa), roof: hex(0x82898c), dark: hex(0x1b1d1f) },
  Britain: { steel: hex(0x8a9498), roof: hex(0x757f84), dark: hex(0x1b1e20) },
  Japan: { steel: hex(0x747b7e), roof: hex(0x646b6e), dark: hex(0x191b1c) },
  rn80: { steel: hex(0x8f999d), roof: hex(0x5f696b), dark: hex(0x1a1c1e) },
  SB: { steel: hex(0xb3b8b6), roof: hex(0x9aa09f), dark: hex(0x1d1f20) },
  HSF: { steel: hex(0x9aa1a2), roof: hex(0x767d80), dark: hex(0x1b1d1f) },
  merch: { steel: hex(0x808a8d), roof: hex(0x6c7678), dark: hex(0x1c1e1f) },
  merchJ: { steel: hex(0x737877), roof: hex(0x626766), dark: hex(0x1a1b1b) },
  pt: { steel: hex(0x5d6c52), roof: hex(0x55634b), dark: hex(0x181b17) },
  ussub: { steel: hex(0x5f6a71), roof: hex(0x3f464b), dark: hex(0x15171a) },
  usn80: { steel: hex(0x98a1a6), roof: hex(0x5d666c), dark: hex(0x1a1c1e) },
  bund: { steel: hex(0x8e979a), roof: hex(0x5c656a), dark: hex(0x1a1c1e) },
  plan: { steel: hex(0xa3abae), roof: hex(0x59636a), dark: hex(0x1a1c1e) },
  ssn: { steel: hex(0x2b2f33), roof: hex(0x24282b), dark: hex(0x0e1011) },
  ussr: { steel: hex(0x9aa9b1), roof: hex(0x77868e), dark: hex(0x1a1d1f) },
  ussrsub: { steel: hex(0x30363a), roof: hex(0x292e31), dark: hex(0x101213) },
  uboat: { steel: hex(0x868f93), roof: hex(0x6c7478), dark: hex(0x191b1d) },
};

export function barrel(len: number, r0: number, r1: number, col: V3, bag = 0, brake = false) {
  const g = new Geo(), dark = hex(0x16181a);
  if (bag) g.tube([-0.3, 0, 0], [bag, 0, 0], r0 * 1.75, r0 * 1.25, hex(0x3a3631), 10, K.CANVAS);
  g.tube([0, 0, 0], [len * 0.42, 0, 0], r0, r0 * 0.86, col, 10, K.STEEL, false); g.tube([len * 0.42, 0, 0], [len, 0, 0], r0 * 0.76, r1, col, 10);
  g.tube([len - r1 * 1.6, 0, 0], [len, 0, 0], r1 * 1.12, r1 * 1.12, brake ? dark : shade(col, 0.85), 10); g.tube([len, 0, 0], [len + 0.02, 0, 0], r1 * 0.66, r1 * 0.66, dark, 8, K.DARK);
  return g;
}

const cache = new Map<string, MountModel>();
export function mountModel(id: string, nation: string): MountModel {
  // One launcher drawn once, whoever's missiles are in which cells: the part with the first cell brings the frame.
  const q = partOf(id); if (q) { const m = mountModel(q.old, nation); return { ...m, base: q.a ? new Geo() : m.base, cells: CELLS[id] }; }
  const key = id + nation; let m = cache.get(key); if (m) { cache.delete(key); cache.set(key, m); return m; } if (cache.size > 160) cache.delete(cache.keys().next().value!); const p = PAINT[nation] ?? PAINT.USA;
  m = (SHEETS[id] ?? MODERN[id] ?? RAILS[id] ?? LIGHT[id] ?? HOUSES[id] ?? TURRETS[id] ?? MEDIUM[id] ?? VLS[id] ?? MSL[id] ?? ASW[id])?.(p) ?? modernMount(id, p) ?? { ...plain(id, p), plain: true }; if (FIT[id] && !m.plain) m = fit(p, m, FIT[id]); if (m.barrel) m = open(m, ...elevLimits(id)); if (id === 'us155') m = ags(p, m); cache.set(key, m); return m;
}
