import type { Plan } from './shipplan.ts';
import './weapons_plan_usa.ts';

/* American dreadnoughts, cruisers and small craft from 1909 to the twenties. */
export const PLANS_USA_WW1: Plan[] = [
  {
    id: 'colorado', name: 'USS Colorado', cls: 'Colorado class', nation: 'USA', type: 'BB', year: 1923, dim: [190.2, 29.7, 9.3], t: [32600, 33590], kts: 21, power: '28,900 shp, 4 shafts, turbo-electric', crew: 1080, range: '8,000 nm at 10 kts', arm: [343, 89, 457, 0.55],
    blurb: 'Tennessee again, but with eight 16-inch guns in place of twelve 14-inch. Colorado, Maryland and West Virginia were the only ships in the fleet with that gun until 1941.',
    hull: { z: [0, 5, 39.6, 5.1, 39.6, 7.6, 100, 7.8], bow: 'clipper', rake: 7, sd: 0.32 },
    parts: [['h', 39.8, 66, 0.78, 2.5, { deck: 1 }], ['h', 52, 62.8, 0.46, 2.4, { r: 1 }], ['b', 53.6, 62, 0.4, 'us', 3, { top: 20 }], ['f', 40.8, 21.6, 3.5, 3.2, { base: 1.6 }], ['f', 49, 21.6, 3.5, 3.2, { base: 1.6 }], ['m', 55, 40, 'cage', { at: 31, r: 3.1, yards: [36, 3.5] }], ['m', 35.4, 46, 'cage', { at: 31, r: 3.4, yards: [40, 3.5] }], ['g', 'brrange9', 60, 0, 0.8],  ['o', [45], 0.26, 12, 0.4], ['o', [45, 54], 0.56, 12, 0.4], ['k', 48.2, 0.74, 13, -5, 0.4], ['l', [58, 37.6], 0.4, 1.3], ['w', 88]],
    guns: [['us16_45t', [74.4, 66.6, 29.4, 21.6], 0, [0.7, 4, 4.2, 0.7]], ['us5_51c', [42.4, 47, 52, 57, 61.4], 0.71, 2.5], ['us3_50', [43.5, 60], 0.68], ['ukt1b', 82, 0.6]],
  },
  {
    id: 'texas', name: 'USS Texas', cls: 'New York class', nation: 'USA', type: 'BB', year: 1914, dim: [174.7, 29.1, 8.7], t: [27000, 28367], kts: 21, power: '28,100 ihp, 2 shafts, triple expansion', crew: 1042, range: '7,060 nm at 10 kts', arm: [305, 51, 356, 0.2],
    blurb: 'Ten 14-inch guns on the hull lines of the Wyomings, and pistons for want of a good enough turbine. Texas shelled Normandy thirty years later and is the last dreadnought afloat.',
    hull: { z: [0, 5.8, 50, 5.8, 100, 6.9], ports: 2, sd: 0.3 },
    parts: [['h', 60.8, 75, 0.42, 2.5, { deck: 1 }], ['h', 61.4, 67.4, 0.36, 2.4, { r: 1 }], ['b', 61.8, 67, 0.3, 'open', 1, { top: 13.4 }], ['h', 65, 66.8, 0.14, 1.8], ['f', 51.3, 21.8, 4.5, 3.7, { base: 2 }], ['f', 59.1, 21.8, 4.5, 3.7, { base: 2 }], ['m', 46.6, 46, 'cage', { at: 33, r: 2.6, yards: [41, 3.6] }], ['m', 63, 46, 'cage', { at: 33, r: 2.6, yards: [41, 3.6] }], ['o', [48.6, 57], 0.6, 11, 0.5], ['o', [32], 0.4, 10, 0.4], ['k', 53.8, 0.4, 14, 5, 0.6], ['l', [48.6, 65], 0.32, 1.4], ['v', [55.6, 49], 0.26, 0.6], ['w', 90, 1]],
    guns: [['us14_45t', [80, 71.4, 41, 26.6, 19.2], 0, [0.6, 4, 0.6, 4.2, 0.6]], ['us5_51c', [88, 82, 72, 66.5, 60.4, 54.4, 48.4, 42.4, 12.6, 7]], ['ukt1b', [84, 80], 0.6]],
  },
  {
    id: 'utah', name: 'USS Utah', cls: 'Florida class', nation: 'USA', type: 'BB', year: 1912, dim: [159, 26.9, 8.6], t: [21825, 23033], kts: 20.75, power: '28,000 shp, 4 shafts', crew: 1001, range: '6,720 nm at 10 kts', arm: [279, 38, 305, 0.15],
    blurb: 'The first American battleships with four shafts and turbines in every ship of the class. Utah had long been a target ship when she capsized at Pearl Harbor, where she still lies.',
    hull: { z: [0, 5.5, 25, 5, 60.4, 4.9, 60.4, 6.9, 100, 7.2], ports: 2, sd: 0.3 },
    parts: [['h', 45.6, 60, 0.56, 1.9, { deck: 1 }], ['h', 60.6, 73, 0.42, 2.6], ['b', 60.8, 66.4, 0.34, 'open', 1, { top: 12.8 }], ['h', 64.8, 66.2, 0.14, 1.4], ['f', 52.8, 21.2, 3.7, 3.4, { base: 2 }], ['f', 59, 21.2, 3.7, 3.4, { base: 2 }], ['m', 49, 40, 'cage', { at: 34, r: 2.5, yards: [31, 3.6] }], ['m', 62.6, 40, 'cage', { at: 34, r: 2.5, yards: [31, 3.6] }], ['o', [56.6], 0.6, 10, 0.4], ['o', [50.4], 0.6, 9, 0.4], ['k', 53.4, 0.44, 9, 5, 0.5], ['l', [47.4, 64.4], 0.3, 1.3], ['v', [55.8], 0.24, 0.6], ['w', 91, 1]],
    guns: [['us12_45t', [77.2, 69.6, 43.2], 0, [0.6, 3.1, 3.2]], ['us12_45t', 24.6, 0, 0.6, { face: 0, arc: 140 }], ['us12_45t', 17.6, 0, 0.6], ['us5_51c', [84, 67, 61.8, 54.4, 48, 36, 16.5, 11]], ['ukt1b', 84, 0.6]],
  },
  {
    id: 'delaware', name: 'USS Delaware', cls: 'Delaware class', nation: 'USA', type: 'BB', year: 1910, dim: [158.2, 26, 8.3], t: [20380, 22060], kts: 21, power: '25,000 ihp, 2 shafts, triple expansion', crew: 933, range: '6,000 nm at 10 kts', arm: [279, 51, 305, 0.12],
    blurb: 'First American battleships to match Dreadnought in speed and beat her broadside, with all ten guns on the centre line. Delaware served with the British Grand Fleet in the last year of the First World War.',
    hull: { z: [0, 5.4, 25, 5, 61, 4.9, 61, 7, 100, 7.4], ports: 2, sd: 0.3 },
    parts: [['h', 40.6, 60.6, 0.56, 1.8, { deck: 1 }], ['h', 61.2, 75.6, 0.42, 2.7], ['b', 61.4, 68, 0.36, 'open', 1, { top: 13 }], ['h', 66.4, 67.8, 0.14, 2.4], ['f', 45, 22, 4.3, 3.7, { base: 2 }], ['f', 57.6, 22, 4.3, 3.7, { base: 2 }], ['m', 49.8, 42, 'cage', { at: 34.4, r: 2.5, yards: [31, 3.6] }], ['m', 64, 42, 'cage', { at: 34.4, r: 2.5, yards: [31, 3.6] }], ['m', 42, 17.6, 'lattice', { at: 17, r: 1.1, yards: [] }],  ['o', [55], 0.6, 11, 0.4], ['o', [47.4], 0.6, 9, 0.4], ['k', 52.4, 0.46, 9, -5, 0.4], ['l', [54, 63.6], 0.36, 1.3], ['v', [47.6, 60], 0.24, 0.6], ['w', 91, 1]],
    guns: [['us12_45t', [79.8, 72.2, 37.6], 0, [0.6, 3, 3.2]], ['us12_45t', 22.6, 0, 0.6, { face: 0, arc: 140 }], ['us12_45t', 15.4, 0, 0.6], ['us5_50c', [84, 67, 60, 52.8, 45.4, 39, 11]], ['ukt1b', 84, 0.6]],
  },
  {
    id: 'southcarolina', name: 'USS Michigan', cls: 'South Carolina class', nation: 'USA', type: 'BB', year: 1910, dim: [138, 24.5, 7.5], t: [16000, 17617], kts: 18.5, power: '16,500 ihp, 2 shafts, triple expansion', crew: 869, range: '5,000 nm at 10 kts', arm: [254, 51, 305, 0.1],
    blurb: 'Designed before Dreadnought appeared, with superfiring turrets on the centre line that every navy would copy. Congress held the class to 16,000 tons, so they had only the speed of the older ships.',
    hull: { z: [0, 4, 30, 4, 30, 6.8, 88, 7.3, 100, 8.3], ports: 2, sd: 0.3 },
    parts: [['h', 30.2, 57.6, 0.84, 2.4, { deck: 1 }], ['h', 30.2, 57.6, 0.6, 2.4, { deck: 1 }], ['h', 57.4, 70.4, 0.42, 2.4], ['b', 57, 63.11, 0.36, 'open', 2, { top: 14 }], ['f', 42.7, 25, 2.9, 2.9, { base: 1.4 }], ['f', 53, 25, 2.9, 2.9, { base: 1.4 }], ['m', 32.2, 45, 'cage', { at: 35, r: 2.3, yards: [33.4, 4] }], ['m', 57.6, 45, 'cage', { at: 35, r: 2.3, yards: [33.4, 4] }], ['o', [47.6], 0.2, 10, 0.6], ['o', [47.6], 0.46, 9, 0.6], ['k', 40.8, 0.44, 9, -5, 0.6], ['k', 51.6, 0.44, 9, -5, 0.6], ['l', [37, 60.4], 0.28, 1.2], ['v', [45, 50.6], 0.22, 0.5], ['w', 86, 1]],
    guns: [['us12_45t', [76, 67.2, 26, 18], 0, [0.6, 0.5, 3.6, 0.6]], ['us3_50c', [36.6, 42.3, 46.2, 50.3, 55.4], 0.84, 2.6], ['us3_50', [34, 39, 50, 55], 0.72, 0.1], ['us3_50', [82, 9], 0.4], ['ukt1b', 82, 0.6]],
  },
  {
    id: 'omaha', name: 'USS Detroit', num: '8', cls: 'Omaha class', nation: 'USA', type: 'CL', year: 1944, dim: [169.4, 16.9, 4.6], t: [7050, 9508], kts: 34, power: '90,000 shp, 4 shafts', crew: 458, range: '10,000 nm at 10 kts', arm: [76, 38, 25],
    blurb: 'Fast scouts of 1918 with guns stacked in casemates at the corners of the bridge, the look of an enlarged four-stack destroyer. Detroit got under way at Pearl Harbor and was in Tokyo Bay at the surrender.',
    hull: { z: [0, 4.2, 19.5, 3.9, 19.5, 5.2, 45, 6, 70, 7.2, 100, 9.2], bow: 'plumb', stern: 'cruiser', ports: 1, sd: 0.4, sw: 0.2, plank: false },
    parts: [['h', 20, 27, 0.56, 6.2], ['h', 31, 34.6, 0.3, 2.2], ['h', 36, 65, 0.42, 3], ['h', 71, 82, 0.62, 5.3, { r: 1 }], ['b', 71.8, 77.6, 0.44, 'us', 2, { top: 17.6 }], ['f', 40.8, 20, 3.2, 2.6, { rake: 0.4 }], ['f', 46.4, 20, 3.2, 2.6, { rake: 0.4 }], ['f', 57.4, 20.4, 3.2, 2.6, { rake: 0.4 }], ['f', 63, 20.4, 3.2, 2.6, { rake: 0.4 }], ['m', 73.6, 38, 'tripod', { at: 26.6, r: 2.2, legs: 3.6, yards: [31, 3.4] }], ['g', 'sk', 73.6, 0, 38], ['m', 29.4, 28, 'tripod', { legs: 2.2, yards: [25.4, 3] }], ['g', 'sg', 29.4, 0, 28], ['g', 'mk51', 23, 0, 0.6], ['c', 52.4, 0.62, 18, 12], ['k', 55, 0, 10, -6, 0.3], ['o', [37.8], 0.62, 8, 0.8], ['o', [68], 0.72, 8, 0.6], ['v', [43.6, 60], 0.28, 0.45]],
    guns: [['us6_53t', [86.2, 10.6], 0, [0.4, 0.3]], ['us6_53c', 79.4, 0.54, 0, { z: 8.4 }], ['us6_53c', 78.4, 0.54, 0, { z: 10.7 }], ['us6_53c', 21.4, 0.48, 0, { z: 8.6 }], ['us3_50', [66, 60, 46, 41.6], 0.66, 0.1], ['us21tr', 33.4, 0.66], ['us40t', [24.6, 80.6], 0.24, 0.2], ['us40t', 5, 0], ['us20', [88, 74.6, 35.4, 17], 0.4, 0.1]],
  },
  {
    id: 'caldwell', name: 'USS Stockton', num: '73', cls: 'Caldwell class', nation: 'USA', type: 'DD', year: 1918, dim: [96.2, 9.3, 2.7], t: [1120, 1187], kts: 30, power: '18,500 shp, 3 shafts', crew: 100, range: '2,500 nm at 20 kts',
    blurb: 'Six ships that brought in the level deck from stem to stern on which the Wickes and Clemson classes were built. Stockton had three funnels and three shafts, both rare in American destroyers of the war.',
    hull: { z: [0, 2.6, 40, 3, 70, 3.8, 100, 4.8], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.9 },
    parts: [['h', 12.4, 19, 0.5, 2.2], ['h', 27, 40, 0.34, 2.5], ['h', 48, 70, 0.62, 2.1], ['b', 65, 73.6, 0.56, 'us', 2, { top: 8.8 }], ['g', 'brrange9', 70, 0, 0.6], ['f', 45.6, 11, 2, 1.7, { base: 1.2 }], ['f', 53.8, 11.4, 2.7, 1.8, { base: 1 }], ['f', 61.2, 11.4, 2, 1.7, { base: 1 }], ['m', 67.4, 28, 'pole', { at: 18.2, r: 1, yards: [25, 1.6] }], ['m', 19.6, 28, 'pole', { yards: [18, 1.6] }], ['l', [15.8], 0, 1.6], ['o', [30, 36], 0.72, 6.6, 1.6], ['v', [43, 49.6, 57.6], 0.28, 0.32]],
    guns: [['us4_50', [84, 9.4], 0, 0.05], ['us4_50', 57.4, 0.46, 0.05], ['us21tr', [41.2, 23], 0.66], ['uk47mm', 77.4, 0], ['dcrail', 2.8, 0.35]],
  },
  {
    id: 'sampson', name: 'USS Sampson', num: '63', cls: 'Sampson class', nation: 'USA', type: 'DD', year: 1916, dim: [96.1, 9.1, 2.9], t: [1100, 1225], kts: 29.5, power: '17,500 shp, 2 shafts', crew: 99, range: '2,500 nm at 20 kts',
    blurb: 'Last of the "thousand tonners", raised-forecastle destroyers with four slim funnels and a dozen torpedo tubes. They hunted U-boats from Queenstown and Brest in 1917 and 1918.',
    hull: { z: [0, 3, 72, 2.9, 72, 4.9, 100, 5.5], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.6 },
    parts: [['h', 12.4, 20.4, 0.5, 2], ['h', 28.4, 38.2, 0.32, 2.1], ['h', 45.8, 47.6, 0.32, 2.1], ['h', 38.2, 45.8, 0.32, 0.25, { z: 4.85 }], ['b', 74.6, 79.6, 0.5, 'open', 2, { top: 9 }], ['f', 48, 9.4, 1.9, 1.6, { base: 0.8 }], ['f', 52.7, 9.4, 1.9, 1.6, { base: 0.8 }], ['f', 59.5, 9.4, 1.9, 1.6, { base: 0.8 }], ['f', 64.3, 9.4, 1.9, 1.6, { base: 0.8 }], ['m', 72.4, 29, 'pole', { rake: 0.9, yards: [19, 1.7] }], ['m', 16.6, 29.6, 'pole', { rake: 1, yards: [19, 1.7] }], ['l', [15.2], 0, 1.4], ['l', [75.2], 0, 0.8], ['o', [31, 39.4], 0.24, 7, 0.4], ['v', [50.4, 56, 62], 0.3, 0.32]],
    guns: [['us4_50', [85.4, 8.8], 0, 0.05], ['us4_50', 69, 0.6, 0.05], ['us21tr', [42, 24.6], 0.74], ['uk47mm', [80.8, 18.8], 0], ['dcrail', 2.8, 0.35]],
  },
  {
    id: 'paulding', name: 'USS Perkins', cls: 'Paulding class', nation: 'USA', type: 'DD', year: 1910, dim: [89.6, 8, 2.4], t: [742, 887], kts: 29.5, power: '12,000 shp, 3 shafts', crew: 86, range: '3,000 nm at 16 kts',
    blurb: 'The "flivvers", small oil-burning destroyers whose twin tubes doubled the torpedo battery of the Smiths. Several fought bootleggers for the Coast Guard in the twenties.',
    hull: { z: [0, 1.9, 72.4, 2.2, 72.4, 4.2, 100, 5.1], ports: 1, stern: 'round', sd: 0.42, sw: 0.24, rake: 0.5 },
    parts: [['h', 21, 26.4, 0.5, 2.9], ['b', 72.8, 78.8, 0.5, 'open', 2, { top: 8.8 }], ['f', 45.6, 8.3, 1.8, 1.5, { base: 0.8 }], ['f', 53.2, 8.3, 2.9, 1.6, { base: 0.8 }], ['f', 60.8, 8.3, 1.8, 1.5, { base: 0.8 }], ['m', 72, 21, 'pole', { rake: 0.4, yards: [18.8, 1.7] }], ['m', 20.4, 20, 'pole', { rake: 0.3, yards: [13.2, 1.6] }], ['l', [23], 0, 1], ['l', [74], 0, 0.8], ['o', [51.6, 57], 0.74, 6.2, 0.6], ['v', [36, 41, 47.8], 0.24, 0.32]],
    guns: [['us3_50', [86.6, 17.4, 6.8], 0, 0.05], ['us3_50', 69.8, 0.6, 0.05], ['us18tt', 30, 0], ['us18tt', [40.4, 65.4], 0, 0.05]],
  },
  {
    id: 'asheville', name: 'USS Asheville', cls: 'Asheville class', nation: 'USA', type: 'PG', role: 'Gunboat', year: 1922, paint: 'white', dim: [73.5, 12.6, 3.4], t: [1575, 1760], kts: 12, power: '850 shp, 1 shaft', crew: 159, range: '2,000 nm at 10 kts',
    blurb: 'A roomy little gunboat built to show the flag in the Caribbean and on the China coast. Japanese destroyers caught Asheville alone south of Java in March 1942, and one man of her crew was picked up.',
    hull: { z: [0, 4.8, 20, 4.3, 70, 4.3, 100, 5.3], bow: 'plumb', stern: 'counter', over: 3.4, ports: 2, form: 'cr', sd: 0.5, full: 2.3 },
    parts: [['h', 35.4, 76.6, 0.62, 1.8, { deck: 1 }], ['b', 71, 76.4, 0.6, 'open', 1, { top: 9 }], ['f', 52.6, 20, 2.5, 2.3, { rake: 0.9 }], ['m', 70.4, 36.4, 'pole', { at: 15, r: 1.6, rake: 3, yards: [27, 2.6] }], ['m', 26.6, 37, 'pole', { at: 8.4, r: 1.3, rake: 2.6, yards: [25.6, 2.6] }], ['o', [43, 61.6], 0.82, 9, 1.4], ['v', [47, 57, 66], 0.24, 0.45], ['k', 27.6, 0, 11, -6]],
    guns: [['us4_50', [83, 23.6, 9.8], 0, 0.05], ['uk47mm', [71, 40], 0.6, 0.1]],
  },
  {
    id: 'sacramento', name: 'USS Sacramento', cls: 'Sacramento', nation: 'USA', type: 'PG', role: 'Gunboat', year: 1914, paint: 'white', dim: [69, 12.5, 3.5], t: [1425, 1592], kts: 12.5, power: '950 ihp, 1 shaft, triple expansion', crew: 163, range: '4,000 nm at 10 kts',
    blurb: 'A cheap cruising gunboat that could keep the sea for weeks on little coal. China sailors called her the Galloping Ghost of the China Coast for her one tall thin funnel.',
    hull: { z: [0, 4.4, 30, 4.1, 70, 4.3, 100, 5.2], bow: 'plumb', stern: 'counter', over: 4.6, ports: 2, form: 'cr', sd: 0.48, full: 2.3 },
    parts: [['h', 31, 74, 0.6, 1.5, { deck: 1 }], ['b', 68.8, 74, 0.52, 'open', 2, { top: 10.8 }], ['f', 48.4, 19.8, 2, 2, { rake: 0.7 }], ['m', 66, 36, 'pole', { at: 12.4, r: 1.6, rake: 2, yards: [24.6, 2.8] }], ['m', 28, 36, 'pole', { rake: 2, yards: [25.2, 2.4] }], ['o', [39, 57], 0.84, 9, 1.2], ['v', [44, 53, 62], 0.24, 0.45], ['k', 29, 0, 11, -7]],
    guns: [['us4_50', [79.4, 24.6, 10.4], 0, 0.05], ['uk47mm', [64, 34], 0.56, 0.1]],
  },
  {
    id: 'eagle', name: 'USS Eagle 2', num: ['2', { h: 1.2 }], cls: 'Eagle boats', nation: 'USA', type: 'PG', role: 'Patrol craft', year: 1918, dim: [61.2, 10.1, 2.6], t: [500, 615], kts: 18.3, power: '2,500 shp, 1 shaft', crew: 61, range: '3,500 nm at 10 kts',
    blurb: 'Henry Ford promised to turn these out like motor cars, so their sides are flat plates with hardly a curve. Sixty were finished, nearly all too late for the war they were meant for.',
    hull: { z: [0, 1.7, 30, 2.5, 55, 2.8, 100, 3.3], bow: 'plumb', rake: 0.2, stern: 'transom', over: 0.1, ports: 1, sd: 0.7, sw: 0.6, flare: 1, full: 1.5, plank: false },
    parts: [['h', 29, 37.4, 0.4, 2.1], ['h', 41.6, 49, 0.3, 1.6], ['h', 55, 75.4, 0.9, 1], ['h', 59, 75.4, 0.66, 1.1], ['b', 61.6, 68.2, 0.56, 'us', 1, { top: 7.9 }], ['f', 57.2, 9.9, 1.9, 1.6], ['m', 61.4, 17.4, 'pole', { yards: [15, 1.6] }], ['m', 9, 7.6, 'pole', { yards: [] }], ['o', [45.6], 0.6, 6, 1.4], ['l', [45.6], 0, 1.6], ['v', [40, 53], 0.3, 0.34]],
    guns: [['us4_50', [72.8, 33.4], 0, 0.05], ['us3_50', 24, 0], ['kgun', 16, 0.5], ['dcrail', 3, 0.35]],
  },
];
