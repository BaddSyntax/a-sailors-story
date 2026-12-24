import type { Plan } from './shipplan.ts';

/** Imperial ships of 1902 to 1917, the raiders of both wars, tenders of the Kriegsmarine and the first state of the Lütjens class. */
export const PLANS_GERMANY10: Plan[] = [
  {
    id: 'hessen05', name: 'SMS Hessen', cls: 'Braunschweig class', nation: 'Germany', type: 'BB', role: 'Pre-dreadnought', year: 1905, dim: [127.7, 22.2, 8.1], t: [13208, 14394], kts: 18.2, power: '17,000 ihp, 3 shafts, triple expansion', crew: 743, range: '5,200 nm at 10 kts', arm: [225, 40, 250, 0.1],
    blurb: 'The first German battleships with 28 cm guns, and four of their 17 cm guns in turrets of their own. Hessen fought at Jutland, served the Republic, and then ran without a crew as a radio-controlled target for thirty years.',
    hull: { z: [0, 5.1, 25, 5.1, 100, 6], rake: -0.6, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 2 },
    parts: [['h', 34, 67, 0.66, 2.8, { deck: 1 }], ['h', 34, 66, 0.4, 2.6, { deck: 1 }], ['h', 34.8, 38, 0.2, 5], ['m', 36.4, 50, 'fight', { at: 15, r: 1.2, yards: [34, 5] }], ['f', 45.6, 20.6, 3.2, 3.2, { cap: 'flat', base: 0.8 }], ['f', 53, 20.6, 3.2, 3.2, { cap: 'flat', base: 0.8 }], ['f', 60.2, 20.6, 3.2, 3.2, { cap: 'flat', base: 0.8 }], ['b', 63.4, 70, 0.4, 'open', 1, { top: 14.4 }], ['m', 65.4, 50, 'fight', { at: 15.4, r: 1.4, yards: [34, 5] }], ['k', 49, 0.4, 6, 9, 0.4], ['o', [41.6, 49.4, 57], 0.52, 10, 0.5], ['v', [42, 57], 0.3, 0.5], ['n', 24, 76]],
    guns: [['de28_40t', [76.4, 21.4], 0, [0.6, 0.6]], ['de17_40s', [69, 31.6], 0.78, 0.1], ['de17_40c', [64, 57, 50, 43, 36.6], 0, -0.1], ['de88_45', [88, 84, 12, 8], 0.4], ['de88tb', [60, 40], 0.4, [0, 0]], ['det1b', 60, 0.6]], labels: { sec: '17 cm guns' },
  },
  {
    id: 'pheinrich02', name: 'SMS Prinz Heinrich', cls: 'Prinz Heinrich', nation: 'Germany', type: 'CA', role: 'Armoured cruiser', year: 1902, dim: [126.5, 19.6, 8], t: [8887, 9806], kts: 20, power: '15,694 ihp, 3 shafts, triple expansion', crew: 567, range: '4,580 nm at 10 kts', arm: [100, 50, 150, 0.1],
    blurb: 'A cheaper Fürst Bismarck with one heavy gun at each end and her armour kept to the middle. Every later German armoured cruiser grew from her; she herself was laid up in 1916 because her crew was wanted elsewhere.',
    hull: { z: [0, 5, 24, 5.1, 24, 6.8, 70, 6.8, 100, 7.4], rake: -0.6, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 1.6 },
    parts: [['h', 27, 66, 0.56, 1.6, { deck: 1 }], ['h', 30.6, 34, 0.2, 5], ['m', 32.3, 46, 'fight', { at: 14, r: 1.1, yards: [28, 5] }], ['f', 45.4, 22, 3.6, 3.4, { cap: 'flat', base: 0.8 }], ['f', 56.8, 22, 3.6, 3.4, { cap: 'flat', base: 0.8 }], ['h', 62.6, 70, 0.4, 2.2, { r: 1 }], ['b', 62.6, 69.8, 0.4, 'open', 1, { top: 12.8 }], ['m', 65.6, 46, 'fight', { at: 16.4, r: 1.2, yards: [28, 5] }], ['k', 51, 0.4, 5, 8, 0.4], ['o', [38.6, 51], 0.6, 9, 1], ['v', [49, 53], 0.3, 0.5], ['n', 26, 74]],
    guns: [['de24_40s', [75.4, 20.4], 0, [0.2, 0.2]], ['de15_45c', [59, 50, 41], 0, -0.2], ['de15_45', [55, 45.4], 0.86], ['de88tb', [64, 36, 29], 0.6], ['de88_45', [87, 6], 0.4], ['det1b', 60, 0.6]],
  },
  {
    id: 'mackensen17', name: 'SMS Mackensen', cls: 'Mackensen class', nation: 'Germany', type: 'BB', role: 'Battlecruiser', year: 1918, dim: [223, 30.4, 9.3], t: [30500, 34744], kts: 28, power: '90,000 shp, 4 shafts', crew: 1186, range: '8,000 nm at 14 kts', arm: [300, 50, 320, 0.4],
    blurb: 'Launched on 21 April 1917 and never finished: the steel and the men went to submarines. With 35 cm guns and 28 knots she would have been the match of any battlecruiser afloat, and her plans came out again for the Scharnhorst of 1936.',
    hull: { z: [0, 5.4, 50, 5.8, 80, 6, 100, 7.2], rake: 0.6, bow: 'plumb', stern: 'round', ports: 1, sd: 0.34, plank: true },
    parts: [['h', 39, 66, 0.5, 2.8, { deck: 1 }], ['h', 40.6, 49, 0.36, 2.4], ['h', 53, 65.6, 0.36, 3, { r: 1 }], ['b', 58, 64.6, 0.32, 'open', 2, { top: 18 }], ['g', 'derange4', 63.6, 0, 0.8], ['g', 'derange4', 41.6, 0, 0.5], ['f', 45.2, 24, 6.2, 4.8, { cap: 'flat' }], ['f', 54.6, 24, 8.4, 4.8, { cap: 'flat' }], ['m', 42.8, 36, 'pole', { at: 26, r: 1.1, yards: [29.6, 5.4] }], ['m', 61, 58, 'tripod', { at: 34.6, r: 2.2, legs: 2.6, yards: [31, 6] }], ['g', 'derange4', 61.2, 0, 37.7], ['k', 50.4, 0.5, 10, -5, 0.7], ['o', [49.6], 0.3, 12, 0.5], ['l', [47.6], 0.3, 2], ['l', [59.6], 0.32, 2], ['v', [49, 52], 0.32, 0.6]],
    guns: [['de35_45t', [76, 68.8, 35.2, 23.6], 0, [0.6, 3.4, 3.4, 0.6]], ['de15_45c', [65, 61, 57, 53, 49, 45, 41], 0, -0.4], ['de88_45', [51, 40.6], 0.42], ['de88_45', [71.4, 32], 0.7], ['det1b', 74, 0.6]], labels: { main: '35 cm guns' },
  },
  {
    id: 'kwdg14', name: 'Kaiser Wilhelm der Grosse (1914)', cls: 'Kaiser Wilhelm der Grosse (liner)', nation: 'Germany', type: 'PG', role: 'Auxiliary cruiser', year: 1914, side: 0x4a4e50, dim: [199.5, 20.1, 8.4], t: [14349, 24300], kts: 22.5, power: '28,000 ihp, 2 shafts, triple expansion', crew: 584, range: '9,000 nm at 15 kts',
    blurb: 'The first liner with four funnels and once the fastest on the Atlantic. Armed in 1914 she sank three ships and let two go because of the women aboard, until the cruiser Highflyer found her coaling off the Rio de Oro.',
    hull: { form: 'tub', z: [0, 7, 50, 7.4, 80, 8.4, 100, 9.8], bow: 'plumb', stern: 'counter', ports: 2, plank: true },
    parts: [['h', 5.4, 13, 0.6, 2.4], ['h', 17, 75, 0.96, 2.4, { deck: 1 }], ['h', 23.6, 32.4, 0.6, 3.6], ['h', 36, 70, 0.6, 2.2], ['h', 69.6, 74.4, 0.6, 3.6], ['b', 70, 74.4, 0.6, 'open', 1, { top: 16.4 }], ['f', 40.2, 26, 5.4, 4.6, { rake: 1.4 }], ['f', 47.8, 26, 5.4, 4.6, { rake: 1.4 }], ['f', 60.4, 26, 5.4, 4.6, { rake: 1.4 }], ['f', 67.6, 26, 5.4, 4.6, { rake: 1.4 }], ['m', 23, 38, 'pole', { r: 0.7, rake: 1.4, yards: [] }], ['m', 80.6, 38, 'pole', { r: 0.7, rake: 1.4, at: 23, yards: [] }], ['o', [35, 43.6, 52, 56, 64], 0.84, 9, 0.7], ['v', [37.4, 44.6, 50.6, 57, 64.4], 0.36, 0.7], ['h', 86.4, 90, 0.3, 1]],
    guns: [['de105_45', [84, 77.6], 0.7, 0.1], ['de105_45', 2.8, 0.4, 0.1], ['de37', 20, 0.8, 0.1]], labels: { main: '10.5 cm guns', sec: '10.5 cm guns', light: '37 mm guns' },
  },
  {
    id: 'moewe16', name: 'SMS Möwe (1916)', cls: 'Möwe (1915)', nation: 'Germany', type: 'PG', role: 'Commerce raider', year: 1916, side: 0x2c2d2f, dim: [123.7, 14.4, 7.2], t: [4788, 9800], kts: 13.3, power: '3,200 ihp, 1 shaft, triple expansion', crew: 234, range: '8,700 nm at 12 kts',
    blurb: 'A banana boat with guns behind her bulwarks, and the best raider of the first war. Her mines sank the battleship King Edward VII, and in two voyages she took forty ships and came home both times.',
    hull: { form: 'tub', z: [0, 6.8, 10.6, 6.6, 10.6, 4.7, 31, 4.7, 31, 6.5, 69, 6.5, 69, 4.8, 78, 5, 78, 7.6, 100, 9], bow: 'plumb', stern: 'counter', ports: 1, plank: true },
    parts: [['h', 32, 68, 0.7, 1.2], ['h', 54.6, 68, 0.8, 2.6, { glass: 1 }], ['h', 60, 66.4, 0.6, 2.6, { glass: 1 }], ['h', 43.6, 50, 0.4, 0.8], ['f', 46.6, 18.6, 3.6, 3.2, { rake: 0.8 }], ['m', 21.4, 33, 'pole', { r: 0.7, rake: 0.8, at: 18, yards: [] }], ['m', 77.6, 33, 'pole', { r: 0.7, rake: 0.8, at: 18, yards: [] }], ['k', 20.4, 0.14, 4, -7, 0.3], ['k', 22.4, 0.14, 4, 7, 0.3], ['k', 76.4, 0.14, 4, -6, 0.3], ['h', 14, 19, 0.4, 0.9], ['h', 24, 29.4, 0.4, 0.9], ['h', 71, 75, 0.4, 0.9], ['o', [36, 52], 0.84, 7.5, 0.7], ['v', [34, 38.6, 42.4, 51, 55], 0.34, 0.5]],
    guns: [['de15_45c', [91, 83.4], 0, -2.2], ['de105_45', 3.4, 0, 0.1, { b: 'sec' }], ['de50_40', 88, 0, 0.1], ['det1b', 73, 0.6], ['mineemc', 6.6, 0.5]], labels: { main: '15 cm guns', sec: '10.5 cm gun', mine: 'Mine rails' },
  },
  {
    id: 'stier42', name: 'Stier (1942)', cls: 'Stier', nation: 'Germany', type: 'PG', role: 'Auxiliary cruiser', year: 1942, side: 0x3d4245, dim: [134, 17.3, 7.2], t: [4778, 11000], kts: 14, power: '3,750 bhp, 1 shaft, diesel', crew: 324, range: '50,000 nm at 12 kts',
    blurb: 'On 27 September 1942 she met the American freighter Stephen Hopkins in the rain at close range. One 4 inch gun, served by volunteers until the last was dead, wrecked Stier so badly that both ships sank.',
    hull: { form: 'tub', z: [0, 6.2, 34, 5.5, 34, 7.2, 62, 7.4, 62, 6, 74, 6.6, 74, 8.4, 92, 9.4, 100, 10.8], bow: 'raked', rake: 5, stern: 'cruiser', ports: 1, plank: true },
    parts: [['h', 3, 10.4, 0.5, 2.2], ['h', 35, 52.6, 0.8, 2.2, { deck: 1 }], ['h', 53.8, 61.6, 0.86, 2.4], ['h', 53.8, 61.4, 0.8, 2.4], ['h', 54, 61.2, 0.72, 2.4, { glass: 1 }], ['h', 55, 60.6, 0.5, 2, { glass: 1 }], ['g', 'derange3', 57.6, 0, 0.3], ['f', 42.8, 18.4, 5, 4.2, { cap: 'flat' }], ['m', 20.4, 36, 'pole', { r: 0.8, at: 23, yards: [27, 2] }], ['m', 77.2, 36, 'pole', { r: 0.8, at: 25, yards: [28, 2] }], ['m', 33, 17, 'pole', { y: 0.5, yards: [] }], ['k', 19.4, 0.14, 5, -7, 0.3], ['k', 21.4, 0.14, 5, 7, 0.3], ['k', 76, 0.14, 5, -7, 0.3], ['k', 78.4, 0.14, 5, 7, 0.3], ['h', 13, 18.6, 0.4, 0.9], ['h', 25.6, 31.6, 0.4, 0.9], ['h', 66, 73, 0.4, 0.9], ['h', 80.6, 86.6, 0.4, 0.9], ['o', [38.6, 48], 0.76, 8, 0.7], ['v', [46.6, 50.6], 0.36, 0.5]],
    guns: [['de15_48', 90, 0.42, 0.1], ['de15_48', 64.4, 0.72, 0.1], ['de15_48', 23, 0, 0.1], ['de15_48', 6.6, 0, 0.1], ['de37', 96, 0, 0.1], ['de20t', [51, 1.8], 0.4, 0.1], ['det1b', 31, 0.8]], labels: { main: '15 cm guns' },
  },
  {
    id: 'komet40', name: 'Komet (1940)', cls: 'Komet', nation: 'Germany', type: 'PG', role: 'Auxiliary cruiser', year: 1940, side: 0x3b3e40, dim: [115, 15.3, 6.5], t: [3287, 7500], kts: 14.8, power: '3,900 bhp, 1 shaft, diesel', crew: 269, range: '35,100 nm at 10 kts',
    blurb: 'The smallest raider reached the Pacific the short way, north of Siberia behind Soviet icebreakers in the summer of 1940. On her second voyage a British torpedo boat found her off Cap de la Hague and she blew up with everyone.',
    hull: { form: 'tub', z: [0, 6.9, 10.6, 6.7, 10.6, 5, 38.4, 5, 38.4, 7.6, 61.6, 7.8, 61.6, 6.4, 90, 8.2, 100, 9.8], bow: 'raked', rake: 3.4, stern: 'cruiser', ports: 1, plank: true },
    parts: [['h', 39.6, 61, 0.9, 2.4, { deck: 1 }], ['h', 41, 50, 0.6, 1.8], ['h', 53.6, 60.8, 0.84, 2.5, { glass: 1 }], ['h', 54, 60.4, 0.6, 2.4, { glass: 1 }], ['g', 'derange3', 57, 0, 0.3], ['f', 50.4, 21, 4.6, 4, { cap: 'flat' }], ['m', 23, 31, 'pole', { r: 0.8, at: 25, yards: [27, 2] }], ['m', 79, 31, 'pole', { r: 0.8, at: 25, yards: [27, 2] }], ['k', 22, 0.14, 4, -7, 0.3], ['k', 24, 0.14, 4, 7, 0.3], ['k', 78, 0.14, 4, -7, 0.3], ['k', 80, 0.14, 4, 7, 0.3], ['h', 13, 20, 0.4, 0.9], ['h', 26.6, 33, 0.4, 0.9], ['h', 64, 69.6, 0.4, 0.9], ['h', 82.6, 87.6, 0.4, 0.9], ['o', [43.6], 0.8, 8, 0.7], ['v', [47, 52.4], 0.34, 0.45]],
    guns: [['de15_45', 91, 0.42, 0.1], ['de15_45', 73.6, 0.7, 0.1], ['de15_45', 36, 0, 0.1], ['de15_45', 6.4, 0, 0.1], ['de37', 95.6, 0, 0.1], ['de20t', [47, 1.8], 0.44, 0.1], ['det2', 65.4, 0.8, 0.1], ['mineemc', 9, 0.6]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'wbauer40', name: 'Wilhelm Bauer', cls: 'Wilhelm Bauer class', nation: 'Germany', type: 'PG', role: 'Submarine tender', year: 1940, dim: [133, 16, 4.8], t: [4726, 5600], kts: 20, power: '12,000 bhp, 2 shafts, diesel', crew: 310, range: '9,000 nm at 15 kts',
    blurb: 'A floating home for submarine crews, with cabins, workshops, torpedoes and a cinema. The class lay in the Baltic beside the training flotillas; two of the three served the Soviet navy into the 1970s.',
    hull: { z: [0, 5, 53, 5, 55, 6.4, 100, 7.4], rake: 1, stern: 'cruiser', ports: 2, plank: true },
    parts: [['h', 19, 54, 0.86, 1.5, { deck: 1 }], ['h', 23.6, 32.4, 0.6, 3.6], ['h', 45.4, 51, 0.5, 2], ['f', 48, 15.4, 6, 4.4, { cap: 'flat' }], ['h', 54.6, 83, 0.8, 2.6, { deck: 1 }], ['h', 56, 82, 0.66, 2.4], ['b', 70, 79, 0.6, 'fly', 1, { top: 15 }], ['g', 'derange3', 73, 0, 0.3], ['g', 'derange3', 26.6, 0, 0.3], ['m', 31.8, 24, 'pole', { at: 14, r: 1.4, yards: [20, 2] }], ['l', [31], 0, 4], ['m', 67.6, 32, 'pole', { at: 17, r: 1.4, yards: [24, 4] }], ['k', 43.6, 0, 14, 6, 0.6], ['o', [36.6, 58], 0.8, 10, 0.9], ['v', [44.4, 52.6], 0.5, 0.5]],
    guns: [['de105_65', [87.4, 16.4], 0, 0.1], ['de37', 84.2, 0, 0.1], ['de20', [80, 62, 52, 28.6, 21], 0.62, 0.1], ['de20', [92, 9], 0.3, 0.1]],
  },
  {
    id: 'luderitz40', name: 'Adolf Lüderitz', cls: 'Adolf Lüderitz class', nation: 'Germany', type: 'PG', role: 'S-boat tender', year: 1940, dim: [114, 14.5, 4.3], t: [2900, 3600], kts: 23, power: '12,400 bhp, 2 shafts, diesel', crew: 225, range: '12,000 nm at 15 kts',
    blurb: 'Mother ship to the fast attack boats, with torpedoes, fuel and beds for two flotillas. She followed them to Norway and the Black Sea coast of their war, and went to the Soviet Union in 1946.',
    hull: { z: [0, 3.3, 48, 3.6, 58, 5.2, 100, 7.8], rake: 3, stern: 'cruiser', ports: 1, plank: true },
    parts: [['h', 20, 57, 0.84, 1.9, { deck: 1 }], ['h', 24, 31, 0.6, 3.4], ['f', 48.6, 14.7, 6.4, 4, { cap: 'flat' }], ['h', 57.6, 78, 0.8, 2.6, { deck: 1 }], ['h', 58.6, 77.6, 0.66, 2.4], ['b', 65, 75.6, 0.6, 'fly', 1, { top: 14 }], ['g', 'derange3', 70, 0, 0.3], ['g', 'derange3', 28.6, 0, 0.3], ['m', 30.8, 25, 'pole', { at: 13, r: 1.2, yards: [20, 2] }], ['m', 64, 29, 'pole', { at: 16, r: 1.2, yards: [23.6, 4] }], ['k', 44.8, 0, 12, 6, 0.6], ['o', [37, 54], 0.8, 11, 0.9], ['v', [42, 53], 0.5, 0.5]],
    guns: [['de105_45', [83.6, 16], 0, 0.1], ['de37', [79.6, 25.4], 0, 0.1], ['de37', 6, 0, 0.1], ['de20', [60, 33.6], 0.6, 0.1]],
  },
  {
    id: 'hela40', name: 'Hela (1940)', cls: 'Hela (1940)', nation: 'Germany', type: 'PG', role: 'Fleet tender', year: 1940, dim: [99.8, 12.7, 4], t: [2113, 2520], kts: 19.3, power: '4,700 bhp, 2 shafts, diesel', crew: 259, range: '2,000 nm at 15 kts',
    blurb: 'A yacht of a ship built as headquarters for the commander of the fleet. As Angara she did the same for Soviet admirals in the Black Sea until the end of the 1990s, one of the last German warships of the war still afloat.',
    hull: { z: [0, 3, 40, 3.7, 70, 4.6, 100, 6.8], rake: 4.6, bow: 'clipper', stern: 'cruiser', ports: 2, plank: true, flush: 1 },
    parts: [['h', 11.6, 47, 0.7, 2, { deck: 1 }], ['h', 18.4, 37.6, 0.62, 2], ['h', 47, 73, 0.8, 2.4, { deck: 1 }], ['f', 52.4, 13, 5, 3.4, { cap: 'slope' }], ['h', 56, 73, 0.66, 2.2], ['b', 67.6, 73.4, 0.66, 'fly', 1, { top: 13 }], ['g', 'derange3', 60, 0, 0.3], ['g', 'derange3', 25, 0, 0.3], ['m', 30.6, 27, 'pole', { r: 0.8, rake: 0.8, at: 11.6, yards: [21, 1.8] }], ['m', 66.4, 32, 'pole', { r: 0.8, rake: 0.8, at: 16.4, yards: [24, 3] }], ['k', 45, 0, 10, 5, 0.6], ['o', [42, 58], 0.76, 8, 0.9], ['v', [48.6], 0.4, 0.5]],
    guns: [['de105_45', [81.4, 15], 0, 0.1], ['de37', 76.4, 0, 0.1], ['de20', [63, 34], 0.56, 0.1]],
  },
  {
    id: 'm57_17', name: 'SMS M 98', cls: 'M 57 class', nation: 'Germany', type: 'PG', role: 'Minesweeper', year: 1917, dim: [59.3, 7.4, 2.2], t: [500, 539], kts: 16, power: '1,840 ihp, 2 shafts, triple expansion', crew: 40, range: '2,000 nm at 14 kts',
    blurb: 'Coal-fired sweepers so good that the Kriegsmarine built their grandchildren from the same drawings in 1942. They cleared the North Sea after the Armistice, and dozens of them went to war again as tenders and escorts.',
    hull: { z: [0, 2.4, 62, 2.4, 67, 4, 100, 4.6], rake: 0.8, bow: 'plumb', stern: 'round', ports: 1, sd: 0.5 },
    parts: [['h', 20, 28.6, 0.44, 1.3, { deck: 1 }], ['h', 30, 36, 0.4, 1.4], ['h', 40, 47.6, 0.5, 1.6], ['h', 49, 62, 0.6, 1.5], ['f', 54.4, 12, 1.9, 1.8, { cap: 'flat' }], ['b', 64.4, 71.8, 0.7, 'open', 1, { top: 8.4 }], ['m', 28, 14, 'pole', { r: 0.4, yards: [] }], ['m', 65, 24.4, 'pole', { r: 0.4, at: 18, yards: [16, 2.4] }], ['o', [58], 0.8, 5.5, 1.2], ['v', [41, 49], 0.24, 0.4], ['w', 92, 0.4], ['l', [74], 0, 0.6]],
    guns: [['de105_45', 85, 0, 0.1], ['de105_45', 24, 0, 0.1], ['mineemc', 13, 0.6]], labels: { main: '10.5 cm guns', sec: '10.5 cm guns', mine: 'Mine rails' },
  },
  {
    id: 'molders69', name: 'Mölders', cls: 'Lütjens class', nation: 'Germany', type: 'DD', role: 'Missile destroyer', year: 1969, num: 'D186', batch: ['lutjens', 'As built, 1969', 'Tartar missiles in the stern launcher and an older gun director over the bridge.'], dim: [134.4, 14.3, 6.1], t: [3370, 4500], kts: 35, power: '70,000 shp, 2 shafts', crew: 334, range: '4,500 nm at 20 kts',
    blurb: 'Built at Bath in Maine, and for years the only German ships that could shoot down an aircraft over the horizon. Mölders carried the name of a fighter ace until 2003 and now lies at Wilhelmshaven, where visitors can climb through her.',
    hull: { z: [0, 4.4, 45, 4.1, 65, 5, 100, 9.6], rake: 4.6, stern: 'transom', ports: 1, sd: 0.55, sw: 0.4 },
    parts: [['h', 11, 45.6, 0.5, 2.6], ['h', 30.6, 45.6, 0.44, 4.8], ['g', 'spg51', 33.4, 0, 0.5], ['g', 'spg51', 36.8, 0, 3.2], ['m', 41.6, 20.4, 'mack', { at: 20, r: 3, yards: [] }], ['g', 'sps52c', 42, 0, 20.6], ['m', 44.4, 34, 'pole', { yards: [31.6, 5] }], ['h', 54.4, 74, 0.68, 6], ['m', 57.4, 21.6, 'mack', { at: 21.2, r: 3, yards: [] }], ['m', 60.6, 31, 'lattice', { at: 29.4, r: 2.6, yards: [28.6, 4] }], ['g', 'sps40', 60.6, 0, 31], ['m', 56.4, 44, 'pole', { yards: [36, 3] }], ['b', 61.6, 72.4, 0.5, 'late', 1, { top: 15.4 }], ['g', 'spg53', 68, 0, 0.6], ['o', [52.4], 0.8, 7, 0.4], ['w', 89, 0.6]],
    guns: [['tartar', 14.4, 0, 0.1], ['us5_54rf', [81.2, 24.4], 0, 0.1], ['asroc', 50, 0, 0.1], ['mk32', 66, 0.84, 0.1]],
  },
];
