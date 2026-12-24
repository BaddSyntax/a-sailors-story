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
  // merchant raiders
  {
    id: 'atlantis40', name: 'Atlantis', cls: 'Atlantis class raider', nation: 'Germany', type: 'PG', role: 'Auxiliary cruiser', year: 1940, side: 0x3a3b3d, dim: [155, 18.7, 8.7], t: [7862, 17600], kts: 16, power: '7,600 bhp, 1 shaft, diesel', crew: 351, range: '60,000 nm at 10 kts', air: [['ar196', 1]],
    blurb: 'A freighter with old battleship guns behind hinged plates, false funnels and a wardrobe of flags. In 622 days at sea she took twenty-two ships, until Devonshire caught her fuelling a submarine in November 1941. Pinguin was her sister.',
    hull: { form: 'tub', z: [0, 8, 18.6, 7.6, 18.6, 5.9, 50, 5.9, 78, 6.6, 92, 7.6, 92, 9.2, 100, 10], bow: 'raked', rake: 4, stern: 'cruiser', ports: 0, plank: true },
    parts: [
      ['h', 41.6, 70.6, 0.97, 2, { deck: 1 }], ['h', 43, 50.6, 0.6, 3.2], ['f', 49.6, 21.8, 5.8, 5, { cap: 'flat' }], ['h', 53, 64, 0.5, 2.2], ['h', 64, 70.4, 0.72, 5, { glass: 1 }], ['h', 64.4, 70, 0.6, 2.4, { glass: 1 }], ['g', 'derange3', 67.4, 0, 0.3],
      ['h', 20.4, 27, 0.4, 0.9], ['h', 32, 40, 0.4, 0.9], ['h', 72.4, 80, 0.4, 0.9], ['h', 85, 87, 0.36, 0.9],
      ['m', 30, 34, 'pole', { r: 0.9, at: 24, yards: [28, 2] }], ['m', 82.8, 34, 'pole', { r: 0.9, at: 24, yards: [28, 2] }], ['k', 29, 0.14, 5, -7, 0.3], ['k', 31, 0.14, 5, 7, 0.3], ['k', 81.8, 0.14, 5, -7, 0.3], ['k', 83.8, 0.14, 5, 6, 0.3],
      ['o', [45, 51.6, 58], 0.84, 8.5, 0.8], ['v', [52, 46.6, 61], 0.4, 0.5],
    ],
    guns: [['de15_45', 89.6, 0.42, 0.1], ['de15_45', 73.6, 0.74, 0.1], ['de15_45', 26, 0, 0.1], ['de15_45', 6, 0, 0.1], ['de37', 96, 0, 0.1], ['de20t', [66, 14], 0.4, 0.1], ['det2', 35, 0.8, 0.1], ['mineemc', 4.6, 0.46]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'kormoran', name: 'Kormoran', cls: 'Kormoran', nation: 'Germany', type: 'PG', role: 'Auxiliary cruiser', year: 1941, side: 0x3c4044, dim: [164, 20.2, 8.5], t: [8736, 19900], kts: 18, power: '16,000 bhp, 2 shafts, diesel-electric', crew: 400, range: '70,000 nm at 10 kts', air: [['ar196', 2]],
    blurb: 'The largest of the raiders. On 19 November 1941 the cruiser Sydney came close alongside to question a Dutch freighter, and both ships were sunk; nobody from Sydney lived to tell of it.',
    hull: { form: 'tub', z: [0, 9.2, 9, 9.2, 9, 6.3, 30.4, 6.1, 30.4, 8.2, 59.4, 8.2, 59.4, 6, 88, 6.8, 88, 9.3, 100, 10.8], bow: 'raked', rake: 4, stern: 'cruiser', ports: 1, plank: true },
    parts: [
      ['h', 42.6, 59.2, 0.9, 2.6], ['h', 52.8, 59.2, 0.8, 5], ['h', 53, 59, 0.66, 2.4, { glass: 1 }], ['g', 'derange3', 56, 0, 0.3], ['f', 48, 22.4, 7, 5.2, { cap: 'flat' }], ['h', 93.4, 96.4, 0.24, 1.6],
      ['h', 11, 17.4, 0.4, 0.9], ['h', 21.6, 29, 0.4, 0.9], ['h', 33, 41, 0.4, 0.9], ['h', 66.6, 74, 0.4, 0.9], ['h', 78.6, 86.6, 0.4, 0.9],
      ['m', 19.4, 35, 'pole', { r: 0.9, at: 24.6, yards: [28, 2] }], ['m', 76.2, 35, 'pole', { r: 0.9, at: 24.6, yards: [28, 2] }], ['m', 31.4, 25, 'pole', { y: 0.4, yards: [24, 0.8] }], ['m', 64.2, 25, 'pole', { y: 0.4, yards: [24, 0.8] }],
      ['k', 18.6, 0.14, 5, -7, 0.3], ['k', 20.2, 0.14, 5, 7, 0.3], ['k', 75.4, 0.14, 5, -7, 0.3], ['k', 77, 0.14, 5, 7, 0.3], ['o', [45, 50], 0.78, 8.5, 0.8], ['l', [20.8], 0, 4], ['v', [44], 0.4, 0.5],
    ],
    guns: [['de15_45', 90.6, 0.44, 0.1], ['de15_45', 62.4, 0, 0.1], ['de15_45', 38, 0, 1.1], ['de15_45', 5, 0.52, 0.1], ['de37', 95, 0, 0.1], ['de20', [57, 34.6], 0.6, 0.1], ['de20', 2, 0, 0.1], ['det2', 64.6, 0.84, 0.1], ['mineemc', 10.6, 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'thor40', name: 'Thor', cls: 'Thor', nation: 'Germany', type: 'PG', role: 'Auxiliary cruiser', year: 1940, side: 0x3f4346, dim: [122, 16.7, 7.1], t: [3862, 9200], kts: 18, power: '6,500 shp, 1 shaft', crew: 345, range: '40,000 nm at 10 kts', air: [['ar196', 1]],
    blurb: 'A small banana carrier that fought three British armed liners and beat every one: Alcantara and Carnarvon Castle limped away, Voltaire sank. She burnt out at Yokohama in 1942 when the tanker beside her blew up.',
    hull: { form: 'tub', z: [0, 5.2, 24.6, 4.8, 24.6, 6.2, 60, 6.2, 90, 7.4, 90, 8.8, 100, 9.8], bow: 'raked', rake: 2.4, stern: 'cruiser', ports: 1, plank: true },
    parts: [
      ['h', 9.6, 13.4, 0.5, 2.2], ['h', 25.6, 60, 0.92, 2.2, { deck: 1 }], ['h', 38.4, 60, 0.7, 2.4], ['h', 52.8, 59.2, 0.76, 2.4, { glass: 1 }], ['h', 53, 59, 0.6, 2.4, { glass: 1 }], ['g', 'derange3', 56, 0, 0.3], ['f', 48.3, 21.8, 5.6, 4.6, { cap: 'flat' }],
      ['h', 62.6, 73.4, 0.44, 0.9], ['h', 79.6, 88, 0.4, 0.9], ['m', 23.6, 32, 'pole', { r: 0.8, at: 21.4, yards: [26, 2] }], ['m', 76.2, 32, 'pole', { r: 0.8, at: 21.4, yards: [26, 2] }],
      ['k', 22.6, 0.14, 4, -7, 0.3], ['k', 24.4, 0.14, 4, 7, 0.3], ['k', 75.2, 0.14, 4, -8, 0.3], ['k', 77.2, 0.14, 4, 7, 0.3], ['o', [31, 42.4], 0.78, 7.5, 0.7], ['v', [35, 41, 45], 0.3, 0.45],
    ],
    guns: [['de15_45', 92, 0.4, 0.1], ['de15_45', 74.6, 0.62, 0.1], ['de15_45', 17.6, 0, 0.1], ['de15_45', 5, 0, 0.1], ['de37', 11.6, 0, 0.1], ['de20t', [57, 34], 0.5, 0.1], ['det2', 64, 0.8, 0.1]],
  },
  {
    id: 'orion39', name: 'Orion', cls: 'Orion', nation: 'Germany', type: 'PG', role: 'Auxiliary cruiser', year: 1940, side: 0x3a3c3e, dim: [148, 18.6, 8.2], t: [7021, 15700], kts: 13.5, power: '6,200 shp, 1 shaft', crew: 376, range: '18,000 nm at 10 kts', air: [['ar196', 1]],
    blurb: 'An old steamer with tired engines that laid the mines off Auckland which sank the liner Niagara and her gold. She crossed every ocean in 511 days, often towing or being nursed by her consorts.',
    hull: { form: 'tub', z: [0, 6.2, 36, 6.2, 60, 6.2, 90, 7.4, 90, 8.8, 100, 9.6], bow: 'plumb', rake: 1.4, stern: 'counter', ports: 1, plank: true },
    parts: [
      ['h', 2.6, 10.6, 0.5, 2.4], ['h', 36.8, 56, 0.86, 2, { deck: 1 }], ['h', 47.6, 53.6, 0.5, 1.8], ['f', 51.2, 19.2, 5.7, 4.6, { cap: 'flat' }], ['h', 55.4, 62, 0.8, 5], ['h', 56, 61.8, 0.66, 2.4, { glass: 1 }], ['h', 57, 61, 0.4, 1.4], ['g', 'derange3', 58.6, 0, 0.3],
      ['h', 17, 25, 0.4, 0.9], ['h', 30.6, 35.8, 0.4, 0.9], ['h', 64, 69.6, 0.4, 0.9], ['h', 74.4, 82, 0.4, 0.9], ['m', 28, 35, 'pole', { r: 0.9, at: 27, yards: [30, 2] }], ['m', 71.8, 35, 'pole', { r: 0.9, at: 27, yards: [30, 2] }], ['m', 83.6, 19, 'pole', { r: 0.7, at: 18, yards: [] }],
      ['k', 27, 0.14, 5, -8, 0.3], ['k', 29, 0.14, 5, 7, 0.3], ['k', 72.8, 0.14, 5, 7, 0.3], ['k', 84.4, 0.14, 4, 6, 0.3], ['o', [40, 45.4], 0.74, 8, 0.7], ['v', [43, 49, 54.2], 0.4, 0.5],
    ],
    guns: [['de15_45', 92, 0.4, 0.1], ['de15_45', 66, 0.66, 0.1], ['de15_45', 14, 0, 0.1], ['de15_45', 7.6, 0, 0.1], ['de37', [58, 38.4], 0.44, 0.1], ['de20t', 4, 0, 0.1], ['de20', 94.6, 0, 0.1], ['det2', 33, 0.78, 0.1], ['mineemc', 6, 0.7]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'm43', name: 'M 601', cls: 'Type 1943 minesweeper', nation: 'Germany', type: 'PG', role: 'Minesweeper', batch: ['m35', 'Type 1943', 'Longer and built from seven welded sections brought by train, with exhaust turbines on the old engines.'], year: 1944, dim: [67.8, 9, 2.7], t: [582, 821], kts: 16.7, power: '2,400 ihp, 2 shafts, triple expansion', crew: 107, range: '3,600 nm at 10 kts',
    blurb: 'A wartime answer to bombed shipyards: yards from Toulon to Königsberg were to send sections to be welded together in weeks. Eighteen were finished, and they swept mines for the Allies after the surrender.',
    hull: { z: [0, 2.4, 63, 2.7, 63, 4, 100, 5.6], rake: 2.6, stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 24.4, 63, 0.5, 1.5], ['h', 37.4, 44, 0.44, 1.8], ['f', 54.4, 10.8, 3.6, 2.5, { cap: 'slant', rake: 0.5 }], ['b', 62.6, 72.6, 0.6, 'slab', 2, { top: 9.6, r: 1 }], ['h', 72.6, 78, 0.44, 2.2, { r: 1 }], ['m', 65, 21, 'tripod', { legs: 1.4, at: 16.6, r: 0.4, yards: [15.6, 2] }], ['g', 'fumo63', 66.8, 0, 13], ['m', 45, 10, 'pole', { yards: [8.6, 1] }], ['o', [59], 0.66, 5.5, 0.5], ['r', [48], 0.6], ['l', [69], 0, 0.6], ['k', 4, 0.3, 3, -3, 0.4]],
    guns: [['de105_65s', [84, 19.4], 0, 0.1], ['de37s', [75.6, 27.6], 0, 0.1], ['de20q', 40.6, 0, 0.1], ['de20t', 68, 0.7], ['dcrail', 6, 0.5]],
  },
];
