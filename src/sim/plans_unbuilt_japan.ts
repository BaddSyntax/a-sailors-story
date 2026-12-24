import type { Plan } from './shipplan.ts';

const AMAGI: Plan = {
  id: 'amagi23', name: 'Amagi (1920 design)', cls: 'Amagi class', nation: 'Japan', type: 'BB', role: 'Battlecruiser', year: 1923, dim: [251.8, 30.8, 9.5], t: [41217, 47000], kts: 30, power: '131,200 shp, 4 shafts', crew: 1600, range: '8,000 nm at 14 kts', arm: [254, 98, 280, 0.45],
  blurb: 'Laid down in December 1920 with ten 41 cm guns and 30 knots. The Washington Treaty let Japan finish two of the class as carriers instead. The earthquake of 1923 broke Amagi on the slip, Akagi was launched as a carrier, and the other two were scrapped.',
  hull: { z: [0, 5.8, 70, 5.8, 100, 8], rake: 3, bow: 'spoon', stern: 'cruiser', sd: 0.36, ports: 1, plank: true },
  parts: [['h', 32, 68.2, 0.72, 2.5, { deck: 1, r: 1 }], ['h', 43.6, 53, 0.4, 2.4], ['h', 56.6, 68, 0.44, 3, { r: 1 }], ['h', 62.6, 67.6, 0.42, 5.4, { r: 1 }], ['h', 65, 67.4, 0.26, 3, { r: 1 }], ['g', 'jprange6', 66, 0, 0.8], ['b', 61.6, 64.8, 0.36, 'pagoda', 6, { top: 37 }], ['g', 'jprange3', 63, 0, 0.6], ['h', 44, 46.6, 0.28, 4.6], ['f', 50.6, 22, 6.6, 5, { cap: 'flat' }], ['f', 58.8, 24, 6.2, 5, { cap: 'flat' }], ['m', 46.4, 56, 'tripod', { at: 31, r: 1.7, legs: 4, yards: [35, 7, 46, 3] }], ['g', 'jprange3', 44.8, 0, 0.6], ['k', 48.2, 0.2, 10, 5], ['o', [54.6], 0.6, 11, 0.6], ['o', [36], 0.6, 10, 0.6], ['l', [53, 61.4], 0.3, 1], ['v', [47.6, 55, 60.8], 0.3, 0.6], ['w', 85, 1.1]],
  guns: [['jp41_45', [76.1, 69.7, 40, 29.2, 22.8], 0, [0.6, 3.6, 0.5, 3.4, 0.6]], ['jp14_50c', [65.6, 61.6, 57.4, 53, 48.6, 44.4, 38, 34], 0.72, 2.6], ['jp12_45h', [55.8, 48.2], 0.42, 0.1], ['jp61fix', [80, 74, 26, 20], 0.6]], labels: { main: '41 cm guns', sec: '14 cm guns' },
};
/** Capital ships of the Japanese 8-8 fleet, stopped by the Washington Treaty, and the battleship meant to follow Yamato. */
export const PLANS_UNBUILT_JAPAN: Plan[] = [
  {
    id: 'tosa', name: 'Tosa', cls: 'Tosa class', nation: 'Japan', type: 'BB', year: 1922, dim: [231.7, 30.5, 9.4], t: [39900, 44200], kts: 26.5, power: '91,000 shp, 4 shafts', crew: 1333, range: '6,500 nm at 14 kts', arm: [280, 102, 305, 0.45],
    blurb: 'Launched in December 1921, seven weeks before the Washington Treaty stopped her. The empty hull was used for tests of shells and mines, and what the navy learned went into Yamato. Her sister Kaga was finished as an aircraft carrier.',
    hull: { z: [0, 5, 25, 5.2, 66, 6.2, 100, 8], rake: 3, bow: 'spoon', stern: 'cruiser', sd: 0.36, ports: 1, plank: true },
    parts: [['h', 44.6, 64.6, 0.74, 2.5, { deck: 1, r: 1 }], ['h', 45, 64.2, 0.42, 2.6, { r: 1 }], ['h', 58, 64.2, 0.42, 5.6, { r: 1 }], ['h', 61.6, 64, 0.26, 3, { r: 1 }], ['g', 'jprange6', 62.8, 0, 0.8], ['b', 57.8, 61.2, 0.36, 'pagoda', 6, { top: 40 }], ['g', 'jprange3', 59.4, 0, 0.6], ['h', 44.6, 47.4, 0.28, 4], ['f', 53.6, 25, 7.6, 5.6, { cap: 'flat', base: 1.4 }], ['m', 47.2, 61, 'tripod', { at: 33, r: 1.7, legs: 4, yards: [38, 7, 50, 3] }], ['g', 'jprange3', 45.4, 0, 0.6], ['k', 49.6, 0.2, 10, 5], ['o', [50.6], 0.6, 11, 0.6], ['o', [36], 0.7, 10, 0.6], ['l', [56.4, 50.6], 0.3, 1], ['v', [49.4, 56.6], 0.3, 0.6], ['w', 85, 1.1]],
    guns: [['jp41_45', [74.8, 67.8, 41, 31, 24], 0, [0.6, 3.8, 0.8, 3.4, 0.6]], ['jp14_50c', [61.6, 58, 54.2, 50.6, 47], 0.74, 2.6], ['jp14_50c', [75, 67.6, 63.8, 59.9, 56], 0, -0.2], ['jp8_40', [57, 49], 0.42, 0.1], ['jp61fix', [80, 72, 27, 20], 0.6]], labels: { main: '41 cm guns', sec: '14 cm guns' },
  },
  AMAGI,
  {
    ...AMAGI, id: 'kii', name: 'Kii', cls: 'Kii class', role: undefined, year: 1926, dim: [250, 30.8, 9.7], t: [42600, 48500], kts: 29.8, arm: [292, 120, 280, 0.45],
    blurb: 'Amagi with thicker armor in place of a knot of speed, ordered in 1921 to end the split between battleship and battlecruiser. Two were given out to the yards and two more planned. None was laid down before the Washington Treaty.',
  },
  {
    id: 'no13', name: 'No. 13 class', cls: 'No. 13 class', nation: 'Japan', type: 'BB', year: 1927, dim: [274.4, 30.8, 9.8], t: [47500, 53000], kts: 30, power: '150,000 shp, 4 shafts', crew: 1800, range: '8,000 nm at 14 kts', arm: [330, 127, 330, 0.45],
    blurb: 'Last four ships of the 8-8 program, with eight 46 cm guns and 30 knots, twenty years before Yamato carried guns of that size. They had numbers and no names, and the Washington Treaty ended them before a yard began work.',
    hull: { z: [0, 5.8, 65, 5.9, 100, 7.9], rake: 3, bow: 'spoon', stern: 'cruiser', sd: 0.36, ports: 1, plank: true },
    parts: [['h', 31, 61.6, 0.74, 2.7, { deck: 1, r: 1 }], ['h', 32.6, 37.4, 0.4, 4], ['h', 46, 54.4, 0.42, 3], ['h', 54.8, 61.6, 0.44, 6, { r: 1 }], ['h', 59, 61.4, 0.36, 5.4, { r: 1 }], ['g', 'jprange6', 60, 0, 0.8], ['b', 55, 58.6, 0.36, 'pagoda', 7, { top: 48 }], ['g', 'jprange3', 56.6, 0, 0.6], ['f', 49.8, 31, 9.6, 6.4, { cap: 'flat', base: 2.6 }], ['m', 36.4, 63, 'tripod', { at: 37.4, r: 1.8, legs: 4.4, yards: [41, 7, 52, 3] }], ['h', 33.4, 35, 0.2, 3.4], ['g', 'jprange3', 34.2, 0, 0.6], ['k', 38.4, 0.2, 11, 5], ['o', [43], 0.4, 12, 0.6], ['o', [41], 0.72, 10, 0.6], ['l', [45, 54], 0.36, 1], ['v', [39.8, 45.4], 0.36, 0.6], ['w', 85, 1.1]],
    guns: [['jp46_45t', [72.6, 65.2, 27.6, 20.4], 0, [0.6, 4.6, 4.6, 0.6]], ['jp14_50c', [59.4, 55.4, 51.6, 47.8, 44, 40, 36, 32.6], 0.74, 2.6], ['jp12_45h', [53.8, 47, 41.6, 38.2], 0.44, 0.1], ['jp61fix', [80, 74, 26, 20], 0.6]], labels: { main: '46 cm guns', sec: '14 cm guns' },
  },
  // No drawing is known: the papers were burned in 1945. Yamato's hull and tower, with the guns the surviving notes give her.
  {
    id: 'a150', name: 'Design A-150', cls: 'A-150, "Super Yamato"', nation: 'Japan', type: 'BB', year: 1947, dim: [263, 38.9, 10.8], t: [65000, 72500], kts: 27, power: '150,000 shp, 4 shafts', crew: 2400, range: '7,200 nm at 16 kts', arm: [457, 230, 800, 0.5],
    blurb: 'Six 51 cm guns on a hull like Yamato\'s, planned for two ships in the program of 1942. Two trial guns were begun, then the war took the steel and the yards. Nearly all the papers were burned in 1945, so most of what you see is a guess.',
    hull: { z: [0, 6.4, 20.8, 6.4, 21, 8.6, 38, 8.8, 72, 6.4, 100, 9.8], rake: 5, bow: 'bulb', stern: 'round', ports: 1, plank: true, sw: 0.2 },
    parts: [['h', 31.6, 55.4, 0.56, 3.6, { r: 1 }], ['h', 35, 51.6, 0.42, 3.2, { r: 1 }], ['h', 35, 38, 0.24, 4], ['b', 35, 37.8, 0.2, 'tower', 1, { top: 24 }], ['g', 'jprange10', 36.4, 0, 0.5], ['h', 46, 51.6, 0.36, 3, { r: 1 }], ['b', 47, 51.2, 0.3, 'tower', 6, { top: 36 }], ['g', 'jprange15', 49, 0, 0.5], ['f', 41.6, 30, 10, 6.6, { rake: 4.4, cap: 'cowl' }], ['m', 38.8, 42, 'tripod', { legs: -4, rake: 3, yards: [32, 5] }], ['g', 't21', 38.8, 0, 33], ['g', 't94', 44, 0.3, 1], ['k', 3, 0, 10, 3], ['c', 8, 0.62, 19, 180], ['l', [40, 43.4], 0.36, 0.6], ['w', 90, 1.1]],
    guns: [['jp51_45t', [70.2, 60.8, 25.8], 0, [0.4, 4.4, 0.4]], ['jp10_65', [53, 50, 47, 44, 41, 38, 35], 0.76, 0.3], ['jp10_65', [51.6, 45.4, 39.4], 0.5, 0.3], ['jp25tr', [54.4, 32.6], 0.4, 0.4], ['jp25tr', [77, 80, 18, 14], 0.6]], labels: { main: '51 cm guns' },
  },
];
