import type { Plan } from './shipplan.ts';

/* Chinese and Siamese cruisers, gunboats and destroyers of 1876 to 1916 from Conway. */
export const PLANS_CHINA2: Plan[] = [
  {
    id: 'jiyuan', name: 'Jiyuan', cls: 'Jiyuan', nation: 'China', type: 'CL', role: 'Protected cruiser', year: 1885, paint: 'victorian', dim: [71.9, 10.4, 5.2], t: [2300, 2440], kts: 16.5, power: '2,800 ihp, 2 shafts, compound', crew: 200, range: '1,700 nm at 10 kts', arm: [0, 76, 356],
    blurb: 'Built at Stettin beside the two great Chinese battleships. She opened the war of 1894 in a fight off Pungdo, came away with her steering shot to pieces, and left the battle of the Yalu early, for which her captain lost his head. The Japanese used her as Sai Yen.',
    hull: { z: [0, 3.4, 60, 3.2, 100, 3.8], rake: 2.2, over: 1, form: 'cr', bow: 'ram', stern: 'round', ports: 1, plank: true },
    parts: [['h', 22, 60, 0.62, 2.3, { deck: 1 }], ['h', 32, 42, 0.36, 0.8], ['b', 55, 59.4, 0.8, 'fly', 1, { top: 10 }], ['f', 37, 15, 2.8, 2.6], ['m', 50, 31, 'fight', { at: 18, r: 1.6, yards: [13, 4, 24, 2.8] }], ['o', [27, 44], 0.84, 7.5, 1.4], ['v', [32, 42.6], 0.3, 0.5]],
    guns: [['cn210_35t', 70, 0, 0.3], ['cn150_35', 13, 0, 0.3], ['uk12pdr', [54, 30], 0.62, 0.1], ['uk18t', [88, 40, 12], 0.5]],
  },
  {
    id: 'nanchen', name: 'Nanchen', cls: 'Nanchen class', nation: 'China', type: 'CL', role: 'Unprotected cruiser', year: 1884, paint: 'victorian', dim: [79.6, 11, 5.5], t: [2200, 2200], kts: 15, power: '2,400 ihp, 1 shaft, compound', crew: 250, range: '2,500 nm at 9 kts',
    blurb: 'A pair from the Howaldt yard at Kiel for the southern fleet, and the first big ships built there. In 1885 Nanchen and her sister Nanrui slipped away from Admiral Courbet in a fog and sat out the rest of the war with France in Ningbo.',
    hull: { z: [0, 5.8, 16, 5.6, 16.2, 4, 72, 4.2, 72.2, 6, 100, 6.6], rake: 2, over: 3, form: 'cr', bow: 'ram', stern: 'counter', ports: 1, plank: true },
    parts: [['m', 13, 30, 'pole', { gaff: 8, yards: [] }], ['m', 38.6, 39, 'rig', { r: 8 }], ['m', 75, 39, 'rig', { r: 8.4, sprit: 9 }], ['f', 50, 14, 2.6, 2.4], ['f', 58.6, 14, 2.6, 2.4], ['h', 46, 63, 0.4, 1.4], ['b', 63.6, 67, 0.8, 'fly', 1, { top: 10 }], ['o', [22, 32, 46], 0.94, 8, 1.8], ['v', [47, 54.4, 62], 0.3, 0.5]],
    guns: [['cn210_35', 68.6, 0.84, 0.1], ['kr12_35', [86, 9], 0, 0.1], ['kr12_35', [57, 44, 27], 0.84, 0.05], ['ru37s', [80, 36], 0.72, 0.05]],
  },
  {
    id: 'kuangping', name: 'Guangbing', cls: 'Guangyi class', nation: 'China', type: 'PG', role: 'Torpedo gunboat', year: 1892, paint: 'victorian', dim: [71.6, 8.2, 4], t: [1000, 1030], kts: 16.5, power: '2,400 ihp, 2 shafts, triple expansion', crew: 120, range: '1,800 nm at 10 kts', arm: [0, 25, 0],
    blurb: 'Three torpedo gunboats built at Foochow for the Canton squadron and caught in the north by the war with Japan. Guangyi was run ashore after Pungdo, Guangbing surrendered at Weihaiwei with the rest, and a typhoon took her that December.',
    hull: { z: [0, 3.6, 72, 3.4, 100, 4.2], rake: 1, over: 1, form: 'cr', bow: 'ram', stern: 'round', ports: 1, plank: true },
    parts: [['h', 46, 55, 0.44, 1.3], ['h', 58, 70, 0.4, 2], ['b', 61, 68, 0.7, 'fly', 1, { top: 9 }], ['f', 54, 13.4, 2.4, 2, { rake: 0.4 }], ['m', 12, 22, 'pole', { gaff: 6, yards: [] }], ['m', 44.6, 25, 'pole', { yards: [] }], ['m', 77, 24, 'pole', { yards: [17.4, 3] }], ['o', [19.4, 32, 40.6], 0.88, 7, 1.7], ['v', [48, 59], 0.3, 0.4]],
    guns: [['jp120_40', 66, 0.84, 0.05], ['jp120_40', 6, 0, 0.05], ['uk47mm', [86, 26], 0.66, 0.05], ['uk18t', [92, 36], 0.4]],
  },
  {
    id: 'caojiang', name: 'Caojiang', cls: 'Caojiang', nation: 'China', type: 'PG', role: 'Gunboat', year: 1876, paint: 'victorian', dim: [51, 8.6, 3.3], t: [600, 640], kts: 9, power: '400 ihp, 1 shaft', crew: 79, range: '1,000 nm at 8 kts',
    blurb: 'A schooner-rigged gunboat from the Kiangnan arsenal in Shanghai. She was carrying silver to the army in Korea on the first morning of the war of 1894 and struck her flag to the cruiser Akitsushima, and Japan kept her until 1965 under one name or another.',
    hull: { z: [0, 3.4, 60, 2.6, 78, 2.7, 100, 4], rake: 4, over: 2.4, form: 'cr', bow: 'clipper', stern: 'counter', ports: 0, plank: true },
    parts: [['h', 30, 47, 0.46, 1.6], ['b', 34, 41, 0.8, 'fly', 1, { top: 6.6 }], ['f', 38.4, 12, 1.7, 1.6, { rake: 0.4 }], ['m', 22.4, 23.4, 'pole', { rake: 0.8, yards: [], gaff: 7 }], ['m', 67, 23.4, 'pole', { rake: 0.8, yards: [], gaff: 7, sprit: 8 }], ['h', 50, 58, 0.4, 0.6], ['o', [14], 0.92, 7, 1.4], ['v', [45], 0.3, 0.35]],
    guns: [['uk64c', [61, 28], 0.66, 0.05]], labels: { main: '6.3 inch guns' },
  },
  {
    id: 'changfeng', name: 'Changfeng', cls: 'Changfeng class', nation: 'China', type: 'DD', role: 'Destroyer', year: 1912, dim: [60.4, 6.5, 1.8], t: [390, 390], kts: 32, power: '6,500 ihp, 2 shafts, triple expansion', crew: 69, range: '1,200 nm at 15 kts',
    blurb: 'The only destroyers the old Chinese navy ever got into service, three quick little boats from Schichau at Elbing. The last two were lost in the first weeks of the war of 1937, and the Japanese raised one and named her Yamasemi.',
    hull: { z: [0, 1.6, 68, 1.7, 74, 2.3, 100, 2.6], rake: 0.4, form: 'dd', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 39, 47, 0.5, 1.3], ['h', 59, 65, 0.5, 1.3], ['h', 65, 72, 0.6, 1.6, { r: 1 }], ['b', 66, 71, 0.62, 'fly', 1, { top: 6 }], ['f', 44.6, 6.8, 2.8, 1.8], ['f', 62, 6.8, 2.8, 1.8], ['m', 26, 20, 'pole', { yards: [9.8, 1.4] }], ['m', 68, 20.6, 'pole', { yards: [11.4, 1.6] }], ['h', 21, 25, 0.44, 1.6], ['o', [53, 33], 0.7, 5.5, 0.5], ['v', [48.6, 56], 0.34, 0.35]],
    guns: [['uk12pdr', [78, 6.6], 0, 0.1], ['uk47mm', [56.6, 29.6], 0.76, 0.05], ['it450t', [35.6, 14.4], 0, 0.05]],
  },
  {
    id: 'yongjian', name: 'Yongjian', cls: 'Yongjian class', nation: 'China', type: 'PG', role: 'Gunboat', year: 1915, dim: [65.7, 9, 3.5], t: [860, 860], kts: 13.5, power: '1,350 ihp, 2 shafts, triple expansion', crew: 105, range: '1,500 nm at 10 kts',
    blurb: 'Two gunboats built at the Kiangnan dock in Shanghai after the Japanese-built Yongfeng, the ship in which Sun Yat-sen took refuge in 1922. Bombed in the dock where she was built in August 1937, she became the Japanese Asuka and was sunk by American aircraft.',
    hull: { z: [0, 4, 50, 3.8, 100, 4.6], rake: 0.6, over: 0.6, form: 'cr', bow: 'plumb', stern: 'round', ports: 2, plank: true },
    parts: [['h', 36, 65, 0.46, 1.2], ['h', 66, 77, 0.54, 2.2], ['b', 69, 76, 0.6, 'fly', 1, { top: 9.4 }], ['f', 42.6, 11, 2, 1.8, { base: 0.4 }], ['f', 56, 11, 2, 1.8, { base: 0.4 }], ['m', 67, 28.6, 'pole', { yards: [16, 3, 22, 1.8] }], ['m', 17, 12.4, 'pole', { yards: [] }], ['h', 20, 31, 0.4, 1.4], ['o', [26, 49.6], 0.86, 6.5, 1.8], ['v', [38, 48.6, 61.6], 0.3, 0.4]],
    guns: [['us4_50', 85.4, 0, 0.1], ['uk12pdr', 10.6, 0, 0.1], ['uk47mm', [62, 35], 0.84, 0.05], ['ru37s', [80, 15], 0.7, 0.05]],
  },
  {
    id: 'jianggong', name: 'Jianggong', cls: 'Jianggong class', nation: 'China', type: 'PG', role: 'River gunboat', year: 1908, dim: [44, 6, 1.7], t: [250, 250], kts: 14, power: '600 ihp, 2 shafts, triple expansion', crew: 62, range: '800 nm at 9 kts',
    blurb: 'A small gunboat for the province of Canton, to keep pirates off the Pearl River and its delta. Both were still at work thirty years later, when Japanese aircraft sank them.',
    hull: { z: [0, 1.5, 100, 1.6], rake: 0.2, over: 0.6, form: 'cr', bow: 'plumb', stern: 'round', ports: 0, plank: true, full: 2.4 },
    parts: [['h', 31, 77, 0.8, 2.2, { deck: 1 }], ['h', 31.6, 73, 0.6, 2.2], ['b', 67.4, 73.4, 0.46, 'fly', 1, { top: 8 }], ['f', 56.6, 9.6, 1.5, 1.4], ['m', 65, 18, 'pole', { yards: [12, 1.8] }], ['m', 13.6, 12, 'pole', { yards: [] }], ['o', [22.6], 0.7, 6, 0.9], ['v', [51], 0.3, 0.3]],
    guns: [['uk12pdr', 90, 0, 0.05], ['uk47mm', 7, 0, 0.05]],
  },
  {
    id: 'suathayanchon', name: 'Sua Thayan Chon', cls: 'Sua Thayan Chon class', nation: 'Thailand', type: 'DD', role: 'Destroyer', year: 1918, dim: [69.2, 6.6, 1.8], t: [375, 415], kts: 29, power: '6,000 ihp, 2 shafts, triple expansion', crew: 75, range: '1,200 nm at 15 kts',
    blurb: 'The name means Roaring Tiger. The first destroyers of Siam were ordered in Kobe and were near sisters of the Japanese Harusame class, and the pair served until the 1930s.',
    hull: { z: [0, 2, 60, 2.2, 78, 3, 90, 3.2, 100, 3], rake: 0.3, form: 'dd', bow: 'plumb', stern: 'round', ports: 1 },
    parts: [['h', 71, 80, 0.56, 1.7, { r: 1 }], ['b', 73, 79, 0.62, 'fly', 1, { top: 6.8 }], ['f', 42, 7, 1.6, 1.4], ['f', 51, 7, 1.6, 1.4], ['f', 57, 7, 1.6, 1.4], ['f', 66, 7, 1.6, 1.4], ['m', 70, 17, 'pole', { yards: [12, 1.6] }], ['m', 11, 11, 'pole', { yards: [] }], ['o', [46.4, 61.6], 0.7, 6, 0.5], ['v', [37.6, 54, 62], 0.3, 0.4]],
    guns: [['uk12pdr', 80.6, 0, 0.1], ['us57_45', [69.4, 48.6], 0.76, 0.05], ['us57_45', 6, 0, 0.05], ['it450t', [31, 18], 0, 0.05]],
  },
];
