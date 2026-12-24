import type { Plan } from './shipplan.ts';

/** Austro-Hungarian ships before the dreadnoughts. */
export const PLANS_AHUNGARY: Plan[] = [
  {
    id: 'erzkarl', name: 'SMS Erzherzog Karl', cls: 'Erzherzog Karl class', nation: 'Austria-Hungary', type: 'BB', role: 'Pre-dreadnought', year: 1906, dim: [126.2, 21.8, 7.5], t: [10472, 11400], kts: 20.5, power: '18,000 ihp, 2 shafts, triple expansion', crew: 700, range: '4,000 nm at 10 kts', arm: [210, 55, 240, 0.08],
    blurb: 'Three compact battleships limited by the docks at Pola, with a heavy second battery in electric turrets. In 1918 the division came to Cattaro to put down the mutiny there, and the threat was enough.',
    hull: { z: [0, 6.2, 50, 5.8, 100, 6.4], rake: -1, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 2 },
    parts: [['h', 27.4, 75.6, 0.72, 3, { deck: 1 }], ['h', 27.6, 31.6, 0.5, 2.6, { r: 1 }], ['l', [29], 0.26, 0.3], ['h', 42.4, 65, 0.36, 1], ['m', 33.6, 37.6, 'pole', { at: 20, r: 0.8, yards: [26.6, 6] }], ['f', 46.4, 21.4, 4, 3.6, { cap: 'flat', base: 1 }], ['f', 54.3, 21.4, 4, 3.6, { cap: 'flat', base: 1 }], ['f', 62.2, 21.4, 4, 3.6, { cap: 'flat', base: 1 }], ['h', 68.6, 75, 0.44, 2.4, { r: 1 }], ['b', 69.4, 74.4, 0.4, 'open', 1, { top: 14.4 }], ['m', 70.2, 37.6, 'pole', { at: 20, r: 0.8, yards: [26.6, 6] }], ['g', 'brrange9', 73, 0, 0.6], ['k', 50.4, 0.4, 6, 8, 0.35], ['o', [38, 57.6], 0.44, 10, 0.5], ['l', [66.4], 0.2, 1], ['v', [42, 50.4, 58.3], 0.24, 0.6], ['n', 14, 84]],
    guns: [['ah240_45t', [79.6, 22.2], 0, 0.4], ['it190_45t', [66, 36], 0.86, 0.3], ['de21_40c', [57, 46], 0, 0], ['ah66_50', [71.6, 41, 32.6], 0.5, 0.1], ['ah66_50', [87, 13], 0.44, 0.1]], labels: { sec: '19 cm guns', light: '7 cm guns' },
  },
  {
    id: 'habsburg', name: 'SMS Habsburg', cls: 'Habsburg class', nation: 'Austria-Hungary', type: 'BB', role: 'Pre-dreadnought', year: 1902, dim: [114.6, 19.9, 7.5], t: [8232, 8823], kts: 19.6, power: '15,063 ihp, 2 shafts, triple expansion', crew: 638, range: '3,600 nm at 10 kts', arm: [220, 40, 280, 0.08],
    blurb: 'The first seagoing battleships of the monarchy since the old Tegetthoff, and among the smallest anywhere. Their tall sides were so top-heavy that two of the three lost a whole deck of superstructure before the war.',
    hull: { z: [0, 5.6, 50, 5.4, 100, 6.4], rake: -1, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 1.8 },
    parts: [['h', 28, 74.6, 0.8, 3.2, { deck: 1 }], ['h', 31.6, 38.4, 0.44, 2.2, { r: 1, deck: 1 }], ['m', 34.2, 39, 'fight', { at: 18, r: 0.9, yards: [26.6, 6] }], ['h', 42, 64, 0.36, 1.2], ['f', 47.4, 21.6, 3.6, 3.4, { cap: 'flat', base: 1.4, side: 0 }], ['f', 59.4, 21.6, 3.6, 3.4, { cap: 'flat', base: 1.4 }], ['h', 65.4, 73, 0.46, 2.2, { r: 1 }], ['b', 66, 72.4, 0.42, 'open', 1, { top: 14 }], ['m', 68, 39, 'fight', { at: 18, r: 0.9, yards: [26.6, 6] }], ['g', 'brrange9', 71, 0, 0.6], ['k', 53.4, 0.3, 6, 8, 0.4], ['o', [44.6, 53.4, 60.6], 0.6, 9, 0.5], ['l', [32.8], 0.16, 0.4], ['v', [43.4, 51.6, 55.4, 62.8], 0.22, 0.6], ['n', 14, 86]],
    guns: [['de24_40t', 78.4, 0, 0.4], ['dk240_43', 23.4, 0, 0.4], ['de15_45c', [64.6, 51.4, 38], 0, 0], ['de15_45c', [64.6, 51.4, 38], 0, -2.6], ['ah66_50', [70, 57, 45, 30], 0.68, 0.1], ['ah66_50', [88, 12], 0.42, 0.1]], labels: { light: '7 cm guns' },
  },
  {
    id: 'wien98', name: 'SMS Wien', cls: 'Monarch class', nation: 'Austria-Hungary', type: 'BB', role: 'Coast defence ship', year: 1898, dim: [99.2, 17, 6.4], t: [5547, 5878], kts: 17.5, power: '8,500 ihp, 2 shafts, triple expansion', crew: 426, range: '3,500 nm at 9 kts', arm: [250, 40, 250, 0.08],
    blurb: 'Called coast defence ships so that parliament would pay for them. On the night of 9 December 1917 Luigi Rizzo cut his motor boat through the booms of Trieste harbour and sank Wien with two torpedoes.',
    hull: { z: [0, 3.4, 50, 3.3, 100, 4.6], rake: -1.4, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.9 },
    parts: [['h', 27.6, 71, 0.76, 3.1, { deck: 1 }], ['h', 28.6, 33.4, 0.5, 2.2], ['m', 27.2, 21, 'pole', { r: 0.3 }], ['h', 50.6, 59.6, 0.36, 1], ['f', 55, 15.6, 5.4, 4.6, { cap: 'flat', base: 0.8 }], ['h', 64, 70, 0.6, 2.4, { r: 1 }], ['b', 64.4, 69.6, 0.7, 'open', 1, { top: 11 }], ['m', 67, 28, 'fight', { at: 14.4, r: 1, yards: [21.6, 6.6] }], ['g', 'brrange9', 69, 0.3, 0.5], ['o', [40.6, 46.6, 56], 0.6, 9, 0.8], ['l', [29.6, 32.6], 0.3, 0.3], ['v', [37, 48.6, 61.8], 0.26, 0.7], ['n', 14, 86]],
    guns: [['de24_40t', [76.4, 22.6], 0, 0.3], ['de15_45c', [60, 49, 38], 0, 0], ['uk47mm', [66, 30], 0.6, 0.1], ['uk47mm', [82, 17], 0.5, 0.1]], labels: { light: '47 mm guns' },
  },
  {
    id: 'mtheresia', name: 'SMS Kaiserin und Königin Maria Theresia', cls: 'Maria Theresia', nation: 'Austria-Hungary', type: 'CA', role: 'Armoured cruiser', year: 1895, dim: [113.7, 16.3, 6.8], t: [5330, 6026], kts: 19.3, power: '9,755 ihp, 2 shafts, triple expansion', crew: 475, range: '3,500 nm at 10 kts', arm: [100, 57, 100],
    blurb: 'An enlarged torpedo ram cruiser that became the first Austro-Hungarian armoured cruiser. In 1898 American lookouts off Santiago took her for a Spaniard and she was nearly fired on.',
    hull: { z: [0, 4, 100, 4.6], rake: -2, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.7 },
    parts: [['h', 27.6, 74, 0.66, 3.2, { deck: 1 }], ['h', 29.4, 38, 0.4, 2.2, { r: 1 }], ['m', 33.6, 39, 'fight', { at: 20.4, r: 1.2, yards: [] }], ['h', 47.4, 64.6, 0.34, 1.2], ['f', 51, 15.2, 3.6, 3.2, { cap: 'flat' }], ['f', 61.2, 15.2, 3.6, 3.2, { cap: 'flat' }], ['h', 66.4, 72.4, 0.44, 2.2, { r: 1 }], ['b', 66.6, 72, 0.4, 'open', 1, { top: 12.8 }], ['m', 69, 39, 'fight', { at: 20.4, r: 1.2, yards: [25.6, 5] }], ['o', [42, 56], 0.54, 9, 0.6], ['l', [31], 0.24, 0.4], ['v', [45.6, 56.2, 64], 0.2, 0.6], ['n', 12, 88]],
    guns: [['dk240_43', [78, 24], 0, 0.3], ['de15_45c', [72, 57, 45, 30], 0, 0], ['uk47mm', [69, 52, 34], 0.5, 0.1], ['uk47mm', [90, 9], 0.44, 0.1]], labels: { light: '47 mm guns' },
  },
  {
    id: 'kfjoseph', name: 'SMS Kaiserin Elisabeth', cls: 'Kaiser Franz Joseph I class', nation: 'Austria-Hungary', type: 'CL', role: 'Protected cruiser', year: 1892, dim: [103.7, 14.8, 5.7], t: [3967, 4494], kts: 19, power: '8,450 ihp, 2 shafts, triple expansion', crew: 367, range: '3,500 nm at 10 kts', arm: [0, 57, 90],
    blurb: 'A ram cruiser with two 24 cm guns. Caught at Tsingtau in August 1914, Kaiserin Elisabeth fought beside the German garrison against Japan and was sunk by her own crew when the ammunition ran out.',
    hull: { z: [0, 4.7, 60, 4.6, 100, 5.6], rake: -2, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.6 },
    parts: [['h', 22.6, 34.4, 0.64, 2.8, { deck: 1 }], ['h', 34.4, 66, 0.34, 1.2], ['f', 51, 15, 3.4, 3, { cap: 'flat' }], ['f', 61.4, 15, 3.4, 3, { cap: 'flat' }], ['h', 66, 79, 0.64, 2.8, { deck: 1 }], ['h', 69.4, 77.4, 0.4, 1.8, { r: 1 }], ['b', 73.4, 77.4, 0.44, 'open', 1, { top: 11.6 }], ['m', 29.6, 35.6, 'pole', { at: 21.6, r: 0.8, yards: [] }], ['m', 72.4, 35.6, 'pole', { at: 21.6, r: 0.8, yards: [21.4, 5] }], ['o', [40, 57], 0.6, 9, 1.6], ['l', [24], 0, 0.4], ['v', [46.6, 64.6], 0.2, 0.8], ['n', 14, 86]],
    guns: [['dk240_43', [82.4, 18.8], 0, 0.3], ['de15_45', [70, 50.6, 31.4], 0.9, 0], ['uk47mm', [88, 11], 0.5, 0.1], ['uk47mm', [57, 45], 0.8, 0.1]], labels: { light: '47 mm guns' },
  },
  {
    id: 'rudolf', name: 'SMS Kronprinz Erzherzog Rudolf', cls: 'Kronprinz Erzherzog Rudolf', nation: 'Austria-Hungary', type: 'BB', role: 'Barbette ship', year: 1889, dim: [97.6, 19.3, 7.4], t: [6829, 6829], kts: 15.5, power: '6,000 ihp, 2 shafts, triple expansion', crew: 450, range: '2,500 nm at 10 kts', arm: [305, 70, 254, 0.06],
    blurb: 'A barbette ship in the French manner, two guns side by side at the front and one behind, obsolete a year or two after she was finished. As guard ship at Cattaro she joined the mutiny of February 1918 and was hit by the shore batteries.',
    hull: { z: [0, 5.2, 62, 5.2, 62, 6.8, 100, 6.8], rake: -2, bow: 'ram', stern: 'round', sd: 0.4, ports: 2, plank: true, full: 1.9 },
    parts: [['h', 29, 38, 0.3, 2], ['l', [33], 0, 0.4], ['h', 46.6, 61.6, 0.42, 2.6, { deck: 1 }], ['f', 51.6, 17.4, 3.2, 3.2, { cap: 'flat' }], ['f', 58.8, 17.4, 3.2, 3.2, { cap: 'flat' }], ['m', 44.6, 40, 'fight', { at: 28, r: 0.9, yards: [26, 5.4] }], ['h', 63.4, 72.6, 0.3, 2], ['b', 64, 70.6, 0.4, 'open', 1, { top: 11.8 }], ['o', [40, 55.4], 0.6, 9, 0.8], ['v', [43, 48.4, 74.4], 0.2, 0.6], ['n', 14, 84]],
    guns: [['ru305_30', 69.4, 0.68, 0.3], ['ru305_30', 24.8, 0, 0.8], ['kr12_35', [57, 44], 0.88, 0], ['kr12_35', 82, 0.62, 0.1], ['uk47mm', [34, 16], 0.8, 0.1]], labels: { main: '30.5 cm guns', light: '47 mm guns' },
  },
  {
    id: 'tegett81', name: 'SMS Tegetthoff', cls: 'Tegetthoff', nation: 'Austria-Hungary', type: 'BB', role: 'Centre battery ironclad', year: 1881, dim: [92.5, 21.8, 7.6], t: [7431, 7431], kts: 14, power: '6,706 ihp, 1 shaft, compound', crew: 525, range: '3,300 nm at 10 kts', arm: [356, 0, 300, 0.05],
    blurb: 'Six heavy guns in one great armoured battery amidships, shaped so that four of them could fire nearly straight ahead. For a quarter of a century she was the largest ship the monarchy had.',
    hull: { z: [0, 5.8, 100, 5.9], rake: -2.4, bow: 'ram', stern: 'round', sd: 0.4, ports: 2, plank: true, full: 1.9 },
    parts: [['h', 42, 64, 0.4, 0.8], ['h', 65, 70, 0.5, 2.2, { r: 1 }], ['h', 7, 16, 0.4, 1.6], ['f', 46.6, 15, 3, 3, { cap: 'flat' }], ['f', 57.6, 15, 3, 3, { cap: 'flat' }], ['m', 14.8, 34, 'rig', { r: 6, gaff: 10 }], ['m', 36, 38, 'rig', { r: 9 }], ['m', 82.4, 38, 'rig', { r: 12 }], ['o', [25, 52], 0.72, 9, 0.8], ['v', [40, 52, 62], 0.24, 0.6]],
    guns: [['uk12mlc', [61, 51.6, 42.4], 0, -2.4], ['de88_45', [90, 74, 30, 9], 0.8, 0.1]], labels: { main: '28 cm guns', sec: '9 cm guns', light: '9 cm guns' },
  },
  {
    id: 'tatra', name: 'SMS Balaton', cls: 'Tátra class', nation: 'Austria-Hungary', type: 'DD', batch: ['tatra', 'Tátra class, 1913', 'Six ships with two 10 cm guns and two pairs of torpedo tubes.'], year: 1913, dim: [83.5, 7.8, 3], t: [850, 1000], kts: 32.6, power: '20,640 shp, 2 shafts', crew: 105, range: '1,600 nm at 12 kts',
    blurb: 'Hungarian-built turbine destroyers that raced out of Cattaro with the Novaras. Balaton and Csepel fought Allied cruisers off Durazzo in December 1915, when two sisters ran on mines.',
    hull: { z: [0, 2.5, 74.5, 2.6, 74.5, 4.6, 100, 5.2], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
    parts: [['t', 22, 0, 1.6, 2.2], ['l', [22], 0, 0.1], ['h', 37, 41.6, 0.3, 1.9], ['l', [38.6], 0, 0.3], ['h', 41.6, 73.6, 0.26, 0.8], ['f', 43.4, 9.6, 2.6, 2, { cap: 'flat', rake: 0.4 }], ['f', 51.2, 9.6, 3.4, 2, { cap: 'flat', rake: 0.4 }], ['f', 62.4, 9.6, 3.4, 2, { cap: 'flat', rake: 0.4 }], ['f', 70.8, 9.6, 2.6, 2, { cap: 'flat', rake: 0.4 }], ['b', 75.4, 80.6, 0.66, 'fly', 1, { top: 8 }], ['m', 74.6, 23, 'pole', { rake: 1, yards: [16, 2] }], ['m', 24.4, 15, 'pole', { rake: 0.8 }], ['o', [54.8, 73], 0.76, 5, 0.3], ['v', [47.4, 57, 66.6], 0.24, 0.4]],
    guns: [['ah100_50', 87, 0, 0.1], ['ah100_50', 10.6, 0, 0.1], ['ah66_50', [59, 45, 26], 0.8, 0.1], ['it450t', [31, 16.6], 0, 0.2]],
  },
];
PLANS_AHUNGARY.push({
  ...PLANS_AHUNGARY[7], id: 'dukla', name: 'SMS Dukla', cls: 'Ersatz Triglav class', batch: ['tatra', 'Ersatz Triglav, 1917', 'Four war replacements, two metres longer, with 7 cm guns that could also fire at aircraft.'], year: 1917, dim: [85.4, 7.8, 3], t: [880, 1045], crew: 114,
  blurb: 'Replacements for the ships lost off Durazzo. They reached the fleet when the coal was nearly gone, took part in the last raids on the Otranto barrage, and served Italy and France until 1939.',
  guns: [['ah100_50', 87, 0, 0.1], ['ah100_50', 10.6, 0, 0.1], ['ah66_50', [59, 45], 0.8, 0.1], ['ah66_50', 5.4, 0, 0.1], ['ah66_50', 35, 0, 0.1], ['it450t', [29.6, 16.6], 0, 0.2]],
}, {
  id: 'huszar', name: 'SMS Ulan', cls: 'Huszár class', nation: 'Austria-Hungary', type: 'DD', batch: ['huszar', 'Huszár class', 'Twelve ships with single torpedo tubes and mostly 47 mm guns at first.'], year: 1906, dim: [68.4, 6.3, 1.9], t: [389, 414], kts: 28.4, power: '6,000 ihp, 2 shafts, triple expansion', crew: 70, range: '500 nm at 28 kts',
  blurb: 'Yarrow boats built at home from bought plans. On 16 August 1914 the whole French fleet caught Ulan and the cruiser Zenta blockading Montenegro; Zenta turned to fight and Ulan got away.',
  hull: { z: [0, 1.7, 40, 1.9, 77, 2, 81, 3.2, 100, 2.9], rake: 0, bow: 'plumb', stern: 'round', sd: 0.42, sw: 0.24, ports: 1 },
  parts: [['h', 42, 64, 0.34, 1.1], ['f', 43.6, 8, 1.5, 1.4, { cap: 'flat', rake: 0.1 }], ['f', 53.6, 8, 1.5, 1.4, { cap: 'flat', rake: 0.1 }], ['f', 58.8, 8, 1.5, 1.4, { cap: 'flat', rake: 0.1 }], ['f', 62, 8, 1.5, 1.4, { cap: 'flat', rake: 0.1 }], ['b', 67.6, 73.6, 0.62, 'fly', 1, { top: 5.4 }], ['m', 67, 20.6, 'pole', { rake: 1.4, yards: [12, 1.4] }], ['h', 82.6, 86.6, 0.4, 1.1, { r: 2 }], ['o', [48.8], 0.72, 5, 0.3], ['v', [47, 56.2, 65.4], 0.24, 0.35]],
  guns: [['ah66_50', 84.6, 0, 0.1], ['ah66_50', [56, 40], 0.8, 0.1], ['ah66_50', 16.6, 0, 0.1], ['ah66_50', 23.6, 0, 0.1], ['uk18s', [33, 77], 0, 0.1]],
}, {
  id: 'kaiman', name: 'Tb 52 T', cls: 'Kaiman class', nation: 'Austria-Hungary', type: 'PT', role: 'Torpedo boat', year: 1907, dim: [56.9, 5.4, 1.5], t: [200, 210], kts: 26.2, power: '3,000 ihp, 1 shaft, triple expansion', crew: 38, range: '500 nm at 20 kts',
  blurb: 'Two dozen seagoing torpedo boats to a Yarrow design, known by names of beasts until 1914 and by numbers afterwards. They swept, escorted and patrolled the length of Dalmatia for four years.',
  hull: { z: [0, 1.6, 70, 1.8, 80, 2.4, 100, 2.2], rake: 0, bow: 'plumb', stern: 'round', sd: 0.44, sw: 0.24, ports: 1 },
  parts: [['h', 43.6, 67.6, 0.44, 0.9], ['f', 53.4, 5.8, 1.3, 1.3, { cap: 'flat' }], ['f', 58, 5.8, 1.3, 1.3, { cap: 'flat' }], ['b', 78, 83, 0.6, 'fly', 1, { top: 4.8 }], ['m', 30.4, 14, 'pole', { rake: 0.8, yards: [8.6, 1] }], ['o', [37], 0.6, 5, 0.3], ['v', [47, 62], 0.2, 0.35]],
  guns: [['uk47mm', [74, 46, 26], 0.76, 0.1], ['uk18s', [16, 70.4], 0, 0.1]], labels: { main: '47 mm guns', light: '47 mm guns' },
});
PLANS_AHUNGARY.push({
  ...PLANS_AHUNGARY.find((p) => p.id === 'huszar')!, id: 'warasdiner', name: 'SMS Warasdiner', cls: 'Warasdiner', batch: ['huszar', 'Warasdiner, 1914', 'Built for China, with stronger engines and paired torpedo tubes.'], year: 1914, kts: 30, crew: 75,
  blurb: 'The Chinese navy ordered her as Lung Tuan and the war kept her at home. She served beside the Huszárs in the Adriatic until 1918.',
  guns: [['ah66_50', 84.6, 0, 0.1], ['ah66_50', [56, 40], 0.8, 0.1], ['ah66_50', 14.6, 0, 0.1], ['it450t', [31, 22.6], 0, 0.1]],
});
