import type { Plan } from './shipplan.ts';

/** Fast attack craft of the Bundesmarine, a German yacht from a Belgian yard and an old battleship of the Reichsmarine. */
export const PLANS_GERMANY7: Plan[] = [
  {
    id: 'jaguar57', name: 'Iltis', cls: 'Type 140 Jaguar', nation: 'Germany', type: 'PT', role: 'Fast attack craft, torpedo', year: 1958, num: 'P6058', dim: [42.6, 7.1, 1.7], t: [184, 210], kts: 42, power: '12,000 bhp, 4 shafts, diesel', crew: 39, range: '500 nm at 39 kts',
    blurb: 'The wartime S-boat grown up, wooden planks on an aluminium frame. Thirty of them were meant to attack landing fleets in the western Baltic; Greece and Turkey later had most of them.',
    hull: { z: [0, 1.9, 60, 2.2, 100, 3.2], rake: 2.6, stern: 'transom', sd: 0.75, sw: 0.6, ports: 1 },
    parts: [['h', 11, 21, 0.44, 0.9], ['h', 33, 41, 0.36, 1.2], ['h', 44, 66, 0.56, 1.5, { r: 0.5 }], ['b', 54, 64.6, 0.5, 'late', 1, { top: 5.4 }], ['m', 49.6, 9.6, 'pole', { yards: [7.2, 1.6] }], ['r', [30], 0.6]],
    guns: [['se40_70', [76.6, 25.6], 0, 0.1], ['uk21s', [68.4, 42], 0.76, 0.05, { face: 6, arc: 3 }]],
  },
  {
    id: 'tiger148', name: 'Tiger', cls: 'Type 148 Tiger', nation: 'Germany', type: 'PT', role: 'Fast attack craft, missile', year: 1972, num: 'P6141', dim: [47, 7, 2], t: [234, 265], kts: 36, power: '14,400 bhp, 4 shafts, diesel', crew: 30, range: '1,600 nm at 15 kts',
    blurb: 'The French Combattante II, built at Cherbourg to a German design, and the first western missile boats after Israel\'s. Twenty of them watched the Baltic approaches until 2002.',
    hull: { z: [0, 2.5, 60, 2.6, 100, 3.4], rake: 2.6, stern: 'transom', sd: 0.8, sw: 0.7, ports: 0 },
    parts: [['h', 52, 69.4, 0.6, 2.5, { r: 0.4 }], ['m', 53.8, 14.6, 'lattice', { at: 13.6, r: 1.4, yards: [12, 1.6] }], ['g', 'scanter', 53.8, 0, 14.2], ['b', 58, 68.6, 0.54, 'late', 1, { top: 7.2 }], ['g', 'm45', 63.4, 0, 0.3]],
    guns: [['it76_62m', 75.4, 0, 0.1], ['se40_70', 14.4, 0, 0.1], ['exocet1', [45.4, 28.6], 0.4, 0.1, { face: 20 }]], smooth: 1,
  },
  {
    id: 'gepard143', name: 'Gepard', cls: 'Type 143A Gepard', nation: 'Germany', type: 'PT', role: 'Fast attack craft, missile', year: 1982, num: 'P6121', dim: [57.6, 7.8, 2], t: [300, 391], kts: 40, power: '18,000 bhp, 4 shafts, diesel', crew: 36, range: '2,600 nm at 16 kts',
    blurb: 'The last German fast attack craft, with a launcher of twenty-one small missiles on the stern against cruise missiles. Gepard boats patrolled off Lebanon from 2006, and the class paid off in 2016.',
    hull: { z: [0, 2.5, 50, 2.9, 100, 4], rake: 3, stern: 'transom', sd: 0.8, sw: 0.7, ports: 0 },
    parts: [['h', 36, 69, 0.62, 2.5, { r: 0.4 }], ['m', 40, 17, 'lattice', { at: 14, r: 1.6, yards: [14, 2] }], ['m', 57.6, 9.6, 'tower', { at: 9.4, r: 1.6, yards: [] }], ['g', 'wm25', 57.6, 0, 9.8], ['b', 61.4, 68.6, 0.56, 'late', 1, { top: 7.8 }], ['g', 'n3rm20', 64.6, 0, 0.4], ['r', [48], 0.6]],
    guns: [['it76_62m', 77.6, 0, 0.1], ['exocet1', [29.4, 17.6], 0.4, 0.1, { face: 20 }], ['ram', 7.4, 0, 0.1]], smooth: 1,
  },
  {
    id: 'lorelei', name: 'Lorelei', cls: 'Artevelde', nation: 'Germany', type: 'PG', role: 'Escort, former Belgian yacht', year: 1943, dim: [98.5, 10.5, 3.3], t: [1640, 2270], kts: 28.5, power: '21,000 shp, 2 shafts', crew: 180, range: '3,000 nm at 15 kts',
    blurb: 'Belgium ordered her as a fishery protection ship that could also carry the King. Captured on the slip at Antwerp and finished for the Kriegsmarine, she came home in 1945 as Artevelde.',
    hull: { z: [0, 2.3, 24, 2.4, 27.6, 4.9, 100, 6.3], rake: 1.6, stern: 'round', sd: 0.44, sw: 0.28, ports: 2 },
    parts: [['h', 18, 27.6, 0.5, 2.5, { r: 1 }], ['h', 27.6, 33, 0.4, 2.2], ['m', 33.2, 14, 'pole', { yards: [12, 2] }], ['h', 44.4, 49.6, 0.4, 2.4], ['f', 55, 14, 4.4, 3.2, { cap: 'slant', rake: 0.4 }], ['h', 60, 76, 0.56, 2.4, { r: 1 }], ['b', 60.6, 71.4, 0.56, 'late', 2, { top: 12.4 }], ['m', 61, 31, 'tripod', { at: 20, r: 0.6, yards: [19.6, 3] }], ['g', 'derange4', 67.4, 0, 0.6], ['o', [38, 53], 0.76, 7, 0.6], ['v', [51.6], 0.2, 0.4]],
    guns: [['de105_65s', [83.4, 21, 13.6], 0, [0.1, 0.1, 0.1]], ['de37m', [73.6, 47, 30], 0, 0.1], ['de20', [64, 57, 42], 0.8, 0.1], ['dcrail', 3, 0.5]],
  },
];
