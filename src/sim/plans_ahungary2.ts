import type { Plan } from './shipplan.ts';

/** Ironclads and cruisers of the Austro-Hungarian navy from Lissa to 1905. */
export const PLANS_AHUNGARY2: Plan[] = [
  {
    id: 'kmax63', name: 'SMS Kaiser Max (1863)', cls: 'Kaiser Max class, 1862', nation: 'Austria-Hungary', type: 'BB', role: 'Broadside ironclad', year: 1863, paint: 'victorian', dim: [75, 14, 6.3], t: [3588, 3588], kts: 11.4, power: '1,926 ihp, 1 shaft, single expansion', crew: 386, range: '1,600 nm at 8 kts', arm: [110, 0, 110],
    blurb: 'Three wooden armoured frigates with open bows that shipped every sea. All three fought at Lissa on 20 July 1866, and ten years later parliament was told that quite new ships were only the old ones rebuilt.',
    hull: { z: [0, 5, 13, 4.9, 13, 4, 100, 3.9], rake: -1, bow: 'plumb', stern: 'counter', over: 2, sd: 0.4, ports: 0, plank: true, full: 2 },
    parts: [['f', 55, 12.2, 2.6, 2.4], ['h', 48, 62, 0.24, 0.6], ['h', 22.6, 26.6, 0.3, 1.8], ['m', 12.4, 27, 'rig', { r: 6.4, gaff: 7 }], ['m', 30, 36, 'rig', { r: 9.4, gaff: 7 }], ['m', 73, 35, 'rig', { r: 9.4, gaff: 7, sprit: 9 }], ['o', [34, 65], 0.92, 7, 0.9], ['v', [51, 60], 0.2, 0.45]],
    guns: [['ah48pc', [29.6, 34.6, 39.6, 44.6, 49.6, 54.6, 59.6, 64.6], 0, -1.2, { b: 'main' }], ['ah15pc', [14.6, 19.6, 24.6, 69.6, 74.6, 79.6, 84.4], 0, -1.2, { b: 'sec' }]], labels: { main: '48 pdr guns', sec: '24 pdr rifles' },
  },
  {
    id: 'fmax66', name: 'SMS Erzherzog Ferdinand Max', cls: 'Erzherzog Ferdinand Max class', nation: 'Austria-Hungary', type: 'BB', role: 'Broadside ironclad', year: 1866, paint: 'victorian', dim: [83.8, 16, 7.1], t: [5130, 5130], kts: 12.5, power: '2,925 ihp, 1 shaft, single expansion', crew: 511, range: '1,900 nm at 8 kts', arm: [123, 0, 123],
    blurb: 'Tegetthoff\'s flagship at Lissa. She had been meant to carry Krupp guns, went to sea with old smooth-bores instead, and sank the Re d\'Italia with her ram in two minutes. Navies built rams for forty years because of it.',
    hull: { z: [0, 6.2, 50, 5.8, 100, 6], rake: -2, bow: 'ram', stern: 'counter', over: 2, sd: 0.42, ports: 0, plank: true, full: 2 },
    parts: [['f', 56.4, 14.8, 3.2, 2.8], ['h', 50, 62, 0.24, 0.7], ['h', 28.6, 33, 0.3, 1.8], ['h', 80, 96, 0.5, 1.4, { r: 1 }], ['m', 21.6, 36, 'rig', { r: 7.6, gaff: 8 }], ['m', 44.6, 43, 'rig', { r: 10.4, gaff: 8 }], ['m', 76, 41, 'rig', { r: 10.4, gaff: 8, sprit: 9 }], ['o', [19, 38, 68], 0.94, 8, 0.9], ['v', [51.4, 61], 0.2, 0.5]],
    guns: [['ah48pc', [85.4, 76.6, 68, 59, 50, 41, 32, 23], 0, -2.1, { b: 'main' }], ['de87_24', 66, 0.8, 0.05]], labels: { main: '48 pdr guns', light: '8 pdr guns' },
  },
  {
    id: 'lissa71', name: 'SMS Lissa', cls: 'Lissa', nation: 'Austria-Hungary', type: 'BB', role: 'Centre battery ironclad', year: 1871, paint: 'victorian', dim: [89.4, 17.3, 8.5], t: [7086, 7086], kts: 12.8, power: '3,619 ihp, 1 shaft, single expansion', crew: 620, range: '1,400 nm at 10 kts', arm: [152, 0, 127],
    blurb: 'Named for the victory of 1866 and the first ship of the monarchy to carry her guns in a box amidships. The box was built of wood behind its iron, and twenty years of Adriatic summers rotted it.',
    hull: { z: [0, 6.6, 53, 6.4, 72, 7.2, 100, 8], rake: -2.6, bow: 'ram', stern: 'round', sd: 0.42, ports: 0, plank: true, full: 2 },
    parts: [['f', 51.4, 15.6, 4, 3.2], ['h', 54, 63, 1, 0.8], ['h', 54, 59, 0.4, 2.2], ['b', 54.4, 58.6, 0.9, 'fly', 1, { top: 11.6 }], ['m', 20, 41, 'rig', { r: 8, gaff: 8 }], ['m', 40.4, 49, 'rig', { r: 11, gaff: 8 }], ['m', 73, 49, 'rig', { r: 11, gaff: 8, sprit: 14 }], ['o', [17, 27, 37, 67], 0.94, 9, 0.9], ['v', [48, 63.6], 0.24, 0.55]],
    guns: [['de24pc', [65.6, 58.6, 52, 47, 42], 0, -2.8], ['de24pc', 58.6, 0, -0.2], ['de87_24', [80, 10], 0.72, 0.05]], labels: { main: '9 in Krupp guns', light: '8 pdr rifles' },
  },
  {
    id: 'kaiser73', name: 'SMS Kaiser (1873)', cls: 'Kaiser (1873)', nation: 'Austria-Hungary', type: 'BB', role: 'Centre battery ironclad', year: 1873, paint: 'victorian', dim: [80, 17.8, 7.4], t: [5720, 5720], kts: 11.6, power: '2,786 ihp, 1 shaft, single expansion', crew: 471, range: '1,500 nm at 8 kts', arm: [152, 0, 127],
    blurb: 'At Lissa the wooden ship of the line Kaiser, ninety guns and no armour, rammed an Italian ironclad and lost her bowsprit and foremast. Afterwards she got a new bow, a new stern and an iron battery, and served thirty years more.',
    hull: { z: [0, 6.6, 54, 6.5, 54, 7.8, 100, 8.6], rake: -3, bow: 'ram', stern: 'round', sd: 0.44, ports: 0, plank: true, full: 2 },
    parts: [['f', 62, 16.4, 3.6, 3], ['h', 69, 77, 0.24, 2], ['b', 72, 76.6, 0.9, 'fly', 1, { top: 13 }], ['m', 16, 36, 'pole', { r: 0.6, at: 22, gaff: 9, yards: [] }], ['m', 39.4, 41, 'pole', { r: 0.6, at: 23, gaff: 9, yards: [] }], ['m', 82, 43, 'rig', { r: 10.6, gaff: 8, sprit: 12 }], ['o', [24, 35, 50], 0.92, 8, 1], ['v', [56, 67], 0.24, 0.55]],
    guns: [['uk9mlc', [66, 59.4, 52.6, 45.6], 0, [-3.9, -3.9, -2.6, -2.6]], ['uk9mlc', 59.4, 0, -1.1], ['de87_24', [88, 18, 8], 0.7, 0.05]], labels: { main: '9 in Armstrong guns', light: '9 cm guns' },
  },
  {
    id: 'ealbrecht74', name: 'SMS Erzherzog Albrecht', cls: 'Erzherzog Albrecht', nation: 'Austria-Hungary', type: 'BB', role: 'Centre battery ironclad', year: 1874, paint: 'victorian', dim: [89.7, 17.2, 6.7], t: [5980, 5980], kts: 12.8, power: '3,969 ihp, 1 shaft, single expansion', crew: 540, range: '2,300 nm at 10 kts', arm: [203, 0, 177],
    blurb: 'A smaller Custoza with her eight guns on two decks, so that half of them could fire ahead while she ran in to ram. In 1908 she became the gunnery school tender Feuerspeier, the fire-eater.',
    hull: { z: [0, 7.6, 14, 7.6, 14, 7, 50, 7, 50, 8.8, 100, 9], rake: -3, bow: 'ram', stern: 'round', sd: 0.42, ports: 1, plank: true, full: 1.9 },
    parts: [['f', 47, 15.6, 4, 3.2], ['h', 60, 67.6, 0.3, 1.4], ['b', 60.4, 67.4, 0.8, 'fly', 1, { top: 12.8 }], ['m', 15.6, 41, 'pole', { r: 0.6, at: 27, gaff: 9, yards: [32, 5] }], ['m', 36.6, 48, 'pole', { r: 0.6, at: 28, gaff: 9, yards: [33, 7] }], ['m', 80, 48, 'rig', { r: 11.6, gaff: 8, sprit: 12 }], ['o', [21, 32, 56, 77], 0.92, 8, 0.9], ['v', [43, 56.6], 0.24, 0.55]],
    guns: [['de24pc', [63, 54.6], 0, -4.6], ['de24pc', [67, 54.6], 0, -1.6], ['de87_24', [90, 28, 8], 0.72, 0.05]], labels: { main: '24 cm Krupp guns', light: '9 cm guns' },
  },
  {
    id: 'custoza75', name: 'SMS Custoza', cls: 'Custoza', nation: 'Austria-Hungary', type: 'BB', role: 'Centre battery ironclad', year: 1875, paint: 'victorian', dim: [95, 17.7, 7.9], t: [7609, 7609], kts: 13.8, power: '4,158 ihp, 1 shaft, single expansion', crew: 548, range: '1,800 nm at 10 kts', arm: [229, 0, 178],
    blurb: 'The first iron ship of the fleet, eight 26 cm guns in a two-storey box and a beak in front. A clerk dropped one of the two letters z in Custozza from her papers, and nobody was ever allowed to put it back.',
    hull: { z: [0, 7, 47, 7, 47, 8.5, 100, 9], rake: -3.4, bow: 'ram', stern: 'round', sd: 0.42, ports: 1, plank: true, full: 1.9 },
    parts: [['f', 44.7, 14.2, 3.2, 3], ['f', 53.6, 14.2, 3.2, 3], ['h', 58.6, 68, 0.3, 1.6], ['b', 60, 67, 0.8, 'fly', 1, { top: 12.8 }], ['m', 17, 45, 'pole', { r: 0.6, at: 26, gaff: 10, yards: [33, 6] }], ['m', 37.6, 48, 'pole', { r: 0.6, at: 27, gaff: 10, yards: [33, 8] }], ['m', 79, 50, 'rig', { r: 12.6, gaff: 9, sprit: 13 }], ['o', [14, 24, 33, 76], 0.92, 9, 0.9], ['v', [41.6, 49.6], 0.24, 0.55]],
    guns: [['de26pc', [61, 51], 0, -4.3], ['de26pc', [66, 51], 0, -1], ['de87_24', [89, 28, 8], 0.72, 0.05]], labels: { main: '26 cm Krupp guns', light: '9 cm guns' },
  },
  {
    id: 'kmax76', name: 'SMS Kaiser Max (1876)', cls: 'Kaiser Max class, 1875', nation: 'Austria-Hungary', type: 'BB', role: 'Centre battery ironclad', year: 1890, paint: 'victorian', dim: [75.9, 15.3, 6.2], t: [3548, 3548], kts: 13.3, power: '2,755 ihp, 1 shaft, single expansion', crew: 400, range: '1,500 nm at 8 kts', arm: [203, 0, 125],
    blurb: 'New iron ships built on money voted to repair three wooden ones; only engines and some plates were reused, and the bill came to three times a new ship. She is shown after her sailing rig was cut down.',
    hull: { z: [0, 7.4, 22, 7.2, 22, 6.4, 81, 6.6, 81, 7.6, 100, 7.8], rake: -3.6, bow: 'ram', stern: 'round', sd: 0.42, ports: 1, plank: true, full: 1.9 },
    parts: [['h', 12.6, 19.6, 0.4, 2.6], ['h', 40, 60, 0.3, 0.8], ['f', 57, 13, 4.2, 3], ['h', 64, 70, 0.4, 2], ['b', 65, 70, 0.7, 'fly', 1, { top: 11 }], ['m', 16, 21.6, 'fight', { at: 15.4, r: 1.1, yards: [] }], ['m', 42.4, 38, 'fight', { at: 22, r: 1.2, yards: [19.6, 7] }], ['m', 78.6, 22, 'fight', { at: 16, r: 1.1, yards: [] }], ['o', [30, 50], 0.86, 8, 1], ['v', [37, 61, 74], 0.24, 0.5]],
    guns: [['de21pc', [63, 51.8, 43.8, 35.6], 0, -2.5], ['de87_24', [87, 9], 0.7, 0.05], ['uk47mm', [73, 46, 25], 0.84, 0.05]], labels: { main: '21 cm Krupp guns', sec: '9 cm guns', light: 'Light guns' },
  },
  {
    id: 'stefanie89', name: 'SMS Kronprinzessin Erzherzogin Stefanie', cls: 'Kronprinzessin Erzherzogin Stefanie', nation: 'Austria-Hungary', type: 'BB', role: 'Barbette ship', year: 1889, paint: 'victorian', dim: [87.2, 17.1, 6.6], t: [5075, 5075], kts: 17, power: '8,000 ihp, 2 shafts, compound', crew: 430, range: '2,500 nm at 10 kts', arm: [229, 30, 283],
    blurb: 'Two 30.5 cm guns side by side in open barbettes, and thirty-seven auxiliary engines, more than anyone had put in a ship of her size. Quick-firing guns made the open barbettes a death trap within a year or two.',
    hull: { z: [0, 5.8, 17, 5.6, 17, 4.4, 86, 4.6, 88, 5.6, 100, 6.4], rake: -2.6, bow: 'ram', stern: 'round', sd: 0.42, ports: 1, plank: true, full: 1.9 },
    parts: [['h', 7, 16, 0.4, 3], ['h', 37, 56, 0.4, 1.6], ['f', 44.8, 15, 3.4, 3, { cap: 'flat' }], ['f', 54, 15, 3.4, 3, { cap: 'flat' }], ['h', 57.6, 68, 0.36, 3], ['b', 61, 67, 0.4, 'open', 1, { top: 11.4 }], ['m', 28.4, 38, 'fight', { at: 23.6, r: 1.2, yards: [] }], ['m', 77.6, 36.6, 'fight', { at: 23, r: 1.2, yards: [21, 7] }], ['o', [24, 32, 50], 0.84, 8, 1], ['v', [39.6, 50, 71], 0.24, 0.6]],
    guns: [['ah305_35', 62.6, 0.7, 0.4], ['kr15_35c', [53.6, 48.4, 43], 0, -0.8], ['uk47mm', [90, 73, 36, 20], 0.8, 0.05]], labels: { main: '30.5 cm guns', light: '47 mm guns' },
  },
  {
    id: 'novara62', name: 'SMS Novara (1862)', cls: 'Novara (1862)', nation: 'Austria-Hungary', type: 'CL', role: 'Screw frigate', year: 1862, paint: 'victorian', dim: [76.8, 14.3, 5.5], t: [2615, 2865], kts: 12, power: '1,200 ihp, 1 shaft, single expansion', crew: 550, range: '1,500 nm at 8 kts',
    blurb: 'The frigate that sailed round the world for science from 1857 to 1859, then was cut open and given an engine. She took Maximilian to Mexico to be emperor, fought at Lissa between the ironclads, and brought his body home.',
    hull: { z: [0, 7, 40, 6, 70, 6.1, 90, 6.7, 100, 7.2], rake: 6.4, bow: 'clipper', stern: 'counter', over: 2.6, sd: 0.42, ports: 0, plank: true, full: 2 },
    parts: [['f', 51.6, 10.8, 1.9, 1.9], ['h', 49, 56, 0.24, 0.6], ['h', 20.6, 23.6, 0.3, 1.2], ['m', 14, 38, 'rig', { r: 8, gaff: 8 }], ['m', 40, 48, 'rig', { r: 11.4, gaff: 8 }], ['m', 77, 45, 'rig', { r: 11.4, gaff: 8 }], ['o', [11.6, 32], 0.96, 8, 1], ['v', [45, 58.6], 0.1, 0.4]],
    guns: [['ah30pc', [16.6, 21, 25.4, 30, 34.4, 39, 43.4, 47.6, 52, 56.6, 61, 65.4, 70, 74.6], 0, -1.9, { b: 'main' }], ['ah48pc', [79, 83.4], 0, -1.9, { b: 'main' }], ['ah15pc', 88, 0, -0.4, { b: 'sec' }]], labels: { main: '30 and 60 pdr guns', sec: '24 pdr rifles' },
  },
  {
    id: 'tiger88', name: 'SMS Tiger (1888)', cls: 'Tiger (1887)', nation: 'Austria-Hungary', type: 'CL', role: 'Torpedo cruiser', year: 1888, paint: 'white', dim: [76, 10.6, 4.3], t: [1657, 1657], kts: 18.6, power: '5,700 ihp, 2 shafts, compound', crew: 188, range: '2,800 nm at 10 kts',
    blurb: 'A torpedo cruiser copied and improved from the Panther class bought at Armstrong\'s. She lost her guns in 1906 and became Lacroma, the yacht of the admiral commanding the fleet.',
    hull: { z: [0, 3.9, 35, 3.7, 35, 3.2, 60, 3.2, 60, 3.8, 100, 4.4], rake: -0.6, bow: 'ram', stern: 'round', sd: 0.38, ports: 1, plank: true, full: 1.7 },
    parts: [['h', 12, 21.6, 0.5, 2.6], ['h', 40, 68, 0.36, 1], ['f', 50.4, 12.4, 3, 2.6, { cap: 'flat', rake: 0.2 }], ['f', 64.4, 12.4, 3, 2.6, { cap: 'flat', rake: 0.2 }], ['h', 72.6, 78, 0.5, 1.6], ['b', 73, 77.4, 0.6, 'open', 1, { top: 9.8 }], ['m', 30.8, 26, 'pole', { r: 0.4, yards: [] }], ['m', 71.4, 25, 'pole', { r: 0.4, yards: [17, 6] }], ['o', [43.6, 55], 0.86, 8, 1.2], ['v', [46.6, 57, 60], 0.24, 0.5]],
    guns: [['kr12_35', 79.4, 0.76, 0.05], ['kr12_35', 28, 0.9, 0.05], ['uk47mm', [91, 65, 38, 8], 0.7, 0.05], ['uk14t', [92, 47, 5], 0.24]], labels: { main: '12 cm guns', sec: '12 cm guns', light: '47 mm guns' },
  },
  {
    id: 'kkarl6', name: 'SMS Kaiser Karl VI', cls: 'Kaiser Karl VI', nation: 'Austria-Hungary', type: 'CA', role: 'Armoured cruiser', year: 1900, dim: [119, 17.3, 6.8], t: [6166, 6864], kts: 20.8, power: '12,000 ihp, 2 shafts, triple expansion', crew: 535, range: '3,500 nm at 10 kts', arm: [220, 60, 200],
    blurb: 'Maria Theresia made longer, faster and better armoured. In July 1916 her guns helped to flatten the Italian mountain batteries round Cattaro, and in 1920 a Trieste shipbreaker had her for the price of the iron.',
    hull: { z: [0, 4.6, 28, 4.6, 28, 5.1, 74, 5.2, 100, 6], rake: -1.6, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 1.6 },
    parts: [['h', 28.6, 66, 0.6, 2.7, { deck: 1 }], ['h', 29, 33, 0.36, 2.4, { r: 1 }], ['h', 43, 65, 0.34, 1.4], ['f', 45.6, 19.4, 3.5, 3.2, { cap: 'flat' }], ['f', 53.6, 19.4, 3.5, 3.2, { cap: 'flat' }], ['f', 62, 19.4, 3.5, 3.2, { cap: 'flat' }], ['h', 66, 73, 0.44, 5, { r: 1 }], ['b', 67, 72.6, 0.44, 'open', 1, { top: 14.4 }], ['m', 30.6, 34, 'fight', { at: 17, r: 1.1, yards: [25.6, 6] }], ['m', 69.6, 34, 'fight', { at: 18.6, r: 1.3, yards: [25.6, 6] }], ['o', [39, 49.4, 58], 0.54, 9, 0.8], ['l', [31], 0.24, 0.4], ['v', [42, 50, 58], 0.24, 0.6], ['n', 14, 86]],
    guns: [['ah240_40s', [75.8, 22.8], 0, 0.3], ['ah150_40c', [69, 54, 47, 28.6], 0, -0.5], ['uk47mm', [60, 51, 37], 0.56, 0.1], ['uk47mm', [90, 9], 0.4, 0.1], ['uk18t', 40, 0.7]], labels: { light: '47 mm guns' },
  },
  {
    id: 'sgeorg05', name: 'SMS Sankt Georg', cls: 'Sankt Georg', nation: 'Austria-Hungary', type: 'CA', role: 'Armoured cruiser', year: 1905, dim: [124.3, 19, 6.8], t: [7289, 8070], kts: 22, power: '15,000 ihp, 2 shafts, triple expansion', crew: 630, range: '4,500 nm at 10 kts', arm: [210, 50, 210],
    blurb: 'The last and best armoured cruiser of the monarchy, with heavy guns forward and five of 19 cm behind them. The mutiny of Cattaro began aboard her on 1 February 1918 when a sailor shot the first officer.',
    hull: { z: [0, 4.9, 28, 5, 60, 5.5, 100, 6.2], rake: -1.6, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 1.6 },
    parts: [['h', 5, 10.6, 0.4, 2.6], ['h', 27, 65, 0.6, 2.6, { deck: 1 }], ['h', 27, 33, 0.4, 2.4, { r: 1 }], ['h', 41, 64, 0.36, 1.4], ['f', 44.4, 21.4, 4.2, 3.6, { cap: 'flat' }], ['f', 53, 21.4, 4.2, 3.6, { cap: 'flat' }], ['f', 61.6, 21.4, 4.2, 3.6, { cap: 'flat' }], ['h', 64.6, 71.4, 0.42, 5, { r: 1 }], ['b', 65, 71, 0.42, 'open', 1, { top: 14.4 }], ['m', 34.8, 38, 'pole', { r: 0.8, at: 21, yards: [27, 7, 33, 4] }], ['m', 67.2, 38, 'fight', { at: 20, r: 1.4, yards: [27, 7, 33, 4] }], ['o', [38.6, 48.6, 57.4], 0.54, 9, 0.8], ['l', [29], 0, 0.5], ['v', [40, 49, 57], 0.24, 0.6], ['k', 47.6, 0.4, 9, -7, 0.5]],
    guns: [['de24_40t', 75.8, 0, 0.5, { b: 'main' }], ['ah190_42s', 23.4, 0, 0.2, { b: 'sec' }], ['ah190_42c', [57, 42], 0, -0.4, { b: 'sec' }], ['ah150_40c', [52, 47], 0, -0.4, { b: 'light' }], ['ah66_50', [62, 53, 34], 0.56, 0.1], ['ah66_50', 88, 0.4, 0.1], ['uk18t', 37, 0.7]], labels: { main: '24 cm guns', sec: '19 cm guns', light: '15 cm and 7 cm guns' },
  },
];
