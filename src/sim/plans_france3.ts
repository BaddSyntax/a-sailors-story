import type { Plan } from './shipplan.ts';

/** France: the battleships of the Great War, and the missile ships of the Cold War. */
export const PLANS_FRANCE3: Plan[] = [
  {
    id: 'danton', name: 'Danton', cls: 'Danton class', nation: 'France', type: 'BB', year: 1914, dim: [146.6, 25.8, 9.2], t: [18318, 19763], kts: 19.2, power: '22,500 shp, 4 shafts', crew: 921, range: '3,370 nm at 10 kts', arm: [270, 48, 300, 0.3],
    blurb: 'Six semi-dreadnoughts with a second battery almost as heavy as the first, turbine driven and five-funnelled. Danton was torpedoed by U 64 off Sardinia in March 1917, and her sisters watched the Otranto straits.',
    hull: { z: [0, 4.3, 21, 4.3, 21, 6.2, 100, 6.2], rake: 0.4, bow: 'plumb', stern: 'round', ports: 2, sd: 0.3, plank: true, tumble: 0.08, full: 2.4 },
    parts: [['h', 22, 27.4, 0.4, 3.2, { deck: 1 }], ['h', 23, 26.4, 0.26, 2.4], ['m', 26.2, 46, 'pole', { at: 27.6, r: 1, yards: [34.8, 5] }], ['h', 28, 66.8, 0.3, 2.2, { deck: 1 }], ['f', 30.4, 19, 4.4, 4, { base: 0.8 }], ['f', 35, 19, 3.8, 3.8, { base: 0.8 }], ['f', 54.3, 19, 4, 3.8, { base: 0.8 }], ['f', 59.4, 19, 4, 3.8, { base: 0.8 }], ['f', 64.8, 19, 4, 3.8, { base: 0.8 }], ['h', 67.2, 73.4, 0.46, 3.4, { r: 1, deck: 1 }], ['b', 67.4, 73, 0.4, 'open', 2, { top: 13.6 }], ['m', 68.8, 43, 'tripod', { at: 25.4, legs: 3, r: 0.9, yards: [35, 5] }], ['g', 'brrange9', 70.6, 0, 0.3], ['g', 'brrange9', 24.6, 0, 0.3], ['k', 42, 0.34, 11, 6, 0.4], ['o', [41.4, 57], 0.44, 10, 1.4], ['o', [39.6], 0.66, 9, 0.6], ['l', [69, 25.4], 0.24, 0.8], ['v', [44.6, 48.6, 51.6], 0.12, 0.5], ['n', 24, 76]],
    guns: [['fr305_45', [77.5, 17.5], 0], ['fr240_50t', [63.2, 49.2], 0.7, 0.2, { stow: 0 }], ['fr240_50t', 31.4, 0.7, 0.2, { stow: 180 }], ['fr75_65c', [58.6, 55.6, 52.6, 45, 42, 39, 36, 27], 0, -0.6]],
  },
  {
    id: 'courbet', name: 'Courbet', cls: 'Courbet class', nation: 'France', type: 'BB', year: 1914, dim: [168, 27.9, 9], t: [22189, 25500], kts: 20, power: '28,000 shp, 4 shafts', crew: 1108, range: '4,200 nm at 10 kts', arm: [270, 70, 320, 0.2],
    blurb: 'France\'s first dreadnoughts, with a turret on each beam. Courbet led the fleet that sank the Austrian cruiser Zenta in August 1914, and ended thirty years later as part of the breakwater off Normandy.',
    hull: { z: [0, 4.8, 25.6, 4.8, 25.6, 6.7, 60, 6.8, 100, 6.3], rake: 0.6, bow: 'plumb', stern: 'round', ports: 2, sd: 0.3, plank: true, full: 2.4 },
    parts: [['h', 31.8, 35.8, 0.4, 6.4], ['h', 32.4, 35, 0.3, 2], ['m', 33.6, 38, 'pole', { at: 25.4, r: 0.8, yards: [29.4, 4] }], ['h', 38.6, 70.6, 0.42, 4, { deck: 1 }], ['f', 46.2, 21, 4.2, 4.2, { base: 1 }], ['m', 55.2, 47, 'tripod', { at: 28, legs: 4.4, r: 1, yards: [31.6, 6] }], ['f', 59.2, 21, 4, 4.4, { base: 1 }], ['f', 63.8, 21, 4, 4.4, { base: 1 }], ['b', 65.8, 70.6, 0.4, 'open', 3, { top: 18.2 }], ['g', 'frdct5', 68, 0, 0.3], ['g', 'brrange9', 33.4, 0, 0.3], ['k', 41.8, 0.3, 14, 14, 0.3], ['o', [38.6], 0.6, 11, 0.6], ['o', [42.6], 0.3, 10, 0.5], ['l', [66.6], 0.3, 2], ['l', [33.6], 0.14, 0.4], ['v', [49.4, 52.6, 43.6], 0.2, 0.6]],
    guns: [['fr305_45', [80.5, 74.4, 28.6, 21.8], 0, [0.7, 3.9, 2, 0.4]], ['fr305_45', 51.5, 0.66, 0, { stow: 0 }], ['fr138_55c', [84.4, 71.2, 68.6, 63.4, 60.6, 57.8, 46, 43.4, 36.6, 34, 31.4], 0, -0.4], ['us57_45', [66, 40], 0.36], ['uk18b', 60, 0.6]],
  },
  {
    id: 'bretagne', name: 'Bretagne', cls: 'Bretagne class', nation: 'France', type: 'BB', year: 1916, dim: [166, 26.9, 8.9], t: [23230, 25000], kts: 20, power: '29,000 shp, 4 shafts', crew: 1133, range: '4,700 nm at 10 kts', arm: [270, 70, 340, 0.2],
    blurb: 'Three super-dreadnoughts that carried ten 13.4-inch guns on the hull of the Courbets, all on the centre line. Bretagne blew up under British shells at Mers-el-Kébir in July 1940 with nearly a thousand of her crew.',
    hull: { z: [0, 4.4, 25.4, 4.4, 25.4, 6.8, 100, 6.5], rake: 0.6, bow: 'plumb', stern: 'round', ports: 2, sd: 0.3, plank: true, full: 2.4 },
    parts: [['h', 31.4, 35.2, 0.4, 3.6], ['m', 31.8, 50, 'pole', { at: 32, r: 1, yards: [32, 5] }], ['h', 36.4, 47.6, 0.36, 2.2, { deck: 1 }], ['f', 45.3, 20.6, 5, 4.6, { base: 1 }], ['h', 55, 71, 0.44, 2.2, { deck: 1 }], ['f', 62.3, 20.6, 6.4, 4.8, { base: 1.4 }], ['h', 65.4, 71, 0.4, 2.8], ['b', 65.6, 70.6, 0.4, 'open', 2, { top: 16.6 }], ['m', 65.8, 50, 'tripod', { at: 31, legs: 4.4, r: 1.1, yards: [32, 6] }], ['g', 'frdct5', 68.4, 0, 0.3], ['g', 'brrange9', 33.6, 0, 0.5], ['k', 42.4, 0.3, 13, 12, 0.3], ['o', [37.2], 0.56, 11, 0.6], ['o', [40.6], 0.24, 10, 0.5], ['l', [66.6], 0.3, 2.2], ['l', [34.6], 0.3, 0.8], ['v', [57.4, 59.2, 42.6], 0.26, 0.6]],
    guns: [['fr340_45', [81.3, 74.6, 51.4, 27.8, 21.5], 0, [0, 3.4, 3.2, 2.6, 0]], ['fr138_55c', [84.6, 71.4, 68.6, 63.4, 60.6, 57.8, 47, 44, 37, 34, 31], 0, -0.4], ['us57_45', [56.6, 38.6], 0.3], ['uk18b', 60, 0.6]],
  },
];
