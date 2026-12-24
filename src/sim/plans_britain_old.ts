import type { Plan } from './shipplan.ts';

/* British ships of 1861 to 1905, from the turret ships to the last pre-dreadnoughts. */
export const PLANS_BRITAIN_OLD: Plan[] = [
  {
    id: 'agamemnon08', name: 'HMS Agamemnon', cls: 'Lord Nelson class', nation: 'Britain', type: 'BB', role: 'Pre-dreadnought battleship', year: 1908, dim: [135.2, 24.2, 7.9], t: [16090, 17820], kts: 18, power: '16,750 ihp, 2 shafts, triple expansion', crew: 800, arm: [305, 76, 305],
    blurb: 'Last British pre-dreadnoughts, carrying ten 9.2-inch guns in turrets beside the usual four 12-inch. The Ottoman armistice of 1918 was signed aboard Agamemnon at Mudros.',
    hull: { form: 'pre', bow: 'plumb', rake: 0.6, z: [0, 5.2, 60, 5.6, 100, 7.2], ports: 1, stern: 'round', sd: 0.24 },
    parts: [['h', 33, 66.6, 0.36, 4.2, { deck: 1 }], ['h', 40, 63, 0.46, 0.9, { deck: 1 }], ['h', 32.4, 40, 0.3, 2.4], ['h', 62, 68.4, 0.34, 2.6, { r: 1 }], ['b', 63.4, 68.6, 0.36, 'open', 2, { top: 18 }], ['f', 52, 18.8, 4.7, 3.8, { base: 1 }], ['f', 59.8, 18.8, 4.1, 3.8, { base: 1 }], ['m', 64.2, 56, 'pole', { at: 34, r: 2.8, yards: [31, 7.5, 38, 5.5] }], ['m', 38, 56, 'tripod', { at: 34, r: 2.4, legs: 3.6, yards: [47, 3] }], ['g', 'brrange9', 34, 0, 0.6], ['l', [34.4, 39], 0.26, 0.4], ['l', [62.6], 0.26, 0.5], ['o', [45, 48.6], 0.3, 11, 0.5], ['o', [56], 0.36, 9, 0.5], ['v', [50, 57], 0.16, 0.5], ['n', 8, 86], ['w', 84, 0.9]],
    guns: [['uk12_45', [71.8, 28.2], 0, 0.7], ['uk92_47t', [60.4, 38.6], 0.72, 0.4], ['uk92_47', 49.6, 0.76, 0.4], ['uk12pdr', [42.6, 46.4, 53.6, 57.4], 0.4, 0.1], ['uk12pdr', [34], 0.26, 0.1], ['uk18t', [78, 30], 0.6]],
  },
  {
    id: 'dominion', name: 'HMS Dominion', cls: 'King Edward VII class', nation: 'Britain', type: 'BB', role: 'Pre-dreadnought battleship', year: 1908, dim: [138.3, 23.8, 7.7], t: [15885, 17290], kts: 18.5, power: '18,000 ihp, 2 shafts, triple expansion', crew: 777, arm: [229, 64, 305],
    blurb: 'The class that added 9.2-inch turrets to the standard British battleship, making splashes nobody could tell apart. Their habit of yawing earned them the name of the Wobbly Eight.',
    hull: { form: 'pre', bow: 'plumb', rake: 0.6, z: [0, 4.8, 60, 5.2, 100, 7], ports: 1, stern: 'round', sd: 0.24 },
    parts: [['h', 31, 69.6, 0.46, 3.5, { deck: 1 }], ['h', 32, 39, 0.34, 1.6], ['h', 63.6, 69.2, 0.36, 1.8, { r: 1 }], ['b', 64, 69.6, 0.38, 'open', 2, { top: 14 }], ['f', 53.6, 20.8, 4.6, 4, { cap: 'clinker', base: 1.4 }], ['f', 59.4, 20.8, 4.6, 4, { cap: 'clinker', base: 1.4 }], ['m', 66, 55, 'pole', { at: 26.4, r: 2.8, yards: [23.2, 7.6, 30.6, 5.4] }], ['m', 40.2, 55, 'pole', { at: 25.4, r: 2.2, yards: [40, 2] }], ['g', 'brrange9', 34.4, 0, 0.6], ['l', [38], 0.24, 0.4], ['l', [62.6], 0.34, 0.6], ['o', [44, 47.6], 0.24, 12, 0.5], ['o', [50.4], 0.4, 9, 0.5], ['v', [51, 56.6], 0.26, 0.55], ['n', 12, 90], ['w', 86, 0.9]],
    guns: [['uk12_40t', [74.4, 25.8], 0, 0.8], ['uk92_47', [62.6, 38.8], 0.74, 0.4], ['uk6_45c', [43.6, 47.2, 50.8, 54.4, 58]], ['uk12pdr', [43, 47, 57], 0.4, 0.1], ['uk12pdr', [33.4, 68], 0.34, 0.1], ['uk18t', [80, 28], 0.6]],
  },
  {
    id: 'queen04', name: 'HMS Queen', cls: 'London class', nation: 'Britain', type: 'BB', role: 'Pre-dreadnought battleship', year: 1904, dim: [131.6, 22.9, 7.9], t: [14150, 15400], kts: 18, power: '15,000 ihp, 2 shafts, triple expansion', crew: 714, arm: [229, 51, 254],
    blurb: 'Last step of the Majestic line of battleships. She backed the landings at Anzac in April 1915 and then stiffened the Italian fleet at Taranto.',
    hull: { z: [0, 5.2, 60, 5.5, 100, 6.6], rake: 1.4, ports: 1, stern: 'round', sd: 0.24, plank: true },
    parts: [['h', 30.8, 70.2, 0.56, 2.3, { deck: 1 }], ['h', 31.4, 37, 0.4, 2.4], ['h', 65.4, 70.2, 0.4, 2.4, { r: 1 }], ['b', 65.8, 70, 0.42, 'open', 2, { top: 14.8 }], ['b', 31.6, 35.6, 0.36, 'open', 2, { top: 13.6 }], ['f', 52.4, 21, 4.4, 4, { cap: 'clinker', base: 2 }], ['f', 60.4, 21, 3.8, 3.8, { cap: 'clinker', base: 2 }], ['m', 66.1, 52, 'fight', { at: 30, r: 2.7, yards: [28.8, 7.6, 34, 5.8] }], ['m', 37.2, 52, 'fight', { at: 30, r: 2.7, yards: [28.8, 7.6, 34, 5.8] }], ['o', [41.6, 47], 0.42, 11, 0.9], ['o', [56.4], 0.44, 10, 0.9], ['l', [68.4, 33], 0.34, 0.4], ['v', [49.6, 63.6], 0.24, 0.6], ['n', 8, 90], ['w', 86, 0.8]],
    guns: [['uk12_40t', [75.8, 25.8], 0, 0.8], ['uk6_45c', [33.6, 44, 54.4, 64.4]], ['uk6_45c', [38.4, 66], 0.54, 2.7], ['uk12pdr', [42, 47, 52, 57, 61.4], 0.56, 0.1], ['uk12pdr', [8, 90], 0.4, 0.1], ['uk18t', [80, 28], 0.6]],
  },
  {
    id: 'canopus', name: 'HMS Canopus', cls: 'Canopus class', nation: 'Britain', type: 'BB', role: 'Pre-dreadnought battleship', year: 1900, paint: 'victorian', dim: [128.5, 22.6, 8], t: [13150, 14300], kts: 18, power: '13,500 ihp, 2 shafts, triple expansion', crew: 682, arm: [152, 51, 203],
    blurb: 'Lighter, faster relation of the Majestics, meant for the Far East. Moored in the mud at Port Stanley, Canopus fired the first shots of the Falklands battle in 1914.',
    hull: { z: [0, 5.9, 60, 5.9, 100, 6.6], rake: 1.6, stern: 'round', sd: 0.24, ports: 1 },
    parts: [['h', 31, 68.4, 0.56, 3.9, { deck: 1 }], ['b', 32, 36, 0.4, 'open', 2, { top: 13.8 }], ['b', 63.8, 68, 0.42, 'open', 2, { top: 14.2 }], ['f', 51.4, 21.2, 3.4, 3.8, { base: 1.2 }], ['f', 56.8, 21.2, 2.8, 3.4, { base: 1.2 }], ['m', 63, 45, 'fight', { at: 27.6, r: 2.4, yards: [26.8, 7, 35.2, 5] }], ['m', 36.2, 45, 'fight', { at: 27.6, r: 2.4, yards: [26.8, 7, 34.8, 5] }], ['o', [40.6, 45.6], 0.4, 11, 0.6], ['o', [53.8, 60], 0.5, 9, 0.6], ['v', [48.4, 54.2, 59.6], 0.24, 0.6], ['l', [65.4, 34], 0.36, 0.3], ['n', 12, 82], ['w', 86, 0.8]],
    guns: [['uk12_35t', [73.2, 26.6], 0, 0.8], ['uk6_40c', [33.6, 44.6, 55.6, 65.6]], ['uk6_40c', [48, 58.6], 0.54, 2.7], ['uk12pdr', [42.6, 53.4, 62.6], 0.54, 0.1], ['uk12pdr', [8, 90], 0.4, 0.1], ['uk18t', [80, 28], 0.6]],
  },
  {
    id: 'majestic', name: 'HMS Majestic', cls: 'Majestic class', nation: 'Britain', type: 'BB', role: 'Pre-dreadnought battleship', year: 1896, paint: 'victorian', dim: [128.3, 22.9, 8.2], t: [14890, 16060], kts: 17, power: '12,000 ihp, 2 shafts, triple expansion', crew: 672, arm: [229, 102, 254],
    blurb: 'Nine ships of this class set the pattern that every navy copied until Dreadnought. Majestic was torpedoed off Cape Helles in May 1915 by U 21.',
    hull: { z: [0, 6, 60, 6.1, 100, 7.2], rake: 1.6, stern: 'round', sd: 0.24, ports: 1 },
    parts: [['h', 30.4, 71.2, 0.56, 3.7, { deck: 1 }], ['h', 66.4, 70.8, 0.34, 1.6, { r: 1 }], ['b', 60.6, 67.4, 0.4, 'open', 2, { top: 16.8 }], ['b', 31.6, 36.6, 0.4, 'open', 2, { top: 14 }], ['f', 53.6, 23.2, 3.9, 3.9, { y: 0.29, base: 2.2 }], ['m', 63.8, 49, 'fight', { at: 28, r: 2.6, yards: [25.6, 8, 37.2, 5.6] }], ['m', 37.4, 49, 'fight', { at: 28, r: 2.6, yards: [25.8, 8, 36.8, 5.6] }], ['o', [42.4, 47.4], 0.34, 11, 0.6], ['o', [57.6], 0.4, 9, 0.6], ['v', [45, 59.6], 0.24, 0.9], ['v', [50], 0.12, 0.6], ['n', 12, 82], ['w', 88, 0.8]],
    guns: [['uk12_35t', [76.6, 25.8], 0, 0.8], ['uk6_40c', [32.4, 42.6, 54, 63.8]], ['uk6_40c', [43.6, 61], 0.54, 2.7], ['uk12pdr', [40, 48, 56], 0.54, 0.1], ['uk12pdr', [7, 86, 90], 0.4, 0.1], ['uk18t', [82, 28], 0.6]],
  },
  {
    id: 'centurion94', name: 'HMS Centurion', cls: 'Centurion class', nation: 'Britain', type: 'BB', role: 'Second-class battleship', year: 1894, paint: 'white', dim: [119, 21.3, 7.8], t: [10500, 11200], kts: 18.5, power: '13,000 ihp, 2 shafts, triple expansion', crew: 620, range: '6,000 nm at 10 kts', arm: [305, 64, 152],
    blurb: 'Small, fast battleship built to outgun the cruisers of other powers in the East. She was the flagship on the China Station when her crew marched to Peking in 1900.',
    hull: { z: [0, 5.3, 60, 5.3, 100, 6.4], rake: 1.6, stern: 'round', sd: 0.22, ports: 1 },
    parts: [['h', 32.6, 70.4, 0.52, 3.7, { deck: 1 }], ['b', 66.2, 70.6, 0.42, 'open', 2, { top: 13.4 }], ['h', 34, 39, 0.34, 1.9], ['f', 55.7, 22.2, 3.7, 3.4, { y: 0.27, base: 1.4 }], ['m', 65.9, 42, 'fight', { at: 27.6, r: 2.3, yards: [27.4, 6.6, 32.2, 4.6] }], ['m', 38.4, 42, 'fight', { at: 27.6, r: 2.3, yards: [26.8, 6.2, 32.2, 4.2] }], ['o', [44.6, 50], 0.44, 10, 0.6], ['o', [60], 0.44, 9, 0.6], ['v', [37, 46, 47.8, 58.4, 63], 0.22, 0.7], ['l', [68, 36], 0.34, 0.3], ['n', 12, 78], ['w', 86, 0.7]],
    guns: [['uk10_32t', [74.4, 29.2], 0, 0.7], ['uk47_40c', [45, 56]], ['uk47_40p', [40.4, 50.4, 60.4], 0.76, 0.1], ['us57_45', [36, 64.6], 0.7, 0.1], ['uk47mm', [42, 54], 0.5, 0.1], ['uk18t', [80, 26], 0.6]],
  },
  {
    id: 'repulse94', name: 'HMS Repulse', cls: 'Royal Sovereign class', nation: 'Britain', type: 'BB', role: 'Pre-dreadnought battleship', year: 1894, paint: 'victorian', dim: [125, 22.9, 8.4], t: [14150, 15580], kts: 16.5, power: '11,000 ihp, 2 shafts, triple expansion', crew: 712, range: '4,700 nm at 10 kts', arm: [457, 76, 432],
    blurb: 'High-sided barbette ships of the Naval Defence Act, and the first true pre-dreadnoughts. Their 13.5-inch guns stood open to the sky on pear-shaped barbettes.',
    hull: { z: [0, 5.1, 60, 5.1, 100, 5.8], rake: 1.6, stern: 'round', sd: 0.24, ports: 1, tumble: 0.12 },
    parts: [['h', 29.6, 71.2, 0.5, 3.9, { deck: 1 }], ['b', 65.4, 71, 0.46, 'open', 2, { top: 13.8 }], ['b', 29.6, 34.6, 0.44, 'open', 2, { top: 12.8 }], ['f', 53, 24, 3.4, 3.4, { y: 0.32, base: 1.4 }], ['m', 64.6, 45, 'fight', { at: 28, r: 2.4, yards: [27.6, 7.6, 31.4, 5.6] }], ['m', 36.6, 44, 'fight', { at: 28, r: 2.4, yards: [27, 7.6, 31.6, 5.6] }], ['o', [42.6, 49], 0.4, 11, 0.6], ['o', [58.4], 0.42, 10, 0.6], ['v', [38.8, 45.6, 50, 60], 0.24, 0.75], ['l', [68, 32], 0.36, 0.3], ['t', [76.2, 24.6], 0, 5.4, 1.5], ['n', 12, 82]],
    guns: [['uk135_30', [76.2, 24.6], 0, 0], ['uk6_40c', [42.6, 56.4]], ['uk6_40', [36.6, 50, 64.2], 0.76, 0.1], ['us57_45', [40, 46, 58, 62], 0.5, 0.1], ['us57_45', [8, 88], 0.4, 0.1], ['uk18t', [82, 28], 0.6]],
  },
  {
    id: 'trafalgar90', name: 'HMS Trafalgar', cls: 'Trafalgar class', nation: 'Britain', type: 'BB', role: 'Turret battleship', year: 1890, paint: 'victorian', dim: [109.7, 22.3, 8.7], t: [12590, 12800], kts: 16.75, power: '12,000 ihp, 2 shafts, triple expansion', crew: 577, arm: [508, 76, 457],
    blurb: 'Heaviest armour yet floated, on a hull so low that seas swept the forecastle. The Admiralty expected her and Nile to be the last battleships it would ever build.',
    hull: { z: [0, 3.1, 100, 3.5], rake: 1.8, stern: 'round', sd: 0.3, ports: 1 },
    parts: [['h', 36.8, 66.8, 0.86, 3, { deck: 1, r: 2 }], ['h', 37.4, 66, 0.6, 2.6, { deck: 1 }], ['h', 38, 65.6, 0.7, 0.9, { deck: 1 }], ['b', 61.4, 65.2, 0.46, 'open', 2, { top: 12.6 }], ['f', 54.7, 15.8, 2.9, 3.2, { y: 0.24, base: 0.8 }], ['m', 43.4, 42, 'fight', { at: 26.4, r: 2.4, yards: [25.6, 7, 31, 4.4] }], ['m', 60.6, 24.5, 'pole', { yards: [] }], ['o', [47, 52.6], 0.4, 10, 0.5], ['v', [45, 58], 0.2, 0.6], ['l', [40, 63.6], 0.4, 0.3], ['n', 12, 84]],
    guns: [['uk135_30t', [73.2, 31], 0, 0.6], ['uk47_40c', [45.4, 50.6, 55.8], 0.84, 2.6], ['us57_45', [39.6, 43.6, 58.6, 64], 0.6, 0.1], ['uk47mm', [47, 53], 0.6, 0.1], ['uk18t', [80, 24], 0.6]],
  },
];
