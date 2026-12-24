import type { Plan } from './shipplan.ts';

/** French ironclads, from Gloire, the first seagoing one of all, to the barbette ships of the 1880s. */
export const PLANS_FRANCE6: Plan[] = [
  {
    id: 'gloire60', name: 'Gloire (1860)', cls: 'Gloire class, ironclad', nation: 'France', type: 'BB', role: 'Broadside ironclad', year: 1861, paint: 'victorian', dim: [79, 17, 8.5], t: [5630, 5630], kts: 13, power: '2,500 ihp, 1 shaft, single expansion', crew: 570, arm: [120, 0, 110],
    blurb: 'The first armoured battleship to go to sea, a wooden ship by Dupuy de Lôme with nearly five inches of iron from end to end. She made every wooden ship of the line useless, and Britain answered with Warrior.',
    hull: { z: [0, 6.6, 17, 6.3, 17, 5.2, 82, 5.2, 82, 6.8, 100, 7.2], bow: 'plumb', rake: 0.4, stern: 'round', sd: 0.4, ports: 0, plank: true },
    parts: [['m', 23.3, 35.4, 'pole', { at: 21, r: 1.3, yards: [], gaff: 9 }], ['m', 43.3, 42.6, 'rig', { r: 11.6 }], ['m', 75.8, 42.6, 'rig', { r: 11.8, sprit: 9.5 }], ['h', 50.4, 58, 0.34, 1.2], ['f', 54.2, 13, 3.8, 3], ['b', 45.4, 48.4, 0.7, 'fly', 1, { top: 9.4 }], ['o', [19.8, 55], 0.94, 9, 1.4], ['v', [51, 57.6], 0.2, 0.4]],
    guns: [['fr164_19c', [15.2, 19.4, 23.6, 27.8, 32.2, 36.4, 40.8, 45, 49.2, 53.6, 57.8, 62, 66.4, 70.4, 74.8, 79.2, 83.6], 0, 0, { z: 1.5, b: 'main' }], ['fr164_19c', 88, 0, 0, { z: 1.5, b: 'main' }]], labels: { main: '6.4-inch battery' },
  },
  {
    id: 'couronne62', name: 'Couronne', cls: 'Couronne', nation: 'France', type: 'BB', role: 'Broadside ironclad', year: 1862, paint: 'victorian', dim: [81, 16.7, 8.2], t: [5983, 6070], kts: 12.8, power: '2,900 ihp, 1 shaft, single expansion', crew: 570, arm: [100, 0, 80],
    blurb: 'First ironclad laid down with an iron hull, ahead of Warrior though finished after her. She served as gunnery school from 1881 and was still afloat as a hulk in 1932.',
    hull: { z: [0, 6.4, 14, 5.8, 88, 5.8, 88, 6.8, 100, 7], bow: 'plumb', rake: 0.4, stern: 'round', sd: 0.38, ports: 0, plank: true },
    parts: [['m', 26.4, 33, 'rig', { r: 6.8, gaff: 9 }], ['m', 47.6, 38.6, 'rig', { r: 8.4 }], ['m', 80.8, 36, 'rig', { r: 7.6, sprit: 9.4 }], ['h', 52, 60, 0.36, 0.7], ['f', 56.4, 11.1, 3.6, 3], ['o', [16.4, 41.6, 65.4], 0.95, 9, 1.4], ['v', [51.4, 61], 0.2, 0.4]],
    guns: [['fr164_19c', [19.2, 23.6, 28, 32.4, 36.6, 41, 45.4, 49.8, 54.2, 58.6, 63, 67.2, 71.4], 0, 0, { z: 2, b: 'main' }], ['fr194sbc', [10.6, 15, 75.6, 80, 84.4], 0, 0, { z: 2 }], ['fr164_19c', [90], 0, 0, { z: 2.4, b: 'main' }]], labels: { main: '6.4-inch battery', sec: 'Smooth-bores' },
  },
  {
    id: 'magenta62', name: 'Solférino', cls: 'Magenta class', nation: 'France', type: 'BB', role: 'Two-decked ironclad', year: 1862, paint: 'victorian', dim: [88, 17.3, 8.6], t: [6715, 6715], kts: 13, power: '3,450 ihp, 1 shaft, single expansion', crew: 674, arm: [120, 0, 110],
    blurb: 'The only ironclads built with two covered gun decks, and the first with a spur ram, though they turned too slowly to use it. Magenta caught fire at Toulon in 1875 and blew up nearly three hours later.',
    hull: { z: [0, 7.6, 10, 7.1, 81, 7.1, 81, 8.2, 100, 8.5], bow: 'ram', rake: 4.6, stern: 'round', sd: 0.38, ports: 0, plank: true },
    parts: [['m', 24.8, 41, 'rig', { r: 10.2, gaff: 10 }], ['m', 44, 47.6, 'rig', { r: 10.8 }], ['m', 74.2, 45, 'rig', { r: 10.4, sprit: 1.6 }], ['b', 47, 52.6, 0.66, 'fly', 1, { top: 11 }], ['h', 53, 58, 0.34, 0.8], ['f', 55.3, 12.8, 3.8, 3], ['h', 8.6, 11.8, 0.24, 1.9], ['o', [16, 34, 65], 0.95, 9, 1.4], ['v', [59.4, 63], 0.2, 0.4]],
    guns: [['fr194sbc', [10.8, 14.4, 17.8, 21.2, 24.8, 80.4, 84.4, 87.6], 0, 0, { z: 1.2 }], ['fr164_19c', [34.4, 45.4, 55.8, 66, 73], 0, 0, { z: 1.1, b: 'main' }], ['fr164_19c', [12.4, 19.2, 26, 33, 40, 47, 54, 60.8, 67.6, 74.4, 77.8, 87.6], 0, 0, { z: 3.6, b: 'main' }]], labels: { main: '6.4-inch battery', sec: 'Smooth-bores' },
  },
  {
    id: 'gauloise67', name: 'Gauloise', cls: 'Provence class', nation: 'France', type: 'BB', role: 'Broadside ironclad', year: 1867, paint: 'victorian', dim: [81.5, 17, 8.4], t: [5700, 6122], kts: 14, power: '3,600 ihp, 1 shaft, single expansion', crew: 579, arm: [150, 0, 110],
    blurb: 'Ten ships of one class, the most numerous French ironclads, improved Gloires with thicker armour. They blockaded the German coast in 1870 and found little to do there; Valeureuse lost the breech of a gun that year.',
    hull: { z: [0, 5.9, 16.4, 5.6, 16.4, 5, 81.4, 5.1, 81.4, 6.3, 100, 7.7], bow: 'plumb', rake: 0.5, stern: 'round', sd: 0.36, ports: 1, plank: true },
    parts: [['m', 22.5, 35.4, 'rig', { r: 6.8, gaff: 9 }], ['m', 43, 40.6, 'rig', { r: 9.8 }], ['m', 75, 37.6, 'rig', { r: 9.4, sprit: 5.6 }], ['h', 52.6, 58.6, 0.4, 1.5], ['f', 56.4, 11.8, 3.6, 3], ['h', 59, 62, 0.5, 2.4], ['o', [11, 32, 67], 0.95, 9, 1.4], ['v', [51.4, 63.6], 0.2, 0.4]],
    guns: [['fr240_19c', [45.4, 57], 0, 0, { z: 1.4, b: 'main' }], ['fr194_20c', [27.6, 36.6, 41, 62, 66.6], 0, 0, { z: 1.4, b: 'sec' }]], labels: { main: '9.4-inch guns', sec: '7.6-inch guns' },
  },
  {
    id: 'ocean70', name: 'Océan', cls: 'Océan class', nation: 'France', type: 'BB', role: 'Central battery ironclad', year: 1870, paint: 'victorian', dim: [90, 17.5, 9], t: [7580, 7775], kts: 14, power: '4,180 ihp, 1 shaft, compound', crew: 778, arm: [200, 0, 150],
    blurb: 'France\'s first ships with the big guns gathered in a box amidships, and four more in raised towers at its corners to fire ahead and astern. A bronze point of twenty tons tipped the ram.',
    hull: { z: [0, 7.3, 88, 7, 100, 8.2], bow: 'ram', rake: 4, stern: 'round', sd: 0.36, ports: 2, plank: true, tumble: 0.04 },
    parts: [['m', 23.3, 40, 'rig', { r: 7.4, gaff: 9 }], ['m', 45.4, 46, 'rig', { r: 10 }], ['m', 76.8, 42.4, 'rig', { r: 10.6, sprit: 9 }], ['h', 51, 60, 0.4, 0.8], ['f', 55.4, 13.2, 4.2, 3.4], ['b', 60.6, 64, 0.6, 'fly', 1, { top: 10.4 }], ['o', [15, 31.6, 55], 0.94, 9, 1.4], ['v', [52, 59], 0.24, 0.5]],
    guns: [['fr274_18c', [52, 58.6], 0, 0, { z: 2.3, b: 'main' }], ['fr240_19', [45.6, 65.6], 0.88, 0.2, { b: 'sec' }], ['fr138_21', [36, 71.6], 0.78, 0.1, { b: 'light' }], ['fr138_21', 86, 0.3, 0.1, { b: 'light' }]], labels: { main: '10.8-inch battery', sec: '9.4-inch barbettes', light: '5.5-inch guns' },
  },
  {
    id: 'richelieu76', name: 'Richelieu (1882)', cls: 'Richelieu, ironclad', nation: 'France', type: 'BB', role: 'Central battery ironclad', year: 1882, paint: 'victorian', dim: [101, 17.45, 8.7], t: [8984, 8984], kts: 13, power: '4,200 ihp, 2 shafts, compound', crew: 750, arm: [220, 0, 160],
    blurb: 'A wooden flagship with twin screws. She burned at Toulon in December 1880, turned over when the water went in on one side, and was raised and rebuilt; sold in 1901, she sank in the Bay of Biscay on the way to the breakers.',
    hull: { z: [0, 8, 13, 7.6, 84, 7.4, 86, 8.4, 100, 9.4], bow: 'ram', rake: 4, stern: 'round', sd: 0.36, ports: 2, plank: true, tumble: 0.04 },
    parts: [['m', 19.6, 45, 'pole', { at: 30, r: 2.4, yards: [36, 4], gaff: 10 }], ['m', 47.2, 48, 'pole', { at: 32, r: 2.6, yards: [38, 5] }], ['m', 80.4, 44, 'pole', { at: 29, r: 2.4, yards: [34, 5] }], ['h', 51, 58, 0.36, 2.4], ['f', 54.3, 17.5, 5, 3.6], ['b', 58, 65.6, 0.62, 'fly', 1, { top: 11 }], ['o', [10, 23.4, 48], 0.94, 9.5, 2.2], ['v', [51.6, 58], 0.44, 0.5]],
    guns: [['fr274_18c', [39.4, 49, 59], 0, 0, { z: 2.9, b: 'main' }], ['fr240_19', [34, 63.4], 0.88, 0.3, { b: 'sec' }], ['fr138_21', [30, 42.4, 72], 0.84, 0.1, { b: 'light' }], ['uk47mm', [94, 88, 4], 0.16, 0.1]], labels: { main: '10.8-inch battery', sec: '9.4-inch barbettes', light: 'Light guns' },
  },
  {
    id: 'colbert77', name: 'Colbert (1877)', cls: 'Colbert class, ironclad', nation: 'France', type: 'BB', role: 'Central battery ironclad', year: 1877, paint: 'victorian', dim: [99, 17.45, 8.8], t: [8750, 8750], kts: 14, power: '4,600 ihp, 1 shaft, compound', crew: 774, arm: [220, 15, 120],
    blurb: 'With her sister Trident the last French battleships built of wood. Colbert flew the admiral\'s flag at the taking of Sfax in July 1881.',
    hull: { z: [0, 6.3, 11, 6.3, 11, 8, 26, 7.8, 86, 7.6, 86, 8.7, 100, 9.2], bow: 'ram', rake: 4, stern: 'round', sd: 0.38, ports: 2, plank: true, tumble: 0.04 },
    parts: [['m', 21, 36, 'pole', { at: 21, r: 1.4, yards: [], gaff: 10 }], ['m', 48.2, 44, 'rig', { r: 9.4 }], ['m', 81.2, 41, 'rig', { r: 9.6, sprit: 8 }], ['h', 58, 66, 0.36, 1.6], ['f', 61.4, 14.2, 4, 3.4], ['b', 65.6, 69.6, 0.6, 'fly', 1, { top: 11 }], ['o', [16.8, 34.4, 50.6], 0.94, 9.5, 1.2], ['v', [57, 67], 0.3, 0.5]],
    guns: [['fr274_18c', [40.2, 49.2, 56.6], 0, 0, { z: 2.5, b: 'main' }], ['fr274_18', 63.4, 0.88, 0.1, { b: 'main' }], ['fr240_19', 7.6, 0, 0.1, { b: 'sec' }], ['fr138_21', [28, 44, 75], 0.82, 0.1, { b: 'light' }]], labels: { main: '10.8-inch guns', sec: 'Stern chaser', light: '5.5-inch guns' },
  },
  {
    id: 'redoutable78', name: 'Redoutable (1878)', cls: 'Redoutable, ironclad', nation: 'France', type: 'BB', role: 'Central battery ironclad', year: 1878, paint: 'victorian', dim: [100, 19.7, 7.8], t: [9224, 9224], kts: 14.7, power: '6,200 ihp, 1 shaft, compound', crew: 705, arm: [355, 60, 240],
    blurb: 'The first warship in the world built mainly of steel. Her sides lean in so far that four guns at the corners of the battery could fire along them; she ended her days at Saigon in 1910.',
    hull: { z: [0, 6.8, 85.6, 6.8, 85.6, 8.1, 100, 8.3], bow: 'ram', rake: 4, stern: 'round', sd: 0.34, ports: 1, plank: true, tumble: 0.14 },
    parts: [['h', 43.4, 68, 0.8, 1.1, { deck: 1 }], ['h', 50.4, 61, 0.5, 1.7, { deck: 1 }], ['m', 26.8, 47.4, 'rig', { r: 9.8, gaff: 12 }], ['m', 45.4, 55, 'rig', { r: 13.8 }], ['m', 82.3, 50.4, 'rig', { r: 13, sprit: 19 }], ['f', 55.7, 19.3, 5.8, 4], ['b', 59.4, 62.8, 0.7, 'fly', 1, { top: 12.4 }], ['o', [26.4, 35], 0.9, 10, 2.4], ['o', [74.6], 0.86, 8, 1.2], ['v', [51.6, 72, 88.6], 0.3, 0.6]],
    guns: [['fr274_18c', [46, 65.4], 0, 0, { z: 2.4, b: 'main' }], ['fr274_18', 56, 0.88, 0.1, { b: 'main' }], ['fr274_18', 13.4, 0, 0.1, { b: 'main' }], ['fr138_21', [20, 33, 71.6], 0.8, 0.1, { b: 'sec' }], ['uk47mm', [91, 5], 0.2, 0.1]], labels: { main: '10.8-inch guns', sec: '5.5-inch guns' },
  },
  {
    id: 'courbet86', name: 'Courbet (1886)', cls: 'Courbet class, ironclad', nation: 'France', type: 'BB', role: 'Central battery ironclad', year: 1886, paint: 'victorian', dim: [98, 21.3, 8.2], t: [9855, 10450], kts: 15.2, power: '8,300 ihp, 2 shafts, compound', crew: 689, arm: [380, 60, 240],
    blurb: 'With Dévastation the largest central battery ships ever built, four 13.4-inch guns looking out of the corners of an armoured box. Dévastation was still in use as a school for stokers after 1900.',
    hull: { z: [0, 6.3, 10, 6.3, 10, 8.6, 83, 8.8, 100, 10.2], bow: 'ram', rake: 4.4, stern: 'round', sd: 0.36, ports: 2, plank: true, tumble: 0.14 },
    parts: [['h', 47, 62.4, 0.66, 1.9, { deck: 1 }], ['h', 51.6, 57.4, 0.34, 3.4], ['h', 10.6, 14.4, 0.34, 2.2], ['m', 23.6, 42.8, 'pole', { at: 26, r: 1.9, yards: [], gaff: 9 }], ['m', 43.2, 46.6, 'pole', { at: 28.4, r: 2.1, yards: [], gaff: 9 }], ['m', 80.8, 43, 'pole', { at: 29, r: 2.1, yards: [], gaff: 9 }], ['f', 54.4, 17.6, 4.4, 3, { y: 0.17 }], ['b', 60, 66, 0.6, 'fly', 1, { top: 13 }], ['o', [19.4, 31.4], 0.8, 10, 1.6], ['o', [54.4, 68], 0.76, 10, 3], ['v', [49, 60, 70, 85], 0.3, 0.6]],
    guns: [['fr340_21c', [46, 65.4], 0, 0, { z: 3.6, b: 'main' }], ['fr274_18', 54, 0.9, 0.1, { b: 'sec' }], ['fr274_18', 7, 0, 0.1, { b: 'sec' }], ['fr138_30', [27, 37, 75], 0.8, 0.1, { b: 'light' }], ['uk47mm', [92, 88, 3], 0.2, 0.1]], labels: { main: '13.4-inch battery', sec: '10.8-inch guns', light: '5.5-inch guns' },
  },
  {
    id: 'duperre83', name: 'Amiral Duperré', cls: 'Amiral Duperré', nation: 'France', type: 'BB', role: 'Barbette ship', year: 1889, paint: 'victorian', dim: [100, 20.4, 8.4], t: [11030, 11030], kts: 14, power: '7,300 ihp, 2 shafts, compound', crew: 660, arm: [550, 60, 300],
    blurb: 'First French battleship with her heavy guns in the open on armoured rings, high above the sea. Her belt was twenty-two inches of iron, but the sides above it had none. In December 1888 one of the 13.4-inch guns blew up and killed six men.',
    hull: { z: [0, 5.8, 75.6, 5.8, 75.6, 7.3, 86.6, 7.3, 86.6, 8.1, 100, 8.4], bow: 'ram', rake: 4, stern: 'round', sd: 0.36, ports: 2, plank: true, tumble: 0.08 },
    parts: [['h', 60.4, 67.4, 0.34, 4.2, { deck: 1 }], ['h', 60.9, 66, 0.34, 3.4], ['h', 42.6, 45.6, 0.2, 0.9], ['m', 25.4, 49, 'pole', { at: 26.8, r: 2, yards: [], gaff: 11 }], ['m', 48.8, 54, 'pole', { at: 28.6, r: 2.1, yards: [], gaff: 11 }], ['m', 84.4, 49, 'pole', { at: 28.6, r: 2.1, yards: [], gaff: 9 }], ['f', 63.6, 20.2, 4.4, 3, { y: 0.16 }], ['h', 67, 72, 0.3, 4.2], ['b', 67.4, 72, 0.28, 'open', 1, { top: 13.4 }], ['o', [28.6, 56.4], 0.84, 10.5, 4], ['v', [52, 58.6, 88.6], 0.26, 0.6]],
    guns: [['fr340_21', 72, 0.72, 1.8, { b: 'main' }], ['fr340_21', [36.6, 18.4], 0, 1.9, { b: 'main' }], ['fr164_28', 94, 0, 0.1], ['fr138_21c', [30.6, 34.6, 38.6, 42.6, 46.4, 50.4, 54.2], 0, 0, { z: 3 }], ['uk47mm', [79, 60, 8], 0.5, 0.1]], labels: { main: '13.4-inch barbettes', sec: '5.5-inch battery' },
  },
  {
    id: 'terrible87', name: 'Requin', cls: 'Terrible class', nation: 'France', type: 'BB', role: 'Barbette coast battleship', year: 1888, paint: 'victorian', dim: [85, 18, 8], t: [7530, 7767], kts: 15, power: '6,500 ihp, 2 shafts, compound', crew: 373, arm: [500, 60, 450],
    blurb: 'Two 16.5-inch guns, the biggest France ever took to sea, on a low hull; they were slow and wore out fast, and were exchanged for 10.8-inch in the nineties. Requin, rebuilt, shelled the Turks from the Suez Canal in February 1915.',
    hull: { z: [0, 3.3, 100, 3.6], bow: 'ram', rake: 0.8, stern: 'round', sd: 0.34, ports: 1, plank: true, tumble: 0.05 },
    parts: [['h', 20.4, 86, 0.66, 1.8, { deck: 1, r: 2 }], ['h', 32.4, 42.4, 0.4, 3, { deck: 1 }], ['h', 55.4, 61.4, 0.4, 5.2], ['h', 62, 73.4, 0.4, 2.6, { deck: 1 }], ['f', 57.5, 14.8, 2, 2, { y: 0.17, cap: 'flat' }], ['f', 60, 14.8, 2, 2, { y: 0.17, cap: 'flat' }], ['m', 34.4, 34.6, 'fight', { at: 22.2, r: 1.7, yards: [] }], ['m', 72.6, 34.6, 'fight', { at: 22.2, r: 1.7, yards: [] }], ['b', 63, 66.6, 0.44, 'open', 1, { top: 10.8 }], ['o', [48.4], 0.6, 10, 0.8], ['v', [44.4, 54], 0.24, 0.6]],
    guns: [['fr420_22', [79, 26], 0, 0.1, { b: 'main' }], ['fr100_26', [68.6, 38], 0.5, 0.1, { b: 'sec' }], ['uk47mm', [71, 41, 53], 0.6, 0.1]], labels: { main: '16.5-inch barbettes', sec: '3.9-inch guns' },
  },
  {
    id: 'marceau91', name: 'Marceau', cls: 'Marceau class', nation: 'France', type: 'BB', role: 'Barbette ship', year: 1891, paint: 'victorian', dim: [101, 20.1, 8.4], t: [10558, 10810], kts: 16, power: '11,000 ihp, 2 shafts, compound', crew: 651, arm: [450, 80, 400],
    blurb: 'Four 13.4-inch guns laid out in a diamond, one at each end and one in a great bulge on either side. The three sisters were ten years building; Marceau served destroyers as a floating workshop in the war of 1914.',
    hull: { z: [0, 5.2, 20, 4.7, 84, 4.7, 100, 5.9], bow: 'ram', rake: 3, stern: 'round', sd: 0.34, ports: 1, plank: true, tumble: 0.14 },
    parts: [['h', 18.8, 86, 0.6, 1.6, { deck: 1, r: 2 }], ['h', 31, 43.6, 0.4, 2.2, { deck: 1 }], ['h', 57.4, 76, 0.42, 2.6, { deck: 1 }], ['f', 65.2, 18.4, 5.4, 4.2, { base: 1.4 }], ['m', 28, 40, 'fight', { at: 23.8, r: 1.8, yards: [] }], ['m', 74.6, 38, 'fight', { at: 23.8, r: 1.8, yards: [] }], ['b', 71, 75.6, 0.44, 'open', 1, { top: 12.4 }], ['o', [32, 41], 0.56, 9.5, 0.7], ['k', 45.4, 0, 9, 8, 0.4], ['v', [38, 59.6, 69.6], 0.26, 0.6]],
    guns: [['fr340_28', [82, 24.4], 0, 0.1, { b: 'main' }], ['fr340_28', 50, 0.86, 1.8, { b: 'main' }], ['fr138_30c', [34, 38, 42.2, 57, 61, 65.2, 69.4, 73.6], 0, 0, { z: 2.3 }], ['uk47mm', [92, 60, 36, 6], 0.24, 0.1]], labels: { main: '13.4-inch barbettes', sec: '5.5-inch battery' },
  },
];
