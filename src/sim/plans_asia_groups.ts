import type { Plan } from './shipplan.ts';

/* Groups and refits of Japanese capital ships and cruisers whose first or last form differs from the one in the other sheets. */
export const PLANS_ASIA_GROUPS: Plan[] = [
  {
    id: 'hiei14', name: 'Hiei (1914)', cls: 'Kongo class, as built', nation: 'Japan', type: 'BB', role: 'Battlecruiser', year: 1914, dim: [214.6, 28, 8.4], t: [27500, 32200], kts: 27.5, power: '64,000 shp, 4 shafts', crew: 1221, range: '8,000 nm at 14 kts', arm: [203, 57, 229, 0.1],
    batch: ['hiei14', '1914, as built', 'A battlecruiser of 27 knots with three funnels, two tripod masts and thin decks.'],
    blurb: 'Kongo came from Vickers and three sisters followed in Japan. They were the first ships at sea with 14-inch guns, and in the First World War the Royal Navy asked in vain to borrow them.',
    flush: 1, hull: { z: [0, 5.2, 32.4, 5.1, 32.4, 8.3, 72, 7.9, 100, 8.6], rake: 2, bow: 'clipper', stern: 'round', ports: 1 },
    parts: [['h', 40, 58, 0.5, 1.6], ['h', 40, 41.8, 0.24, 7.2], ['h', 60, 69.4, 0.5, 4.2, { deck: 1, r: 1 }], ['h', 60.4, 65.4, 0.36, 3], ['b', 62.6, 65, 0.4, 'open', 2, { top: 20.4 }], ['g', 'brrange9', 66.4, 0, 0.6], ['f', 44.4, 21.4, 6.8, 4, { cap: 'flat' }], ['f', 53, 21.4, 4.2, 4, { cap: 'flat' }], ['f', 57.2, 24.4, 5.2, 4.2, { cap: 'flat' }], ['m', 48.1, 68, 'tripod', { at: 35.4, r: 1.9, legs: 3.4, yards: [41, 6, 56, 3] }], ['m', 61.8, 68, 'tripod', { at: 35.4, r: 1.9, legs: 4, yards: [45, 5, 56, 3] }], ['o', [43, 50.4, 55.6], 0.72, 11, 0.8], ['o', [25.4], 0.5, 10, 1.2], ['l', [40.9], 0, 0.2], ['l', [47, 60.6], 0.24, 5], ['v', [47.2, 51, 54.6], 0.36, 0.5], ['n', 4, 86], ['w', 83, 1]],
    guns: [['jp36_45', [75.8, 69.8, 36.8, 17.6], 0, [0.6, 3.8, 1.6, 0.8]], ['jp15_50c', [73, 69.2, 65, 59.4, 55.4, 50.4, 41, 37.4], 0, 0.1], ['jp8_40', [66, 58, 46, 42], 0.62, 0.1], ['ukt1b', [80, 60, 40, 22], 0.6]],
  },
  {
    id: 'yamashiro17', name: 'Yamashiro (1917)', cls: 'Fuso class, as built', nation: 'Japan', type: 'BB', year: 1917, dim: [202.7, 28.7, 8.7], t: [30600, 35900], kts: 22.5, power: '40,000 shp, 4 shafts', crew: 1193, range: '8,000 nm at 14 kts', arm: [305, 50, 305, 0.15],
    batch: ['yamashiro17', '1917, as built', 'Two funnels, tripod masts, 22 knots, ten metres shorter and with thin decks.'],
    blurb: 'Twelve 14-inch guns made the pair the most heavily armed battleships in the world when they joined the fleet. Yamashiro later flew the first aircraft off a Japanese battleship, from a platform on a turret.',
    flush: 1, hull: { z: [0, 5, 25, 4.8, 25, 7.4, 76, 7, 100, 7.2], rake: 1.2, bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 28, 31, 0.4, 3.4, { deck: 1 }], ['h', 28.2, 29.4, 0.24, 6], ['h', 36, 47, 0.5, 1.4, { deck: 1 }], ['h', 57, 72.4, 0.5, 2.8, { deck: 1, r: 1 }], ['h', 59.8, 68, 0.4, 2.8], ['b', 63.6, 67.2, 0.4, 'open', 1, { top: 16.4 }], ['g', 'brrange9', 65.4, 0, 0.6], ['f', 44.4, 22.4, 5.2, 4.2, { cap: 'flat' }], ['f', 59.2, 23.6, 4.6, 4.2, { cap: 'flat' }], ['m', 29.4, 37.6, 'tripod', { at: 24.4, r: 1.5, legs: 2, yards: [31, 4] }], ['m', 62.8, 62, 'tripod', { at: 37, r: 2, legs: 4.2, yards: [46, 5] }], ['h', 62.2, 63.4, 0.12, 8], ['h', 61, 63.8, 0.3, 1.2, { z: 17.4 }], ['h', 61, 63.8, 0.34, 0.9, { z: 20 }], ['l', [61.6, 63.3], 0.22, 0.05], ['l', [28.2], 0, 0.3], ['k', 31, 0.2, 12, 5], ['o', [35.4, 47.6], 0.76, 10, 0.8], ['o', [41], 0.7, 9, 0.8], ['v', [42, 47.2, 57.6], 0.36, 0.5], ['n', 3, 88]],
    guns: [['jp36_45', [77.2, 70.4, 54.2, 38.2, 24.2, 17.4], 0, [0.6, 0.8, 0.8, 0.8, 4, 0.8]], ['jp15_50c', [74.8, 70, 65, 62, 56.8, 49.4, 41.6, 35.4, 31.4], 0, 0.1], ['jp8_40', [68, 46], 0.52, 0.1], ['ukt1b', [80, 48, 20], 0.6]],
  },
  {
    id: 'ise18', name: 'Ise (1918)', cls: 'Ise class, as built', nation: 'Japan', type: 'BB', year: 1918, dim: [205.8, 28.7, 8.8], t: [31260, 36500], kts: 23, power: '45,000 shp, 4 shafts', crew: 1360, range: '9,680 nm at 14 kts', arm: [305, 55, 305, 0.15],
    batch: ['ise18', '1918, as built', 'Six 14-inch turrets in three pairs, two funnels, tripod masts and 5.5-inch guns in the side.'],
    blurb: 'An improved Fuso with the six turrets grouped in pairs. The 5.5-inch gun came in with her, because its shell was as heavy as a Japanese gunner could be expected to lift all day.',
    flush: 1, hull: { z: [0, 5, 43, 4.8, 43, 8, 100, 7.6], rake: 2.4, bow: 'clipper', stern: 'round', ports: 1 },
    parts: [['h', 23.4, 30.4, 0.5, 2.9, { deck: 1 }], ['h', 25.4, 27.8, 0.4, 5.6], ['h', 26, 28.8, 0.3, 1.2], ['h', 49.4, 61, 0.5, 2, { deck: 1 }], ['h', 49.4, 53, 0.4, 2.6], ['h', 61, 69, 0.5, 2.2, { deck: 1, r: 1 }], ['h', 60.8, 67.4, 0.42, 2.8], ['b', 64.6, 67.4, 0.4, 'open', 1, { top: 16.2 }], ['g', 'brrange9', 66.3, 0, 0.6], ['f', 50.8, 22, 4.6, 4.2, { cap: 'flat' }], ['f', 60, 25, 5, 4.2, { cap: 'flat' }], ['m', 26.9, 62, 'tripod', { at: 35, r: 1.7, legs: -7, yards: [44, 5, 53, 3] }], ['m', 64.4, 52, 'tripod', { at: 37.6, r: 2, legs: 4, yards: [44, 4.6] }], ['h', 63.6, 64.8, 0.12, 9.2], ['h', 62.6, 65.2, 0.34, 1.2, { z: 18 }], ['h', 62.4, 65, 0.36, 0.9, { z: 21.4 }], ['l', [63, 64.6], 0.24, 0.05], ['l', [49], 0.24, 0.2], ['k', 57, 0.2, 13, -5], ['o', [55.4], 0.4, 11, 0.8], ['o', [33.8, 43], 0.76, 9, 1.4], ['v', [53.4, 57], 0.4, 0.5], ['n', 3, 88]],
    guns: [['jp36_45', [77.9, 71, 45.2, 38.8, 22.4, 15.8], 0, [0.6, 3.2, 0.8, 1.4, 3.6, 1]], ['jp14_50c', [75.6, 72, 68.4, 65, 61.4, 57.6, 54, 50.4, 47.6], 0, 0.1], ['jp14_50', 65.6, 0.72, 0.1], ['jp8_40', [57, 29.4], 0.5, 0.1], ['ukt1b', [80, 52, 20], 0.6]],
  },
  {
    id: 'nagato20', name: 'Nagato (1920)', cls: 'Nagato class, as built', nation: 'Japan', type: 'BB', year: 1920, dim: [215.8, 29, 9.1], t: [32720, 38500], kts: 26.5, power: '80,000 shp, 4 shafts', crew: 1333, range: '5,500 nm at 16 kts', arm: [305, 70, 305, 0.3],
    batch: ['nagato20', '1920, as built', 'Two straight funnels, a slim six-legged foremast and 26 knots, faster than the world was told.'],
    blurb: 'First battleship anywhere with 16-inch guns, and the first designed wholly in Japan. Her true speed of over 26 knots stayed secret until 1937, and she won the race home to rescue Tokyo after the earthquake of 1923.',
    flush: 1, hull: { z: [0, 4.6, 27, 4.7, 27, 7, 70, 6.8, 100, 6.8], rake: 3, bow: 'spoon', stern: 'cruiser', ports: 1 },
    parts: [['h', 34, 42, 0.44, 2.6, { deck: 1 }], ['h', 42, 53, 0.36, 2.8], ['h', 53, 70.6, 0.72, 2.8, { deck: 1, r: 1 }], ['h', 61.4, 66.4, 0.42, 5.4], ['h', 64, 66.4, 0.26, 4], ['g', 'jprange6', 65.4, 0, 0.8], ['b', 61, 64.2, 0.4, 'pagoda', 6, { top: 38.6 }], ['g', 'jprange3', 62.6, 0, 0.6], ['h', 38.4, 40.8, 0.3, 6], ['f', 48.8, 23, 5.6, 4.4, { cap: 'flat' }], ['f', 57.3, 25, 5.6, 4.4, { cap: 'flat' }], ['m', 41.6, 60, 'tripod', { at: 31.4, r: 1.7, legs: 4, yards: [35, 7, 46, 3] }], ['l', [39.4], 0, 0.3], ['o', [45.4], 0.76, 11, 0.6], ['o', [52.6], 0.5, 10, 0.4], ['k', 54.4, 0.2, 9, -5], ['v', [46, 51.4, 54.6], 0.3, 0.5], ['w', 86, 1]],
    guns: [['jp41_45', [76.6, 69.7, 28, 21], 0, [0.6, 3.8, 3, 0.8]], ['jp14_50c', [68.8, 64.4, 60.4, 56.4, 52.2, 37.4], 0, 0.1], ['jp14_50c', [66.6, 62.4, 58.4, 54.6], 0.72, 2.7], ['jp8_40', [44, 38], 0.5, 0.1], ['ukt1b', [80, 74], 0.6]],
  },
  // ---- cruisers
  ...cruisers(),
];

function cruisers(): Plan[] {
  const mikuma: Plan = {
    id: 'mikuma38', name: 'Mikuma (1938)', cls: 'Mogami class, 6-inch guns', nation: 'Japan', type: 'CL', role: 'Light cruiser', year: 1938, dim: [200.6, 19.2, 5.9], t: [11200, 13230], kts: 35, power: '152,000 shp, 4 shafts', crew: 850, range: '7,500 nm at 14 kts', arm: [100, 60, 25],
    batch: ['mikuma38', '1938, 6-inch guns', 'Fifteen 6.1-inch guns in triple turrets, a light cruiser on paper for the treaties.'],
    blurb: 'A light cruiser by treaty and a heavy cruiser in everything but the guns. The barbettes were drawn from the start for 8-inch twins, and the 6.1-inch triples taken out in 1939 went into Yamato.',
    hull: { z: [0, 2.8, 20, 4.3, 60, 4.7, 82, 5, 100, 7], rake: 5, sd: 0.4, bow: 'spoon' },
    parts: [['h', 28.6, 64, 0.52, 3], ['h', 40, 56, 0.32, 1.6], ['h', 57, 62.4, 0.58, 2.2, { r: 1 }], ['b', 57.6, 62, 0.54, 'ijn', 4, { top: 19.2 }], ['h', 58.4, 60, 0.2, 1.6], ['g', 'jprange6', 59.2, 0, 0.6], ['f', 49.4, 19.4, 8.6, 4, { rake: 1.6, to: [53.6] }], ['m', 56.6, 30, 'tripod', { legs: 1.8, yards: [25, 3.4] }], ['m', 40.2, 34, 'tripod', { legs: 2.6, yards: [25, 3] }], ['g', 'jprange6', 38, 0, 1.2], ['k', 39.2, 0, 7, -9], ['c', 33, 0.74, 19, 176], ['o', [45.2, 51.4], 0.72, 9, 0.6], ['l', [44.2], 0.3, 3], ['v', [47, 54.6], 0.28, 0.45], ['w', 90, 0.8]],
    guns: [['jp155', [80.6, 73.6, 67.9, 26.2, 20.4], 0, [0.5, 0.5, 3.3, 3.4, 0.5]], ['jp127hl', [51.6, 44.4], 0.78, 0], ['t93t', [41, 47.6], 0.82, 0.05], ['jp25t', [46.4, 54.4], 0.3], ['jp13t', 60.6, 0.74]],
  };
  const maya: Plan = {
    id: 'maya44', name: 'Maya (1944)', cls: 'Takao class, anti-aircraft cruiser', nation: 'Japan', type: 'CA', role: 'Anti-aircraft cruiser', year: 1944, dim: [203.8, 20.7, 6.4], t: [13350, 15159], kts: 34.2, power: '130,000 shp, 4 shafts', crew: 996, range: '8,500 nm at 14 kts', arm: [127, 35, 25],
    batch: ['atago', '1944, anti-aircraft cruiser', 'The third 8-inch turret gave way to two more twin 5-inch high-angle mounts, twelve guns in all.'],
    blurb: 'Bombed at Rabaul in November 1943 and rebuilt to guard the fleet against aircraft, with twelve 5-inch high-angle guns and thirteen triple 25 mm mounts. The submarine Dace sank her off Palawan the following October.',
    hull: { z: [0, 2.7, 20, 4.6, 46, 5.4, 74, 5.2, 88, 6, 100, 8], rake: 5, sd: 0.4, bow: 'spoon' },
    parts: [['h', 29, 72.6, 0.54, 2.6], ['h', 38.6, 57, 0.4, 2.4], ['h', 38.8, 45, 0.36, 3], ['h', 58.6, 68, 0.62, 3, { r: 1 }], ['b', 59.4, 67.6, 0.62, 'ijn', 4, { top: 20.6 }], ['h', 59.6, 64.6, 0.42, 3.4, { r: 1, glass: 1 }], ['g', 'jprange6', 60.2, 0, 0.8], ['g', 't94', 63.5, 0, 0.8], ['f', 53, 19.4, 7.6, 4, { rake: 2.2, to: [57] }], ['f', 47.7, 18, 6, 3.6], ['m', 57.4, 32, 'tripod', { legs: 2.8, yards: [30, 4.4] }], ['g', 't21', 57.4, 0, 32], ['m', 43.4, 35, 'tripod', { legs: 2.6, yards: [25, 3] }], ['g', 't13', 42.6, 0, 26], ['g', 'jprange6', 40.4, 0, 0.6], ['k', 42, 0, 7, -9], ['c', 34.4, 0.74, 19, 176], ['o', [65.4], 0.86, 9, 0.5], ['l', [50.4], 0.42, 2.4], ['v', [50.6, 55.4], 0.26, 0.45], ['w', 91, 0.8]],
    guns: [['jp20_50', [81, 76.4, 26.6, 22], 0, [0.5, 3.2, 3.2, 0.5]], ['jp127hl', [70.4, 53.4, 46.4], 0.76, 0], ['t93q', [58, 40.6], 0.82, 0.05], ['jp25tr', [73.4, 50, 43.4], 0.6], ['jp25tr', [16.6, 86.6], 0], ['jp25tr', [66.6, 37], 0.6], ['jp25s', [90, 84, 13, 9], 0.45], ['jp13t', [62], 0.6], ['jprail', 3, 0.3]],
  };
  const oi: Plan = {
    id: 'oi22', name: 'Oi (1922)', cls: 'Kuma class, as built', nation: 'Japan', type: 'CL', role: 'Light cruiser', year: 1922, dim: [162.1, 14.2, 4.8], t: [5100, 5832], kts: 36, power: '90,000 shp, 4 shafts', crew: 450, range: '5,000 nm at 17 kts', arm: [63, 32, 20],
    batch: ['oi22', '1920s, as built', 'Seven 5.5-inch guns, 21-inch torpedoes, a low bridge and no aircraft.'],
    blurb: 'First of the 5,500-ton type, built to outrun any cruiser and lead destroyer flotillas in the attack. Five Kumas were followed by nine cousins, and all of them were still in the line in 1941.',
    hull: { z: [0, 3.2, 40, 3, 70, 3, 70, 5.5, 90, 5.5, 100, 5.9], rake: 4, bow: 'raked', stern: 'cruiser', sd: 0.4, ports: 1 },
    parts: [['h', 15.8, 35, 0.66, 2.3], ['h', 40, 64.8, 0.7, 2.3], ['h', 64.8, 70, 0.3, 2.3], ['h', 21, 24, 0.4, 3], ['h', 74.6, 79.6, 0.44, 4.6, { r: 1 }], ['b', 75, 79.4, 0.52, 'open', 1, { top: 12.6 }], ['g', 'jprange3', 77, 0, 0.4], ['f', 63.6, 13, 4, 3.6, { cap: 'flat' }], ['f', 54.8, 13, 4.4, 3.6, { cap: 'flat' }], ['f', 46.2, 13, 4.6, 3.6, { cap: 'flat' }], ['m', 72.8, 34, 'tripod', { at: 20.4, r: 1.5, legs: 3.4, yards: [20, 4.6] }], ['m', 24.6, 30, 'pole', { at: 19.4, r: 1, rake: 1, yards: [22, 3] }], ['l', [22.4, 50.6], 0, 0.8], ['o', [43.4, 58.4], 0.6, 9, 0.6], ['v', [50, 59.4], 0.34, 0.4], ['w', 91, 0.7]],
    guns: [['jp14_50', [86.6, 82.8], 0], ['jp14_50', 73.2, 0.76], ['jp14_50', [33.4, 26.6], 0], ['jp14_50', 18.6, 0], ['jp53t', [67.4, 37.4], 0.74, 0.05], ['jp8_40', 60.6, 0.5], ['jpmine', [5, 10], 0.5]], labels: { mine: 'Mine rails' },
  };
  const kinu: Plan = {
    ...oi, id: 'kinu26', name: 'Kinu (1926)', cls: 'Nagara class, as built', year: 1926, dim: [162.1, 14.2, 4.8], t: [5170, 5570], range: '5,000 nm at 14 kts',
    batch: ['kinu26', '1920s, as built', 'A tall slab of a bridge with an aircraft hangar in it, and a ramp in front of it to fly it off.'],
    blurb: 'The Kuma hull with the new 24-inch torpedo. An aircraft lived in the bridge and was meant to take off over the forward guns, a trick copied from the British that nobody much enjoyed.',
    parts: [['h', 15.8, 35.6, 0.66, 2.4], ['h', 41, 65, 0.7, 2.4], ['h', 65, 70, 0.3, 2.4], ['h', 72.6, 80.4, 0.52, 3, { r: 1 }], ['h', 73, 80, 0.52, 4.8, { r: 1, glass: 1 }], ['g', 'jprange3', 77, 0, 0.6], ['h', 80.2, 82.4, 0.44, 0.3, { z: 9.2 }], ['h', 81.9, 82.2, 0.4, 3.6, { z: 5.7 }], ['f', 63.7, 14, 3.8, 3.6, { cap: 'flat' }], ['f', 54.8, 14, 4.4, 3.6, { cap: 'flat' }], ['f', 46.2, 14, 4.6, 3.6, { cap: 'flat' }], ['m', 73, 36, 'tripod', { at: 20.4, r: 1.6, legs: 3.4, yards: [20, 4.6] }], ['m', 23.6, 30, 'pole', { at: 19.4, r: 1, rake: 1, yards: [22, 3] }], ['l', [50.6], 0, 0.8], ['o', [43.6, 58.6], 0.6, 9, 0.6], ['v', [50, 59.4], 0.34, 0.4], ['w', 92, 0.7]],
    guns: [['jp14_50', [89, 84.6], 0], ['jp14_50', 73.4, 0.8], ['jp14_50', [33, 26.6], 0], ['jp14_50', 18.6, 0], ['jp61t', [67.6, 38], 0.74, 0.05], ['jp8_40', 60.6, 0.5], ['jpmine', [5, 10], 0.5]],
  };
  const tama: Plan = {
    ...oi, id: 'tama43', name: 'Tama (1943)', cls: 'Kuma class, 1943', year: 1943, dim: [162.1, 14.2, 4.9], t: [5500, 7094], kts: 33.6, range: '5,000 nm at 14 kts',
    batch: ['oi22', '1943', 'Refitted with a catapult and tripod mainmast aft, 24-inch torpedoes, 25 mm guns and a taller bridge.'],
    blurb: 'Tama wore a camouflage of splinters in the fog of the Aleutians and fought at the Komandorski Islands in March 1943. A submarine finished her off after Cape Engano, and none of her crew lived.',
    parts: [['h', 15.4, 35.4, 0.66, 2.4], ['h', 41, 65, 0.7, 2.4], ['h', 65, 70, 0.3, 2.4], ['h', 73.8, 80, 0.46, 3, { r: 1 }], ['b', 74.6, 79.6, 0.52, 'ijn', 2, { top: 14 }], ['g', 'jprange3', 76, 0, 0.8], ['f', 63.4, 13, 4, 3.6], ['f', 54.6, 13, 4.4, 3.6], ['f', 46, 13, 4.6, 3.6], ['m', 71.8, 29, 'tripod', { at: 21, r: 1.6, legs: 2.8, yards: [18.6, 3.4] }], ['m', 23, 26, 'tripod', { legs: -1.6, yards: [17.6, 2.8] }], ['l', [22, 50.4], 0, 1.6], ['t', 30, 0, 1.6, 2.2], ['c', 30, 0, 18, 0], ['o', [58.6], 0.6, 8.5, 0.6], ['v', [51.4, 59.4], 0.34, 0.4], ['w', 91, 0.7]],
    guns: [['jp14_50', [87, 83], 0], ['jp14_50', 72.6, 0.78], ['jp14_50', 35, 0], ['jp14_50', [26, 18.4], 0], ['jp61t', [67.6, 38.4], 0.76, 0.05], ['jp25t', [60.4, 49], 0.56], ['jp13t', 80.4, 0.5], ['jprail', 3, 0.3]], labels: undefined,
  };
  return [
    mikuma,
    { ...mikuma, id: 'mogami44', name: 'Mogami (1944)', cls: 'Mogami class, aircraft cruiser', type: 'CA', role: 'Aircraft cruiser', year: 1944, dim: [200.6, 20.2, 5.9], t: [12206, 13670], crew: 930, kts: 35, range: '7,700 nm at 14 kts',
      batch: ['mikuma38', '1943, aircraft cruiser', 'No turrets aft: rails and turntables for eleven seaplanes cover the whole after deck. Six 8-inch guns forward.'],
      blurb: 'Rebuilt from the wreck of Midway with three turrets forward and a deck for eleven scout seaplanes aft. She burned at Surigao Strait, was rammed by Nachi in the dark and sank next morning.',
      hull: { ...mikuma.hull, z: [0, 3, 20, 4.3, 60, 4.7, 82, 5, 100, 7] },
      parts: [['h', 11, 36, 0.62, 2.6, { w1: 0.8 }], ['h', 5, 40, 0.8, 0.4, { z: 6.9, w1: 0.96 }], ['h', 5.6, 6.2, 0.4, 3.8, { z: 3.1 }], ['h', 40, 64, 0.52, 3], ['h', 42, 56, 0.32, 1.6], ['h', 57, 62.4, 0.58, 2.2, { r: 1 }], ['b', 57.6, 62, 0.54, 'ijn', 4, { top: 19.2 }], ['h', 58.4, 60, 0.2, 1.6], ['g', 'jprange6', 59.2, 0, 0.6], ['f', 49.4, 19.4, 8.6, 4, { rake: 1.6, to: [53.6] }], ['m', 56.6, 30, 'tripod', { legs: 1.8, yards: [25, 3.4] }], ['g', 't21', 56.6, 0, 30], ['m', 41.6, 34, 'tripod', { legs: 2.6, yards: [25, 3] }], ['g', 't13', 40.8, 0, 24], ['k', 40.2, 0, 7, -9], ['c', 36, 0.8, 19, 176], ['o', [51.4], 0.72, 9, 0.6], ['l', [44.6], 0.3, 3], ['v', [47, 54.6], 0.28, 0.45], ['w', 90, 0.8]],
      guns: [['jp20_50', [80.6, 73.6, 67.9], 0, [0.5, 0.5, 3.3]], ['jp127hl', [51.6, 44.4], 0.78, 0], ['t93t', [41.6, 47.6], 0.82, 0.05], ['jp25tr', [54.6, 64.2], 0.6], ['jp25tr', [28, 18, 9], 0.7], ['jp25tr', 86, 0], ['jp13t', 60.6, 0.74], ['jprail', 3, 0.3]] },
    maya,
    { id: 'nachi29', name: 'Nachi (1929)', cls: 'Myoko class, as built', nation: 'Japan', type: 'CA', role: 'Heavy cruiser', year: 1929, dim: [203.8, 19, 5.9], t: [10980, 13120], kts: 35.5, power: '130,000 shp, 4 shafts', crew: 773, range: '8,000 nm at 14 kts', arm: [102, 35, 25],
      batch: ['nachi29', '1929, as built', 'Six single 4.7-inch guns, twelve torpedo tubes fixed in the hull and one catapult to starboard.'],
      blurb: 'With ten 8-inch guns on a declared 10,000 tons she made every other treaty cruiser look timid. The truth was a thousand tons more, and tubes built into the hull that were soon thought more dangerous to her than to anyone else.',
      hull: { z: [0, 3.6, 24, 5.2, 56, 5.3, 74, 5.4, 100, 8.4], rake: 5, sd: 0.4, bow: 'spoon' },
      parts: [['h', 29, 67.4, 0.5, 2.4], ['h', 36.6, 42, 0.3, 3.4], ['h', 43, 59, 0.3, 1.2], ['b', 60.4, 66.8, 0.56, 'ijn', 4, { top: 20 }], ['h', 61, 63.4, 0.24, 2.6], ['g', 'jprange6', 62.2, 0, 0.6], ['g', 'jprange3', 65.4, 0, 0.8], ['f', 45, 17.4, 6, 3.8, { rake: 1.6, cap: 'band' }], ['f', 53, 20, 8, 4, { rake: 2.4, to: [56.6] }], ['m', 59.2, 36, 'tripod', { legs: 2.6, yards: [28, 4] }], ['m', 41.2, 37, 'tripod', { legs: -3, yards: [24, 3.4] }], ['k', 40.4, 0, 9, -9], ['g', 'jprange6', 38.2, 0, 0.6], ['c', 33, -0.5, 19, 176], ['o', [57.6, 48.4], 0.8, 9, 0.6], ['l', [49.4, 56.8], 0.34, 3], ['v', [47.8, 50.6], 0.26, 0.45]],
      guns: [['jp20_50', [79, 74.8, 70.4, 26, 21.2], 0, [0.5, 3.2, 0.5, 3.2, 0.5]], ['jp12_45h', [55, 50.2, 43.4], 0.72, 0], ['jp61fix', [38.8, 34.6], 0.6], ['uk47mm', [66, 37], 0.6]] },
    { id: 'kako26', name: 'Kako (1926)', cls: 'Furutaka class, as built', nation: 'Japan', type: 'CA', role: 'Heavy cruiser', year: 1926, dim: [185.2, 15.8, 5.6], t: [8100, 9544], kts: 34.5, power: '102,000 shp, 4 shafts', crew: 625, range: '7,000 nm at 14 kts', arm: [76, 35, 25],
      batch: ['kako26', '1926, as built', 'Six 8-inch guns in six single gunhouses, stepped like stairs, twelve fixed tubes and a flying-off deck over the after gun.'],
      blurb: 'The first treaty heavy cruiser of any navy, with her six guns in single houses climbing the forecastle in a pyramid. The shells came up by hand for the last stretch, and the crews tired quickly.',
      hull: { z: [0, 3.4, 20, 3.9, 38, 5.2, 70, 6, 88, 6.6, 100, 8], rake: 5, sd: 0.4, bow: 'spoon' },
      parts: [['h', 25.4, 43, 0.5, 2.4], ['h', 43.4, 50.6, 0.56, 2.6], ['h', 50.6, 72, 0.52, 2.2], ['h', 62.6, 69.6, 0.56, 2.2, { r: 1 }], ['b', 63, 68.6, 0.54, 'ijn', 3, { top: 17.6 }], ['h', 63.6, 66, 0.22, 3], ['g', 'jprange6', 64.8, 0, 0.6], ['f', 56.2, 17, 7.6, 4, { rake: 1.8, to: [60] }], ['f', 48.4, 14.2, 3, 2.6, { rake: 1 }], ['g', 'jprange3', 45.2, 0, 1.4], ['m', 62.2, 28, 'tripod', { legs: 1.6, yards: [24, 3.4], rake: 0.6 }], ['m', 41.4, 30, 'tripod', { legs: -2, yards: [20, 3], rake: 0.8 }], ['k', 41, 0, 8.6, -9], ['o', [57, 66.6], 0.84, 8.5, 0.5], ['l', [52.4, 59.6], 0.4, 3.4], ['v', [52, 58.4], 0.3, 0.45], ['w', 91, 0.7]],
      guns: [['jp20_50a', [83.4, 79.4, 75.4, 30.6, 26, 21.6], 0, [0.4, 2.8, 5.4, 2.7, 0.4, 0.4]], ['jp12_45h', [54, 46.4], 0.8, 0], ['jp61fix', [59.6, 56.4, 38.4], 0.6], ['uk47mm', [66, 44], 0.6]] },
    oi, tama, kinu,
    { ...kinu, id: 'isuzu44', name: 'Isuzu (1944)', cls: 'Nagara class, anti-aircraft cruiser', role: 'Anti-aircraft cruiser', year: 1944, dim: [162.1, 14.8, 5.2], t: [6050, 7540], kts: 33, crew: 540,
      batch: ['kinu26', '1944, anti-aircraft', 'Three twin 5-inch high-angle mounts in place of all seven 5.5-inch guns, radars and 38 light guns.'],
      blurb: 'The only one of the old light cruisers rebuilt as an anti-aircraft and submarine-hunting ship. She came through Cape Engano with Ozawa\'s carriers and was the last but one of her type to go, in April 1945.',
      parts: [['h', 15.8, 35.6, 0.66, 2.4], ['h', 41, 65, 0.7, 2.4], ['h', 65, 70, 0.3, 2.4], ['h', 73.4, 80.2, 0.48, 3, { r: 1 }], ['b', 74.6, 80, 0.52, 'ijn', 2, { top: 15.4 }], ['g', 't94', 76, 0, 0.8], ['f', 62.6, 13.8, 3.8, 3.6], ['f', 54, 13.8, 4.4, 3.6], ['f', 45.8, 13.8, 4.6, 3.6], ['m', 71.8, 29.6, 'tripod', { at: 22, r: 1.6, legs: 2.8, yards: [18.6, 3.4] }], ['g', 't21', 71.8, 0, 29.6], ['m', 23.6, 26, 'tripod', { legs: -1.6, yards: [17.6, 2.8] }], ['g', 't13', 23.6, 0, 19], ['l', [22.6, 50], 0, 1.8], ['o', [58.6], 0.6, 8, 0.6], ['v', [50.8, 59.4], 0.34, 0.4], ['w', 92, 0.7]],
      guns: [['jp127hl', 84, 0, 0.2], ['jp127hl', [32.4, 19], 0, 0.2], ['t93q', 38.4, 0.8, 0.05], ['jp25tr', [73, 56.4, 48.6], 0.7], ['jp25tr', [88, 27.6], 0], ['jp25tr', [42.4], 0.6], ['jp25s', [65.6, 60.4, 12, 90], 0.5], ['jprail', 3, 0.3]], labels: undefined },
  ];
}
