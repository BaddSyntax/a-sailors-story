import type { Plan } from './shipplan.ts';

/** Italy: the ironclads of Lissa, and the battleships up to the first dreadnoughts. */
export const PLANS_ITALY5: Plan[] = [
  {
    id: 'reditalia', name: 'Re d\'Italia', cls: 'Re d\'Italia class', nation: 'Italy', type: 'BB', role: 'Broadside ironclad', year: 1866, paint: 'victorian', dim: [87.5, 16.8, 6.7], t: [5610, 5869], kts: 10.8, power: '1,812 ihp, 1 shaft, simple expansion', crew: 565, range: '1,800 nm at 10 kts', arm: [114, 0, 114],
    flush: 1, blurb: 'A wooden frigate with iron plates, built in New York while America was at war with itself. At Lissa a shot jammed her open rudder, and the Austrian flagship rammed her at full speed; she sank in three minutes with some 400 men.',
    hull: { z: [0, 6.8, 44.9, 6.2, 67.7, 6.5, 100, 7.6], rake: 1, over: 2.2, bow: 'raked', stern: 'round', plank: true, ports: 0, sd: 0.4 },
    parts: [['h', 52.8, 62.4, 0.4, 0.8], ['f', 58, 13.4, 3, 2.8], ['h', 35.1, 38.7, 0.3, 1.2], ['m', 18, 33.3, 'rig', { r: 5.4, gaff: 10 }], ['m', 44.9, 41, 'rig', { r: 10 }], ['m', 78.6, 38.5, 'rig', { r: 10, sprit: 11 }], ['o', [16.4, 28.5], 0.9, 8, 1.4], ['o', [55.5], 0.86, 6, 1], ['v', [50.6, 64.2], 0.2, 0.4]],
    guns: [['it164c', [13.9, 19.2, 24.5, 30, 34.9, 40.2, 45.4, 66.4, 71.5, 76.9, 82.3, 87.2, 92.9], 0, -1.6], ['uk68c', [50.7, 55.9, 60.9], 0, -1.6], ['it164', [88.8, 82.9, 8.9], 0.44, 0.1]],
  },
  {
    id: 'mariapia', name: 'Castelfidardo', cls: 'Regina Maria Pia class', nation: 'Italy', type: 'BB', role: 'Broadside ironclad', batch: ['mariapia', 'As built, 1866', 'Schooner rig, eight-inch and 164 mm guns in a long broadside.'], year: 1866, paint: 'victorian', dim: [81.8, 15.2, 6.4], t: [4192, 4527], kts: 12.1, power: '2,125 ihp, 1 shaft, simple expansion', crew: 485, range: '2,600 nm at 10 kts', arm: [109, 0, 109],
    flush: 1, blurb: 'One of four iron ships that France built for the young kingdom of Italy. All four fought at Lissa in July 1866, where Castelfidardo and her sisters circled and fired for an hour without sinking anything.',
    hull: { z: [0, 5.5, 46.4, 5, 100, 5.8], rake: -2.2, bow: 'ram', stern: 'round', plank: true, ports: 0, sd: 0.34 },
    parts: [['h', 49.5, 59.8, 0.4, 0.8], ['f', 54.6, 11.7, 2.6, 2.6], ['h', 61.9, 64.5, 0.5, 1.8], ['m', 20.6, 27.8, 'rig', { r: 5, gaff: 9 }], ['m', 43.3, 33, 'rig', { r: 8, gaff: 9 }], ['m', 76.3, 33, 'rig', { r: 8, sprit: 5 }], ['o', [12.4, 30.9], 0.9, 8, 1], ['o', [50.5], 0.84, 8, 1], ['v', [47.4, 67], 0.2, 0.4]],
    guns: [['it164c', [18.6, 24.1, 29.7, 35.3, 40.8, 62.9, 68.5, 74, 79.6, 85.2], 0, -1], ['uk68c', [46.4, 52], 0, -1], ['it164', 89.7, 0.4, 0.1]],
  },
  {
    id: 'sanmartino90', name: 'San Martino (1890)', cls: 'Regina Maria Pia class', nation: 'Italy', type: 'BB', role: 'Central battery ironclad', batch: ['mariapia', 'Rebuilt, about 1890', 'Two military masts, breech-loading 6-inch guns in sponsons and a low cut-away side.'], year: 1893, paint: 'victorian', dim: [81.2, 15.2, 6.4], t: [4201, 4527], kts: 12.6, power: '2,620 ihp, 1 shaft, simple expansion', crew: 480, range: '2,600 nm at 10 kts', arm: [109, 0, 109],
    blurb: 'A veteran of Lissa brought up to date about 1890, when her masts and yards made way for two fighting masts and her old guns for quick breech-loaders. She ended as a tender for torpedo boats.',
    hull: { z: [0, 5.9, 29.3, 5.9, 29.3, 4.5, 71.2, 4.5, 71.2, 5.8, 100, 6], rake: -3.6, bow: 'ram', stern: 'round', plank: true, ports: 1, sd: 0.3 },
    parts: [['h', 40.1, 63.9, 0.8, 1.7, { deck: 1 }], ['h', 53.3, 63.9, 0.6, 1.9], ['f', 60.8, 11.1, 2.8, 2.8], ['h', 64.1, 69.6, 0.4, 1.8], ['b', 64.3, 69, 0.5, 'fly', 1, { top: 8.6 }], ['m', 33.1, 28.1, 'fight', { at: 18, r: 1.2, yards: [16.5, 6, 20, 4], gaff: 1 }], ['m', 73.1, 28.1, 'fight', { at: 17.7, r: 1.2, yards: [16.3, 6, 19.3, 4], gaff: 1 }], ['o', [18.3], 0.8, 8, 1.2], ['o', [44.1], 0.6, 8, 1], ['l', [19.1], 0, 1.6], ['v', [50.3, 57.4], 0.3, 0.45]],
    guns: [['uk6_26', [72.3, 32.9], 0.86, 0.1], ['uk6_26c', [62.9, 46], 0, -1.4], ['uk47_40c', [54.1, 36.4], 0, -1.4], ['us57_45', [85.5, 3], 0.3, 0.1], ['uk47mm', [91, 77.8, 24.8, 12.5], 0.7, 0.1], ['uk14t', 89, 0.5]],
  },
  {
    id: 'carignano', name: 'Principe di Carignano', cls: 'Principe di Carignano class', nation: 'Italy', type: 'BB', role: 'Broadside ironclad', year: 1866, paint: 'victorian', dim: [76, 15.1, 7.2], t: [3446, 3912], kts: 10.2, power: '1,968 ihp, 1 shaft, simple expansion', crew: 572, range: '1,200 nm at 10 kts', arm: [121, 0, 121],
    flush: 1, blurb: 'Begun as a wooden frigate and plated on the slip, she led the van at Lissa under Rear-Admiral Vacca. When he turned north early, the gap behind her let Tegetthoff\'s wedge through the Italian line.',
    hull: { z: [0, 5.8, 23.3, 5.2, 69.8, 5.3, 98.1, 6.6], rake: -0.6, bow: 'plumb', over: 1.8, stern: 'round', plank: true, ports: 0, sd: 0.4 },
    parts: [['h', 61.6, 67.4, 0.36, 0.8], ['f', 64.8, 11.9, 2.4, 2.4], ['h', 45.3, 48.8, 0.4, 1.6], ['m', 16.5, 33.7, 'rig', { r: 4.4, gaff: 9 }], ['m', 43, 38.4, 'rig', { r: 6, gaff: 10 }], ['m', 79.3, 38.4, 'rig', { r: 9, sprit: 10 }], ['o', [14.9, 55.3], 0.9, 8, 1.2], ['v', [59.3, 70.9], 0.2, 0.4]],
    guns: [['it164c', [17.3, 22.7, 28, 33.4, 38.7, 44.1, 75.9, 81.4], 0, -1.6], ['uk68c', [49.3, 54.7, 60, 65.5, 70.7], 0, -1.6], ['it164', [88.4, 8.1], 0.5, 0.1]],
  },
  {
    id: 'venezia', name: 'Venezia', cls: 'Roma class', nation: 'Italy', type: 'BB', role: 'Central battery ironclad', year: 1876, paint: 'victorian', dim: [82, 17.4, 7.6], t: [5722, 6151], kts: 13, power: '3,670 ihp, 1 shaft, simple expansion', crew: 551, range: '1,940 nm at 10 kts', arm: [150, 0, 121],
    flush: 1, blurb: 'So long in building that she was changed on the slip from a broadside ship to one with a central box battery of eighteen ten-inch guns. From 1881 she taught the crews of torpedo boats.',
    hull: { z: [0, 6.2, 42, 5.6, 70, 5.9, 94.5, 6.3, 94.5, 4.9, 100, 4.7], rake: -0.6, bow: 'plumb', stern: 'round', over: 1.8, plank: true, ports: 0, sd: 0.36 },
    parts: [['h', 51.3, 59.5, 0.4, 0.8], ['f', 55, 11.5, 2.7, 2.7], ['h', 61.4, 65.3, 0.5, 1.6], ['h', 90.3, 94.3, 0.5, 0.8], ['m', 16.1, 37.8, 'rig', { r: 8, gaff: 9 }], ['m', 42, 45.3, 'rig', { r: 10, gaff: 9 }], ['m', 78.9, 44.1, 'rig', { r: 10, sprit: 11 }], ['o', [6.3, 22.6], 0.9, 8, 1.2], ['o', [56], 0.8, 9, 1], ['v', [49, 67.7], 0.2, 0.4]],
    guns: [['uk10mlc', [30.3, 35.5, 42, 49, 56.2, 62.7, 67.4], 0, -2], ['it220', [81.7, 73.5], 0.62, 0.1], ['uk47mm', [88.7, 11.7], 0.7, 0.1]],
  },
  {
    id: 'affondatore', name: 'Affondatore', cls: 'Affondatore', nation: 'Italy', type: 'BB', role: 'Turret ram', year: 1866, paint: 'victorian', dim: [93.8, 12.2, 6.4], t: [4006, 4307], kts: 12, power: '2,717 ihp, 1 shaft, simple expansion', crew: 309, range: '1,647 nm at 10 kts', arm: [127, 50, 127],
    blurb: 'Her name means Sinker, and an eight-metre ram was her chief weapon. She came straight from London to Lissa, where Admiral Persano changed into her at the last moment without telling his captains, and then never drove the ram home.',
    hull: { z: [0, 4.8, 12.2, 4.7, 12.2, 3.3, 86.7, 3.4, 86.7, 4.8, 100, 5], rake: -4.8, bow: 'ram', stern: 'round', plank: true, ports: 1, sd: 0.3 },
    parts: [['h', 46.5, 50.4, 0.3, 2.4], ['h', 55.9, 59.8, 0.3, 2.4], ['f', 48.6, 15.2, 1.9, 1.9], ['f', 57.8, 15.2, 1.9, 1.9], ['h', 66.7, 70.6, 0.42, 3.4, { r: 2 }], ['h', 34.3, 44.3, 0.42, 1], ['m', 26.1, 34.3, 'pole', { gaff: 1, rake: 0.8 }], ['m', 64.9, 34.5, 'pole', { gaff: 1, rake: 0.6 }], ['o', [5.3, 30.6, 41.6], 0.78, 8, 1.4], ['v', [45.3, 53.1, 61.2], 0.3, 0.4]],
    guns: [['it229s', [78.6, 20.3], 0, 0.1], ['uk47mm', [91.8, 6.1], 0.5, 0.1]],
  },
  {
    id: 'rlauria', name: 'Ruggiero di Lauria', cls: 'Ruggiero di Lauria class', nation: 'Italy', type: 'BB', role: 'Barbette ship', year: 1905, dim: [105.9, 19.8, 8.4], t: [9886, 10997], kts: 17, power: '10,591 ihp, 2 shafts, compound', crew: 507, range: '2,800 nm at 10 kts', arm: [451, 75, 361],
    blurb: 'An improved Duilio with a high forecastle and breech-loaders of 105 tons, already behind the times when she was ready in 1888. The hull served as an oil tank at La Spezia until bombs sank it in 1943.',
    hull: { z: [0, 2.8, 3.6, 2.8, 3.6, 5.2, 27.2, 5.2, 27.2, 3.6, 77.4, 3.6, 77.4, 5.7, 100, 6], rake: -0.8, bow: 'ram', stern: 'round', plank: true, ports: 1, sd: 0.3 },
    parts: [['h', 34, 66.3, 0.92, 0.9, { deck: 1 }], ['h', 28.3, 31.7, 0.5, 4.4], ['h', 69.5, 72.7, 0.5, 4.4], ['h', 46.5, 53.6, 0.3, 4], ['h', 17.4, 69.5, 0.14, 0.4, { z: 8.1 }], ['f', 30, 15.9, 2.4, 3.4, { cap: 'flat' }], ['f', 71.1, 15.9, 2.4, 3.4, { cap: 'flat' }], ['m', 50.6, 41.5, 'fight', { at: 24.2, r: 1.6, yards: [21.9, 7.4, 33.4, 3.3], gaff: 1 }], ['h', 72.9, 77.4, 0.6, 2.2], ['b', 73.3, 77.2, 0.4, 'open', 1, { top: 11.7 }], ['o', [11.5, 21.7], 0.7, 9, 0.8], ['o', [86.5], 0.6, 9, 0.8], ['v', [34, 66.3], 0.24, 0.6], ['k', 15.9, 0.4, 6, -5, 0.4], ['k', 86.5, 0.02, 6, -5, 0.02]],
    guns: [['it431_27', 59.3, 0.36, 0.3, { side: 1, face: 0, arc: 150 }], ['it431_27', 41.2, 0.36, 0.3, { side: -1, face: 180, arc: 150 }], ['uk6_26', 96.5, 0, 0.1], ['uk6_26', 1.7, 0, 0.1], ['uk47_40p', [79.7, 24.9], 0.72, 0.1], ['us57_45', [82.3, 13.2, 6.8], 0.8, 0.1], ['uk47mm', [90.8, 63.1, 37.6], 0.8, 0.1]],
  },
  {
    id: 'filiberto', name: 'Emanuele Filiberto', cls: 'Ammiraglio di Saint Bon class', nation: 'Italy', type: 'BB', year: 1902, dim: [111.8, 21.1, 7.3], t: [9645, 9940], kts: 18.1, power: '13,552 ihp, 2 shafts, triple expansion', crew: 565, range: '5,500 nm at 10 kts', arm: [249, 50, 249],
    blurb: 'Half battleship and half cruiser, begun when money was short: ten-inch guns, eighteen knots and barely three metres of freeboard. She shelled the coast of Libya in 1911 and guarded Venice in the Great War.',
    hull: { z: [0, 4.8, 34.1, 4.1, 67.2, 4, 100, 4.8], rake: -1.4, bow: 'ram', stern: 'round', plank: true, ports: 1, sd: 0.28 },
    parts: [['h', 33.4, 67.8, 0.72, 3.2, { deck: 1 }], ['h', 35.1, 66.1, 0.44, 1.8, { deck: 1 }], ['f', 38.7, 23.3, 3.6, 3.6, { cap: 'band' }], ['f', 62.7, 23.3, 3.6, 3.6, { cap: 'band' }], ['m', 50.7, 46.4, 'fight', { at: 26.2, r: 1.4, yards: [25.8, 8, 34.6, 3.4], gaff: 1 }], ['b', 64.9, 68, 0.5, 'open', 2, { top: 14.4 }], ['b', 33.4, 36.5, 0.4, 'open', 1, { top: 12.5 }], ['o', [44, 50.6, 58.7], 0.5, 10, 1], ['v', [42.3, 56.6], 0.24, 0.8]],
    guns: [['it254_40t', [72.8, 28.5], 0, 1.6], ['uk6_40c', [63, 55.6, 45.2, 38.2], 0.72, 2.7], ['jp120_40', [60.6, 53.7, 47.5, 40.9], 0.62, 0.1], ['us57_45', [78.6, 22.7, 16.5], 0.6, 0.1], ['uk47mm', [92, 8.2], 0.5, 0.1], ['uk18t', [58.9, 42.3], 0.8]],
  },
  {
    id: 'rnapoli', name: 'Napoli', cls: 'Regina Elena class', nation: 'Italy', type: 'BB', year: 1910, dim: [144.6, 22.4, 7.9], t: [12833, 14112], kts: 22.1, power: '19,618 ihp, 2 shafts, triple expansion', crew: 742, range: '10,000 nm at 10 kts', arm: [249, 38, 203],
    blurb: 'Vittorio Cuniberti\'s fast battleship, a step on the way to the all-big-gun ship he proposed in Jane\'s in 1903. With one 12-inch gun at each end, twelve 8-inch along the sides and 22 knots she could catch any cruiser she might meet.',
    hull: { z: [0, 3.4, 30.2, 3.5, 30.2, 4.2, 43, 4.2, 43, 6.6, 56.9, 6.8, 56.9, 4.3, 65.7, 4.5, 65.7, 8.2, 99.9, 8.1], rake: -1.4, bow: 'ram', stern: 'round', plank: true, ports: 2, sd: 0.3 },
    parts: [['h', 30.4, 43, 0.5, 2.4, { deck: 1 }], ['h', 56.9, 65.7, 0.5, 2.6, { deck: 1 }], ['h', 45, 66.1, 0.44, 2.4, { deck: 1 }], ['f', 46.6, 19.8, 3.5, 3.5, { cap: 'band', base: 3 }], ['f', 54.1, 20, 3.5, 3.5, { cap: 'band', base: 3 }], ['f', 61.6, 20, 3.5, 3.5, { cap: 'band', base: 3 }], ['h', 31.6, 35, 0.34, 2.6], ['m', 33.6, 38.8, 'pole', { at: 20.2, r: 1.2, yards: [19.2, 5.4, 27.2, 3.4, 35.4, 2.4], gaff: 1 }], ['b', 65.9, 70.5, 0.5, 'open', 1, { top: 13.2 }], ['o', [40.4], 0.4, 11, 1], ['o', [51.1], 0.34, 9, 1], ['v', [50.5, 57.7], 0.24, 0.6], ['l', [58.7], 0.3, 2], ['n', 28, 72.1]],
    guns: [['it305_40', 74.7, 0, 0.3], ['it305_40', 22.8, 0, 0.8], ['it203_45t', [62.5, 37.4], 0.74, 0.1], ['it203_45t', 49.8, 0.74, 0.1], ['ru75_50c', [54.7, 52.7, 47, 45], 0, -1.6], ['it76_50', [96.1, 90.1, 81.1, 13, 7, 3.6], 0.4, 0.1], ['it76_50', [64.1, 58.1, 44], 0.42, 0.1], ['uk18b', 60.1, 0.6]],
  },
];
