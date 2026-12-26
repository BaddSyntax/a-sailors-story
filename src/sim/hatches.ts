import { SLBM_X } from '#extra/data.ts';
import type { MountDef, ShipClass } from './shipdef.ts';
import type { Missile } from './weapons.ts';
import { WEAPONS } from './weapons.ts';

/* Missile hatches of submarines: where each one is, so that the right cover opens and the missile leaves through it. */
export interface Hat { /** middle of the hatch, m */ x: number; y: number; /** radius, or half the width of an oblong cover */ r: number; /** half the length of an oblong cover */ l?: number; /** slope of the tube above the level, rad; upright without it */ lean?: number; /** shape of the cover over a round tube: 'd' round with a square hinge side, 'q' square with rounded corners; round without it */ cut?: 'd' | 'q' }
export const pairs = (xs: number[], y: number, r: number, l?: number, lean?: number): Hat[] => xs.flatMap((x) => [1, -1].map((s) => ({ x, y: s * y, r, ...(l ? { l } : {}), ...(lean ? { lean } : {}) })));
/** Boats that are drawn by hand; the others have them in their plans. */
const HATS: Record<string, Record<string, Hat[]>> = {
  losangeles: { tasmcap: Array.from({ length: 12 }, (_, i) => ({ x: 42 + Math.floor(i / 4) * 1.25, y: ((i % 4) - 1.5) * 1.12, r: 0.43 })) },
  virginia: { mst: Array.from({ length: 12 }, (_, i) => ({ x: 34.6 + (i % 6) * 1.2, y: i < 6 ? 0.58 : -0.58, r: 0.43 })) },
  severodvinsk: { oniks: pairs([-1.6, -5.9], 2.2, 1.28), kalibr: pairs([-10.2, -14.5], 2.2, 1.28) },
  charlie: { ssn7: pairs([37.2, 33.8, 30.35, 26.9], 2.8, 1.5, 1.6, 0.56) },
  kentucky56: { polarisa1: pairs(Array.from({ length: 8 }, (_, i) => +(-97.6 - i * 3.5).toFixed(1)), 2.4, 1.2).map((h) => ({ ...h, cut: 'd' as const })) },
  /* twelve in the deck ahead of the island, where the run to the ski jump begins to rise */ kuznetsov: { ssn19: pairs([81.5, 86.4, 91.3, 96.2, 101.1, 106], 1.75, 1.35, 2.05) },
  ulyanovsk: { ssn19: pairs([80.5, 85.4, 90.3, 95.2, 100.1, 105], 1.75, 1.35, 2.05) },
  oscar2: { granit24: pairs([34.35, 25.2, 16.05, 6.9, -2.25, -11.4], 6.56, 1.84, 4.38, 0.7) },
};
/** Covers over ballistic missile tubes. The tube is round but the cover seldom is: American and British ones run out square to the hinge, Russian, French and Chinese ones are squares with rounded corners. The first boats with tubes in the sail had round ones. */
export const cutOf = (id: string): Hat['cut'] => (/^(ssbn|ethanallen|ohio|kentucky56)/.test(id) ? 'd' : /^su_(zulu5|golf|golf1|hotel)$/.test(id) || !SLBM[id] ? undefined : 'q');
/** Point `q` radians round the edge of a cover with a radius of 1, its hinge towards +y. */
export function rimAt(cut: Hat['cut'], q: number): [number, number] { const f = (t: number, e: number) => Math.sign(t) * Math.abs(t) ** e, c = Math.cos(q), s = Math.sin(q), e = cut === 'q' ? 0.3 : cut && s > 0 ? 0.35 : 1; return [f(c, e) * (cut === 'q' ? 1.06 : 1), f(s, e)]; }
/** Covers in the flight deck of a carrier. */
export const deckHats = (id: string): Hat[] => HATS[id]?.ssn19 ?? [];
export const hatsOf = (c: ShipClass, m: MountDef): Hat[] | undefined => m.hats ?? HATS[c.id]?.[m.w]?.filter((h) => !m.y || Math.sign(h.y) === Math.sign(m.y));
/** Which hatch the `k`th missile of a mount leaves by. */
export const hatOf = (m: MountDef, hats: Hat[], k: number) => { const n = m.rounds ?? (WEAPONS[m.w] as Missile).rounds; return Math.min(hats.length - 1, Math.floor(k / Math.max(1, Math.ceil(n / hats.length)))); };
/** These could only be fired with the boat on the surface. */
export const DRY = /^(ssn3|regulus|r11fm|r13)/;
/** How a missile gets out of a submarine. hatch: thrown up by gas, lit once it is clear of the water. tube: floats up in a capsule from a torpedo tube, then lit. burn: leaves a torpedo tube and lights its rocket under water. */
export type Exit = 'hatch' | 'tube' | 'burn';
export function exitOf(c: ShipClass, m: MountDef): Exit | null {
  const w = WEAPONS[m.w]; if (!c.maxDepth || w.kind !== 'msl' || w.launcher === 'arm' || w.launcher === 'box') return null; if (hatsOf(c, m)) return DRY.test(w.id) ? null : 'hatch';
  return m.z < -1 ? (w.burn ? 'burn' : 'tube') : null;
}
/** Ballistic missiles of the boats that are written as plans. */
export const SLBM: Record<string, string> = { ssbn598: 'polarisa1', ethanallen: 'polarisa2', ssbn616: 'polarisa2', ssbn640: 'tridentc4', ohio: 'tridentc4', ohio_d5: 'tridentd5', ssbn_resolution: 'polarisa3', ssbn_vanguard: 'tridentd5', snle_redoutable: 'm1', snle_inflexible: 'm4', snle_triomphant: 'm45', su_zulu5: 'r11fm', su_golf1: 'r13', su_golf: 'r21', su_hotel: 'r21', su_yankee: 'r27u', su_yankee2: 'r31', su_delta1: 'r29', su_delta2: 'r29', su_delta3: 'r29r', su_delta4: 'r29rm', su_typhoon: 'r39', cn_xia: 'jl1', ...SLBM_X };
/** American boats of the 1960s with a pair of nuclear torpedoes. */
export const ASTOR = /^(skipjack|thresher|sturgeon|skate|ethanallen|lafayette|washington)$/;
/** American attack boats that kept SUBROC aboard. */
export const SUBROC = /^(thresher|sturgeon|sturgeon_long|lipscomb|flasher|la_dallas)$/;
