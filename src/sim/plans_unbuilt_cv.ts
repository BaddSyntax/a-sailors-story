import type { Plan } from './shipplan.ts';

/** Aircraft carriers that were designed or begun and never finished, and the last American nuclear cruiser. */
export const PLANS_UNBUILT_CV: Plan[] = [
  {
    id: 'cva58', name: 'USS United States (CVA-58)', num: '58', cls: 'United States', nation: 'USA', type: 'CV', role: 'Heavy bomber carrier', year: 1952, dim: [331.6, 38.1, 10.5], t: [66434, 83249], kts: 33, power: '280,000 shp, 4 shafts', crew: 5500, range: '12,000 nm at 10 kts', arm: [0, 38, 0, 0.5],
    blurb: 'A carrier for atomic bombers too big for any ship afloat, with a bare flat deck and a bridge that sank out of the way. The keel was laid on 18 April 1949 and five days later the Secretary of Defense stopped her. The admirals revolted.',
    air: [['f2h', 54], ['aj1', 12]],
    hull: { z: [0, 11, 100, 14.6], rake: 10, bow: 'raked', stern: 'transom', ports: 1, sd: 0.74, sw: 0.46, form: 'cr' },
    fd: {
      z: 18.4, port: [2.4, 12.4, 19, 16, 28, 16.4, 43, 24.6, 43.4, 28, 46.8, 30, 48.6, 20, 51, 16.6, 59, 16.4, 82, 15.6, 98.8, 12.4], star: [2.4, 12.4, 19, 16, 28, 15.6, 43, 23.6, 48, 26, 54.6, 26, 55.6, 17, 82, 15.6, 98.8, 12.4], hangar: [14, 82, 13.6, 8.6], sides: 'hull', flare: 11, lifts: [[55, 22.6, 19, 12.4], [24, -22, 19, 12.4], [66.6, -23, 19, 12.4], [5.2, 0, 18, 15]],
      ropes: [10, 12, 14, 16, 18, 20], cats: [[75, 9.6, -1.6], [78.6, -10.6, 3], [28.4, 10, 9.6], [33.6, -12.4, -9.4]], park: 20, num: '58', marks: 'usa50', gal: [[8, 19, 0, 7, 5], [71, 84, 0, 7, 5]],
      isle: [-14, [['h', 70.7, 71.7, 1.2, 4.6, { glass: 1 }], ['m', 70.2, 27, 'pole', { r: 0.4 }]]],
    },
    parts: [],
    guns: [['us5_54s', [9.6, 82.2], 1], ['us5_54s', 1.1, 0.5, 0, { z: 11, face: 180 }], ['us3_70', [13.6, 16.6, 74.4, 77.6], 1]],
  },
  // Outline of the deck from the printed dimensions and the description; the island follows John F. Kennedy.
  {
    id: 'cvv', name: 'CVV medium carrier', cls: 'CVV design', nation: 'USA', type: 'CV', role: 'Medium carrier', year: 1985, dim: [281, 38.4, 10.4], t: [52200, 62427], kts: 28, power: '140,000 shp, 2 shafts', crew: 3900, range: '8,000 nm at 20 kts', arm: [38, 51, 0, 0.45],
    blurb: 'President Carter\'s cheaper answer to another Nimitz: oil fuel, two catapults, two lifts and some sixty aircraft. Congress voted for the nuclear ship instead, he vetoed it, and the next year it passed. The money went to Theodore Roosevelt.',
    air: [['fa18', 24], ['a6', 10], ['s3', 10], ['ea6', 4], ['e2', 4], ['sh3', 6]],
    hull: { z: [0, 11.4, 12, 11.4, 16, 15, 86, 15, 100, 17], rake: 9, bow: 'bulb', stern: 'transom', ports: 1, sd: 0.78, sw: 0.5, form: 'cr' },
    fd: {
      z: 19, port: [0.3, 13, 12, 17, 18, 32, 52, 34, 66, 38, 72, 30, 77, 16, 99.2, 12.4], star: [0.3, 24, 10, 22, 14, 30, 18, 38, 66, 38.6, 76, 18, 99.2, 11.4], hangar: [16, 82, 15, 9.4], lifts: [[23, -29.8, 24, 18, 4.6], [60, -29.8, 24, 18, 4.6]], flare: 15, catch: 5,
      angle: [1, -12, 10.5], wires: 3, cats: [[71, 6, 0], [36, 25, 1]], gal: [[7.4, 10.4, 0, 8, 3.4], [80, 83, -1, 8, 3.4]],
      isle: [-32, [['h', 36, 48, 4.6, 8], ['h', 36, 48, 5, 4], ['f', 38.4, 38, 13, 5.4, { cap: 'slant', y: 1.6, side: -1 }], ['b', 42, 48, 5, 'late', 1, { top: 37 }], ['m', 42.4, 60, 'pole', { at: 50, r: 2.2, yards: [54, 6] }], ['g', 'sps10', 42.4, 0, 50.4], ['g', 'sps49', 46, 0, 0.6], ['m', 32.4, 38, 'lattice', { r: 2.2 }], ['g', 'sps48', 32.4, 0, 38.4]]],
    },
    parts: [],
    guns: [['phalanx', 9, 1], ['phalanx', 81.4, 1, 0, { side: -1 }]],
  },
  {
    id: 'cva01', name: 'HMS Queen Elizabeth (CVA-01)', cls: 'CVA-01', nation: 'Britain', type: 'CV', role: 'Fleet carrier', year: 1973, dim: [293.5, 37.2, 9.8], t: [54500, 63000], kts: 28, power: '135,000 shp, 3 shafts', crew: 2720, range: '6,000 nm at 20 kts', arm: [0, 25, 0, 0.35],
    blurb: 'The ship that was to replace Ark Royal and Victorious, with a deck angled only three and a half degrees so that aircraft could taxi round outside the island. The Defence Review of February 1966 dropped her, and the minister for the Navy and the First Sea Lord resigned.',
    air: [['f4', 18], ['buccaneer', 18], ['gannetaew', 4], ['seaking', 5]],
    hull: { z: [0, 8, 4, 8, 4.2, 12, 100, 13.4], rake: 11, bow: 'raked', stern: 'transom', ports: 1, sd: 0.7, sw: 0.4, form: 'cr' },
    fd: {
      z: 15.4, port: [4, 22, 13, 28, 24, 34, 42, 36, 80, 35.4, 80.6, 26, 82, 20, 99, 12.4], star: [4.6, 13.4, 17.2, 14, 17.6, 15.6, 26.6, 15.6, 27, 27.6, 31, 29.6, 77, 30, 80, 22.6, 99, 12], hangar: [14, 72, 12, 7.6], sides: 'hull', flare: 9.5, lifts: [[22.1, -21.4, 23, 11.6], [59.6, -6, 22, 10]],
      angle: [4.4, 14.4, 3.5], wires: 4, cats: [[70, -18, 9.4], [48.6, 27, 1.6]], num: 'Q', col: 0x4f555a, gal: [[10.4, 13.6, 1, 4, 2.4], [50, 53.4, 1, 4, 2.4], [82.4, 85.6, -1, 4, 2.4]],
      isle: [-16.7, [['h', 34, 41.6, 4.1, 7.2], ['h', 41.6, 51.4, 4.1, 12.6], ['h', 51.4, 57.4, 4.1, 6.6], ['b', 52, 57.4, 4.2, 'late', 1, { top: 25.4 }], ['m', 38.8, 53, 'mack', { r: 2.6, at: 44, yards: [46, 4] }], ['g', 't992', 38.8, 0, 44.4], ['g', 't909', 35.4, 0, 0.6], ['g', 't909', 54.4, 0, 0.6], ['h', 48.2, 51.2, 4, 10.6, { r: 2, rail: 0 }], ['h', 47.9, 51.5, 5, 4.6, { r: 2, rail: 0 }], ['h', 48.2, 51.2, 4.2, 2, { r: 2, rail: 0 }], ['h', 48.8, 50.6, 2.6, 1.3, { r: 2, rail: 0 }]]],
    },
    parts: [],
    guns: [['seadart', 1.6, 0, 0, { z: 8, face: 180 }], ['seacat', [12, 51.6], 1, 0, { side: 1 }], ['seacat', 84, 1, 0, { side: -1 }]],
  },
  {
    id: 'malta', name: 'HMS Malta', cls: 'Malta class, design X1', nation: 'Britain', type: 'CV', role: 'Fleet carrier', year: 1948, dim: [279.3, 35.4, 10.5], t: [46900, 56800], kts: 32.5, power: '200,000 shp, 4 shafts', crew: 3535, range: '7,100 nm at 20 kts', arm: [102, 25, 0, 0.45],
    blurb: 'Britain\'s answer to Midway, with an open hangar like an American ship and its island in two parts. Four were ordered in 1943, for a Pacific war that ended first. All had been cancelled by January 1946, and not one keel was laid.',
    air: [['seafury', 40], ['firefly', 24], ['barracuda', 17]],
    hull: { z: [0, 7.6, 16, 7.8, 100, 14], rake: 10, bow: 'raked', stern: 'transom', ports: 1, sd: 0.6, sw: 0.36, form: 'cr' },
    fd: {
      z: 16.6, port: [0.4, 13, 6, 17, 16, 20, 82, 20, 92, 16, 99.4, 11], star: [0.4, 13, 6, 17, 16, 20, 34, 20, 38, 23, 64, 23, 68, 20, 82, 20, 92, 16, 99.4, 11], hangar: [14, 78, 12, 8.6], sides: 'open', flare: 11, lifts: [[34, 0, 16.5, 14], [71, 0, 16.5, 14], [20.4, 26, 17, 10.7], [62.8, 26, 17, 10.7]],
      ropes: [6, 8, 10, 12, 14, 16], cats: [[78, 8, 0], [78, -8, 0]], marks: 'britain', park: 20, gal: [[6.6, 16, 0, 8, 3.4], [74, 82, 0, 8, 3.4], [44, 52, 1, 3, 2]],
      isle: [-19, [['h', 38.6, 44.4, 2.7, 7.2], ['m', 42.4, 38, 'lattice', { r: 1.5, at: 36.8 }], ['g', 't960', 42.4, 0, 37], ['g', 't275', 39.6, 0, 0.6], ['h', 45.6, 60.4, 2.7, 7.2], ['h', 47, 59, 2.4, 3], ['f', 49.6, 34, 10, 4.4, { base: 0.4, cap: 'flat' }], ['m', 53.6, 51, 'tripod', { r: 1.4, at: 40, legs: 2.6, yards: [44, 4] }], ['g', 't293', 53.6, 0, 40.4], ['b', 56.4, 60, 2.5, 'slab', 1, { top: 29 }], ['g', 't277', 55.6, 0, 1]]],
    },
    parts: [],
    guns: [['uk45_4t', [8.4, 14, 76, 80.4], 1], ['uk40x', [46, 50], 1, 0, { side: 1 }], ['uk40s', [11.2, 78.2], 1]],
  },
  // No finished drawing: the figures of the second design, the rest a guess.
  {
    id: 'habakkuk', name: 'HMS Habakkuk', cls: 'Project Habakkuk, second design', nation: 'Britain', type: 'CV', role: 'Ice carrier', year: 1945, dim: [610, 91, 50], t: [2000000, 2200000], kts: 7, power: '33,000 shp, 26 shafts, turbo-electric', crew: 3590, range: '7,000 nm at 7 kts', arm: [12000, 1000, 0, 0.95],
    blurb: 'An airfield of pykrete, frozen sawdust and water, meant to sail in mid-Atlantic beyond the reach of land-based aircraft. A model as big as a house was built on a Canadian lake in 1943 and took three summers to melt. Longer-ranged aircraft and more escort carriers made it pointless.',
    air: [['mosquito', 50], ['seafire', 50]],
    hull: { z: [0, 14, 100, 14], rake: 6, bow: 'plumb', stern: 'transom', ports: 0, sd: 0.94, sw: 0.94, full: 3, ent: 0.12, run: 0.06, form: 'tub' },
    fd: { z: 18, port: [2, 34, 97, 34], hangar: [8, 90, 28, 6], sides: 'shut', lifts: [[24, 20, 16, 14], [72, 20, 16, 14]], ropes: [8, 9.4, 10.8], go: 18, park: 12, col: 0xb9c4c9, isle: [-28, [['h', 46, 54, 4, 6], ['b', 50, 53.6, 4, 'slab', 2, { top: 30 }], ['f', 48, 34, 9, 5], ['m', 49.6, 48, 'tripod', { at: 38, legs: 3, r: 1.4, yards: [42, 5] }], ['g', 't281', 49.6, 0, 48]]] },
    parts: [],
    guns: [['uk45_4t', [18, 24, 30, 36, 42, 58, 64, 70, 76, 82], 0.88, 0, { z: 14 }], ['uk40x', [21, 33, 50, 67, 79], 0.88, 0, { z: 14 }]],
  },
  {
    id: 'ulyanovsk', name: 'Ulyanovsk', cls: 'Ulyanovsk, Project 1143.7', nation: 'USSR', type: 'CV', role: 'Nuclear aircraft-carrying cruiser', year: 1995, dim: [321.2, 40, 10.6], t: [62580, 75000], kts: 30, power: '280,000 shp, 4 reactors, 4 shafts', crew: 3400, range: 'Unlimited by fuel', arm: [0, 60, 0, 0.4],
    blurb: 'The first Soviet carrier with reactors and with catapults, though she kept the ski jump at the bow. Laid down at Nikolayev in November 1988, she was two fifths done when the Soviet Union fell. Ukraine cut her up on the slip in 1992.',
    air: [['su33', 36], ['ka31', 6], ['ka27', 16]],
    hull: { z: [0, 13.4, 100, 14], rake: 13, over: 2, bow: 'raked', stern: 'transom', ports: 0, sd: 0.8, sw: 0.2, form: 'cr' }, smooth: 1,
    fd: {
      z: 17.6, port: [0.4, 17, 4, 18.4, 14, 20, 22, 32, 27, 39, 64, 39, 70, 28, 76, 18, 90, 16, 95, 14.6, 97.6, 12.4, 99, 9.4, 99.6, 6], star: [0.4, 17, 4, 19, 12, 24, 20, 35, 26, 40, 64, 40, 72, 28, 80, 18, 90, 16, 95, 14.6, 97.6, 12.4, 99, 9.4, 99.6, 6], hangar: [16, 72, 16, 7.4], sides: 'hull', flare: 7, col: 0x5a3a31,
      lifts: [[63.6, -32.6, 16, 14], [33, -32.6, 16, 14], [20, 31.6, 16, 14]], angle: [3, -6, 8], wires: 4, cats: [[34, 27, 2], [38, 16, 4]], park: 16, gal: [[7, 15.4, 0, 7, 3], [74.2, 84, 0, 7, 3]], ramp: [84, 99.6, 6, -22, 22], runs: [[38, -12], [66, 6]],
      isle: [-31.6, [['h', 40, 58.6, 6.2, 5.4, { ch: 1.6 }], ['h', 40.8, 58, 5.8, 5, { ch: 1.6 }], ['b', 51, 57.8, 5.8, 'late', 1, { top: 32 }], ['h', 49.6, 57.2, 5.6, 6.2, { ch: 4 }], ['h', 42, 47.6, 4.6, 3.2, { ch: 1.2 }], ['g', 'skywatch', 56.7, 0.68, 0.4, 45], ['g', 'skywatch', 50.1, 0.68, 0.4, 135], ['m', 51.4, 60, 'tower', { r: 1.7, at: 50, yards: [48, 4, 53, 3] }], ['g', 'topplate', 51.4, 0, 50.2], ['g', 'cakestand', 54.6, 0, 0.1], ['g', 'strutpair', 44.6, 0, 0.5], ['g', 'palmfrond', 47, 0, 0.3]]],
    },
    parts: [],
    guns: [['ssn19', 81, 0, 0, { z: 14, rounds: 12 }], ['san9', [9.8, 80.4], 1, 0.4, { face: 0 }], ['kashtan', [12, 78], 1], ['kashtan', [14.4, 75.4], 1], ['ak630', [7.8, 83], 1]],
  },
  // The hull of USS Virginia with the combat system of the first Ticonderogas; no drawing of the upper works in our books.
  {
    id: 'cgn42', name: 'CGN-42', num: '42', cls: 'Improved Virginia class, CGN-42', nation: 'USA', type: 'CG', role: 'Nuclear Aegis cruiser', year: 1988, dim: [178.3, 19.2, 7.2], t: [10400, 12100], kts: 30, power: '60,000 shp, 2 reactors, 2 shafts', crew: 540, range: 'Unlimited by fuel',
    blurb: 'A Virginia with the Aegis system, asked for as the cheap way to a nuclear escort after the strike cruiser was refused. The Navy found her too dear beside the Ticonderogas with their gas turbines, and dropped her in 1983 before a keel was laid.',
    hull: { z: [0, 7.2, 30, 7.2, 62, 7.8, 100, 10.6], stern: 'transom', rake: 6.4, sd: 0.8, sw: 0.6, ports: 1 },
    parts: [['p', 9.4, 7], ['h', 26, 63, 0.7, 3], ['h', 27, 38, 0.8, 8, { ch: 2 }], ['h', 27.6, 36, 0.62, 3, { ch: 1.4 }], ['h', 38, 48.6, 0.52, 3.6], ['h', 48.6, 61, 0.82, 8, { ch: 2 }], ['h', 50, 60, 0.62, 3, { ch: 1.4, glass: 1 }], ['g', 'spy1', 61, 0, -5, 0], ['g', 'spy1', 55, 0.82, -5, -90, -1], ['g', 'spy1', 27, 0, -5, 180], ['g', 'spy1', 32.4, 0.8, -5, 90, 1], ['g', 'spg62', [29, 33.6], 0, 0.3], ['g', 'spg62', [55, 51.4], 0, 0.3], ['m', 47, 38, 'tower', { at: 36, r: 2.6, yards: [31, 6] }], ['g', 'sps49', 41, 0, 0.6], ['g', 'spq9', 47, 0, 38], ['g', 'slq32', 54, 0.62, 0.2], ['o', [43], 0.82, 8, 0.4]],
    guns: [['us5_54', [66.4, 22.4], 0, 0.1], ['sm2mk26', [75.4, 15.4], 0, 0.1], ['harpoon', 3, 0.3, 0.1], ['tasm', 43.6, 0.5, 0.1], ['phalanx', 45.6, 0.66, 0.1], ['mk32', 40.4, 0.84]],
  },
];
