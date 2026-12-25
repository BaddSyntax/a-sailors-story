/** Escorts of western Europe since 2000. Lengths, tonnages, engines and arms from the reference books; heights of houses and masts were scaled from photographs. */
import type { Plan } from './shipplan.ts';
import { abeam, cells, faces } from './plan_kit.ts';

const D: Record<string, [number, number, number]> = { bazan: [146.7, 18.6, 4.75], nansen: [134, 16.8, 4.9], absalon: [137, 19.5, 5.3], huit: [138.7, 19.75, 5.3], hor: [152.9, 20.3, 5.4], aqui: [142, 20, 5], berg: [144.6, 19.7, 5], fdi: [122, 17.7, 4.8], f125: [149.5, 18.8, 5], k130: [89.1, 13.3, 3.4], visby: [72.7, 10.4, 2.4], ppa: [143, 16.5, 5] };

const BAZAN: Plan = {
  id: 'bazan02', batch: ['bazan02', 'F-101', 'The first four ships, with the older Aegis system'], name: 'Álvaro de Bazán', cls: 'Álvaro de Bazán class, F-100', nation: 'Spain', type: 'DD', role: 'Air defence frigate', year: 2002, num: 'F101', dim: D.bazan, t: [5800, 6391], kts: 28, power: '46,650 shp gas turbine or 12,000 bhp diesel, 2 shafts', crew: 201, range: '4,500 nm at 18 kts',
  blurb: 'Aegis in a frigate: Ferrol raised the heavy radar on one eight-sided tower, which nobody had tried on so small a hull. Norway and Australia bought ships from the same drawing office.',
  smooth: 1, hull: { z: [0, 6, 50, 6.2, 74, 7, 100, 9.6], rake: 8, bow: 'raked', stern: 'transom', ports: 0 },
  parts: [['p', 9.4, 7.4], ['h', 18.6, 34, 0.94, 6.2, { lean: 0.7 }], ['h', 34, 54, 0.92, 3, { lean: 0.4 }], ['h', 35, 43, 0.6, 2.6, { lean: 0.3 }], ['h', 54, 71.6, 0.94, 5.6, { lean: 0.6 }], ['h', 54.6, 70.6, 0.84, 2.8, { lean: 0.4 }], ['b', 63, 70.4, 0.8, 'mod', 1, { top: 18.4 }], ['h', 55, 64.6, 0.68, 10.6, { ch: 3.6, lean: 0.9 }], ...faces('spy1', D.bazan, [55, 64.6, 0.68], -5, { ch: 3.6, in: 0.5 }), ['h', 47.4, 54, 0.62, 5, { lean: 0.5 }], ['f', 39, 19.6, 8, 6, { cap: 'box' }], ['f', 50.6, 19.8, 6.4, 5.6, { cap: 'box' }], ['m', 59.6, 41, 'tower', { r: 1.8, at: 34, yards: [31, 3.6, 36, 2.4] }], ['g', 'sps67', 59.6, 0, 34.2], ['g', 'spg62', 67.4, 0, 0.4], ['g', 'spg62', 32, 0, 0.4], ['g', 'srboc', 45, 0.6, 0.1], ['g', 'satnato', 57.6, 0.4, 0.2], ['o', [45.4], 0.9, 7, 0.4], ['w', 81.4]],
  guns: [['us5_54', 86, 0, 0.05], cells('sm2c', 78.6), cells('essm', 74.6, 0.24), ...abeam('harpoon', [45, 47], 0.22), ['mk32', 22, 0.86, 0.05], ['us20', 72.6, 0.6, 0.1]],
};
const NANSEN: Plan = {
  id: 'nansen06', name: 'Fridtjof Nansen', cls: 'Fridtjof Nansen class', nation: 'Norway', type: 'DD', role: 'Anti-submarine frigate', year: 2006, num: 'F310', dim: D.nansen, t: [4600, 5290], kts: 27, power: '29,000 shp gas turbine and 12,000 bhp diesel, 2 shafts', crew: 120, range: '4,500 nm at 16 kts', air: [['nh90', 1]],
  blurb: 'The smallest ship with an Aegis radar, a lighter version made for her. Her sister Helge Ingstad was rammed by a tanker in 2018 and sank beside the rocks where her crew had driven her.',
  smooth: 1, hull: { z: [0, 5.8, 60, 6.2, 74, 6.8, 100, 9.4], rake: 7.4, bow: 'raked', stern: 'transom', ports: 0 },
  parts: [['p', 10, 7.4], ['h', 20, 36, 0.95, 6.2, { lean: 0.8 }], ['h', 36, 54, 0.94, 3, { lean: 0.4 }], ['h', 54, 73, 0.95, 5.6, { lean: 0.8 }], ['h', 54.6, 71.6, 0.82, 2.6, { lean: 0.4 }], ['b', 63.4, 71.4, 0.78, 'mod', 1, { top: 18.2 }], ['h', 56.6, 63.6, 0.52, 11.4, { ch: 2.6, lean: 1 }], ...faces('spy1f', D.nansen, [56.6, 63.6, 0.52], -3.6, { ch: 2.6, in: 0.7 }), ['f', 43.6, 18, 7, 5.6, { cap: 'box' }], ['h', 48.6, 53.6, 0.5, 4.4, { lean: 0.4 }], ['m', 60, 38, 'tower', { r: 1.3, at: 31.6, yards: [30.4, 3] }], ['g', 'scanter', 60, 0, 31.8], ['g', 'spg62', 68.4, 0, 0.4], ['g', 'spg62', 33.6, 0, 0.4], ['g', 'srboc', 52, 0.7, 0.1], ['o', [40], 0.92, 7, 0.4], ['w', 80.6]],
  guns: [['it76sr', 85.4, 0, 0.05], cells('essm', 77.4), ...abeam('nsm', [47.4, 49.8], 0.24), ['mk32', 24, 0.86, 0.05], ['us50s', [74, 30], 0.6, 0.1]],
};
const ABS: Plan = {
  id: 'absalon05', name: 'Absalon (2005)', cls: 'Absalon class', nation: 'Denmark', type: 'DD', role: 'Frigate and support ship', year: 2005, num: 'L16', dim: D.absalon, t: [4500, 6600], kts: 24, power: '44,000 bhp, 2 shafts, diesel', crew: 100, range: '9,000 nm at 15 kts', air: [['mh60r', 2]],
  blurb: 'Under the helicopter deck lies a hall for tanks, a hospital or a landing party, with a ramp at the stern. The missiles sit in containers that the yard can change in an afternoon.',
  smooth: 1, hull: { z: [0, 8.2, 60, 8.2, 76, 8.4, 100, 10.6], rake: 8, bow: 'raked', stern: 'transom', ports: 0, sd: 0.86, sw: 0.74 },
  parts: [['p', 12, 8.4], ['h', 24.6, 41, 0.97, 6, { lean: 0.9 }], ['h', 41, 55, 0.97, 1.6, { lean: 0.2, rail: 2 }], ['h', 55, 75, 0.97, 6, { lean: 1, ch: 2 }], ['b', 63, 73.4, 0.82, 'mod', 1, { top: 18 }], ['h', 55.6, 63, 0.76, 3, { lean: 0.4 }], ['h', 56.6, 61.6, 0.36, 7, { ch: 1.4, lean: 1 }], ['m', 59, 36, 'tower', { r: 1.6, at: 29, yards: [27.4, 3.4] }], ['g', 'smart2', 59, 0, 29.2], ['f', 38, 19, 6.6, 4.4, { y: 0.48, cap: 'box' }], ['h', 32, 35.6, 0.3, 4.6, { lean: 0.6 }], ['g', 'scanter', 33.8, 0, 0.3], ['g', 'ceros', 68.4, 0, 0.4], ['g', 'ceros', 29, 0, 0.4], ['g', 'srboc', 70, 0.76, 0.1], ['g', 'srboc', 37.6, 0.76, 0.1], ['d', 57.6, 63.4, 9, 13, [60.6]]],
  guns: [['us5_62', 84.6, 0, 0.05], ['oe35m', 77.6, 0, 1.6], ['oe35m', 27, 0, 0.1], ['essm56', [51.4, 47.6], 0.4, 0.05, { one: 1, face: 0 }], ['harpoon', 44.4, 0.34, 0.05, { side: 1, face: 90 }], ['harpoon', 43, 0.34, 0.05, { side: -1, face: 90 }], ['mk32', 53.6, 0.84, 0.05], ['us50s', [76.6, 25.6], 0.7, 0.1]],
};
const HOR: Plan = {
  id: 'forbin10', name: 'Forbin (2010)', cls: 'Horizon class', nation: 'France', type: 'DD', role: 'Air defence destroyer', year: 2010, num: 'D620', dim: D.hor, t: [5290, 7050], kts: 29, power: '55,000 shp gas turbine or 11,600 bhp diesel, 2 shafts', crew: 174, range: '6,100 nm at 18 kts', air: [['nh90', 1]],
  blurb: 'France and Italy built two each after Britain left the common project and went her own way with Type 45. The white ball on the foremast holds the radar that guides her Aster missiles.',
  smooth: 1, hull: { z: [0, 6.4, 40, 6.6, 70, 7.2, 100, 10], rake: 8.4, bow: 'raked', stern: 'transom', ports: 0 },
  parts: [['p', 9.6, 7.8], ['h', 19, 34.6, 0.96, 6.2, { lean: 0.9 }], ['h', 34.6, 55, 0.94, 3.2, { lean: 0.5 }], ['h', 55, 74, 0.96, 5.8, { lean: 1, ch: 2 }], ['h', 57, 72.8, 0.84, 2.8, { lean: 0.4 }], ['b', 63.4, 72.4, 0.8, 'mod', 1, { top: 19.4 }], ['h', 57.4, 65, 0.5, 8.4, { ch: 2.6, lean: 1.2 }], ['m', 61.4, 30, 'tower', { r: 2.4, at: 27.4, yards: [] }], ['g', 'empar', 61.4, 0, 27.6], ['h', 40.4, 47.6, 0.66, 3.6, { lean: 0.6 }], ['f', 43.8, 20, 8, 6.4, { cap: 'box' }], ['h', 49, 54.6, 0.54, 6, { lean: 0.7, ch: 1.4 }], ['f', 52.4, 21.4, 5, 5, { cap: 'box' }], ['m', 49.8, 41, 'tower', { r: 1.4, at: 32, yards: [30, 4, 35, 3] }], ['g', 'scanter', 49.8, 0, 32.2], ['h', 24.8, 32.6, 0.5, 2.6, { lean: 0.5 }], ['g', 'smartl', 28.6, 0, 0.8], ['g', 'syracuse', 38.4, 0.46, 0.3], ['g', 'sagaie', 56, 0.7, 0.1], ['g', 'mirador', 70.4, 0, 0.3], ['o', [48.4], 0.92, 8, 0.4], ['w', 87.4, 1]],
  guns: [['it76sr', 77.4, 0.42, 0.05], ['aster30', 83.2, 0, 0.05, { one: 1, face: 0 }], cells('aster15', 87.4, 0), ...abeam('mm40', [37.4, 39.6], 0.22), ['fr20', [54, 21.4], 0.78, 0.1], ['stingray', 23.4, 0.86, 0.05]],
};
const AQUI: Plan = {
  id: 'aquitaine12', batch: ['aquitaine12', 'FREMM', 'Submarine hunter with sixteen Aster 15 and sixteen cruise missile cells'], name: 'Aquitaine', cls: 'Aquitaine class, FREMM', nation: 'France', type: 'DD', role: 'Anti-submarine frigate', year: 2012, num: 'D650', dim: D.aqui, t: [5200, 6000], kts: 27, power: '43,000 shp gas turbine and electric motors, 2 shafts', crew: 123, range: '6,000 nm at 15 kts', air: [['nh90', 1]],
  blurb: 'She creeps on electric motors and tows a sonar that hears submarines a hundred kilometres off. Aquitaine also carries cruise missiles, and her sister Languedoc fired them at Syria in 2018.',
  smooth: 1, hull: { z: [0, 6.2, 50, 6.4, 74, 7.2, 100, 9.8], rake: 8, bow: 'raked', stern: 'transom', ports: 0 },
  parts: [['p', 10, 7.6], ['h', 20, 37, 0.97, 6.2, { lean: 1 }], ['h', 37, 53, 0.95, 3.4, { lean: 0.5 }], ['h', 53, 74, 0.97, 6, { lean: 1.2, ch: 2.4 }], ['h', 54, 72.4, 0.84, 2.6, { lean: 0.5 }], ['b', 63, 72, 0.8, 'mod', 1, { top: 19.2 }], ['h', 57, 65, 0.52, 7, { ch: 2.6, lean: 1.4 }], ['g', 'herakles', 61.4, 0, 0.4], ['h', 49, 54, 0.46, 9, { ch: 1.4, lean: 1.2 }], ['m', 51.4, 41, 'tower', { r: 1.1, at: 34, yards: [31, 3.6] }], ['f', 45, 20.6, 8, 6, { cap: 'box' }], ['g', 'syracuse', 56, 0.6, 0.3], ['g', 'syracuse', 34, 0, 0.3], ['g', 'scanter', 69.6, 0, 0.3], ['g', 'mirador', 66.6, 0, 0.3], ['g', 'sagaie', 55, 0.7, 0.1], ['d', 45.4, 51.4, 6.7, 9.8, [48.4]]],
  guns: [['it76sr', 86, 0, 0.05], cells('aster15q', 80.4, 0.2), cells('mdcn', 77.4, 0.22), ...abeam('mm40', [38.8, 40.8], 0.22), ['fr20', 35, 0.8, 0.1], ['stingray', 23, 0.88, 0.05]],
};
const BERG: Plan = {
  id: 'bergamini13', batch: ['bergamini13', 'FREMM GP', 'General purpose version with the 127 mm gun'], name: 'Carlo Bergamini', cls: 'Bergamini class, FREMM', nation: 'Italy', type: 'DD', role: 'General purpose frigate', year: 2013, num: ['F590', { ink: 'red' }], dim: D.berg, t: [5950, 6700], kts: 30, power: '43,000 shp gas turbine and electric motors, 2 shafts', crew: 145, range: '6,800 nm at 15 kts', air: [['nh90', 2]],
  blurb: 'The Italian half of the FREMM programme, with a ball-shaped radar where the French sisters have a flat one. Egypt bought two, and the American Constellation class began as a copy.',
  smooth: 1, hull: { z: [0, 6.2, 50, 6.4, 74, 7.4, 100, 10], rake: 8.4, bow: 'raked', stern: 'transom', ports: 0 },
  parts: [['p', 9.6, 7.8], ['h', 19.4, 38, 0.97, 6.2, { lean: 1 }], ['h', 38, 53.4, 0.95, 3.4, { lean: 0.5 }], ['h', 53.4, 74, 0.97, 6, { lean: 1.2, ch: 2.4 }], ['h', 54.4, 72.6, 0.84, 2.6, { lean: 0.5 }], ['b', 63, 72.2, 0.8, 'mod', 1, { top: 19.4 }], ['h', 58, 65, 0.5, 8, { ch: 2.4, lean: 1.2 }], ['m', 61.6, 29, 'tower', { r: 2, at: 26, yards: [] }], ['g', 'empar', 61.6, 0, 26.2], ['h', 48.4, 53.8, 0.5, 8, { ch: 1.4, lean: 1 }], ['m', 51, 42, 'tower', { r: 1.2, at: 33, yards: [30.6, 3.6, 35, 2.4] }], ['g', 'ran40l', 51, 0, 33.2], ['f', 44.6, 20.6, 8, 6.2, { cap: 'box' }], ['g', 'scanter', 69.6, 0, 0.3], ['g', 'mirador', 67, 0, 0.3], ['g', 'satnato', 56.4, 0.6, 0.3], ['g', 'srboc', 55, 0.8, 0.1], ['d', 45.4, 51.4, 6.7, 9.8, [48.4]]],
  guns: [['it127_64', 86.2, 0, 0.05], cells('aster30q', 79.4, 0.2), ['it76sr', 32, 0, 0.1], ...abeam('otomat', [39.4, 41], 0.24), ['il25', 56.4, 0.84, 0.1], ['stingray', 23, 0.88, 0.05]],
};
const FDI: Plan = {
  id: 'ronarch25', name: 'Amiral Ronarc\'h (2025)', cls: 'Amiral Ronarc\'h class, FDI', nation: 'France', type: 'DD', role: 'Frigate', year: 2025, num: 'D660', dim: D.fdi, t: [4000, 4460], kts: 27, power: '43,000 bhp, 2 shafts, diesel', crew: 125, range: '5,000 nm at 15 kts', air: [['nh90', 1]],
  blurb: 'Her stem slopes backwards like that of a cruiser of 1900, so that she cuts through a sea and does not climb it. The four panels of the Sea Fire radar sit on one mast, and nothing turns.',
  smooth: 1, hull: { z: [0, 6, 50, 6.2, 76, 7, 100, 8.2], rake: 2.6, bow: 'ram', stern: 'transom', ports: 0, form: 'mod', sd: 0.74 },
  parts: [['p', 11, 7.4], ['h', 22.6, 40, 0.97, 6, { lean: 1 }], ['h', 40, 53, 0.95, 4, { lean: 0.7 }], ['h', 53, 76, 0.97, 5.8, { lean: 1.3, ch: 2.6 }], ['b', 63.4, 74, 0.8, 'mod', 1, { top: 17 }], ['h', 54, 63.4, 0.78, 2.6, { lean: 0.4 }], ['h', 57.6, 66, 0.52, 9.4, { ch: 2.2, lean: 1.4 }], ...faces('seafire', D.fdi, [57.6, 66, 0.52], -4.4, { ch: 2.2, in: 0.9 }), ['m', 62, 38, 'tower', { r: 1, at: 31, yards: [29, 2.4] }], ['f', 48, 17.6, 7, 5.4, { cap: 'box' }], ['g', 'syracuse', 55.6, 0.5, 0.3], ['g', 'scanter', 71.6, 0, 0.3], ['g', 'mirador', 68.8, 0, 0.3], ['g', 'sagaie', 45.4, 0.72, 0.1], ['d', 47, 53, 6.8, 9.8, [50]]],
  guns: [['it76sr', 87.4, 0, 0.05], cells('aster30q', 80.4, 0.2), ...abeam('mm40', [41.6, 43.6], 0.24), ['fr20', 38, 0.8, 0.1], ['stingray', 26, 0.88, 0.05]],
};
const REVEL: Plan = {
  id: 'revel22', name: 'Paolo Thaon di Revel (2022)', cls: 'Thaon di Revel class, PPA', nation: 'Italy', type: 'DD', role: 'Multipurpose patrol ship', year: 2022, num: ['P430', { ink: 'red' }], batch: ['revel22', 'PPA Light', 'Fitted for the missiles, but without them'], dim: D.ppa, t: [4880, 5830], kts: 31, power: '43,000 shp gas turbine and 27,000 bhp diesel, 2 shafts', crew: 120, range: '5,000 nm at 15 kts', air: [['nh90', 2]],
  blurb: 'The bow is double: a sharp ram below, and a second stem above it for bad weather. Two people steer her from a cockpit like that of an airliner.',
  smooth: 1, hull: { z: [0, 6, 50, 6.2, 74, 7, 100, 9], rake: 5, bow: 'raked', stern: 'transom', ports: 0 },
  parts: [['p', 9.8, 7.4], ['h', 19.6, 38, 0.97, 6.2, { lean: 1 }], ['h', 38, 54, 0.95, 3.2, { lean: 0.5 }], ['h', 54, 74.6, 0.97, 5.8, { lean: 1.1, ch: 2.4 }], ['h', 55, 72.6, 0.84, 2.6, { lean: 0.4 }], ['b', 62, 72.6, 0.8, 'mod', 1, { top: 18.4 }], ['h', 57, 64.6, 0.54, 9.4, { ch: 2.4, lean: 1.2 }], ...faces('spy1f', D.ppa, [57, 64.6, 0.54], -3.8, { ch: 2.4, in: 0.8 }), ['m', 60.8, 38, 'tower', { r: 1.1, at: 31, yards: [28.6, 2.6] }], ['g', 'scanter', 70, 0, 0.3], ['f', 45, 19, 8, 5.6, { cap: 'box' }], ['h', 48.6, 53.6, 0.44, 4, { lean: 0.5 }], ['g', 'satnato', 56.2, 0.6, 0.3], ['g', 'srboc', 55.4, 0.8, 0.1], ['g', 'mirador', 67.4, 0, 0.3], ['d', 45, 51, 6.6, 9.4, [48]]],
  guns: [['it127_64', 85.4, 0, 0.05], ['it76sr', 32.6, 0, 0.1], ['il25', 56, 0.84, 0.1]],
};

export const PLANS_TODAY_EU: Plan[] = [
  BAZAN,
  {
    ...BAZAN, id: 'colon12', name: 'Cristóbal Colón', year: 2012, num: 'F105', t: [5950, 6500], batch: ['bazan02', 'F-105', 'Fifth ship: newer Aegis, a longer gun and remote 25 mm guns'],
    blurb: 'Fifth and last of the class, eight years after the fourth, with the improvements the first ships had asked for. Australia built her own three from this version.',
    parts: BAZAN.parts.map((q) => (q[0] === 'g' && q[1] === 'sps67' ? ['g', 'spq9b', 59.6, 0, 34.2] : q)), guns: BAZAN.guns.map((g) => (g[0] === 'us20' ? ['us25m2', 72.8, 0.62, 0.1] : g)),
  },
  {
    ...BAZAN, batch: undefined, id: 'hobart17', name: 'HMAS Hobart (2017)', cls: 'Hobart class', nation: 'Australia', role: 'Air warfare destroyer', year: 2017, num: '39', t: [6300, 7000], crew: 186, range: '5,000 nm at 18 kts', air: [['mh60r', 1]],
    blurb: 'The Spanish frigate rebuilt in Adelaide for Australian weapons and a big Seahawk. Three ships took ten years and cost far more than planned, but they gave the fleet back its long-range shield.',
    parts: BAZAN.parts.map((q) => (q[0] === 'g' && q[1] === 'sps67' ? ['g', 'spq9b', 59.6, 0, 34.2] : q)),
    guns: [['us5_62', 86, 0, 0.05], cells('sm2c', 78.6), cells('essm', 74.6, 0.24), ...abeam('harpoon', [45, 47], 0.22), ['mk32', 22, 0.86, 0.05], ['us25m2', 72.8, 0.62, 0.1], ['phalanx', 28, 0, 0.1]],
  },
  NANSEN,
  ABS,
  {
    id: 'huitfeldt11', name: 'Iver Huitfeldt', cls: 'Iver Huitfeldt class', nation: 'Denmark', type: 'DD', role: 'Air defence frigate', year: 2011, num: 'F361', dim: D.huit, t: [5850, 6645], kts: 28, power: '44,000 bhp, 2 shafts, diesel', crew: 165, range: '9,000 nm at 18 kts', air: [['mh60r', 1]],
    blurb: 'Absalon\'s hull with the hall for vehicles left out and a full air defence put in, at a third of the price of her rivals. Britain chose the design for its Type 31.',
    smooth: 1, hull: { z: [0, 6.4, 24, 6.4, 24, 8.2, 76, 8.4, 100, 10.6], rake: 8, bow: 'raked', stern: 'transom', ports: 0, sd: 0.86, sw: 0.74 },
    parts: [['p', 11, 8], ['h', 24, 40, 0.97, 5.6, { lean: 0.9 }], ['h', 40, 55, 0.97, 1.6, { lean: 0.2, rail: 2 }], ['h', 55, 74, 0.97, 6, { lean: 1, ch: 2 }], ['b', 63.4, 72.6, 0.82, 'mod', 1, { top: 18.2 }], ['h', 55.6, 63.4, 0.76, 3, { lean: 0.4 }], ['h', 57, 63, 0.42, 8.4, { ch: 1.6, lean: 1 }], ...faces('apar', D.huit, [57, 63, 0.42], -3.8, { ch: 1.6, in: 0.8, dirs: [0, 90, 180] }), ['m', 60, 38, 'tower', { r: 1.2, at: 30.4, yards: [29, 3] }], ['g', 'scanter', 60, 0, 30.6], ['f', 46, 19, 6.6, 4.4, { y: 0.56, cap: 'box' }], ['h', 28, 36, 0.54, 3.6, { lean: 0.5 }], ['g', 'smartl', 32, 0, 1], ['g', 'ceros', 68.4, 0, 0.4], ['g', 'srboc', 69.6, 0.76, 0.1], ['g', 'srboc', 38, 0.76, 0.1], ['d', 57.6, 63.4, 9, 13, [60.6]]],
    guns: [['it76sr', 87, 0, 0.05], ['it76sr', 80.4, 0, 2], ['oe35m', 25.8, 0, 0.1], cells('sm2c', 50), ['essm56', 53.4, 0.46, 0.05, { one: 1, face: 0 }], ['harpoon', 42.4, 0.16, 0.05, { side: 1, face: 90 }], ['harpoon', 41, 0.16, 0.05, { side: -1, face: 90 }], ['mk32', 53, 0.84, 0.05], ['us50s', 75, 0.7, 0.1]],
  },
  HOR,
  {
    ...HOR, id: 'adoria07', name: 'Andrea Doria (2007)', cls: 'Andrea Doria class, Horizon', nation: 'Italy', year: 2007, num: ['D553', { ink: 'red' }], crew: 195, air: [['merlin', 1]],
    blurb: 'Italy\'s two ships of the Horizon design carry a third gun over the hangar and Otomat missiles in place of Exocet. They took over from cruisers of the 1960s with the same names.',
    parts: HOR.parts.map((q) => (q[0] === 'g' && q[1] === 'sagaie' ? ['g', 'srboc', 56, 0.7, 0.1] : q)),
    guns: [['it76sr', 77.4, 0.42, 0.05], ['it76sr', 22, 0, 0.1], ['aster30', 83.2, 0, 0.05, { one: 1, face: 0 }], cells('aster15', 87.4, 0), ...abeam('otomat', [37.4, 39.6], 0.24), ['il25', 54, 0.78, 0.1], ['stingray', 23.4, 0.86, 0.05]],
  },
  AQUI,
  {
    ...AQUI, id: 'alsace21', name: 'Alsace (2021)', role: 'Air defence frigate', year: 2021, num: 'D656', batch: ['aquitaine12', 'FREMM DA', 'Air defence version: thirty-two Aster cells, no cruise missiles'],
    blurb: 'Seventh ship, altered to replace the old air defence frigates cheaply. The cruise missiles made room for more Asters. In 2024 she emptied much of her magazine at drones and missiles over the Red Sea.',
    guns: [['it76sr', 86.4, 0, 0.05], ['aster30', 79, 0, 0.05, { one: 1, face: 0 }], ...AQUI.guns.slice(3)],
  },
  BERG,
  {
    ...BERG, id: 'vfasan13', name: 'Virginio Fasan', role: 'Anti-submarine frigate', year: 2013, num: ['F591', { ink: 'red' }], batch: ['bergamini13', 'FREMM ASW', 'Submarine hunter with a towed sonar and a second 76 mm gun in place of the 127 mm'],
    blurb: 'Submarine hunter of the Italian FREMMs. A small quick gun stands forward instead of the big one, half her anti-ship missiles are rocket torpedoes, and a sonar on a cable goes out over the stern.',
    guns: [['it76sr', 86.2, 0, 0.05], ...BERG.guns.slice(1)], fix: { tow: { name: 'CAPTAS-4', gain: 0.34, max: 60000 } } as Plan['fix'],
  },
  FDI,
  {
    id: 'bwurttemberg19', name: 'Baden-Württemberg', cls: 'Baden-Württemberg class, F125', nation: 'Germany', type: 'DD', role: 'Stabilisation frigate', year: 2019, num: 'F222', dim: D.f125, t: [6000, 7200], kts: 26, power: '27,000 shp gas turbine and 12,000 shp electric, 2 shafts', crew: 126, range: '8,000 nm at 15 kts', air: [['nh90', 2]],
    blurb: 'Built to stay two years on a distant coast with crews that fly in. The navy sent her back to the yard at first, for she was overweight and listed to starboard, and many asked why so big a ship has so few missiles.',
    smooth: 1, hull: { z: [0, 6.2, 50, 6.4, 74, 7.2, 100, 9.6], rake: 7.6, bow: 'raked', stern: 'transom', ports: 0 },
    parts: [['p', 9, 7.8], ['h', 18.6, 41, 0.97, 6.4, { lean: 1 }], ['h', 41, 53, 0.96, 3.2, { lean: 0.4 }], ['h', 53, 75.6, 0.97, 6, { lean: 1.1, ch: 2.4 }], ['h', 54, 73.6, 0.84, 2.6, { lean: 0.4 }], ['b', 64, 73.4, 0.8, 'mod', 1, { top: 19 }], ['h', 57.6, 65, 0.56, 9.6, { ch: 2.6, lean: 1.4 }], ...faces('spy1f', D.f125, [57.6, 65, 0.56], -3.8, { ch: 2.6, in: 0.9, dirs: [45] }), ['m', 61.4, 38, 'tower', { r: 1.1, at: 30.6, yards: [28.6, 2.6] }], ['f', 46, 19.4, 8, 6, { cap: 'box' }], ['h', 33.6, 41, 0.56, 8.4, { ch: 2.6, lean: 1.4 }], ...faces('spy1f', D.f125, [33.6, 41, 0.56], -3.8, { ch: 2.6, in: 0.9, dirs: [135] }), ['m', 37.4, 32, 'tower', { r: 0.9, at: 26, yards: [24.6, 2.2] }], ['g', 'satnato', 43, 0.6, 0.3], ['g', 'n3rm20', 70.6, 0, 0.3], ['g', 'mirador', 68, 0, 0.3], ['g', 'mass', 56, 0.74, 0.1], ['d', 52.6, 60, 7, 10.6, [56.4]], ['d', 42.4, 49.8, 7, 10.6, [46]]],
    guns: [['it127_64', 86, 0, 0.05], ['ram', 77.6, 0, 1.2], ['ram', 24, 0, 0.1], ...abeam('harpoon', [50.4, 52], 0.24), ['de27', [63, 30], 0.9, 0.1], ['us50s', [75, 21], 0.7, 0.1]],
  },
  {
    id: 'braunschweig08', name: 'Braunschweig (2008)', cls: 'Braunschweig class, K130', nation: 'Germany', type: 'DD', role: 'Corvette', year: 2008, num: 'F260', dim: D.k130, t: [1700, 1840], kts: 26, power: '19,850 bhp, 2 shafts, diesel', crew: 65, range: '4,000 nm at 15 kts',
    blurb: 'Made for shallow water close to land, where a frigate is too big a target. Trouble with the gears and with fumes in the cabins kept the class in harbour for years.',
    smooth: 1, hull: { z: [0, 4.4, 24, 4.4, 24, 6.4, 50, 6.4, 100, 8], rake: 5, bow: 'raked', stern: 'transom', ports: 0 },
    parts: [['p', 12, 6.4], ['h', 26, 43, 0.96, 3.6, { lean: 0.7 }], ['h', 34, 43, 0.62, 4.4, { ch: 1.6, lean: 0.8 }], ['m', 38.4, 21, 'tower', { r: 0.9, at: 18.4, yards: [17.6, 2] }], ['g', 'n3rm20', 38.4, 0, 18.6], ['h', 43, 52, 0.94, 1.6, { lean: 0.2 }], ['h', 52, 74, 0.96, 4.2, { lean: 0.8, ch: 1.6 }], ['b', 62, 72, 0.78, 'mod', 1, { top: 14 }], ['h', 54, 63, 0.62, 5, { ch: 1.8, lean: 0.9 }], ['m', 58.6, 25, 'tower', { r: 1.3, at: 20, yards: [18.6, 2.4] }], ['g', 'trs3d', 58.6, 0, 20.2], ['g', 'mirador', 68, 0, 0.3], ['g', 'mirador', 31.6, 0, 0.3], ['g', 'mass', 54, 0.74, 0.1], ['d', 56, 64, 6.7, 9.6, [60]]],
    guns: [['it76sr', 85, 0, 0.05], ['ram', 76, 0, 1.4], ['ram', 28.4, 0, 0.1], ['rbs15', 48.6, 0.22, 0.05, { side: 1, face: 90 }], ['rbs15', 46, 0.22, 0.05, { side: -1, face: 90 }], ['de27', 50.6, 0.76, 0.1]],
  },
  {
    id: 'visby09', name: 'HSwMS Visby', cls: 'Visby class', nation: 'Sweden', type: 'DD', role: 'Stealth corvette', year: 2009, num: ['K31', { ink: 'black' }], dim: D.visby, t: [600, 640], kts: 35, power: '21,500 shp gas turbine or 3,500 bhp diesel, 2 water jets', crew: 43, range: '2,500 nm at 15 kts',
    blurb: 'Hull and house are of carbon fibre, and even the gun folds its barrel away under the cupola. In a rough sea a radar finds her only at the range of a rowing boat.',
    smooth: 1, hull: { z: [0, 4, 50, 4.2, 100, 5.4], rake: 5, bow: 'raked', stern: 'transom', ports: 0, tumble: 0.05, form: 'dd', ent: 0.62, sd: 0.7, sw: 0.4 },
    parts: [['p', 15, 5], ['h', 31, 69, 0.86, 4, { lean: 1.6, ch: 2.6, rail: 0 }], ['b', 58, 66, 0.52, 'mod', 1, { top: 11.6, rail: 0 }], ['h', 44, 58, 0.5, 3, { lean: 1.1, ch: 1.4, rail: 0 }], ['h', 47.4, 54.6, 0.34, 4, { lean: 0.8, ch: 0.8, rail: 0 }], ['g', 'giraffeamb', 51.2, 0, 0.3], ['g', 'ceros', 60, 0, 0.3], ['g', 'mass', 34, 0.3, 0.1]],
    guns: [['se57', 80, 0, 0.05], ['rbs15', 41, 0.24, 0.05, { side: 1, face: 90 }], ['rbs15', 38, 0.24, 0.05, { side: -1, face: 90 }]],
  },
  REVEL,
  {
    ...REVEL, id: 'bandenere24', name: 'Giovanni delle Bande Nere (2025)', year: 2025, num: ['P434', { ink: 'red' }], batch: ['revel22', 'PPA Full', 'Sixteen Aster cells, eight Teseo missiles and torpedo tubes'], t: [4994, 6270],
    blurb: 'First of the class with everything on board: Aster missiles forward, Teseo amidships and tubes for torpedoes. Her two radars, on two bands in the same mast, can follow a ballistic missile.',
    guns: [...REVEL.guns, cells('aster30q', 78.8, 0.2), ...abeam('otomat', [39.6, 41], 0.24), ['stingray', 23, 0.88, 0.05]],
  },
];
