import type { Plan } from './shipplan.ts';

/** Dutch turret rams, coast defence ships and cruisers before 1910. */
export const PLANS_NETHERLANDS: Plan[] = [
  {
    id: 'schorpioen68', name: 'HNLMS Schorpioen', cls: 'Schorpioen class', nation: 'Netherlands', type: 'BB', role: 'Turret ram', year: 1868, paint: 'victorian', dim: [62.5, 11.9, 4.8], t: [2069, 2140], kts: 13, power: '2,225 ihp, 2 shafts, compound', crew: 136, range: '1,000 nm at 10 kts', arm: [152, 0, 280],
    blurb: 'A French-built ram with one turret in a gap of her bulwarks. In 1886 a tug holed her at Den Helder and she sank in harbour; raised, she became a barracks, and still lies at Den Helder as a museum.',
    hull: { z: [0, 3.8, 60.6, 3.7, 60.6, 1.5, 75, 1.5, 75, 3.6, 100, 4], rake: -1.6, bow: 'ram', stern: 'round', sd: 0.4, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 46, 58, 0.36, 0.9], ['f', 50.4, 12.2, 3, 2.6], ['h', 16, 21, 0.4, 1.4], ['b', 54.4, 58, 0.8, 'fly', 1, { top: 8.6 }], ['m', 25.6, 34, 'rig', { r: 8, gaff: 8 }], ['m', 77.4, 34, 'rig', { r: 8, gaff: 7, sprit: 7 }], ['o', [9.6, 34], 0.92, 7, 1.2], ['v', [43.6, 47], 0.24, 0.45]],
    guns: [['uk9mlt', 67.6, 0, 0.1], ['de50_40', [90, 5], 0.6, 0.05]], labels: { main: '9 in Armstrong guns', light: 'Light guns' },
  },
  {
    id: 'evertsen95', name: 'HNLMS Evertsen (1895)', cls: 'Evertsen class, 1894', nation: 'Netherlands', type: 'BB', role: 'Coast defence ship', year: 1895, dim: [86.2, 14.3, 5.2], t: [3464, 3520], kts: 16, power: '4,700 ihp, 2 shafts, triple expansion', crew: 263, range: '2,600 nm at 10 kts', arm: [150, 50, 240],
    blurb: 'Three small armoured ships with two guns side by side in a barbette forward and a third aft. They were built for home waters and kept watch there while the larger ships went out to the Indies.',
    hull: { z: [0, 3.8, 50, 3.8, 50, 6, 100, 6.8], rake: -1.4, bow: 'ram', stern: 'round', sd: 0.4, ports: 1, plank: true, full: 1.9 },
    parts: [['h', 22, 50, 0.6, 2.3, { deck: 1 }], ['f', 44, 19, 3.6, 3, { cap: 'flat' }], ['h', 54, 60, 0.46, 2.4, { r: 1 }], ['b', 54.4, 59.6, 0.6, 'open', 1, { top: 13 }], ['m', 23.6, 30, 'fight', { at: 14.4, r: 1.2, yards: [20, 3] }], ['m', 55, 36, 'fight', { at: 16.6, r: 1.2, yards: [25, 4] }], ['o', [32, 40], 0.7, 8, 1], ['v', [36, 49, 51.6], 0.26, 0.6]],
    guns: [['nl21_35', 69.6, 0.34, 0.2, { b: 'main' }], ['nl21_35', 14, 0, 0.1, { b: 'main' }], ['kr15_35', 46, 0.9, 0.05, { b: 'sec' }], ['uk12pdr', [86, 62, 29], 0.66, 0.1], ['uk18t', 90, 0.4]], labels: { main: '21 cm guns', sec: '15 cm guns' },
  },
  {
    id: 'gelderland00', name: 'HNLMS Gelderland', cls: 'Holland class, 1896', nation: 'Netherlands', type: 'CL', role: 'Protected cruiser', year: 1900, paint: 'white', dim: [94.7, 14.8, 5.4], t: [3970, 4030], kts: 20, power: '10,000 ihp, 2 shafts, triple expansion', crew: 324, range: '4,600 nm at 10 kts', arm: [0, 50, 125],
    blurb: 'In October 1900 Queen Wilhelmina sent Gelderland to fetch President Kruger out of Africa past the whole British navy. As the German flak ship Niobe she was sunk in Finland in 1944 by more than a hundred Soviet aircraft that took her for a battleship.',
    hull: { z: [0, 5.2, 50, 5.2, 100, 6.2], rake: -1.2, bow: 'ram', stern: 'round', sd: 0.38, ports: 2, plank: true, full: 1.7 },
    parts: [['h', 21, 27, 0.4, 2], ['h', 33, 58, 0.36, 1.4], ['f', 39.4, 19.4, 3.2, 2.8, { cap: 'flat' }], ['f', 52.4, 19.4, 3.2, 2.8, { cap: 'flat' }], ['h', 62, 69, 0.44, 2.4, { r: 1 }], ['b', 62.6, 68.6, 0.6, 'open', 1, { top: 12.4 }], ['m', 24, 37, 'pole', { r: 0.6, yards: [19, 6, 26, 4] }], ['m', 61, 38, 'pole', { r: 0.6, yards: [19, 6, 26, 4] }], ['l', [66], 0, 1], ['o', [31, 43.6, 53], 0.74, 9, 1.2], ['v', [29.6, 35.6, 44.6, 48, 57], 0.26, 0.6]],
    guns: [['de15_45', [82, 13], 0, 0.1, { b: 'main' }], ['kr12_35', [72, 47, 26], 0.9, 0.05, { b: 'sec' }], ['uk12pdr', [57, 37], 0.84, 0.05], ['uk18t', 88, 0.4]], labels: { main: '15 cm guns', sec: '12 cm guns' },
  },
  {
    id: 'kregentes02', name: 'HNLMS Koningin Regentes', cls: 'Koningin Regentes class', nation: 'Netherlands', type: 'BB', role: 'Coast defence ship', year: 1902, dim: [96.6, 15.2, 5.8], t: [5002, 5100], kts: 16.5, power: '6,500 ihp, 2 shafts, triple expansion', crew: 340, range: '3,000 nm at 10 kts', arm: [150, 50, 250],
    blurb: 'Three armoured ships for the Indies, a 24 cm turret at each end and 15 cm guns behind plain shields. De Ruyter and Hertog Hendrik were her sisters, and Hendrik was still steaming, with a new shape, in 1940.',
    hull: { z: [0, 5, 100, 5.8], rake: -1, bow: 'ram', stern: 'round', sd: 0.38, ports: 2, plank: true, full: 1.8 },
    parts: [['h', 25, 40, 0.36, 1.4], ['m', 31, 39, 'pole', { at: 17, r: 0.7, yards: [18, 5, 26, 4] }], ['h', 45, 62, 0.36, 1.2], ['f', 57, 17, 3.6, 3.2, { cap: 'flat', rake: 0.2 }], ['h', 64, 72, 0.44, 2, { r: 1 }], ['b', 65.6, 71.6, 0.56, 'open', 1, { top: 10.6 }], ['m', 66, 39, 'pole', { at: 17, r: 0.7, yards: [18, 5, 26, 4] }], ['l', [70.6], 0, 0.6], ['o', [27.6, 41, 52], 0.76, 8.5, 0.8], ['v', [37, 46.6, 50, 62], 0.24, 0.5]],
    guns: [['dk240_43', [78.6, 19.4], 0, 0.3, { b: 'main' }], ['de15_45', [70.6, 34.6], 0.84, 0, { b: 'sec' }], ['uk12pdr', [61, 55, 46.6, 26], 0.84, 0.1], ['uk18t', 89, 0.4]], labels: { main: '24 cm guns', sec: '15 cm guns' },
  },
  {
    id: 'jvheemsk08', name: 'HNLMS Jacob van Heemskerck (1908)', cls: 'Jacob van Heemskerck, 1906', nation: 'Netherlands', type: 'BB', role: 'Coast defence ship', year: 1908, dim: [98, 15.2, 5.7], t: [4920, 5000], kts: 16.5, power: '6,400 ihp, 2 shafts, triple expansion', crew: 340, range: '3,000 nm at 10 kts', arm: [150, 50, 200],
    blurb: 'Tromp with two more 15 cm guns amidships. Scuttled at IJmuiden in May 1940, she was raised by the Germans and turned into the floating flak battery Undine, then came home in 1945 and housed sailors for thirty years.',
    hull: { z: [0, 5, 100, 5.8], rake: -1, bow: 'ram', stern: 'round', sd: 0.38, ports: 2, plank: true, full: 1.8 },
    parts: [['h', 25, 38, 0.36, 1.4], ['m', 30.8, 39, 'fight', { at: 17, r: 0.8, yards: [26, 4] }], ['h', 45, 60, 0.36, 1.2], ['f', 55.6, 15.6, 3.4, 3, { cap: 'flat', rake: 0.2 }], ['h', 63.6, 73, 0.44, 2, { r: 1 }], ['b', 65.6, 71.6, 0.56, 'open', 1, { top: 10.6 }], ['m', 65, 39, 'fight', { at: 17, r: 0.8, yards: [26, 4] }], ['l', [70.6], 0, 0.6], ['o', [28.6, 40, 57.6], 0.7, 8, 0.9], ['o', [11.6], 0.66, 7, 0.8], ['v', [44, 48, 61.6], 0.24, 0.5]],
    guns: [['dk240_43', [78.6, 19.4], 0, 0.3, { b: 'main' }], ['de15_45', [69, 49.6, 34.6], 0.88, 0, { b: 'sec' }], ['uk12pdr', [62, 43.6, 25.4], 0.86, 0.1]], labels: { main: '24 cm guns', sec: '15 cm guns' },
  },
];
