import type { Plan } from './shipplan.ts';

/* Russian ships whose drawings needed a second look: a small battleship, an old cruiser, a volunteer destroyer and a Soviet experiment. */
export const PLANS_RUSSIA8: Plan[] = [
  {
    id: 'gangut94', name: 'Gangut (1894)', cls: 'Gangut (1890)', nation: 'Russia', type: 'BB', year: 1894, paint: 'victorian', dim: [88.3, 18.9, 6.4], t: [6590, 7100], kts: 14.7, power: '6,000 ihp, 2 shafts, triple expansion', crew: 521, range: '2,000 nm at 10 kts', arm: [406, 63, 229, 0.05],
    blurb: 'A cut-down battleship for the Baltic with a single 12-inch gun forward, slow, heavy and always wet. She tore herself open on a rock no chart showed off Vyborg in 1897, and sank slowly enough for everyone to get off.',
    flush: 1, hull: { z: [0, 5.2, 100, 5.8], rake: 1.6, over: 1.2, bow: 'ram', stern: 'round', ports: 1, plank: true },
    parts: [['h', 24, 72, 0.62, 1.7, { deck: 1 }], ['b', 63.6, 69, 0.46, 'fly', 1, { top: 11.8 }], ['h', 28, 34, 0.36, 2.2], ['f', 56.6, 15.6, 3.6, 3.2], ['m', 66.6, 32.4, 'fight', { at: 15.8, r: 1.7, yards: [23, 5, 28, 3] }], ['m', 30.4, 31, 'fight', { at: 15.4, r: 1.6, yards: [22.6, 5, 27.4, 3] }], ['o', [40, 48.6], 0.62, 9, 0.6], ['o', [22, 60.6], 0.86, 7, 1.4], ['v', [52, 60, 44], 0.3, 0.5], ['l', [32.6], 0, 0.6]],
    guns: [['ru305_30', 79.6, 0, 0.4], ['ru229_35c', [66, 29], 0, -0.4], ['ru6_35c', [55, 42], 0, 0], ['uk47mm', [62, 46, 34, 26], 0.56, 0.1], ['uk18t', [84, 13], 0.5]],
  },
  {
    id: 'merkuriya81', name: 'Pamiat Merkuria (1881)', cls: 'Pamiat Merkuria (1880)', nation: 'Russia', type: 'CL', role: 'Unprotected cruiser', year: 1881, paint: 'victorian', dim: [93, 12.4, 6], t: [2997, 3050], kts: 14, power: '3,000 ihp, 1 shaft', crew: 341, range: '1,800 nm at 10 kts',
    blurb: 'The first cruiser of the Black Sea Fleet, bought in France for a merchant line that was meant to turn raider in war. Her name honours the brig Mercury, which fought off two Turkish ships of the line in 1829.',
    hull: { z: [0, 5.8, 100, 6], rake: 4, bow: 'clipper', stern: 'counter', over: 3.4, ports: 1, plank: true, sw: 0.02, run: 0.44, ent: 0.46, flare: 0.85, bilge: 0.2 },
    parts: [['h', 52, 66, 0.4, 1.4], ['b', 65, 70, 0.7, 'fly', 1, { top: 9.6 }], ['f', 59.6, 15.4, 3.2, 2.6], ['m', 76.5, 40, 'rig'], ['m', 42, 42, 'rig', { gaff: 9 }], ['m', 17.6, 34.4, 'rig', { gaff: 10, r: 4 }], ['o', [14.6, 29.4, 41.4, 57.4], 0.96, 8, 0.8], ['v', [55.6, 62.4], 0.3, 0.6]],
    guns: [['ru6_28', [66.6, 23.6], 0.84, 0.1], ['ru6_28', [90, 5.6], 0, 0.1], ['uk4', [50, 35.5], 0.7, 0.05], ['uk47mm', [80, 72], 0.8, 0.05], ['uk18t', [78, 26], 0.5]], labels: { sec: 'Main battery' },
  },
  {
    id: 'emir', name: 'Emir Bukharski', cls: 'Emir Bukharski class', nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1914, dim: [72.5, 7.4, 2.4], t: [580, 660], kts: 25, power: '6,500 ihp, 2 shafts, triple expansion', crew: 99, range: '1,100 nm at 15 kts',
    blurb: 'Paid for by the Emir of Bukhara through a public fund after the losses at Port Arthur, and built in Helsinki. By 1914 she had two 4-inch guns, and in the Civil War she fought on the Caspian under a new name.',
    hull: { z: [0, 2, 66, 2, 68, 4, 100, 4.6], rake: 0.4, bow: 'plumb', stern: 'round', ports: 1, bilge: 0.55 },
    parts: [['h', 13.4, 17.4, 0.44, 1.7], ['b', 70, 75.6, 0.72, 'fly', 1, { top: 7.8 }], ['h', 27, 31, 0.42, 1.8], ['h', 39, 60, 0.34, 0.8], ['f', 43.6, 8.6, 2.2, 1.8], ['f', 56.6, 8.6, 2.2, 1.8], ['m', 28.4, 20, 'pole', { rake: 0.4, yards: [11, 2.4] }], ['m', 71.2, 22, 'pole', { rake: 0.4, yards: [14, 2.4] }], ['l', [29.6], 0, 0.5], ['o', [50], 0.6, 6, 0.6], ['v', [48, 61], 0.34, 0.4]],
    guns: [['ru102_60', [82, 9.6], 0, 0.05], ['ru450t', [64, 35, 22.4], 0, 0.05], ['ru37s', 29, 0.7, 0.05]],
  },
  {
    id: 'opytny', name: 'Opytny', cls: 'Opytny, Project 45', nation: 'USSR', type: 'DD', role: 'Experimental destroyer', year: 1941, dim: [118, 11.6, 3.4], t: [1670, 1870], kts: 41, power: '70,000 shp, 2 shafts', crew: 197, range: '1,370 nm at 18 kts',
    blurb: 'A trial of very light engines and very hot steam that touched forty-two knots and never worked properly. In the siege of Leningrad she lay in the river as a floating battery.',
    hull: { z: [0, 2.4, 66, 2.5, 69, 4.9, 100, 5.8], rake: 2.6, bow: 'raked', stern: 'transom', ports: 2, sd: 0.4, sw: 0.12, run: 0.46, ent: 0.6, bilge: 0.25 },
    parts: [['h', 18.6, 25.4, 0.5, 2.2], ['h', 34.4, 39.8, 0.44, 2.2], ['h', 40.6, 46.8, 0.44, 2.4], ['h', 47.2, 50.8, 0.42, 2.2], ['h', 59.6, 68.6, 0.5, 2.3], ['h', 70, 79.4, 0.62, 2.2, { r: 1 }], ['b', 70.4, 78, 0.62, 'it', 1, { top: 11.8, r: 1 }], ['g', 'kdp', 73.8, 0, 0.6], ['f', 44, 11, 5.2, 3, { rake: 0.8, cap: 'slant' }], ['f', 66, 12.2, 4.2, 3, { rake: 0.8, cap: 'slant' }], ['m', 69.8, 21, 'pole', { yards: [16, 2] }], ['m', 25, 10.8, 'pole'], ['l', [59.8], 0, 0.4], ['o', [42.8, 62.4], 0.74, 6.6, 0.4], ['v', [38.8, 57.6], 0.3, 0.35]],
    guns: [['ru130_50', [82.6, 21.8, 16.4], 0, [0.05, 0.1, 0.05]], ['ru533q', [54.6, 30.4], 0], ['ru45_46', [36, 49], 0.3, 0.05], ['ru37s', 60.6, 0.4, 0.05], ['ru37s', 38, 0, 0.05], ['rurail', 3, 0.4]],
  },
];
