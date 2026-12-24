import type { Part, Plan } from './shipplan.ts';

/** Tubular fighting mast of a German cruiser: a round column with galleries. Position, length in percent, width, height above water of its foot, of each gallery, half length of a gallery in percent, its width. */
export const turm = (x: number, l: number, w: number, foot: number, at: number[], r = 1.5, gw = 0.36): Part[] => at.flatMap((z, i): Part[] => { const a = i ? at[i - 1] + 1 : foot; return [['h', x - l / 2, x + l / 2, w, z - a, { r: 2, rail: 0, ...(i ? { z: a } : {}) }], ['h', x - r, x + r, gw, 1, { r: 2, z, rail: 0 }]]; });

/** Germany, from the first dreadnoughts to 1945. */
export const PLANS_GERMANY: Plan[] = [
  {
    id: 'leipzig', name: 'Leipzig', cls: 'Leipzig class', nation: 'Germany', type: 'CL', year: 1942, dim: [177.1, 16.2, 5.7], t: [6515, 8250], kts: 32, power: '72,400 shp, 3 shafts, turbine and diesel', crew: 850, range: '3,900 nm at 10 kts', arm: [50, 20, 30],
    blurb: 'A light cruiser with steam on the outer shafts and diesels on the centre one. Torpedoed in December 1939 and later rammed by Prinz Eugen in the fog, she ended the war as a floating battery.',
    hull: { z: [0, 4.4, 68, 4.4, 68, 6.4, 100, 7.4], rake: 2, sd: 0.34, stern: 'cruiser', ports: 2, plank: true },
    parts: [['h', 19.6, 68, 0.62, 2.1, { deck: 1 }], ['h', 36.8, 45, 0.46, 3.4], ['g', 'derange6', 40.3, 0, 1], ['g', 'wackel', 44, 0, 2], ['f', 55.7, 18.8, 7.6, 4.6, { base: 4 }], ['m', 53, 31, 'pole', { yards: [22, 3] }], ['h', 68.6, 80, 0.56, 2.4, { r: 1 }], ['h', 69, 77.6, 0.46, 2.2, { r: 1, glass: 1 }], ...turm(71.4, 1.8, 0.2, 11, [14.6, 18.4, 22.8]), ['g', 'derange6', 71.4, 0, 0.6], ['g', 'derange6', 76.3, 0, 0.8], ['m', 69.5, 31, 'pole', { yards: [24, 3] }], ['o', [47.6, 61], 0.55, 10, 0.6], ['k', 58.8, 0.3, 11, 5, 0.5], ['l', [51.5], 0.3, 3], ['v', [49, 63.4], 0.3, 0.45], ['w', 88, 0.8]],
    guns: [['de15_60', [82.8, 25.2, 16.4], 0, [0.3, 0.6, 0.3]], ['de88_76t', 33.4], ['de88_76t', 65, 0.5, 0.2], ['de37', [74.4, 38.6], 0.4], ['de20q', 29.2, 0.3], ['de20', [85.6, 43], 0.6], ['g7a3', 48, 0.84]],
  },
  {
    id: 'nurnberg', name: 'Nürnberg', cls: 'Nürnberg', nation: 'Germany', type: 'CL', year: 1942, dim: [181.3, 16.4, 6.4], t: [6520, 8380], kts: 32, power: '72,400 shp, 3 shafts, turbine and diesel', crew: 896, range: '2,400 nm at 13 kts', arm: [50, 20, 80],
    blurb: 'The last light cruiser finished for the Kriegsmarine, with a block of a bridge and a searchlight gallery round her funnel. After 1945 she served the Soviet Baltic Fleet for more than ten years as Admiral Makarov.',
    hull: { z: [0, 4.2, 68, 4.3, 68, 6.2, 100, 7.2], rake: 2.4, sd: 0.34, stern: 'cruiser', ports: 2, plank: true },
    parts: [['h', 20, 68, 0.62, 2.1, { deck: 1 }], ['h', 30, 37.8, 0.46, 3.6], ['g', 'derange6', 32.8, 0, 0.8], ['g', 'wackel', 36, 0, 2.6], ['m', 37.4, 25, 'pole', { yards: [21, 2.4] }], ['h', 39, 45.6, 0.3, 3], ['h', 54.6, 60, 0.36, 7.4], ['h', 53.8, 60.6, 0.5, 1.2], ['f', 57.4, 18.6, 7.6, 4.6], ['m', 53.4, 33.6, 'pole', { yards: [24, 3] }], ['h', 67.4, 78.56, 0.58, 4, { r: 1 }], ['h', 67.6, 76.8, 0.5, 4.3, { r: 1, glass: 1 }], ...turm(70, 1.8, 0.2, 13.8, [15.6, 19.2, 22.8]), ['g', 'derange6', 70, 0, 0.6], ['g', 'derange6', 75, 0, 0.8], ['m', 68, 31, 'pole', { yards: [23.4, 3] }], ['o', [65], 0.55, 10, 0.6], ['k', 66, 0.34, 9, -4, 0.5], ['l', [60], 0.34, 7], ['v', [51, 62.4], 0.3, 0.45], ['w', 88, 0.8]],
    guns: [['de15_60', [81.4, 25, 17], 0, [0.3, 0.6, 0.3]], ['de88_76t', 48, 0.44, 0.2], ['de88_76t', 41.2, 0.62], ['de37', [73, 34.4], 0.38], ['de20q', 28.4, 0.24], ['de20', [85, 52], 0.6], ['g7a3', 58, 0.86]],
  },
  {
    id: 'emden25', name: 'Emden', cls: 'Emden (1925)', nation: 'Germany', type: 'CL', year: 1939, dim: [155.1, 14.3, 5.8], t: [5600, 6990], kts: 29.4, power: '45,900 shp, 2 shafts', crew: 650, range: '6,700 nm at 12 kts', arm: [50, 40, 50],
    blurb: 'The first cruiser Germany built after the first war, on wartime lines with eight guns in single shields. She spent the thirties carrying cadets round the world and wore an iron cross on her bow for the raider of 1914.',
    hull: { z: [0, 3.7, 62, 3.8, 62, 6.1, 100, 7.2], rake: 2.6, sd: 0.34, stern: 'cruiser', ports: 2, plank: true },
    parts: [['h', 14.6, 62, 0.6, 2.3, { deck: 1 }], ['h', 23.8, 28.4, 0.4, 3.4, { r: 1 }], ['g', 'derange4', 26, 0, 0.7], ['m', 28.9, 36.4, 'pole', { at: 14.4, r: 1.6, yards: [20.6, 3.8] }], ['f', 49.1, 18.6, 4.2, 3.4, { base: 3 }], ['f', 57.4, 18.6, 4.2, 3.4, { base: 3 }], ['h', 64.4, 76, 0.44, 2.4, { r: 1 }], ['b', 60, 70, 0.46, 'open', 2, { top: 12.6 }], ...turm(61.4, 1.7, 0.2, 12.6, [15.6, 18.6, 23.4], 1.5, 0.34), ['g', 'derange4', 61.4, 0, 0.5], ['g', 'derange4', 68, 0, 0.7], ['m', 59.9, 39.6, 'pole', { yards: [24, 4] }], ['o', [54, 44], 0.7, 9, 0.6], ['k', 46.6, 0.4, 8, 6, 0.5], ['l', [30.4], 0, 5], ['v', [45.8, 52.4, 53.6, 38], 0.3, 0.6], ['w', 85, 0.8]],
    guns: [['de15_45', [78.4, 73, 22, 12.6], 0], ['de15_45', [64.6, 39.6], 0.8], ['de88_45', [36.2, 32.4], 0], ['de88_45', 43, 0.3], ['de20', [66.4, 18.6], 0.36], ['det2', 33.6, 0.8]],
  },
  {
    id: 'z5', name: 'Z5 Paul Jacobi', cls: 'Type 1934A destroyer', nation: 'Germany', type: 'DD', year: 1940, dim: [121, 11.3, 4], t: [2171, 3110], kts: 38.2, power: '70,000 shp, 2 shafts', crew: 315, range: '1,825 nm at 19 kts',
    blurb: 'The first modern German destroyers were big and heavily armed, but wet forward and troubled by their high-pressure steam. Half of the class was lost in the first months of the war, most of them at Narvik.',
    hull: { z: [0, 2.3, 61.5, 2.6, 61.5, 4.9, 100, 6.4], rake: 4, stern: 'round', sd: 0.42, sw: 0.24, ports: 2 },
    parts: [['h', 13.8, 29.6, 0.5, 2.6], ['h', 20.6, 24.8, 0.34, 2.2], ['h', 38.8, 49.6, 0.44, 2.3], ['h', 38.8, 44.4, 0.36, 2.2], ['f', 46.6, 12.2, 4, 2.7, { cap: 'slant', rake: 0.4 }], ['h', 73, 82.6, 0.44, 2.4, { r: 1 }], ['h', 61.8, 73, 0.56, 1.6], ['f', 63.8, 13.8, 4.9, 2.8, { cap: 'slant', rake: 0.4 }], ['b', 66.4, 73, 0.5, 'slab', 2, { top: 10.2, r: 1 }], ['g', 'derange4', 70.8, 0, 0.9], ['m', 65.8, 29.6, 'tripod', { legs: 1.5, yards: [24.6, 2.4] }], ['g', 'fumo21', 67.5, 0, 19.8], ['g', 'derange4', 41.6, 0, 0.7], ['m', 30.2, 14, 'pole', { yards: [12.8, 1.2] }], ['o', [58.6], 0.68, 6.5, 0.6], ['k', 59.6, 0.3, 4, 4, 0.6], ['l', [44.6], 0, 2], ['v', [51, 37.6], 0.24, 0.35]],
    guns: [['de128_45', [86.6, 80.6, 27.4, 17.6, 11.6], 0], ['g7a4', [55, 34.6], 0], ['de37', 46.8, 0.52, 0.1, { z: 4.9 }], ['de20', [76, 68.6], 0.6], ['de20', 21.6, 0.24], ['dcrail', 3, 0.4]],
  },
  {
    id: 'z20', name: 'Z20 Karl Galster', cls: 'Type 1936 destroyer', nation: 'Germany', type: 'DD', year: 1941, dim: [123.2, 11.8, 4], t: [2411, 3415], kts: 40, power: '70,000 shp, 2 shafts', crew: 313, range: '2,050 nm at 19 kts',
    blurb: 'A cleaned-up 1934 design with lower funnels and, in the last three, a clipper bow. Five of the six went to Narvik in April 1940 and stayed there; Karl Galster alone saw the end of the war.',
    hull: { z: [0, 2.8, 60.8, 2.9, 60.8, 5, 100, 6.3], rake: 5, bow: 'clipper', stern: 'round', sd: 0.42, sw: 0.24, ports: 2 },
    parts: [['h', 14, 29.8, 0.5, 2.3], ['h', 20.6, 24.6, 0.34, 2.7], ['h', 40, 50.4, 0.44, 2.1], ['h', 40.4, 45.2, 0.36, 2.6], ['f', 47.8, 12, 3.9, 2.7, { cap: 'slant', rake: 0.4 }], ['h', 61, 75, 0.56, 1.6], ['h', 75, 82.4, 0.44, 2.6, { r: 1 }], ['f', 62.7, 13.2, 4.9, 2.8, { cap: 'slant', rake: 0.4 }], ['b', 66.6, 75, 0.5, 'slab', 2, { top: 11.6, r: 1 }], ['g', 'derange4', 70, 0, 0.6], ['m', 65.8, 28, 'tripod', { legs: 1.5, yards: [22.4, 2.4] }], ['g', 'fumo21', 67.4, 0, 17.4], ['g', 'derange4', 40.6, 0, 0.7], ['m', 30.5, 15.4, 'pole', { yards: [13.6, 1.2] }], ['o', [58.4], 0.68, 6.5, 0.6], ['k', 59.4, 0.3, 4, 4, 0.6], ['l', [44.8], 0, 1.6], ['v', [51.8, 38.8], 0.24, 0.35]],
    guns: [['de128_45', [84.6, 79.4, 27, 17, 12], 0], ['g7a4', [55.8, 36], 0], ['de37', 48, 0.52, 0.1, { z: 5.1 }], ['de37', 43.2, 0.3], ['de20', [76, 71], 0.6], ['de20', [22.6, 53], 0.26], ['dcrail', 3, 0.4]],
  },
  {
    id: 'z23', name: 'Z23', cls: 'Type 1936A destroyer', nation: 'Germany', type: 'DD', year: 1941, dim: [127, 12, 4.6], t: [2603, 3605], kts: 38.5, power: '70,000 shp, 2 shafts', crew: 321, range: '2,500 nm at 19 kts',
    blurb: 'Destroyers with cruiser guns: four 15 cm singles until the twin turret for the bow was ready. The shells were too heavy for men on a rolling deck, but the ships fought hard in the Arctic and the Bay of Biscay.',
    hull: { z: [0, 3.1, 60.6, 3.2, 60.6, 5.2, 100, 6.5], rake: 5.4, bow: 'clipper', stern: 'transom', sd: 0.46, sw: 0.28, ports: 2 },
    parts: [['h', 15.4, 30.4, 0.5, 2.3], ['h', 21.6, 25, 0.34, 2.3], ['h', 39.4, 50.2, 0.44, 2], ['h', 39.8, 43.8, 0.36, 2.4], ['f', 47.4, 12.9, 3.9, 2.8, { cap: 'slant', rake: 0.2 }], ['h', 60.8, 75, 0.56, 1.6], ['h', 75.4, 79.6, 0.4, 2.6], ['f', 62.5, 14, 5.2, 3, { cap: 'slant', rake: 0.4 }], ['b', 66.6, 75, 0.5, 'slab', 2, { top: 12.8, r: 1 }], ['g', 'derange4', 72.6, 0, 0.7], ['m', 66.4, 30, 'tripod', { legs: 1.6, yards: [24.6, 2.6] }], ['g', 'fumo21', 68, 0, 18.4], ['g', 'derange4', 41.4, 0, 0.7], ['m', 23.3, 16, 'pole', { yards: [14.4, 1.2] }], ['o', [58.2], 0.68, 6.5, 0.6], ['k', 59.4, 0.3, 4, 4, 0.6], ['l', [44.6], 0, 4.4], ['v', [51.6, 38.2], 0.24, 0.35]],
    guns: [['de15_48', 83, 0, 0.6], ['de15_48', [28.4, 18.6, 12.4], 0], ['g7a4', [55.4, 35], 0], ['de37', 47.6, 0.52, 0.1, { z: 5.2 }], ['de37', 24, 0.24], ['de20q', 77.6], ['de20', [71, 53], 0.6], ['dcrail', 3, 0.4]],
  },
  {
    id: 'mowe', name: 'Möwe', cls: 'Type 1923 torpedo boat', nation: 'Germany', type: 'DD', role: 'Torpedo boat', year: 1940, dim: [87.7, 8.3, 3.7], t: [924, 1290], kts: 33, power: '24,829 shp, 2 shafts', crew: 127, range: '1,800 nm at 17 kts',
    blurb: 'Six boats named after birds of prey, the first new warships of the Weimar navy. They laid mines in the Channel and screened the heavy ships until bombing in 1944 wiped out the last of them at Le Havre.',
    hull: { z: [0, 1.9, 67.4, 2.1, 67.4, 4, 100, 5], rake: 2.2, stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 15.4, 25.4, 0.5, 2.2], ['t', 26.4, 0, 1.3, 3.2], ['h', 36.6, 43, 0.4, 2.4], ['f', 44.9, 9.4, 2.4, 2, { cap: 'slant' }], ['t', 49, 0, 1.4, 3], ['h', 60.9, 67.2, 0.46, 3], ['f', 63.4, 11, 3.8, 2.2, { cap: 'slant' }], ['b', 67.8, 74, 0.5, 'open', 2, { top: 8.4, r: 1 }], ['g', 'derange4', 70.6, 0, 1], ['m', 66.2, 22.6, 'pole', { yards: [18.7, 2] }], ['m', 42.3, 14.6, 'pole', { yards: [12.6, 1.2] }], ['o', [62], 0.74, 5.5, 0.5], ['l', [41.6], 0, 1.6], ['v', [47, 58.4], 0.24, 0.3]],
    guns: [['de105_45', [78.4, 22.6, 12.4], 0], ['g7a3', [55.5, 33], 0], ['de20', [40.2, 49, 26.4], 0], ['de20', 71, 0.6], ['dcrail', 3, 0.4]],
  },
  {
    id: 't35', name: 'T1', cls: 'Type 1935 torpedo boat', nation: 'Germany', type: 'DD', role: 'Torpedo boat', year: 1941, dim: [84.3, 8.9, 2.9], t: [844, 1088], kts: 35.5, power: '31,000 shp, 2 shafts', crew: 119, range: '1,200 nm at 19 kts',
    blurb: 'A treaty dodge: small enough to escape the limits, with six torpedoes and hardly a gun. Low, wet and short of range, they escorted Scharnhorst and Gneisenau through the Channel in 1942.',
    hull: { z: [0, 2.7, 60, 3.2, 80, 4, 100, 5], rake: 1.6, stern: 'transom', sd: 0.46, sw: 0.3, ports: 1 },
    parts: [['h', 22, 28.6, 0.4, 2.7], ['h', 41.6, 45.4, 0.34, 2.4], ['h', 59, 71, 0.44, 1.6], ['f', 62.3, 10, 4, 2.4, { cap: 'slant', rake: 0.2 }], ['b', 70.8, 81.4, 0.5, 'open', 1, { top: 7.4, r: 1 }], ['g', 'derange4', 75.5, 0, 1.6], ['m', 71.2, 22, 'pole', { yards: [17, 2] }], ['m', 44.4, 16.8, 'pole', { yards: [14, 1.2] }], ['o', [66.6], 0.74, 5.5, 0.6], ['l', [72.6], 0, 3], ['v', [57.4, 39.6], 0.24, 0.3]],
    guns: [['de105_65s', 17.6], ['g7a3', [51.4, 34.4], 0], ['de37s', 25.4], ['de20', 86], ['de20', 78, 0.36], ['de20', 43.2, 0.1], ['dcrail', 3, 0.4]],
  },
  {
    id: 'f7', name: 'F7', cls: 'F 1 class escort', nation: 'Germany', type: 'PG', role: 'Fleet escort', year: 1940, dim: [76, 8.8, 3.2], t: [712, 1028], kts: 28, power: '14,000 shp, 2 shafts', crew: 121, range: '1,500 nm at 20 kts',
    blurb: 'Fast escorts built mainly to try out new high-pressure boilers, which failed them again and again. They were soon withdrawn from the front and ended as tenders and command boats.',
    hull: { z: [0, 2.4, 16.4, 2.4, 16.4, 4.3, 100, 4.9], rake: 1.4, stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 27, 34, 0.4, 0.8], ['h', 37, 67, 0.36, 0.9], ['f', 41.7, 9, 2.8, 2, { cap: 'slant' }], ['t', 50.6, 0, 1.7, 1.4], ['f', 61.8, 10.8, 3.4, 2.2, { cap: 'slant' }], ['b', 67.8, 77.6, 0.52, 'slab', 1, { top: 8.6, r: 1 }], ['g', 'derange4', 72.1, 0, 0.6], ['m', 67.4, 25, 'pole', { yards: [19.4, 2] }], ['m', 32.2, 11.6, 'pole', { yards: [10.4, 1] }], ['o', [56.4], 0.66, 5.5, 0.5], ['l', [69], 0, 3], ['v', [46.4, 36], 0.24, 0.3]],
    guns: [['de105_65s', [81.8, 22.4], 0], ['de37', [29.6, 50.6], 0], ['de20', 73.6, 0.5], ['de20', 38.8, 0.5], ['dcrail', 3, 0.4]],
  },
  {
    id: 'm35', name: 'M1', cls: 'Type 1935 minesweeper', nation: 'Germany', type: 'PG', role: 'Minesweeper', year: 1940, dim: [68.1, 8.7, 2.7], t: [682, 874], kts: 18.3, power: '3,200 ihp, 2 shafts, triple expansion', crew: 107, range: '5,000 nm at 10 kts',
    blurb: 'So well armed and seaworthy that the Allies called them small destroyers. They swept, escorted and hunted submarines from Norway to Biscay, and some still served in several navies in the fifties.',
    hull: { z: [0, 3, 67, 3.2, 67, 5, 100, 5.7], rake: 1, stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 25.6, 37, 0.4, 2], ['h', 41, 66.8, 0.5, 1.7], ['f', 59, 10.7, 3.6, 2.4, { cap: 'slant' }], ['b', 67.2, 77.4, 0.56, 'slab', 2, { top: 10, r: 1 }], ['g', 'derange4', 72.7, 0, 1], ['m', 68, 25.8, 'pole', { yards: [17.8, 2.4] }], ['m', 36.2, 12.7, 'pole', { yards: [11, 1] }], ['o', [49], 0.66, 7, 0.5], ['l', [69.2], 0, 2.4], ['v', [44.4, 51.6], 0.2, 0.35], ['k', 4, 0.3, 3, -3, 0.4], ['r', [32, 63], 0.4]],
    guns: [['de105_65s', [82, 20.4], 0], ['de37', 29], ['de20', 75.4, 0.5], ['de20', 34, 0.3], ['dcrail', 6, 0.5]],
  },
  {
    id: 'm40', name: 'M261', cls: 'Type 1940 minesweeper', nation: 'Germany', type: 'PG', role: 'Minesweeper', year: 1943, dim: [62.3, 8.5, 2.8], t: [543, 775], kts: 16.8, power: '2,400 ihp, 2 shafts, triple expansion', crew: 80, range: '4,000 nm at 10 kts',
    blurb: 'A simpler wartime sweeper that burned coal, because Germany had more of it than oil. Yards in Germany and the occupied Netherlands turned out well over a hundred of them.',
    hull: { z: [0, 2.3, 62, 2.5, 62, 4.5, 100, 5.4], rake: 1.6, stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['h', 26, 61.8, 0.46, 1.5], ['h', 37.6, 48, 0.3, 1.6], ['f', 54, 11.4, 3.4, 2.3, { cap: 'slant' }], ['b', 63.4, 73, 0.56, 'slab', 1, { top: 9, r: 1 }], ['m', 66.4, 24, 'tripod', { legs: 1.3, yards: [16, 2.2] }], ['g', 'derange4', 70.9, 0, 2.1], ['o', [58.6], 0.6, 5.5, 0.5], ['l', [68.4], 0, 1.8], ['v', [50.6, 35.4], 0.2, 0.35], ['k', 4, 0.3, 3, -3, 0.4], ['r', [32, 44], 0.4]],
    guns: [['de105_65s', 19], ['de37s', 40.6], ['de20q', 76.4, 0, 0.6], ['de20', 45.6], ['de20', 71, 0.6], ['dcrail', 6, 0.5]],
  },
  {
    id: 'nassau', name: 'Westfalen', cls: 'Nassau class', nation: 'Germany', type: 'BB', year: 1916, dim: [146.1, 26.9, 8.9], t: [18570, 21000], kts: 19.5, power: '22,000 ihp, 3 shafts, triple expansion', crew: 1008, range: '8,000 nm at 10 kts', arm: [300, 55, 280, 0.2],
    blurb: 'Germany\'s first dreadnoughts carried six twin turrets in a hexagon, so that four could always fire to one side. Westfalen led the German line through the destroyer attacks on the night after Jutland.',
    hull: { z: [0, 5.2, 70, 5.4, 100, 6.2], rake: 1, bow: 'ram', stern: 'round', ports: 1, sd: 0.3, plank: true, full: 2.6 },
    parts: [['h', 30, 38.4, 0.34, 4, { deck: 1 }], ['h', 45.8, 55.6, 0.38, 3.6], ['h', 60, 70.05, 0.34, 4.6, { r: 1 }], ['b', 62.4, 70, 0.34, 'open', 2, { top: 14.4 }], ['h', 35.8, 37.8, 0.12, 4], ['g', 'derange4', 31.6, 0, 0.7], ['g', 'derange4', 68.4, 0, 0.8], ['f', 50.8, 19.2, 5, 4.2], ['f', 63.9, 19.2, 4.2, 4.2], ['m', 34.1, 37, 'pole', { at: 26.4, r: 1, yards: [25, 5] }], ['m', 66.3, 37, 'pole', { at: 27, r: 1.1, yards: [25.6, 5] }], ['k', 51.6, 0.5, 11, 4, 0.7], ['o', [47.8, 54], 0.2, 10, 0.5], ['l', [37.2], 0.05, 1.6], ['l', [65.2], 0.2, 1.8], ['v', [46.6, 61.4], 0.3, 0.6], ['n', 26, 74]],
    guns: [['de28_45t', [74.6, 26.4], 0, [0, -0.5]], ['de28_45t', 58, 0.64, 0, { stow: 0 }], ['de28_45t', 42.8, 0.64, 0, { stow: 180 }], ['de15_45c', [72.6, 65.6, 54.2, 46.6, 37, 28.8], 0, -0.1], ['de88_45', [69.6, 31], 0.26], ['de88_45', 62, 0.18], ['det1b', 60, 0.6]],
  },
  {
    id: 'helgoland', name: 'Ostfriesland', cls: 'Helgoland class', nation: 'Germany', type: 'BB', year: 1915, dim: [167.2, 28.5, 9], t: [22440, 25200], kts: 20.3, power: '28,000 ihp, 3 shafts, triple expansion', crew: 1113, range: '5,500 nm at 10 kts', arm: [300, 55, 300, 0.25],
    blurb: 'An enlarged Nassau with twelve-inch guns and three funnels bunched together. Ostfriesland struck a mine on the way home from Jutland and was bombed and sunk as an American target in 1921.',
    hull: { z: [0, 5.5, 70, 5.6, 100, 6.4], rake: 1, bow: 'ram', stern: 'round', ports: 1, sd: 0.3, plank: true, full: 2.5 },
    parts: [['h', 28.8, 36.6, 0.32, 4.4, { deck: 1 }], ['h', 44, 57.2, 0.42, 4.4], ['h', 63.6, 71.4, 0.34, 4.8, { r: 1 }], ['b', 62.6, 69.4, 0.32, 'open', 2, { top: 15 }], ['h', 35.6, 37.4, 0.12, 3.6], ['g', 'derange4', 30, 0, 0.7], ['g', 'derange4', 68.2, 0, 0.8], ['f', 45.3, 21.2, 3.5, 3.6], ['f', 49.9, 21.2, 3.8, 3.6], ['f', 54.6, 21.2, 3.8, 3.6], ['m', 33.7, 41, 'pole', { at: 30.6, r: 1, yards: [28, 5] }], ['m', 65.7, 41.6, 'pole', { at: 30.6, r: 1, yards: [28, 5] }], ['k', 46.8, 0.5, 11, 7, 0.5], ['o', [52.4], 0.32, 12, 0.4], ['l', [36.6], 0.04, 2.4], ['l', [64.4], 0.2, 1.4], ['v', [47.6, 56.4], 0.32, 0.6], ['n', 26, 74]],
    guns: [['de305_50', [75.4, 24.6], 0], ['de305_50', 60.4, 0.62, 0, { stow: 0 }], ['de305_50', 40.6, 0.62, -0.5, { stow: 180 }], ['de15_45c', [72.6, 66.4, 61, 56.6, 51.6, 45.6, 33.6], 0, -0.1], ['de88_45', [55.6, 46.4], 0.38], ['de88_45', 32, 0.2], ['det1b', 60, 0.6]],
  },
  {
    id: 'kaiser', name: 'Friedrich der Grosse', cls: 'Kaiser class', nation: 'Germany', type: 'BB', year: 1916, dim: [172.4, 29, 9.1], t: [24330, 27400], kts: 21, power: '31,000 shp, 3 shafts', crew: 1084, range: '7,900 nm at 12 kts', arm: [350, 60, 300, 0.4],
    blurb: 'The first German battleships with turbines and with one turret firing over another. Friedrich der Grosse was the fleet flagship at Jutland, and the class was scuttled at Scapa Flow in 1919.',
    hull: { z: [0, 4, 29.4, 4.1, 29.4, 6.1, 76, 6.2, 100, 7], rake: 0.6, bow: 'ram', stern: 'round', ports: 1, sd: 0.3, plank: true, full: 2.5 },
    parts: [['h', 36.46, 45.4, 0.34, 3.8, { deck: 1 }], ['h', 61.4, 70.77, 0.36, 4, { r: 1 }], ['b', 62, 69, 0.32, 'open', 2, { top: 16.4 }], ['h', 39.8, 41.2, 0.2, 5.4], ['g', 'derange4', 37.6, 0, 0.8], ['g', 'derange4', 68, 0, 0.8], ['f', 42.8, 22, 4.6, 4.4], ['f', 63.6, 22, 4.8, 4.4], ['m', 39.1, 42, 'pole', { at: 30.4, r: 1, yards: [28, 5] }], ['m', 67, 44, 'pole', { at: 31.4, r: 1.2, yards: [27, 5] }], ['k', 43.8, 0.44, 12, 6, 0.6], ['k', 61.6, 0.44, 12, -6, 0.6], ['o', [53.6], 0.12, 12, 0.4], ['l', [40.4, 65.6], 0.12, 1.8], ['v', [46.6, 60], 0.26, 0.6], ['n', 26, 74]],
    guns: [['de305_50', [74.6, 32.4, 24.8], 0, [0.5, 1, 0.3]], ['de305_50', 57.2, 0.58, 0, { side: -1, stow: 0 }], ['de305_50', 49.4, 0.58, 0, { side: 1, stow: 180 }], ['de15_45c', [72.6, 68.2, 62.4, 53.6, 48.8, 41.4, 35], 0, 0.2], ['de88_45', [69.6, 37], 0.16], ['det1b', 60, 0.6]],
  },
  {
    id: 'blucher', name: 'Blücher', cls: 'Blücher', nation: 'Germany', type: 'CA', role: 'Armoured cruiser', year: 1914, dim: [161.7, 24.5, 8.7], t: [15590, 17250], kts: 25.4, power: '34,000 ihp, 3 shafts, triple expansion', crew: 1026, range: '6,600 nm at 12 kts', arm: [180, 50, 180, 0.15],
    blurb: 'The last and largest German armoured cruiser, out of date before she was finished because Britain had already built battlecruisers. At the Dogger Bank in January 1915 she fell behind and was shot to pieces.',
    hull: { z: [0, 6.2, 61.4, 6.4, 61.4, 7.8, 100, 8], rake: 1.6, bow: 'ram', stern: 'round', ports: 2, sd: 0.3, plank: true },
    parts: [['h', 25.6, 36.4, 0.34, 2.6, { deck: 1 }], ['h', 46.6, 54.2, 0.4, 2.2], ['h', 64.6, 73.8, 0.36, 3, { r: 1 }], ['b', 65, 71.6, 0.34, 'open', 1, { top: 13.4 }], ['h', 33.8, 35.6, 0.14, 4.4], ['g', 'derange4', 26.8, 0, 0.8], ['f', 50.2, 19, 4.6, 4.2, { base: 1 }], ['f', 62.7, 18.8, 4.6, 4.2], ['m', 36.8, 42, 'pole', { at: 29, r: 1, yards: [28.4, 4.6] }], ['m', 67.4, 56, 'tripod', { at: 30, r: 1.6, legs: 3, yards: [28.2, 5] }], ['g', 'derange4', 67.4, 0, 33], ['k', 47.2, 0.4, 11, 2, 0.8], ['k', 53, 0.4, 11, -2, 0.8], ['o', [30], 0.5, 9, 0.6], ['l', [34.6], 0.05, 1.8], ['l', [69.6], 0.2, 1.6], ['v', [56.4, 41, 60], 0.24, 0.55], ['n', 24, 76]],
    guns: [['de21_45t', [77.4, 22.4], 0], ['de21_45t', 57.4, 0.62, 0, { stow: 0 }], ['de21_45t', 41.8, 0.62, 0, { stow: 180 }], ['de15_45c', [60.6, 54, 46.4, 36.6], 0, -0.4], ['de88_45', [69, 32, 28.6], 0.3], ['det1b', 60, 0.6]],
  },
  {
    id: 'vdtann', name: 'Von der Tann', cls: 'Von der Tann', nation: 'Germany', type: 'BB', role: 'Battlecruiser', year: 1914, dim: [171.7, 26.6, 9], t: [19064, 21700], kts: 24.8, power: '43,600 shp, 4 shafts', crew: 923, range: '4,400 nm at 14 kts', arm: [250, 50, 230, 0.3],
    blurb: 'The first German battlecruiser, better protected than the British ships she was meant to meet. At Jutland she blew up Indefatigable in the opening quarter of an hour, then fought on with every heavy gun out of action.',
    hull: { z: [0, 5.4, 61.6, 5.6, 61.6, 7, 100, 7.6], rake: 0.8, bow: 'ram', stern: 'round', ports: 2, sd: 0.3, plank: true },
    parts: [['h', 28.2, 36.8, 0.34, 4.4, { deck: 1 }], ['h', 45, 52, 0.4, 4], ['h', 62.2, 74.8, 0.36, 4, { r: 1 }], ['b', 65.6, 71.8, 0.34, 'open', 1, { top: 14.4 }], ['g', 'derange4', 29.2, 0, 0.8], ['g', 'derange4', 70.4, 0, 0.8], ['f', 48.4, 18.4, 5.2, 4.4], ['f', 64, 18.2, 5.2, 4.4], ['m', 33.8, 42.6, 'pole', { at: 30, r: 1, yards: [29, 4.8] }], ['m', 67.4, 45.4, 'pole', { at: 30, r: 1.1, yards: [28.4, 4.8] }], ['k', 47, 0.42, 9, -5, 0.6], ['k', 50, 0.42, 9, 5, 0.6], ['o', [42.6, 55.6], 0.16, 11, 0.5], ['l', [30.6, 35.4, 68.4], 0.22, 2], ['v', [46.2, 60.4], 0.3, 0.6], ['n', 25, 76]],
    guns: [['de28_45t', [78.6, 23.6], 0], ['de28_45t', 55.6, 0.6, 0, { side: 1, stow: 0 }], ['de28_45t', 42.4, 0.65, 0, { side: -1, stow: 180 }], ['de15_45c', [60.8, 54.4, 47.6, 42, 35.6], 0], ['de88_45', [71, 31.6], 0.28], ['de88_45', [8.6], 0], ['det1b', 60, 0.6]],
  },
  {
    id: 'hindenburg', name: 'Hindenburg', cls: 'Hindenburg', nation: 'Germany', type: 'BB', role: 'Battlecruiser', year: 1917, dim: [212.8, 29, 9.4], t: [26513, 31000], kts: 27.5, power: '72,000 shp, 4 shafts', crew: 1182, range: '6,800 nm at 14 kts', arm: [300, 60, 270, 0.4],
    blurb: 'Half-sister of Derfflinger and the last battlecruiser Germany finished, too late for Jutland. Scuttled at Scapa Flow, she sat upright on the bottom until salvage men raised her in 1930.',
    hull: { z: [0, 4.3, 30, 4.4, 30, 6.5, 80, 6.6, 100, 7.5], rake: 0.8, bow: 'plumb', stern: 'round', ports: 1, sd: 0.3, plank: true },
    parts: [['h', 38.4, 65.4, 0.52, 2.8, { deck: 1 }], ['h', 40.2, 47.4, 0.36, 2.4], ['h', 53, 65.4, 0.36, 3, { r: 1 }], ['b', 57.9, 64.4, 0.32, 'open', 2, { top: 17.4 }], ['h', 38.4, 39.6, 0.14, 5.4], ['g', 'derange4', 39, 0, 0.4], ['g', 'derange4', 63.4, 0, 0.8], ['f', 43.9, 21.2, 6.4, 4.8, { cap: 'flat' }], ['f', 56, 22, 7.6, 4.8, { cap: 'flat' }], ['m', 40.4, 42, 'pole', { at: 35.6, r: 1.1, yards: [29.6, 5.4] }], ['m', 61.2, 57, 'tripod', { at: 33.6, r: 1.9, legs: 3.4, yards: [31, 6] }], ['g', 'derange4', 61.4, 0, 36.7], ['k', 53.6, 0.5, 10, -5, 0.7], ['o', [50.6], 0.2, 12, 0.5], ['l', [41, 46.8], 0.3, 2], ['l', [59.6], 0.32, 2], ['v', [49, 52.4], 0.32, 0.6]],
    guns: [['de305_50', [75.6, 68.48, 34.06, 23.6], 0, [0.4, 3, 3, 0.4]], ['de15_45c', [66, 62, 57.6, 53.4, 49, 44.4, 40.4], 0, 0.1], ['de88_45', [50.6], 0.46], ['de88_45', 39.6, 0.4], ['det1b', 60, 0.6]],
  },
];
