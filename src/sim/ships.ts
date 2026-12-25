import { PLANS } from './shipplan.ts';
import { ewFit } from './ewfit.ts';
import { WEAPONS } from './weapons.ts';
import { cls, pair } from './shipdef.ts';
import { lines } from './shape.ts';
import type { ShipClass } from './shipdef.ts';
import { FLEET2 } from './ships_ww2.ts';
import { FLEET_IJN } from './ships_ijn.ts';
import { FLEET3 } from './ships_mod.ts';
import { FLEET_CV } from './ships_cv.ts';
import { FLEET_CW } from './ships_cw.ts';
import { FLEET_WW2B } from './ships_ww2b.ts';
import { FLEET_WW1 } from './ships_ww1.ts';
import { FLEET_NEW } from './ships_new.ts';
import { FLEET_LATE } from './ships_late.ts';
import { FLEET_DESIGN } from './ships_design.ts';
import { FLEET_NEVER } from './ships_never.ts';
import { FLEET_X } from '#extra/fleet.ts';
import { FLEET_PLAN } from './plans.ts';
import { FLEET_USF, lateUsn } from './ships_us_flights.ts';
import { FLEET_SUBS } from './plans_subs.ts';
import { FLEET_AMPH } from './ships_amph.ts';
export { hullAt, TYPE_NAME } from './shipdef.ts';
export type { BatteryDef, MountDef, RadarDef, ShipClass, ShipType } from './shipdef.ts';

const iowaLines = lines(270.43, 32.96, { d: [[-128, 6], [-120, 8.8], [-110, 11.3], [-100, 13.1], [-80, 15.2], [-60, 16.2], [-40, 16.48], [-10, 16.48], [10, 16], [25, 15], [40, 13.3], [55, 11.2], [70, 9], [85, 6.9], [100, 5], [112, 3.9], [122, 3.1], [131, 2.6]],
  w: [[-128, 3], [-115, 7.6], [-100, 11.2], [-80, 14.4], [-60, 16], [-40, 16.48], [0, 16.48], [20, 15], [40, 12], [60, 8.5], [80, 5.2], [100, 2.6], [115, 1.1], [125, 0.35], [135, 0]], z: [[-135, 6.5], [-60, 6.2], [20, 6.2], [50, 6.5], [80, 7.7], [110, 9.3], [135.2, 11]] });
const bisHull = lines(251, 36, { d: [[-121, 6.4], [-110, 10], [-95, 13.6], [-75, 16.4], [-50, 17.8], [-20, 18], [15, 18], [40, 17.3], [62, 15], [82, 11.5], [100, 7.6], [112, 4.7], [121, 2.2]],
  w: [[-125.5, 0], [-114, 4.8], [-100, 8.8], [-80, 13.8], [-55, 17.2], [-30, 18], [10, 18], [35, 16.6], [55, 13.8], [75, 9.7], [95, 5.2], [110, 2.1], [125.5, 0]], z: [[-125.5, 6.8], [-90, 5.9], [-40, 5.6], [40, 5.6], [70, 6], [100, 7.3], [125.5, 8.8]] });
const viiHull = [[0, 0.02, 0.01, 0.75], [0.053, 0.2, 0.3, 0.95], [0.114, 0.31, 0.53, 1.15], [0.18, 0.37, 0.7, 1.28], [0.24, 0.4, 0.84, 1.38], [0.35, 0.43, 0.95, 1.5], [0.5, 0.43, 1, 1.6], [0.64, 0.42, 0.9, 1.65], [0.74, 0.38, 0.67, 1.72], [0.82, 0.32, 0.53, 1.85], [0.89, 0.24, 0.38, 2], [0.95, 0.14, 0.2, 2.18], [1, 0.02, 0.01, 2.4]];

export const SHIPS: Record<string, ShipClass> = {
  iowa: cls({
    id: 'iowa', name: 'USS Iowa', cls: 'Iowa class', nation: 'USA', era: 'WW2', type: 'BB', year: 1944,
    blurb: 'Fast battleship built to run with the carriers. Nine 16-inch guns, radar fire control and 33 knots.',
    L: 270.43, B: 32.96, T: 11.02, std: 48110, full: 57540, speed: 32.5, power: '212,000 shp, 4 shafts', crew: 1921, range: '15,000 nm at 15 kts',
    air: [['kingfisher', 3]],
    belt: 307, deck: 152, turret: 495, tds: 0.55, hull: iowaLines, citadel: [-78, 68], superstr: [-56, 29, 9.5, 21], eye: 40, top: 50, turn: 745, accel: 0.05,
    radar: [{ name: 'SG surface search', range: 41, h: 38, fc: false }, { name: 'Mk 8 fire control', range: 37, h: 35, fc: true }], searchlights: 4, smoke: true,
    mounts: [
      { w: 'us16_50', x: 61.2, y: 0, z: 7.2, face: 0, arc: 150, b: 'main' }, { w: 'us16_50', x: 40.2, y: 0, z: 10.2, face: 0, arc: 150, b: 'main' }, { w: 'us16_50', x: -66.4, y: 0, z: 6.8, face: 180, arc: 150, b: 'main' },
      ...[1.6, -23.6].flatMap((x) => pair('us5_38t', x, 12.5, 8.5, 90, 80, 'sec')), ...[10.6, -9, -33].flatMap((x) => pair('us5_38t', x, 8.4, 11.2, 90, 80, 'sec')),
      ...pair('us40q', 87, 4.4, 9, 60, 100, 'aa40'), ...pair('us40q', 23.4, 9.6, 11.9, 75, 85, 'aa40'), ...pair('us40q', 10.8, 5.2, 18, 80, 85, 'aa40'), ...pair('us40q', -14.8, 5.6, 14.8, 90, 80, 'aa40'), ...pair('us40q', -19.6, 5, 16.6, 90, 80, 'aa40'), ...pair('us40q', -25.4, 5.6, 14.6, 90, 80, 'aa40'), ...pair('us40q', -42.6, 5.2, 12.4, 105, 85, 'aa40'), ...pair('us40q', -47.2, 12, 7.2, 110, 90, 'aa40'), ...pair('us40q', -129.6, 4.2, 7.2, 135, 100, 'aa40'), { w: 'us40q', x: -60, y: 0, z: 11, face: 0, arc: 150, b: 'aa40.S' },
      ...[33, 36.6].map((x) => ({ w: 'us20', x, y: 0, z: 14.4, face: 0, arc: 150, b: 'aa20.P' })), ...pair('us20', 97.4, 2.3, 8.7, 40, 95, 'aa20'), ...pair('us20', 101, 2, 8.9, 40, 95, 'aa20'),
      ...[32.6, 35, 37.4].flatMap((x) => pair('us20', x, 12.6 - (x - 32.6) * 0.45, 6.4, 65, 90, 'aa20')), ...[10.4, 13.8].flatMap((x) => pair('us20', x, 14, 8.8, 90, 85, 'aa20')), ...[-17, -13.8].flatMap((x) => pair('us20', x, 12.7, 8.8, 90, 85, 'aa20')),
      ...[-71.4, -68.8, -66.2].flatMap((x) => pair('us20', x, 12.2, 6.3, 100, 85, 'aa20')), ...[1.8, 5.2].flatMap((y) => pair('us20', -92, y, 6.4, 180, 100, 'aa20')),
    ],
  }, { main: '16" main battery', sec: '5" secondary', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon' }),

  bismarck: cls({
    id: 'bismarck', name: 'Bismarck', cls: 'Bismarck class', nation: 'Germany', era: 'WW2', type: 'BB', year: 1941,
    blurb: 'Broad, steady and heavily subdivided. Superb optics, but limited radar and weak deck armor by later standards.',
    L: 251, B: 36, T: 9.9, std: 41700, full: 50900, speed: 29, power: '138,000 shp, 3 shafts', crew: 2092, range: '8,525 nm at 19 kts',
    air: [['ar196', 4]],
    belt: 320, deck: 95, turret: 360, tds: 0.62, hull: bisHull, citadel: [-85, 85], superstr: [-50, 38, 10, 20], eye: 36, top: 48, turn: 870, accel: 0.045,
    radar: [{ name: 'FuMO 23 Seetakt', range: 18, h: 30, fc: false }], sonar: { active: 0, passive: 9000 }, searchlights: 7, smoke: true,
    mounts: [
      { w: 'de38_52', x: 70.6, y: 0, z: 7.4, face: 0, arc: 145, b: 'main' }, { w: 'de38_52', x: 52.4, y: 0, z: 10.5, face: 0, arc: 145, b: 'main' }, { w: 'de38_52', x: -58.6, y: 0, z: 10.5, face: 180, arc: 145, b: 'main' }, { w: 'de38_52', x: -76.6, y: 0, z: 7, face: 180, arc: 145, b: 'main' },
      ...pair('de15_55', 26, 13.2, 6.1, 60, 80, 'sec'), ...pair('de15_55', 7.2, 15, 6.1, 90, 75, 'sec'), ...pair('de15_55', -24, 14.6, 6.1, 115, 80, 'sec'),
      ...pair('de105_65', 18.6, 13, 7.9, 80, 80, 'flak'), ...pair('de105_65', -0.6, 13.4, 7.9, 90, 80, 'flak'), ...pair('de105_65', -32, 12, 7.9, 100, 80, 'flak'), ...pair('de105_65', -42.6, 11.6, 7.9, 110, 80, 'flak'),
      ...pair('de37', 36.4, 3.8, 12.8, 60, 95, 'aa37'), ...pair('de37', 20.6, 6.2, 14.5, 85, 85, 'aa37'), ...pair('de37', -29.6, 5.2, 12.1, 95, 80, 'aa37'), ...pair('de37', -42.2, 2.4, 12.9, 125, 90, 'aa37'),
      ...pair('de20', 27.4, 6.8, 12.8, 60, 90, 'aa20'), ...pair('de20', 11.6, 6, 14.5, 90, 85, 'aa20'), ...pair('de20', -18.9, 5.6, 12.1, 90, 85, 'aa20'), ...pair('de20', -34, 5.2, 10.3, 100, 85, 'aa20'), ...pair('de20', -44.6, 3.6, 10.3, 120, 85, 'aa20'), ...pair('de20', 39.4, 2.6, 12.8, 60, 85, 'aa20'),
    ],
  }, { main: '38 cm main battery', sec: '15 cm secondary', flak: '10.5 cm flak', aa37: '3.7 cm flak', aa20: '2 cm flak' }),

  fletcher: cls({
    id: 'fletcher', name: 'USS Fletcher', cls: 'Fletcher class', nation: 'USA', era: 'WW2', type: 'DD', year: 1943,
    blurb: 'The definitive American destroyer: five 5-inch guns, ten torpedoes, depth charges, radar and 38 knots.',
    L: 114.73, B: 12.07, T: 4.19, std: 2325, full: 2924, speed: 38, power: '60,000 shp, 2 shafts', crew: 273, range: '6,500 nm at 15 kts',
    belt: 19, deck: 13, turret: 6, tds: 0, hull: lines(114.73, 12.07, { d: [[-55.6, 2.69], [-51.6, 3.74], [-44.7, 4.89], [-34.4, 5.61], [-22.9, 5.97], [-8.6, 6.04], [5.7, 6.04], [14.3, 5.82], [22.9, 5.19], [31.6, 4.16], [40.2, 2.96], [47, 1.87], [52.8, 0.91], [55.9, 0.33]],
      w: [[-57.4, 0.72], [-51.6, 2.69], [-43.6, 4.42], [-33.3, 5.61], [-20.1, 6.04], [1.1, 5.97], [11.5, 5.31], [21.8, 3.98], [31.6, 2.6], [41.3, 1.33], [49.9, 0.45], [57.4, 0]], z: [[-57.36, 3], [-10, 3], [20, 3.7], [57.36, 6.5]] }), citadel: [-22, 20], superstr: [-34, 30, 4, 8], eye: 22, top: 28, turn: 870, accel: 0.14,
    radar: [{ name: 'SG surface search', range: 36, h: 24, fc: false }, { name: 'Mk 4 fire control', range: 29, h: 16, fc: true }], sonar: { active: 2700, passive: 4000 }, searchlights: 2, smoke: true,
    mounts: [{ w: 'us5_38s', x: 38.2, y: 0, z: 5.3, face: 0, arc: 148, b: 'main' }, { w: 'us5_38s', x: 30.4, y: 0, z: 7.2, face: 0, arc: 148, b: 'main' }, { w: 'us5_38s', x: -19.6, y: 0, z: 8.1, face: 180, arc: 145, b: 'main' }, { w: 'us5_38s', x: -30.8, y: 0, z: 5.8, face: 180, arc: 145, b: 'main' }, { w: 'us5_38s', x: -39, y: 0, z: 3.3, face: 180, arc: 150, b: 'main' },
      { w: 'mk15', x: 1.6, y: 0, z: 6.2, face: 90, arc: 180, b: 'torp', stow: 0 }, { w: 'mk15', x: -12.2, y: 0, z: 6.2, face: 90, arc: 180, b: 'torp', stow: 180 }, { w: 'us40t', x: -25.4, y: 0, z: 8.3, face: 180, arc: 160, b: 'aa40' }, { w: 'us40t', x: 25.6, y: 0, z: 9.5, face: 0, arc: 130, b: 'aa40' },
      ...pair('us20', 21.5, 4.6, 5.9, 80, 85, 'aa20'), ...pair('us20', 18, 4.6, 5.9, 80, 85, 'aa20'), ...pair('us20', -5, 5, 3.1, 90, 85, 'aa20'), { w: 'us20', x: -49, y: 0, z: 3.1, face: 180, arc: 120, b: 'aa20.S' }, { w: 'dcrail', x: -54.6, y: 2.3, z: 3.1, face: 180, arc: 10, b: 'dc' }, { w: 'dcrail', x: -54.6, y: -2.3, z: 3.1, face: 180, arc: 10, b: 'dc' },
      ...[-34, -36.6, -43.6].flatMap((x) => pair('kgun', x, 4.2, 3.1, 90, 10, 'dc').map((m) => ({ ...m, b: 'dc' }))),],
  }, { main: '5" main battery', torp: '21" torpedoes', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon', dc: 'Depth charges' }),

  typeVII: cls({
    id: 'typeVII', name: 'U-96', cls: 'Type VIIC', nation: 'Germany', era: 'WW2', type: 'SS', year: 1941,
    blurb: 'The workhorse of the U-boat arm. Fast on the surface, slow and blind below it. Stealth is the only armor.',
    L: 67.1, B: 6.2, T: 4.8, std: 749, full: 851, speed: 17, subSpeed: 7.6, power: '2,800 hp diesel / 750 hp electric', crew: 44, range: '8,500 nm at 10 kts',
    belt: 0, deck: 0, turret: 0, tds: 0, hull: viiHull, citadel: [0, 0], superstr: [-3, 6, 1.5, 6], eye: 6, top: 6.5, turn: 330, accel: 0.06,
    radar: [], sonar: { active: 0, passive: 16000 }, maxDepth: 230, battery: 80 * 1852, searchlights: 0, smoke: false,
    mounts: [
      { w: 'g7e4', x: 30, y: 0, z: -2.5, face: 0, arc: 40, b: 'bow' }, { w: 'g7e1', x: -30, y: 0, z: -2, face: 180, arc: 40, b: 'stern' },
      { w: 'de88s', x: 8.6, y: 0, z: 1.75, face: 0, arc: 140, b: 'gun' }, { w: 'de20sub', x: -2.6, y: 0, z: 3.75, face: 180, arc: 150, b: 'aa20' },
    ],
  }, { bow: 'Bow torpedoes', stern: 'Stern torpedo', gun: '8.8 cm deck gun', aa20: '2 cm flak' }),
  ...FLEET2, ...FLEET_IJN, ...FLEET3, ...FLEET_WW2B, ...FLEET_CW, ...FLEET_CV, ...FLEET_WW1, ...FLEET_NEW, ...FLEET_LATE, ...FLEET_AMPH, ...FLEET_DESIGN, ...FLEET_NEVER, ...FLEET_X, ...FLEET_USF, ...FLEET_PLAN, ...FLEET_SUBS,
};
// Bismarck's sister, by 1944 with quadruple torpedo tubes, better radar and many more light guns.
{
  const { batteries, ...b } = SHIPS.bismarck, L = Object.fromEntries(batteries.map((q) => [q.id.split('.')[0], q.label])), add = pair;
  SHIPS.tirpitz = cls({
    ...b, id: 'tirpitz', name: 'Tirpitz', year: 1944, std: 42900, full: 52600, crew: 2608, blurb: 'Bismarck\'s sister hid in Norwegian fjords and never fired at an enemy ship, yet tied down the Home Fleet for two years. It took midget submarines, carrier strikes and five-ton bombs to finish her.', range: '8,870 nm at 19 kts',
    mounts: [...b.mounts, ...add('g7a4', -13.4, 15.2, 5.75, 90, 60, 'torp'), ...add('de20sub', 62, 9, 6.1, 60, 90, 'aa20'), ...add('de20sub', -66, 10, 6, 120, 90, 'aa20')],
  }, { ...L, torp: 'Torpedoes' });
}
Object.assign(SHIPS, lateUsn(SHIPS.iowa, SHIPS.fletcher));
// Tubes that train lie fore and aft until there is something to shoot at. Ships built from plans get this from the layout.
for (const id of ['iowa', 'fletcher', 'kidd661', 'bismarck', 'tirpitz', ...[FLEET2, FLEET_IJN, FLEET3, FLEET_WW2B, FLEET_CW, FLEET_CV, FLEET_WW1, FLEET_NEW, FLEET_LATE, FLEET_AMPH, FLEET_USF, FLEET_NEVER].flatMap((f) => Object.keys(f))]) for (const m of SHIPS[id]?.mounts ?? []) { const w = WEAPONS[m.w]; if (w.kind === 'torp' && w.train && m.z > 0 && m.stow === undefined) m.stow = m.x >= 0 ? 0 : 180; }
for (const c of Object.values(SHIPS)) if (!PLANS[c.id]) Object.assign(c, ewFit(c)); // ships from plans see to it when they are laid out
// Small submarine hunters that stop and let down a sonar over the stern.
for (const id of ['pauk', 'turya']) if (SHIPS[id]) SHIPS[id].tow ??= { name: 'MG-329 dipping sonar', gain: 2, max: 3 };
