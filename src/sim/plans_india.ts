import type { Plan } from './shipplan.ts';

/* Indian destroyers, frigates and corvettes from the 1990s on. */
const KOLKATA: Plan = {
  id: 'kolkata', name: 'INS Kolkata', cls: 'Kolkata class, Project 15A', nation: 'India', type: 'DD', role: 'Missile destroyer', year: 2014, dim: [163, 17.4, 5.8], t: [6800, 7500], kts: 30, power: '64,000 shp gas turbine, 2 shafts', crew: 325, range: '8,000 nm at 18 kts',
  blurb: 'The Delhi made smooth, with four fixed radar faces on her mast and sixteen supersonic BrahMos forward. She took eleven years to build, and showed how much the yard at Mumbai still had to learn and how far it had come.',
  num: 'D63', smooth: 1, hull: { z: [0, 6, 50, 6.2, 78, 7, 100, 9.8], rake: 8, bilge: 0.3, sw: 0.4, bow: 'raked', stern: 'transom', ports: 0 },
  parts: [['p', 8, 7.4], ['h', 16.8, 34, 0.96, 6.6, { lean: 0.8 }], ['h', 34, 58, 0.94, 3, { lean: 0.5 }], ['h', 41, 46, 0.6, 3.4], ['h', 58, 69, 0.94, 5.6, { lean: 0.8 }], ['h', 69, 74.4, 0.66, 2.8, { lean: 0.4 }], ['h', 58.4, 67, 0.76, 2.6, { lean: 0.3 }], ['b', 60, 68, 0.84, 'mod', 1, { top: 18.2 }], ['f', 37.8, 18.6, 7.6, 6.4, { cap: 'box' }], ['f', 51.4, 18.8, 7.6, 6.4, { cap: 'box' }], ['m', 43.6, 23, 'tower', { r: 1.8, yards: [21, 2.6] }], ['g', 'lw08', 43.6, 0, 23.2], ['m', 57.2, 27, 'tower', { r: 2.8, yards: [22, 4.4] }], ['g', 'mfstar', 58.5, 0, 22.6, 0], ['g', 'mfstar', 57.2, 0.28, 22.6, 90], ['m', 56, 38, 'pole', { yards: [33, 2] }], ['g', 'elm2221', 64.4, 0, 0.8], ['g', 'cnsat', 47, 0.5, 0.3], ['g', 'plankshave', 62, 0, 0.4], ['o', [47.6], 0.94, 8, 0.4]],
  guns: [['it76sr', 84.2, 0, 0.05], ['barak8', 79.4, 0.22, 0.1, { one: 1, face: 0 }], ['brahmos', 77.2, 0, 0.1], ['brahmos', 72.4, 0, 0.1], ['barak8', 32, 0.4, 0.1, { one: 1, face: 0 }], ['ak630', [47.6, 41.4], 0.76, 0.05], ['rbu6000', 70, 0.46, 0.05], ['ru533t2', 55.4, 0.72, 0.05]],
};
export const PLANS_INDIA: Plan[] = [
  {
    id: 'ins_delhi', name: 'INS Delhi', cls: 'Delhi class, Project 15', nation: 'India', type: 'DD', role: 'Missile destroyer', year: 1997, dim: [163, 17.4, 5.6], t: [6200, 6700], kts: 28, power: '64,000 shp gas turbine, 2 shafts', crew: 350, range: '4,500 nm at 18 kts',
    blurb: 'The largest warship India had built up to then, a big hull bristling with Russian missiles, guns and radars. Room was found for two Sea Kings, an admiral and air conditioning for all.',
    num: 'D61', hull: { z: [0, 5.6, 16.4, 5.8, 50, 6, 76, 6.8, 100, 9.8], rake: 8, bow: 'raked', stern: 'transom', ports: 1, sw: 0.24, run: 0.33, bilge: 0.2 },
    parts: [['p', 8.2, 7], ['h', 16.6, 33, 0.94, 5.4], ['h', 25.6, 31.4, 0.4, 1.4], ['h', 33, 58, 0.9, 2.6], ['h', 37.6, 45.6, 0.6, 2.4], ['h', 58, 66.2, 0.86, 5], ['h', 66.2, 77.4, 0.54, 2.6], ['h', 58, 66.4, 0.7, 3.4], ['b', 60, 66.6, 0.8, 'late', 1, { top: 17.4 }], ['h', 55, 59, 0.5, 4.6], ['f', 35.2, 18.4, 6.4, 5.6, { y: 0, cap: 'box' }], ['f', 52.6, 18.8, 6.4, 5.6, { cap: 'box' }], ['m', 42, 25, 'lattice', { at: 24.6, r: 1.8, yards: [23, 2.6] }], ['g', 'lw08', 42, 0, 24.8], ['m', 57, 31, 'lattice', { at: 30.6, r: 2.2, yards: [27, 4] }], ['g', 'halfplate', 57, 0, 30.8], ['m', 55.4, 40, 'pole'], ['g', 'bandstand', 61.4, 0, 0.2], ['g', 'frontdome', 65.4, 0.46, 0.3], ['g', 'frontdome', 40.6, 0.44, 0.2], ['g', 'frontdome', 23.6, 0.3, 0.2], ['g', 'elm2221', 31, 0.7, 0.2], ['g', 'basstilt', 39, 0.3, 0.2], ['g', 'pk2', 64.6, 0.72, 0.9], ['o', [46.4], 0.92, 8, 0.4], ['v', [48.6], 0.4, 0.5]],
    guns: [['ru100_59', 82.2, 0, 0.05], ['san7', [74.4, 28.4], 0, 0.1], ['uran', [68.2, 71.4], 0.76, 0.05, { face: 20 }], ['ak630', [43.4, 39.4], 0.78, 0.05], ['barak1', 21, 0.7, 0.05, { one: 1, face: 0 }], ['rbu6000', 70, 0.3, 0.05], ['ru533t5', 47.6, 0, 0.05]],
  },
  KOLKATA,
  { ...KOLKATA, id: 'visakhapatnam', name: 'INS Visakhapatnam', cls: 'Visakhapatnam class, Project 15B', year: 2021, t: [6900, 7400], crew: 300, num: 'D66',
    blurb: 'Four sisters to the Kolkata plan with a cleaner bridge and mast, and a haul-down system that brings a helicopter to the deck in rough seas. Three quarters of what is in them was made in India.',
    parts: KOLKATA.parts.map((q) => (q[0] === 'b' ? ['b', 59.4, 68.6, 0.92, 'mod', 1, { top: 18.2, lean: 0.8 }] as typeof q : q)) },
  {
    id: 'talwar', name: 'INS Talwar', cls: 'Talwar class, Project 11356', nation: 'India', type: 'DD', role: 'Missile frigate', year: 2003, dim: [124.8, 15.2, 4.5], t: [3620, 4035], kts: 30, power: '57,000 shp gas turbine, 2 shafts', crew: 180, range: '4,850 nm at 14 kts',
    blurb: 'Built in St Petersburg out of the old Krivak, with sloping sides and cells for Klub or BrahMos missiles in front of the bridge. India liked them well enough to order ten.',
    num: 'F40', smooth: 1, hull: { z: [0, 4.8, 48, 5, 70, 6.2, 100, 9.6], rake: 8, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.3 },
    parts: [['p', 9, 6.4], ['h', 19.4, 49, 0.96, 2.7, { lean: 0.4 }], ['h', 19.6, 31.4, 0.42, 3.4], ['h', 39.6, 46, 0.42, 2.8], ['h', 49, 62.4, 0.96, 5, { lean: 0.8 }], ['h', 62.4, 73, 0.62, 2.8, { lean: 0.3 }], ['h', 73.4, 79.4, 0.56, 1.8], ['h', 50.6, 61.4, 0.62, 2.4], ['b', 54.4, 62.2, 0.8, 'mod', 1, { top: 14.8 }], ['f', 34.4, 14.6, 8, 6, { cap: 'box' }], ['m', 51.2, 25.4, 'tower', { r: 2.2, yards: [22, 3.6] }], ['g', 'topplate', 51.2, 0, 25.6], ['m', 53.6, 33, 'pole'], ['g', 'bandstand', 60.4, 0, 0.2], ['g', 'puma', 56.8, 0, 1.6], ['g', 'frontdome', 43.8, 0.3, 0.2], ['g', 'frontdome', 55.4, 0.56, 0.2], ['g', 'cnsat', 22.4, 0, 0.3], ['g', 'pk10', 38, 0.7, 0.1], ['o', [43], 0.86, 7.5, 0.3]],
    guns: [['ru100_59', 84, 0, 0.05], ['san7', 76, 0, 0.1], ['uksk', 70.6, 0, 0.1], ['kashtan', 23.8, 0.76, 0.1], ['rbu6000', 64.6, 0, 0.1], ['ru533t2', 37.6, 0.8, 0.05]], labels: { ssm: 'Klub missiles' },
  },
  {
    id: 'brahmaputra', name: 'INS Brahmaputra', cls: 'Brahmaputra class, Project 16A', nation: 'India', type: 'DD', role: 'Missile frigate', year: 2000, dim: [126.4, 14.5, 4.5], t: [3600, 4450], kts: 27, power: '30,000 shp, 2 shafts', crew: 313, range: '4,500 nm at 12 kts',
    blurb: 'The last steam frigates built for India, with sixteen Uran missiles where the Godavari has four Styx. In 2024 she caught fire in dock and rolled on her side, and was raised again.',
    num: 'F31', hull: { z: [0, 2.8, 4, 2.8, 4.8, 5.4, 21.6, 5.4, 22, 7.2, 64, 7.2, 68, 5.7, 82, 5.7, 100, 7.2], rake: 3.4, bilge: 0.6, bow: 'raked', stern: 'transom', ports: 1 },
    parts: [['p', 13, 6], ['h', 22, 33.6, 0.9, 4], ['h', 33.6, 40, 0.5, 4.8], ['h', 46.6, 62.6, 0.66, 5], ['h', 63.6, 78, 0.44, 2.4], ['h', 63.8, 68.4, 0.36, 1.6], ['b', 55.6, 62.4, 0.7, 'late', 1, { top: 14.8 }], ['f', 43.2, 17, 5.6, 4.6, { cap: 'flat' }], ['m', 49.6, 31, 'lattice', { at: 25.6, r: 1.6, yards: [24, 3] }], ['g', 'lw08', 49.6, 0, 25.8], ['m', 35, 22, 'lattice', { at: 21.6, r: 1.3, yards: [20, 2] }], ['g', 'elm2238', 35, 0, 21.8], ['g', 'bandstand', 66, 0, 0.1], ['g', 'elm2221', 58.4, 0, 0.4], ['g', 'elm2221', 32.4, 0, 0.3], ['g', 'pk2', 57.4, 0.8, 0.2], ['o', [40.4], 0.88, 8, 0.6], ['v', [38], 0.6, 0.4]],
    guns: [['ru76_59', 83, 0, 0.05], ['uran', [70.4, 74.2], 0.72, 0.05, { face: 20 }], ['barak1', [30.4, 28.8, 27.2], 0, 0.05], ['ak630', [52.4, 34.8], 0.84, 0.05], ['mk32', 45.4, 0.86, 0.05]],
  },
  {
    id: 'shivalik', name: 'INS Shivalik', cls: 'Shivalik class, Project 17', nation: 'India', type: 'DD', role: 'Missile frigate', year: 2010, dim: [142.5, 16.9, 5.2], t: [4900, 6200], kts: 32, power: '47,000 shp gas turbine and diesel, 2 shafts', crew: 257, range: '5,000 nm at 18 kts',
    blurb: 'The first Indian frigate shaped to hide from radar, with American turbines, French diesels and Russian and Israeli missiles under one skin. Her cooks were given a machine that makes fresh rotis for the whole crew.',
    num: 'F47', smooth: 1, hull: { z: [0, 5.2, 50, 5.4, 76, 6.4, 100, 9.4], rake: 8, bow: 'raked', stern: 'transom', ports: 0, bilge: 0.4 },
    parts: [['p', 8.4, 6.8], ['h', 17.4, 34.6, 0.97, 6.4, { lean: 1 }], ['h', 34.6, 50, 0.97, 3.2, { lean: 0.5 }], ['h', 50, 67, 0.97, 5.6, { lean: 0.9 }], ['h', 67, 72.4, 0.6, 2.6, { lean: 0.3 }], ['h', 73.4, 78, 0.5, 1.6], ['h', 51, 64, 0.7, 2.6, { lean: 0.3 }], ['b', 57.4, 66.4, 0.84, 'mod', 1, { top: 16 }], ['f', 42.4, 17, 8.8, 6.6, { cap: 'box' }], ['m', 53.4, 27, 'tower', { r: 2.3, yards: [24, 3.8] }], ['g', 'topplate', 53.8, 0, 27.2], ['m', 33.4, 21, 'tower', { r: 1.6 }], ['g', 'elm2238', 33.4, 0, 21.2], ['m', 51.6, 36, 'pole'], ['g', 'elm2221', 62, 0, 0.3], ['g', 'elm2221', 28.4, 0, 0.3], ['g', 'frontdome', 60.4, 0.5, 0.2], ['g', 'frontdome', 57, 0, 1.8], ['g', 'pk10', 49, 0.7, 0.1], ['o', [47], 0.94, 8, 0.3]],
    guns: [['it76sr', 83.6, 0, 0.05], ['san7', 76, 0, 0.1], ['uksk', 70.4, 0, 0.1], ['barak1', [24.6, 22.2], 0.62, 0.05, { one: 1, face: 0 }], ['ak630', 31, 0.72, 0.05], ['rbu6000', 65, 0.7, 0.05], ['mk32', 38, 0.86, 0.05]], labels: { ssm: 'Klub missiles' },
  },
  {
    id: 'kamorta', name: 'INS Kamorta', cls: 'Kamorta class, Project 28', nation: 'India', type: 'DD', role: 'Anti-submarine corvette', year: 2014, dim: [109, 12.8, 3.7], t: [3000, 3300], kts: 25, power: '20,900 bhp diesel, 2 shafts', crew: 123, range: '3,450 nm at 18 kts',
    blurb: 'A quiet hull with its diesels on rafts, built to hunt submarines along the Indian coast. The last two of the four have upper works of carbon fibre, the first big warships in India to do so.',
    num: 'P28', smooth: 1, hull: { z: [0, 4.8, 50, 5, 78, 5.8, 100, 8], rake: 6, bow: 'raked', stern: 'transom', ports: 0 },
    parts: [['p', 10.4, 6], ['h', 21.4, 35, 0.96, 5.2, { lean: 0.8 }], ['h', 35, 51, 0.96, 2.7, { lean: 0.4 }], ['h', 51, 68, 0.96, 4.6, { lean: 0.7 }], ['h', 68, 73.6, 0.6, 2.4], ['b', 57.4, 67.4, 0.82, 'mod', 1, { top: 12.4 }], ['h', 57.6, 61.6, 0.5, 1.6], ['f', 42.6, 13.4, 7.6, 5.6, { cap: 'box' }], ['m', 54.4, 21, 'tower', { r: 1.9, yards: [18.6, 3] }], ['g', 'elm2238', 54.4, 0, 21.2], ['m', 52.6, 28, 'pole'], ['g', 'elm2221', 59.8, 0, 0.3], ['g', 'cnsat', 63.6, 0.4, 0.3], ['g', 'pk10', 50, 0.6, 0.1], ['o', [47], 0.94, 7, 0.2]],
    guns: [['it76sr', 82.6, 0, 0.05], ['rbu6000', 71, 0.36, 0.05], ['ak630', 31, 0.7, 0.05], ['ru533t2', 37.4, 0.72, 0.05]],
  },
  {
    id: 'kora', name: 'INS Kora', cls: 'Kora class, Project 25A', nation: 'India', type: 'DD', role: 'Missile corvette', year: 1998, dim: [91, 10.5, 3.2], t: [1350, 1460], kts: 25, power: '14,400 shp diesel, 2 shafts', crew: 134, range: '4,000 nm at 16 kts',
    blurb: 'The Khukri plan with sixteen small Uran missiles in place of four big ones, on a hull barely ninety metres long. Kirpan of the older type was given to Vietnam, but the four Koras still patrol the Bay of Bengal.',
    num: 'P61', hull: { z: [0, 3.6, 9, 3.6, 10.4, 5.8, 59, 5.8, 64, 3.9, 80, 4.6, 100, 6.4], rake: 4.6, bow: 'raked', stern: 'transom', ports: 1, bilge: 0.3 },
    parts: [['p', 20, 5], ['h', 30, 43, 0.72, 2.4], ['h', 43, 58, 0.72, 2.4], ['h', 43.4, 56, 0.56, 2.2], ['b', 50, 57, 0.72, 'late', 1, { top: 11 }], ['f', 38.4, 11.6, 4.6, 4, { cap: 'box' }], ['m', 45.6, 21, 'lattice', { at: 16.6, r: 1.5, yards: [15.6, 2.6] }], ['g', 'crossdome', 45.6, 0, 16.8], ['g', 'plankshave', 51.8, 0, 0.6], ['g', 'basstilt', 54.8, 0, 0.4], ['g', 'pk16', 60.4, 0.76, 0.1], ['o', [6], 0.6, 5.5, 0.3], ['v', [34], 0.3, 0.3]],
    guns: [['ru76_59', 78, 0, 0.05], ['uran', 63.4, 0.37, 0.05, { face: 15 }], ['uran', 68.6, 0.7, 0.05, { face: 15 }], ['ak630', 32.4, 0.5, 0.05]],
  },
];
