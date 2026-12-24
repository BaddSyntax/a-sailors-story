import type { Plan } from './shipplan.ts';

/* Groups and refits of Japanese capital ships and cruisers whose first or last form differs from the one in the other sheets. */
export const PLANS_ASIA_GROUPS: Plan[] = [
  {
    id: 'hiei14', name: 'Hiei (1914)', cls: 'Kongo class, as built', nation: 'Japan', type: 'BB', role: 'Battlecruiser', year: 1914, dim: [214.6, 28, 8.4], t: [27500, 32200], kts: 27.5, power: '64,000 shp, 4 shafts', crew: 1221, range: '8,000 nm at 14 kts', arm: [203, 57, 229, 0.1],
    batch: ['hiei14', '1914, as built', 'A battlecruiser of 27 knots with three funnels, two tripod masts and thin decks.'],
    blurb: 'Kongo came from Vickers and three sisters followed in Japan. They were the first ships at sea with 14-inch guns, and in the First World War the Royal Navy asked in vain to borrow them.',
    flush: 1, hull: { z: [0, 5.2, 32.4, 5.1, 32.4, 8.3, 72, 7.9, 100, 8.6], rake: 2, bow: 'clipper', stern: 'round', ports: 1 },
    parts: [['h', 40, 58, 0.5, 1.6], ['h', 40, 41.8, 0.24, 7.2], ['h', 60, 69.4, 0.5, 4.2, { deck: 1, r: 1 }], ['h', 60.4, 65.4, 0.36, 3], ['b', 62.6, 65, 0.4, 'open', 2, { top: 20.4 }], ['g', 'brrange9', 66.4, 0, 0.6], ['f', 44.4, 21.4, 6.8, 4, { cap: 'flat' }], ['f', 53, 21.4, 4.2, 4, { cap: 'flat' }], ['f', 57.2, 24.4, 5.2, 4.2, { cap: 'flat' }], ['m', 48.1, 68, 'tripod', { at: 35.4, r: 1.9, legs: 3.4, yards: [41, 6, 56, 3] }], ['m', 61.8, 68, 'tripod', { at: 35.4, r: 1.9, legs: 4, yards: [45, 5, 56, 3] }], ['o', [43, 50.4, 55.6], 0.72, 11, 0.8], ['o', [25.4], 0.5, 10, 1.2], ['l', [40.9], 0, 0.2], ['l', [47, 60.6], 0.24, 5], ['v', [47.2, 51, 54.6], 0.36, 0.5], ['n', 4, 86], ['w', 83, 1]],
    guns: [['jp36_45', [75.8, 69.8, 36.8, 17.6], 0, [0.6, 3.8, 1.6, 0.8]], ['jp15_50c', [73, 69.2, 65, 59.4, 55.4, 50.4, 41, 37.4], 0, 0.1], ['jp8_40', [66, 58, 46, 42], 0.62, 0.1], ['uk21s', [80, 60, 40, 22], 0.62, -9.6]],
  },
  {
    id: 'yamashiro17', name: 'Yamashiro (1917)', cls: 'Fuso class, as built', nation: 'Japan', type: 'BB', year: 1917, dim: [202.7, 28.7, 8.7], t: [30600, 35900], kts: 22.5, power: '40,000 shp, 4 shafts', crew: 1193, range: '8,000 nm at 14 kts', arm: [305, 50, 305, 0.15],
    batch: ['yamashiro17', '1917, as built', 'Two funnels, tripod masts, 22 knots, ten metres shorter and with thin decks.'],
    blurb: 'Twelve 14-inch guns made the pair the most heavily armed battleships in the world when they joined the fleet. Yamashiro later flew the first aircraft off a Japanese battleship, from a platform on a turret.',
    flush: 1, hull: { z: [0, 5, 25, 4.8, 25, 7.4, 76, 7, 100, 7.2], rake: 1.2, bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 28, 31, 0.4, 3.4, { deck: 1 }], ['h', 28.2, 29.4, 0.24, 6], ['h', 36, 47, 0.5, 1.4, { deck: 1 }], ['h', 57, 72.4, 0.5, 2.8, { deck: 1, r: 1 }], ['h', 59.8, 68, 0.4, 2.8], ['b', 63.6, 67.2, 0.4, 'open', 1, { top: 16.4 }], ['g', 'brrange9', 65.4, 0, 0.6], ['f', 44.4, 22.4, 5.2, 4.2, { cap: 'flat' }], ['f', 59.2, 23.6, 4.6, 4.2, { cap: 'flat' }], ['m', 29.4, 37.6, 'tripod', { at: 24.4, r: 1.5, legs: 2, yards: [31, 4] }], ['m', 62.8, 62, 'tripod', { at: 37, r: 2, legs: 4.2, yards: [46, 5] }], ['h', 62.2, 63.4, 0.12, 8], ['h', 61, 63.8, 0.3, 1.2, { z: 17.4 }], ['h', 61, 63.8, 0.34, 0.9, { z: 20 }], ['l', [61.6, 63.3], 0.22, 0.05], ['l', [28.2], 0, 0.3], ['k', 31, 0.2, 12, 5], ['o', [35.4, 47.6], 0.76, 10, 0.8], ['o', [41], 0.7, 9, 0.8], ['v', [42, 47.2, 57.6], 0.36, 0.5], ['n', 3, 88]],
    guns: [['jp36_45', [77.2, 70.4, 54.2, 38.2, 24.2, 17.4], 0, [0.6, 0.8, 0.8, 0.8, 4, 0.8]], ['jp15_50c', [74.8, 70, 65, 62, 56.8, 49.4, 41.6, 35.4, 31.4], 0, 0.1], ['jp8_40', [68, 46], 0.52, 0.1], ['uk21s', [80, 48, 20], 0.62, -9]],
  },
  {
    id: 'ise18', name: 'Ise (1918)', cls: 'Ise class, as built', nation: 'Japan', type: 'BB', year: 1918, dim: [205.8, 28.7, 8.8], t: [31260, 36500], kts: 23, power: '45,000 shp, 4 shafts', crew: 1360, range: '9,680 nm at 14 kts', arm: [305, 55, 305, 0.15],
    batch: ['ise18', '1918, as built', 'Six 14-inch turrets in three pairs, two funnels, tripod masts and 5.5-inch guns in the side.'],
    blurb: 'An improved Fuso with the six turrets grouped in pairs. The 5.5-inch gun came in with her, because its shell was as heavy as a Japanese gunner could be expected to lift all day.',
    flush: 1, hull: { z: [0, 5, 43, 4.8, 43, 8, 100, 7.6], rake: 2.4, bow: 'clipper', stern: 'round', ports: 1 },
    parts: [['h', 23.4, 30.4, 0.5, 2.9, { deck: 1 }], ['h', 25.4, 27.8, 0.4, 5.6], ['h', 26, 28.8, 0.3, 1.2], ['h', 49.4, 61, 0.5, 2, { deck: 1 }], ['h', 49.4, 53, 0.4, 2.6], ['h', 61, 69, 0.5, 2.2, { deck: 1, r: 1 }], ['h', 60.8, 67.4, 0.42, 2.8], ['b', 64.6, 67.4, 0.4, 'open', 1, { top: 16.2 }], ['g', 'brrange9', 66.3, 0, 0.6], ['f', 50.8, 22, 4.6, 4.2, { cap: 'flat' }], ['f', 60, 25, 5, 4.2, { cap: 'flat' }], ['m', 26.9, 62, 'tripod', { at: 35, r: 1.7, legs: -7, yards: [44, 5, 53, 3] }], ['m', 64.4, 52, 'tripod', { at: 37.6, r: 2, legs: 4, yards: [44, 4.6] }], ['h', 63.6, 64.8, 0.12, 9.2], ['h', 62.6, 65.2, 0.34, 1.2, { z: 18 }], ['h', 62.4, 65, 0.36, 0.9, { z: 21.4 }], ['l', [63, 64.6], 0.24, 0.05], ['l', [49], 0.24, 0.2], ['k', 57, 0.2, 13, -5], ['o', [55.4], 0.4, 11, 0.8], ['o', [33.8, 43], 0.76, 9, 1.4], ['v', [53.4, 57], 0.4, 0.5], ['n', 3, 88]],
    guns: [['jp36_45', [77.9, 71, 45.2, 38.8, 22.4, 15.8], 0, [0.6, 3.2, 0.8, 1.4, 3.6, 1]], ['jp14_50c', [75.6, 72, 68.4, 65, 61.4, 57.6, 54, 50.4, 47.6], 0, 0.1], ['jp14_50', 65.6, 0.72, 0.1], ['jp8_40', [57, 29.4], 0.5, 0.1], ['uk21s', [80, 52, 20], 0.62, -9]],
  },
  {
    id: 'nagato20', name: 'Nagato (1920)', cls: 'Nagato class, as built', nation: 'Japan', type: 'BB', year: 1920, dim: [215.8, 29, 9.1], t: [32720, 38500], kts: 26.5, power: '80,000 shp, 4 shafts', crew: 1333, range: '5,500 nm at 16 kts', arm: [305, 70, 305, 0.3],
    batch: ['nagato20', '1920, as built', 'Two straight funnels, a slim six-legged foremast and 26 knots, faster than the world was told.'],
    blurb: 'First battleship anywhere with 16-inch guns, and the first designed wholly in Japan. Her true speed of over 26 knots stayed secret until 1937, and she won the race home to rescue Tokyo after the earthquake of 1923.',
    flush: 1, hull: { z: [0, 4.6, 27, 4.7, 27, 7, 70, 6.8, 100, 6.8], rake: 3, bow: 'spoon', stern: 'cruiser', ports: 1 },
    parts: [['h', 34, 42, 0.44, 2.6, { deck: 1 }], ['h', 42, 53, 0.36, 2.8], ['h', 53, 70.6, 0.72, 2.8, { deck: 1, r: 1 }], ['h', 61.4, 66.4, 0.42, 5.4], ['h', 64, 66.4, 0.26, 4], ['g', 'jprange6', 65.4, 0, 0.8], ['b', 61, 64.2, 0.4, 'pagoda', 6, { top: 38.6 }], ['g', 'jprange3', 62.6, 0, 0.6], ['h', 38.4, 40.8, 0.3, 6], ['f', 48.8, 23, 5.6, 4.4, { cap: 'flat' }], ['f', 57.3, 25, 5.6, 4.4, { cap: 'flat' }], ['m', 41.6, 60, 'tripod', { at: 31.4, r: 1.7, legs: 4, yards: [35, 7, 46, 3] }], ['l', [39.4], 0, 0.3], ['o', [45.4], 0.76, 11, 0.6], ['o', [52.6], 0.5, 10, 0.4], ['k', 54.4, 0.2, 9, -5], ['v', [46, 51.4, 54.6], 0.3, 0.5], ['w', 86, 1]],
    guns: [['jp41_45', [76.6, 69.7, 28, 21], 0, [0.6, 3.8, 3, 0.8]], ['jp14_50c', [68.8, 64.4, 60.4, 56.4, 52.2, 37.4], 0, 0.1], ['jp14_50c', [66.6, 62.4, 58.4, 54.6], 0.72, 2.7], ['jp8_40', [44, 38], 0.5, 0.1], ['uk21s', [80, 74], 0.62, -9.4]],
  },
];
