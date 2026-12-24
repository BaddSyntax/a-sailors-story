import type { Plan } from './shipplan.ts';

/** The masted ironclads of the Prussian and Imperial German navies. */
export const PLANS_GERMANY8: Plan[] = [
  {
    id: 'fcarl67', name: 'SMS Friedrich Carl (1867)', cls: 'Friedrich Carl (1867)', nation: 'Germany', type: 'BB', role: 'Armoured frigate', year: 1867, paint: 'victorian', dim: [94.1, 16.6, 8], t: [5971, 6822], kts: 13.5, power: '3,550 ihp, 1 shaft, single expansion', crew: 531, range: '2,210 nm at 10 kts', arm: [127, 0, 114],
    blurb: 'Built at Toulon for Prussia while the two countries were still at peace. In 1870 her engines kept breaking down and she sat out the war in the Jade; later she taught torpedo men their trade for twenty years.',
    hull: { z: [0, 7.4, 30, 6.6, 60, 6.5, 100, 7.2], rake: -3, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 22, 27, 0.3, 1], ['b', 30, 34, 0.6, 'fly', 1, { top: 10.4 }], ['f', 57.2, 14.6, 4.4, 3.4], ['h', 50, 52.6, 0.2, 1.4], ['h', 61, 64, 0.3, 1.6], ['m', 15.6, 43, 'rig', { r: 6.6, gaff: 9 }], ['m', 45.6, 54.4, 'rig', { gaff: 9 }], ['m', 77.6, 51.6, 'rig', { r: 9.6, gaff: 9, sprit: 12 }], ['o', [21, 31], 0.94, 9.5, 1.4], ['v', [54, 66], 0.2, 0.5]],
    guns: [['de21pc', [41, 45.6, 50, 54.2, 58.6, 62.6, 67], 0, -2], ['de21_19', [92, 8], 0, 0.05]], labels: { main: '21 cm battery' },
  },
  {
    id: 'kronprinz67', name: 'SMS Kronprinz (1867)', cls: 'Kronprinz (1867)', nation: 'Germany', type: 'BB', role: 'Central battery ironclad', year: 1867, paint: 'victorian', dim: [89.4, 15.2, 7.9], t: [5767, 6197], kts: 14.3, power: '4,870 ihp, 1 shaft, single expansion', crew: 541, range: '3,220 nm at 10 kts', arm: [127, 0, 124],
    blurb: 'A Thames-built ironclad to a design by Edward Reed, bought to give Prussia a fleet in a hurry. On the way home she lost two masts, and that was the greatest danger she ever met.',
    hull: { z: [0, 5.9, 50, 5.4, 92, 6, 92, 7.2, 100, 7.4], rake: -2.4, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.8 },
    parts: [['b', 61, 64, 0.7, 'fly', 1, { top: 9.2 }], ['h', 40, 47, 0.3, 0.9], ['h', 54, 60, 0.3, 0.9], ['f', 45.2, 12.8, 2.2, 2.6], ['f', 57.7, 12.8, 2.2, 2.6], ['h', 67, 69, 0.3, 1.2], ['h', 25, 28, 0.24, 1.6], ['m', 13, 40, 'rig', { r: 5, gaff: 8 }], ['m', 36.6, 52.4, 'rig', { gaff: 9 }], ['m', 78.4, 50.6, 'rig', { gaff: 9, sprit: 10 }], ['o', [19, 34], 0.94, 9, 1.4], ['v', [50, 60.6], 0.2, 0.5]],
    guns: [['de21pc', [37, 42.4, 48, 53.4, 59, 64.6, 71], 0, -1.2], ['de21_19', [95, 6], 0, 0.05]], labels: { main: '21 cm battery' },
  },
  {
    id: 'kwilhelm69', name: 'SMS König Wilhelm', cls: 'König Wilhelm', nation: 'Germany', type: 'BB', role: 'Broadside ironclad', year: 1869, paint: 'victorian', dim: [112.2, 18.3, 8.6], t: [9757, 10761], kts: 14.7, power: '8,440 ihp, 1 shaft, single expansion', crew: 730, range: '1,300 nm at 10 kts', arm: [305, 0, 150],
    blurb: 'Laid down in London as the Turkish Fatikh and snapped up by Prussia, she was among the strongest ships afloat in 1870. In May 1878, turning to clear two sailing boats off Folkestone, she rammed and sank Grosser Kurfürst.',
    hull: { z: [0, 7.4, 50, 6.8, 79, 7.2, 79, 8, 100, 6.8], rake: -2.4, bow: 'ram', stern: 'round', sd: 0.36, ports: 2, plank: true, full: 1.8 },
    parts: [['h', 24.6, 31.6, 0.4, 1.8], ['b', 66, 69, 0.7, 'fly', 1, { top: 10.4 }], ['h', 54, 60, 0.3, 0.8], ['h', 63, 69, 0.3, 0.8], ['f', 57, 14, 2.6, 2.8], ['f', 66, 14, 2.6, 2.8], ['m', 19.4, 55, 'rig', { r: 9.4, gaff: 11 }], ['m', 45.4, 67, 'rig', { r: 13, gaff: 11 }], ['m', 80.4, 63, 'rig', { r: 11.6, gaff: 11, sprit: 13 }], ['o', [10.6, 37], 0.94, 10, 0.8], ['o', [55], 0.6, 9, 0.8], ['v', [61.4, 63, 71], 0.26, 0.5]],
    guns: [['de24pc', [27, 32, 36.6, 41, 45.4, 49.4, 54, 58.4, 66], 0, -2.2, { b: 'main' }], ['de21_19', [88, 12], 0.4, 0.05, { b: 'sec' }], ['de21_19', 5, 0, 0.05, { b: 'sec' }]], labels: { main: '24 cm battery', sec: '21 cm chase guns' },
  },
  {
    id: 'hansa75', name: 'SMS Hansa (1875)', cls: 'Hansa (1875)', nation: 'Germany', type: 'BB', role: 'Armoured corvette', year: 1875, paint: 'victorian', dim: [73.5, 14.1, 6.8], t: [3950, 4404], kts: 12.7, power: '3,275 ihp, 1 shaft, single expansion', crew: 399, range: '1,330 nm at 10 kts', arm: [152, 0, 114],
    blurb: 'The first armoured ship designed and built in Germany, seven years on the slip at Danzig. Her box of guns stood on two decks, with cut corners that let four of the eight fire nearly ahead or astern.',
    hull: { z: [0, 6, 50, 5.4, 100, 6], rake: -2.6, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 48, 69, 0.97, 1], ['h', 53, 61, 0.36, 1.4], ['f', 57, 13.4, 3.4, 3], ['b', 65, 68, 0.6, 'fly', 1, { top: 10.2 }], ['m', 15.6, 38, 'rig', { r: 7, gaff: 8 }], ['m', 43.2, 47.6, 'rig', { gaff: 9 }], ['m', 82.4, 47.4, 'rig', { gaff: 9, sprit: 10 }], ['o', [12.4], 0.94, 8, 1.2], ['v', [50, 63], 0.3, 0.5]],
    guns: [['de21pc', [53.4, 61], 0, -2.8], ['de21_19', [66.8, 50], 0.86, 0.05]], labels: { main: '21 cm guns' },
  },
  {
    id: 'preussen76', name: 'SMS Preussen (1876)', cls: 'Grosser Kurfürst class', nation: 'Germany', type: 'BB', role: 'Masted turret ship', year: 1876, paint: 'victorian', dim: [96.6, 16.3, 7.2], t: [6821, 7718], kts: 14, power: '5,000 ihp, 1 shaft, single expansion', crew: 500, range: '1,690 nm at 10 kts', arm: [229, 0, 203],
    blurb: 'Three German turret ships with full rig, begun as battery ships and changed on the slip. Grosser Kurfürst had been in service for three weeks when König Wilhelm rammed her in the Channel, and 269 men died.',
    hull: { z: [0, 4.4, 26, 4.4, 26, 4.5, 84.8, 4.8, 84.8, 5.6, 100, 6.8], rake: -1.6, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 45.6, 53.4, 0.36, 2.2], ['f', 55.8, 13.4, 4.2, 3], ['h', 53.4, 59, 0.36, 2.2], ['b', 49, 52, 0.7, 'fly', 1, { top: 10.2 }], ['m', 15.4, 44, 'rig', { r: 7.4, gaff: 9 }], ['m', 36.6, 53, 'rig', { gaff: 9 }], ['m', 81, 49.4, 'rig', { gaff: 9, sprit: 10 }], ['o', [8, 24.4], 0.94, 9.5, 1.3], ['o', [24.4], 0.6, 9, 1.3], ['v', [74, 47], 0.3, 0.5]],
    guns: [['de26_22t', [64.4, 41.6], 0, 0.3], ['de17_25', [93, 4.6], 0, 0.05]], labels: { main: '26 cm turrets', sec: '17 cm chase guns' },
  },
  {
    id: 'kaiser75', name: 'SMS Kaiser (1875)', cls: 'Kaiser class, 1875', nation: 'Germany', type: 'BB', role: 'Central battery ironclad', year: 1875, paint: 'victorian', dim: [89.3, 19.1, 7.9], t: [7645, 8940], kts: 14.6, power: '5,700 ihp, 1 shaft, single expansion', crew: 656, range: '2,470 nm at 10 kts', arm: [254, 38, 203],
    blurb: 'The last German battleships bought abroad, Kaiser and Deutschland came from the Thames in 1875. As flagship in the East, Kaiser led the squadron that landed at Tsingtau in 1897 and took it for Germany.',
    hull: { z: [0, 6.4, 100, 6.6], rake: -2.2, bow: 'ram', stern: 'round', sd: 0.36, ports: 1, plank: true, full: 1.8 },
    parts: [['h', 40, 45, 0.3, 0.9], ['h', 59, 65, 0.3, 0.9], ['f', 42.4, 12.4, 3, 3], ['f', 62.8, 12.4, 3, 3], ['b', 66, 69, 0.7, 'fly', 1, { top: 10.2 }], ['h', 26, 29, 0.24, 2], ['m', 20.6, 46, 'rig', { r: 8, gaff: 10 }], ['m', 49, 55.4, 'rig', { gaff: 10 }], ['m', 79.4, 52, 'rig', { gaff: 10, sprit: 11 }], ['o', [21, 34], 0.94, 9.5, 1.3], ['v', [54, 60], 0.26, 0.5]],
    guns: [['de26pc', [55, 61.4, 70, 77], 0, -1.6, { b: 'main' }], ['de21_19', 5, 0, 0.05, { b: 'sec' }], ['de87_24', [90, 14], 0.8, 0.05, { b: 'light' }]], labels: { main: '26 cm battery', sec: '21 cm stern gun', light: '8.7 cm guns' },
  },
];
