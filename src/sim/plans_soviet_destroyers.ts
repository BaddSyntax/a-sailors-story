import type { Plan } from './shipplan.ts';
import { PLANS_RUSSIA3 } from './plans_russia3.ts';

/* Soviet destroyers rebuilt between 1957 and 1975 for missiles and for hunting submarines. */
const of = (id: string) => PLANS_RUSSIA3.find((p) => p.id === id)!, kotlin = of('kotlin'), kildin = of('kildin'), kanin = of('kanin'), skoryy = of('skoryy');
/** Bridge, fore funnel and foremast of the Kotlin hull, the same in all its versions. */
const fore: Plan['parts'] = [
  ['h', 56, 61, 0.5, 3], ['h', 60.8, 70, 0.62, 2.4], ['h', 70, 77.4, 0.4, 3.4], ['b', 61, 69.8, 0.58, 'late', 2, { top: 12.6 }], ['h', 62, 65, 0.32, 1.4], ['g', 'sunvisor', 63.6, 0, 0.3], ['g', 'hawkscreech', 67.8, 0, 0.7],
  ['f', 58, 13, 4.6, 3.2, { rake: 0.6, cap: 'slant', base: 1 }], ['m', 60.6, 20.6, 'lattice', { at: 19.6, r: 1.4, k: 0.3, yards: [18.6, 3] }],
];
const kotlinSam: Plan = {
  id: 'kotlinsam', name: 'Nesokrushimyy', cls: 'Kotlin class, Project 56A (SAM Kotlin)', batch: ['kotlin', 'SAM Kotlin', 'The after turret and guns gave way to a twin Volna launcher over its magazine, with the guiding radar on a pyramid amidships.'], nation: 'USSR', type: 'DD', role: 'Missile destroyer', year: 1968, dim: kotlin.dim, t: [2890, 3447], kts: 36, power: kotlin.power, crew: 299, range: '3,420 nm at 14 kts',
  blurb: 'Eight Kotlins were turned into air defence ships between 1960 and 1972, a cheap way to get missiles to sea while the Kashins were building. One went to Poland as Warszawa.',
  hull: kotlin.hull,
  parts: [
    ['h', 9.6, 12.6, 0.36, 2.2], ['h', 12.6, 17.4, 0.66, 2.8], ['h', 17.4, 30, 0.72, 4, { ch: 0.4 }], ['h', 30, 34, 0.5, 2.6], ['h', 34, 40, 0.5, 3.6], ['f', 37.4, 11, 4.4, 3.2, { rake: 0.6, cap: 'slant' }],
    ['h', 41, 49.2, 0.52, 4], ['h', 42, 47.4, 0.36, 3.6], ['h', 42.8, 46.6, 0.26, 3.2], ['g', 'peelgroup', 44.6, 0, 0.1], ...fore, ['g', 'headnetc', 60, 0, 21], ['g', 'don2', 59, 0, 15.8], ['m', 56.8, 26, 'pole', { rake: 0.02 }],
    ['o', [40], 0.84, 7.5, 0.5], ['v', [48.2, 32.4], 0.3, 0.35], ['w', 87, 0.7],
  ],
  guns: [['ru130_58t', 82.6, 0, 0.2], ['san1', 22, 0, 0.05], ['ru533q', 53, 0, 0.05], ['ru45_85q', 72.6, 0, 0.05], ['rbu6000', 70.8, 0.78, 0.1]],
};
export const PLANS_SOVIET_DESTROYERS: Plan[] = [
  kotlinSam,
  {
    ...kotlinSam, id: 'warszawa70', name: 'ORP Warszawa', cls: 'Kotlin class, Project 56AE (SAM Kotlin)', batch: ['kotlin', 'Poland', 'The Soviet Spravedlivyy, sold in 1970 with her Volna missiles.'], nation: 'Poland', year: 1970, num: '275',
    blurb: 'Poland\'s first missile destroyer and for sixteen years its largest warship. She was Spravedlivyy in the Baltic Fleet before the sale, and in 1984 fired two missiles in the open sea and hit with both.',
  },
  {
    ...kotlin, id: 'kotlinmod', name: 'Blestyashchiy', cls: 'Kotlin class, Project 56PLO (Modified Kotlin)', batch: ['kotlin', 'Modified, 56PLO', 'Rockets against submarines on the bow and stern, one bank of torpedo tubes less and a new house in its place.'], year: 1962, t: [2700, 3280],
    blurb: 'Fourteen destroyers of the class gave up five torpedoes and their depth charge throwers for rocket launchers that fire ahead of the ship. Some later carried a small helicopter pad on the stern for trials.',
    parts: [['h', 22.6, 29.4, 0.46, 2.4], ['h', 29.4, 33.6, 0.5, 3.8], ['h', 35.6, 49, 0.5, 2.6], ['h', 41.6, 45, 0.3, 3.4], ['g', 'hawkscreech', 43.4, 0, 0.5], ['f', 37.6, 10.8, 4.6, 3.2, { rake: 0.6, cap: 'slant' }], ['m', 47, 18.6, 'lattice', { at: 18, r: 1 }], ['g', 'slimnet', 47, 0, 18.8], ...fore, ['g', 'ballend', 60.6, 0, 20.8], ['g', 'don2', 59, 0, 15.8], ['m', 57.4, 23.4, 'pole'], ['o', [55], 0.84, 7.5, 0.5], ['v', [40, 34.6], 0.4, 0.35], ['w', 87, 0.7]],
    guns: [['ru130_58t', [82.6, 18.4], 0, [0.2, 0.2]], ['ru533q', 53, 0, 0.05], ['ru45_85q', [72.6, 26.4], 0, 0.05], ['ru45_85q', 45, 0.62], ['rbu2500', 88.6, 0.3], ['rbu1000', 10, 0.5], ['minekb', 5, 0.5]],
  },
  {
    ...kildin, id: 'kildinmod', name: 'Neulovimyy', cls: 'Kildin class, Project 56U (Modified Kildin)', batch: ['kildin', 'Modified, 56U', 'The great rail aft was replaced by two twin 76 mm turrets, and four Styx in tubes fire over the stern.'], year: 1977, t: [2940, 3480], kts: 36,
    blurb: 'Three ships were given modern missiles in the 1970s at Sevastopol. The fourth sister, Neuderzhimyy, stayed in the Pacific with her old jet-engined ones until 1978.',
    parts: [
      ['h', 7.6, 12.6, 0.4, 1.8], ['h', 20.4, 26.8, 0.44, 2.5], ['h', 26.8, 34, 0.5, 5.4], ['h', 34, 41, 0.5, 3.6], ['f', 36.4, 11.4, 4, 3, { rake: 0.4, cap: 'slant' }], ['h', 41.4, 49, 0.46, 3], ['h', 41.8, 44.6, 0.28, 3.8], ['g', 'hawkscreech', 43, 0, 0.1], ['m', 47, 14.8, 'lattice', { at: 14.4, r: 1.1 }], ['g', 'slimnet', 47, 0, 15],
      ['h', 54, 60, 0.46, 3], ['h', 59.6, 70, 0.6, 2.6], ['h', 70, 78, 0.5, 3], ['h', 78, 84, 0.34, 2.2], ['b', 62, 70, 0.54, 'late', 2, { top: 12.8 }], ['g', 'hawkscreech', 66.4, 0, 0.6], ['f', 56.6, 12.8, 4, 3.2, { rake: 0.4, cap: 'slant', base: 1 }], ['m', 60.4, 21.6, 'lattice', { at: 19.6, r: 1.8, yards: [18.6, 3] }], ['g', 'headnetc', 60.4, 0, 21.8], ['g', 'don2', 62.2, 0, 16.6], ['m', 57.6, 28.6, 'pole'],
      ['o', [61.6], 0.86, 7.5, 0.5], ['v', [39.6, 55], 0.3, 0.35], ['w', 88, 0.7],
    ],
    guns: [['ru76t', [16.8, 23.4], 0, [0.1, 0.1]], ['ssn2c', 30, 0.82, 0.05, { face: 178 }], ['ssn2c', 37.4, 0.84, 0.05, { face: 178 }], ['ru57_70q', [80.8, 72.8], 0, 0.05], ['ru57_70q', 45.4, 0.66], ['ru533t2', 53, 0.74], ['rbu2500', 86.4, 0.34]],
  },
  {
    ...kanin, id: 'krupnyy', name: 'Gremyashchiy', cls: 'Krupnyy class, Project 57bis', batch: ['krupnyy', 'As built', 'A launcher for eight-metre KSShch anti-ship missiles at each end, and four quadruple 57 mm guns.'], year: 1960, t: [3500, 4192], kts: 34.5, crew: 310, range: '5,000 nm at 14 kts',
    blurb: 'Twelve winged missiles, each with the engine of a small jet fighter, made her the hardest-hitting destroyer in the world on paper. Ten years on all eight ships were rebuilt with other weapons.',
    parts: [
      ['h', 0.5, 6.8, 0.8, 2.6, { z: 3.2 }], ['p', 3.4, 4.6], ['h', 20, 29, 0.7, 4.4, { ch: 0.4 }], ['h', 29, 33.4, 0.44, 2.7], ['h', 33.8, 39.4, 0.5, 6], ['h', 39.4, 48.6, 0.5, 3], ['f', 35.6, 11, 4, 3.2, { rake: 0.3, cap: 'slant', base: 1 }], ['h', 40.6, 43, 0.26, 4], ['g', 'hawkscreech', 41.7, 0, 0.1],
      ['m', 46.2, 17, 'lattice', { at: 16.6, r: 1.2, yards: [14, 2] }], ['g', 'slimnet', 46.2, 0, 17.2], ['h', 53, 60, 0.5, 3.2], ['h', 58, 65.6, 0.62, 3], ['h', 65.6, 78, 0.6, 4.6, { ch: 1 }], ['b', 59, 65.6, 0.56, 'late', 2, { top: 12.8 }], ['h', 60, 62.4, 0.3, 1.4], ['g', 'halfbow', 61.2, 0, 0.3], ['g', 'hawkscreech', 64, 0, 0.5],
      ['f', 54.4, 12.8, 4, 3.2, { rake: 0.3, cap: 'slant', base: 1 }], ['m', 57.4, 22.6, 'lattice', { at: 21, r: 2, yards: [20, 3.4] }], ['g', 'mr300', 57.4, 0, 22.8], ['g', 'don2', 58.6, 0, 17], ['m', 54.8, 29, 'pole'], ['o', [38], 0.86, 7.5, 0.5], ['v', [49.6], 0.3, 0.4], ['w', 88.6, 0.8],
    ],
    guns: [['ssn1', 16.4, 0, 0.1], ['ssn1', 82.4, 0, 0.1], ['ru57_70q', 31.2, 0, 0.05], ['ru57_70q', 45, 0.62], ['ru57_70q', 68.4, 0, 0.1], ['ru533tr', 51.4, 0.72, 0.05], ['rbu2500', 74, 0.82]],
  },
  {
    ...skoryy, id: 'skoryymod', name: 'Bezboyaznennyy', cls: 'Skoryy class, Project 31 (Modified Skoryy)', batch: ['skoryy', 'Modified, 31', 'Five radar-laid 57 mm guns for the old flak, rockets before the bridge, and one bank of tubes less.'], year: 1960, t: [2340, 3090], kts: 34, crew: 260,
    blurb: 'Eight of the seventy were rebuilt round 1959 as submarine hunters that could also listen in on other people\'s radio. The rest were judged too old already, or were given away.',
    parts: [['h', 20, 31.4, 0.52, 3], ['h', 25.6, 29.4, 0.24, 2.6], ['g', 'hawkscreech', 27.6, 0, 0.6], ['h', 37, 50, 0.46, 3.8], ['h', 51.6, 56.6, 0.44, 4], ['h', 56.6, 64, 0.48, 4.6], ['h', 64, 80, 0.62, 2.6], ['b', 65.2, 76.4, 0.56, 'late', 1, { top: 10.8 }], ['g', 'foureyes', 67.6, 0, 0.7], ['f', 41, 10.8, 4.8, 3, { rake: 0.7, cap: 'slant' }], ['f', 59.4, 11.6, 4.8, 3, { rake: 0.7, cap: 'slant' }], ['m', 44.4, 17, 'lattice', { at: 16.4, r: 1 }], ['g', 'slimnet', 44.4, 0, 17.2], ['m', 64, 20.4, 'lattice', { at: 19, r: 1.2, yards: [18, 2.4] }], ['g', 'ballend', 64, 0, 20.6], ['g', 'don2', 65.8, 0, 15], ['m', 61.6, 22.6, 'pole'], ['o', [54], 0.84, 7.5, 0.5], ['v', [48.6], 0.3, 0.35], ['w', 87, 0.7]],
    guns: [['ru130_50t', [83, 16.6], 0, [0.2, 0.2]], ['ru533q', 34.6, 0, 0.05], ['ru57_70', 22, 0, 0.05], ['ru57_70', 27.4, 0.76, 0.1], ['ru57_70', 47, 0.6, 0.1], ['rbu2500', 78.4, 0.5, 0.1], ['rurail', 3, 0.4]],
  },
];
