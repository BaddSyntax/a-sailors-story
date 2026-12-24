import type { Plan } from './shipplan.ts';

/** Peru: cruiser, destroyers, frigates and missile boats of the 1970s and 1980s, river gunboat. */
export const PLANS_LATIN5: Plan[] = [
  {
    id: 'aguirre', name: 'Almirante Aguirre', cls: 'Almirante Aguirre', nation: 'Peru', type: 'CL', role: 'Helicopter cruiser', year: 1978, num: '84', dim: [185.7, 17.3, 6.7], t: [9850, 12250], kts: 32, power: '85,000 shp, 2 shafts', crew: 953, range: '6,900 nm at 12 kts', arm: [100, 25, 125],
    air: [['sh3', 3]], blurb: 'Once the Dutch De Zeven Provinciën. Peru bought her in 1976 without her American missiles, which had to go home, and had a hangar and flight deck for three Sea Kings built where they had stood.',
    hull: { z: [0, 3.4, 6.7, 3.4, 6.8, 5.9, 56.6, 6, 100, 7.1], rake: 3, over: 3, stern: 'cruiser', sd: 0.4, ports: 2 },
    parts: [['h', 0.5, 6.7, 0.8, 2.5, { deck: 1 }], ['p', 10, 9, 6], ['h', 20.4, 33.6, 0.8, 6.1, { rail: 1 }], ['h', 33.6, 49.2, 0.62, 5.1, { deck: 1 }], ['h', 30, 35.5, 0.4, 2.4, { z: 12.1 }], ['g', 'm45', 31, 0, 0.3], ['m', 36.6, 35.6, 'lattice', { at: 34.4, r: 2, yards: [34.9, 5] }], ['f', 43.8, 25.2, 6.4, 4.8, { cap: 'flat', base: 5.1 }], ['m', 46.2, 25, 'tower', { at: 24.5, r: 1.2, yards: [] }], ['g', 'lw02', 46.2, 0, 25.1], ['h', 55.7, 79.7, 0.7, 3, { deck: 1 }], ['h', 56.2, 69, 0.58, 5, { z: 9.1 }], ['f', 54.2, 25.7, 6, 4.6, { cap: 'flat', base: 2 }], ['m', 52.9, 42.2, 'pole', { yards: [34.9, 5, 39.3, 2] }], ['m', 56.1, 26.2, 'tower', { at: 25.7, r: 1.3, yards: [] }], ['b', 60.5, 67.3, 0.56, 'late', 1, { top: 19.2 }], ['g', 'zw01', 56.1, 0, 26.3], ['g', 'da02', 62.1, 0, 0.4], ['g', 'm45', 65.1, 0, 0.4], ['g', 'm45', 68.2, 0, 0.1], ['o', [52.2], 0.74, 9, 0.6], ['r', [56.6], 0.76], ['w', 93.6, 0.5]],
    guns: [['se152_53t', [83.8, 76.4], 0, [0.1, 3.1]], ['se57t', 71.4, 0, [2.6]], ['se57t', 47.9, 0.62, 0.1], ['se40_70', [56, 37.1], 0.62, 0.1]],
  },
  {
    id: 'palacios', name: 'Palacios', cls: 'Palacios class', nation: 'Peru', type: 'DD', role: 'Missile destroyer', year: 1978, num: '73', dim: [118.9, 13.1, 4.1], t: [2800, 3600], kts: 34, power: '54,000 shp, 2 shafts', crew: 297, range: '3,000 nm at 20 kts',
    air: [['ab212', 1]], blurb: 'A British Daring rebuilt for Peru around eight Exocets, with a plated tower in place of the lattice mast and a helicopter deck built over the stern. Palacios was HMS Diana, and her sister Ferré HMS Decoy.',
    hull: { z: [0, 3.2, 53.7, 3.2, 58.6, 5.5, 80.8, 5.7, 100, 6.8], rake: 3.6, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 0.1, 12.4, 0.72, 2.6, { deck: 1 }], ['p', 5.9, 6], ['h', 12.4, 33, 0.56, 2.6, { r: 1, rail: 2 }], ['h', 33.4, 43.1, 0.5, 3, { rail: 2 }], ['f', 38.2, 13.1, 2.6, 2.6, { base: 3 }], ['m', 27.2, 20.4, 'pole', { yards: [] }], ['m', 39.9, 20.4, 'pole', { yards: [] }], ['g', 'm45', 34.3, 0, 0.3], ['m', 54.3, 35, 'tower', { at: 25.8, r: 1.5, yards: [26.2, 3, 32, 1.6] }], ['g', 'aws1', 55.8, 0, 21.5], ['h', 56.7, 76.7, 0.54, 2.6, { r: 1, rail: 2 }], ['h', 56.9, 69.7, 0.46, 2.7, { z: 8.1 }], ['b', 61.2, 69.7, 0.42, 'slab', 1, { top: 14 }], ['g', 'm45', 62.3, 0, 0.3], ['o', [49.5], 0.8, 8, 1.4], ['v', [44.3], 0.3, 0.3], ['w', 92.5, 0.7]],
    guns: [['uk45_6', [82.3, 73.2, 16.4], 0, [0.2, 0.2, 0.2]], ['exocet1', [22.8, 28.7], 0.4, 0.1, { side: 1, face: 25 }], ['exocet1', [24.8, 30.6], 0.4, 0.1, { side: -1, face: 25 }], ['uk40t', 59, 0.78, 0.1]],
  },
  {
    id: 'gygarcia', name: 'García y García', cls: 'Holland class', nation: 'Peru', type: 'DD', year: 1980, num: '75', dim: [113.1, 11.4, 4.4], t: [2215, 2765], kts: 32, power: '45,000 shp, 2 shafts', crew: 247, range: '4,000 nm at 18 kts',
    blurb: 'Once the Dutch destroyer Holland, sold to Peru in 1978 as the first of eight ships that made the Peruvian destroyer force a Dutch one almost overnight.',
    hull: { z: [0, 2.8, 52, 3, 57.6, 5.6, 80, 5.8, 100, 7.8], rake: 2, stern: 'transom', ports: 1, sd: 0.6 },
    parts: [['h', 7.6, 48, 0.6, 2.6, { rail: 1 }], ['h', 28, 36, 0.42, 3], ['h', 28.4, 31.6, 0.3, 1.6], ['m', 33.6, 22, 'pole', { yards: [17.4, 2.4] }], ['f', 41, 13, 4.4, 3.8, { cap: 'band', rake: 0.6 }], ['h', 56, 79, 0.62, 2.4], ['h', 57, 71, 0.56, 2.2], ['m', 58, 18.4, 'lattice', { at: 18, r: 2, yards: [] }], ['g', 'zw06', 58, 0, 18.4], ['m', 55.4, 28, 'pole', { yards: [26.4, 1.6] }], ['b', 60.6, 70.6, 0.5, 'late', 1, { top: 13.2 }], ['g', 'm45', 62.6, 0, 0.3], ['o', [52], 0.74, 8, 0.5], ['w', 92, 0.6]],
    guns: [['nl120_50t', [84, 15.6], 0, 0.1], ['bofors375q', [73, 76.8], 0, 0.1], ['se40_70', 46.4, 0, 0.1], ['dcrail', 1.6, 0.4]],
  },
  {
    id: 'castilla', name: 'Castilla', cls: 'Friesland class', nation: 'Peru', type: 'DD', year: 1982, num: '71', dim: [116, 11.7, 5.2], t: [2497, 3070], kts: 36, power: '60,000 shp, 2 shafts', crew: 284, range: '4,000 nm at 18 kts',
    blurb: 'The former Dutch Utrecht, one of seven Friesland class destroyers that Peru bought around 1980. Fast, and all gun and rocket launcher, they guarded the cruiser Almirante Grau.',
    hull: { z: [0, 3.2, 58, 3.1, 60, 5.7, 80, 6, 100, 7.4], rake: 2, stern: 'transom', ports: 1, sd: 0.6 },
    parts: [['h', 8.6, 58, 0.64, 2.5, { rail: 1 }], ['h', 28, 37.4, 0.46, 2.6], ['g', 'm45', 30, 0, 0.6], ['m', 35.2, 15, 'lattice', { at: 14.6, r: 2.2, yards: [] }], ['g', 'lw02', 35.2, 0, 15], ['f', 42.4, 15, 5, 4.6, { cap: 'cowl' }], ['h', 57.6, 81, 0.62, 2.6], ['h', 62.4, 72.4, 0.52, 3.6], ['m', 60.4, 20, 'lattice', { at: 19.6, r: 1.9, yards: [] }], ['g', 'da02', 60.4, 0, 20], ['m', 57.2, 31, 'pole', { yards: [26, 3], rake: 0 }], ['b', 63, 70.4, 0.5, 'late', 1, { top: 15 }], ['g', 'm45', 65, 0, 0.6], ['o', [49], 0.72, 7, 0.4], ['w', 92, 0.6]],
    guns: [['nl120_50t', [83.4, 17], 0, 0.1], ['bofors375q', [75.4, 79.4], 0, 0.1], ['se40_70', [47.6, 40, 27], 0.7, 0.1], ['dcrail', 1.4, 0.4]],
  },
  {
    id: 'carvajal', name: 'Carvajal', cls: 'Carvajal class', nation: 'Peru', type: 'DD', role: 'Frigate', year: 1984, num: 'FM-51', dim: [113.2, 12, 3.7], t: [2208, 2500], kts: 35, power: '50,000 shp, 2 shafts', crew: 185, range: '4,350 nm at 16 kts',
    air: [['ab212', 1]], blurb: 'Peru had four Lupos, two built at Riva Trigoso and two in her own yard at Callao. They have a longer flight deck than the Italian ships, a hangar fixed in place, and Otomat missiles that outrange the horizon.',
    hull: { z: [0, 5, 48, 4.8, 49.6, 7, 75, 7.2, 100, 9.6], rake: 5, stern: 'transom', sd: 0.5, sw: 0.4 },
    parts: [['p', 9.4, 6], ['h', 19.6, 30, 0.74, 5], ['h', 30, 48.6, 0.56, 4.4], ['f', 42.6, 15, 6, 4.6, { cap: 'slant', rake: 0.8 }], ['g', 'rtn20', [31.4, 37], 0, 0.4], ['h', 56, 69, 0.62, 5], ['h', 57.6, 67, 0.5, 2.4], ['m', 54.4, 20, 'lattice', { at: 19, r: 1.6, yards: [19.2, 3.6], arms: [23.6, 1.8] }], ['m', 53.8, 31, 'pole', { yards: [28.4, 2] }], ['g', 'ran10', 60.6, 0, 1], ['b', 62, 69, 0.56, 'late', 1, { top: 14.2 }], ['g', 'rtn10', 65, 0, 0.5], ['g', 'ran11', 55.6, 0, 23.6], ['g', 'sclar', 71.6, 0.5, 0.2], ['w', 90, 0.5]],
    guns: [['it127_54', 74.6, 0, 0.1], ['ssparrow', 25.6, 0, 0.1], ['otomat1', [32, 36], 0.76, 0.1, { face: 25 }], ['otomat1', [51.6, 55.4], 0.78, 0.1, { face: 25 }], ['it40t', 45, 0.8, 0.1], ['mk32', 23, 0.88, 0.1]],
  },
  {
    id: 'velarde', name: 'Velarde', cls: 'Velarde class', nation: 'Peru', type: 'PG', role: 'Fast missile boat', year: 1981, num: 'CM-21', dim: [64, 8.4, 2.6], t: [470, 560], kts: 36, power: '22,000 bhp, 4 shafts, diesel', crew: 46, range: '2,500 nm at 16 kts',
    blurb: 'French-built missile corvettes of the PR 72 type, six of them, with four Exocets each and a 76 mm gun. They remain the fastest ships of the Peruvian navy, and lie at Callao within a few hours of the frontier.',
    hull: { z: [0, 2.7, 55.7, 2.9, 72.8, 3.3, 100, 3.8], rake: 3.4, stern: 'transom', form: 'dd', ports: 0, plank: false },
    parts: [['h', 21.7, 24.6, 0.42, 2.5], ['h', 33.9, 42, 0.42, 2.4], ['h', 48.7, 72.8, 0.76, 2.5], ['b', 53.2, 72.8, 0.68, 'late', 1, { top: 7.5 }], ['h', 60.7, 68.9, 0.42, 1.2, { z: 7.5 }], ['m', 57.6, 21.8, 'lattice', { at: 15.7, r: 1.1, yards: [15.6, 1.6] }], ['g', 'drbv51', 57.9, 0, 15.8], ['g', 'castor', 62.5, 0, 1.4], ['m', 21.5, 13, 'pole', { yards: [] }], ['w', 94.3, 0.5]],
    guns: [['us76_62', 78, 0, 0.05], ['it40t', 17.4, 0, 0.05], ['exocet1', 27.5, 0.3, 0.1, { side: 1, face: 50 }], ['exocet1', 30.9, 0.3, 0.1, { side: -1, face: 50 }], ['exocet1', 43.9, 0.3, 0.1, { side: 1, face: 50 }], ['exocet1', 46.8, 0.3, 0.1, { side: -1, face: 50 }], ['us20', 49.9, 0.5, 0.05]],
  },
  {
    id: 'amazonas', name: 'Amazonas', cls: 'Amazonas class', nation: 'Peru', type: 'PG', role: 'River gunboat', year: 1955, num: '11', dim: [46.7, 6.7, 1.3], t: [250, 285], kts: 15, power: '750 bhp, 2 shafts, diesel', crew: 25, range: '4,000 nm at 10 kts',
    blurb: 'Built by Electric Boat in Connecticut for the upper Amazon, after the war with Colombia over Leticia had begun on those rivers. She and her sister Loreto were still at work out of Iquitos half a century later.',
    hull: { z: [0, 1.4, 100, 1.7], rake: 0.4, bow: 'raked', stern: 'round', ports: 0, plank: false, sd: 0.6 },
    parts: [['h', 12.5, 79, 0.78, 2.5, { deck: 1 }], ['h', 30.8, 36.1, 0.3, 1.8], ['f', 48.9, 8.5, 1.7, 1.6, { base: 2.5 }], ['h', 51.1, 53.8, 0.4, 1.6], ['b', 54.4, 63.6, 0.6, 'open', 1, { top: 7.9 }], ['l', [58.4], 0, 0.4], ['m', 51.1, 16.3, 'pole', { yards: [12.8, 1.6] }], ['o', [42], 0.7, 4.4, 0.6]],
    guns: [['us3_50', 86.6, 0, 0.1], ['us3_50', 16.4, 0, 0.1], ['uk40s', [72.1], 0.42, 0.05], ['uk40s', 25.6, 0.42, 0.05], ['us20', 66.2, 0, 0.05]],
  },
];
