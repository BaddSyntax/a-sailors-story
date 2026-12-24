import type { Plan } from './shipplan.ts';

/* American classes for which the books show no usable drawing. Dimensions, guns, speed and years are from the books;
   where things stand is worked out from what is generally known of each class and from its nearest relative in the game.
   Every entry carries the note "no drawing", with the relative it leans on. */
export const PLANS_USA_MORE: Plan[] = [
  // no drawing: after the California class
  {
    id: 'virginia78', name: 'USS Virginia (CGN-38)', num: '38', cls: 'Virginia class', nation: 'USA', type: 'CG', year: 1983, dim: [178.3, 19.2, 6.4], t: [8623, 11000], kts: 30, power: '60,000 shp, 2 reactors, 2 shafts', crew: 519, range: 'Unlimited by fuel',
    blurb: 'The last nuclear cruisers of the US Navy, with a twin-arm launcher and a 5-inch gun at each end. Their reactors made them dear to run, and all four were gone by 1998, long before their hulls were worn out.',
    hull: { z: [0, 7.2, 30, 7.2, 62, 7.8, 100, 10.6], stern: 'transom', rake: 6.4, sd: 0.8, sw: 0.6, ports: 1 },
    parts: [['p', 8.4, 7], ['h', 31.6, 66.4, 0.62, 4.6], ['h', 33.4, 45.4, 0.52, 3.6], ['h', 49.6, 64.8, 0.62, 3.6], ['g', 'spg51', 34.8, 0, 0.3], ['h', 36.6, 39.4, 0.32, 2.6], ['g', 'spg51', 38, 0, 0.3], ['m', 42.8, 31, 'tower', { at: 31, r: 3, yards: [] }], ['g', 'sps40', 42.8, 0, 31.2], ['b', 55.6, 64.4, 0.54, 'late', 1, { top: 19 }], ['m', 53.2, 32, 'tower', { at: 32, r: 3.4, yards: [28, 5] }], ['m', 51.4, 46, 'pole', { yards: [39, 3] }], ['g', 'sps48', 54, 0, 32.2], ['g', 'urn20', 51.4, 0, 46], ['g', 'spq9', 58.2, 0, 0.3], ['g', 'spg60', 61.6, 0, 0.3], ['g', 'slq32', 48, 0.5, 0.2], ['o', [47.6], 0.84, 8, 0.5]],
    guns: [['us5_54', [72, 26.6], 0, 0.1], ['sm2mk26', [81.4, 18.4], 0, 0.1], ['harpoon', 67.8, 0.4, 0.1], ['phalanx', 47, 0.62, 0.1], ['mk32', 42, 0.8]],
  },
  // no drawing: after the Mahan class
  {
    id: 'farragut34', name: 'USS Farragut (1941)', num: '348', cls: 'Farragut class', nation: 'USA', type: 'DD', year: 1941, dim: [104, 10.44, 3.53], t: [1358, 2064], kts: 36.5, power: '42,800 shp, 2 shafts', crew: 160, range: '5,980 nm at 12 kts',
    blurb: 'The first new American destroyers after fourteen years, and the first with the 5-inch/38 gun that the whole navy came to rely on. Monaghan and Hull capsized in the typhoon of December 1944 with most of their crews.',
    hull: { z: [0, 2.9, 64, 3.1, 64, 5.2, 100, 6.4], rake: 1.6, ports: 1, stern: 'round' },
    parts: [['h', 17, 31, 0.42, 2.2], ['h', 44, 62, 0.42, 2], ['h', 65, 80.4, 0.5, 2.6], ['b', 64, 71, 0.54, 'usdd', 2, { top: 13.2 }], ['g', 'mk33', 67.6, 0, 0.7], ['f', 49.6, 12.8, 2.8, 2.1, { rake: 0.7, base: 0.8 }], ['f', 59.4, 14.4, 2.8, 2.1, { rake: 0.7, base: 0.8 }], ['m', 63, 27.6, 'pole', { rake: 1, yards: [24.6, 2.4] }], ['m', 29.4, 22, 'pole', { yards: [18, 1.2] }], ['l', [53.6], 0, 2], ['l', [28], 0, 0.8], ['o', [56], 0.74, 7, 1.2], ['v', [52, 46], 0.3, 0.3]],
    guns: [['us5_38s', [84.6, 77.6], 0, 0.05], ['us5_38o', [24.8, 19, 11.6], 0, [0.05, 0.05, 0.05]], ['mk15q', [41, 33.6], 0, 0.1], ['us50s', [74, 47], 0.4, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // no drawing: hull of the Somers class, two funnels and two tripod masts
  {
    id: 'porter', name: 'USS Porter', num: '356', cls: 'Porter class', nation: 'USA', type: 'DD', role: 'Destroyer leader', year: 1940, dim: [116.1, 11.28, 3.96], t: [1834, 2597], kts: 37, power: '50,000 shp, 2 shafts', crew: 194, range: '6,500 nm at 12 kts',
    blurb: 'Leaders for the new destroyer squadrons, with eight 5-inch guns in four enclosed twin mounts that could not be raised against aircraft. Porter was lost off Santa Cruz in October 1942 to a torpedo, very likely a stray American one.',
    hull: { z: [0, 3.2, 62, 3.2, 62, 5.5, 100, 7], rake: 1.4, ports: 1, stern: 'round' },
    parts: [['h', 13.6, 33, 0.5, 2.4], ['h', 26.8, 32.6, 0.42, 2.4], ['h', 46.6, 61.6, 0.46, 2.4], ['h', 62.4, 81.6, 0.54, 2.6], ['h', 62.6, 72.8, 0.56, 2.4], ['b', 62.8, 70, 0.54, 'usdd', 1, { top: 14.4 }], ['g', 'mk33', 66.6, 0, 0.8], ['f', 49.6, 13.6, 3, 2.4, { rake: 0.5, base: 0.8 }], ['f', 58.4, 15.6, 3, 2.4, { rake: 0.5, base: 0.8 }], ['m', 61.8, 30, 'tripod', { legs: 2.6, rake: 0.6, yards: [26, 2.6] }], ['m', 31.6, 23, 'tripod', { legs: 2, yards: [19, 1.8] }], ['g', 'mk33', 28.6, 0, 0.5], ['l', [54], 0.24, 1.8], ['o', [55.4], 0.74, 7.5, 1], ['v', [47.6, 52], 0.32, 0.3]],
    guns: [['us5_38t', [86.4, 78.4, 19.6, 10.4], 0, 0.05], ['mk15q', [43, 36.4], 0, 0.1], ['us11q', [73.8, 24.6], 0, [0.2, 0.2]], ['us50s', 65, 0.6, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // no drawing: after the Benham class
  {
    id: 'sims', name: 'USS Sims', num: '409', cls: 'Sims class', nation: 'USA', type: 'DD', year: 1941, dim: [106.2, 10.97, 3.91], t: [1764, 2313], kts: 35, power: '50,000 shp, 2 shafts', crew: 192, range: '6,500 nm at 12 kts',
    blurb: 'The first American destroyers with the Mark 37 director, and the last with a single funnel. Dive bombers sank Sims in the Coral Sea in May 1942 while she was guarding the oiler Neosho.',
    hull: { z: [0, 3, 63, 3.1, 63, 5.4, 100, 6.7], rake: 1.6, ports: 1, stern: 'round' },
    parts: [['h', 16.4, 34.6, 0.48, 2.2], ['h', 46, 58, 0.42, 2.4], ['h', 63.4, 79.6, 0.58, 2.4], ['h', 63.6, 71.4, 0.6, 2.2], ['b', 62.6, 69.8, 0.56, 'usdd', 1, { top: 12.4 }], ['g', 'mk37fd', 66, 0, 1], ['f', 53, 15, 4.6, 2.9, { rake: 0.7, base: 1.2 }], ['m', 60.6, 28.6, 'pole', { rake: 1.6, yards: [25, 2.4] }], ['m', 33, 13, 'pole', { yards: [12, 0.8] }], ['l', [48], 0.2, 0.8], ['o', [59.6], 0.74, 7, 1.6], ['v', [56.6, 49], 0.3, 0.3]],
    guns: [['us5_38s', [84, 77, 21.4, 12.4], 0, 0.05], ['us5_38o', 29.4, 0, 0.05], ['mk15q', 41, 0, 0.1], ['us50s', [73, 26, 57], 0.44, 0.1], ['dcrail', 2.5, 0.35]],
  },
  // no drawing: after the Sampson class, with twin tubes
  {
    id: 'tucker16', name: 'USS Jacob Jones', num: '61', cls: 'Tucker class', nation: 'USA', type: 'DD', year: 1917, dim: [96.1, 9.3, 2.9], t: [1090, 1205], kts: 29.5, power: '17,000 shp, 2 shafts', crew: 99, range: '2,500 nm at 20 kts',
    blurb: 'Oil-burning "thousand tonners" that were among the first American warships to reach Queenstown in 1917. Jacob Jones was the first American destroyer lost to an enemy: U-53 torpedoed her that December, and the U-boat\'s captain radioed for help for the survivors.',
    hull: { z: [0, 3, 71, 2.9, 71, 5, 100, 5.8], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.6 },
    parts: [['h', 13, 20, 0.5, 2.1], ['h', 27, 34, 0.3, 1.9], ['b', 73.4, 79, 0.52, 'open', 2, { top: 9.4 }], ['f', 46.4, 9.6, 1.9, 1.6, { base: 0.8 }], ['f', 51.4, 9.6, 1.9, 1.6, { base: 0.8 }], ['f', 58.6, 9.6, 1.9, 1.6, { base: 0.8 }], ['f', 63.6, 9.6, 1.9, 1.6, { base: 0.8 }], ['m', 71.6, 27, 'pole', { rake: 0.8, yards: [20, 1.7] }], ['m', 17, 25, 'pole', { rake: 0.8, yards: [18, 1.6] }], ['l', [14.6], 0, 1.2], ['l', [74.6], 0, 0.8], ['o', [55], 0.76, 7, 0.8], ['v', [49, 61], 0.3, 0.32]],
    guns: [['us4_50', [85.2, 8.6], 0, 0.05], ['us4_50', 67.8, 0.6, 0.05], ['us21t', [40, 23.6], 0.62], ['dcrail', 2.8, 0.35]],
  },
  // no drawing: as the Tucker class, shorter, funnels in two pairs further apart
  {
    id: 'obrien', name: "USS O'Brien", num: '51', cls: "O'Brien class", nation: 'USA', type: 'DD', year: 1915, dim: [93.1, 9.5, 2.9], t: [1050, 1171], kts: 29, power: '17,000 shp, 2 shafts', crew: 101, range: '2,500 nm at 20 kts',
    blurb: "The Cassin design again with the new 21-inch torpedo in place of the 18-inch. Ericsson of this class picked up survivors off Nantucket in October 1916, when U-53 sank five ships in one day under the eyes of the American destroyers.",
    hull: { z: [0, 2.9, 70, 2.8, 70, 4.9, 100, 5.7], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.4 },
    parts: [['h', 13.4, 19, 0.46, 1.9], ['h', 29, 33, 0.3, 1.6], ['b', 73, 78.4, 0.5, 'open', 2, { top: 8.8 }], ['f', 45, 9, 1.7, 1.5, { base: 0.8 }], ['f', 50, 9, 1.7, 1.5, { base: 0.8 }], ['f', 58.6, 9, 1.7, 1.5, { base: 0.8 }], ['f', 63.6, 9, 1.7, 1.5, { base: 0.8 }], ['m', 71, 25, 'pole', { rake: 0.6, yards: [18, 1.7] }], ['m', 16, 17, 'pole', { rake: 0.4, yards: [13, 1.4] }], ['l', [73.8], 0, 0.8], ['o', [54.4], 0.76, 6.6, 0.6], ['v', [47.6, 61], 0.28, 0.32]],
    guns: [['us4_50', [84.6, 8.6], 0, 0.05], ['us4_50', 67, 0.6, 0.05], ['us21t', [38.6, 23.4], 0.62]],
  },
  // no drawing: as O'Brien, even row of four funnels, 18-inch tubes
  {
    id: 'cassin', name: 'USS Cassin', num: '43', cls: 'Cassin and Aylwin classes', nation: 'USA', type: 'DD', year: 1917, dim: [93.1, 9.2, 3], t: [1010, 1235], kts: 29, power: '16,000 shp, 2 shafts', crew: 98, range: '2,500 nm at 20 kts',
    blurb: 'The first of the "thousand tonners", a third bigger than the destroyers before them and the first with 4-inch guns. A torpedo from U-61 blew off most of Cassin\'s stern off Ireland in October 1917, and she still got home.',
    hull: { z: [0, 2.8, 69.4, 2.7, 69.4, 4.8, 100, 5.5], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.4 },
    parts: [['h', 14, 20, 0.44, 1.8], ['h', 28, 32.6, 0.3, 1.6], ['b', 72.4, 77.4, 0.5, 'open', 2, { top: 8.6 }], ['f', 44, 8.6, 2, 1.5, { base: 0.8 }], ['f', 50, 8.6, 2, 1.5, { base: 0.8 }], ['f', 56, 8.6, 2, 1.5, { base: 0.8 }], ['f', 62, 8.6, 2, 1.5, { base: 0.8 }], ['m', 70.2, 23, 'pole', { rake: 0.4, yards: [17, 1.7] }], ['m', 17, 21, 'pole', { rake: 0.3, yards: [13.6, 1.5] }], ['l', [73], 0, 0.8], ['l', [18.6], 0, 0.8], ['o', [53], 0.76, 6.6, 0.6], ['v', [47, 59], 0.28, 0.32]],
    guns: [['us4_50', [84, 8.6], 0, 0.05], ['us4_50', 66, 0.6, 0.05], ['us18tt', [38, 23.4], 0.6], ['dcrail', 2.8, 0.35]],
  },
  // no drawing: after the Paulding class; how the four funnels were grouped differed from yard to yard
  {
    id: 'smith09', name: 'USS Smith', num: '17', cls: 'Smith class', nation: 'USA', type: 'DD', year: 1909, dim: [89.6, 7.9, 2.4], t: [700, 900], kts: 28, power: '10,000 shp, 3 shafts', crew: 87, range: '2,800 nm at 10 kts',
    blurb: 'The first American destroyers with turbines, and the last that burned coal. Everything about them was light, and later crews called them and the ships that followed the flivvers, after the cheap little motor car.',
    hull: { z: [0, 1.9, 72, 2.1, 72, 4.1, 100, 4.9], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.4 },
    parts: [['h', 22, 27, 0.46, 1.9], ['b', 72.6, 78, 0.5, 'open', 2, { top: 8.2 }], ['f', 43.6, 7.8, 1.5, 1.4, { base: 0.7 }], ['f', 48, 7.8, 1.5, 1.4, { base: 0.7 }], ['f', 57, 7.8, 1.5, 1.4, { base: 0.7 }], ['f', 61.4, 7.8, 1.5, 1.4, { base: 0.7 }], ['m', 71.4, 19, 'pole', { rake: 0.3, yards: [16.6, 1.6] }], ['m', 21, 18, 'pole', { rake: 0.3, yards: [12.6, 1.4] }], ['l', [74], 0, 0.8], ['o', [52.6], 0.74, 6, 0.6], ['v', [46, 59.4], 0.24, 0.3]],
    guns: [['us3_50', [86.4, 15.8, 7], 0, 0.05], ['us3_50', 68.8, 0.6, 0.05], ['us18td', [66, 37, 30], 0, 0.05]],
  },
  // no drawing: Fletcher hull after the hand-made ship and the Gearing plan
  {
    id: 'fletcherdde', name: 'USS Nicholas (1951)', num: '449', cls: 'Fletcher class, DDE conversion', nation: 'USA', type: 'DD', role: 'Escort destroyer', year: 1951, dim: [114.5, 12, 4.2], t: [2150, 2950], kts: 35, power: '60,000 shp, 2 shafts', crew: 260, range: '4,490 nm at 15 kts',
    blurb: 'Eighteen Fletchers gave up three of their five guns and half their torpedo tubes to hunt fast submarines. Nicholas, commissioned in 1942, fought in three wars and was not stricken until 1970.',
    hull: { z: [0, 3.2, 50, 3.4, 100, 6.8], rake: 1.8, ports: 1 },
    parts: [['h', 16, 60, 0.48, 2.3], ['h', 61, 82, 0.6, 2.2], ['h', 62, 73, 0.6, 2.3], ['b', 63.4, 71.6, 0.54, 'usdd', 1, { top: 12.6 }], ['g', 'mk37_25', 66.4, 0, 0.8], ['f', 45, 13, 3.2, 2.4, { rake: 0.6, base: 0.8 }], ['f', 57.4, 14.4, 3.2, 2.4, { rake: 0.6, base: 0.8 }], ['m', 61.2, 28, 'tripod', { legs: 2.2, rake: 0.6, at: 21, r: 1, yards: [24, 2.6] }], ['g', 'sps6', 61.6, 0, 21.4], ['g', 'sps10', 60.6, 0, 28], ['m', 29.6, 14, 'pole', { yards: [12, 1] }], ['g', 'mk63', 32, 0, 1], ['o', [53.4], 0.74, 7.5, 0.6], ['r', [41, 48], 0.52]],
    guns: [['us5_38s', [83.6, 12.4], 0, 0.05], ['alfa', 77, 0, 0.1], ['us3_50t', 24, 0, 0.1], ['us3_50t', 38, 0.44, 0.1], ['mk15q', 51.4, 0, 0.1], ['hedgehog', 72.4, 0.54, 0.1], ['us20t', [68, 19], 0.5, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // no drawing: Gearing hull, larger bridge
  {
    id: 'carpenter', name: 'USS Carpenter', num: '825', cls: 'Gearing class, DDE conversion', nation: 'USA', type: 'DD', role: 'Escort destroyer', year: 1956, dim: [119.2, 12.5, 4.3], t: [2425, 3500], kts: 32, power: '60,000 shp, 2 shafts', crew: 300, range: '4,500 nm at 20 kts',
    blurb: 'Laid down as a Gearing and finished in 1949 as a submarine killer without a single 5-inch gun. Carpenter later got the rapid-firing 3-inch/70, a mounting so complicated that few ships kept it for long.',
    hull: { z: [0, 2.9, 52, 3.2, 100, 6.6], rake: 2.4, ports: 1 },
    parts: [['h', 17, 57, 0.52, 2.4], ['h', 57, 82.6, 0.62, 2.4], ['h', 58, 74, 0.64, 2.4], ['b', 62.6, 73, 0.6, 'late', 1, { top: 13.4 }], ['g', 'mk56', 66.6, 0, 0.6], ['g', 'mk56', 29.6, 0, 0.6], ['f', 42, 13, 3.4, 2.4, { rake: 0.7, base: 0.6 }], ['f', 56.6, 15.4, 3.4, 2.4, { rake: 0.7, base: 0.6 }], ['m', 60.8, 30, 'tripod', { at: 22, r: 1.1, legs: 2.4, yards: [26, 2.8] }], ['g', 'sps6', 61.2, 0, 22.4], ['g', 'sps10', 60.6, 0, 30], ['m', 34.6, 15, 'pole', { yards: [13, 1.4] }], ['o', [51.4], 0.78, 7.5, 0.4], ['r', [38, 46], 0.52]],
    guns: [['us3_70', [86.6, 13], 0, 0.05], ['alfa', [79.4, 22.4], 0, 0.1], ['mk15q', 49.4, 0, 0.1], ['us20t', [70, 26], 0.56, 0.1], ['dcrail', 2.6, 0.35]],
  },
  // no drawing: merchant-style frigate hull of the British River type
  {
    id: 'tacoma', name: 'USS Pueblo (PF-13)', num: '13', cls: 'Asheville and Tacoma classes', nation: 'USA', type: 'PG', role: 'Patrol frigate', year: 1944, dim: [92.6, 11.43, 3.86], t: [1509, 2238], kts: 20, power: '5,500 ihp, 2 shafts, triple expansion', crew: 190, range: '9,500 nm at 12 kts',
    blurb: 'The British River class built by American merchant yards and manned largely by the Coast Guard. They came late to the Atlantic battle, and many were lent to the Soviet Navy in Alaska in 1945 before other fleets took them over.',
    hull: { z: [0, 3.2, 21, 3, 21, 5.3, 70, 5.4, 100, 7.4], rake: 2, stern: 'cruiser', ports: 2, form: 'cr', sd: 0.6, sw: 0.3 },
    parts: [['h', 31, 52, 0.5, 1.9], ['h', 58, 79.4, 0.52, 2.3], ['h', 60, 70.6, 0.5, 2.2], ['b', 62, 70, 0.46, 'usdd', 1, { top: 13.6 }], ['f', 48.6, 14.4, 3.4, 2.7, { base: 1 }], ['m', 59.4, 29, 'tripod', { legs: 2, yards: [25, 2.4] }], ['g', 'sa', 59.4, 0, 29], ['g', 'su', 66.6, 0, 1.4], ['m', 30, 16, 'pole', { yards: [14, 1.2] }], ['g', 'hfdf', 30, 0, 16], ['o', [54.6], 0.72, 8, 1], ['v', [44, 53], 0.36, 0.45], ['r', [40, 60], 0.72], ['g', 'mk51', 36, 0, 0.6]],
    guns: [['us3_50', [86.2, 76.6, 25.4], 0, [0.2, 0.1, 0.2]], ['us40t', 34, 0.6, 0.1], ['us20', [68, 56, 72], 0.62, 0.1], ['us20', 13, 0.46, 0.1], ['hedgehog', 81.6, 0, 0.05], ['dcrail', 2.8, 0.4], ['kgun', [16, 13, 10], 0.78]],
  },
  // no drawing: after the Edsall class, shorter and without torpedo tubes
  {
    id: 'evarts', name: 'USS Evarts', num: '5', cls: 'Evarts class', nation: 'USA', type: 'DD', role: 'Destroyer escort', year: 1943, dim: [88.2, 10.7, 3], t: [1140, 1430], kts: 21, power: '6,000 bhp, 2 shafts, diesel-electric', crew: 156, range: '6,000 nm at 12 kts',
    blurb: 'The first destroyer escorts, ordered for Britain as well as the US Navy and cut short to fit the slipways. They were too short for torpedo tubes, but they had the sonar, the Hedgehog and the depth charges that mattered.',
    hull: { z: [0, 2.8, 50, 3, 66, 3.5, 82, 4.9, 100, 6.4], rake: 1.4, ports: 1 },
    parts: [['h', 16, 24, 0.42, 2.2], ['h', 28, 63, 0.48, 2.2], ['h', 62, 81, 0.46, 2.7], ['b', 61, 72, 0.5, 'usdd', 2, { top: 12.2 }], ['f', 48.6, 11.8, 3, 2.5, { base: 1.4 }], ['m', 60.4, 24, 'pole', { rake: 1, yards: [20, 2.2] }], ['g', 'sa', 59.4, 0, 24], ['g', 'sg', 59.6, 0, 15], ['m', 33.6, 12.6, 'pole', { yards: [11, 1] }], ['o', [54.4], 0.74, 7, 1.2], ['r', [43, 58], 0.52]],
    guns: [['us3_50', [86.6, 77.8, 20], 0, [0.8, 0.1, 0.1]], ['us11q', 30.4, 0, 0.2], ['hedgehog', 82.6, 0, 0.05], ['us20', [74, 68, 42, 37], 0.5, 0.1], ['dcrail', 2.6, 0.4], ['kgun', [13.6, 11.4, 9.2, 7], 0.78]],
  },
];
