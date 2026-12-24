import type { Plan } from './shipplan.ts';
import { PLANS_ITALY } from './plans_italy.ts';
import { PLANS_ITALY2 } from './plans_italy2.ts';
import { PLANS_ITALY3 } from './plans_italy3.ts';

const old = (id: string) => [...PLANS_ITALY, ...PLANS_ITALY2, ...PLANS_ITALY3].find((p) => p.id === id)!;
const ROMA = old('roma'), ZARA = old('zara'), SPICA = old('spica'), NAVIGATORI = old('navigatori'), AUDACE = old('audace71'), VENETO = old('vveneto');

export const PLANS_ITALY4: Plan[] = [
  {
    ...ROMA, id: 'littorio40', name: 'Vittorio Veneto (1940)', year: 1940, dim: [237.8, 32.8, 9.6], t: [40517, 45029], batch: ['littorio40', 'First pair', 'Lower bow, four old guns for starshell and only sixteen light 20 mm guns.'],
    blurb: 'First of the fast Italian battleships to see action. She fired at British cruisers off Cape Spartivento and Gavdos, was torpedoed on the way home from the second and again by a submarine, and survived the war.',
    hull: { ...ROMA.hull, z: [0, 4.6, 23, 4.8, 23, 6.6, 72, 6.8, 100, 8.6], rake: 3 },
    guns: [['it381_50', [72.4, 64.6, 28.8], 0, [0.8, 4.4, 4.6]], ['it152_55tr', [61.6, 31.6], 0.7, 0.4], ['it90_50', [57, 53, 49, 45, 41, 37], 0.8, 0.1], ['it120_50', [59.4, 34.6], 0.78, 0.1], ['it37t', [55, 51.4, 40.6], 0.44], ['it37t', 20, 0.5], ['it20t', [58.6, 37], 0.34], ['it20t', [80, 18], 0.4]],
  },
  {
    id: 'doria16', name: 'Andrea Doria (1916)', cls: 'Doria class', nation: 'Italy', type: 'BB', batch: ['doria16', 'As built', 'Five turrets, the middle one a deck lower than in the Cavours, and sixteen 6-inch guns in the ends of the hull.'], year: 1916, dim: [176, 28, 9.4], t: [22956, 24729], kts: 21, power: '30,000 shp, 4 shafts', crew: 1233, range: '4,800 nm at 10 kts', arm: [254, 98, 280, 0.2],
    blurb: 'A Cavour with a heavier second battery, 6-inch guns grouped under the end turrets. She and Duilio watched the Austrian fleet from Taranto and Corfu, then went to Constantinople and the Black Sea in 1919.',
    hull: { z: [0, 5, 67, 5.3, 67, 7.7, 100, 8.2], rake: -0.6, bow: 'ram', stern: 'round', ports: 2, sd: 0.3, plank: true, full: 2.4 },
    parts: [['h', 31.4, 42, 0.42, 2.8, { deck: 1 }], ['h', 32, 34.6, 0.3, 4], ['g', 'brrange9', 33.4, 0, 0.3], ['f', 38.4, 25.4, 5.6, 4.6, { cap: 'band', base: 3 }], ['m', 41, 58, 'tripod', { at: 35, legs: 4, r: 1.1, yards: [38, 5] }], ['h', 56.4, 67, 0.44, 2.6, { deck: 1 }], ['f', 58.8, 25.4, 5.6, 4.6, { cap: 'band', base: 1 }], ['b', 63, 67.4, 0.4, 'open', 2, { top: 17.6 }], ['m', 61.6, 58, 'tripod', { at: 35, legs: 4, r: 1.1, yards: [38, 5] }], ['g', 'itdct', 65.2, 0, 0.6], ['k', 40, 0.34, 10, -8, 0.3], ['o', [44, 55], 0.6, 10, 0.6], ['l', [62], 0.36, 3], ['l', [40], 0.24, 5], ['v', [55.4, 36.4], 0.2, 0.6]],
    guns: [['it305_46tr', [76.6, 19.6], 0, [0.2, 0.8]], ['it305_46tr', 47.8, 0, 0.4], ['it305_46t', [70, 27.4], 0, [3.4, 3.8]], ['uk6_45c', [79, 75.4, 71.8, 68.4], 0, -0.4], ['uk6_45c', [30.6, 26.6, 22.6, 18.6], 0, -0.3], ['it76_50', [57.6, 52, 43.6, 36], 0.56], ['uk18b', 62, 0.6]],
  },
  {
    ...ZARA, id: 'pola', name: 'Pola', year: 1932, t: [11545, 14133], batch: ['zara', 'Pola', 'Flagship with a bridge block built back round the fore funnel.'],
    blurb: 'Last of the Zaras, with a wider bridge for an admiral. A torpedo from an Albacore stopped her on 28 March 1941; her sisters came back for her in the dark and met three British battleships instead.',
    parts: [['h', 34, 44.6, 0.44, 2.6, { deck: 1 }], ['h', 49.6, 66, 0.46, 2.6, { deck: 1 }], ['h', 50, 63.6, 0.44, 2.7, { r: 1 }], ['h', 50.2, 58, 0.42, 5.4, { r: 1 }], ['b', 57.8, 62.8, 0.46, 'it', 3, { top: 20.4, r: 1 }], ['h', 58.4, 60.2, 0.2, 4.6], ['g', 'itdct', 59.3, 0, 0.6], ['f', 38.8, 18.8, 5.6, 4, { cap: 'cowl', base: 1.6 }], ['f', 53, 21.6, 5.6, 4, { cap: 'cowl', base: 0.4 }], ['m', 42.4, 41, 'tripod', { at: 24.6, r: 1.6, legs: 2.8, yards: [25, 3.4] }], ['g', 'itdct', 35.4, 0, 3], ['o', [47], 0.64, 10, 0.6], ['o', [44.8], 0.3, 9, 0.6], ['k', 45.8, 0, 9, 5], ['c', 87, 0, 20, 0], ['l', [41], 0.32, 3], ['v', [48.2], 0.26, 0.45], ['w', 81, 0.9]],
  },
  {
    ...SPICA, id: 'alcione', name: 'Lupo', year: 1938, dim: [82, 7.9, 3.1], t: [670, 1050], batch: ['spica', 'Alcione group', 'All four torpedo tubes in two twin mounts on the centre line, so that both sides get the full broadside.'],
    blurb: 'Lupo met the British off Crete on 21 May 1941 with a convoy of fishing boats full of German troops. Hit by eighteen 6-inch shells from three cruisers, she still fired her torpedoes and came home.',
    parts: SPICA.parts.map((q) => (q[0] === 'h' && q[1] === 40.4 ? ['h', 43.4, 46.6, 0.4, 2] : q[0] === 'l' ? ['l', [46], 0, 0.6] : q) as typeof q),
    guns: [['it100_47s', [77.4, 24, 17.4], 0, [0.2, 0.1, 0.1]], ['it450t', [31.2, 39], 0, 0.1], ['it20t', [44.6], 0.24], ['it20t', [50, 70.6], 0.5], ['dcrail', 3, 0.4]],
  },
  {
    ...NAVIGATORI, id: 'navigatori29', name: 'Ugolino Vivaldi', year: 1930, dim: [107.3, 10.2, 3.4], t: [1900, 2540], kts: 38, crew: 173, batch: ['navigatori29', 'As built', 'Narrower and lower forward, with a plumb bow; very fast and very lively in a sea.'],
    blurb: 'Lead ship of the scouts built to catch the French Jaguars, good for 38 knots in calm water. In August 1942 she dashed in to finish the destroyer Pathfinder off Bizerta and came away on fire.',
    hull: { z: [0, 2.4, 59.6, 2.7, 59.6, 5, 100, 5.6], rake: 1, bow: 'plumb', stern: 'cruiser', sd: 0.42, sw: 0.24, ports: 2 },
    guns: [['it120_50t', [75.8, 46.4, 18.2], 0, [0.2, 0.2, 0.2]], ['it533tr', [54.4, 28.4], 0], ['it37s', [42], 0.3], ['it20t', [66], 0.6]],
  },
  {
    ...AUDACE, id: 'ardito72', name: 'Ardito', year: 1973, num: 'D550', batch: ['ardito72', 'As built', 'Two 5-inch guns forward, an American search radar and no anti-ship missiles.'],
    blurb: 'The second Audace as she first appeared, one of the best balanced destroyers of the early 1970s: two fast-firing 5-inch guns, four of 3-inch, a Tartar launcher and two helicopters.',
    parts: AUDACE.parts.map((q) => (q[0] === 'h' && q[1] === 70 ? ['h', 70, 78, 0.5, 2.8] : q[0] === 'g' && q[1] === 'ran3l' ? ['g', 'sps12', 46.2, 0, 20.2] : q) as typeof q),
    guns: [['sm1mr', 27.4, 0, 0.1], ['it127_54', [84, 74.6], 0, 0.1], ['us76_62', [66.4, 48.9], 0.9, 0.1], ['mk32', 24, 0.88, 0.1]],
  },
  {
    ...VENETO, id: 'vveneto70', name: 'Vittorio Veneto (1970)', year: 1970, batch: ['vveneto70', 'As built', 'Guns and missiles of 1969, before the Otomat launchers and the 40 mm mounts.'],
    blurb: 'As she came into service, a large improved Doria with a hangar under the flight deck and a launcher for both Terrier missiles and ASROC forward. One ship was built; a second, Italia, was cancelled.',
    guns: [['terrier', 80.4, 0, 0.1], ['it76_62m', [70.4, 64, 45, 33.2], 0.76, 0.1], ['mk32', 38, 0.86, 0.1]],
  },
  {
    id: 'sangiorgio65', name: 'San Giorgio (1965)', cls: 'San Giorgio class', nation: 'Italy', type: 'DD', role: 'Training destroyer', batch: ['scipione', 'Rebuilt', 'Rebuilt twice after the war, with American 5-inch guns and then diesels and gas turbines for cadets.'], year: 1965, num: 'D562', dim: [142.2, 14.4, 5.2], t: [3950, 4450], kts: 28, power: '31,800 shp, 2 shafts, gas turbines and diesels', crew: 314, range: '4,800 nm at 20 kts',
    blurb: 'The wartime light cruiser Pompeo Magno, turned into a destroyer in 1955 and ten years later into a training ship. Generations of Italian officers made their first cruise in her until 1980.',
    hull: { z: [0, 4, 57.4, 4.2, 57.4, 6.9, 78, 6.9, 100, 7.9], rake: 2.8, stern: 'transom', sd: 0.5, sw: 0.3, ports: 2 },
    parts: [['h', 19.6, 57.4, 0.5, 2.5, { deck: 1 }], ['h', 24.6, 28.4, 0.34, 3.6], ['g', 'mk57', 25.6, 0, 0.3], ['h', 34.2, 39.4, 0.44, 2.4], ['f', 36.8, 15.8, 4.6, 3.2, { cap: 'slant', base: 0.4 }], ['m', 41.2, 26, 'pole', { yards: [20, 2] }], ['h', 43, 47.4, 0.4, 2.2], ['k', 51.4, 0, 7, 9, 0.5], ['h', 57.6, 76, 0.62, 2.8], ['h', 59.4, 75, 0.56, 2.8, { r: 1 }], ['f', 61.4, 16.6, 4.6, 3.2, { cap: 'slant', base: 0.4 }], ['m', 66.6, 28, 'lattice', { at: 24, r: 1.9, yards: [28, 2] }], ['g', 'sps6', 66.6, 0, 28.2], ['g', 'sg', 74, 0, 0.3], ['b', 69.4, 75.4, 0.52, 'late', 1, { top: 14.6 }], ['g', 'mk37_25', 71.4, 0, 0.2], ['h', 77, 81.6, 0.44, 2.6], ['o', [55.6, 42], 0.76, 8, 0.6], ['l', [58.8], 0.3, 0.3]],
    guns: [['us5_38t', [84.8, 17], 0, 0.1], ['it76_62m', [79.6, 22], 0, 0.1], ['it76_62m', 49, 0.6, 0.1], ['menon', 31, 0, 0.1], ['mk32', 63.6, 0.86, 0.1]],
  },
  {
    id: 'pisa', name: 'Amalfi', cls: 'Pisa class', nation: 'Italy', type: 'CA', role: 'Armoured cruiser', year: 1909, dim: [140.5, 21, 7.1], t: [9832, 10600], kts: 23.5, power: '20,000 ihp, 2 shafts', crew: 687, range: '1,400 nm at 21 kts', arm: [200, 130, 160, 0.4],
    blurb: 'Two armoured cruisers from the hand of Orlando, with four 10-inch and eight 7.5-inch guns in turrets; the Greek Averof was their sister. Amalfi was torpedoed off Venice in July 1915 by a German submarine under the Austrian flag.',
    hull: { z: [0, 5.7, 27, 5.7, 27, 8, 71.4, 8, 71.4, 6.3, 100, 6.9], rake: -1, bow: 'ram', stern: 'round', ports: 2, sd: 0.3, full: 2.2 },
    parts: [['h', 28.4, 31.4, 0.3, 2.6], ['g', 'brrange9', 29.8, 0, 0.2], ['m', 40.2, 40, 'pole', { at: 24, r: 0.9, yards: [23.6, 5, 30, 2.6] }], ['h', 43, 66, 0.34, 1.4, { deck: 1 }], ['f', 45.2, 20.4, 4.4, 4.2, { cap: 'band', base: 1.4 }], ['f', 53.8, 20.4, 4.4, 4.2, { cap: 'band', base: 1.4 }], ['f', 62.4, 20.4, 4.4, 4.2, { cap: 'band', base: 1.4 }], ['h', 48, 51, 0.24, 2.6], ['b', 65.6, 71, 0.4, 'open', 1, { top: 13.4 }], ['g', 'brrange9', 68.6, 0, 0.4], ['k', 41.6, 0, 12, 8, 0.2], ['o', [47, 51.6], 0.66, 9, 0.6], ['l', [40], 0.2, 4], ['v', [49.4, 58.2], 0.28, 0.6]],
    guns: [['it254_45t', [75.6, 24], 0, [0.2, 0.2]], ['it190_45t', [57, 37], 0.74, 0.1], ['it76_50', [62.8, 45, 31.6], 0.7, 0.1], ['uk47mm', [66, 42], 0.4, 0.4]],
  },
];
