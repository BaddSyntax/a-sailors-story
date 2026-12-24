import type { Plan } from './shipplan.ts';

/* Commonwealth ships since 1945. Measured from recognition drawings. */
const WHITE = { ink: 'white', shadow: 1 } as const;
const ROTHESAY: Plan = {
  id: 'rothesay60', name: 'HMS Rothesay', cls: 'Rothesay class', nation: 'Britain', type: 'DD', role: 'Frigate', year: 1960, dim: [112.8, 12.5, 3.9], t: [2150, 2560], kts: 30, power: '30,000 shp, 2 shafts', crew: 200, range: '4,500 nm at 12 kts',
  batch: ['rothesay60', 'As built', 'Two Limbo mortars, a low quarterdeck, a 40 mm gun aft and no helicopter.'],
  blurb: 'An improved Whitby, as she first went to sea to hunt fast submarines with mortars and homing torpedoes. Six years on she was cut open aft for a Wasp helicopter.',
  num: 'F107', hull: { z: [0, 2.4, 10, 2.4, 13, 4.7, 77, 4.7, 86, 6.9, 100, 7.2], rake: 2.4, stern: 'transom', form: 'dd', ports: 1, plank: false },
  parts: [['h', 24.8, 68.6, 0.84, 2.4, { rail: 2 }], ['h', 29.6, 38.8, 0.44, 2.8, { rail: 2 }], ['g', 'crbf', 31.4, 0, 0.1], ['m', 35.6, 15, 'lattice', { r: 0.9, yards: [13.6, 2] }], ['h', 41.6, 45.6, 0.4, 2.8], ['f', 49.6, 14.4, 4, 3.2, { cap: 'cowl', base: 0.6 }], ['h', 52.6, 68.6, 0.62, 2.5, { deck: 1, rail: 2 }], ['m', 53.8, 29, 'tower', { r: 1.5, at: 20.2, black: 15.6, yards: [20, 4] }], ['g', 't293', 55, 0, 20.4], ['g', 't277q', 58, 0, 13.6], ['m', 58, 13.4, 'lattice', { r: 0.8 }], ['b', 61.6, 68.6, 0.54, 'late', 1, { top: 11.4 }], ['g', 'mk6m', 62.6, 0, 0.1], ['m', 66.4, 19, 'pole', { yards: [] }], ['m', 40, 18.4, 'pole', { yards: [] }], ['o', [49.4], 0.86, 8, 0.6], ['v', [47], 0.5, 0.3], ['w', 89, 0.6]],
  guns: [['uk45_6', 73.6, 0, 0.2], ['uk40s', 27.2, 0, 0.1], ['limbo', [18.6, 14.8], 0, 0.1], ['ukt2', 44, 0.72, 0.1]],
};
const DDH: Plan['parts'] = [['h', 17.6, 37.4, 0.8, 2.4, { deck: 1 }], ['h', 37.4, 52.6, 0.84, 7.3, { deck: 1, rail: 2 }], ['h', 48.6, 52.6, 0.5, 1.2], ['f', 51, 14.8, 3.2, 2.4, { y: 0.45 }], ['m', 48.8, 23.6, 'lattice', { r: 1.1 }], ['h', 52.6, 73.6, 0.94, 4.5, { deck: 1, rail: 2 }], ['h', 56.6, 66, 0.44, 1.4], ['m', 61.6, 30.6, 'tower', { r: 1.8, at: 17, yards: [17.2, 4, 26, 1.4] }], ['g', 'sps10', 60.6, 0, 21.4], ['g', 'sps12', 63.6, 0, 17.4], ['b', 66.4, 73.8, 0.7, 'late', 1, { top: 11.4 }], ['g', 'mk63', 69, 0, 0.2], ['m', 66.6, 21, 'pole', { yards: [] }], ['p', 27, 6.4], ['g', 't199', 3, 0, 0.1], ['o', [44.6], 0.88, 8, 2.4], ['w', 87, 0.6]];
export const PLANS_COMMONWEALTH: Plan[] = [
  ROTHESAY,
  {
    ...ROTHESAY, id: 'otago63', name: 'HMNZS Otago', cls: 'Rothesay class', nation: 'New Zealand', year: 1963, t: [2144, 2557], crew: 240,
    batch: ['rothesay60', 'New Zealand ships', 'Seacat in place of the 40 mm gun from 1963, and no hangar was ever fitted.'],
    blurb: 'Bought on the slip from Britain and kept as built when the British ships were cut up for helicopters. In 1973 she sailed to Mururoa to protest against the French bomb tests.',
    num: 'F111', guns: [['uk45_6', 73.6, 0, 0.2], ['seacat', 27.2, 0, 0.1], ['limbo', [18.6, 14.8], 0, 0.1], ['mk32', 44, 0.72, 0.1], ['uk40s', 59.6, 0.76, 0.1]],
  },
  {
    id: 'derwent64', name: 'HMAS Derwent', cls: 'River class', nation: 'Australia', type: 'DD', role: 'Frigate', year: 1973, dim: [112.8, 12.5, 3.9], t: [2100, 2700], kts: 30, power: '30,000 shp, 2 shafts', crew: 250, range: '4,500 nm at 12 kts',
    batch: ['derwent64', 'First ships', 'Rothesay hulls with a lattice mainmast, Ikara on the low quarterdeck and one Limbo.'],
    blurb: 'A Rothesay built at Melbourne, with a missile of Australian design on her quarterdeck where one mortar would have been. The Dutch radar on her mast looks for aircraft.',
    num: ['49', WHITE], hull: { z: [0, 2.5, 8, 2.5, 11.4, 4.6, 78, 4.7, 87, 7, 100, 7.3], rake: 2.2, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 23.4, 67.4, 0.84, 2.4, { rail: 2 }], ['h', 30, 34.4, 0.44, 2.9, { rail: 2 }], ['g', 'm20', 31.8, 0, 0.1], ['h', 34.8, 41.4, 0.4, 1.8], ['m', 38, 24.4, 'lattice', { r: 1.1, yards: [13.8, 5, 18.4, 2.2] }], ['h', 42, 43.8, 0.4, 3], ['h', 46.6, 53.8, 0.6, 2.8], ['f', 48.6, 15, 4.4, 3.2, { cap: 'cowl' }], ['h', 53, 67.4, 0.7, 1.6, { deck: 1, rail: 2 }], ['m', 54.4, 26.4, 'tower', { r: 1.5, at: 18.8, yards: [18.4, 3.4, 21.4, 2, 26, 3.6] }], ['g', 'lw02', 54.4, 0, 27.2], ['g', 't293', 56.4, 0, 18.6], ['h', 58.4, 61.4, 0.36, 2.2], ['g', 'mrs3', 59.4, 0, 0.1], ['b', 62, 67.4, 0.62, 'slab', 1, { top: 10.8 }], ['m', 29.6, 19.6, 'pole', { yards: [] }], ['m', 61.6, 19.6, 'pole', { yards: [] }], ['o', [48.6], 0.88, 8, 0.6], ['w', 90, 0.6]],
    guns: [['uk45_6', 73.4, 0, 0.2], ['seacat', 25.4, 0, 0.6], ['limbo', 17.8, 0, 0.1], ['ikara', 6.4, -0.2, 0.1]],
  },
  {
    id: 'assiniboine63', name: 'HMCS Assiniboine', cls: 'St Laurent class, helicopter conversion', nation: 'Canada', type: 'DD', role: 'Helicopter destroyer', year: 1963, dim: [111.6, 12.8, 4.2], t: [2263, 2858], kts: 28.5, power: '30,000 shp, 2 shafts', crew: 250, range: '4,570 nm at 12 kts',
    batch: ['stlaurent55', 'Helicopter conversion', 'A hangar and flight deck for a Sea King, the funnel split in two beside it, and one mortar in place of the after gun and the second Limbo.'],
    blurb: 'First of the St Laurents rebuilt to fly a Sea King, and the ship that proved the Beartrap winch in the winter Atlantic. All seven followed her into the yard.',
    num: ['234', WHITE], air: [['sh3', 1]], hull: { z: [0, 2.8, 7.6, 2.8, 8.6, 4.5, 64, 4.2, 80, 5.4, 100, 6.4], rake: 3.6, stern: 'transom', form: 'dd', ports: 1, plank: false, tumble: 0.05 },
    parts: DDH, guns: [['us3_50t', 77.8, 0, 0.2], ['limbo', 13.6, 0, 0.1], ['mk32', 10.8, 0.6, 0.1]], labels: { main: '3-inch guns' },
  },
  {
    id: 'mackenzie62', name: 'HMCS Mackenzie', cls: 'Mackenzie class', nation: 'Canada', type: 'DD', role: 'Destroyer escort', year: 1962, dim: [111.6, 12.8, 4.1], t: [2380, 2890], kts: 28, power: '30,000 shp, 2 shafts', crew: 245, range: '4,750 nm at 14 kts',
    batch: ['gatineau', 'Mackenzie class', 'The Restigouche design as first built: a gun aft and two Limbos, with neither Asroc nor towed sonar.'],
    blurb: 'Four ships built to the Restigouche plans with small comforts added for the North Atlantic. The Pacific fleet trained its officers in them for thirty years.',
    num: ['261', WHITE], hull: { z: [0, 4.8, 66, 4.5, 84, 6, 100, 6.6], rake: 3.6, stern: 'transom', form: 'dd', ports: 1, plank: false, tumble: 0.05 },
    parts: [['h', 26.6, 34, 0.5, 1], ['h', 34, 53, 0.56, 2.2, { rail: 2 }], ['h', 34.6, 37.6, 0.4, 1.8], ['m', 34.8, 17.4, 'tripod', { r: 0.5, legs: 2.2, yards: [] }], ['h', 42.6, 46.8, 0.4, 3], ['f', 50.4, 14.2, 4, 3.4, { rake: 0.6 }], ['h', 52.4, 66.8, 0.94, 4.2, { deck: 1, rail: 2 }], ['h', 66.4, 71.4, 0.62, 3.2, { deck: 1 }], ['m', 61.2, 29.6, 'tower', { r: 1.7, at: 15.4, yards: [17.6, 4, 22, 3] }], ['g', 'sps10', 59.8, 0, 22.4], ['g', 'sps12', 63, 0, 17.8], ['h', 58, 60, 0.44, 3.6], ['g', 'mk63', 65, 0, 0.6], ['b', 66.2, 71.4, 0.62, 'late', 1, { top: 12 }], ['o', [46.6], 0.86, 8, 2.2], ['r', [55], 0.6], ['w', 86, 0.6]],
    guns: [['uk3_70', 76.6, 0, 0.2], ['us3_50t', 30.6, 0, 0.1], ['limbo', [18, 13], 0, 0.1], ['mk32', 24, 0.6, 0.1]], labels: { main: '3-inch guns' },
  },
  {
    id: 'protecteur69', name: 'HMCS Protecteur', cls: 'Protecteur class', nation: 'Canada', type: 'AK', role: 'Replenishment ship', year: 1970, dim: [172, 23.2, 9.1], t: [8380, 24700], kts: 21, power: '21,000 shp, 1 shaft', crew: 290, range: '7,500 nm at 11.5 kts',
    blurb: 'Fuel, food, shells and three Sea Kings for a Canadian group at sea. She served in the Gulf in 1991, when Phalanx guns and an old 3-inch mounting were bolted on in a fortnight.',
    num: ['509', WHITE], air: [['sh3', 3]], hull: { z: [0, 6.2, 72, 6.4, 90, 7, 100, 7.8], rake: 5, stern: 'transom', form: 'cr', ports: 1, plank: false },
    parts: [['h', 18, 43, 0.84, 5.6, { rail: 2 }], ['h', 20.6, 31, 0.5, 1], ['f', 28.4, 20, 7, 4.6, { rake: 1.4, cap: 'slant', base: 0.4 }], ['m', 35.4, 31.6, 'tower', { r: 0.8, at: 30 }], ['g', 'sps12', 35.4, 0, 31], ['k', 19, 0.5, 5, 5], ['y', 47, 19.4, 19, 6, 1], ['y', 61, 15.6, 14.4, 5, -1], ['y', 69.6, 19.4, 19, 6, -1], ['h', 50, 58, 0.4, 1.4], ['h', 72.2, 82.8, 0.86, 7.4, { deck: 1, rail: 2 }], ['b', 73.4, 82.6, 0.84, 'late', 1, { top: 16.6 }], ['m', 73.6, 31, 'lattice', { r: 1.2, at: 28, yards: [28, 2.6, 21, 2.4] }], ['g', 'sps10', 74.8, 0, 28.2], ['m', 81.6, 26.6, 'pole', { yards: [] }], ['o', [22.6], 0.86, 9, 2.4], ['o', [39.6], 0.86, 8, 2.4], ['p', 8.6, 9], ['h', 84, 86.4, 0.4, 1.4], ['w', 91, 0.7]],
    guns: [['us3_50t', 95.4, 0, 0.2]], labels: { main: '3-inch guns' },
  },
  {
    id: 'nigeria65', name: 'NNS Nigeria', cls: 'Nigeria', nation: 'Nigeria', type: 'DD', role: 'Frigate', year: 1965, dim: [109.8, 11.3, 3.5], t: [1724, 2000], kts: 26, power: '16,000 bhp, 2 shafts, diesel', crew: 216, range: '3,500 nm at 15 kts',
    blurb: 'Built in the Netherlands as flagship for a navy seven years old. She blockaded the coast of Biafra and shelled Bonny in the civil war, and was later renamed Obuma.',
    num: 'F87', hull: { z: [0, 3.8, 40, 3.8, 74, 5, 100, 7], rake: 4, stern: 'transom', form: 'dd', ports: 1, plank: false },
    parts: [['h', 4.4, 27, 0.8, 3.6, { deck: 1 }], ['h', 27, 65.6, 0.86, 2.3, { deck: 1, rail: 2 }], ['h', 34, 56, 0.66, 2.4, { rail: 2 }], ['h', 34.2, 40.6, 0.5, 2.3, { rail: 2 }], ['m', 38.2, 18, 'tripod', { r: 0.5, legs: 2.4, yards: [17.4, 1.6] }], ['f', 45.4, 14.8, 6, 3.4, { cap: 'cowl', base: 0.6 }], ['h', 50.6, 65.6, 0.66, 4.8, { deck: 1, rail: 2 }], ['h', 65.6, 74.2, 0.6, 2, { deck: 1, rail: 2 }], ['b', 56, 65.8, 0.58, 'late', 1, { top: 14 }], ['m', 56, 28.6, 'lattice', { r: 1.3, at: 21.6, yards: [21.6, 3, 18.4, 2.6] }], ['g', 'aws1', 56.4, 0, 21.8], ['g', 't978', 58.2, 0, 18.6], ['g', 'mk63', 61.2, 0, 0.2], ['o', [46], 0.72, 8, 0.6], ['o', [37], 0.9, 7, 1.6], ['p', 12, 5.6], ['w', 88, 0.6]],
    guns: [['uk4_45m', 80.6, 0, 0.1], ['uk40s', [69.6], 0.3, 0.1], ['uk40s', 31, 0.5, 0.1], ['squid', 25.4, 0, 0.2]], labels: { main: '4-inch guns' },
  },
  {
    id: 'dorina72', name: 'NNS Dorina', cls: 'Dorina class', nation: 'Nigeria', type: 'PG', role: 'Corvette', year: 1972, dim: [61.6, 9.5, 2.8], t: [500, 650], kts: 22, power: '8,000 bhp, 2 shafts, diesel', crew: 67, range: '3,500 nm at 14 kts',
    blurb: 'A pair of small corvettes from Portsmouth, with a proper twin 4-inch gun on a hull of 650 tons. Otobo, her sister, was rebuilt as a patrol ship in the 1980s.',
    num: 'F81', hull: { z: [0, 2.2, 40, 2.5, 44, 4, 64, 4, 100, 5], rake: 4.6, stern: 'transom', ports: 1, plank: false },
    parts: [['h', 11.8, 44, 0.7, 2.3, { rail: 2 }], ['m', 26, 8, 'lattice', { r: 0.8 }], ['g', 'aws1', 26, 0, 8.2], ['h', 30, 43.8, 0.5, 1.6], ['f', 41.6, 8.4, 3.6, 2.2, { cap: 'cowl' }], ['h', 45.6, 64.6, 0.8, 2.3, { deck: 1, rail: 2 }], ['m', 47, 13.6, 'tower', { r: 0.9, at: 11.4, yards: [11.2, 1.6] }], ['g', 'm20', 47, 0, 11.6], ['b', 56, 64.8, 0.66, 'late', 1, { top: 9 }], ['m', 57.4, 13.8, 'pole', { yards: [] }], ['o', [35], 0.8, 5, 0.4], ['w', 82, 0.4]],
    guns: [['uk4_45m', 70, 0, 0.1], ['uk40s', 19.4, 0, 0.1], ['uk40s', 7, 0, 0.1], ['us20', 53, 0.7, 0.1]], labels: { main: '4-inch guns' },
  },
  {
    id: 'stalwart68', name: 'HMAS Stalwart', cls: 'Stalwart', nation: 'Australia', type: 'AK', role: 'Destroyer tender', year: 1968, dim: [157.1, 20.6, 6.9], t: [10000, 15500], kts: 20, power: '14,400 bhp, 2 shafts, diesel', crew: 396, range: '12,000 nm at 12 kts',
    blurb: 'A floating workshop with foundry, laundry, missile shop and a berth for a helicopter, the largest warship built in Australia until then. She became flagship of the fleet in the 1980s.',
    num: ['215', WHITE], hull: { z: [0, 7.2, 14.6, 7.2, 14.6, 9.6, 63.6, 9.6, 63.6, 6, 84, 7.4, 89, 9.6, 100, 10.6], rake: 7, stern: 'cruiser', form: 'cr', ports: 2, plank: false },
    parts: [['h', 15, 26, 0.84, 2.6, { rail: 2 }], ['h', 26, 50.4, 0.6, 5, { rail: 2 }], ['f', 33.2, 21.4, 8.4, 5, { rake: 0.6, cap: 'slant' }], ['h', 50.4, 63.4, 0.9, 5.8, { rail: 2 }], ['b', 52, 59.6, 0.72, 'late', 1, { top: 20.4 }], ['m', 53.8, 28.6, 'tower', { r: 1.1, at: 25.4, yards: [25.6, 5] }], ['g', 't978', 53.8, 0, 25.8], ['m', 29, 24.6, 'pole', { yards: [] }], ['k', 17.2, 0.5, 5.4, 11], ['k', 45.6, 0.5, 3, -11], ['h', 73.8, 76, 0.24, 2], ['k', 74.8, 0, 4, 9], ['h', 86, 90.4, 0.4, 2], ['o', [29.6, 37.6, 47.6], 0.8, 9, 1.6], ['p', 6.8, 8.6], ['w', 94, 0.7]],
    guns: [['uk40t', 88.4, 0, 0.1], ['uk40t', 19.4, 0, 0.1]], labels: { main: '40 mm guns' },
  },
];
