import type { Plan } from './shipplan.ts';
import { PLANS_INDIA } from './plans_india.ts';

/* Russian frigates and corvettes built since 1990. */
const talwar = PLANS_INDIA.find((p) => p.id === 'talwar')!;
const steregushchiy: Plan = {
  id: 'steregushchiy', name: 'Steregushchiy', cls: 'Steregushchiy class, Project 20380', batch: ['steregushchiy', '20380', 'The first ship, with a Kortik gun and missile mount before the bridge.'], nation: 'Russia', type: 'PG', role: 'Corvette', year: 2008, dim: [104.5, 11.6, 3.7], t: [1800, 2220], kts: 27, power: '24,000 bhp diesel, 2 shafts', crew: 99, range: '3,800 nm at 14 kts',
  blurb: 'The first new surface warship type of the Russian Federation, with a plastic superstructure and as few flat angles as possible for a radar to see. Named after the torpedo boat whose crew was said to have sunk her rather than give her up in 1904.',
  num: '530', smooth: 1, hull: { z: [0, 5, 22, 5, 64, 5.2, 80, 6.2, 100, 7.8], rake: 7, bow: 'raked', stern: 'transom', ports: 0, sd: 0.8 },
  parts: [
    ['p', 7.4, 5.4], ['h', 22, 35.6, 0.96, 4.8, { lean: 0.4 }], ['h', 35.6, 43, 0.96, 2.8, { lean: 0.2 }], ['f', 40, 12.6, 5, 4.4, { cap: 'box' }], ['h', 48, 64.8, 0.96, 4.8, { lean: 0.8, ch: 1 }], ['h', 64.8, 73.4, 0.5, 2.2, { ch: 1, lean: 0.3 }],
    ['b', 50.6, 63.4, 0.84, 'mod', 1, { top: 14.4 }], ['h', 49.6, 59.6, 0.42, 3.2, { lean: 0.5 }], ['h', 50.2, 55, 0.36, 5, { lean: 0.6 }], ['g', 'furke', 52.6, 0, 0.6], ['m', 49.2, 27, 'pole', { yards: [22, 2.6, 24.4, 1.8] }], ['g', 'puma', 57.4, 0, 0.6], ['g', 'monolit', 61.4, 0, 0.1], ['g', 'pk10', 46.4, 0.4, 0.1], ['g', 'cnsat', 33.8, 0, 0.2], ['o', [28], 0.99, 6, -1.8], ['w', 90, 0.7],
  ],
  guns: [['ru100a', 78.6, 0, 0.05], ['kashtan', 70, 0, 0.1], ['uran', 45, 0.34, 0.1, { face: 90 }], ['ak630', 37.6, 0.72, 0.1], ['paket', 20, 0.86, 0.05]], air: [['ka27', 1]],
};
const gepard: Plan = {
  id: 'gepard', name: 'Tatarstan', cls: 'Gepard class, Project 11661', batch: ['gepard', 'Tatarstan', 'As designed: Osa missiles aft, eight Uran amidships and two Gatlings.'], nation: 'Russia', type: 'PG', role: 'Light frigate', year: 2003, dim: [102.2, 13.1, 3.65], t: [1500, 1930], kts: 28, power: '29,300 shp gas turbines and diesel, 3 shafts', crew: 121, range: '4,000 nm at 10 kts',
  blurb: 'Laid down in Tatarstan, far up the Volga, as a successor to the Grisha and Koni. She waited ten years on the slip for money and became flagship of the Caspian flotilla. Vietnam bought four of the type.',
  num: '691', smooth: 1, hull: { z: [0, 3.9, 40, 3.9, 70, 5, 100, 7.4], rake: 7, bow: 'raked', stern: 'transom', ports: 0, sd: 0.78 },
  parts: [
    ['h', 1.6, 18, 0.38, 1.4, { ch: 0.4 }], ['h', 19.4, 45, 0.46, 2.6, { ch: 0.4 }], ['h', 25, 31.4, 0.3, 1.8], ['h', 30.6, 34.6, 0.3, 4], ['h', 43.4, 50, 0.6, 3.4], ['f', 46.7, 11.6, 3.4, 2.8, { y: 0.24, cap: 'slant' }], ['h', 50, 66, 0.92, 2.7, { ch: 0.8, lean: 0.4 }], ['h', 66, 74, 0.6, 2.2, { ch: 0.6 }],
    ['b', 54, 65, 0.66, 'late', 1, { top: 13.2 }], ['h', 50.4, 55, 0.36, 5.4, { lean: 0.6 }], ['m', 52, 20, 'tower', { r: 1.1, yards: [16.6, 2.6] }], ['g', 'crossdome', 52, 0, 20.2], ['m', 50.4, 25, 'pole'], ['g', 'monolit', 58.4, 0, 0.1], ['g', 'basstilt', 62.4, 0, 0.1], ['g', 'palmfrond', 64.2, 0.4, 0.2], ['g', 'popgroup', 32.6, 0, 0.1], ['g', 'pk10', 40, 0.3, 0.1], ['o', [35], 0.8, 5.5, 0.4], ['v', [41.4], 0.2, 0.35], ['w', 89, 0.7],
  ],
  guns: [['ru76_59', 78, 0, 0.1], ['ak630', 71.4, 0, 0.1], ['ak630', 26.8, 0, 0.1], ['san4', 22.2, 0, 0.1], ['uran', 42, 0.76, 0.05, { face: 50 }]],
};
export const PLANS_SOVIET_MODERN: Plan[] = [
  {
    ...talwar, id: 'grigorovich', name: 'Admiral Grigorovich', cls: 'Admiral Grigorovich class, Project 11356R', nation: 'Russia', year: 2016, t: [3620, 4035], crew: 193, num: '494', air: [['ka27', 1]],
    blurb: 'The Indian Talwar brought home for the Black Sea Fleet, with air defence missiles standing in cells instead of on a launcher. Six were ordered, but the turbines came from Ukraine, and only three got theirs before 2014.',
    parts: [['p', 8.4, 6.2], ['h', 19.4, 49, 0.96, 2.7, { lean: 0.4 }], ['h', 19.6, 31, 0.42, 3.4], ['h', 39.6, 46, 0.42, 2.8], ['h', 49, 62, 0.96, 5, { lean: 0.8 }], ['h', 62, 80, 0.56, 2.6, { lean: 0.3 }], ['h', 50.6, 61, 0.62, 2.4], ['b', 53.8, 61.8, 0.8, 'mod', 1, { top: 14.8 }], ['f', 34.4, 14.6, 8, 6, { cap: 'box' }], ['m', 51, 25.4, 'tower', { r: 2.2, yards: [22, 3.6] }], ['g', 'topplate', 51, 0, 25.6], ['m', 53.4, 33, 'pole'], ['g', 'bandstand', 60, 0, 0.2], ['g', 'puma', 56.6, 0, 1.6], ['g', 'frontdome', 44, 0.3, 0.2], ['g', 'frontdome', 55.4, 0.56, 0.2], ['g', 'cnsat', 22.4, 0, 0.3], ['g', 'pk10', 38, 0.7, 0.1], ['o', [43], 0.86, 7.5, 0.3]],
    guns: [['ru100a', 84.4, 0, 0.05], ['shtilvl', 76.4, 0, 0.05], ['uksk', 70.8, 0, 0.05], ['rbu6000', 66, 0, 0.1], ['ak630', 23.6, 0.74, 0.1], ['ru533t2', 37.6, 0.8, 0.05]], labels: { ssm: 'Kalibr missiles' },
  },
  steregushchiy,
  {
    ...steregushchiy, id: 'soobrazitelnyy', name: 'Soobrazitelnyy', cls: 'Steregushchiy class, Project 20381', batch: ['steregushchiy', '20381', 'Twelve cells of Redut missiles before the bridge where the first ship has her Kortik.'], year: 2011, num: '531', t: [1850, 2250],
    blurb: 'The version built in numbers for the Baltic and the Pacific. The new missile needed years of trials, and some ships put to sea with a radar that could not yet guide it.',
    guns: [['ru100a', 78.6, 0, 0.05], ['redut', 69.2, 0, 0.05, { rounds: 12 }], ['uran', 45, 0.34, 0.1, { face: 90 }], ['ak630', 37.6, 0.72, 0.1], ['paket', 20, 0.86, 0.05]],
  },
  gepard,
  {
    ...gepard, id: 'dagestan', name: 'Dagestan', cls: 'Gepard class, Project 11661K', batch: ['gepard', 'Dagestan', 'Eight upright cells for Kalibr cruise missiles in the after house, and one Palma gun in place of the Gatlings and Osa.'], year: 2012, num: '693',
    blurb: 'On 7 October 2015 she and three small Buyans fired 26 cruise missiles from the Caspian across Iran and Iraq at targets in Syria. It was the first use of the Kalibr in war.',
    parts: gepard.parts.map((p): Plan['parts'][number] => (p[0] === 'g' && p[1] === 'popgroup' ? ['g', 'cnsat', 32.6, 0, 0.1] : p)),
    guns: [['ru76_59', 78, 0, 0.1], ['palma', 26.8, 0, 0.1], ['uksk', 37.6, 0, 0.05]], labels: { ssm: 'Kalibr missiles' },
  },
  {
    id: 'buyanm', name: 'Grad Sviyazhsk', cls: 'Buyan-M class, Project 21631', nation: 'Russia', type: 'PG', role: 'Missile corvette', year: 2014, dim: [74.1, 11, 2.6], t: [840, 949], kts: 25, power: '9,900 bhp diesels, water jets', crew: 52, range: '2,500 nm at 12 kts',
    blurb: 'A river gunboat stretched to carry eight cruise missiles that fly further than from Moscow to Paris. Built on the Volga, she can move between the Caspian, the Black Sea and the Baltic by canal, where no treaty counted her.',
    num: '652', smooth: 1, hull: { z: [0, 3, 24, 3.1, 60, 3.6, 100, 5.6], rake: 4, bow: 'raked', stern: 'transom', ports: 0, sd: 0.7, full: 2.8 },
    parts: [
      ['h', 13.8, 24.6, 0.5, 2.3, { ch: 0.4 }], ['h', 24.6, 39.6, 0.92, 2.3, { lean: 0.3 }], ['h', 39.6, 67.4, 0.92, 2.4, { lean: 0.3, ch: 0.8 }], ['h', 42, 50, 0.52, 2.2], ['h', 67.4, 72.6, 0.5, 1.5, { ch: 0.8 }], ['h', 33.8, 38.6, 0.3, 3.4, { lean: 0.3 }], ['b', 51.4, 65.8, 0.62, 'mod', 1, { top: 10.6 }], ['h', 54, 60, 0.36, 3, { lean: 0.5 }], ['m', 56.6, 17.6, 'tower', { r: 1, yards: [15.8, 2.4] }], ['g', 'crossdome', 56.6, 0, 17.8], ['m', 54.6, 22, 'pole'], ['g', 'puma', 63, 0, 0.3], ['g', 'cnsat', 36.2, 0, 0.1], ['g', 'pk10', 14.6, 0.7, 0.1], ['o', [32], 0.5, 5, 0.3], ['w', 90, 0.6],
    ],
    guns: [['ru100a', 78, 0, 0.05], ['uksk', 46, 0, 0.05], ['palma', 27.6, 0, 0.1], ['gibka', 18, 0, 0.1], ['gibka', 70.6, 0, 0.1]], labels: { ssm: 'Kalibr missiles' },
  },
];
