import type { Plan } from './shipplan.ts';
import { PLANS_LATIN } from './plans_latin.ts';
import { PLANS_LATIN2 } from './plans_latin2.ts';
import { PLANS_LATIN3 } from './plans_latin3.ts';
import { PLANS_EUROPE2 } from './plans_europe2.ts';

const old = (id: string) => [...PLANS_LATIN, ...PLANS_LATIN2, ...PLANS_LATIN3, ...PLANS_EUROPE2].find((p) => p.id === id)!;
const CERVANTES = old('cervantes'), BALEARES = old('baleares');

/** Spain, Portugal, Chile, Peru, Brazil and Argentina from the ironclads to the 1970s. */
export const PLANS_SOUTH2: Plan[] = [
  {
    id: 'infanta', name: 'Infanta María Teresa', cls: 'Infanta María Teresa class', nation: 'Spain', type: 'CA', role: 'Armoured cruiser', year: 1893, dim: [110.9, 19.9, 6.6], t: [6890, 7190], kts: 20, power: '13,700 ihp, 2 shafts, triple expansion', crew: 484, range: '9,700 nm at 10 kts', arm: [305, 76, 230],
    blurb: 'Three fast ships with a thick but very short belt and wooden decks inside. On 3 July 1898 Admiral Cervera led them out of Santiago in broad daylight; all three were burning on the beach within two hours.',
    hull: { z: [0, 5, 25, 5.2, 25, 8.2, 76.6, 8.2, 76.6, 6.6, 100, 7.1], rake: -0.8, bow: 'ram', stern: 'round', ports: 1, sd: 0.28, plank: true, tumble: 0.05 },
    parts: [['h', 31, 65, 0.3, 0.9], ['f', 49.3, 17.6, 2.8, 2.6], ['f', 58.5, 17.6, 2.8, 2.6], ['m', 27.7, 39, 'fight', { at: 25.6, r: 1.6, yards: [29, 6] }], ['m', 67.9, 39, 'fight', { at: 25.6, r: 1.6, yards: [29.4, 6] }], ['b', 69.4, 74.6, 0.4, 'open', 1, { top: 12.4 }], ['o', [9], 0.9, 8, 0.8], ['o', [34, 40, 58], 0.6, 9, 0.8], ['v', [44.6, 52.6, 62.4], 0.24, 0.6]],
    guns: [['es280_35', [80.6, 21.2], 0, [0.9, 1]], ['kr15_35c', [67.6, 58.4, 48, 38.4, 29.4], 0, -2], ['us57_45', [72, 50, 36], 0.7, 0.1], ['uk47mm', [94, 6], 0.5, 0.1]],
  },
  {
    id: 'pelayo', name: 'Pelayo', cls: 'Pelayo', nation: 'Spain', type: 'BB', role: 'Barbette ship', year: 1888, paint: 'victorian', dim: [105.6, 20.2, 7.5], t: [9745, 9900], kts: 16.7, power: '9,600 ihp, 2 shafts, compound', crew: 520, range: '3,000 nm at 10 kts', arm: [450, 70, 400],
    blurb: 'The only modern battleship Spain owned in 1898, built at La Seyne with four big guns laid out like a diamond. She was sent toward the Philippines that summer and turned back at Suez to guard the coast at home.',
    hull: { z: [0, 5.9, 62.6, 6.1, 62.6, 8.6, 100, 9], rake: -1.4, bow: 'ram', stern: 'round', ports: 2, sd: 0.28, plank: true, tumble: 0.1 },
    parts: [['h', 32, 53, 0.4, 1.8, { deck: 1 }], ['f', 46.6, 17, 3.6, 3.2], ['f', 66.6, 17, 3.4, 3], ['m', 30.8, 43.6, 'fight', { at: 26, r: 1.3, yards: [30, 2] }], ['m', 81.2, 43.6, 'fight', { at: 26, r: 1.3, yards: [30, 2] }], ['b', 54, 61.6, 0.4, 'open', 1, { top: 14 }], ['o', [40, 46], 0.7, 9, 1], ['o', [71.6], 0.6, 10, 1], ['l', [30.8], 0.3, 1], ['v', [50.6, 70.6], 0.26, 0.6]],
    guns: [['es280_35', [88.4, 23.4], 0, [1.2, 1.6]], ['es280_35', 58.4, 0.72, 2.4, { face: 0, arc: 150 }], ['uk47_40c', [70.6, 66.4, 54.2, 49.2, 44.6, 39.8, 34.8], 0, [-3.6, -3.6, -1.2, -1.2, -1.2, -1.2, -1.2]], ['us57_45', [76, 12, 52], 0.7, 0.1], ['uk47mm', [95, 5], 0.5, 0.1]],
  },
  {
    id: 'carlosv', name: 'Emperador Carlos V', cls: 'Emperador Carlos V', nation: 'Spain', type: 'CA', role: 'Armoured cruiser', year: 1898, dim: [115.8, 20.4, 7.6], t: [9090, 9250], kts: 19, power: '15,000 ihp, 2 shafts, triple expansion', crew: 600, range: '12,000 nm at 10 kts', arm: [51, 165, 250],
    blurb: 'A big cruiser that put her weight into speed, coal and a thick deck instead of a belt. She was barely ready for the war of 1898, went as far as Suez with Pelayo, and served on until the 1920s.',
    hull: { z: [0, 5.4, 24, 5.5, 24, 7.1, 75.6, 7.1, 75.6, 5.7, 100, 6.3], rake: -0.8, bow: 'ram', stern: 'round', ports: 1, sd: 0.28, plank: true, tumble: 0.05 },
    parts: [['h', 36, 68, 0.3, 1], ['f', 45.8, 20.2, 2.8, 2.6, { cap: 'band', base: 1 }], ['f', 55.8, 20.2, 2.8, 2.6, { cap: 'band', base: 1 }], ['f', 65, 20.2, 2.8, 2.6, { cap: 'band', base: 1 }], ['m', 29.6, 35.6, 'fight', { at: 15.4, r: 1.5, yards: [24, 6] }], ['m', 69.6, 35.6, 'fight', { at: 15.4, r: 1.5, yards: [24, 6] }], ['b', 71.4, 75, 0.4, 'open', 1, { top: 12 }], ['o', [34.4, 50, 60.4], 0.66, 9, 0.8], ['v', [42, 51, 60.8], 0.24, 0.6]],
    guns: [['es280_35', [79.8, 20], 0, [0.9, 1]], ['kr15_35c', [66, 60, 41.6, 33.6], 0, -1.2], ['fr100_45', [54, 47], 0.84, 0.1], ['us57_45', [72, 38, 28], 0.8, 0.1], ['uk47mm', [94, 6], 0.5, 0.1]],
  },
  {
    id: 'reinaregente', name: 'Reina Regente', cls: 'Reina Regente class', nation: 'Spain', type: 'CL', role: 'Protected cruiser', year: 1888, paint: 'victorian', dim: [96.6, 15.4, 6.2], t: [4725, 5372], kts: 20.4, power: '11,500 ihp, 2 shafts, triple expansion', crew: 440, range: '5,700 nm at 10 kts', arm: [0, 120, 76],
    blurb: 'A Clydebank cruiser with the thickest armoured deck of her day and too much weight high up. She sailed from Tangier into a gale on 9 March 1895 and vanished with all 412 aboard.',
    hull: { z: [0, 3.8, 21, 4, 21, 6.1, 80, 6.1, 80, 4.8, 100, 5.4], rake: -0.6, bow: 'ram', stern: 'round', ports: 1, sd: 0.28, plank: true },
    parts: [['h', 40, 68, 0.32, 1], ['f', 53.3, 16, 3.2, 3], ['f', 64.6, 16, 3.2, 3], ['m', 35.8, 36.6, 'fight', { at: 26.4, r: 1.4, yards: [24.8, 5.6] }], ['m', 69.2, 36.6, 'fight', { at: 26.4, r: 1.4, yards: [24.8, 5.6] }], ['b', 70.4, 74.6, 0.42, 'open', 1, { top: 12.4 }], ['o', [34.6, 47, 59], 0.76, 9, 1], ['v', [49.6, 60.8], 0.26, 0.6]],
    guns: [['ru203_35', [77.8, 25.6], 0.42, 0.1], ['uk47_40p', [43, 53.2, 64.4], 0.9, 0.1], ['us57_45', [88, 14, 38], 0.7, 0.1], ['uk47mm', [95, 8], 0.4, 0.1]],
  },
  {
    ...BALEARES, id: 'canarias53', name: 'Canarias (1953)', year: 1953, t: [10670, 13500], crew: 1022, batch: ['baleares', 'Canarias, refitted', 'The one huge funnel split into two after 1952, with new masts, directors and 40 mm guns.'],
    blurb: 'Sister of Baleares and flagship of the fleet for almost forty years. In 1941 she searched for the men of Bismarck and found only bodies; she paid off in 1975 as the last heavy cruiser of the old kind in Europe.',
    parts: [['h', 20.4, 36.4, 0.44, 2.6, { deck: 1 }], ['h', 29.6, 35, 0.36, 3.4], ['g', 'brrange9', 33.4, 0, 0.8], ['g', 'mk56', 30.8, 0, 0.3], ['m', 35.8, 41, 'pole', { at: 28, r: 0.8, yards: [28, 4] }], ['h', 38, 62, 0.46, 2.2, { deck: 1 }], ['h', 44, 47.2, 0.24, 3.6], ['h', 49.4, 61.6, 0.38, 2.4, { deck: 1 }], ['f', 52, 21.6, 6, 4.6, { cap: 'slant', base: 0.8 }], ['f', 60, 22.4, 6, 4.6, { cap: 'slant', base: 0.8 }], ['m', 64, 40, 'tripod', { at: 28, legs: 3, r: 1, yards: [28, 5] }], ['g', 'sps6', 64, 0, 28.6], ['h', 63.6, 81, 0.46, 2.6, { r: 1 }], ['h', 65.4, 73.6, 0.5, 2.6, { r: 1 }], ['b', 65.8, 71.6, 0.46, 'slab', 3, { top: 23.4 }], ['g', 'brrange9', 68.4, 0, 0.6], ['g', 'mk56', 71, 0, 0.3], ['k', 45.6, 0, 14, -11, 3.8], ['o', [34, 42.4, 50.6], 0.72, 9, 0.5], ['l', [49.8, 62], 0.26, 0.3], ['v', [47.8, 56.2], 0.3, 0.6]],
    guns: [['uk8_50', [84.6, 78, 23.6, 16.8], 0, [0.1, 0.4, 0.4, 0.1]], ['uk4_45s', [65, 56, 46.6, 38.4], 0.84], ['us40s', [62.4, 36.6], 0.5, 0.1], ['de37', [74.4, 30], 0.44]],
  },
  {
    ...CERVANTES, id: 'antequera', name: 'Almirante Antequera', nation: 'Spain', year: 1935, crew: 175, t: [1590, 2160], batch: ['cervantes', 'Second group', 'Larger gun shields, a cap on the fore funnel and a heavier tripod.'],
    blurb: 'Second group of the Churrucas and the backbone of the Republican fleet. Off Cape Palos on 6 March 1938 she and two others closed the Nationalist cruisers in the dark, and Baleares went down with nearly 800 men.',
    guns: [['uk47_45s', [86.6, 79.4, 57.6, 18.4, 11.4], 0, 0.1], ['it76_50', [44], 0], ['ukt3', [26, 38.4], 0, 0.2], ['uk40s', [66], 0.6, 0.1]],
  },
  {
    id: 'oquendo', name: 'Oquendo', cls: 'Oquendo', nation: 'Spain', type: 'DD', year: 1963, num: 'D41', dim: [116.5, 11.1, 3.8], t: [2582, 3005], kts: 32.4, power: '60,000 shp, 2 shafts', crew: 249, range: '5,000 nm at 15 kts',
    blurb: 'Spain\'s first large destroyer after the war was so unstable that a turret had to come off before she could serve. Her two sisters were cut down and rebuilt as Roger de Lauria and Marqués de la Ensenada.',
    hull: { z: [0, 3.1, 62.6, 3, 64.6, 5.3, 100, 6.8], rake: 3.6, stern: 'transom', ports: 2, sd: 0.5, sw: 0.24 },
    parts: [['h', 16.4, 40, 0.5, 2.2], ['h', 29, 31.4, 0.3, 1.6], ['g', 'mk57', 30.2, 0, 0.3], ['h', 42.6, 52, 0.5, 2.2], ['f', 48.4, 12, 3.6, 3, { cap: 'slant', rake: 1.2 }], ['f', 61.4, 13.6, 3.6, 3, { cap: 'slant', rake: 1.2 }], ['h', 65, 79.6, 0.62, 2.6, { r: 1 }], ['m', 66.6, 26, 'lattice', { at: 19.4, r: 1.8, yards: [19.6, 2.4] }], ['g', 'sps5', 66.6, 0, 26.2], ['b', 68.4, 76, 0.52, 'late', 2, { top: 13.4 }], ['g', 'mk37_25', 71, 0, 0.2], ['o', [50.6], 0.8, 7, 0.4], ['v', [55.6], 0.3, 0.4], ['w', 92, 0.4]],
    guns: [['uk47_50t', [84.6, 13.4], 0, 0.1], ['se40_70', [24, 35.6, 44.4], 0, 0.1], ['hedgehog', 78, 0.4, 0.1], ['mk32f', 57, 0.8, 0.1], ['dcrail', 3, 0.5]],
  },
  {
    id: 'audaz', name: 'Rayo', cls: 'Audaz class', nation: 'Spain', type: 'DD', role: 'Anti-submarine destroyer', year: 1961, num: 'D35', dim: [93.9, 9.4, 3], t: [1227, 1548], kts: 31.6, power: '30,800 shp, 2 shafts', crew: 191, range: '3,800 nm at 14 kts',
    blurb: 'Nine slim destroyers from a wartime French design, finished or rebuilt with American guns and radar to hunt submarines. They were known to roll badly.',
    hull: { z: [0, 3, 67.4, 2.8, 69.6, 5, 100, 5.8], rake: 3, stern: 'transom', ports: 1, sd: 0.46, sw: 0.24 },
    parts: [['h', 17.6, 29, 0.5, 2.4], ['h', 29, 38.6, 0.54, 5], ['g', 'mk63', 32, 0, 0.2], ['h', 38.6, 48, 0.5, 2.2], ['f', 49.4, 11, 3, 2.6, { cap: 'flat' }], ['h', 58, 69.4, 0.5, 2.2], ['f', 64.4, 11.4, 3, 2.6, { cap: 'flat' }], ['h', 69.6, 84, 0.58, 2.6, { r: 1 }], ['m', 68.6, 20, 'lattice', { at: 16, r: 1.6, yards: [16.6, 2.4] }], ['g', 'sps5', 68.6, 0, 20.2], ['b', 71.2, 77.6, 0.54, 'late', 1, { top: 11 }], ['g', 'mk63', 74, 0, 0.3], ['o', [53.6, 61.6], 0.8, 6, 0.4], ['w', 91, 0.4]],
    guns: [['us3_50t', [81.6, 21], 0, 0.1], ['se40_70', [13.6, 43], 0, 0.1], ['hedgehog', 86.8, 0.4, 0.1], ['mk32f', 56.6, 0.8, 0.1], ['dcrail', 4, 0.4]],
  },
  {
    id: 'vascodagama', name: 'Vasco da Gama (1903)', cls: 'Vasco da Gama', nation: 'Portugal', type: 'BB', role: 'Coast defence ship', year: 1903, dim: [70.9, 12.2, 5.6], t: [2972, 3030], kts: 15.5, power: '6,000 ihp, 2 shafts, triple expansion', crew: 260, arm: [250, 0, 100],
    blurb: 'An ironclad of 1876 that Orlando cut in half at Leghorn and made ten metres longer. She was flagship of the Portuguese navy, joined in several revolutions at Lisbon and lasted until 1935.',
    hull: { z: [0, 4.7, 60, 4.9, 100, 5.9], rake: -0.6, bow: 'ram', stern: 'round', ports: 1, sd: 0.3, plank: true },
    parts: [['h', 26, 57, 0.36, 0.8, { deck: 1 }], ['f', 40.2, 13.5, 2.7, 2.6], ['f', 50.3, 13.5, 2.7, 2.6], ['m', 22.6, 24.6, 'fight', { at: 11, r: 1.2, yards: [18.6, 3.6] }], ['m', 66.8, 25, 'fight', { at: 11, r: 1.2, yards: [18.6, 3.6] }], ['b', 68.4, 73, 0.5, 'open', 1, { top: 9.2 }], ['o', [31.4, 52.6], 0.72, 8, 0.8], ['v', [44.6, 55], 0.24, 0.5]],
    guns: [['jp203_40', 62.6, 0.8, 0.1, { arc: 150 }], ['uk6_40', 14, 0, 0.1], ['uk47_40p', 86.8, 0, 0.1], ['us57_45', [78, 36], 0.7, 0.1], ['uk47mm', [94, 6], 0.4, 0.1]],
  },
  {
    id: 'albuquerque', name: 'Afonso de Albuquerque', cls: 'Afonso de Albuquerque class', nation: 'Portugal', type: 'PG', role: 'Colonial sloop', year: 1935, dim: [99.6, 13.5, 3.8], t: [1788, 2440], kts: 21, power: '8,000 shp, 2 shafts', crew: 189, range: '10,000 nm at 10 kts',
    blurb: 'A roomy Tyne-built sloop for the empire. On 18 December 1961 she alone faced the Indian frigates Betwa and Beas in Goa harbour, fired some 400 rounds in under an hour and beached herself, on fire.',
    hull: { z: [0, 3.4, 18, 3.4, 18, 5.8, 100, 7], rake: 2.6, stern: 'cruiser', ports: 2, sd: 0.38, plank: true },
    parts: [['h', 21, 56, 0.44, 2.2, { deck: 1 }], ['m', 31, 25, 'tripod', { at: 15, legs: -2, r: 1.2, yards: [20, 3] }], ['f', 49.4, 14.4, 4.4, 3.8, { cap: 'cowl', base: 0.8 }], ['h', 56, 78.4, 0.52, 2.4, { r: 1 }], ['m', 55, 28, 'tripod', { at: 18, legs: 2, r: 1.2, yards: [22, 4] }], ['b', 58, 68.6, 0.56, 'open', 2, { top: 13.8 }], ['g', 'brrange9', 63.4, 0, 0.6], ['l', [59.6], 0.3, 0.3], ['o', [44, 37.4], 0.74, 8, 0.8], ['v', [46, 53], 0.24, 0.5]],
    guns: [['uk47_45s', [83.4, 75.4, 24.6, 12], 0, 0.1], ['uk3ha', 41, 0.44, 0.1], ['uk40s', [53, 34.6], 0.4, 0.1], ['dcrail', 4, 0.5]],
  },
  {
    id: 'pedronunes', name: 'João de Lisboa', cls: 'Pedro Nunes class', nation: 'Portugal', type: 'PG', role: 'Colonial sloop', year: 1937, dim: [71.4, 10, 2.8], t: [1090, 1220], kts: 16.5, power: '2,400 bhp, 2 shafts, diesel', crew: 138, range: '6,000 nm at 13 kts',
    blurb: 'Two diesel sloops built at Lisbon to show the flag from Cape Verde to Macau. They ended their days surveying coasts.',
    hull: { z: [0, 3.5, 14.6, 3.5, 14.6, 5.1, 100, 6.1], rake: 0.8, stern: 'cruiser', ports: 2, sd: 0.4, plank: true },
    parts: [['h', 24.4, 31, 0.44, 2.1], ['m', 28, 25, 'pole', { yards: [16, 2] }], ['h', 45, 78, 0.5, 2.7, { r: 1 }], ['f', 53, 11.4, 3.2, 2.8, { base: 0.2 }], ['m', 61, 26, 'tripod', { at: 16.6, legs: 1.6, r: 0.9, yards: [20, 3] }], ['b', 63.6, 70, 0.52, 'open', 1, { top: 11 }], ['g', 'brrange9', 67, 0, 0.5], ['o', [37.8], 0.8, 8, 0.8], ['l', [74], 0.3, 0.3], ['v', [47.6], 0.26, 0.4]],
    guns: [['uk47_40', [83, 19.6], 0, 0.1], ['uk40s', [75.6, 27], 0.3, 0.1], ['dcrail', 4, 0.5]],
  },
  {
    id: 'huascar', name: 'Huáscar', cls: 'Huáscar', nation: 'Peru', type: 'BB', role: 'Turret ship', year: 1879, paint: 'victorian', dim: [59.4, 10.7, 5.6], t: [1870, 2030], kts: 12.3, power: '1,650 ihp, 1 shaft, simple expansion', crew: 170, arm: [114, 0, 140],
    blurb: 'Under Miguel Grau this one small ship held up the Chilean invasion for five months, ramming the corvette Esmeralda at Iquique. Two Chilean ironclads caught her off Angamos on 8 October 1879 and killed Grau; she is still afloat as a museum.',
    hull: { z: [0, 4.3, 38.6, 4.3, 38.6, 1.9, 90, 1.9, 90, 3.8, 100, 4.1], rake: -1, bow: 'ram', stern: 'round', ports: 1, sd: 0.3, plank: true },
    parts: [['f', 50, 9, 1.9, 1.9], ['h', 41, 47, 0.4, 1.4], ['h', 56.6, 59.4, 0.4, 3.6], ['m', 38.2, 26, 'rig', { r: 5, gaff: 5 }], ['o', [11, 25.4], 0.8, 7, 0.9], ['v', [44.6, 53.6], 0.3, 0.5]],
    guns: [['uk10mlt', 69.4, 0, 0.1], ['uk64c', 33, 0, -1.4], ['uk47mm', [94, 5], 0.4, 0.05]],
  },
  {
    id: 'grau', name: 'Almirante Grau (1907)', cls: 'Almirante Grau class', nation: 'Peru', type: 'CL', role: 'Scout cruiser', year: 1907, dim: [115.8, 12.3, 4.3], t: [3100, 3200], kts: 24.6, power: '14,000 ihp, 2 shafts, triple expansion', crew: 320, range: '3,276 nm at 10 kts', arm: [0, 38, 76],
    blurb: 'Two scouts from Vickers at Barrow, the pride of a navy that had lost everything in 1879. Grau and Coronel Bolognesi served for half a century.',
    hull: { z: [0, 5.1, 27.4, 5, 28.6, 4, 73.4, 4, 75, 5.8, 100, 6.3], rake: -0.2, bow: 'plumb', stern: 'round', ports: 1, sd: 0.34, sw: 0.24, plank: true },
    parts: [['h', 22.4, 27, 0.3, 2.4], ['h', 38, 70, 0.36, 1.6, { deck: 1 }], ['f', 46.4, 13.8, 3, 2.6, { cap: 'band', rake: 0.4 }], ['f', 62.2, 13.8, 3, 2.6, { cap: 'band', rake: 0.4 }], ['m', 32.8, 32, 'pole', { yards: [22, 3], rake: 0.6 }], ['m', 75.2, 32, 'pole', { yards: [21, 3.6], rake: 0.6 }], ['b', 76.6, 80.6, 0.44, 'open', 1, { top: 12.2 }], ['o', [36.6, 47, 58, 68], 0.78, 8, 1], ['v', [41, 52, 57, 66], 0.28, 0.5]],
    guns: [['uk6_50', [85.4, 19.4], 0, 0.1], ['uk12pdr', [71.4, 63, 52.4, 41.6], 0.84, 0.1], ['uk47mm', [90, 9], 0.6, 0.1]],
  },
  {
    id: 'esmeralda96', name: 'Esmeralda (1896)', cls: 'Esmeralda', nation: 'Chile', type: 'CA', role: 'Armoured cruiser', year: 1896, dim: [132.9, 16.2, 6.2], t: [7000, 7500], kts: 22.25, power: '16,000 ihp, 2 shafts, triple expansion', crew: 500, range: '7,680 nm at 10 kts', arm: [152, 51, 115],
    blurb: 'Philip Watts gave Chile the first armoured cruiser to leave the Elswick yard, with sixteen 6-inch guns behind shields. Her money came from selling the older Esmeralda to Japan.',
    hull: { z: [0, 5.6, 20.6, 5.7, 20.6, 7.6, 82, 7.6, 82, 5.9, 100, 6.4], rake: -0.8, bow: 'ram', stern: 'round', ports: 1, sd: 0.26, plank: true },
    parts: [['h', 24.4, 29.6, 0.36, 3], ['h', 33, 68, 0.28, 1], ['f', 46, 17.4, 4.4, 4], ['f', 62.2, 17.4, 4.4, 4], ['m', 26.4, 31, 'fight', { at: 16, r: 1.5, yards: [23.4, 5] }], ['m', 80.4, 31, 'fight', { at: 16, r: 1.5, yards: [23.4, 5] }], ['b', 71, 77.2, 0.42, 'open', 1, { top: 12.6 }], ['o', [35, 42, 54, 60], 0.6, 9, 0.8], ['v', [51, 57, 67.6], 0.26, 0.6]],
    guns: [['uk8_30', [85.8, 16.8], 0, 0.1], ['uk6_40c', [76, 66.6, 61, 55, 49, 43, 37, 25.8], 0, -1.2], ['us57_45', [72, 40, 32], 0.76, 0.1], ['uk47mm', [93, 8], 0.5, 0.1]],
  },
  {
    id: 'ohiggins', name: 'O\'Higgins', cls: 'O\'Higgins', nation: 'Chile', type: 'CA', role: 'Armoured cruiser', year: 1898, dim: [125.5, 19.1, 6.7], t: [8500, 8600], kts: 21.6, power: '16,250 ihp, 2 shafts, triple expansion', crew: 500, range: '4,580 nm at 8 kts', arm: [178, 76, 191],
    blurb: 'Bought for the arms race with Argentina that ended in the treaty of 1902, and flagship of Chile for many years. She was the largest cruiser of South America until the 1920s.',
    hull: { z: [0, 5, 23, 5.1, 23, 7.2, 74, 7.2, 74, 5.3, 100, 6.1], rake: -0.8, bow: 'ram', stern: 'round', ports: 1, sd: 0.26, plank: true },
    parts: [['h', 23.6, 28.4, 0.4, 3.6], ['h', 34, 62, 0.28, 1], ['f', 47.4, 22, 3, 2.8], ['f', 53.4, 22, 3, 2.8], ['f', 59.4, 22, 3, 2.8], ['m', 31.8, 37, 'fight', { at: 15, r: 1.5, yards: [26.4, 5] }], ['m', 66.8, 37, 'fight', { at: 15, r: 1.5, yards: [22, 4.6, 26.4, 5] }], ['b', 68.2, 73.6, 0.42, 'open', 1, { top: 12.6 }], ['o', [38.4, 50, 58], 0.6, 9, 0.8], ['v', [43.8, 50.4, 56.4], 0.26, 0.6]],
    guns: [['no210_44', [78.4, 19.4], 0, 0.2], ['no210_44', 64.4, 0.8, 0.1, { face: 0, arc: 150 }], ['uk6_40c', [70.6, 43.8, 29.4], 0, -3.4], ['uk6_40c', [36.4, 26.4], 0, -1.2], ['uk47_40c', [55, 49.8], 0, -1.2], ['uk47mm', [92, 8], 0.5, 0.1]],
  },
  {
    id: 'blancoencalada', name: 'Blanco Encalada (1894)', cls: 'Blanco Encalada', nation: 'Chile', type: 'CL', role: 'Protected cruiser', year: 1894, dim: [118, 14.2, 5.6], t: [4568, 4630], kts: 22.8, power: '14,600 ihp, 2 shafts, triple expansion', crew: 427, range: '6,000 nm at 10 kts', arm: [0, 102, 152],
    blurb: 'One of the best known Elswick cruisers, a long flush deck with an 8-inch gun at each end and ten 6-inch along the sides. She carried cadets round the world and was broken up only after fifty years.',
    hull: { z: [0, 4.4, 50, 4.9, 100, 6.1], rake: -0.8, bow: 'ram', stern: 'round', ports: 1, sd: 0.26, plank: true },
    parts: [['h', 21.8, 25.4, 0.34, 2.8], ['h', 32, 73, 0.42, 1.9, { deck: 1 }], ['f', 51, 14.5, 3, 2.8], ['f', 61.8, 14.5, 3, 2.8], ['m', 28.2, 30, 'fight', { at: 15.8, r: 1.3, yards: [17.8, 4.6] }], ['m', 77.4, 30, 'fight', { at: 16.6, r: 1.3, yards: [19, 4.6] }], ['b', 69, 73, 0.44, 'open', 1, { top: 11.6 }], ['h', 78.8, 81.6, 0.3, 2.2], ['o', [40, 53, 67], 0.7, 9, 1], ['v', [46.4, 56.6], 0.26, 0.6]],
    guns: [['uk8_30', [84.8, 18.6], 0, 0.1], ['uk6_40', [75.4, 60, 46.4, 36, 26.4], 0.86, 0.1, { arc: 130 }], ['uk12pdr', [66, 41.4, 53], 0.86, 0.1], ['uk47mm', [92, 8], 0.5, 0.1]],
  },
  {
    id: 'zenteno', name: 'Ministro Zenteno', cls: 'Barroso class', nation: 'Chile', type: 'CL', role: 'Protected cruiser', year: 1898, dim: [103.6, 13.3, 5.1], t: [3437, 3600], kts: 20.25, power: '7,500 ihp, 2 shafts, triple expansion', crew: 317, arm: [0, 89, 102],
    blurb: 'Elswick laid down four cruisers of this type as stock. Brazil took one and named her Barroso, the United States bought two in a hurry for the war with Spain, and Chile got this one.',
    hull: { z: [0, 5.1, 60, 5, 100, 5.5], rake: -0.6, bow: 'ram', stern: 'round', ports: 1, sd: 0.28, plank: true },
    parts: [['h', 35, 72, 0.32, 1.4, { deck: 1 }], ['f', 49.2, 14.8, 2.9, 2.8], ['f', 61.7, 14.8, 2.9, 2.8], ['m', 32.8, 31, 'fight', { at: 9.8, r: 1.3, yards: [14.8, 2] }], ['m', 73, 31, 'fight', { at: 9.8, r: 1.3, yards: [19, 3.6] }], ['b', 74.4, 77.6, 0.42, 'open', 1, { top: 10.4 }], ['o', [40.4, 57], 0.72, 9, 1], ['v', [44.6, 54.6, 67], 0.26, 0.6]],
    guns: [['uk6_40', [83, 19.8], 0, 0.1], ['uk6_40', [69.4, 49.4, 28], 0.86, 0.1, { arc: 130 }], ['us57_45', [79, 63.6, 42, 24], 0.8, 0.1], ['uk47mm', [92, 8], 0.5, 0.1]],
  },
  {
    id: 'almlynch', name: 'Almirante Lynch', cls: 'Almirante Lynch class', nation: 'Chile', type: 'PG', role: 'Torpedo gunboat', year: 1890, paint: 'victorian', dim: [72.6, 8.4, 2.5], t: [713, 750], kts: 20.2, power: '4,532 ihp, 2 shafts, triple expansion', crew: 87, range: '2,500 nm at 10 kts',
    blurb: 'On 23 April 1891 Lynch and her sister Condell crept into Caldera Bay and sank the ironclad Blanco Encalada at anchor. No armoured ship had been sunk by a self-propelled torpedo before.',
    hull: { z: [0, 4, 28, 4, 29.4, 2.3, 69.4, 2.3, 71, 4.2, 100, 5], rake: -0.4, bow: 'ram', stern: 'round', ports: 1, sd: 0.38 },
    parts: [['h', 41, 66, 0.4, 1.3], ['f', 49.6, 10.7, 2, 1.9, { rake: 0.6 }], ['f', 61, 10.7, 2, 1.9, { rake: 0.6 }], ['m', 25.4, 20, 'pole', { rake: 1.2, gaff: 1 }], ['m', 71.4, 20, 'pole', { rake: 1.2 }], ['b', 74, 78.6, 0.54, 'open', 1, { top: 8 }], ['o', [44.4, 56], 0.8, 7, 1], ['v', [54.4], 0.24, 0.4]],
    guns: [['uk12pdr', [85, 9.4], 0, 0.1], ['uk12pdr', 81, 0.4, 0.1], ['uk47mm', [24, 66.6], 0.7, 0.1], ['uk18t', 34.6, 0, 0.1]],
  },
  {
    id: 'deodoro', name: 'Marechal Deodoro', cls: 'Marechal Deodoro class', nation: 'Brazil', type: 'BB', role: 'Coast defence ship', year: 1900, dim: [81.5, 14.4, 4.2], t: [3162, 3200], kts: 15, power: '3,400 ihp, 2 shafts, triple expansion', crew: 200, arm: [350, 35, 220],
    blurb: 'Two small French-built turret ships for the coast and the great rivers. Deodoro went to Mexico in 1924 and became Anáhuac; Floriano lasted until 1936.',
    hull: { z: [0, 3, 100, 3.3], rake: -0.6, bow: 'ram', stern: 'round', ports: 1, sd: 0.3 },
    parts: [['h', 26.8, 75.6, 0.72, 3, { deck: 1 }], ['h', 33, 72, 0.36, 0.8], ['f', 56.8, 12.4, 3.4, 3], ['m', 37.6, 29, 'fight', { at: 18.4, r: 1.2, yards: [] }], ['m', 67, 28, 'fight', { at: 18.4, r: 1.2, yards: [20.4, 3.6] }], ['b', 68, 72, 0.46, 'open', 1, { top: 9.6 }], ['o', [38, 50, 61], 0.66, 7, 0.8], ['v', [47, 62.6], 0.24, 0.5]],
    guns: [['uk92_40', [80.4, 18.6], 0, [0.6, 0.1]], ['uk47_40p', [73.4, 29], 0.62, 0.1, { arc: 130 }], ['us57_45', [55, 44], 0.64, 0.1], ['uk18b', 58, 0.6]],
  },
  {
    id: 'independencia', name: 'Independencia', cls: 'Independencia class', nation: 'Argentina', type: 'BB', role: 'Coast defence ship', year: 1893, paint: 'victorian', dim: [70.6, 13.1, 4], t: [2330, 2390], kts: 14.2, power: '2,780 ihp, 2 shafts, triple expansion', crew: 230, range: '3,000 nm at 10 kts', arm: [203, 51, 203],
    blurb: 'Two coast defence ships from Laird for the shallow River Plate, each with a 9.4-inch Krupp gun fore and aft. In the revolt of 1893 Independencia beat the rebel monitor Los Andes at Rosario.',
    hull: { z: [0, 3, 100, 3.3], rake: -0.6, bow: 'ram', stern: 'round', ports: 1, sd: 0.3 },
    parts: [['h', 32, 66, 0.52, 3, { deck: 1 }], ['f', 50.2, 11, 2.8, 2.6], ['m', 61.6, 26, 'fight', { at: 16.4, r: 1.2, yards: [16, 4] }], ['b', 62.6, 66, 0.5, 'open', 1, { top: 9.2 }], ['l', [36], 0, 0.2], ['o', [40, 56], 0.44, 6, 0.8], ['v', [45, 54.6], 0.3, 0.5]],
    guns: [['uk92_40', [72.4, 25.8], 0, 0.1], ['uk47_40p', [56, 43.6], 0.84, 0.1], ['uk47mm', [90, 10], 0.5, 0.1], ['uk47mm', [47, 35], 0.44, 0.1]],
  },
];
