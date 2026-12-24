import type { Plan } from './shipplan.ts';

/* Coast Guard cutters, tenders and landing ships that were missing. */
export const PLANS_USA_CONWAY2: Plan[] = [
  {
    id: 'duane84', name: 'USCGC Duane', num: '33', cls: 'Treasury class', nation: 'USA', type: 'PG', role: 'High endurance cutter', year: 1984, paint: 'liner', dim: [99.7, 12.5, 3.8], t: [2216, 2656], kts: 19.5, power: '6,200 shp, 2 shafts, geared turbines', crew: 140, range: '8,000 nm at 10.5 kts',
    batch: ['treasury', 'As in 1984', 'White again, one 5-inch gun and nothing more to speak of, with an air search radar on a tower aft.'],
    blurb: 'Nearly fifty years after she was built, still out in the Atlantic looking for smugglers and people in trouble. She lies off Key Largo now, sunk on purpose in 1987 as a reef for divers.',
    hull: { z: [0, 4.7, 18.6, 4.5, 18.6, 3.5, 61, 4, 61, 5.4, 100, 7.4], rake: 2.6, stern: 'cruiser', ports: 2, sd: 0.56, form: 'cr' },
    parts: [['h', 27, 40, 0.6, 5.6], ['h', 40, 61, 0.6, 2.8], ['h', 45.6, 49.4, 0.5, 5], ['h', 50, 61, 0.46, 2.8], ['h', 61, 74, 0.58, 4.2], ['b', 61.6, 68.4, 0.54, 'us', 1, { top: 14.4 }], ['h', 74, 81, 0.36, 1.9], ['f', 53.6, 15.4, 4.6, 3.2, { cap: 'flat', rake: 0.4 }], ['m', 59.8, 35, 'pole', { rake: 1.2, yards: [29.6, 2.2, 22, 1.2] }], ['g', 'sps64', 63.6, 0, 1], ['m', 31.6, 20, 'lattice', { at: 19.8, r: 1.6, k: 0.6, yards: [] }], ['g', 'sps29', 31.6, 0, 20], ['m', 29.4, 25.4, 'pole', { yards: [24.4, 1.4] }], ['o', [54.6], 0.8, 8.4, 0.9], ['o', [22.6], 0.7, 6, 0.9], ['r', [44], 0.7]],
    guns: [['us5_38s', 84.6, 0, 0.2], ['us50s', [70, 34], 0.5, 0.1]],
  },
  {
    id: 'bear83', name: 'USCGC Bear', num: '901', cls: 'Famous Cutter class', nation: 'USA', type: 'PG', role: 'Medium endurance cutter', year: 1983, paint: 'liner', dim: [82.3, 11.6, 4.2], t: [1200, 1780], kts: 19.7, power: '7,300 bhp diesels, 2 shafts', crew: 100, range: '9,500 nm at 13 kts',
    blurb: 'A long-legged patrol ship with a hangar that slides out like a telescope over her helicopter. The thirteen of the class have spent forty years stopping smugglers, and carry the names of cutters known from the Arctic to the Civil War.',
    hull: { z: [0, 2.6, 17.6, 2.6, 17.6, 4.9, 55, 5.2, 57, 8.2, 73, 8.4, 76, 6, 100, 7.2], rake: 3.4, stern: 'transom', over: 0.6, ports: 1, form: 'mod', sd: 0.84, sw: 0.7 }, smooth: 1,
    parts: [['p', 23.6, 5.6], ['h', 28, 44, 0.62, 5.8], ['h', 44, 53, 0.62, 6], ['h', 57.4, 70, 0.72, 2.8], ['b', 69, 78, 0.7, 'late', 1, { top: 11.6 }], ['f', 54.4, 14.4, 3.2, 3, { cap: 'box', base: 1 }], ['m', 58.4, 26, 'tower', { r: 0.9, at: 17, yards: [24.4, 2], decks: [16.8, -1.4, 2.2, 1.6] }], ['g', 'sps73', 59.6, 0, 17], ['g', 'mk92', 73.4, 0, 2.6], ['g', 'slq32v1', 62.6, 0.4, 0.8], ['m', 43.6, 22, 'pole', { yards: [] }], ['m', 16.4, 19, 'pole', { y: 0.8, yards: [] }], ['o', [49], 0.84, 7.4, 1], ['r', [66], 0.8]],
    guns: [['us76_62', 83.6, 0, 0.2], ['us50s', [79, 40], 0.5, 0.1]],
    air: [['hh52', 1]],
  },
  {
    id: 'polarstar', name: 'USCGC Polar Star', num: '10', cls: 'Polar class', nation: 'USA', type: 'PG', role: 'Icebreaker', year: 1976, paint: 'liner', dim: [121.6, 25.5, 8.5], t: [10863, 13190], kts: 18, power: '60,000 shp gas turbines and 18,000 bhp diesels, 3 shafts', crew: 163, range: '28,000 nm at 13 kts',
    blurb: 'The most powerful icebreaker not driven by reactors, able to push without stopping through six feet of ice. Half a century on she still opens the channel to McMurdo Station every southern summer.',
    hull: { z: [0, 6, 25, 6.4, 60, 7, 100, 11], rake: 6, stern: 'cruiser', ports: 1, form: 'cr', sd: 0.66, sw: 0.36, full: 2.4, flare: 0.62 },
    parts: [['h', 4.6, 25, 0.84, 1.5, { rail: 1 }], ['p', 13.6, 7], ['h', 27, 46, 0.66, 6.2], ['h', 46, 60, 0.7, 2.6], ['h', 46.4, 54, 0.56, 6], ['f', 45.4, 21.4, 6, 5, { cap: 'flat', base: 1 }], ['h', 60, 75.4, 0.72, 5], ['h', 61, 66.4, 0.42, 9.8], ['b', 67.6, 75.2, 0.74, 'late', 1, { top: 18.6 }], ['m', 64.6, 41, 'tower', { r: 1.1, at: 32, yards: [38, 3, 35, 2], black: 32, decks: [32, -1.6, 2.4, 1.4] }], ['g', 'sps64', 65.6, 0, 32.2], ['k', 27.6, 0.6, 8, 12, 0.5], ['k', 76.8, 0, 7, 10], ['o', [36], 0.88, 9.6, 1.2], ['r', [57], 0.8]],
    guns: [['us50s', [72, 40], 0.6, 0.1]],
    air: [['hh52', 2]],
  },
  {
    id: 'thetis31', name: 'USCGC Nemesis', num: '111', cls: 'Thetis class', nation: 'USA', type: 'PG', role: 'Coast Guard cutter', year: 1943, dim: [50.3, 7.7, 2.5], t: [334, 350], kts: 16, power: '1,340 bhp diesels, 2 shafts', crew: 75, range: '6,400 nm at 6 kts',
    blurb: 'Built to chase rum runners who gave up smuggling just as she was finished. Her sister Icarus sank U-352 off Cape Lookout in May 1942 and brought in the first German submariners taken by Americans.',
    hull: { z: [0, 2.9, 40, 2.7, 70, 3.4, 100, 5], rake: 1, stern: 'cruiser', ports: 1, sd: 0.56, form: 'dd' },
    parts: [['h', 22, 64, 0.56, 2.3], ['b', 50, 62.4, 0.54, 'us', 1, { top: 9.2 }], ['f', 40.4, 9.6, 3, 2.2, { cap: 'flat' }], ['m', 51.4, 20.6, 'pole', { yards: [16.6, 1.6], at: 19, r: 0.6 }], ['g', 'so', 51.4, 0, 20.6], ['m', 27, 17, 'pole', { yards: [13.6, 1.2] }], ['o', [32.4], 0.62, 6, 0.8], ['r', [45], 0.5]],
    guns: [['us3_50', 77, 0, 0.2], ['us3_50', 15.6, 0, 0.2], ['us20', [66, 24], 0.4, 0.1], ['dcrail', 2.6, 0.36], ['kgun', 9, 0.7]],
  },
  {
    id: 'harrietlane26', name: 'USCGC Harriet Lane', num: '141', cls: 'Active class', nation: 'USA', type: 'PG', role: 'Coast Guard cutter', year: 1943, dim: [38.1, 7.2, 2.3], t: [232, 283], kts: 13, power: '800 bhp diesels, 2 shafts', crew: 38, range: '3,500 nm at 7 kts',
    blurb: 'One of thirty-three little Buck and a Quarters built to trail smugglers in the days of Prohibition. They kept the sea so well that some were still at work after fifty years, and two were lost in one hurricane in 1944.',
    hull: { z: [0, 2.3, 40, 2.1, 70, 2.6, 100, 3.8], rake: 0.8, stern: 'cruiser', ports: 1, sd: 0.6, form: 'dd', full: 2.1 },
    parts: [['h', 30, 63.4, 0.56, 1.9], ['b', 50, 62.4, 0.54, 'us', 1, { top: 6.6 }], ['f', 42, 7.4, 1.7, 1.5, { cap: 'flat' }], ['m', 52.4, 14, 'pole', { yards: [11.4, 1.4] }], ['g', 'so', 52.4, 0, 14], ['o', [36], 0.6, 5, 0.8], ['r', [47], 0.4]],
    guns: [['us40s', 76, 0, 0.2], ['us20', 24, 0, 0.2], ['dcrail', 4, 0.36]],
  },
  {
    id: 'curtiss40', name: 'USS Curtiss', num: '4', cls: 'Curtiss class', nation: 'USA', type: 'AK', role: 'Seaplane tender', year: 1943, dim: [160.7, 21.1, 6.5], t: [8671, 13475], kts: 19.7, power: '12,000 shp, 2 shafts, geared turbines', crew: 1195, range: '12,000 nm at 12 kts',
    blurb: 'The first tender drawn for the job, a floating base for two squadrons of Catalinas. At Pearl Harbor she shot at a midget submarine in the harbor and was hit by a bomb and by a falling aircraft, and she was mended by New Year.',
    hull: { z: [0, 7.4, 22, 7.4, 22, 9.4, 78, 10.4, 100, 13], rake: 4.6, stern: 'cruiser', ports: 2, form: 'cr', sd: 0.7, sw: 0.4, full: 2.2 },
    parts: [['h', 22.6, 38, 0.86, 8], ['h', 38, 72, 0.8, 4], ['h', 40, 72, 0.68, 3], ['b', 63, 72, 0.6, 'us', 2, { top: 23.4 }], ['g', 'mk37', 65.6, 0, 0.6], ['h', 24.4, 28, 0.36, 3.6], ['g', 'mk37', 26.2, 0, 0.6], ['f', 41.6, 26, 4.2, 3.4], ['f', 51.4, 26.6, 4.6, 3.8, { rake: 0.4 }], ['m', 62, 40, 'tripod', { at: 30, r: 1.4, legs: 2.4, yards: [35, 4] }], ['g', 'sk', 60.6, 0, 31], ['m', 38.6, 37, 'pole', { yards: [31, 3] }], ['k', 8.6, 0, 12, 8], ['k', 36, 0.3, 15, -10, 0.6], ['o', [46, 57], 0.86, 9, 0.8], ['r', [52, 43], 0.76]],
    guns: [['us5_38s', [86.6, 79.6], 0, [0.2, 2.6]], ['us5_38s', [32, 18.6], 0, 0.3], ['us40q', [75, 47], 0.5, 0.1], ['us40t', 13, 0.6, 0.1], ['us20', [70, 60, 40, 34], 0.8, 0.1]],
  },
  {
    id: 'artemis44', name: 'USS Artemis', num: '21', cls: 'Artemis class', nation: 'USA', type: 'AK', role: 'Attack cargo ship', year: 1944, dim: [129.8, 17.7, 4.7], t: [4087, 7080], kts: 16.9, power: '6,000 shp, 2 shafts, turbo-electric', crew: 303, range: '10,000 nm at 12 kts',
    blurb: 'Drawn small and shallow so that she could work close to a beach, with landing craft hung all along her sides. The first of thirty-two built at Providence in a year, she was off Iwo Jima six months after she was finished.',
    hull: { z: [0, 7.4, 30, 6.9, 70, 7, 100, 9.2], rake: 2.6, stern: 'cruiser', ports: 2, form: 'cr', sd: 0.68, sw: 0.36, full: 2.2 },
    parts: [['h', 35.4, 44.6, 0.8, 7.4], ['f', 40.6, 20.6, 4.6, 3.6, { cap: 'flat' }], ['h', 47, 56.6, 0.8, 7.4], ['f', 55, 20.6, 4.6, 3.6, { cap: 'flat' }], ['h', 57.6, 62.6, 0.78, 5], ['b', 57.8, 62.6, 0.7, 'us', 1, { top: 16.6 }], ['m', 21.6, 33, 'lattice', { at: 22, r: 1.8, k: 0.8, yards: [29.6, 2], booms: [1.4, 14, 9, 13, -1.4, -14, 9, 13] }], ['m', 76.8, 31, 'pole', { yards: [26, 2], booms: [-0.8, -13, 9, 13] }], ['g', 'sg', 76.8, 0, 31], ['h', 77.4, 82.6, 0.5, 2.2], ['h', 26, 33, 0.36, 0.8], ['h', 65, 73, 0.36, 0.8], ['h', 8, 14, 0.6, 0.9], ['r', [45.8], 0.7]],
    guns: [['us5_38o', 10.4, 0, 0.2], ['us40t', 80, 0, 0.3], ['us40t', 86.6, 0, 0.2], ['us40t', [59, 36], 0.6, 0.2], ['us20', [84, 74, 50, 41, 17], 0.66, 0.1]],
  },
  {
    id: 'lcsl', name: 'USS LCS(L)-45', num: '45', cls: 'LCS(L)(3) class', nation: 'USA', type: 'PG', role: 'Landing support ship', year: 1945, dim: [48.2, 7.1, 1.8], t: [250, 387], kts: 16.5, power: '1,600 bhp diesels, 2 shafts', crew: 71, range: '5,500 nm at 12 kts',
    blurb: 'The Mighty Midgets: an infantry landing craft stuffed with six 40 mm guns, to follow the boats in and keep firing after the big ships had to stop. Off Okinawa they lay on the picket line beside the destroyers and shot at suicide aircraft all spring.',
    hull: { z: [0, 2.7, 80, 2.8, 100, 3.7], rake: 1.8, stern: 'transom', ports: 1, form: 'mod', sd: 0.8, sw: 0.7, ent: 0.36 },
    parts: [['h', 44, 67, 0.6, 2.3], ['h', 54, 66, 0.42, 1.8, { r: 1 }], ['b', 56.6, 64.6, 0.4, 'us', 1, { top: 9 }], ['h', 68, 79, 0.5, 2.6], ['h', 26, 31, 0.4, 2.2], ['g', 'mk51', 28.4, 0, 0.5], ['m', 54.6, 17, 'pole', { rake: 0.4, yards: [14.6, 1.6] }], ['g', 'so', 54.6, 0, 17], ['g', 'mk51', 69.6, 0, 0.4], ['r', [49], 0.6]],
    guns: [['us40t', 88.4, 0, 0.2], ['us40t', 74.6, 0, 0.2], ['us40t', 17.6, 0, 0.2], ['us20', [51, 34], 0.5, 0.1]],
  },
  {
    id: 'panay28', name: 'USS Panay', cls: 'Panay class', nation: 'USA', type: 'PG', role: 'River gunboat', year: 1928, paint: 'white', dim: [58.2, 8.6, 1.6], t: [450, 474], kts: 15, power: '2,250 ihp, 2 shafts, triple expansion', crew: 59,
    blurb: 'Built at Shanghai to guard American trade on the Yangtze. Japanese aircraft bombed and sank her above Nanking on 12 December 1937, with her flags painted large on the awnings, and a newsreel man aboard filmed it.',
    hull: { z: [0, 2.2, 50, 2.1, 100, 3.6], rake: 0.8, stern: 'round', ports: 1, form: 'tub', sd: 0.6, sw: 0.4, full: 2 },
    parts: [['h', 7, 78, 0.8, 2.4, { rail: 1 }], ['h', 18, 72, 0.66, 2.3, { rail: 1 }], ['b', 58, 72, 0.56, 'open', 1, { top: 9.8 }], ['f', 40, 13.8, 2.1, 1.9, { cap: 'band', base: 0.5 }], ['f', 48.4, 13.8, 2.1, 1.9, { cap: 'band', base: 0.5 }], ['m', 23, 17, 'pole', { yards: [15, 1.4] }], ['m', 59.6, 22, 'pole', { yards: [18, 2.4] }], ['v', [20, 29.6, 35.6], 0.3, 0.45], ['l', [70], 0, 0.4], ['o', [28], 0.8, 6, 0.5]],
    guns: [['us3_50', 86, 0, 0.2], ['us3_50', 16.6, 0, 0.2], ['us50s', [64, 52, 32], 0.6, 0.1]],
  },
];
