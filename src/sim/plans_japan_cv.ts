import type { Plan } from './shipplan.ts';

/* Aircraft carriers of Japan, sides measured from the drawings in Conway 1922-1946. Lifts and the outline of the decks come from general knowledge. */
export const PLANS_JAPAN_CV: Plan[] = [
  {
    id: 'hosho', name: 'Hosho', cls: 'Hosho', nation: 'Japan', type: 'CV', year: 1941, dim: [168.1, 18, 6.2], t: [7470, 10000], kts: 25, power: '30,000 shp, 2 shafts', crew: 550, range: '8,680 nm at 12 kts',
    blurb: 'Finished in December 1922 as the first ship in the world designed as a carrier to be completed. She followed Yamamoto to Midway with a few biplanes, taught a generation of pilots to land, and brought soldiers home after the war.',
    air: [['a5m', 11], ['b4y', 8]],
    hull: { z: [0, 5, 14, 5.2, 70, 5.4, 84, 7.6, 100, 8.8], rake: 3.4, bow: 'raked', stern: 'cruiser', ports: 1, form: 'cr', bilge: 0.6 },
    fd: {
      z: 13.4, port: [2, 7, 5, 9.6, 12, 11.2, 70, 11.2, 84, 9, 93, 5], hangar: [13, 82, 7.4, 6], sides: 'shut', lifts: [[70, 0, 12.8, 8.5], [24, 0, 13.7, 7.2]], ropes: [6, 9, 12, 15, 18, 21, 24], park: 9,
      gal: [[19, 23, 0, 3, 1.5], [58, 62, 0, 3, 1.5]],
    },
    parts: [['f', 46, 11.6, 2.4, 2.2, { y: 1.5, side: -1, down: 8.6 }], ['f', 49, 11.6, 2.4, 2.2, { y: 1.5, side: -1, down: 8.6 }], ['f', 52, 11.6, 2.4, 2.2, { y: 1.5, side: -1, down: 8.6 }], ['h', 82, 87, 0.7, 2.4], ['o', [38, 64], 0.9, 8, 0.5]],
    guns: [['jp25t', [20, 22], 1], ['jp25t', [59, 61], 1]],
  },
  {
    id: 'akagi', name: 'Akagi', cls: 'Akagi', nation: 'Japan', type: 'CV', year: 1942, dim: [260.7, 31.3, 8.7], t: [36500, 42750], kts: 31.2, power: '133,000 shp, 4 shafts', crew: 2000, range: '8,200 nm at 16 kts', arm: [152, 79, 25, 0.35],
    blurb: 'Begun as a battlecruiser, given three flight decks one above the other, and rebuilt with a single long one in 1938. Flagship of Nagumo at Pearl Harbor; one bomb among armed aircraft in her hangar was enough at Midway.',
    air: [['zero', 24], ['val', 18], ['kate', 18]],
    hull: { z: [0, 5.8, 12, 5.8, 14.6, 9, 72, 9, 75.6, 7, 100, 7.8], rake: 7, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.62, sw: 0.1, form: 'cr' },
    fd: {
      z: 19.6, port: [2, 9, 5, 12, 12, 14, 30, 15.2, 75, 15.2, 88, 13, 97.4, 9.6], hangar: [17, 86, 12.6, 10], sides: 'shut', lifts: [[69, 0, 11.8, 16], [47, 2, 11.8, 13], [27, 0, 12.8, 8.4]], ropes: [6, 9, 12, 15, 18, 21, 24, 30], spec: { dip: [-91.5, 1.2, 74, 0.9] },
      gal: [[29, 34.6, 0, 5, 3.6], [40.4, 50.4, 0, 5, 3.6], [15, 26, 0, 3.4, 1.8], [64, 73, 0, 3.4, 1.8]],
      isle: [15.6, [['h', 50.6, 56, 2, 3], ['b', 52, 55.4, 2, 'ijn', 3, { top: 30.4 }], ['h', 56.2, 57.6, 1.4, 1.2], ['g', 't94', 53.4, 0, 0.6], ['m', 50, 35, 'pole', { yards: [29, 2.4] }]]],
    },
    parts: [['f', 57, 17.6, 17, 5.2, { y: 1.42, side: -1, down: 10.6 }], ['h', 9.4, 16, 0.6, 3.2], ['o', [7], 0.5, 9, 0.8]],
    guns: [['jp20_50c', [17.6, 20.8, 24], 1, 0, { z: 3.4 }], ['jp12_45t', [31.8, 42.8, 48], 1], ['jp25t', [16.4, 19.6, 22.8, 25], 1], ['jp25t', [66, 69, 72], 1]], labels: { sec: 'Main battery' },
  },
  {
    id: 'kaga', name: 'Kaga', cls: 'Kaga', nation: 'Japan', type: 'CV', year: 1942, dim: [247.7, 32.5, 9.5], t: [38200, 43650], kts: 28.3, power: '127,400 shp, 4 shafts', crew: 2016, range: '10,000 nm at 16 kts', arm: [280, 38, 25, 0.4],
    blurb: 'A battleship hull saved from the breakers when an earthquake wrecked the one meant to be converted. She carried more aircraft than any other Japanese carrier at Pearl Harbor, and burned out at Midway within nine hours.',
    air: [['zero', 21], ['val', 21], ['kate', 27]],
    hull: { z: [0, 4.6, 13.6, 4.8, 15, 9, 72, 9, 80, 7.4, 100, 8], rake: 5, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.6, sw: 0.12, form: 'cr' },
    fd: {
      z: 20.4, port: [0.4, 11, 4, 13.4, 10, 15.2, 80, 15.2, 92, 14, 99.6, 11], hangar: [16, 88, 13, 10], sides: 'shut', lifts: [[78, 0, 10.7, 12], [58, 2, 10.7, 15.9], [27, 0, 11.5, 9.6]], ropes: [4, 7, 10, 13, 16, 19, 22, 33], park: 16, spec: { dip: [-91, 1.1, 91, 0.6] },
      gal: [[31.4, 44, 0, 5, 3.6], [74.6, 86.6, 0, 5, 3.6], [14, 28, 0, 3.4, 1.8], [64.6, 72, 0, 3.4, 1.8]],
      isle: [-15.8, [['h', 61.4, 67.6, 1.9, 2.6], ['b', 63.6, 66.8, 1.9, 'ijn', 2, { top: 28.4 }], ['g', 't94', 65, 0, 0.6], ['m', 62.2, 35, 'pole', { yards: [30, 2.4] }]]],
    },
    parts: [['f', 53, 18.4, 10.6, 5, { y: 1.36, side: -1, down: 12.4 }], ['o', [6.4], 0.5, 9, 0.8], ['o', [59], 1, 11, 0.6]],
    guns: [['jp20_50c', [16.4, 20.6, 24.8, 29, 33.2], 1, 0, { z: 3.6 }], ['jp127hl', [34.2, 41.4, 77.6, 83.6], 1], ['jp25t', [16, 19.6, 23.2, 26.6], 1], ['jp25t', 70, 1], ['jp25t', 66, 1, 0, { side: 1 }]], labels: { sec: 'Main battery' },
  },
  {
    id: 'ryujo', name: 'Ryujo', cls: 'Ryujo', nation: 'Japan', type: 'CV', year: 1942, dim: [179.9, 20.8, 7.1], t: [10600, 13650], kts: 29, power: '65,000 shp, 2 shafts', crew: 924, range: '10,000 nm at 14 kts',
    blurb: 'Drawn under the treaty limit with one hangar and given a second while she was building, so that she towered over a cruiser hull. Twice strengthened and never quite steady, she was sunk as bait off the Solomons in August 1942.',
    air: [['zero', 24], ['kate', 9]],
    hull: { z: [0, 3.8, 10, 4.2, 70, 5.4, 81, 6.6, 83, 7, 100, 8], rake: 4.6, bow: 'raked', stern: 'cruiser', ports: 1, sd: 0.66, sw: 0.16, form: 'cr', bilge: 0.55 },
    fd: {
      z: 15, port: [0.4, 8, 4, 10.4, 12, 11.5, 78, 11.5, 86, 9.6], hangar: [9, 82, 9, 6], sides: 'shut', lifts: [[62, 0, 15.7, 11.1], [24, 0, 10.8, 8]], ropes: [3, 6, 9, 12, 15, 18, 28], park: 14,
      gal: [[49.6, 57.6, 0, 5, 3], [58.6, 66.6, 0, 5, 3], [16, 27, 0, 3, 1.6], [69, 79, 0, 3, 1.6]],
    },
    parts: [['f', 35, 13.4, 3.6, 3, { y: 1.46, side: -1, down: 9.4 }], ['f', 40, 13.4, 3.6, 3, { y: 1.46, side: -1, down: 9.4 }], ['b', 82, 86, 0.76, 'ijn', 2, { top: 13.2 }], ['o', [48, 57], 1, 10, 0.6]],
    guns: [['jp127hl', [53.6, 62.6], 1], ['jp25t', [18, 22, 25.4], 1], ['jp25tr', [71, 74, 77], 1]],
  },
  {
    id: 'soryu', name: 'Soryu', cls: 'Soryu', nation: 'Japan', type: 'CV', year: 1942, dim: [227.5, 21.3, 7.6], t: [15900, 19800], kts: 34.5, power: '152,000 shp, 4 shafts', crew: 1100, range: '7,750 nm at 18 kts', arm: [46, 25, 0, 0.1],
    blurb: 'Light, very fast and the pattern for almost every Japanese fleet carrier that followed. Three bombs from Yorktown hit her within a few minutes at Midway, and she was abandoned a quarter of an hour later.',
    air: [['zero', 21], ['val', 18], ['kate', 18]],
    hull: { z: [0, 5.6, 8, 5.8, 10, 6.8, 78, 6.6, 82, 7.4, 100, 8.6], rake: 4.4, bow: 'raked', stern: 'cruiser', ports: 1, sd: 0.62, sw: 0.14, form: 'cr', bilge: 0.65 },
    fd: {
      z: 12.8, port: [0.4, 8.6, 5, 11.4, 14, 13, 76, 13, 88, 11, 95.6, 8], hangar: [12, 86, 9, 7], sides: 'shut', lifts: [[70, 0, 11.5, 16], [49, -2.4, 11.5, 12], [29, 0, 11.8, 10]], ropes: [5, 8, 11, 14, 17, 20, 23, 35],
      gal: [[16.8, 24, 0, 5, 2.6], [67.6, 82, 0, 5, 2.6], [27, 40, 0, 3.2, 1.6]],
      isle: [-13.8, [['h', 57.6, 63.4, 1.8, 2.4], ['b', 59.4, 62.8, 1.8, 'ijn', 2, { top: 21 }], ['g', 't94', 61, 0, 0.6], ['m', 58.2, 31, 'pole', { yards: [25, 2.4] }]]],
    },
    parts: [['f', 46.6, 11.6, 6, 4.2, { y: 1.62, side: -1, down: 7.4, rake: 0.6 }], ['f', 51.8, 11.6, 6, 4.2, { y: 1.62, side: -1, down: 7.4, rake: 0.6 }], ['o', [6], 0.6, 8, 0.6], ['o', [66], 1, 10, 0.6]],
    guns: [['jp127hl', [20.4, 71.4, 78.2], 1], ['jp25t', [28.6, 32, 35.4, 38.6], 1], ['jp25t', [91.6], 0.3, 0, { z: 9.2 }]],
  },
  {
    id: 'hiryu', name: 'Hiryu', cls: 'Hiryu', nation: 'Japan', type: 'CV', year: 1942, dim: [227.4, 22.3, 7.8], t: [17300, 21900], kts: 34.3, power: '153,000 shp, 4 shafts', crew: 1101, range: '10,330 nm at 18 kts', arm: [90, 25, 0, 0.15],
    blurb: 'A stouter Soryu with her bridge on the port side, a place tried only here and in Akagi. Alone after the first morning at Midway, she struck back twice and crippled Yorktown before dive bombers found her too.',
    air: [['zero', 21], ['val', 18], ['kate', 18]],
    hull: { z: [0, 5.4, 8, 5.6, 10, 7, 78, 7, 82, 7.4, 100, 8.6], rake: 4, bow: 'raked', stern: 'cruiser', ports: 1, sd: 0.62, sw: 0.14, form: 'cr', bilge: 0.7 },
    fd: {
      z: 12.6, port: [0.4, 8.6, 5, 11.4, 14, 13.5, 76, 13.5, 88, 11.4, 96.4, 8.4], hangar: [12, 86, 9.4, 7], sides: 'shut', lifts: [[72, 0, 13, 16], [50, -2.4, 12, 13], [29, 0, 11.8, 13]], ropes: [5, 8, 11, 14, 17, 20, 23, 35], park: 11,
      gal: [[16.8, 24, 0, 5, 2.6], [68, 82, 0, 5, 2.6], [26, 39.6, 0, 3.4, 1.6]],
      isle: [14.4, [['h', 45.6, 53, 1.9, 2.4], ['b', 47.6, 52.2, 1.9, 'ijn', 2, { top: 21.4 }], ['g', 't94', 49, 0, 0.6], ['m', 45.6, 31, 'pole', { yards: [25, 2.4] }]]],
    },
    parts: [['f', 48.6, 11.4, 6.4, 4.4, { y: 1.6, side: -1, down: 7.4, rake: 0.6 }], ['f', 54.4, 11.4, 6.4, 4.4, { y: 1.6, side: -1, down: 7.4, rake: 0.6 }], ['o', [6], 0.6, 8, 0.6], ['o', [65.6], 1, 10, 0.6]],
    guns: [['jp127hl', [20.4, 71.6, 78.4], 1], ['jp25tr', [28, 32.6, 37.4], 1], ['jp25t', [94], 0.2, 0, { z: 8.6, one: 1 }]],
  },
  {
    id: 'zuiho', name: 'Zuiho', cls: 'Zuiho class', nation: 'Japan', type: 'CV', year: 1942, dim: [204.8, 18.2, 6.6], t: [11262, 14200], kts: 28, power: '52,000 shp, 2 shafts', crew: 785, range: '7,800 nm at 18 kts',
    blurb: 'Laid down as a tender for submarines with a carrier hidden in her plans, to be finished within months when war came. Hurt at Santa Cruz and sunk off Cape Engano as part of the decoy that drew Halsey north.',
    air: [['zero', 21], ['kate', 9]],
    hull: { z: [0, 6.2, 8, 5.4, 60, 5.2, 88, 5.4, 100, 7.4], rake: 3.6, bow: 'raked', stern: 'cruiser', ports: 1, sd: 0.7, sw: 0.2, form: 'cr' },
    fd: {
      z: 12.4, port: [1, 8, 5, 10.4, 12, 11.5, 80, 11.5, 92, 9.6, 96, 8], hangar: [11, 80, 8.4, 5.6], sides: 'shut', lifts: [[70, 0, 13, 12], [28, 0, 12, 10.8]], ropes: [5, 8, 11, 14, 17, 20, 33], park: 14,
      gal: [[16.6, 24.4, 0, 5, 2.6], [53.4, 61.6, 0, 5, 2.6], [30, 42.4, 0, 3.2, 1.6]],
    },
    parts: [['f', 47.4, 11.8, 7, 3.6, { y: 1.72, side: -1, down: 7.4, rake: 0.4 }], ['b', 84, 88.4, 0.76, 'ijn', 1, { top: 10.6 }], ['o', [7], 0.7, 9, 0.6], ['o', [77], 0.9, 9, 0.6]],
    guns: [['jp127hl', [20.4, 57.6], 1], ['jp25tr', [31.6, 36.4, 41], 1]],
  },
  {
    id: 'hiyo', name: 'Hiyo', cls: 'Hiyo class', nation: 'Japan', type: 'CV', year: 1942, dim: [219.3, 26.7, 8.15], t: [24140, 28300], kts: 25.5, power: '56,250 shp, 2 shafts', crew: 1187, range: '11,700 nm at 18 kts', arm: [0, 25, 0, 0.05],
    blurb: 'Would have been the liner Izumo Maru, the largest in Japan. Her funnel stood on the island and leaned out over the sea to keep smoke off the deck, a trial for Taiho and Shinano; one torpedo set her alight in the Philippine Sea.',
    air: [['zero', 21], ['val', 18], ['kate', 9]],
    hull: { z: [0, 8, 10, 7.4, 60, 7.6, 80, 9.6, 100, 11.8], rake: 3.6, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.7, sw: 0.2, form: 'cr' },
    fd: {
      z: 13.6, port: [0.4, 9, 5, 12, 12, 13.6, 84, 13.6, 92, 12.4, 96.8, 11], hangar: [12, 84, 11, 8], sides: 'shut', lifts: [[69, 0, 14, 14], [27, 0, 14, 14]], ropes: [5, 8, 11, 14, 17, 20, 23, 34],
      gal: [[34, 51, 0, 5, 2.6], [73, 80, 0, 5, 2.6], [11, 31, 0, 3.4, 1.6], [83, 91, 0, 3, 1.6]],
      isle: [-15, [['h', 53.6, 68, 2.4, 3], ['h', 54.2, 65, 2.4, 4], ['b', 60.8, 64.8, 2.4, 'ijn', 1, { top: 24 }], ['f', 58, 31, 6.4, 3.6, { tilt: 24 }], ['g', 't94', 66.6, 0, 0.4], ['g', 't21', 62.4, 0, 0.4], ['m', 54.4, 33, 'pole', { yards: [28, 2.4] }]]],
    },
    parts: [['o', [7], 0.7, 9, 0.6], ['o', [81], 0.96, 8, 0.4]],
    guns: [['jp127hl', [37.6, 47.2, 76.4], 1], ['jp25tr', [13.6, 17.4, 21.4, 25.4, 29], 1], ['jp25tr', [85.4, 89], 1]],
  },
  {
    id: 'unryu', name: 'Unryu', cls: 'Unryu class', nation: 'Japan', type: 'CV', year: 1944, dim: [227.4, 22, 7.85], t: [17150, 22500], kts: 34, power: '152,000 shp, 4 shafts', crew: 1595, range: '8,000 nm at 18 kts', arm: [46, 25, 0, 0.15],
    blurb: 'Hiryu simplified for a crash programme of which only three were finished, when there were no trained air groups left for them. A submarine sank her in December 1944 while she was carrying rocket bombs and troops to Manila.',
    air: [['a6m5', 27], ['d4y', 12], ['b6n', 9]],
    hull: { z: [0, 5.4, 8, 5.6, 10, 7, 78, 7, 82, 7.4, 100, 8.6], rake: 4, bow: 'raked', stern: 'cruiser', ports: 1, sd: 0.62, sw: 0.14, form: 'cr' },
    fd: {
      z: 12.8, port: [0.4, 8.6, 5, 11.4, 14, 13.5, 76, 13.5, 88, 11.4, 96.4, 8.4], hangar: [12, 86, 9.4, 7], sides: 'shut', lifts: [[72, 0, 14, 14], [29, 0, 14, 14]], ropes: [5, 8, 11, 14, 17, 20, 23, 35],
      gal: [[16.8, 24, 0, 5, 2.6], [68, 82, 0, 5, 2.6], [26, 41, 0, 3.4, 1.6], [84, 91, 0, 3, 1.6]],
      isle: [-14.4, [['h', 58, 65, 1.9, 2.4], ['b', 60.4, 64.2, 1.9, 'ijn', 2, { top: 21.4 }], ['g', 't94', 61.4, 0, 0.6], ['g', 't21', 64, 0, 0.4], ['m', 58.4, 31, 'pole', { yards: [25, 2.4] }], ['g', 't13', 58.4, 0, 28]]],
    },
    parts: [['f', 47, 11.6, 6.4, 4.4, { y: 1.6, side: -1, down: 7.4, rake: 0.6 }], ['f', 52.8, 11.6, 6.4, 4.4, { y: 1.6, side: -1, down: 7.4, rake: 0.6 }], ['o', [6], 0.6, 8, 0.6]],
    guns: [['jp127hl', [20.4, 71.6, 78.4], 1], ['jp25tr', [27.6, 31, 35, 39], 1], ['jp25tr', [85.6, 89.2], 1], ['jprocket', [43, 46], 1, 0, { side: 1 }]],
  },
  {
    id: 'taiho', name: 'Taiho', cls: 'Taiho', nation: 'Japan', type: 'CV', year: 1944, dim: [260.6, 27.7, 9.6], t: [29300, 37270], kts: 33.3, power: '160,000 shp, 4 shafts', crew: 1751, range: '10,000 nm at 18 kts', arm: [55, 95, 0, 0.35],
    blurb: 'The only Japanese carrier with an armoured flight deck and a bow plated up to meet it. One torpedo cracked her petrol tanks in the Philippine Sea; hours later the fans had spread the vapour through the ship, and she blew up.',
    air: [['a6m5', 20], ['d4y', 27], ['b6n', 13], ['c6n', 3]],
    hull: { z: [0, 6.8, 8, 7.4, 20, 8.6, 78, 8.6, 88, 9.6, 100, 11], rake: 5.4, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.62, sw: 0.12, form: 'cr', bilge: 0.65 },
    fd: {
      z: 12.6, port: [0.6, 10, 5, 13, 12, 15, 78, 15, 90, 12.6, 99.4, 8.6], hangar: [14, 80, 10, 5], sides: 'hull', flare: 8, lifts: [[73, 0, 14, 14], [24, 0, 14, 14]], ropes: [4, 7, 10, 13, 16, 19, 30, 33], park: 11, stuff: 'steel',
      gal: [[21, 35.6, 0, 5, 2.4], [69, 75, 0, 5, 2.4], [10, 19, 0, 3.4, 1.6], [38, 45.6, 0, 3.4, 1.6], [78, 85, 0, 3, 1.6]],
      isle: [-16.6, [['h', 48, 66, 2.5, 3.2], ['h', 50.4, 62, 2.5, 3.6], ['b', 58.6, 61.6, 2.5, 'ijn', 1, { top: 22.6 }], ['f', 54.4, 29, 11.4, 3.8, { tilt: 24 }], ['g', 't94', 64.4, 0, 0.5], ['g', 't94', 49.2, 0, 0.5], ['g', 't21', 60, 0, 0.4], ['m', 57.8, 33.6, 'pole', { yards: [28, 2.4] }]]],
    },
    parts: [],
    guns: [['jp10_65', [24, 32.4, 72], 1], ['jp25tr', [11.6, 14.4, 17.4], 1], ['jp25tr', [39.8, 43], 1], ['jp25tr', [80, 83], 1]],
  },
  {
    id: 'chitose', name: 'Chitose', cls: 'Chitose class', nation: 'Japan', type: 'CV', year: 1944, dim: [192.5, 20.8, 7.5], t: [11190, 15300], kts: 29, power: '56,800 hp, 2 shafts, steam and diesel', crew: 800, range: '11,000 nm at 18 kts',
    blurb: 'Began as a seaplane tender with a secret bay of midget submarines and came back from the yard in 1944 as a light carrier. She and her sister Chiyoda were both lost off Cape Engano on 25 October 1944.',
    air: [['a6m5', 21], ['kate', 6], ['b6n', 3]],
    hull: { z: [0, 6.4, 20, 6.6, 60, 6.4, 82, 7.4, 100, 8.2], rake: 3.4, bow: 'raked', stern: 'cruiser', ports: 1, sd: 0.7, sw: 0.2, form: 'cr', bilge: 0.5 },
    fd: {
      z: 11.8, port: [1.6, 8, 5, 10.4, 12, 11.5, 80, 11.5, 90, 9.6, 94, 8], hangar: [14, 76, 8.8, 6.8], sides: 'shut', lifts: [[68, 0, 13, 12], [28, 0, 12, 12]], ropes: [5, 8, 11, 14, 17, 20, 33], park: 14,
      gal: [[20.6, 29, 0, 5, 2.6], [57.4, 65.6, 0, 5, 2.6], [35, 48.6, 0, 3.4, 1.6], [72, 78, 0, 3, 1.6]],
    },
    parts: [['f', 53, 11, 7, 3.6, { y: 1.5, side: -1, down: 6.8, rake: 0.4 }], ['b', 80.4, 86, 0.7, 'ijn', 1, { top: 10.2 }], ['o', [11], 0.8, 9, 0.6], ['o', [76], 0.9, 9, 0.4]],
    guns: [['jp127hl', [24.8, 61.6], 1], ['jp25tr', [37, 41.6, 46.4], 1], ['jp25tr', [74, 77], 1]],
  },
  {
    id: 'taiyo', name: 'Taiyo', cls: 'Taiyo class', nation: 'Japan', type: 'CV', year: 1943, dim: [180.2, 22.5, 7.7], t: [17830, 19700], kts: 21, power: '25,200 shp, 2 shafts', crew: 850, range: '8,500 nm at 18 kts',
    blurb: 'The liner Kasuga Maru, finished as an escort carrier without ever taking a passenger. She had no wires that suited heavy aircraft and no catapult, so she mostly ferried planes until a submarine sank her off Luzon in August 1944.',
    air: [['zero', 9], ['kate', 14]],
    hull: { z: [0, 6.6, 10, 6, 60, 6, 80, 7.4, 100, 10.6], rake: 3.4, bow: 'raked', stern: 'cruiser', ports: 2, sd: 0.76, sw: 0.36, form: 'cr' },
    fd: {
      z: 14.4, port: [1, 8, 5, 10.4, 12, 11.7, 84, 11.7, 92.6, 10], hangar: [16, 78, 9, 7], sides: 'shut', lifts: [[70, 0, 12, 13], [27, 0, 12, 13]], ropes: [5, 8, 11, 14, 17, 20, 33], park: 12,
      gal: [[14.6, 22.6, 0, 5, 3.2], [28.6, 36.6, 0, 5, 3.2], [58, 70, 0, 3.4, 1.6]],
    },
    parts: [['f', 54.4, 13, 7.6, 3.8, { y: 1.46, side: -1, down: 8.6, rake: 0.4 }], ['b', 80, 84.6, 0.7, 'ijn', 1, { top: 11.8 }], ['o', [76], 0.94, 9, 0.6], ['o', [8], 0.8, 8, 0.6]],
    guns: [['jp12_45h', [18.4, 32.6], 1], ['jp25t', [60, 64, 68], 1], ['jp25t', [94.4], 0, 0, { z: 9.9 }]],
  },
  {
    id: 'shinano', name: 'Shinano', cls: 'Shinano', nation: 'Japan', type: 'CV', year: 1944, dim: [266.1, 36.3, 10.3], t: [62000, 71890], kts: 27, power: '150,000 shp, 4 shafts', crew: 2400, range: '10,000 nm at 18 kts', arm: [205, 95, 0, 0.45],
    blurb: 'The third Yamato turned into a carrier after Midway, the largest in the world until the 1950s. She was sunk on 29 November 1944, ten days old and on her first passage, by four torpedoes from Archerfish while half her pumps were still missing.',
    air: [['a6m5', 20], ['b6n', 20], ['c6n', 7]],
    hull: { z: [0, 6, 8, 6, 12, 8.6, 60, 8.6, 82, 7.6, 100, 9.8], rake: 6, bow: 'raked', stern: 'cruiser', ports: 1, sd: 0.7, full: 3.2, sw: 0.24 },
    fd: {
      z: 14.8, port: [1.4, 11, 5, 15, 12, 19, 40, 20, 78, 20, 90, 15, 98, 9.6], hangar: [20, 84, 15, 9], sides: 'shut', lifts: [[80, 0, 15, 14], [29, 0, 13, 13]], ropes: [5, 8, 11, 14, 17, 20, 23, 34], stuff: 'steel',
      gal: [[27, 40, 0, 5, 3], [72.6, 86, 0, 5, 3], [5, 25, 0, 3.4, 1.6], [59.4, 72, 0, 3.4, 1.6]],
      isle: [-21, [['h', 40.4, 58.6, 2.8, 3], ['h', 43, 55.8, 2.8, 3.2], ['h', 44.2, 55, 2.7, 3], ['b', 49.8, 54.8, 2.7, 'ijn', 1, { top: 27.4 }], ['f', 47, 37, 12, 4.4, { tilt: 24 }], ['g', 't94', 57.2, 0, 0.5], ['g', 't94', 41.6, 0, 0.5], ['g', 't21', 53, 0, 0.4], ['m', 50.6, 42, 'pole', { yards: [36, 3] }]]],
    },
    parts: [['o', [5], 0.4, 9, 0.6]],
    guns: [['jp127hl', [30.8, 36.4, 76, 82.4], 1], ['jp25tr', [6.6, 9.4, 12.4, 15.4, 18.4, 21.4, 24], 1], ['jp25tr', [61, 64, 67, 70], 1]],
  },
];

// One helicopter spot stays free, for whoever comes back or up from below. The two forward places lie just clear of the runs to the ski jump.
const jump = (t: string, heli: string) => ({ helo: [-64, -38].map((x, i) => ({ x, y: 29.5, r: 0, t: i ? '' : heli })), ramp: [110, 151, 6] as [number, number, number], launch: [{ x: 38, y: 9, r: -0.052, run: 112 }, { x: 38, y: -7, r: 0.04, run: 112 }], park: [[-96, -21.2, 1.35], [-86.5, -23.6, 1.5], [-77, -25, 1.6], [-67.5, -25, 1.75], [27, -27, 1.5], [57, -25.5, 0.3]].map(([x, y, r]) => ({ x, y, r, t })) });
const KUZNETSOV: Plan = {
  id: 'kuznetsov', name: 'Admiral Kuznetsov', cls: 'Admiral Kuznetsov, Project 1143.5', nation: 'Russia', type: 'CV', role: 'Aircraft-carrying cruiser', year: 1995, dim: [304.5, 35.4, 9.6], t: [46540, 59100], kts: 29, power: '200,000 shp, 4 shafts', crew: 1960, range: '8,500 nm at 18 kts', arm: [0, 60, 0, 0.35],
  blurb: 'Fighters leave her over a ski jump instead of from catapults, light on fuel or weapons. Called a cruiser so that she may pass the Turkish straits, she carried twelve large anti-ship missiles under the deck forward.',
  air: [['su33', 14], ['ka27', 8], ['ka31', 2]],
  hull: { z: [0, 13.4, 100, 13.7], rake: 13, over: 2, bow: 'raked', stern: 'transom', ports: 0, sd: 0.8, sw: 0.2, form: 'cr', bilge: 0.75 }, smooth: 1, num: '063',
  fd: {
    z: 17, port: [0.4, 15, 4, 16.4, 14, 17, 22, 28, 27, 34, 62, 34, 69, 26, 76, 17, 90, 16, 99.6, 11], star: [0.4, 15, 4, 17, 12, 21, 20, 31, 26, 36.5, 64, 36.5, 72, 26, 80, 18, 90, 16, 99.6, 11], hangar: [17, 70, 14.5, 7], sides: 'hull', flare: 9, col: 0x54483f,
    lifts: [[63.6, -29.4, 15.6, 13], [32.6, -29.4, 15.6, 13]], angle: [3, -4.6, 7], wires: 4, cats: [[63, 8, -3], [63, -9, 3]], park: 12, gal: [[7, 13, 0, 5, 3], [77, 84, 0, 5, 3]], spec: jump('su33', 'ka27'),
    isle: [-28.6, [['h', 38, 57, 6, 6.6], ['h', 39, 56, 5.6, 5], ['b', 48.6, 56.4, 5.6, 'late', 1, { top: 33 }], ['h', 48.4, 54.6, 4.2, 5.4, { lean: 0.6 }], ['f', 43, 39, 11, 7, { cap: 'box' }], ['g', 'skywatch', 55.4, 0.7, 2.2, 45], ['g', 'skywatch', 47.6, 0.7, 2.2, 135], ['m', 50.6, 56, 'tower', { r: 1.6, at: 47, yards: [45, 4] }], ['g', 'topplate', 50.6, 0, 47.2], ['g', 'strutpair', 53.4, 0, 0.5], ['g', 'cakestand', 47.9, 0, 0.1], ['g', 'palmfrond', 55.6, 0, 0.3]]],
  },
  parts: [],
  guns: [['ssn19', 83, 0, 0, { z: 13.7, rounds: 12 }], ['san9', [9.8, 80.4], 1, 0, { face: 0 }], ['kashtan', [12, 78], 1], ['kashtan', [28.4, 60], 0.96, 0.1], ['ak630', [7.8, 83], 1]],
};
/** The large modern flat-tops, and the helicopter carriers that preceded and followed them. */
export const PLANS_CV_LATE: Plan[] = [
  KUZNETSOV,
  {
    ...KUZNETSOV, id: 'liaoning', name: 'Liaoning', cls: 'Liaoning, Type 001', nation: 'China', role: undefined, year: 2012, t: [43000, 60900], kts: 30, crew: 2626, range: '3,850 nm at 32 kts', num: '16',
    blurb: 'Bought in 1998 from Ukraine as an empty hull, supposedly for a casino, and finished at Dalian. She taught the Chinese navy to fly from ships, without the cruiser missiles her Russian sister carried.',
    air: [['j15', 24], ['z8', 4], ['ka31', 4], ['z9', 2]],
    fd: {
      ...KUZNETSOV.fd!, spec: jump('j15', 'z8'), col: 0x4b5054, num: '16',
      isle: [-28.6, [['h', 40, 56, 6, 6.6], ['h', 41, 55, 5.6, 5], ['b', 48.6, 55.4, 5.6, 'mod', 1, { top: 33 }], ['h', 47.6, 53.8, 4.2, 5.6, { lean: 0.6 }], ['f', 43.8, 39, 9.6, 7, { cap: 'box' }], ['g', 't346', 54.6, 0.7, 2.2, 45], ['g', 't346', 46.8, 0.7, 2.2, 135], ['m', 50.4, 56, 'tower', { r: 1.6, at: 47, yards: [45, 4] }], ['g', 't382', 50.4, 0, 47.2], ['g', 'cnsat', 54.4, 0.4, 0.4], ['g', 't364', 47.8, 0, 0.5]]],
    },
    guns: [['hhq10', [10, 80.4], 1], ['cn1130', 12.2, 1, 0, { side: 1 }], ['cn1130', 78, 1, 0, { side: 1 }], ['cn1130', 78, 1, 0, { side: -1 }], ['rbu6000', 7.8, 1]],
  },
  {
    id: 'moskva', name: 'Moskva', cls: 'Moskva class, Project 1123', nation: 'USSR', type: 'CV', role: 'Helicopter cruiser', year: 1967, dim: [189, 23, 8.5], t: [14590, 17500], kts: 29, power: '100,000 shp, 2 shafts', crew: 850, range: '9,000 nm at 15 kts',
    blurb: 'Missile cruiser in front, helicopter deck behind, built to hunt missile submarines in the eastern Mediterranean. The rockets those submarines carried soon reached too far, and only two of the class were built.',
    air: [['ka25', 12], ['ka27', 2]],
    hull: { z: [0, 8.4, 60, 8.6, 74, 9.7, 100, 10.8], rake: 9, over: 1.6, bow: 'raked', stern: 'round', ports: 0, sd: 0.8, sw: 0.24, form: 'cr', bilge: 0.35 }, smooth: 1,
    fd: {
      z: 9.7, port: [0.4, 7, 2, 11, 5, 14, 10, 16, 20, 17.2, 36, 17.2, 46, 16.4, 60, 14, 73, 10.8], hangar: [8, 44, 9, 3.4], sides: 'hull', flare: 5, lifts: [[12.5, -4.4, 16, 5], [29.6, 6.8, 16, 5]], col: 0x54483f, marks: 'plain',
      isle: [0.01, [['h', 44.6, 59.6, 13, 2.3], ['h', 45, 61.6, 6.6, 4.8, { ch: 2 }], ['h', 45, 57, 5, 7.4, { lean: 0.8 }], ['b', 58, 62.4, 5, 'late', 1, { top: 19 }], ['h', 63, 70, 3.8, 3], ['f', 46.6, 31, 7.6, 5.4, { cap: 'mack' }], ['m', 51.4, 38, 'lattice', { at: 31.4, r: 1.8, yards: [29, 4] }], ['g', 'topsail', 51.4, 0, 31.6], ['g', 'headlight', 55.2, 0, 0.3], ['g', 'headlight', 60, 0, 0.3], ['m', 57.2, 30, 'pole', { r: 0.4 }], ['g', 'muffcob', 58, 9, 0.6], ['g', 'don2', 47.6, 9.4, 0.5]]],
      spec: { lane: 0, lanes: [2, -2, 5, -5], launch: [{ x: -80, y: 0, r: 0, run: 62 }], land: { x: -86, y: 0, r: 0, run: 50 }, park: [], fwd: [], helo: [[-81, 7.4], [-62, 8.4], [-52, -8.2], [-32, -8.2]].map(([x, y], i) => ({ x, y, r: 0, t: ['ka25', 'ka25', 'ka27', ''][i] })) },
    },
    parts: [['h', 74.6, 81, 0.5, 2.4], ['h', 73.4, 74.6, 0.6, 3.2]],
    guns: [['san3', [77.8, 66.4], 0, 0.1], ['suwn1', 84.4, 0, 0.1], ['rbu6000', [89, 93.6], 0, 0.1], ['ru57t', 56.2, 0.88, 0.1, { side: 1 }], ['ru57t', 50.4, 0.88, 0.1, { side: -1 }]],
  },
  {
    id: 'hyuga09', name: 'Hyuga (2009)', cls: 'Hyuga class', nation: 'Japan', type: 'CV', role: 'Helicopter destroyer', year: 2009, dim: [197, 30, 6.9], t: [13950, 19000], kts: 30, power: '100,000 shp gas turbine, 2 shafts', crew: 360, range: '6,000 nm at 20 kts',
    blurb: 'Officially a destroyer, with a flight deck from end to end and a hangar for eleven helicopters. The first Japanese ship of this shape since 1945, she carries on from Haruna and took her name.',
    air: [['sh60', 7], ['merlin', 2]],
    hull: { z: [0, 12, 100, 13], rake: 9, bow: 'raked', stern: 'transom', ports: 0, sd: 0.8, sw: 0.2, form: 'cr', bilge: 0.35 }, smooth: 1, num: '181',
    fd: {
      z: 14.6, port: [0.4, 13, 4, 15, 12, 16.4, 82, 16.4, 92, 12, 99.4, 8], hangar: [16, 74, 10, 7.4], sides: 'hull', flare: 7, lifts: [[64.6, 0.6, 20, 10], [29, 0.6, 20, 13]], num: '81', marks: 'plain', col: 0x50565a, stuff: 'steel',
      isle: [-12.6, [['h', 38, 72, 3.4, 5.6], ['h', 40, 71, 3.3, 3.4], ['b', 62, 70.4, 3.4, 'mod', 1, { top: 28.6 }], ['g', 'fcs3', 71.4, 0.6, 2.2, 45], ['g', 'fcs3', 39, 0.6, 2.2, 135], ['f', 45.4, 29, 7, 4.6, { cap: 'box' }], ['f', 56, 29, 7, 4.6, { cap: 'box' }], ['m', 60.4, 46, 'tower', { r: 1.6, at: 38, yards: [35, 4] }], ['g', 'ops20', 60.4, 0, 38.2], ['g', 'nolr', 51, 0, 0.5], ['g', 'nora', 67.6, 1.4, 0.4]]],
      spec: { lane: 6, lanes: [4, 8, 1, 10], launch: [{ x: -60, y: 6, r: 0, run: 120 }], land: { x: -86, y: 6, r: 0, run: 60 }, park: [], fwd: [], helo: [62, 24, -14, -66].map((x, i) => ({ x, y: 6.4, r: 0, t: ['sh60', 'sh60', '', 'merlin'][i] })) },
    },
    parts: [],
    guns: [['essm', 8.6, 0.68, 0.05, { side: -1, face: 0 }], ['asrocm', 5.4, 0.6, 0.05, { side: -1, face: 0 }], ['phalanx', 94, 0.3, 0.1, { side: -1 }], ['phalanx', 3, 0.72, 0.1, { side: 1 }]],
  },
  {
    id: 'izumo15', name: 'Izumo (2015)', cls: 'Izumo class', nation: 'Japan', type: 'CV', role: 'Helicopter carrier', year: 2015, dim: [248, 33, 7.1], t: [19950, 26000], kts: 30, power: '112,000 shp gas turbine, 2 shafts', crew: 520, range: '6,000 nm at 20 kts',
    blurb: 'The largest Japanese warship since the war, able to work five helicopters at once and carry nine or more. In October 2021 two American F-35Bs landed on her, the first fighters on a Japanese ship in three quarters of a century.',
    air: [['sh60', 7], ['merlin', 2]],
    hull: { z: [0, 13.4, 100, 14.6], rake: 10, bow: 'raked', stern: 'transom', ports: 0, sd: 0.8, sw: 0.2, form: 'cr', bilge: 0.25 }, smooth: 1, num: '183',
    fd: {
      z: 16.2, port: [0.4, 15, 4, 17, 12, 19, 84, 19, 93, 14, 99.4, 9], hangar: [18, 74, 11, 8], sides: 'hull', flare: 8, lifts: [[69, 0, 20, 13], [26, -17, 15, 14]], num: '83', marks: 'plain', col: 0x50565a, stuff: 'steel',
      isle: [-14.6, [['h', 34, 62, 3.8, 5.8], ['h', 36, 61, 3.7, 3.4], ['b', 53.4, 60.4, 3.8, 'mod', 1, { top: 30.6 }], ['g', 'fcs3', 61.4, 0.6, 2.2, 45], ['g', 'fcs3', 35.2, 0.6, 2.2, 135], ['f', 41, 31, 8, 5, { cap: 'box' }], ['f', 49, 31, 8, 5, { cap: 'box' }], ['m', 52, 48, 'tower', { r: 1.6, at: 40, yards: [37, 4] }], ['g', 'ops28', 52, 0, 40.2], ['g', 'nolr', 45, 0, 0.5], ['g', 'nora', 58, 1.6, 0.4]]],
      spec: { lane: 6, lanes: [4, 8, 1, 10], launch: [{ x: -60, y: 6, r: 0, run: 140 }], land: { x: -108, y: 6, r: 0, run: 70 }, park: [], fwd: [], helo: [84, 24, -10, -44, -78].map((x, i) => ({ x, y: 7.4, r: 0, t: ['sh60', 'sh60', '', 'merlin', 'sh60'][i] })) },
    },
    parts: [],
    guns: [['phalanx', 95, 0.3, 0.1, { side: -1 }], ['phalanx', 3, 0.8, 0.1, { side: 1 }], ['searam', 66, 0.94, 0.1, { side: -1 }], ['searam', 5, 0.8, 0.1, { side: -1 }]],
  },
];
