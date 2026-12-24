import type { Plan } from './shipplan.ts';

/** Dutch ships of the Second World War that the East Indies squadron fought with, and their relations. */
export const PLANS_NORDIC: Plan[] = [
  {
    id: 'deruyter36', name: 'HNLMS De Ruyter', cls: 'De Ruyter', nation: 'Netherlands', type: 'CL', role: 'Light cruiser', year: 1942, dim: [170.9, 15.7, 5.1], t: [6442, 7548], kts: 32, power: '66,000 shp, 2 shafts', crew: 435, range: '6,800 nm at 12 kts', arm: [50, 30, 30],
    blurb: 'Built on a depression budget with one gun fewer than her size allowed, but with the best light anti-aircraft battery of any cruiser of her day. Karel Doorman led the Allied squadron from her in the Java Sea, where a Japanese torpedo set her on fire on 27 February 1942.',
    hull: { z: [0, 3.8, 21, 3.7, 21, 6.4, 60, 6.4, 100, 7.4], bow: 'raked', rake: 1.2, stern: 'cruiser', sd: 0.36, plank: true, ports: 2 },
    parts: [
      ['h', 28, 52, 0.62, 2.8, { deck: 1, w1: 0.5 }], ['h', 32, 42, 0.86, 2.6, { ch: 3 }], ['h', 29.4, 31.8, 0.3, 1.8, { r: 1 }], ['g', 'dir36', 30.6, 0, 0.4], ['g', 'nldct', 36, 0, 0.6],
      ['h', 43.6, 50, 0.2, 2.6], ['c', 47, 0, 17, 0], ['h', 54, 76.4, 0.5, 2.8, { r: 1 }], ['h', 55, 64, 0.3, 1.6], ['f', 56.8, 21.4, 6.6, 3.4, { cap: 'flat', base: 1.4 }], ['m', 55, 24.6, 'pole', { yards: [22.6, 2.6] }], ['l', [54.2], 0.2, 5],
      ['h', 64, 72, 0.66, 3.2, { r: 1 }], ['b', 65.4, 71.2, 0.42, 'tower', 4, { top: 23 }], ['h', 67, 69.8, 0.28, 2.6, { r: 1 }], ['g', 'nldct', 68.4, 0, 0.3], ['m', 65.9, 31, 'pole', { yards: [27, 2.6] }],
      ['k', 60.4, 0.24, 13, 6, 0.7], ['o', [58.6, 62.6], 0.76, 9, 0.6], ['o', [53, 20], 0.84, 8, 0.6], ['v', [30], 0.4, 0.45], ['w', 85.6, 0.8],
    ],
    guns: [['nl15_50t', [81, 25.2, 17.8], 0, 0.1], ['nl15_50', 74.6, 0, 0.1], ['uk40h', [37, 40], 0.62, 0.1], ['uk40h', 33.6, 0, 0.1], ['us50t', [70.6, 66.4], 0.5, 0.1]],
  },
  {
    id: 'java25', name: 'HNLMS Java', cls: 'Java class', nation: 'Netherlands', type: 'CL', role: 'Light cruiser', year: 1942, dim: [155.3, 16, 5.5], t: [6670, 8208], kts: 31, power: '72,000 shp, 3 shafts', crew: 525, range: '4,800 nm at 12 kts', arm: [75, 50, 100],
    blurb: 'Drawn with Krupp in 1915 and finished ten years later, when guns behind open shields were already out of date. Java was hit by a torpedo in the after magazine in the Java Sea on 27 February 1942 and lost with 512 men.',
    hull: { z: [0, 3.9, 19.8, 3.8, 19.8, 6.4, 60, 6.5, 100, 8.2], bow: 'plumb', rake: 0.4, stern: 'cruiser', sd: 0.36, plank: true, ports: 2, full: 1.8 },
    parts: [
      ['h', 25.4, 33.6, 0.5, 2.9, { deck: 1 }], ['h', 27, 31, 0.3, 1.6], ['g', 'derange4', 28.4, 0, 0.4], ['m', 30.6, 21, 'pole', { yards: [18, 3], r: 0.8 }], ['l', [32.4], 0, 0.6],
      ['h', 48.8, 56.6, 0.5, 2.6, { lean: 1 }], ['f', 52.6, 19.6, 6.8, 4.2, { cap: 'band', base: 2.6 }], ['h', 61.8, 69.6, 0.44, 2.6], ['f', 65.3, 19.6, 6.6, 4.2, { cap: 'band', base: 1 }],
      ['h', 69.6, 82.4, 0.52, 3, { deck: 1, r: 1 }], ['h', 69.8, 75.6, 0.44, 2.4, { r: 1 }], ['b', 70, 75.4, 0.46, 'open', 1, { top: 14.6 }], ['h', 69.8, 71.6, 0.2, 7.4, { r: 2 }], ['m', 70.6, 36, 'pole', { at: 25, r: 1.5, yards: [31, 4] }], ['g', 'derange4', 70.6, 0, 25.6], ['g', 'derange4', 73.6, 0, 0.5],
      ['k', 45.6, 0, 9, 6, 0.6], ['o', [38.4, 43.4], 0.5, 9.5, 0.7], ['o', [52], 0.85, 8, 0.6], ['v', [59.4, 47.4], 0.3, 0.5], ['l', [68], 0.6, 3], ['w', 91, 0.8],
    ],
    guns: [['nl15_50', [86.6, 22.4], 0, 0.1], ['nl15_50', 79, 0, 0.1], ['nl15_50', 15.6, 0, 0.1], ['nl15_50', [64, 57.6, 34.6], 0.78, 0.1], ['uk40s', [26.4, 36.6, 58.8, 74.8], 0.46, 0.1], ['us50t', 72.6, 0.5, 0.1]],
  },
  {
    id: 'tromp38', name: 'HNLMS Tromp', cls: 'Tromp class', nation: 'Netherlands', type: 'CL', role: 'Light cruiser', year: 1941, dim: [131.9, 12.4, 4.6], t: [3450, 4860], kts: 32.5, power: '56,000 shp, 2 shafts', crew: 309, range: '6,000 nm at 12 kts', arm: [15, 25, 25],
    blurb: 'Ordered as a flotilla leader and built as a cruiser in miniature, with six long 15 cm guns on 3,450 tons. Shot up in the Badung Strait, she missed the Java Sea for repairs in Australia, and lived to fight at Balikpapan and Surabaya.',
    hull: { z: [0, 3.3, 43, 3.4, 43, 5.8, 100, 7.4], bow: 'raked', rake: 3.4, stern: 'round', sd: 0.5, ports: 2 },
    parts: [
      ['h', 19, 38, 0.52, 2.5, { deck: 1, r: 2 }], ['h', 24.6, 28.8, 0.3, 1.4], ['g', 'dir36', 26.6, 0, 0.3], ['m', 30.2, 21, 'pole', { yards: [18, 2] }], ['l', [32], 0.24, 0.8],
      ['h', 45.6, 57, 0.4, 2.2], ['m', 46.8, 14, 'pole', { y: 0.62, yards: [13.6, 3.9] }], ['k', 46.8, 0.62, 7, 5, 0.6], ['h', 57, 80, 0.48, 2.6, { r: 1 }], ['f', 61.8, 17.6, 6.4, 3.8, { cap: 'cowl', base: 1.2 }],
      ['h', 66, 73.6, 0.66, 2.4, { r: 1 }], ['b', 66.4, 73.2, 0.5, 'late', 2, { top: 16 }], ['g', 'nldct', 71, 0, 0.3], ['m', 66.8, 33, 'pole', { at: 24, r: 1.1, yards: [22.6, 4] }], ['g', 'dir36', 66.8, 0, 24.4],
      ['o', [54, 63], 0.8, 8, 0.5], ['o', [26.6], 0.8, 8, 0.6], ['v', [58.4], 0.36, 0.4], ['w', 90, 0.8],
    ],
    guns: [['nl15_50t', [85.6, 78.4, 15.6], 0, 0.1], ['uk40h', 21.6, 0.36, 0.1], ['ukt3', 39.8, 0.8, 0.1], ['us50t', [68, 57.4], 0.6, 0.1], ['dcrail', 1.8, 0.4]],
  },
  {
    id: 'vghent', name: 'HNLMS Kortenaer', cls: 'Admiralen class', nation: 'Netherlands', type: 'DD', role: 'Destroyer', batch: ['vghent', 'First group', 'Van Ghent, Evertsen, Kortenaer and Piet Hein: two 75 mm anti-aircraft guns and mine rails.'], year: 1942, dim: [98.2, 9.5, 3], t: [1316, 1650], kts: 36, power: '31,000 shp, 2 shafts', crew: 129, range: '3,200 nm at 15 kts',
    blurb: 'Eight destroyers with a Yarrow design, Swedish guns and a floatplane carried over the after torpedo tubes. All eight were lost in the first months of the war with Japan or before; Kortenaer broke in two within a minute of a torpedo hit in the Java Sea.',
    hull: { z: [0, 2.6, 60, 3, 60, 5.2, 100, 6.6], bow: 'raked', rake: 1.6, stern: 'cruiser', sd: 0.5, ports: 1 },
    parts: [
      ['h', 14, 21.6, 0.5, 2.3, { r: 1 }], ['h', 32, 35.4, 0.4, 2.7], ['m', 22.8, 13.5, 'pole', { yards: [11, 2] }], ['h', 25, 32.6, 0.3, 0.3, { z: 5 }], ['h', 42.6, 48.6, 0.36, 1.2], ['f', 45.8, 12.6, 3, 2.5, { cap: 'flat', base: 0.6 }],
      ['h', 50.4, 53.6, 0.7, 2.2], ['h', 55, 60, 0.4, 1.6], ['f', 58.6, 13.8, 3.4, 2.7, { cap: 'cowl', base: 1 }], ['h', 62, 80.6, 0.54, 2.3, { r: 1 }], ['h', 64.6, 74.4, 0.54, 2.2, { r: 1 }], ['b', 66, 74, 0.6, 'open', 1, { top: 12.4 }], ['g', 'derange3', 70.6, 0, 0.6], ['m', 65.6, 25, 'tripod', { legs: 2, at: 17, r: 0.7, yards: [19.6, 2.8] }],
      ['o', [55.4, 62.4], 0.76, 6.6, 0.5], ['l', [34.8], 0, 0.5], ['v', [49.6], 0.4, 0.35], ['w', 89.6, 0.6],
    ],
    guns: [['se120_50', [86, 78.6, 16.4, 10], 0, 0.1], ['uk3ha', 52, 0.5, 0.1], ['ukt3', 38.8, 0, 0.1], ['ukt3', 28.4, 0, 0.1, { z: 2.8 }], ['us50s', [71.6, 63.4], 0.56, 0.1], ['dcrail', 1.6, 0.5]],
  },
];
const V = PLANS_NORDIC.find((p) => p.id === 'vghent')!;
PLANS_NORDIC.push({
  ...V, id: 'vgalen', name: 'HNLMS Witte de With', batch: ['vghent', 'Second group', 'Van Galen, Witte de With, Banckert and Van Nes: a little heavier, one 75 mm gun and four 40 mm guns, no mines.'], t: [1316, 1680],
  blurb: 'The second four of the class gave up mine rails for four 40 mm guns. Van Galen was bombed off Rotterdam on the first day of the German invasion, and Witte de With came out of the Java Sea damaged by one of her own depth charges.',
  guns: [['se120_50', [86, 78.6, 16.4, 10], 0, 0.1], ['uk3ha', 33.6, 0, 0.1], ['uk40s', 52, 0.5, 0.1], ['uk40s', 61.2, 0.55, 0.1], ['ukt3', 38.8, 0, 0.1], ['ukt3', 28.4, 0, 0.1, { z: 2.8 }], ['us50s', 71.6, 0.56, 0.1], ['dcrail', 1.6, 0.5]],
});
