import { register } from './airframe.ts';
import type { Craft } from './airframe.ts';
import { code, fromJet, stretch } from './craft_near.ts';
import { aim120, aim7, aim9, eagle, SEA, US_AF, vark, viper } from './craft_usa.ts';
import { phantom, rhino } from './craft_usj.ts';
import type { Sec, St } from './planes_base.ts';
import { JETS } from './planes_jets.ts';

/** More versions of American jets, and the FB-111 family. */
const INK = 0x23282c, WHITE = 0xd8dad6, OD = 0x4a4f3a, LOW = 0x98a2a6, GREY = 0xb9bdbb;
type Shot = NonNullable<Craft['stores']>[number];
const sram = (x: number, y: number, z: number): Shot => [x, y, z, 4.27, 0.2225, WHITE, 'agm69'], phoenix = (x: number, y: number, z: number): Shot => [x, y, z, 4.01, 0.19, WHITE, 'aim54'], harm = (x: number, y: number, z: number): Shot => [x, y, z, 4.17, 0.127, WHITE, 'agm88'], shrike = (x: number, y: number, z: number): Shot => [x, y, z, 3.05, 0.1, WHITE, 'agm45'];
/** Southeast Asia greens over a white belly, as Strategic Air Command had its bombers. */
const SAC = { ...SEA, low: 0xd2d4cf, line: -0.2, nose: [0.95, 0x222527] as [number, number] }, DARK = { top: 0x3f464a, low: 0x4a5155, camo: { b: 0x3b4a3f, pat: 0, size: 3.6, part: 0.45 }, nose: [0.95, 0x2b2f31] as [number, number] };
/** Wings of the B, a metre longer each side. */
const wide = (o: Craft): Craft => ({ ...o, wing: [...o.wing.slice(0, 4), ...[0, 0.4, 0.7, 0.88, 0.97, 1].map((f): Sec => { const k = Math.sqrt(Math.max(0.004, 1 - f * f)), c = 1.3; return [13.45 + c * (1 - k) * 0.8, 14.75 - c * (1 - k) * 0.2, 10.05 + 0.62 * f, 0.7, 0.13 * (0.3 + 0.7 * k)]; })] });
/** The body made 4.5 m longer: half ahead of the wing and half behind it. */
const longer = (x: number) => x < 5.4 ? x : x < 7.0 ? 5.4 + (x - 5.4) * 2.5 : x < 15.0 ? x + 2.4 : x < 16.6 ? 17.4 + (x - 15) * 2.31 : x + 4.5;
const superb = (stores: Shot[], paint: Craft['paint'], mark: Craft['mark'], tail: string, ink: number): Craft => { const o = stretch(wide(vark({ paint, mark, tail: '', ink })), longer), ex = o.extra!; return { ...o, n: 12.6, stores, gear: { h: 2.05, nose: [5.0, 0.32, 2], main: [16.6, 1.5, 0.55, 1, 2, 1.0, -0.5] }, extra: (g, c, st) => { ex(g, c, st); if (tail) code(g, c, tail, 24.2, 1.75, 0.6, ink, 0.12); } }; };
/** Six in pairs along the intakes, two on each wing. */
const RIB: [number, number, number][] = [[12.2, 1.5, -0.72], [16.6, 1.55, -1.02], [21.2, 1.4, -0.78]];

const LV = { top: 0x7c878e, low: LOW }, f14 = JETS.f14, f18 = JETS.fa18, S = (l: St[]) => l.map(([x, ...r]) => [-x, ...r] as St);
/** Late Tomcat with the round General Electric pipes. */
const tomcat = (d: boolean, tail: string, num: string, ink: number): Craft => { const o = fromJet(f14); return { ...o, paint: { ...LV, nose: [-7.7, 0x737d82] }, mark: 'lowvis', badge: [7.2, 0.5], side: [0.2, -0.9, 0.36], text: [['NAVY', 4.0, -0.87, 0.42, 0x4d575c], [num, -6.45, -0.07, 0.33, 0x4d575c]],
  canopy: [{ st: [[-6.9, 0.05, 0.42, 0.3], ...S(f14.canopy).map(([x, y, ...r]) => [x, Math.min(0.61, y), ...r] as St)] as St[], rail: 0.1, frames: [-6.62, -5.55, -3.9], solid: [[-2.0, 0]], glass: f14.glass, seats: f14.seats!.map(([x, y]) => [-x, y] as [number, number]) }],
  more: [{ st: S(f14.nac![0].st), cap: true }, { st: [[-7.35, 0.03, -0.93, -1.05], [-7.1, 0.13, -0.9, -1.2], [-6.2, 0.13, -0.92, -1.24], [-5.9, 0.03, -0.96, -1.1]].map(([a, b, t, e]) => [a, b, t, e, 2, d ? 0.17 : 0] as St), both: d, col: 0x2d3235 }],
  noz: [[7.95, 9.0, 1.4, -0.85, 0.62]], gear: { h: 2.45, nose: [-5.3, 0.28, 2], main: [1.4, 2.5, 0.47, 1, 1, 1.7, -0.9] }, stores: [phoenix(-1.4, 0.42, -1.3), phoenix(2.8, 0.42, -0.87), aim7(-1.0, 2.35, -0.87), aim9(-1.0, 2.62, -0.45)],
  extra: (g, c) => { c.hull([[7.0, 0.62, -0.11, -0.57, 5], [8.6, 0.52, -0.23, -0.47, 5], [9.4, 0.4, -0.31, -0.43, 5]]); c.tube([7.2, 0, -0.62], [9.5, 0, -0.72], 0.09, 0.06, WHITE); c.tube([-10.1, 0, -0.53], [-9.45, 0, -0.52], 0.012, 0.025, INK); code(g, c, tail, 7.9, 1.25, 0.6, ink, 1.68, 0.09); } }; };
/** Hornet: the C keeps the shape of the A, the D has a second seat. */
const hornet = (two: boolean, tail: string, num: string): Craft => { const o = fromJet(f18); return { ...o, fins: o.fins!.map((q) => ({ ...q, cant: 20 })), fold: f18.fold, paint: { ...LV, nose: [-7.05, 0x7b868d] }, mark: 'lowvis', badge: [4.35, 0.42], side: [1.0, 0.05, 0.24], text: [[num, -6.3, 0.02, 0.36, 0x4f5a62]],
  more: [{ st: S(f18.more![0]).map(([x, w, t, b, k]) => two ? [x < -1 ? x + 1.9 : x, w, x < 1 ? t + 0.06 : t, b, k] as St : [x, w, t, b, k] as St) }],
  canopy: [{ st: two ? [[-5.6, 0.05, 0.74, 0.5], [-5.0, 0.36, 0.98, 0.4], [-4.3, 0.47, 1.34, 0.4], [-3.5, 0.5, 1.53, 0.4], [-2.5, 0.5, 1.6, 0.4], [-1.5, 0.46, 1.53, 0.5], [-0.4, 0.36, 1.38, 0.6], [0.6, 0.1, 1.27, 0.8]] : [[-5.6, 0.05, 0.74, 0.5], ...S(f18.canopy).slice(1)], frames: two ? [-4.15, -2.7] : [-4.15, -2.0], rail: 0.1, seats: two ? [[-3.3, 0], [-1.85, 0]] : [[-3.3, 0]] }],
  noz: [[7.3, 8.3, 0.52, 0.1, 0.49]], stores: [aim9(2.95, 5.72, 0.36), [0.6, 0, -1.05, 4.9, 0.38, LOW], [2.4, 2.35, -0.3, 2.5, 0.155, WHITE, 'agm65'], harm(2.6, 3.5, -0.2), aim120(0.8, 1.28, -0.72)], gear: { h: 1.72, nose: [-5.0, 0.28, 2], main: [1.7, 1.55, 0.38, 1, 1, 1.1, -0.5] },
  extra: (g, c) => { code(g, c, tail, 5.3, 1.95, 0.5, 0x3e474c, 1.57, 0.364); } }; };

const thud = (x: number) => x < 5.6 ? x : x < 6.4 ? 5.6 + (x - 5.6) * 2 : x + 0.8;
/** Cranked arrow wing, no tailplane, and a body 1.4 m longer than the F-16A. */
const xl = (): Craft => { const f = (x: number) => x < 6.6 ? x : x < 7.4 ? 6.6 + (x - 6.6) * 1.83 : x < 11.6 ? x + 0.66 : x < 12.4 ? 12.26 + (x - 11.6) * 1.95 : x + 1.42, o = stretch(viper({ paint: { top: 0x50585e, mid: 0x6b757b, low: LOW, line: -0.3, nose: [1.95, 0x868e91] }, tail: '', mark: 'usaf', stores: [] }), f);
  return { ...o, n: 7.6, badge: [3.6, 0.5], tail: undefined, fins: o.fins!.slice(0, 1), fold: undefined, wing: [[4.3, 14.4, 0.5, 0.0, 0.1], [5.5, 14.5, 0.85, 0.0, 0.2], [7.3, 14.5, 1.5, 0, 0.28], [9.8, 14.4, 2.45, -0.02, 0.3], [11.6, 14.25, 3.25, -0.03, 0.22], [12.9, 14.1, 4.7, -0.05, 0.1], [13.05, 14.08, 4.85, -0.05, 0.06]],
    stores: [aim9(13.0, 4.98, -0.04), aim120(9.6, 1.05, -0.62), aim120(13.0, 1.05, -0.6), ...[1.7, 2.35, 3.0].flatMap((y, i): Shot[] => [[9.6 + i * 1.1, y, -0.42, 2.2, 0.137, OD], [12.0 + i * 0.55, y, -0.42, 2.2, 0.137, OD]])], extra: (g, c) => { code(g, c, 'ED', 14.0, 2.0, 0.5, INK, 0.075); } }; };

export const US_FOURTH = register({
  fb111a: { ...wide(vark({ paint: SAC, mark: 'usaf', tail: '', ink: INK })), stores: [sram(13.2, 3.0, -0.12), sram(13.3, 4.8, -0.06)] },
  fb111h: superb([...RIB.map((p) => sram(...p)), sram(15.6, 3.1, -0.12), sram(15.7, 4.9, -0.06)], DARK, 'lowvis', '', INK),
  f111int: superb([...RIB.map((p) => phoenix(...p)), ...[2.75, 3.55, 4.35, 5.15].map((y) => phoenix(15.6, y, -0.08))], { top: 0x858f94, low: 0xaab3b6, line: 0.1, nose: [2.3, 0x2b2f31] }, 'usaf', '', INK),
  f15a: eagle({ paint: { top: 0x8db0c6, low: 0x9cbccd, nose: [1.55, 0x9da5a6] }, tail: 'LA', ink: 0x1f4f7a, stores: [aim7(8.6, 1.42, -1.08), aim7(12.6, 1.3, -1.02), aim9(11.7, 2.98, -0.12), aim9(11.7, 3.5, -0.12)] }),
  f15d: eagle({ two: true, paint: { top: 0x98a3a8, low: 0xa4aeb2, nose: [1.55, 0x9da5a6], glare: [1.55, 2.85], camo: { b: 0x7f8b92, pat: 0, size: 5, part: 0.4 } }, tail: 'EG', ink: INK, stores: [aim7(8.6, 1.42, -1.08), aim7(12.6, 1.3, -1.02), aim120(11.7, 2.98, -0.12), aim9(11.7, 3.5, -0.12), [10.4, 0, -1.2, 6.6, 0.42, 0xa4aeb2]] }),
  f15ex: eagle({ two: true, cft: true, paint: { top: 0x666d72, low: 0x737b80, nose: [1.55, 0x5e6569] }, tail: 'OR', ink: 0x2b3033, stores: [aim120(11.6, 2.95, -0.1), aim120(11.7, 3.5, -0.12), aim120(12.2, 4.55, -0.02), aim120(12.3, 5.0, -0.02), aim120(8.9, 1.98, -0.9), aim120(12.7, 1.95, -0.86), [10.4, 0, -1.2, 6.6, 0.42, 0x737b80]] }),
  f15se: eagle({ two: true, se: true, paint: { top: 0x565e66, low: 0x656d74, nose: [1.55, 0x596168] }, tail: 'SE', ink: 0x9aa3a8, stores: [] }),
  f16a: viper({ a: true, paint: { top: 0x5d666c, mid: 0x7d868b, low: LOW, line: -0.3, nose: [1.95, 0x26292b] }, mark: 'usaf', tail: 'HL', stores: [aim9(9.6, 4.98, -0.02), aim9(9.75, 3.95, -0.34), [9.0, 1.85, -0.72, 5.6, 0.33, LOW], [9.4, 3.0, -0.5, 2.2, 0.137, OD]] }),
  f16d: viper({ two: true, ge: true, paint: { top: 0x646c72, mid: 0x7d868b, low: LOW, line: -0.3, nose: [1.95, 0x868e91] }, tail: 'LF', stores: [aim120(9.5, 4.72, 0), aim9(9.75, 3.95, -0.34), [9.0, 1.85, -0.72, 5.6, 0.33, LOW], [9.4, 3.0, -0.5, 2.6, 0.14, OD]] }),
  f16cj: viper({ ge: true, hts: true, paint: { top: 0x5d656b, mid: 0x79828a, low: LOW, line: -0.3, nose: [1.95, 0x7e878c] }, tail: 'SP', stores: [aim120(9.5, 4.72, 0), aim120(9.75, 3.95, -0.34), harm(9.7, 3.0, -0.52), [9.0, 1.85, -0.72, 5.6, 0.33, LOW]] }),
  f16v: viper({ two: true, ge: true, spine: true, cft: true, lan: true, paint: { top: 0x565e63, low: 0x656d72, nose: [1.95, 0x5e666b] }, tail: 'ED', stores: [aim120(9.5, 4.72, 0), aim9(9.75, 3.95, -0.34), [9.4, 3.0, -0.5, 2.6, 0.14, OD], [9.0, 1.85, -0.72, 5.6, 0.33, 0x656d72]] }),
  f16xl: xl(),
  f4bp: phantom('b', { paint: { top: 0x98a2a4, low: WHITE, rudder: WHITE }, text: [['NAVY', 10.4, 0.1, 0.42, INK]], tail: 'NG', ink: INK }),
  f4c: phantom('c', { paint: { ...SEA, low: 0xa9aeaa, line: -0.3 }, tail: 'FP', ink: WHITE }),
  f4dp: phantom('d', { paint: { ...SEA, low: 0xa9aeaa, line: -0.3 }, tail: 'OY', ink: WHITE }),
  f4e: phantom('e', { paint: { ...SEA, low: 0xa9aeaa, line: -0.3 }, tail: 'JJ', ink: WHITE }),
  f4g: phantom('g', { paint: { top: 0x5f686d, low: 0x838d92, line: -0.1 }, mark: 'lowvis', tail: 'SP', ink: INK, stores: [aim7(13.3, 0.5, -1.12), harm(11.0, 3.35, -0.98), harm(10.9, 1.95, -1.15), [10.0, 0, -1.2, 6.6, 0.38, 0x838d92, 'b']] }),
  f4s: phantom('s', { paint: LV, mark: 'lowvis', text: [['MARINES', 10.4, 0.1, 0.36, 0x4d575c]], tail: 'VW', ink: 0x3e474c }),
  rf4c: phantom('r', { paint: { ...SEA, low: 0xa9aeaa, line: -0.3 }, tail: 'ZZ', ink: WHITE }),
  f14b: tomcat(false, 'AG', '102', 0x3e474c), f14d: tomcat(true, 'NK', '100', 0x3e474c),
  fa18c: hornet(false, 'AC', '401'), fa18d: hornet(true, 'WK', '04'),
  fa18f: { ...rhino(false, 'NK', '104', true) },
  a10c: { ...US_AF.a10, paint: { top: 0x6d777c, low: 0x8d979b, line: -0.1 }, stores: [[8.2, 4.1, -0.82, 2.5, 0.155, WHITE, 'agm65'], [8.4, 5.6, -0.6, 3.3, 0.137, OD], [8.4, 1.45, -1.06, 3.3, 0.137, OD], [7.9, 6.6, -0.32, 2.2, 0.17, 0x5b6166, 'b'], aim9(8.3, 7.3, -0.34)] },
  f104c: { ...US_AF.f104, paint: { top: 0x9da3a5, low: 0x989ea0, wing: 0xd8dad6, nose: [1.9, 0x2a2d2f] }, mark: 'usaf', badge: [2.35, 0.36], text: [], flash: [[14.4, 15.05, 1.6, 1.92, 0xa8262a]], more: undefined, stores: [aim9(10.2, 3.24, -0.42), [9.6, 1.9, -0.7, 2.2, 0.137, OD], [9.4, 0, -1.2, 3.3, 0.2, OD]] },
  f105g: ((): Craft => { const o = stretch({ ...US_AF.f105, stores: [] }, thud); return { ...o, n: 9.4, probe: US_AF.f105.probe, guns: US_AF.f105.guns, canopy: [{ st: [[3.5, 0.1, 0.83, 0.68], [4.05, 0.34, 1.07, 0.64], [4.6, 0.45, 1.32, 0.52], [5.1, 0.47, 1.47, 0.44], [5.9, 0.46, 1.52, 0.56], [6.8, 0.46, 1.6, 0.6], [7.6, 0.42, 1.55, 0.8], [8.8, 0.3, 1.42, 0.9], [10.6, 0.16, 1.18, 0.9]], rail: 0.1, frames: [4.6, 6.25], solid: [[6.1, 6.4], [7.4, 12]], seats: [[5.35, 0], [6.95, 0]] }], stores: [[11.3, 0, -1.55, 6.6, 0.38, 0xa9aeaa, 'b'], [11.9, 2.45, -0.95, 4.57, 0.1715, WHITE, 'agm78'], shrike(12.9, 3.75, -0.75)], extra: (g, c, st) => { o.extra!(g, c, st); code(g, c, 'WW', 18.0, 2.4, 0.6, WHITE, 0.12); for (const s of [1, -1]) c.hull([[7.6, 0.03, -0.35, -0.45, 2, s * 0.7], [8.2, 0.14, -0.22, -0.6, 2.4, s * 0.72], [12.4, 0.14, -0.22, -0.6, 2.4, s * 0.76], [13.0, 0.03, -0.35, -0.45, 2, s * 0.72]], 0x4b553d); } }; })(),
  f5a: { ...US_AF.f5e, paint: { ...SEA, low: 0xa9aeaa, line: -0.3 }, mark: 'usaf', badge: [2.8, 0.3], text: [], wing: [[6.9, 10.5, 0.5, -0.32, 0.16], [7.7, 10.58, 0.9, -0.32, 0.17], [8.15, 10.6, 1.3, -0.32, 0.17], [9.75, 10.72, 3.76, -0.32, 0.07], [9.8, 10.72, 3.8, -0.32, 0.05]], stores: [[9.9, 2.45, -0.62, 2.2, 0.137, OD], [8.2, 0, -1.0, 4.6, 0.27, 0xa9aeaa]],
    extra: (_g, c) => { c.hull([[7.5, 0.02, -0.3, -0.34, 2, 3.93], [8.4, 0.17, -0.15, -0.49, 2, 3.93], [10.4, 0.2, -0.12, -0.52, 2, 3.93], [11.9, 0.03, -0.28, -0.36, 2, 3.93]], 0xa9aeaa, true); c.tube([3.7, -0.52, 0.2], [2.2, -0.6, 0.28], 0.04, 0.03, OD); } },
  f86d: ((): Craft => { const b = US_AF.f86, o = stretch(b, (x) => x + 0.85); return { ...o, n: 5.6, paint: { top: 0x9da3a5, low: 0x989ea0, nose: [0.72, 0x26292b], glare: [0.75, 3.2] }, badge: [3.5, 0.45], side: [7.6, 0.05, 0.36],
    body: [[0, 0.04, 0.1, 0.02], [0.18, 0.24, 0.32, -0.16], [0.5, 0.36, 0.46, -0.24], [1.0, 0.48, 0.58, -0.28], [1.7, 0.62, 0.68, -0.4], [2.5, 0.7, 0.72, -0.78], ...o.body.slice(2)], guns: undefined, duct: [{ rake: -0.1, wall: 0.9, st: [[0.95, 0.42, -0.22, -0.78, 2.6, 0], [1.4, 0.54, -0.1, -0.86, 2.4, 0], [2.0, 0.62, 0.1, -0.86, 2.2, 0], [2.7, 0.66, 0.4, -0.84, 2, 0]] }], noz: [[11.2, 11.75, 0, 0.35, 0.38]], tail: [[10.1, 11.5, 0.2, 0.68, 0.14], ...o.tail!.slice(1)],
    fins: [{ pts: [[0.55, 8.2, 11.4, 0.18], [0.88, 9.1, 11.6, 0.2], [2.75, 10.7, 12.1, 0.11], [2.95, 10.9, 12.15, 0.05]] }], stores: [[6.1, 2.85, -0.86, 3.6, 0.27, 0x9da3a5]], extra: (g, c) => { c.box(6.0, 0, -0.86, 2.2, 0.62, 0.05, 0x7d8386); code(g, c, 'FU 0944', 10.95, 1.6, 0.22, INK, 0.11); } }; })(),
  // Body blended into a flying wing: one notch in the middle of the back edge on each side, inlets sunk into the top.
  b21: { n: 7.6, paint: { top: 0xaeb3b3, low: 0xb9bebd }, mark: 'none',
    body: [[0.15, 0.2, 0.2, -0.05], [1.0, 1.0, 0.62, -0.38], [2.0, 1.75, 1.15, -0.72], [3.2, 2.35, 1.5, -0.98], [5.0, 2.8, 1.66, -1.05], [7.5, 2.9, 1.58, -1.0], [10, 2.7, 1.22, -0.8], [12.5, 2.1, 0.72, -0.5], [14.6, 1.1, 0.26, -0.2], [15.6, 0.3, 0.06, -0.06]],
    glaze: [[1.55, 2.5, 52, 128, 1, 2], [1.95, 2.75, 20, 42, 1, 1], [1.95, 2.75, 138, 160, 1, 1]],
    wing: [[0.0, 15.7, 0, 0, 0.7], [2.02, 14.35, 3.0, 0, 1.35], [3.44, 13.35, 5.1, 0, 1.2], [5.6, 10.1, 8.3, 0, 0.72], [12.8, 15.95, 19.0, 0.06, 0.34], [14.2, 14.75, 21.05, 0.07, 0.14], [14.4, 14.5, 21.35, 0.07, 0.06]],
    duct: [{ rake: 0, wall: 0.95, st: [[5.4, 0.7, 0.98, 0.45, 3, 3.45], [6.6, 1.1, 1.08, 0.2, 2.6, 3.5], [9.4, 1.2, 0.86, 0, 2.4, 3.5], [12.2, 0.9, 0.42, 0, 2.4, 3.4]] }],
    gear: { h: 2.4, nose: [3.4, 0.45, 2], main: [8.9, 4.6, 0.55, 2, 1, 4.4, -0.4] }, burner: false, pipes: [[12.8, 3.4, 0.22, 0.3]], extra: (_g, c) => { for (const s of [1, -1]) c.box(12.5, s * 3.4, 0.36, 1.0, 1.3, 0.05, 0x5e6466); } },
});
