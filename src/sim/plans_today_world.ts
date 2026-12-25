/** Frigates and corvettes of the world since the 1990s. Figures from the reference books; heights scaled from photographs. */
import type { Plan } from './shipplan.ts';
import { abeam, cells, escort, faces } from './plan_kit.ts';

const lines = (z: number[], rake: number, more: Partial<Plan['hull']> = {}): Plan['hull'] => ({ z, rake, bow: 'raked', stern: 'transom', ports: 0, ...more });
const NILGIRI: [number, number, number] = [149, 17.8, 5.2], TUO: [number, number, number] = [60.4, 14, 2.3], SAAR6: [number, number, number] = [90, 13.2, 3.5], BHUMI: [number, number, number] = [124.1, 14.4, 4.3], CHOE: [number, number, number] = [144, 16.6, 5];

const VALOUR: Plan = {
  id: 'amatola06', name: 'SAS Amatola', cls: 'Valour class, MEKO A-200', nation: 'South Africa', type: 'DD', role: 'Frigate', year: 2006, num: 'F145', dim: [121, 16.3, 4.4], t: [3300, 3700], kts: 28, power: '26,800 shp gas turbine and 15,900 bhp diesel, 2 shafts and a water jet', crew: 152, range: '8,000 nm at 16 kts', air: [['lynx', 1]],
  blurb: 'She has no funnel: the exhausts of the diesels leave at the waterline and the gas turbine drives a water jet in the stern. German steel, South African missiles and guns.',
  smooth: 1, hull: lines([0, 5.8, 50, 6, 74, 6.8, 100, 8.6], 7),
  parts: escort({ deck: [10.4, 7.4], hang: [21, 39, 5.8], mid: 3, house: [55, 74, 5.4], tier: 2.4, br: [63, 72, 16.6], tower: [56.4, 62.4, 0.46, 6, 1.6], mast: [59.6, 32, 25.6, 1.6, 'trs3d'] }, ['h', 40, 46, 0.5, 5.6, { ch: 1.6, lean: 0.8 }], ['m', 43, 25, 'tower', { r: 1, at: 21.4, yards: [20, 2] }], ['g', 'scanter', 43, 0, 21.6], ['g', 'ceros', 68.4, 0, 0.3], ['g', 'ceros', 37, 0, 0.3], ['g', 'dagaie', 53.6, 0.7, 0.1], ['o', [48.6], 0.92, 7, 0.4]),
  guns: [['us76_62', 85.4, 0, 0.05], ['oe35d', 31, 0, 0.1], cells('umkhonto', 78.4), ...abeam('mm40', [48.6, 51], 0.2), ['uk20b', 75.4, 0.6, 0.1], ['stingray', 24, 0.86, 0.05]],
};
const FORMID: Plan = {
  id: 'formidable07', name: 'RSS Formidable', cls: 'Formidable class', nation: 'Singapore', type: 'DD', role: 'Stealth frigate', year: 2007, num: '68', dim: [114.8, 16.3, 4.35], t: [2800, 3200], kts: 27, power: '48,800 bhp, 2 shafts, diesel', crew: 90, range: '4,200 nm at 18 kts', air: [['sh60', 1]],
  blurb: 'The French La Fayette grown up: thirty-two cells for Aster missiles in a ship of three thousand tons, sailed by seventy people. Six guard the narrow straits round the island.',
  smooth: 1, hull: lines([0, 5.8, 50, 6, 76, 6.6, 100, 8.6], 7, { tumble: 0.05 }),
  parts: escort({ deck: [11.4, 7.4], hang: [22.4, 40, 6], mid: 4, house: [53, 75, 5.8], tier: 2.2, br: [63.4, 72.6, 16.4], tower: [56, 63.4, 0.56, 7.4, 2.4] }, ['g', 'herakles', 60, 0, 0.3], ['h', 45.6, 51, 0.44, 6.6, { ch: 1.4, lean: 0.9 }], ['m', 48.4, 32, 'tower', { r: 0.9, at: 25.6, yards: [24, 2.4] }], ['g', 'mirador', 69, 0, 0.3], ['g', 'scanter', 66, 0, 0.3], ['g', 'dagaie', 54.6, 0.7, 0.1], ['g', 'satnato', 37.6, 0, 0.3]),
  guns: [['it76sr', 88, 0, 0.05], ['aster30', 81, 0, 0.05, { one: 1, face: 0 }], ...abeam('harpoon', [41.8, 43.8], 0.24), ['us25m2', 35, 0.8, 0.1], ['stingray', 26, 0.88, 0.05]],
};
const SIGMA: Plan = {
  id: 'diponegoro07', name: 'KRI Diponegoro', cls: 'Diponegoro class, SIGMA 9113', nation: 'Indonesia', type: 'DD', role: 'Corvette', year: 2007, num: '365', dim: [90.7, 13, 3.6], t: [1500, 1692], kts: 28, power: '23,900 bhp, 2 shafts, diesel', crew: 80, range: '4,800 nm at 14 kts', air: [['bo105', 1]],
  blurb: 'Dutch hulls that are cut to length like cloth: the same sections, more or fewer of them, make a corvette or a frigate. Indonesia and Morocco sail several lengths.',
  smooth: 1, hull: lines([0, 5.2, 50, 5.4, 76, 6, 100, 7.8], 6),
  parts: escort({ deck: [12.6, 6.8], mid: 3.2, house: [46, 73, 4.8], tier: 2.2, br: [61, 71, 14.2], tower: [52.6, 60, 0.46, 3.2, 1.2], mast: [56.4, 28, 21, 1.4, 'smarts'], fun: [41.4, 14.8, 5, 3.4, 0.5] }, ['g', 'lirod', 66.6, 0, 0.3], ['g', 'dagaie', 51, 0.7, 0.1], ['o', [35.4], 0.92, 6, 0.4]),
  guns: [['us76_62', 84.6, 0, 0.05], ['tetral', 75.4, 0, 1], ['tetral', 28.4, 0, 0.05], ['mm40t', 36.6, 0.1, 0.05, { side: 1, face: 90 }], ['mm40t', 32.2, 0.1, 0.05, { side: -1, face: 90 }], ['uk20b', 48, 0.7, 0.1], ['stingray', 25, 0.86, 0.05]],
};
const ADA: Plan = {
  id: 'heybeliada11', name: 'TCG Heybeliada', cls: 'Ada class, MİLGEM', nation: 'Turkey', type: 'DD', role: 'Anti-submarine corvette', year: 2011, num: 'F511', dim: [99.6, 14.4, 3.9], t: [2030, 2400], kts: 30, power: '42,400 shp gas turbine and diesel, 2 shafts', crew: 93, range: '3,500 nm at 15 kts', air: [['sh60', 1]],
  blurb: 'First warship designed in Turkey in modern times, and named after an island off Istanbul. Pakistan and Ukraine ordered their own.',
  smooth: 1, hull: lines([0, 5.4, 50, 5.6, 76, 6.2, 100, 8], 6.4),
  parts: escort({ deck: [12, 7], hang: [23, 38, 5.4], mid: 3, house: [51, 75, 5], tier: 2.2, br: [63, 72.6, 15], tower: [55, 62.6, 0.48, 4.4, 1.6], mast: [59, 30, 22.4, 1.4, 'smart2'], fun: [41.6, 16.8, 6, 4.8] }, ['g', 'lirod', 68, 0, 0.3], ['g', 'n3rm20', 65, 0, 0.3], ['g', 'srboc', 53, 0.7, 0.1], ['o', [40], 0.92, 6.4, 0.4]),
  guns: [['it76sr', 85, 0, 0.05], ['ram', 30, 0, 0.1], ...abeam('harpoon', [46, 49.6], 0.2), ['mk32', 26, 0.86, 0.05], ['us50s', 74, 0.6, 0.1]],
};
const JOSE: Plan = {
  id: 'joserizal20', name: 'BRP Jose Rizal', cls: 'Jose Rizal class', nation: 'Philippines', type: 'DD', role: 'Frigate', year: 2020, num: 'FF150', dim: [107.5, 13.8, 3.7], t: [2300, 2600], kts: 25, power: '31,600 bhp, 2 shafts, diesel', crew: 110, range: '4,500 nm at 15 kts', air: [['wildcathma', 1]],
  blurb: 'First ship with guided missiles that the Philippines bought new. For seventy years the fleet had lived on hand-me-downs, some of them from the Second World War.',
  smooth: 1, hull: lines([0, 5.2, 50, 5.4, 76, 6, 100, 8], 6.4),
  parts: escort({ deck: [11.4, 7], hang: [22, 38, 5.4], mid: 2.8, house: [53, 75, 5], tier: 2.2, br: [63.6, 72.6, 15], tower: [56, 62.6, 0.44, 3.4, 1.4], mast: [59.4, 30, 21.6, 1.3, 'trs3d'], fun: [43.6, 16.4, 6.4, 5] }, ['g', 'mirador', 69, 0, 0.3], ['g', 'scanter', 66, 0, 0.3], ['g', 'srboc', 54.4, 0.7, 0.1], ['o', [47], 0.92, 6.4, 0.4]),
  guns: [['it76sr', 85, 0, 0.05], ...abeam('haeseong', [49.4, 51.4], 0.2), ['simbad', 34, 0.6, 0.1], ['uk30b', 76.6, 0, 1], ['mk32', 25, 0.86, 0.05]],
};

export const PLANS_TODAY_WORLD: Plan[] = [
  VALOUR,
  {
    ...VALOUR, id: 'erradii16', name: 'Erradii', cls: 'Erradii class, MEKO A-200AN', nation: 'Algeria', year: 2016, num: '910', air: [['lynx', 2]],
    blurb: 'Two frigates from Kiel with the South African missile that Algeria chose for itself. A 127 mm gun stands forward and anti-ship missiles amidships.',
    parts: VALOUR.parts.filter((q) => q[0] !== 'o'),
    guns: [['it127_64', 85.4, 0, 0.05], ['rbs15', [52.4, 49], 0.44, 0.05, { side: 1, face: 90 }], ['rbs15', [52.4, 49], 0.44, 0.05, { side: -1, face: 90 }], ...VALOUR.guns.filter((g) => !['us76_62', 'mm40', 'oe35d'].includes(g[0])), ['de27', 33, 0.7, 0.1]],
  },
  FORMID,
  {
    id: 'independence17', name: 'RSS Independence', cls: 'Independence class', nation: 'Singapore', type: 'DD', role: 'Littoral mission vessel', year: 2017, num: '15', dim: [80, 12, 3], t: [1100, 1250], kts: 27, power: '23,100 bhp, 2 shafts, diesel', crew: 23, range: '3,000 nm at 15 kts',
    blurb: 'Twenty-three people sail her. Bridge, engine control and operations room are one single room with windows all round, and the space aft takes whatever the day\'s task needs.',
    smooth: 1, hull: lines([0, 6, 50, 6.2, 100, 7.8], 5.4),
    parts: [['p', 14, 6.6], ['h', 29, 74, 0.96, 4.4, { lean: 0.9, ch: 1.8 }], ['h', 42, 72, 0.8, 2.6, { lean: 0.5 }], ['h', 57, 70, 0.72, 2.9, { lean: 0.5, ch: 1.8, glass: 1 }], ['h', 54, 62, 0.44, 5.4, { ch: 1.4, lean: 0.8 }], ['m', 58.6, 29, 'tower', { r: 1.2, at: 23.8, yards: [21.4, 2.4] }], ['g', 'ns100', 58.6, 0, 24], ['f', 38, 15, 5, 3.4, { y: 0.4, cap: 'box' }], ['g', 'mirador', 66.4, 0, 0.3], ['g', 'scout', 64, 0, 0.3], ['g', 'mass', 47, 0.6, 0.1]],
    guns: [['it76sr', 85, 0, 0.05], ['micavl', 78.4, 0, 0.05, { one: 1, face: 0 }], ['us25m2', 34, 0, 0.1], ['us50s', 73, 0.8, 0.1]],
  },
  SIGMA,
  {
    ...SIGMA, id: 'martadinata17', name: 'KRI Raden Eddy Martadinata', cls: 'Martadinata class, SIGMA 10514', role: 'Frigate', year: 2017, num: '331', dim: [105.1, 14.2, 3.75], t: [2365, 2946], power: '26,800 bhp diesel or 3,500 shp electric, 2 shafts', crew: 122, range: '5,000 nm at 14 kts', air: [['panther', 1]],
    blurb: 'Six sections of the ship were welded in different yards of two continents and joined at Surabaya. She brought upright missile cells to the Indonesian fleet.',
    parts: escort({ deck: [11.6, 7], hang: [22.4, 37.6, 5.4], mid: 3, house: [52, 74, 5], tier: 2.4, br: [62.6, 71.8, 15.4], tower: [55, 61.6, 0.46, 3.6, 1.4], mast: [58.4, 31, 22.4, 1.4, 'smart2'], fun: [47.6, 16.6, 6, 3.2, 0.44] }, ['g', 'stir12', 67, 0, 0.3], ['g', 'scanter', 64, 0, 0.3], ['g', 'dagaie', 53.4, 0.7, 0.1], ['o', [48.4], 0.92, 6.4, 0.4]),
    guns: [['it76sr', 85.6, 0, 0.05], cells('micavl', 79), ['oe35m', 32, 0, 0.1], ...abeam('mm40', [39.4, 43.2], 0.14), ['uk20b', 72.8, 0.7, 0.1], ['stingray', 26, 0.86, 0.05]],
  },
  {
    id: 'lekiu99', name: 'KD Lekiu', cls: 'Lekiu class', nation: 'Malaysia', type: 'DD', role: 'Frigate', year: 1999, num: '30', dim: [106, 12.75, 3.6], t: [1845, 2300], kts: 28, power: '32,900 bhp, 2 shafts, diesel', crew: 146, range: '5,000 nm at 14 kts', air: [['lynx', 1]],
    blurb: 'Two frigates from the Clyde with Sea Wolf missiles in upright tubes. The computers took years to settle, and she entered service long after her launch.',
    smooth: 1, hull: lines([0, 5, 50, 5.2, 76, 6, 100, 8], 6.4),
    parts: escort({ deck: [11, 6.8], hang: [21.4, 36, 5.2], mid: 2.8, house: [54, 74, 5], tier: 2.2, br: [63, 72, 14.8], mast: [59, 31, 24, 1.3, 'giraffe150'], fun: [44, 16, 7, 5] }, ['h', 37.4, 40.6, 0.34, 5, { lean: 0.5 }], ['m', 39, 25, 'tower', { r: 1.4, at: 19.4, yards: [18, 2] }], ['g', 'da08', 39, 0, 19.6], ['g', 't911', 68, 0, 0.3], ['g', 't911', 32.6, 0, 0.3], ['g', 'srboc', 55, 0.7, 0.1], ['o', [40.6], 0.92, 6.4, 0.4]),
    guns: [['se57', 85, 0, 0.05], ['seawolfvl', 78.6, 0, 0.05, { one: 1, face: 0 }], ...abeam('mm40', [49, 52.6], 0.2), ['uk30b', 72.4, 0.8, 0.1], ['stingray', 24.6, 0.86, 0.05]],
  },
  {
    id: 'kedah06', name: 'KD Kedah', cls: 'Kedah class, MEKO A-100', nation: 'Malaysia', type: 'PG', role: 'Offshore patrol vessel', year: 2006, num: '171', dim: [91.1, 12.9, 3.4], t: [1650, 1850], kts: 22, power: '14,600 bhp, 2 shafts, diesel', crew: 78, range: '6,050 nm at 12 kts', air: [['lynx', 1]],
    blurb: 'Six were built out of twenty-seven that Malaysia had planned. Room for missiles was left on deck, and has stayed empty.',
    smooth: 1, hull: lines([0, 5.2, 50, 5.4, 76, 6, 100, 7.8], 6),
    parts: escort({ deck: [12.6, 6.8], hang: [24.6, 40, 5.2], mid: 2.8, house: [51, 74, 4.8], tier: 2.2, br: [62, 72, 14.2], tower: [54, 60.6, 0.44, 3.4, 1.4], mast: [57.6, 27, 20.6, 1.3, 'trs3d'], fun: [44.4, 15, 5.4, 4.4] }, ['g', 'mirador', 67.6, 0, 0.3], ['g', 'n3rm20', 65, 0, 0.3], ['o', [48], 0.92, 6, 0.4]),
    guns: [['us76_62', 84.6, 0, 0.05], ['de27', 34, 0, 0.1], ['us50s', 73.6, 0.7, 0.1]],
  },
  ADA,
  {
    ...ADA, id: 'istanbul24', name: 'TCG İstanbul', cls: 'İstanbul class, MİLGEM', role: 'Frigate', year: 2024, num: 'F515', dim: [113.2, 14.4, 4.05], t: [2700, 3100], kts: 29, crew: 123, range: '5,700 nm at 14 kts',
    blurb: 'The Ada corvette with a section let in for upright cells and sixteen Atmaca missiles. Radar, guns against missiles and the missiles themselves are Turkish.',
    parts: escort({ deck: [10.8, 7], hang: [20.6, 36, 5.4], mid: 3, house: [53, 75, 5], tier: 2.2, br: [64, 72.8, 15.2], tower: [56, 62.8, 0.5, 5, 1.6], mast: [59.6, 32, 23.4, 1.4, 'smart2'], fun: [42.4, 17, 6.4, 4.8] }, ['g', 'lirod', 69, 0, 0.3], ['g', 'n3rm20', 66, 0, 0.3], ['g', 'srboc', 54.6, 0.7, 0.1], ['o', [38.6], 0.92, 6.4, 0.4]),
    guns: [['it76sr', 87, 0, 0.05], cells('essm', 80), ['tr35', 27, 0, 0.1], ['atmaca', [50.8, 46.8], 0.22, 0.05, { side: 1, face: 90 }], ['atmaca', [52.4, 48.6], 0.22, 0.05, { side: -1, face: 90 }], ['us25m2', 63, 0.88, 0.1], ['mk32', 23, 0.86, 0.05]],
  },
  {
    ...ADA, id: 'babur23', name: 'PNS Babur (2023)', cls: 'Babur class, MİLGEM', nation: 'Pakistan', role: 'Corvette', year: 2023, num: '280', dim: [108.8, 14.8, 4.05], t: [2600, 3000], kts: 26,
    blurb: 'Pakistan\'s longer version of the Turkish ship, two built at Istanbul and two at Karachi, with twelve upright cells forward of the bridge.',
    guns: [['it76sr', 86.4, 0, 0.05], cells('micavl', 79), ['tr35', 30, 0, 0.1], ['yj83', 48.4, 0.2, 0.05, { side: 1, face: 90 }], ['yj83', 50.4, 0.2, 0.05, { side: -1, face: 90 }], ['us25m2', 62, 0.88, 0.1], ['mk32', 26, 0.86, 0.05]],
  },
  {
    id: 'zulfiquar09', name: 'PNS Zulfiquar (2009)', cls: 'Zulfiquar class, F-22P', nation: 'Pakistan', type: 'DD', role: 'Frigate', year: 2009, num: '251', dim: [123.2, 13.8, 3.8], t: [2500, 3144], kts: 29, power: '27,400 bhp, 2 shafts, diesel', crew: 215, range: '4,000 nm at 18 kts', air: [['z9', 1]],
    blurb: 'A Chinese Jiangwei with leaning walls and the houses drawn together. Three came from Shanghai and the fourth was the first frigate built at Karachi.',
    smooth: 1, hull: lines([0, 5, 50, 5.2, 72, 5.8, 100, 8.4], 7),
    parts: escort({ deck: [9.8, 6.8], hang: [19, 34, 5.2], mid: 2.6, house: [54, 73, 4.8], tier: 2.4, br: [62, 71.4, 14.8], mast: [58.4, 32, 25, 1.3, 't360'], fun: [44.4, 16, 8, 5] }, ['h', 35, 39.6, 0.4, 5, { lean: 0.5 }], ['m', 37.4, 26, 'tower', { r: 1.2, at: 19, yards: [18, 2] }], ['g', 'lw08', 37.4, 0, 19.2], ['g', 't344', 67, 0, 0.3], ['g', 't347g', 31, 0, 0.3], ['g', 'srboc', 55, 0.7, 0.1], ['o', [41], 0.92, 7, 0.4]),
    guns: [['cn76', 84.6, 0, 0.05], ['hhq7', 76.4, 0, 1], ['cn730', 26, 0.6, 0.1], ...abeam('yj83', [49.2, 52.2], 0.2), ['fqf2500', 79.8, 0.4, 0.05], ['mk32', 22, 0.86, 0.05]],
  },
  {
    id: 'tughril22', name: 'PNS Tughril (2022)', cls: 'Tughril class, Type 054A/P', nation: 'Pakistan', type: 'DD', role: 'Frigate', year: 2022, num: '261', dim: [134, 16, 5], t: [3600, 4050], kts: 27, power: '30,400 bhp, 2 shafts, diesel', crew: 165, range: '4,000 nm at 18 kts', air: [['z9', 1]],
    blurb: 'Four of the Chinese navy\'s most numerous frigate, built at Shanghai for Pakistan. In place of the subsonic missile they carry two pairs of a supersonic one.',
    smooth: 1, hull: lines([0, 5.6, 50, 5.8, 74, 6.4, 100, 9], 7.4),
    parts: escort({ deck: [10, 7.2], hang: [19.6, 35, 5.8], mid: 3, house: [54, 73.4, 5.4], tier: 2.6, br: [62.6, 71.8, 16.6], tower: [55.6, 61.6, 0.44, 3.6, 1.4], mast: [58.8, 34, 25, 1.4, 't382'], fun: [44, 18, 8.4, 5.4] }, ['h', 36, 40, 0.4, 5, { lean: 0.5 }], ['m', 38, 26, 'tower', { r: 0.9, at: 20.4, yards: [19, 2] }], ['g', 't364', 38, 0, 20.6], ['g', 't344', 67.4, 0, 0.3], ['g', 'monolit', 63.6, 0, 0.3], ['g', 'frontdome', [70, 32], 0.4, 0.3], ['g', 'srboc', 55, 0.7, 0.1], ['o', [49.4], 0.92, 7, 0.4]),
    guns: [['cn76', 85.6, 0, 0.05], ['hhq16', 78.6, 0, 0.05, { one: 1, face: 0 }], ['cn1130', 28, 0.56, 0.1], ['yj12s', 48.6, 0.2, 0.05, { side: 1, face: 90 }], ['yj12s', 51, 0.2, 0.05, { side: -1, face: 90 }], ['fqf2500', 81.6, 0.44, 0.05], ['mk32', 23, 0.86, 0.05]],
  },
  {
    id: 'nilgiri25', name: 'INS Nilgiri (2025)', cls: 'Nilgiri class, Project 17A', nation: 'India', type: 'DD', role: 'Stealth frigate', year: 2025, num: 'F33', dim: NILGIRI, t: [6000, 6670], kts: 32, power: '81,000 shp gas turbine or 16,100 bhp diesel, 2 shafts', crew: 226, range: '5,500 nm at 16 kts', air: [['seaking', 1]],
    blurb: 'The Shivalik smoothed out, with radar panels in the mast in place of three turning aerials and sunken cells in place of a launcher. Seven were ordered from two yards at once.',
    smooth: 1, hull: lines([0, 6, 50, 6.2, 76, 7, 100, 9.8], 8),
    parts: escort({ deck: [9.4, 7.6], hang: [18.6, 35, 6.2], mid: 3.2, house: [54, 73, 5.8], tier: 2.6, br: [62.8, 71.6, 18], tower: [55, 62.6, 0.52, 9, 2.4], mast: [58.8, 38, 29.6, 1.1], fun: [45.6, 19, 8, 5.6] }, ...faces('mfstar', NILGIRI, [55, 62.6, 0.52], -3.9, { ch: 2.4, in: 0.8, dirs: [0, 90, 180] }), ['h', 36, 41, 0.4, 5.4, { lean: 0.5 }], ['m', 38.6, 27, 'tower', { r: 1.5, at: 21, yards: [20, 2.4] }], ['g', 'lanza', 38.6, 0, 21.2], ['g', 'elm2221', 67.6, 0, 0.4], ['g', 'srboc', 55.4, 0.72, 0.1], ['d', 47.4, 53.4, 6.6, 9.6, [50.4]]),
    guns: [['it127_64', 86, 0, 0.05], ['barak8', [80.4], 0.22, 0.05, { one: 1, face: 0 }], ['barak8', 32, 0.4, 0.1, { one: 1, face: 0 }], ['brahmos', 76.6, 0, 0.1], ['ak630', 24, 0.7, 0.1], ['rbu6000', 73.8, 0.4, 0.6], ['mk32', 21.4, 0.88, 0.05]],
  },
  {
    id: 'bhumibol19', name: 'HTMS Bhumibol Adulyadej', cls: 'Bhumibol Adulyadej class, DW3000F', nation: 'Thailand', type: 'DD', role: 'Frigate', year: 2019, num: '471', dim: BHUMI, t: [3300, 3700], kts: 30, power: '29,000 shp gas turbine and 15,900 bhp diesel, 2 shafts', crew: 141, range: '4,000 nm at 18 kts', air: [['sh60', 1]],
    blurb: 'A Korean frigate with a Swedish radar, American missiles and the name of a king who built boats himself. A second one was planned and put off.',
    smooth: 1, hull: lines([0, 5.6, 50, 5.8, 76, 6.4, 100, 8.8], 7),
    parts: escort({ deck: [10.4, 7.2], hang: [20, 36.6, 5.8], mid: 3, house: [54, 74, 5.4], tier: 2.4, br: [63.6, 72.4, 16.4], tower: [56, 62.8, 0.52, 6.6, 1.8], mast: [59.6, 34, 26, 1.4, 'giraffe4a'], fun: [44, 18, 7, 5.4] }, ['h', 37.6, 40.8, 0.36, 4.4, { lean: 0.5 }], ['g', 'giraffeamb', 39.2, 0, 0.3], ['g', 'ceros', 68.6, 0, 0.3], ['g', 'ceros', 33.6, 0, 0.3], ['g', 'srboc', 55, 0.7, 0.1], ['o', [48.4], 0.92, 7, 0.4]),
    guns: [['it76sr', 85.6, 0, 0.05], cells('essm', 79), ['phalanx', 28, 0, 0.1], ...abeam('harpoon', [49.6, 51.6], 0.2), ['uk30b', 63, 0.9, 0.1], ['mk32', 23, 0.86, 0.05]],
  },
  JOSE,
  {
    ...JOSE, id: 'miguelmalvar25', name: 'BRP Miguel Malvar', cls: 'Miguel Malvar class', year: 2025, num: 'FFG06', dim: [118.4, 14.9, 4.3], t: [2800, 3200], crew: 125,
    blurb: 'A bigger sister of Jose Rizal with sixteen upright cells and an Israeli radar.',
    parts: [...JOSE.parts.filter((q) => !(q[0] === 'm' || (q[0] === 'g' && q[1] === 'trs3d') || (q[0] === 'h' && q[1] === 56))), ['h', 55.8, 63, 0.5, 6.4, { ch: 1.8, lean: 0.8 }], ['m', 59.4, 34, 'tower', { r: 1.2, at: 26.8, yards: [25, 2.4] }], ['g', 'elm2258', 59.4, 0, 27]],
    guns: [['it76sr', 86, 0, 0.05], cells('micavl', 79.4), ['tr35', 31, 0, 0.1], ...abeam('haeseong', [49.4, 51.4], 0.2), ['mk32', 25, 0.86, 0.05]],
  },
  {
    id: 'saar5_94', name: 'INS Eilat (1994)', cls: 'Sa\'ar 5 class', nation: 'Israel', type: 'DD', role: 'Missile corvette', year: 1994, num: '501', dim: [85.6, 11.9, 3.2], t: [1065, 1275], kts: 33, power: '30,000 shp gas turbine or 6,600 bhp diesel, 2 shafts', crew: 74, range: '3,500 nm at 17 kts', air: [['panther', 1]],
    blurb: 'Built in Mississippi and armed at Haifa, with more missiles for her size than any ship of her day. Her sister Hanit was hit by a missile off Beirut in 2006 while her defences were switched off, and came home.',
    smooth: 1, hull: lines([0, 4.8, 50, 5, 76, 5.6, 100, 7.4], 5.6),
    parts: escort({ deck: [12.4, 6.4], hang: [24.4, 38, 4.8], mid: 2.8, house: [49, 73, 4.6], tier: 2, br: [61.6, 71, 13.4], tower: [52, 59, 0.44, 3, 1.2], mast: [55.6, 28, 20.4, 1.3, 'elm2258'], fun: [42, 14.6, 5.4, 4.6] }, ['h', 34, 38, 0.36, 3, { lean: 0.4 }], ['g', 'elm2221', 36, 0, 0.3], ['g', 'elm2221', 66.6, 0, 0.3], ['g', 'deseaver', 50.6, 0.7, 0.1]),
    guns: [['phalanx', 83, 0, 0.6], ['barak1', [78.6, 75.6], 0.24, 0.05, { one: 1, face: 0 }], ...abeam('harpoon', [47, 47], 0.5), ['us25m2', 60, 0.88, 0.1], ['mk32', 27, 0.84, 0.05]],
  },
  {
    id: 'saar6_20', name: 'INS Magen', cls: 'Sa\'ar 6 class', nation: 'Israel', type: 'DD', role: 'Missile corvette', year: 2022, num: '514', dim: SAAR6, t: [1650, 1900], kts: 27, power: '19,800 bhp, 2 shafts, diesel', crew: 70, range: '4,000 nm at 15 kts', air: [['sh60', 1]],
    blurb: 'A German K130 made over to guard the gas platforms off Israel. Forty small interceptors of the Iron Dome lie amidships, and Magen shot down a drone with them over the Red Sea in 2024.',
    smooth: 1, hull: lines([0, 4.8, 24, 4.8, 24, 6.4, 50, 6.4, 100, 8], 5),
    parts: [['p', 12.4, 6.6], ['h', 25, 43, 0.96, 4.4, { lean: 0.8 }], ['h', 33.4, 42.4, 0.6, 5, { ch: 1.6, lean: 0.9 }], ['m', 38, 25, 'tower', { r: 0.9, at: 20.6, yards: [18, 2.2] }], ['g', 'scanter', 38, 0, 20.8], ['h', 43, 53, 0.94, 2, { lean: 0.3 }], ['h', 53, 74, 0.96, 4.4, { lean: 0.9, ch: 1.8 }], ['b', 62.4, 72, 0.78, 'mod', 1, { top: 14.4 }], ['h', 54, 63, 0.66, 8, { ch: 2.2, lean: 1 }], ...faces('mfstar', SAAR6, [54, 63, 0.66], -4, { ch: 2.2, in: 0.7, dirs: [0, 90, 180] }), ['m', 58.4, 28, 'tower', { r: 1, at: 22, yards: [21, 2] }], ['g', 'elm2221', 68, 0, 0.3], ['g', 'cnsat', 31, 0, 0.3], ['g', 'deseaver', 36, 0.8, 0.1]],
    guns: [['it76sr', 85, 0, 0.05], ['cdome', [50.2], 0, 0.1, { one: 1, face: 0 }], ['barak8', 78.8, 0.2, 0.05, { one: 1, face: 0 }], ['gabriel5', 45.6, 0.46, 0.05, { side: 1, face: 90 }], ['gabriel5', 45.6, 0.46, 0.05, { side: -1, face: 90 }], ['us25m2', 75.4, 0.6, 0.6], ['mk32', 28, 0.86, 0.05]],
  },
  {
    id: 'baynunah11', name: 'Baynunah', cls: 'Baynunah class', nation: 'UAE', type: 'DD', role: 'Missile corvette', year: 2011, num: 'P171', dim: [71.3, 11, 2.8], t: [830, 915], kts: 32, power: '22,500 bhp, 3 water jets, diesel', crew: 37, range: '2,400 nm at 15 kts', air: [['panther', 1]],
    blurb: 'French lines, built at Abu Dhabi and driven by water jets, for shallow and salty waters. One wonders where on seventy metres they found room for all the missiles.',
    smooth: 1, hull: lines([0, 4.4, 50, 4.6, 76, 5.2, 100, 6.6], 5, { form: 'mod' }),
    parts: escort({ deck: [13, 5.8], hang: [27, 39.4, 4.4], house: [39.4, 74, 4.2], tier: 1.8, br: [61, 71, 12.2], tower: [50, 58, 0.46, 3.4, 1.2], mast: [54.4, 23, 18.4, 1, 'giraffeamb'], fun: [36, 11.6, 3.6, 2.4, 0.5] }, ['g', 'lirod', 66.4, 0, 0.3], ['g', 'scanter', 62, 0, 0.3], ['g', 'mass', 72.4, 0.7, 0.1]),
    guns: [['it76sr', 85, 0, 0.05], ['ram', 32, 0, 0.1], ['essm56', 77.6, 0, 0.05, { one: 1, face: 0 }], ['mm40', 47.2, 0.14, 0.05, { side: 1, face: 90 }], ['mm40', 42, 0.14, 0.05, { side: -1, face: 90 }], ['de27', 59, 0.86, 0.1]],
  },
  {
    id: 'falaj13', name: 'Ghantoot', cls: 'Falaj 2 class', nation: 'UAE', type: 'PG', role: 'Stealth missile boat', year: 2013, num: 'P251', dim: [55.7, 8.8, 2.6], t: [500, 550], kts: 21, power: '7,300 bhp, 2 shafts, diesel', crew: 28, range: '1,500 nm at 15 kts',
    blurb: 'A small Italian ship with flat grey walls, a radar with one turning panel and six upright missiles. Two guard the coast of the Emirates.',
    smooth: 1, hull: lines([0, 3.6, 50, 3.8, 100, 5.4], 4),
    parts: [['h', 15, 40, 0.86, 1.6, { lean: 0.3 }], ['h', 34, 72, 0.88, 3.4, { lean: 0.8, ch: 1.4 }], ['b', 58, 69, 0.66, 'mod', 1, { top: 10.2 }], ['h', 46, 57, 0.5, 3.2, { ch: 1.2, lean: 0.6 }], ['m', 52, 20, 'tower', { r: 0.9, at: 15.2, yards: [13.6, 1.8] }], ['g', 'kronos', 52, 0, 15.4], ['g', 'mirador', 64, 0, 0.3], ['g', 'srboc', 37, 0.5, 0.1]],
    guns: [['it76sr', 83, 0, 0.05], ['mm40t', 31, 0.1, 0.05, { side: 1, face: 90 }], ['mm40t', 24.2, 0.1, 0.05, { side: -1, face: 90 }], ['micavl', 18.6, 0, 0.05, { one: 1, face: 0 }], ['us50s', 56, 0.7, 0.1]],
  },
  {
    id: 'elfateh17', name: 'El Fateh', cls: 'El Fateh class, Gowind 2500', nation: 'Egypt', type: 'DD', role: 'Missile corvette', year: 2017, num: '971', dim: [102, 16, 4], t: [2300, 2600], kts: 25, power: '13,400 bhp diesel and electric, 2 shafts', crew: 80, range: '3,700 nm at 15 kts', air: [['panther', 1]],
    blurb: 'First of the French Gowind design at sea; three sisters were built at Alexandria. The mast with all its aerials was tested on land and set on board in one piece.',
    smooth: 1, hull: lines([0, 5.6, 50, 5.8, 76, 6.4, 100, 7.8], 4.4),
    parts: escort({ deck: [11.6, 7], hang: [22.6, 38, 5.4], mid: 3.4, house: [52, 75, 5], tier: 2, br: [63.6, 72.8, 15], tower: [54, 63, 0.6, 7, 2.2], mast: [58.6, 31, 24.4, 1.4, 'smart2'], fun: [47.6, 15.6, 6, 4.8] }, ['g', 'stir12', 69, 0, 0.3], ['g', 'scanter', 66, 0, 0.3], ['g', 'dagaie', 53.4, 0.74, 0.1], ['g', 'satnato', 37, 0, 0.3]),
    guns: [['it76sr', 86, 0, 0.05], cells('micavl', 79.6, 0.16), ...abeam('mm40', [39.8, 43.4], 0.12), ['fr20', 31, 0.76, 0.1], ['stingray', 26, 0.88, 0.05]],
  },
  {
    id: 'shamikh13', name: 'Al Shamikh', cls: 'Khareef class', nation: 'Oman', type: 'DD', role: 'Corvette', year: 2013, num: 'Q40', dim: [99, 14.6, 4.1], t: [2300, 2660], kts: 25, power: '24,400 bhp, 2 shafts, diesel', crew: 100, range: '4,500 nm at 12 kts', air: [['lynx', 1]],
    blurb: 'Khareef is the wet monsoon that turns the hills of Dhofar green. Three came from Portsmouth, among the last warships built there.',
    smooth: 1, hull: lines([0, 5.4, 50, 5.6, 76, 6.2, 100, 8], 6),
    parts: escort({ deck: [12, 7], hang: [23, 38, 5.4], mid: 3, house: [52, 74, 5], tier: 2.2, br: [62.6, 71.8, 15], tower: [54.6, 61.6, 0.46, 3.8, 1.4], mast: [58.2, 30, 22, 1.4, 'smart2'], fun: [48.6, 16.6, 6, 5] }, ['g', 'lirod', 67.4, 0, 0.3], ['g', 'scanter', 64.4, 0, 0.3], ['g', 'srboc', 72.4, 0.7, 0.1], ['o', [49], 0.92, 6.4, 0.4]),
    guns: [['us76_62', 85, 0, 0.05], cells('micavl', 78.6), ...abeam('mm40', [40.2, 44], 0.12), ['uk30b', 53.6, 0.76, 0.1]],
  },
  {
    id: 'jubail22', name: 'Al Jubail', cls: 'Al Jubail class, Avante 2200', nation: 'Saudi Arabia', type: 'DD', role: 'Corvette', year: 2022, num: '828', dim: [104, 14, 4], t: [2200, 2500], kts: 27, power: '23,800 bhp, 2 shafts, diesel', crew: 102, range: '4,500 nm at 15 kts', air: [['sh60', 1]],
    blurb: 'Five sisters from San Fernando near Cádiz, delivered in two years. They grew out of the patrol ships that Spain had sold to Venezuela.',
    smooth: 1, hull: lines([0, 5.4, 50, 5.6, 76, 6.2, 100, 8], 6.4),
    parts: escort({ deck: [11.4, 7], hang: [22, 38, 5.4], mid: 3, house: [52, 74.6, 5], tier: 2.2, br: [63, 72.4, 15], tower: [55, 62, 0.46, 4, 1.4], mast: [58.6, 30, 22.4, 1.4, 'kronos'], fun: [47.2, 16.6, 6.4, 5] }, ['g', 'lirod', 68, 0, 0.3], ['g', 'scanter', 65, 0, 0.3], ['g', 'mass', 53.4, 0.7, 0.1], ['o', [48], 0.92, 6.4, 0.4]),
    guns: [['it76sr', 85.4, 0, 0.05], cells('micavl', 78.8, 0.2), ['oe35m', 30, 0, 0.1], ...abeam('harpoon', [39.4, 43], 0.12), ['mk32', 25, 0.86, 0.05], ['us50s', 74, 0.6, 0.1]],
  },
  {
    id: 'jamaran10', name: 'Jamaran', cls: 'Moudge class', nation: 'Iran', type: 'DD', role: 'Frigate', year: 2010, num: '76', dim: [95, 11.1, 3.25], t: [1300, 1500], kts: 28, power: '20,000 bhp, 2 shafts, diesel', crew: 140, range: '4,000 nm at 15 kts', air: [['ab212', 1]],
    blurb: 'Drawn at Bandar Abbas from the British frigates that Iran had bought under the Shah. Each sister that followed took years to finish and came out a little different.',
    smooth: 1, hull: lines([0, 4.8, 30, 4.8, 30, 4.9, 60, 5, 100, 7.4], 7),
    parts: [['p', 13, 6.6], ['h', 27, 50, 0.7, 2.6], ['h', 50, 72, 0.86, 4.6, { lean: 0.6 }], ['h', 52, 70, 0.72, 2.2], ['b', 60, 69.6, 0.72, 'mod', 1, { top: 14 }], ['f', 43.4, 14.6, 6, 3.6, { cap: 'slant' }], ['m', 56, 28, 'lattice', { at: 22, r: 1.2, yards: [20, 2.6] }], ['g', 'aws4', 56, 0, 22.2], ['g', 't344', 65, 0, 0.3], ['g', 'srboc', 52, 0.6, 0.1], ['o', [47], 0.86, 6, 0.6]],
    guns: [['us76_62', 84, 0, 0.05], ['uk40s', 28.8, 0, 0.05], ['noor', 32.6, 0.16, 0.05, { side: 1, face: 90 }], ['noor', 37, 0.16, 0.05, { side: -1, face: 90 }], ['sm1mk22', 78, 0, 0.05], ['uk20b', 71, 0.6, 0.1], ['mk32', 24, 0.8, 0.05]],
  },
  {
    id: 'soleimani22', name: 'Shahid Soleimani', cls: 'Shahid Soleimani class', nation: 'Iran', type: 'PG', role: 'Missile catamaran', year: 2022, num: 'FS313-01', dim: [65, 14.5, 2.6], t: [520, 600], kts: 32, power: '20,000 bhp, 4 shafts, diesel', crew: 45, range: '5,000 nm at 14 kts',
    blurb: 'A catamaran of the Revolutionary Guard, not of the navy, made of flat plates and packed with missiles. Two hulls keep the landing deck steady in the short seas of the Gulf.',
    smooth: 1, hull: lines([0, 4.8, 50, 4.8, 100, 6], 3, { twin: [0.34, 2.2], sd: 0.96, sw: 0.9 }),
    parts: [['p', 14, 6], ['h', 28, 74, 0.8, 3.8, { lean: 1, ch: 2.4 }], ['b', 60, 70, 0.52, 'mod', 1, { top: 12 }], ['h', 46, 59, 0.46, 4.6, { ch: 1.6, lean: 1.1 }], ['m', 53, 22, 'tower', { r: 0.8, at: 18, yards: [16, 2] }], ['g', 'scout', 53, 0, 18.2], ['g', 'srboc', 57.6, 0.4, 0.1]],
    guns: [['uk30b', 80, 0, 0.05], ['navvab', 76.2, 0.26, 0.05, { one: 1, face: 0 }], ['sayyad', 33, 0, 0.05, { one: 1, face: 0 }], ['noor', 40.4, 0.22, 0.05, { side: 1, face: 90 }], ['noor', 43.4, 0.22, 0.05, { side: -1, face: 90 }], ['uk20b', [70, 31], 0.56, 0.1]],
  },
  {
    id: 'choehyon25', name: 'Choe Hyon', cls: 'Choe Hyon class', nation: 'North Korea', type: 'DD', role: 'Missile destroyer', year: 2025, num: '51', dim: CHOE, t: [4200, 5000], kts: 28, power: '40,000 bhp, 2 shafts, diesel', crew: 250, range: '4,000 nm at 15 kts',
    blurb: 'Far the largest warship North Korea has built, shown in April 2025 with radar panels on her tower and cells for missiles of five sizes. Her sister fell on her side at the launch a month later and was raised.',
    smooth: 1, hull: lines([0, 5.8, 50, 6, 76, 6.8, 100, 9.4], 8),
    parts: escort({ deck: [9.4, 7.4], hang: [19, 34, 6], mid: 3.2, house: [54, 73.6, 5.8], tier: 2.6, br: [63, 72, 17.6], tower: [55, 62.6, 0.6, 8, 2.4], mast: [59, 36, 28, 1.2, 't364'], fun: [44.6, 18.4, 8, 5.6] }, ...faces('spy1f', CHOE, [55, 62.6, 0.6], -3.8, { ch: 2.4, in: 0.7 }), ['g', 't344', 68.4, 0, 0.3], ['g', 'srboc', 55.4, 0.72, 0.1], ['o', [40.4], 0.92, 7, 0.4]),
    guns: [['it127_64', 87.4, 0, 0.05], ['redut', 80, 0, 0.05, { one: 1, face: 0 }], ['hyunmoo', 28, 0, 0.1, { one: 1, face: 0 }], ['kashtan', 22.4, 0, 0.1], ['ak630', 65, 0.9, 0.1], ...abeam('uran', [49.4, 51.6], 0.2), ['ru533t2', 38, 0.8, 0.05]],
  },
  {
    id: 'tuochiang14', name: 'ROCS Tuo Chiang', cls: 'Tuo Chiang class', nation: 'Taiwan', type: 'DD', role: 'Stealth missile corvette', year: 2014, num: '618', dim: TUO, t: [502, 567], kts: 40, power: '24,400 bhp, 4 water jets, diesel', crew: 41, range: '2,000 nm at 15 kts',
    blurb: 'Two sharp hulls cut through the waves of the strait while the deck stays level. She was meant to dart out of fishing harbours, empty sixteen missiles at a big ship and be gone.',
    smooth: 1, hull: lines([0, 4.4, 50, 4.6, 100, 6], 3.4, { twin: [0.42, 2], sd: 0.96, sw: 0.9 }),
    parts: [['h', 34, 72, 0.84, 3.6, { lean: 1, ch: 2.4 }], ['b', 59, 69.6, 0.56, 'mod', 1, { top: 11 }], ['h', 45, 58, 0.5, 4.6, { ch: 1.6, lean: 1 }], ['m', 52, 22, 'tower', { r: 1, at: 17.8, yards: [16, 2] }], ['g', 'giraffeamb', 52, 0, 18], ['g', 'mirador', 65, 0, 0.3], ['g', 'srboc', 41, 0.5, 0.1]],
    guns: [['us76_62', 82, 0, 0.05], ['phalanx', 28, 0, 0.4], ['hf2', [31, 24], 0.5, 0.05, { face: 90 }], ['us50s', 58.4, 0.6, 0.1], ['mk32', 14, 0.7, 0.05]],
  },
  {
    id: 'barroso08', name: 'Barroso', cls: 'Barroso class', nation: 'Brazil', type: 'DD', role: 'Corvette', year: 2008, num: 'V34', dim: [103.4, 11.4, 4], t: [1785, 2350], kts: 27, power: '27,500 shp gas turbine or 7,900 bhp diesel, 2 shafts', crew: 154, range: '4,000 nm at 15 kts', air: [['lynx', 1]],
    blurb: 'An Inhaúma made longer so that she keeps her nose out of the sea. Fourteen years passed between keel and commissioning, while money came and went.',
    smooth: 1, hull: lines([0, 4.8, 50, 5, 74, 5.8, 100, 8.4], 7.4),
    parts: escort({ deck: [10.6, 6.4], hang: [20.6, 35, 5], mid: 2.6, house: [55, 74, 4.8], tier: 2.2, br: [63, 72, 14.4], mast: [59, 28, 22, 1.3, 'aws4'], fun: [46.4, 15.6, 6.4, 4.6], w: 0.92 }, ['g', 'castor', 67.6, 0, 0.3], ['g', 'srboc', 56, 0.66, 0.1], ['o', [51.6], 0.9, 6, 0.4]),
    guns: [['uk45_55', 84, 0, 0.05], ['uk40s', 28, 0, 0.1], ['mm40t', 37, 0.12, 0.05, { side: 1, face: 90 }], ['mm40t', 41, 0.12, 0.05, { side: -1, face: 90 }], ['mk32', 24, 0.82, 0.05]],
  },
  {
    id: 'dinhtien11', name: 'Đinh Tiên Hoàng', cls: 'Gepard 3.9 class', nation: 'Vietnam', type: 'DD', role: 'Frigate', year: 2011, num: '011', dim: [102.1, 13.1, 4.1], t: [1930, 2200], kts: 28, power: '29,300 shp gas turbine and 7,900 bhp diesel, 2 shafts', crew: 103, range: '5,000 nm at 10 kts', air: [['ka27', 1]],
    blurb: 'Built at Zelenodolsk on the Volga, eight hundred kilometres from any sea, and named after the emperor who first united the land. Four guard the islands Vietnam disputes with China.',
    smooth: 1, hull: lines([0, 5, 50, 5.2, 74, 5.8, 100, 8.2], 7),
    parts: escort({ deck: [11.4, 6.8], mid: 2.8, house: [47, 73, 4.8], tier: 2.4, br: [62, 71, 14.8], tower: [53, 60, 0.46, 3.4, 1.4], mast: [57, 30, 22, 1.3, 'crossdome'], fun: [41, 15.4, 7, 5] }, ['g', 'puma', 67.6, 0, 0.4], ['g', 'monolit', 63.4, 0, 0.3], ['g', 'pk10', 49, 0.7, 0.1], ['o', [44.4], 0.92, 6.4, 0.4]),
    guns: [['ru76_59', 84, 0, 0.05], ['palma', 76.4, 0, 1], ['ak630', 24.4, 0.6, 0.1], ...abeam('uran', [31.4, 35], 0.1)],
  },
  {
    id: 'delpilar11', name: 'BRP Gregorio del Pilar', cls: 'Del Pilar class', nation: 'Philippines', type: 'DD', role: 'Offshore patrol vessel', year: 2011, num: 'PS15', dim: [115.2, 13.1, 4.6], t: [2700, 3250], kts: 29, power: '36,000 shp gas turbine or 7,000 bhp diesel, 2 shafts', crew: 80, range: '12,500 nm at 12 kts', air: [['bo105', 1]],
    blurb: 'Once the American cutter Hamilton, forty-four years old when she changed her flag. In 2012 she faced Chinese ships at Scarborough Shoal with one gun.',
    hull: { z: [0, 4.6, 30, 4.8, 30, 7, 60, 7.2, 100, 9.4], rake: 8, bow: 'raked', stern: 'transom', ports: 1 },
    parts: [['p', 19, 7.4], ['h', 31.4, 46, 0.84, 3], ['h', 46, 72, 0.88, 2.8], ['h', 47, 70, 0.76, 2.4], ['b', 60, 69, 0.8, 'mod', 1, { top: 16.4 }], ['f', 43.6, 18, 5.6, 2.6, { y: 0.44, cap: 'box' }], ['m', 57, 32, 'lattice', { at: 25, r: 1.4, yards: [23, 3] }], ['g', 'giraffeamb', 57, 0, 25.2], ['g', 'scanter', 64.6, 0, 0.3], ['g', 'srboc', 50, 0.6, 0.1], ['o', [52.6], 0.88, 7, 1]],
    guns: [['us76_62', 82, 0, 0.05], ['us25m2', 71, 0.74, 0.05], ['us50s', [40, 74], 0.6, 0.1]],
  },
];
