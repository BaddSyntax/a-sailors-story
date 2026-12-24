import type { Plan } from './shipplan.ts';

/* American classes that Conway shows no usable drawing of. The layout comes from top and side views of the ship or a close sister elsewhere;
   the note above each entry says from what. Dimensions, guns, speed and years are from the books. */
export const PLANS_USA_MORE: Plan[] = [
  // plan view of 1984 for the layout; heights after the California class
  {
    id: 'virginia78', name: 'USS Virginia (CGN-38)', num: '38', cls: 'Virginia class', nation: 'USA', type: 'CG', year: 1983, dim: [178.3, 19.2, 6.4], t: [8623, 11000], kts: 30, power: '60,000 shp, 2 reactors, 2 shafts', crew: 519, range: 'Unlimited by fuel',
    blurb: 'The last nuclear cruisers of the US Navy, with a twin-arm launcher and a 5-inch gun at each end. Their reactors made them dear to run, and all four were gone by 1998, long before their hulls were worn out.',
    hull: { z: [0, 7.2, 30, 7.2, 62, 7.8, 100, 10.6], stern: 'transom', rake: 6.4, sd: 0.8, sw: 0.6, ports: 1 },
    parts: [['p', 9.4, 7], ['h', 27, 62, 0.66, 3.2], ['h', 28.4, 44.6, 0.52, 4.4], ['g', 'spg51', 29.8, 0, 0.3], ['g', 'spg51', 33.4, 0, 2.2], ['h', 45.6, 58.6, 0.76, 4.6], ['m', 40.4, 31, 'tower', { at: 31, r: 3, yards: [28, 7] }], ['g', 'sps40', 40.4, 0, 31.2], ['b', 50.6, 58, 0.62, 'late', 1, { top: 18.6 }], ['m', 49, 32, 'tower', { at: 32, r: 3.2, yards: [28, 6] }], ['m', 47, 46, 'pole', { yards: [39, 3] }], ['g', 'sps48', 49.4, 0, 32.2], ['g', 'urn20', 47, 0, 46], ['g', 'spq9', 53.4, 0, 0.3], ['g', 'spg60', 56.4, 0, 0.3], ['g', 'slq32', 52, 0.72, 0.2], ['o', [34, 41], 0.82, 8, 0.4]],
    guns: [['us5_54', [64.4, 25], 0, 0.1], ['sm2mk26', [74.6, 16.4], 0, 0.1], ['harpoon', 60.4, 0.3, 0.1], ['phalanx', 46.6, 0.6, 0.1], ['mk32', 44.4, 0.84]],
  },
  // top view for the layout; heights after the Mahan class
  {
    id: 'farragut34', name: 'USS Farragut (1941)', num: '348', cls: 'Farragut class', nation: 'USA', type: 'DD', year: 1941, dim: [104, 10.44, 3.53], t: [1358, 2064], kts: 36.5, power: '42,800 shp, 2 shafts', crew: 160, range: '5,980 nm at 12 kts',
    blurb: 'The first new American destroyers after fourteen years, and the first with the 5-inch/38 gun that the whole navy came to rely on. Monaghan and Hull capsized in the typhoon of December 1944 with most of their crews.',
    hull: { z: [0, 2.9, 64, 3.1, 64, 5.2, 100, 6.4], rake: 1.6, ports: 1, stern: 'round' },
    parts: [['h', 15.4, 24.4, 0.5, 2.2], ['h', 41.6, 62.4, 0.5, 2.2], ['h', 65, 80.6, 0.54, 2.6], ['b', 63.4, 71.6, 0.56, 'usdd', 2, { top: 13.2 }], ['g', 'mk33', 67.4, 0, 0.7], ['f', 50.4, 13, 2.8, 2.1, { rake: 0.7, base: 0.8 }], ['f', 58.6, 14.4, 2.8, 2.1, { rake: 0.7, base: 0.8 }], ['m', 63, 27.6, 'pole', { rake: 1, yards: [24.6, 2.4] }], ['m', 21.8, 20, 'pole', { yards: [17, 1.2] }], ['l', [54.4], 0, 1.6], ['l', [23.4], 0, 0.8], ['o', [55.4, 61.4], 0.74, 6.6, 0.8]],
    guns: [['us5_38s', [84.9, 77.6], 0, 0.05], ['us5_38o', [45, 18.5, 10.2], 0, 0.05], ['mk15q', [37, 29.2], 0, 0.1], ['us50s', [73.4, 48], 0.44, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // top view for the layout; heights after the Somers class
  {
    id: 'porter', name: 'USS Porter', num: '356', cls: 'Porter class', nation: 'USA', type: 'DD', role: 'Destroyer leader', year: 1940, dim: [116.1, 11.28, 3.96], t: [1834, 2597], kts: 37, power: '50,000 shp, 2 shafts', crew: 194, range: '6,500 nm at 12 kts',
    blurb: 'Leaders for the new destroyer squadrons, with eight 5-inch guns in four enclosed twin mounts that could not be raised against aircraft. Porter was lost off Santa Cruz in October 1942 to a torpedo, very likely a stray American one.',
    hull: { z: [0, 3.2, 62, 3.2, 62, 5.5, 100, 7], rake: 1.4, ports: 1, stern: 'round' },
    parts: [['h', 22.4, 37, 0.5, 2.4], ['h', 26.8, 34.6, 0.44, 1.8], ['h', 45.6, 52.4, 0.56, 2.4], ['h', 61, 78.6, 0.54, 2.6], ['h', 62, 71, 0.56, 2.4], ['b', 61.8, 69, 0.54, 'usdd', 1, { top: 14.4 }], ['g', 'mk33', 65.8, 0, 0.8], ['f', 48.6, 13.6, 3, 2.4, { rake: 0.5, base: 0.6 }], ['f', 58.6, 15.4, 3, 2.4, { rake: 0.5, base: 2.4 }], ['m', 61.4, 30, 'tripod', { legs: 1.4, rake: 0.6, yards: [26, 2.6] }], ['m', 31.6, 23, 'tripod', { legs: 1.8, yards: [19, 1.8] }], ['g', 'mk33', 29.4, 0, 0.5], ['o', [63.4], 0.94, 8, 1.2], ['w', 87, 0.8]],
    guns: [['us5_38t', [81.7, 74.8, 24.6, 17.4], 0, 0.05], ['mk15q', [41, 53.8], 0, 0.1], ['us11q', 71.4, 0, 0.2], ['us11q', 35, 0.3, 0.1], ['us50s', 48.8, 0.6, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // top view for the layout; heights after the Benham class
  {
    id: 'sims', name: 'USS Sims', num: '409', cls: 'Sims class', nation: 'USA', type: 'DD', year: 1941, dim: [106.2, 10.97, 3.91], t: [1764, 2313], kts: 35, power: '50,000 shp, 2 shafts', crew: 192, range: '6,500 nm at 12 kts',
    blurb: 'The first American destroyers with the Mark 37 director, and the last with a single funnel. Dive bombers sank Sims in the Coral Sea in May 1942 while she was guarding the oiler Neosho.',
    hull: { z: [0, 3, 63, 3.1, 63, 5.4, 100, 6.7], rake: 1.6, ports: 1, stern: 'round' },
    parts: [['h', 19.6, 32, 0.5, 2.2], ['h', 43.6, 58.6, 0.4, 2.2], ['h', 60, 80, 0.58, 2.4], ['h', 61.6, 71.4, 0.62, 2.2], ['b', 62.6, 70, 0.56, 'usdd', 1, { top: 12.4 }], ['g', 'mk37fd', 66.4, 0, 1], ['f', 56.4, 15, 4.4, 2.8, { rake: 0.7, base: 0.8 }], ['m', 61, 28.6, 'pole', { rake: 1.6, yards: [25, 2.4] }], ['m', 31.6, 13, 'pole', { yards: [12, 0.8] }], ['o', [58.8], 0.76, 7, 1.6], ['v', [44.6], 0.24, 0.3]],
    guns: [['us5_38s', [83, 76.6, 22.7, 15], 0, 0.05], ['us5_38o', 28.8, 0, 0.05], ['mk15q', [38.6, 48.8], 0, 0.1], ['us50s', [72, 31, 60], 0.5, 0.1], ['dcrail', 2.5, 0.35]],
  },
  // 1973 side view of the unconverted sister for hull, funnels, mast and bridge; which gun gave way to what is from general knowledge
  {
    id: 'fletcherdde', name: 'USS Nicholas (1951)', num: '449', cls: 'Fletcher class, DDE conversion', nation: 'USA', type: 'DD', role: 'Escort destroyer', year: 1951, dim: [114.5, 12, 4.2], t: [2150, 2950], kts: 35, power: '60,000 shp, 2 shafts', crew: 260, range: '4,490 nm at 15 kts',
    blurb: 'Eighteen Fletchers gave up three of their five guns and half their torpedo tubes to hunt fast submarines. Nicholas, commissioned in 1942, fought in three wars and was not stricken until 1970.',
    hull: { z: [0, 3.2, 50, 3.4, 100, 6.8], rake: 1.8, ports: 1 },
    parts: [['h', 17.8, 34.6, 0.5, 2.3], ['h', 43, 53.4, 0.5, 2], ['h', 55, 60.4, 0.5, 2], ['h', 60.4, 80, 0.6, 2.2], ['h', 62.6, 74, 0.6, 1.8], ['b', 64.4, 72.6, 0.54, 'usdd', 1, { top: 11.4 }], ['g', 'mk37_25', 67.4, 0, 0.6], ['f', 45.9, 12.6, 3.2, 2.4, { rake: 0.4, base: 0.6 }], ['f', 57.9, 13.4, 3.2, 2.4, { rake: 0.4, base: 0.6 }], ['m', 62.6, 28.6, 'tripod', { legs: 3.4, rake: 0.4, at: 19.8, r: 1, yards: [24.6, 2.6] }], ['g', 'sps6', 63.2, 0, 20.2], ['g', 'sps10', 62.2, 0, 28.6], ['m', 34, 15, 'pole', { yards: [13, 1] }], ['g', 'mk63', 31.6, 0, 0.8], ['o', [61.6], 0.78, 7.5, 0.6], ['r', [38, 54], 0.52]],
    guns: [['us5_38s', [84, 14.6], 0, 0.05], ['alfa', 77.6, 0, 0.1], ['us3_50t', 24, 0, 0.1], ['us3_50t', 50.6, 0.5, 0.1], ['us21t', 40, 0.62], ['hedgehog', 73.6, 0.82, 0.1], ['us20t', [70, 19.6], 0.5, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // 1973 side view of a sister, then rebuilt again, for hull and funnels; weapons and masts from general knowledge
  {
    id: 'carpenter', name: 'USS Carpenter', num: '825', cls: 'Gearing class, DDE conversion', nation: 'USA', type: 'DD', role: 'Escort destroyer', year: 1956, dim: [119.2, 12.5, 4.3], t: [2425, 3500], kts: 32, power: '60,000 shp, 2 shafts', crew: 300, range: '4,500 nm at 20 kts',
    blurb: 'Laid down as a Gearing and finished in 1949 as a submarine killer without a single 5-inch gun. Carpenter later got the rapid-firing 3-inch/70, a mounting so complicated that few ships kept it for long.',
    hull: { z: [0, 2.9, 52, 3.2, 100, 6.6], rake: 2.4, ports: 1 },
    parts: [['h', 17, 57, 0.52, 2.4], ['h', 57, 82.6, 0.62, 2.4], ['h', 58, 74, 0.64, 2.4], ['b', 62.6, 73, 0.6, 'late', 1, { top: 13.4 }], ['g', 'mk56', 66.6, 0, 0.6], ['g', 'mk56', 29.6, 0, 0.6], ['f', 42, 13, 3.4, 2.4, { rake: 0.7, base: 0.6 }], ['f', 56.6, 15.4, 3.4, 2.4, { rake: 0.7, base: 0.6 }], ['m', 60.8, 30, 'tripod', { at: 22, r: 1.1, legs: 2.4, yards: [26, 2.8] }], ['g', 'sps6', 61.2, 0, 22.4], ['g', 'sps10', 60.6, 0, 30], ['m', 34.6, 15, 'pole', { yards: [13, 1.4] }], ['o', [51.4], 0.78, 7.5, 0.4], ['r', [38, 46], 0.52]],
    guns: [['us3_70', [86.6, 13], 0, 0.05], ['alfa', [79.4, 22.4], 0, 0.1], ['us21t', 48.6, 0.64], ['us20t', [70, 26], 0.56, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // side view of a sister of 1973
  {
    id: 'tacoma', name: 'USS Pueblo (PF-13)', num: '13', cls: 'Asheville and Tacoma classes', nation: 'USA', type: 'PG', role: 'Patrol frigate', year: 1944, dim: [92.6, 11.43, 3.86], t: [1509, 2238], kts: 20, power: '5,500 ihp, 2 shafts, triple expansion', crew: 190, range: '9,500 nm at 12 kts',
    blurb: 'The British River class built by American merchant yards and manned largely by the Coast Guard. They came late to the Atlantic battle, and many were lent to the Soviet Navy in Alaska in 1945 before other fleets took them over.',
    hull: { z: [0, 2.4, 33.6, 2.5, 33.6, 4.2, 74, 4.6, 100, 6.4], rake: 2, stern: 'cruiser', ports: 2, form: 'cr', sd: 0.6, sw: 0.3 },
    parts: [['h', 17, 33, 0.52, 2.2], ['h', 54, 73.4, 0.56, 2.5], ['h', 73.4, 79, 0.5, 3], ['h', 59, 72, 0.56, 2], ['b', 63, 69.8, 0.44, 'usdd', 1, { top: 11.6 }], ['f', 51.8, 11.6, 3, 2.6], ['m', 58.3, 27.8, 'pole', { yards: [23, 2.2, 15, 1.4] }], ['g', 'sa', 58.3, 0, 27.8], ['g', 'su', 67, 0, 1], ['m', 36.8, 13, 'tripod', { legs: -1.4, r: 0, yards: [11.6, 1] }], ['o', [49.4], 0.78, 8, 0.9], ['v', [46, 55.4], 0.34, 0.4], ['r', [41, 28], 0.6]],
    guns: [['us3_50', [86.3, 76.6, 22.6], 0, [0.4, 0.1, 0.1]], ['us40t', 40, 0.62, 0.3], ['us20', [70.6, 56.6, 62], 0.64, 0.1], ['us20', 30.4, 0.4, 0.1], ['hedgehog', 81.6, 0, 0.05], ['dcrail', 2.8, 0.4], ['kgun', [14.6, 11.6, 8.6], 0.78]],
  },
  // top view for the layout; heights after the Edsall class
  {
    id: 'evarts', name: 'USS Evarts', num: '5', cls: 'Evarts class', nation: 'USA', type: 'DD', role: 'Destroyer escort', year: 1943, dim: [88.2, 10.7, 3], t: [1140, 1430], kts: 21, power: '6,000 bhp, 2 shafts, diesel-electric', crew: 156, range: '6,000 nm at 12 kts',
    blurb: 'The first destroyer escorts, ordered for Britain as well as the US Navy and cut short to fit the slipways. They were too short for torpedo tubes, but they had the sonar, the Hedgehog and the depth charges that mattered.',
    hull: { z: [0, 2.8, 50, 3, 66, 3.5, 82, 4.9, 100, 6.4], rake: 1.4, ports: 1 },
    parts: [['h', 17.4, 34.8, 0.44, 2.2], ['h', 45, 59, 0.5, 2.2], ['h', 60, 81, 0.5, 2.7], ['b', 61.6, 71, 0.5, 'usdd', 2, { top: 12.2 }], ['f', 51.4, 11.8, 3, 2.3, { base: 1.2 }], ['m', 59.6, 24, 'pole', { rake: 0.8, yards: [20, 2.2] }], ['g', 'sa', 58.8, 0, 24], ['g', 'sg', 59, 0, 15], ['m', 36, 12.6, 'pole', { yards: [11, 1] }], ['o', [57], 0.78, 7, 1.2], ['r', [42, 58], 0.52]],
    guns: [['us3_50', [86.6, 76.8, 20.8], 0, [0.8, 0.1, 0.1]], ['us11q', 31.6, 0, 0.2], ['hedgehog', 82, 0, 0.05], ['us20', [73.4, 50, 46.8, 39.4], 0.6, 0.1], ['dcrail', 2.6, 0.4], ['kgun', [13.6, 11.4, 9.2, 7], 0.78]],
  },
];
