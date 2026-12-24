import { turm } from './plans_germany.ts';
import type { MountPlan, Part, Plan } from './shipplan.ts';

/** The big ships of the Kriegsmarine as first completed and as rebuilt, and the merchant raiders. */
const scharn = (o: { cap: boolean; mast: 'funnel' | 'hangar'; radar: boolean }): Part[] => [
  ['h', 25, 66, 0.66, 2.5, { deck: 1, ch: 3 }], ['h', 28, 34.6, 0.44, 2.6, { deck: 1, r: 1 }], ['h', 29, 31.6, 0.26, 1.6, { r: 2 }], ['g', o.radar ? 'derange10' : 'derange7', 30.3, 0, 0.5], ['g', 'sl8', 33.4, 0.26, 0.6],
  ['h', 36.4, 44.4, 0.36, 5.4], ['c', 40.4, 0, 14, 0], ['k', 45, 0.5, 9, -7, 0.55], ['h', 45.2, 51.6, 0.44, 4.4], ['f', 48.4, 21, 9.4, 5.6, { cap: o.cap ? 'cowl' : 'band', base: 1 }],
  ['h', 52, 64.4, 0.54, 2.7, { r: 1, deck: 1 }], ['h', 53, 63.4, 0.42, 2.6, { r: 1, glass: 1 }], ['h', 58, 62.8, 0.3, 1.8, { r: 1 }], ['g', 'derange7', 60.8, 0, 0.4], ...turm(55.6, 3, 0.2, 13.2, [17, 21.4, 26.4], 2.2, 0.32), ['g', o.radar ? 'derange10' : 'derange7', 55.6, 0, 0.5], ['t', 54.8, 0.62, 1.2, 3.2], ['g', 'sl8', 54.8, 0.62, 0.1],
  o.mast === 'funnel' ? ['m', 45.9, 47, 'pole', { yards: [38, 5], r: 0.9 }] : ['m', 35.4, 44, 'tripod', { legs: 2.6, at: 21, r: 1.4, yards: [36, 5] }], ['m', 53.4, 38, 'pole', { yards: [34, 3.6] }],
  ['o', [46, 50.4], 0.62, 11, 0.6], ['l', [47.4, 49.4], 0.46, 6.4], ['l', [54.4], 0.36, 4], ['v', [43, 51.6], 0.5, 0.5], ['w', 81, 0.9],
];
const SG: MountPlan[] = [['de28_54', [75.4, 21.4], 0, 0.3], ['de28_54', 68.4, 0, 3.7], ['de15_55', [57, 33.4], 0.78, 0.7], ['de15s', [50.4, 44.8], 0.84, 0.1], ['de105_65', [61.6, 47, 41.4], 0.6, 0.1], ['de105_65', 26.8, 0, 0.1], ['de37', [61.4, 51.6, 31, 28.8], 0.34, 0.1], ['de20', [58.6, 38.6], 0.4, 0.1], ['de20', [83, 14], 0.5, 0.1]];
const S39: Plan = {
  id: 'scharn39', name: 'Scharnhorst', cls: 'Scharnhorst class, as completed', nation: 'Germany', type: 'BB', batch: ['scharn39', 'As completed, 1939', 'Straight stem, an open funnel top and no radar.'], year: 1939, dim: [229.8, 30, 9.7], t: [32100, 38700], kts: 31.5, power: '160,000 shp, 3 shafts', crew: 1669, range: '7,100 nm at 19 kts', arm: [350, 95, 360, 0.45], air: [['ar196', 3]],
  blurb: 'As she joined the fleet in January 1939 the straight bow took so much water that A turret was often useless, and within months the yard gave her the flared bow of all later photographs.',
  hull: { z: [0, 5.6, 25, 5.2, 55, 5.3, 75, 6, 100, 7.4], bow: 'plumb', rake: 1.6, stern: 'cruiser', sd: 0.3, plank: true, ports: 2 },
  parts: scharn({ cap: false, mast: 'funnel', radar: false }), guns: SG,
};
const HIP = (cap: boolean, radar: boolean): Part[] => [
  ['h', 28.4, 71.6, 0.7, 2.6, { deck: 1, ch: 3 }], ['h', 30, 38.6, 0.44, 2.6, { r: 1, deck: 1 }], ['h', 31.4, 35, 0.3, 2.4, { r: 2 }], ['g', 'derange7', 33.2, 0, 0.5], ['h', 38, 41, 0.3, 6.6, { r: 2 }], ['m', 39.6, 47, 'tripod', { legs: 2.4, at: 28, r: 1, yards: [40, 5] }],
  ['h', 45.6, 51.4, 0.36, 3.4], ['c', 45, 0, 14, 0], ['f', 54.2, 21.6, 8.6, 5, { cap: cap ? 'cowl' : 'band', base: 2.4 }], ['h', 57.4, 70.4, 0.5, 2.7, { r: 1, deck: 1 }], ['h', 58, 68.4, 0.42, 2.5, { r: 1, glass: 1 }], ['g', 'derange7', 66, 0, 0.6],
  ...turm(60.8, 2.8, 0.22, 14, [16.8, 21.2, 26.8], 2, 0.34), ['g', radar ? 'derange10' : 'derange7', 60.8, 0, 0.6], ['m', 58.4, 38, 'pole', { yards: [30, 3.6] }], ['t', [61.4, 38.6], 0.66, 1.1, 2.6], ['g', 'sl8', [61.4, 38.6], 0.66, 0.1],
  ['k', 47.4, 0.6, 8, 6, 0.5], ['o', [43, 51.4, 57], 0.64, 10, 0.6], ['l', [54.2], 0.5, 4], ['v', [49.6, 42], 0.5, 0.45], ['w', 84.6, 0.9],
];
const HG: MountPlan[] = [['de203_60', [79.4, 20], 0, 0.3], ['de203_60', [73.8, 25.8], 0, 3.3], ['de105_65', [64.6, 49.4, 36], 0.76, 0.1], ['de37', [67.6, 53, 31], 0.4, 0.1], ['de20', [69.6, 41.4], 0.3, 0.1], ['de20', [88, 12], 0.4, 0.1], ['g7a3', [56, 41.4], 0.86, 0.1]];
const H39: Plan = {
  id: 'hipper39', name: 'Admiral Hipper', cls: 'Admiral Hipper class, as completed', nation: 'Germany', type: 'CA', batch: ['hipper39', 'As completed, 1939', 'Straight stem and an open funnel top.'], year: 1939, dim: [202.8, 21.3, 7.2], t: [14050, 18200], kts: 32.5, power: '132,000 shp, 3 shafts', crew: 1600, range: '6,800 nm at 18 kts', arm: [80, 50, 105, 0.25], air: [['ar196', 3]],
  blurb: 'The first heavy cruiser of the new navy, handsome, expensive and never quite trusted by her engineers. Only three months after commissioning she went back to the yard for a new bow and a cap on the funnel.',
  hull: { z: [0, 5.9, 50, 5.8, 72, 6.3, 100, 7.8], bow: 'plumb', rake: 1.8, stern: 'cruiser', sd: 0.36, plank: true, ports: 2 }, parts: HIP(false, false), guns: HG,
};
const pocket = (o: { tower: Part[]; cap: boolean }): Part[] => [
  ['h', 31.4, 71, 0.66, 2.5, { deck: 1, ch: 3 }], ['h', 34.4, 41, 0.4, 2.4, { r: 1, deck: 1 }], ['h', 36, 39, 0.24, 2.6, { r: 2 }], ['g', 'derange10', 37.6, 0, 0.6], ['m', 41.6, 21, 'pole', { yards: [18, 2.4] }],
  ['c', 46, 0, 14, 0], ['f', 52.8, 19.8, 6.6, 4.8, { cap: o.cap ? 'cowl' : 'band', base: 2.6 }], ['m', 50.4, 33, 'pole', { yards: [28, 4] }], ['l', [51.8, 54], 0.5, 6],
  ['h', 60, 69.6, 0.46, 2.6, { r: 1, deck: 1 }], ['h', 66, 69.2, 0.34, 2.2, { r: 2, glass: 1 }], ['g', 'derange7', 67.6, 0, 0.5], ...o.tower, ['k', 57.4, 0.4, 9, -6, 0.4], ['o', [44.6, 49.6], 0.62, 10, 0.6], ['v', [56, 47.4], 0.4, 0.45], ['w', 83, 0.9],
];
const slim: Part[] = [...turm(61.8, 2.2, 0.17, 12.4, [15.4, 19.8, 24.4], 1.8, 0.34), ['g', 'derange10', 61.8, 0, 0.5], ['m', 60, 34, 'pole', { yards: [27, 3.4] }]];
const PG_: MountPlan[] = [['de28_52', [75, 27], 0, 0.3], ['de15s', [63, 57.6, 47.4, 42.4], 0.84, 0.1], ['de105_65', 32.8, 0, 0.1], ['de105_65', 54.8, 0.66, 0.1], ['de37', [65, 39.6], 0.42, 0.1], ['de20', [70.4, 34.6], 0.3, 0.1], ['de20', [84, 21.6], 0.4, 0.1], ['g7a4', 13.4, 0.56, 0.1, { face: 100, arc: 60 }]];
const D39: Plan = {
  id: 'deutsch39', name: 'Deutschland', cls: 'Deutschland class, first ship', nation: 'Germany', type: 'CA', role: 'Armoured ship', batch: ['deutsch39', 'Deutschland, 1939', 'The first ship, with a slim tubular foremast and a straight stem.'], year: 1939, dim: [186, 21.6, 7.4], t: [11700, 15900], kts: 28, power: '54,000 bhp, 2 shafts, diesel', crew: 1150, range: '10,000 nm at 20 kts', arm: [80, 40, 140, 0.25], air: [['ar196', 2]],
  blurb: 'Diesel engines and electric welding packed six 28 cm guns into a hull that claimed to be within the treaty. Hitler could not bear the thought of a ship called Deutschland being sunk, and she became Lützow in November 1939.',
  hull: { z: [0, 4.9, 22, 4.8, 22, 7, 100, 7.6], bow: 'raked', rake: 1.4, stern: 'round', sd: 0.34, plank: true, ports: 2 }, parts: pocket({ tower: slim, cap: false }), guns: PG_,
};
export const PLANS_GERMANY5: Plan[] = [
  S39,
  {
    ...S39, id: 'gneisenau42', name: 'Gneisenau', cls: 'Scharnhorst class', batch: ['scharn39', 'Gneisenau, 1942', 'Clipper bow and funnel cap, but the mainmast stayed on the funnel, the surest way to tell her from her sister.'], year: 1942, dim: [234.9, 30, 9.9], t: [34841, 38900], crew: 1840,
    blurb: 'With Scharnhorst she sank Glorious off Norway, took twenty-two merchantmen in the Atlantic and ran up the Channel in daylight. A bomb in dock two weeks later set her forward magazine alight and ended her career.',
    hull: { ...S39.hull, z: [0, 5.6, 25, 5.2, 55, 5.3, 75, 6.3, 100, 9], bow: 'clipper', rake: 7 }, parts: scharn({ cap: true, mast: 'funnel', radar: true }), guns: [...SG, ['de20q', 38, 0.5, 0.1], ['g7a3', 38.4, 0.88, 0.1]],
  },
  H39,
  {
    ...H39, id: 'hipper42', name: 'Admiral Hipper', cls: 'Admiral Hipper class', batch: ['hipper39', 'Rebuilt, 1942', 'Clipper bow, tall funnel cap, radar and four-barrelled 2 cm guns.'], year: 1942, dim: [205.9, 21.3, 7.4],
    blurb: 'Rammed by the destroyer Glowworm, she went on to be the only heavy cruiser to make two Atlantic cruises on her own. Shells from Sheffield and Jamaica in the Barents Sea on the last day of 1942 finished her war.',
    hull: { ...H39.hull, z: [0, 5.9, 50, 5.8, 72, 6.4, 100, 8.8], bow: 'clipper', rake: 6 }, parts: HIP(true, true), guns: [...HG, ['de20q', 71, 0, 0.1]],
  },
  D39,
  {
    ...D39, id: 'lutzow42', name: 'Lützow', cls: 'Deutschland class, first ship', batch: ['deutsch39', 'Lützow, 1942', 'Clipper bow, raking funnel cap and radar.'], year: 1942, dim: [187.9, 21.7, 7.4], t: [12100, 16200],
    blurb: 'Deutschland under her second name, torpedoed twice and mended twice. She fought in the Barents Sea and then beside the army in the Baltic, and guns still fired from her after six-ton bombs had sunk her in shallow water.',
    hull: { ...D39.hull, z: [0, 4.9, 22, 4.8, 22, 7, 75, 7.2, 100, 8.4], bow: 'clipper', rake: 5 }, parts: [...pocket({ tower: slim, cap: true })], guns: [...PG_, ['de20q', 71, 0, 0.1]],
  },
  {
    ...D39, id: 'scheer41', name: 'Admiral Scheer', cls: 'Deutschland class, rebuilt', batch: ['deutsch39', 'Admiral Scheer, 1941', 'The massive bridge tower was cut down to a slim one in 1940, with a clipper bow and new armour.'], year: 1941, dim: [187.9, 21.6, 7.4], t: [12100, 16200], arm: [80, 45, 140, 0.25],
    blurb: 'The most successful surface raider of the war, with seventeen ships in one cruise to the Indian Ocean, among them Jervis Bay. She capsized at Kiel under Bomber Command in April 1945.',
    hull: { ...D39.hull, z: [0, 5, 22, 4.9, 22, 7.1, 75, 7.2, 100, 8.4], bow: 'clipper', rake: 5 },
    parts: [...pocket({ tower: [['h', 60.2, 64, 0.34, 3, { r: 1 }], ...turm(62, 2.4, 0.2, 15.2, [18.4, 23], 2.2, 0.4), ['g', 'derange10', 62, 0, 0.5], ['m', 60.4, 33, 'pole', { yards: [27, 3.4] }]], cap: true })], guns: [...PG_, ['de20q', 71, 0, 0.1]],
  },
];
