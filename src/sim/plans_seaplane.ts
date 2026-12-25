import type { Plan } from './shipplan.ts';
import { PLANS_USA_CV } from './plans_usa_cv.ts';

/* Ships that carried seaplanes and lifted them out by crane, and the tenders that were their base. No plan drawing was at hand for these: hull sizes, guns and engines are from the ship histories, the arrangement above deck follows photographs described there and is approximate. */
const LANGLEY = PLANS_USA_CV.find((p) => p.id === 'langley')!;
const T = 'triple expansion';
const japan: Plan[] = [
  {
    id: 'wakamiya14', name: 'Wakamiya', cls: 'Wakamiya', nation: 'Japan', type: 'AK', role: 'Seaplane carrier', year: 1914, dim: [115, 14.7, 5.8], t: [5895, 7720], kts: 10, power: `1,591 ihp, 1 shaft, ${T}`, crew: 234,
    blurb: 'A British tramp steamer caught running to Vladivostok in 1905. In September 1914 her Farman floatplanes bombed the German ships and forts at Tsingtao, the first air raids ever flown from a ship. They stood under canvas on the well decks and went over the side on a derrick.',
    hull: { z: [0, 7.4, 11, 7.4, 11, 5, 39, 5, 39, 7.4, 60, 7.4, 60, 5, 88, 5, 88, 7.6, 100, 8], rake: 0.4, bow: 'plumb', stern: 'counter', over: 3, form: 'bb', sd: 0.5, sw: 0.3, ports: 1 },
    parts: [['h', 15, 24, 0.7, 4.2, { rail: 0 }], ['h', 66, 76, 0.7, 4.2, { rail: 0 }], ['h', 40, 58, 0.62, 2.6, { deck: 1, rail: 2 }], ['b', 52, 57, 0.6, 'open', 1, { top: 14.4 }], ['f', 46, 20.4, 3, 3, { base: 0.6 }], ['m', 28, 27, 'pole', { yards: [] }], ['m', 64, 27, 'pole', { yards: [22, 4] }], ['k', 28.8, 0, 6, 10], ['k', 63.2, 0, 6, -9], ['o', [42, 48], 0.84, 8, 2.8], ['v', [44, 49.6], 0.36, 0.6]],
    guns: [['jp8_40', 94, 0, 0.1], ['jp8_40', 5, 0, 0.1], ['uk47mm', 56, 0.8, 0.1]], labels: { main: '8 cm guns' },
  },
  {
    id: 'notoro24', name: 'Notoro', cls: 'Notoro', nation: 'Japan', type: 'AK', role: 'Seaplane carrier', year: 1937, dim: [143.5, 17.7, 8.1], t: [14050, 15400], kts: 12, power: `5,850 ihp, 2 shafts, ${T}`, crew: 155,
    blurb: 'A navy oiler that got platforms over her well decks in 1924 and carried ten floatplanes on them without losing her tanks. Her aircraft scouted and bombed at Shanghai in 1932 and along the China coast from 1937. She became an oiler again in 1942 and outlived the war.',
    air: [['e8n', 7], ['e7k', 3]],
    hull: { z: [0, 7.4, 22, 7.4, 22, 5, 52, 5, 52, 7.6, 66, 7.6, 66, 5, 89, 5, 89, 8, 100, 8.6], rake: 1, bow: 'plumb', stern: 'counter', over: 3, form: 'bb', sd: 0.6, sw: 0.4, ports: 1 },
    parts: [['h', 24, 51, 0.5, 2.3, { rail: 0 }], ['h', 24, 51, 0.94, 0.3, { rail: 0 }], ['h', 67, 88, 0.5, 2.3, { rail: 0 }], ['h', 67, 88, 0.92, 0.3, { rail: 0 }], ['h', 5, 21, 0.62, 2.6, { deck: 1, rail: 2 }], ['f', 13, 20, 3.6, 3.4, { base: 0.6 }], ['h', 53, 64, 0.66, 2.6, { deck: 1 }], ['h', 54, 62, 0.5, 2.4], ['b', 56, 62, 0.6, 'open', 1, { top: 18 }], ['m', 38, 27, 'tripod', { legs: 1.4, yards: [23, 3] }], ['m', 77.6, 27, 'tripod', { legs: 1.4, yards: [23, 4] }], ['k', 39, 0, 8, 10, 0], ['k', 76.4, 0, 8, -9, 0], ['o', [18, 57], 0.8, 8, 0.8], ['v', [16, 9], 0.34, 0.6]],
    guns: [['jp12_45', [95, 3], 0, 0.1], ['jp8_40', [60, 7], 0.78, 0.1]], labels: { main: '12 cm guns' },
  },
  {
    id: 'kamoi33', name: 'Kamoi', cls: 'Kamoi', nation: 'Japan', type: 'AK', role: 'Seaplane carrier', year: 1937, dim: [151.2, 20.4, 8.4], t: [17000, 19240], kts: 15, power: '9,000 shp, 2 shafts, turbo-electric', crew: 360,
    blurb: 'Built in New Jersey in 1922 as an oiler with electric drive, one of the few big Japanese naval ships of her time from an American yard. From 1933 she worked as a seaplane carrier with twelve aircraft and room for twenty-two, later as a base for flying boats in the Marshall Islands.',
    air: [['e8n', 8], ['e7k', 4]],
    hull: { z: [0, 8, 26, 8, 26, 5.6, 58, 5.6, 58, 8.2, 72, 8.2, 72, 5.6, 90, 5.6, 90, 8.6, 100, 9.2], rake: 1.2, bow: 'plumb', stern: 'counter', over: 3.4, form: 'bb', sd: 0.6, sw: 0.4, ports: 1 },
    parts: [['h', 28, 57, 0.5, 2.3, { rail: 0 }], ['h', 28, 57, 0.94, 0.3, { rail: 0 }], ['h', 73, 89, 0.5, 2.3, { rail: 0 }], ['h', 73, 89, 0.92, 0.3, { rail: 0 }], ['h', 6, 25, 0.66, 2.6, { deck: 1, rail: 2 }], ['h', 9, 22, 0.44, 2.2], ['f', 15.4, 23, 4.4, 3.8, { base: 0.4 }], ['h', 59, 71, 0.66, 2.6, { deck: 1 }], ['h', 60, 69.4, 0.5, 2.4], ['b', 63, 69.4, 0.6, 'open', 1, { top: 19 }], ['m', 43, 29, 'tripod', { legs: 1.6, yards: [25, 3] }], ['m', 81, 29, 'tripod', { legs: 1.6, yards: [25, 4] }], ['k', 44, 0, 8, 10, 0], ['k', 80, 0, 8, -7, 0], ['o', [21, 61], 0.8, 9, 0.8], ['v', [19, 11], 0.36, 0.6]],
    guns: [['jp14_50', [95, 3], 0, 0.1], ['jp8_40', [68, 8], 0.8, 0.1]], labels: { main: '14 cm guns' },
  },
  {
    id: 'mizuho39', name: 'Mizuho', cls: 'Mizuho', nation: 'Japan', type: 'AK', role: 'Seaplane carrier', year: 1942, dim: [192.5, 18.8, 7.1], t: [10929, 11960], kts: 22, power: '15,200 bhp, 2 shafts, diesel', crew: 689, range: '8,000 nm at 16 kts',
    blurb: 'A slower sister of the Chitose with diesels only, built so that a dozen midget submarines could be launched over her stern. She covered the landings in the Philippines and the Dutch East Indies. On 2 May 1942 the submarine Drum torpedoed her off Honshu.',
    air: [['pete', 14], ['jake', 10]],
    hull: { z: [0, 5, 52, 5.4, 54, 6.8, 80, 7.4, 100, 9.4], rake: 4.4, bow: 'raked', stern: 'transom', ports: 1, sd: 0.8, sw: 0.3, form: 'cr' },
    parts: [['h', 29.4, 31.6, 0.2, 8.2, { y: 0.74 }], ['h', 47, 49.2, 0.2, 8.2, { y: 0.74 }], ['h', 29, 49.6, 1, 1.4, { z: 13.4, rail: 0 }], ['m', 30.4, 28, 'tripod', { legs: 1.6, yards: [24.4, 2.6] }], ['k', 30.4, 0.66, 7, 6], ['k', 48, 0.66, 6, -5], ['h', 55, 74, 0.6, 2.6], ['h', 63, 73.4, 0.56, 2.6, { r: 1 }], ['b', 65, 72, 0.6, 'ijn', 2, { top: 19.4 }], ['g', 't94', 67, 0, 0.8], ['f', 58, 16.4, 4, 3, { rake: 0.8 }], ['m', 62.6, 33, 'tripod', { legs: 2, yards: [26, 4] }], ['c', 25, 0.86, 18, 0], ['c', 11, 0.62, 18, 0], ['o', [52, 56.4], 0.86, 9, 1], ['v', [55.6, 61], 0.4, 0.6]],
    guns: [['jp127hl', 78, 0, 1.2], ['jp127hl', 83, 0, 0.1], ['jp127hl', 39, 0, 0.1], ['jp25t', [60, 72.4], 0.6, 1.6], ['jp25t', 34, 0.6, 0]],
  },
  {
    id: 'akitsushima42', name: 'Akitsushima (1942)', cls: 'Akitsushima (1941)', nation: 'Japan', type: 'AK', role: 'Flying boat tender', year: 1942, dim: [118, 15.7, 5.4], t: [4650, 5000], kts: 19, power: '8,000 bhp, 2 shafts, diesel', crew: 545, range: '8,000 nm at 14 kts',
    blurb: 'Her whole stern was a rest for one Kawanishi flying boat with a wingspan twice the beam of the ship, lifted out of the water by a crane for 35 tons. Her captain painted her in stripes of two grays that became famous. She was bombed at Coron in the Philippines in September 1944, and divers visit her there today.',
    air: [['h8k', 1]],
    hull: { z: [0, 4.6, 36, 4.8, 37, 7.2, 80, 7.6, 100, 9], rake: 3.6, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.8, sw: 0.4, form: 'cr' },
    parts: [['k', 5, 0, 12, 11], ['h', 40, 72, 0.62, 2.6, { deck: 1 }], ['h', 42, 48, 0.44, 2.4], ['h', 60, 71.4, 0.56, 2.6, { r: 1 }], ['b', 63, 70.4, 0.6, 'ijn', 1, { top: 16.4 }], ['g', 't94', 66, 0, 0.6], ['f', 54, 17.6, 4.6, 3.4, { rake: 0.8 }], ['m', 61.4, 29, 'tripod', { legs: 1.6, yards: [24, 3.4] }], ['m', 49.4, 24, 'pole', { yards: [20, 2.6] }], ['o', [51, 58], 0.8, 8, 0.8], ['v', [57.6, 50.4], 0.3, 0.5], ['w', 88, 0.8]],
    guns: [['jp127hl', 80.6, 0, 0.2], ['jp127hl', 44.8, 0, 0.3], ['jp25t', [61, 40.4], 0.6, 0.4]], labels: { main: '12.7 cm guns' },
  },
  {
    id: 'kamikawa39', name: 'Kamikawa Maru', cls: 'Kamikawa Maru class', nation: 'Japan', type: 'AK', role: 'Converted seaplane tender', year: 1942, dim: [155, 19, 8.2], t: [6853, 12600], kts: 19.5, power: '7,600 bhp, 1 shaft, diesel', crew: 350,
    blurb: 'A fast motor freighter of the New York run and one of nine merchant ships that carried floatplanes for the fleet. Two catapults stood on the after well deck. Her fighters on floats fought over the Solomons and the Aleutians, and the submarine Scamp sank her north of New Ireland in May 1943.',
    air: [['pete', 8], ['jake', 2], ['a6m2n', 4]],
    hull: { z: [0, 8.6, 10, 8.6, 10, 6.2, 42, 6.2, 42, 8.6, 62, 8.6, 62, 6.2, 88, 6.4, 88, 9, 100, 10], rake: 3.6, bow: 'raked', stern: 'cruiser', form: 'bb', sd: 0.6, sw: 0.4, ports: 1 },
    parts: [['h', 43, 60, 0.7, 2.8, { deck: 1, rail: 2 }], ['h', 45, 59, 0.6, 2.6], ['b', 53, 59, 0.66, 'open', 1, { top: 19.6 }], ['f', 49, 21, 4.6, 4, { rake: 0.4 }], ['h', 37, 40.6, 0.3, 3], ['m', 38.6, 25, 'pole', { r: 0.6, yards: [22, 5] }], ['h', 72, 75, 0.3, 3], ['m', 73.4, 26, 'pole', { r: 0.6, yards: [22, 5] }], ['k', 36.2, 0, 7, -9, 0], ['k', 76, 0, 7, 7, 0], ['c', 26, 0.58, 18, 0], ['o', [46, 51], 0.84, 8, 3], ['v', [46, 52], 0.34, 0.6]],
    guns: [['jp15_45s', [94.6, 4], 0, 0.1], ['jp25t', 55, 0.8, 0.1]], labels: { main: '15 cm guns' },
  },
];
const usa: Plan[] = [
  {
    ...LANGLEY, id: 'langley37', name: 'USS Langley (AV-3)', num: '3', cls: 'Langley, as a tender', type: 'AK', role: 'Seaplane tender', year: 1941, air: undefined, crew: 400,
    blurb: 'In 1937 the first American carrier lost the forward third of her flight deck and became a base for flying boats. On 27 February 1942 she was bringing thirty-two assembled P-40 fighters to Java on what was left of her deck when bombers caught her south of the island.',
    fd: { ...LANGLEY.fd!, port: [2, 8.4, 5, 10, 60, 10, 62, 9], hangar: [18, 60, 7.8, 6], ropes: undefined, park: 0 },
  },
  {
    id: 'wright21', name: 'USS Wright (AV-1)', num: '1', cls: 'Wright (1921)', nation: 'USA', type: 'AK', role: 'Seaplane tender', year: 1935, dim: [136.6, 17.7, 8.3], t: [8675, 11500], kts: 15, power: '6,000 shp, 1 shaft, geared turbines', crew: 311,
    blurb: 'Begun as a wartime cargo ship at Hog Island and finished in 1921 with a deep well aft to hold a kite balloon, which made her unique. The balloon went ashore the next year and she looked after flying boats from the Caribbean to Midway. She came to Pearl Harbor the day after the attack.',
    hull: { z: [0, 9, 100, 9.6], rake: 0.4, bow: 'plumb', stern: 'cruiser', form: 'bb', sd: 0.5, sw: 0.4, ports: 2 },
    parts: [['h', 30, 66, 0.7, 2.6, { deck: 1, rail: 2 }], ['h', 32, 38, 0.5, 2.4], ['h', 54, 64, 0.6, 2.4], ['b', 57, 63.4, 0.6, 'open', 1, { top: 20.6 }], ['f', 46, 23, 4, 3.6, { base: 0.6 }], ['m', 25, 30, 'tripod', { legs: 1.6, yards: [26, 3] }], ['m', 71, 31, 'tripod', { legs: 1.6, yards: [27, 4] }], ['k', 24, 0, 9, -10, 0], ['k', 72.4, 0, 9, 9, 0], ['o', [35, 42, 51], 0.82, 9, 2.8], ['v', [43, 49.6], 0.4, 0.7]],
    guns: [['us5_51', [92, 5], 0, 0.1], ['us3_50', [88, 9], 0.44, 0.1]], labels: { main: '5-inch guns' },
  },
];
const britain: Plan[] = [
  {
    id: 'engadine15', name: 'HMS Engadine', cls: 'Engadine', nation: 'Britain', type: 'AK', role: 'Seaplane carrier', year: 1916, dim: [98.6, 12.5, 4.3], t: [1881, 2150], kts: 21.5, power: '6,000 shp, 3 shafts', crew: 250,
    blurb: 'A Channel steamer with a hangar built over her stern. On 31 May 1916 she hoisted out a Short 184 that found the German scouting cruisers and wirelessed back, the first aircraft to take part in a battle between fleets. Next morning she took six hundred men off the sinking Warrior. Rebuilt in the Philippines as Corregidor, she struck a mine in 1941.',
    air: [['short184', 2], ['sopbaby', 2]],
    hull: { z: [0, 5.4, 74, 5.4, 76, 7.6, 100, 8.2], rake: 0.3, bow: 'plumb', stern: 'counter', over: 3, form: 'cr', sd: 0.5, ports: 2, plank: true },
    parts: [['h', 16, 34, 0.9, 6.2, { rail: 0 }], ['h', 36, 72, 0.7, 2.4, { deck: 1, rail: 2 }], ['b', 63, 69, 0.66, 'open', 1, { top: 12.6 }], ['f', 46, 18.4, 3, 2.8, { rake: 1, base: 0.4 }], ['f', 57, 18.6, 3, 2.8, { rake: 1, base: 0.4 }], ['m', 35, 26, 'pole', { rake: 1, yards: [] }], ['m', 74, 29, 'pole', { rake: 1, yards: [24, 4] }], ['k', 15, 0.84, 6, 8, 0.9], ['o', [40, 51], 0.86, 8, 2.6], ['v', [50, 61], 0.36, 0.6]],
    guns: [['uk4_40', 88, 0.4, 0.1], ['uk47mm', 71, 0.6, 0.1]], labels: { main: '4-inch guns' },
  },
  {
    id: 'benmychree15', name: 'HMS Ben-my-Chree', cls: 'Ben-my-Chree', nation: 'Britain', type: 'AK', role: 'Seaplane carrier', year: 1915, dim: [118, 14, 5.3], t: [3888, 4100], kts: 24.5, power: '14,000 shp, 3 shafts', crew: 250,
    blurb: 'The fastest of the Manx packets. On 12 August 1915 one of her Shorts dropped a torpedo at a Turkish ship in the Sea of Marmara, the first attack of its kind. Turkish guns on the mainland set her on fire in the harbor of Castellorizo in January 1917, and she was the only British aircraft ship lost to enemy fire in that war.',
    air: [['short184', 4], ['sopbaby', 2]],
    hull: { z: [0, 5.6, 72, 5.6, 74, 8, 100, 8.8], rake: 0.3, bow: 'plumb', stern: 'counter', over: 3, form: 'cr', sd: 0.5, ports: 2, plank: true },
    parts: [['h', 14, 32, 0.9, 6.4, { rail: 0 }], ['h', 34, 72, 0.76, 2.5, { deck: 1, rail: 2 }], ['b', 64, 70, 0.7, 'open', 1, { top: 14 }], ['f', 45, 21.4, 3.8, 3.4, { rake: 1, base: 0.6 }], ['f', 57.4, 21.6, 3.8, 3.4, { rake: 1, base: 0.6 }], ['m', 33, 31, 'pole', { rake: 1, yards: [26, 3] }], ['m', 74, 33, 'pole', { rake: 1, yards: [27, 5] }], ['k', 13, 0.84, 6, 8, 0.9], ['k', 76, 0, 5, 6, 0], ['o', [38, 50, 62], 0.86, 8, 2.8], ['v', [39.6, 51, 62.6], 0.36, 0.6]],
    guns: [['uk4_40', 88, 0.4, 0.1], ['uk12pdr', 80, 0.6, 0.1], ['uk47mm', 71, 0.6, 0.1]], labels: { main: '4-inch guns' },
  },
];
const others: Plan[] = [
  {
    id: 'miraglia27', name: 'Giuseppe Miraglia', cls: 'Giuseppe Miraglia', nation: 'Italy', type: 'AK', role: 'Seaplane carrier', year: 1935, dim: [121.2, 15, 5.8], t: [4880, 5400], kts: 21.5, power: '12,000 shp, 2 shafts', crew: 296,
    blurb: 'A railway ferry for the strait of Messina turned into a floating hangar as wide as the ship, with big doors in her sides and a catapult at either end. Every catapult aircraft of the Italian fleet was tried from her. In 1940 she carried aircraft and later midget craft, and in 1943 she surrendered at Malta.',
    air: [['ro43', 11], ['ro44', 4]],
    hull: { z: [0, 5.6, 100, 6.6], rake: 0.6, bow: 'plumb', stern: 'cruiser', form: 'cr', sd: 0.8, sw: 0.4, ports: 2 },
    parts: [['h', 20, 46, 0.98, 6.2, { rail: 2 }], ['h', 46, 58, 0.8, 6.2], ['h', 58, 82, 0.96, 6.2, { rail: 2 }], ['h', 48, 57, 0.7, 2.4], ['b', 51, 57, 0.7, 'open', 1, { top: 18.6 }], ['f', 49.4, 23, 5, 3.6, { base: 0.4 }], ['m', 58.4, 30, 'tripod', { legs: 1.6, yards: [26, 3] }], ['m', 44.6, 27, 'pole', { yards: [23, 3] }], ['c', 90, 0, 16, 0], ['c', 11, 0, 16, 0], ['k', 33, 0.8, 5, 7, 0.9], ['k', 70, 0.8, 5, -7, 0.9], ['o', [47.6, 55], 0.74, 8, 0.4]],
    guns: [['it102_45', 17.6, 0.66, 0.1], ['it102_45', 84.4, 0.46, 0.1], ['it20t', [47, 57], 0.66, 0.4]], labels: { main: '102 mm guns' },
  },
  {
    id: 'europa15', name: 'Europa', cls: 'Europa', nation: 'Italy', type: 'AK', role: 'Seaplane carrier', year: 1916, dim: [123.1, 14, 7], t: [6400, 8805], kts: 12.2, power: `2,594 ihp, 1 shaft, ${T}`, crew: 180,
    blurb: 'A twenty-year-old British freighter bought in 1915 and given two big hangars, one at each end. She lay at Brindisi and then at Valona, and her flying boats hunted submarines in the Strait of Otranto and escorted bombers across the Adriatic.',
    air: [['fbah', 6], ['macchim5', 2]],
    hull: { z: [0, 7.6, 10, 7.6, 10, 5.4, 38, 5.4, 38, 7.6, 60, 7.6, 60, 5.4, 88, 5.4, 88, 7.8, 100, 8.4], rake: 0.3, bow: 'plumb', stern: 'counter', over: 3, form: 'bb', sd: 0.5, sw: 0.3, ports: 1 },
    parts: [['h', 13, 28.6, 0.86, 6, { rail: 0 }], ['h', 65, 86, 0.86, 6, { rail: 0 }], ['h', 40, 58, 0.64, 2.6, { deck: 1, rail: 2 }], ['b', 52, 57, 0.6, 'open', 1, { top: 14.4 }], ['f', 46.4, 21.4, 3.2, 3, { base: 0.6 }], ['m', 39, 28, 'pole', { yards: [] }], ['m', 62.6, 28, 'pole', { yards: [23, 4] }], ['k', 38.6, 0.7, 7, 6, 0.9], ['k', 61.8, 0.4, 7, -6, 0.9], ['o', [42, 49], 0.86, 8, 2.8], ['v', [44, 50], 0.36, 0.6]],
    guns: [['it76_50', [95, 4], 0, 0.1]], labels: { main: '76 mm guns' },
  },
  {
    id: 'dedalo22', name: 'Dédalo (1922)', cls: 'Dédalo (1922)', nation: 'Spain', type: 'AK', role: 'Seaplane and airship carrier', year: 1925, dim: [132.6, 16.8, 6.3], t: [9900, 10800], kts: 12.5, power: `3,000 ihp, 1 shaft, ${T}`, crew: 324,
    blurb: 'The only ship ever built to look after airships, balloons and seaplanes together, with a mooring mast on the bow for a small airship and a long hangar aft. Her aircraft covered the landing at Al Hoceima in 1925. In 1934 a Cierva autogiro landed on her deck and took off again, the first rotorcraft to do so on a ship.',
    hull: { z: [0, 8, 90, 8, 90, 9.4, 100, 9.8], rake: 0.4, bow: 'plumb', stern: 'counter', over: 3, form: 'bb', sd: 0.6, sw: 0.4, ports: 2 },
    parts: [['h', 4, 42, 0.94, 3.6, { rail: 2 }], ['h', 46, 62, 0.7, 2.6, { deck: 1, rail: 2 }], ['b', 55, 61, 0.64, 'open', 1, { top: 17.6 }], ['f', 50, 23, 3.4, 3.2, { base: 0.6 }], ['m', 43.6, 29, 'pole', { yards: [24, 3] }], ['m', 64, 29, 'pole', { yards: [24, 4] }], ['m', 94.6, 26, 'lattice', { at: 25, r: 1.6, k: 0.3, yards: [] }], ['k', 44.4, 0.5, 7, -8, 0.8], ['k', 65, 0, 7, 8, 0], ['o', [47, 53], 0.84, 8, 2.8], ['v', [48, 53.4], 0.36, 0.6]],
    guns: [['de105_35', 87, 0.6, 0.1], ['uk47mm', 63, 0.7, 0.1]], labels: { main: '105 mm guns' },
  },
  {
    id: 'foudre14', name: 'Foudre', cls: 'Foudre', nation: 'France', type: 'AK', role: 'Seaplane carrier', year: 1914, dim: [118.8, 15.6, 7.2], t: [5971, 6100], kts: 19.5, power: `11,500 ihp, 2 shafts, ${T}`, crew: 410,
    blurb: 'Built in 1896 to carry torpedo boats, she became the first ship of any navy with a hangar for aircraft in 1912, eight years before the word aircraft carrier was in common use. In May 1914 a Caudron took off from a platform over her bow. She served in the Mediterranean and off the Dardanelles.',
    air: [['fbah', 4]],
    hull: { z: [0, 5.6, 78, 5.6, 78, 7.8, 100, 8.2], rake: 0.6, bow: 'ram', stern: 'counter', over: 3, form: 'cr', sd: 0.4, ports: 2, plank: true },
    parts: [['h', 20, 33, 0.7, 6.2, { rail: 0 }], ['h', 37, 74, 0.56, 2.5, { deck: 1, rail: 2 }], ['b', 68, 73.4, 0.56, 'open', 1, { top: 14 }], ['f', 40, 19.6, 3, 2.8, { base: 0.6 }], ['f', 50, 19.6, 3, 2.8, { base: 0.6 }], ['f', 60, 19.6, 3, 2.8, { base: 0.6 }], ['m', 35, 29, 'pole', { yards: [24, 3] }], ['m', 75.4, 31, 'pole', { yards: [25, 4] }], ['k', 18.6, 0.7, 6, 8, 0.9], ['o', [45, 55, 65], 0.76, 9, 2.8], ['v', [45, 55], 0.3, 0.6]],
    guns: [['fr100_45', [90, 3], 0, 0.1], ['fr100_45', [77, 58, 35.6], 0.82, 0.1], ['fr65_50', [66, 50], 0.86, 0.1]], labels: { main: '100 mm guns' },
  },
  {
    id: 'orlitsa15', name: 'Orlitsa', cls: 'Orlitsa', nation: 'Russia', type: 'AK', role: 'Seaplane carrier', year: 1916, dim: [95, 12.2, 5.2], t: [3800, 4000], kts: 12, power: `2,200 ihp, 1 shaft, ${T}`, crew: 130,
    blurb: 'A passenger ship of the Baltic coast, armed and given two hangars in the winter of 1915. On 4 July 1916 four of her Grigorovich boats met four German seaplanes over the Gulf of Riga and drove them off, one of the first battles between naval aircraft. Under her old trade she sailed the Pacific until 1964.',
    air: [['m9', 5]],
    hull: { z: [0, 6.4, 12, 6.4, 12, 4.6, 36, 4.6, 36, 6.8, 64, 6.8, 64, 4.8, 86, 4.8, 86, 7, 100, 7.6], rake: 0.3, bow: 'plumb', stern: 'counter', over: 3, form: 'bb', sd: 0.5, sw: 0.3, ports: 2 },
    parts: [['h', 14, 25.4, 0.9, 5.4, { rail: 0 }], ['h', 67, 82, 0.9, 5.4, { rail: 0 }], ['h', 38, 62, 0.7, 2.5, { deck: 1, rail: 2 }], ['b', 56, 61, 0.64, 'open', 1, { top: 13.2 }], ['f', 48, 19, 2.8, 2.6, { base: 0.6 }], ['m', 37, 25, 'pole', { yards: [] }], ['m', 65.4, 26, 'pole', { yards: [21, 4] }], ['k', 35.6, 0.7, 7, 8, 0], ['k', 64.8, 0, 7, -8, 0], ['o', [42, 52], 0.86, 7, 2.7], ['v', [44, 52], 0.36, 0.5]],
    guns: [['ru75_50', [94, 5], 0, 0.1], ['ru75_50', [90, 9, 60], 0.7, 0.1]], labels: { main: '75 mm guns' },
  },
  {
    id: 'santaelena15', name: 'SMS Santa Elena', cls: 'Santa Elena', nation: 'Germany', type: 'AK', role: 'Seaplane carrier', year: 1916, dim: [137.8, 16.7, 6.7], t: [11000, 11700], kts: 11, power: `3,800 ihp, 1 shaft, ${T}`, crew: 122,
    blurb: 'A freighter of the South America line that carried four floatplanes in two hangars from 1915. In October 1917 her aircraft scouted for the landing on the Baltic islands, where German and Russian fleets fought their last big battle.',
    air: [['ff33', 4]],
    hull: { z: [0, 8, 9, 8, 9, 5.8, 40, 5.8, 40, 8, 58, 8, 58, 5.8, 90, 5.8, 90, 8.2, 100, 8.8], rake: 0.3, bow: 'plumb', stern: 'counter', over: 3, form: 'bb', sd: 0.5, sw: 0.3, ports: 1 },
    parts: [['h', 14, 27.4, 0.9, 6, { rail: 0 }], ['h', 66, 84, 0.9, 6, { rail: 0 }], ['h', 41, 57, 0.66, 2.6, { deck: 1, rail: 2 }], ['b', 51, 56, 0.62, 'open', 1, { top: 15 }], ['f', 46.4, 23, 3.4, 3.2, { base: 0.6 }], ['m', 39, 30, 'pole', { yards: [] }], ['m', 62, 30, 'pole', { yards: [25, 4] }], ['k', 38.6, 0.7, 7, 7, 0], ['k', 61.2, 0, 7, -7, 0], ['o', [43, 49], 0.86, 8, 2.8], ['v', [44, 50], 0.36, 0.6]],
    guns: [['de88_45', [94, 4], 0, 0.1]], labels: { main: '8.8 cm guns' },
  },
];
export const PLANS_SEAPLANE: Plan[] = [...japan, ...usa, ...britain, ...others];
