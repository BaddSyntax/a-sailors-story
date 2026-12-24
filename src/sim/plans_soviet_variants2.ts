import type { Plan } from './shipplan.ts';

/* Later and rebuilt versions of the big Soviet missile ships, 1967 on. */
export const PLANS_SOVIET_VARIANTS2: Plan[] = [
  {
    id: 'kashinmod', name: 'Stroynyy', cls: 'Kashin class, Project 61M (Modified Kashin)', batch: ['kashin', 'Modified, 61M', 'Two metres longer, with four Styx that fire over the stern, four Gatlings, a towed sonar and a helicopter pad on stilts.'], nation: 'USSR', type: 'DD', role: 'Missile destroyer', year: 1980, dim: [146.2, 15.8, 4.8], t: [4105, 4974], kts: 32, power: '72,000 shp gas turbines, 2 shafts', crew: 320, range: '4,000 nm at 18 kts',
    blurb: 'Six ships of the first turbine destroyer class went back to the yard to learn new tricks. The anti-ship missiles point aft on purpose: the ship was to shadow a carrier, turn away when war came and fire as she ran.',
    hull: { z: [0, 3.2, 44, 3.2, 62, 3.6, 80, 5.2, 100, 6.8], rake: 7, bow: 'raked', stern: 'transom', ports: 1, sd: 0.76, over: 1 },
    parts: [
      ['h', 2, 8.6, 0.86, 2.6], ['h', 8.6, 14, 0.5, 1.8, { w1: 0.24 }], ['p', 5.4, 4.4], ['h', 18.6, 29.6, 0.56, 3.6, { ch: 1.4 }], ['h', 29.6, 36.6, 0.5, 2.2], ['h', 37, 43.2, 0.62, 4, { ch: 0.4 }], ['h', 36, 38.4, 0.26, 5.4], ['h', 51.6, 58, 0.66, 1.8], ['h', 58, 62, 0.6, 2.6], ['h', 61.4, 70.6, 0.76, 5.2, { ch: 1 }], ['h', 70, 81.6, 0.62, 3.2, { ch: 1.6 }],
      ['b', 62.4, 70.2, 0.6, 'late', 1, { top: 11.6 }], ['h', 64, 68.8, 0.36, 3.2], ['h', 70.6, 72.4, 0.2, 2.6],
      ['f', 32.6, 9.6, 5.4, 2.7, { y: 0.4, cap: 'slant', rake: 0.3 }], ['f', 53.8, 12, 5.6, 2.8, { y: 0.42, cap: 'slant', rake: 0.3 }],
      ['h', 40.2, 43, 0.3, 5], ['g', 'peelgroup', 41.6, 0, 0.1], ['g', 'peelgroup', 66.6, 0, 0.1], ['g', 'owlscreech', 37.2, 0, 0.1], ['g', 'owlscreech', 71.5, 0, 0.1],
      ['m', 50.9, 20.6, 'lattice', { at: 20.2, r: 1.3, yards: [18.6, 2.4] }], ['g', 'bignet', 50.9, 0, 20.6], ['m', 59, 23.6, 'lattice', { at: 23.2, r: 2, yards: [22, 3.6] }], ['g', 'headnetc', 59, 0, 24], ['g', 'donkay', 60.4, 0, 19], ['m', 57, 29.6, 'pole', { rake: -0.06 }],
      ['g', 'basstilt', 40.4, 0.44, 0.1], ['g', 'bellshroud', 63, 0.56, 0.3], ['g', 'pk16', 14.6, 0.6, 0.1], ['o', [57.4], 0.8, 7.5, 0.5], ['v', [47.6], 0.4, 0.4], ['w', 87, 0.8],
    ],
    guns: [['ru76t', [83.8, 16.4], 0, 0.1], ['san1', [77.4, 24.4], 0, 0.05], ['ssn2c', 27.6, 0.8, 0.05, { face: 178, rounds: 1 }], ['ssn2c', 33.4, 0.84, 0.05, { face: 178, rounds: 1 }], ['ak630', [38.6, 42.6], 0.86, 1.4], ['ru533q', 47, 0, 0.05], ['rbu6000', 73.6, 0.56, 0.3]],
  },
  {
    id: 'kresta1', name: 'Vladivostok', cls: 'Kresta I class, Project 1134', batch: ['kresta1', 'Kresta I', 'Built against ships: four long-range P-35 missiles in paired tubes under the bridge wings.'], nation: 'USSR', type: 'CG', role: 'Missile cruiser', year: 1969, dim: [155.5, 17, 5.6], t: [5375, 7170], kts: 34, power: '90,000 shp, 2 shafts', crew: 379, range: '5,000 nm at 18 kts',
    blurb: 'Half the missiles of a Kynda but a real defence of her own, and a hangar for a helicopter to find the targets. Four were enough before the submarine became the enemy that mattered and the design was changed into Kresta II.',
    hull: { z: [0, 2.9, 17.4, 3, 18.6, 5, 60, 5.2, 70, 6, 82, 7.2, 90, 8.5, 100, 10.4], rake: 7, bow: 'raked', stern: 'transom', ports: 2, sd: 0.74, over: 1.2 },
    parts: [
      ['p', 5, 5.4], ['h', 13.6, 21, 0.5, 5.2], ['h', 21, 30, 0.62, 2.7], ['h', 29.8, 38, 0.6, 5, { ch: 1 }], ['h', 32.6, 36, 0.34, 3.4], ['h', 38, 60, 0.52, 3.2], ['h', 40, 55, 0.6, 1.2], ['h', 60.4, 81.4, 0.97, 2.4, { ch: 2 }], ['h', 61, 71, 0.56, 3.2, { ch: 1 }],
      ['b', 62.2, 70.4, 0.66, 'late', 1, { top: 14 }], ['h', 61.8, 65, 0.3, 2.6], ['g', 'peelgroup', 34.3, 0, 0.1], ['g', 'peelgroup', 63.4, 0, 0.1],
      ['f', 45, 20.6, 6, 5.4, { cap: 'mack', base: 0.6 }], ['m', 45, 21, 'pole', { r: 0.6 }], ['g', 'bignet', 45, 0, 21], ['m', 50.6, 26.6, 'tower', { at: 26, r: 1.8, yards: [24, 4, 20, 3] }], ['g', 'headnetc', 50.6, 0, 27], ['m', 48.4, 36, 'pole', { rake: -0.03, yards: [31, 1.8] }], ['g', 'scoop', 52.9, 0, 19.8], ['g', 'donkay', 49, 0, 18],
      ['g', 'muffcob', 31, 0.5, 0.1], ['g', 'sideglobe', 47.4, 0.46, 2.2], ['g', 'sideglobe', 53.4, 0.46, 2.2], ['g', 'pk16', 58.4, 0.3, 0.2], ['o', [51.6, 56], 0.84, 8, 0.5], ['v', [41], 0.44, 0.45], ['w', 89.6, 0.9],
    ],
    guns: [['ssn3t', 65, 0.79, 0.1, { z: 8.8, face: 0 }], ['san1', [77.4, 24.4], 0, 0.05], ['ru57_80', 34, 0.82, 1.6], ['ru533t5', 40.4, 0.8, 0.05], ['rbu6000', 87.6, 0.26, 0.1], ['rbu1000', 17.8, 0.72, 0.1]],
  },
  {
    id: 'udaloy2', name: 'Admiral Chabanenko', cls: 'Udaloy class, Project 1155.1 (Udaloy II)', batch: ['udaloy', 'Udaloy II', 'One twin 130 mm gun for two single 100 mm, Moskit anti-ship missiles for the Rastrub, and Kortik guns with missiles of their own.'], nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1999, dim: [163.5, 19.3, 6.2], t: [7700, 8900], kts: 30, power: '68,000 shp gas turbines, 2 shafts', crew: 296, range: '5,000 nm at 14 kts',
    blurb: 'Ten years on the slip and the only one of her kind. The first Russian warship to call at Havana after the Cold War, she went through the Panama Canal in 2008 and has been in the dockyard since 2013.',
    smooth: 1, hull: { z: [0, 4.6, 32, 4.7, 34.6, 7.4, 62, 7.4, 80, 8.4, 100, 9.8], rake: 10, bow: 'raked', stern: 'transom', ports: 1, sd: 0.82, over: 1.2 },
    parts: [
      ['h', 0.8, 12.8, 0.8, 3.2], ['p', 4.8, 6.6], ['h', 12.8, 24.4, 0.76, 6.6, { ch: 0.4 }], ['h', 24.4, 27, 0.7, 3.4], ['h', 23.4, 26.2, 0.24, 8.4], ['h', 35, 46.6, 0.9, 2, { ch: 0.6 }], ['h', 36.6, 44.6, 0.6, 2.6], ['h', 47.2, 53.8, 0.6, 2.6], ['h', 53.6, 61.6, 0.94, 3.4], ['h', 61.6, 66.6, 0.5, 3.4, { ch: 1.4 }], ['h', 54, 65.6, 0.5, 3, { ch: 1.2 }],
      ['b', 57, 65.6, 0.62, 'late', 1, { top: 17.4 }], ['h', 66.6, 77, 0.56, 1.9, { ch: 2 }],
      ['f', 38, 16.6, 5, 4.4, { y: 0.34, cap: 'box' }], ['f', 50.6, 17.6, 5.4, 4.6, { y: 0.34, cap: 'box' }],
      ['m', 42, 30, 'lattice', { at: 29.6, r: 1.7, yards: [28, 3.6, 24, 3] }], ['g', 'topplate', 42, 0, 30.4], ['m', 54.8, 28, 'lattice', { at: 26.6, r: 1.4, yards: [25.6, 5] }], ['g', 'strutpair', 54.8, 0, 28], ['g', 'palmfrond', 56, 0, 22.6],
      ['h', 59, 61, 0.22, 4.4], ['g', 'kitescreech', 60, 0, 0.1], ['g', 'crosssword', 64, 0, 0.1], ['g', 'crosssword', 16, 0, 0.1], ['g', 'football', 55.4, 0.44, 0.2], ['g', 'bellshroud', 58, 0.56, 0.3], ['g', 'pk10', 69, 0.7, 0.1], ['g', 'roundhouse', 20, 0, 0.2],
      ['o', [50], 0.86, 9, 0.5], ['k', 33.4, 0.4, 6, 4], ['v', [35.8], 0.6, 0.5], ['w', 92, 0.9],
    ],
    guns: [['ru130_70', 78.8, 0, 0.2], ['san9', 88, 0, 0.05], ['san9', 29, 0, 0.05], ['ssn22', 65.6, 0.8, 0.1, { face: 0 }], ['kashtan', 45.4, 0.76, 0.1], ['ru533t4', 30.4, 0.78, 0.05], ['rbu12000', 20.6, 0.5, 0.05], ['minekb', 4, 0.8, 0, { z: 4.7 }]], labels: { mine: 'Mine rails' },
  },
  {
    id: 'sovremennyy_a', name: 'Bespokoynyy', cls: 'Sovremennyy class, Project 956A', batch: ['sovremennyy', '956A', 'Longer launch tubes for the improved Moskit, a finer three-dimensional radar and better jammers.'], nation: 'Russia', type: 'DD', role: 'Destroyer', year: 1992, dim: [156.5, 17.2, 6], t: [6500, 7940], kts: 33.4, power: '100,000 shp, 2 shafts', crew: 296, range: '3,920 nm at 18 kts',
    blurb: 'The first of the improved ships, with missiles that flew half as far again. China bought four of this kind, and Bespokoynyy herself became a museum at Kronshtadt in 2018.',
    smooth: 1, hull: { z: [0, 4.6, 17, 4.4, 40, 4.5, 60, 5, 68, 6.8, 84, 7.4, 100, 8.6], rake: 7.6, bow: 'raked', stern: 'transom', ports: 1, sd: 0.8, over: 1.2 },
    parts: [
      ['h', 10.4, 17.6, 0.5, 1, { r: 2 }], ['h', 18.4, 23.4, 0.44, 2.2], ['h', 23.4, 35.6, 0.68, 4.4, { ch: 0.6 }], ['p', 28, 5.6], ['h', 35.6, 41, 0.64, 9.4, { ch: 0.8 }], ['h', 41, 49, 0.56, 3.6], ['f', 42.2, 17, 7, 5.4, { cap: 'box' }], ['h', 49, 58.6, 0.7, 5.2], ['h', 58.6, 66, 0.46, 5.2, { ch: 1.2 }], ['h', 49.4, 65, 0.5, 3, { ch: 1.2 }], ['h', 49.6, 52, 0.4, 7.4],
      ['b', 55, 64.6, 0.62, 'late', 1, { top: 14.6 }], ['h', 54, 60.4, 0.42, 2], ['h', 65, 76, 0.44, 2.9, { ch: 1 }],
      ['m', 37.8, 28, 'lattice', { at: 27, r: 0.9, yards: [28, 1.6] }], ['g', 'topplate', 50.8, 0, 0.6], ['g', 'palmfrond', 53, 0, 2.6], ['g', 'bandstand', 62, 0, 0.1], ['g', 'kitescreech', 58.6, 0, 0.1], ['g', 'frontdome', 56.6, 0.36, 0.1], ['g', 'frontdome', 52.6, 0.46, 0.3], ['g', 'basstilt', 47.6, 0.44, 0.3], ['g', 'football', 38, 0.44, 0.1], ['g', 'pk2', 5, 0.7, 0.1],
      ['o', [45.6], 0.76, 9, 0.6], ['k', 44.6, 0.3, 8, -6, 0.5], ['v', [47.2], 0.3, 0.45],
    ],
    guns: [['ru130_70', 80, 0, 0.1], ['ru130_70', 13.6, 0, 0.05], ['san7', 71.6, 0, 0.05], ['san7', 21.2, 0, 0.05], ['ssn22', 62, 0.83, 0.05, { face: 0 }], ['ak630', 55, 0.86, 1.2], ['ak630', 33.4, 0.88, 1.2], ['ru533t2', 50.4, 0.88, 0.05], ['rbu1000', 24.4, 0.76, 1]],
  },
];
