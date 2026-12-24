import { cls, pair } from './shipdef.ts';
import { lines } from './shape.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

const one = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
const shoHull = [[0, 0.12, 0.02, 7.6], [0.015, 0.36, 0.1, 7.6], [0.05, 0.58, 0.36, 7.6], [0.12, 0.8, 0.66, 7.6], [0.22, 0.95, 0.9, 7.6], [0.36, 1, 1, 7.6], [0.55, 1, 1, 7.6], [0.68, 0.94, 0.86, 7.8], [0.78, 0.78, 0.6, 8.2], [0.87, 0.56, 0.34, 9], [0.94, 0.36, 0.15, 9.8], [0.98, 0.2, 0.05, 10.3], [1, 0.03, 0, 10.6]];
const yamHull = lines(263, 38.9, { d: [[-129, 5.6], [-122, 8.4], [-112, 11.4], [-100, 14], [-85, 16.6], [-68, 18.4], [-50, 19.2], [-30, 19.45], [-5, 19.45], [10, 19.2], [30, 18], [45, 16.4], [60, 14], [75, 11.3], [90, 8.4], [104, 5.9], [116, 4.1], [126, 2.6]],
  w: [[-131.5, 0], [-118, 5.6], [-104, 10], [-86, 15], [-68, 18], [-50, 19.2], [-10, 19.45], [10, 18.8], [30, 16.2], [50, 12.4], [70, 8], [90, 4.2], [108, 1.7], [131.5, 0]], z: [[-131.5, 6.6], [-100, 6.9], [-75, 7.7], [-50, 8.3], [-10, 8.4], [20, 8.1], [55, 7.5], [80, 7.6], [105, 8.8], [131.5, 10.4]] });

export const FLEET_IJN: Record<string, ShipClass> = {
  shokaku: cls({
    id: 'shokaku', name: 'Shokaku', cls: 'Shokaku class', nation: 'Japan', era: 'WW2', type: 'CV', year: 1942,
    blurb: 'The best Japanese carriers of the war: fast, well protected for their type and flown by the most experienced crews afloat. Pearl Harbor, Coral Sea, Santa Cruz.',
    L: 257.5, B: 26, T: 8.87, std: 25675, full: 32105, speed: 34.2, power: '160,000 shp, 4 shafts', crew: 1660, range: '9,700 nm at 18 kts',
    air: [['zero', 27], ['val', 27], ['kate', 18]],
    belt: 46, deck: 65, turret: 0, tds: 0.35, hull: lines(257.5, 26, { d: [[-124.9, 5.62], [-115.9, 7.8], [-100.4, 10.4], [-77.2, 12.09], [-51.5, 12.87], [-19.3, 13], [12.9, 13], [32.2, 12.54], [51.5, 11.18], [70.8, 10.4], [90.1, 8.32], [105.6, 6.37], [118.5, 4.42], [125.5, 2.47]],
      w: [[-128.8, 1.56], [-115.9, 5.62], [-97.8, 9.42], [-74.7, 12.09], [-45.1, 13], [2.6, 12.87], [25.8, 11.1], [48.9, 8.32], [70.8, 5.42], [92.7, 2.77], [112, 0.97], [128.8, 0]], z: [[-128.75, 7.6], [60, 7.6], [90, 8.6], [128.75, 10.6]] }), citadel: [-72, 74], superstr: [-124, 117, 13, 18], eye: 27, top: 36, turn: 760, accel: 0.06, deckBeam: 21,
    radar: [{ name: 'Type 21 air and surface search', range: 26, h: 28, fc: false }], searchlights: 3, smoke: true,
    mounts: [
      ...[77, 57, -57.5, -72].map((x) => one('jp127hl', x, 16.4, 11.4, -90, 85, 'sec.P')), ...[77, 57, -41, -55].map((x) => one('jp127hl', x, -16.4, 11.4, 90, 85, 'sec.S')),
      ...[1, -6, -13, -20, -42].map((x) => one('jp25tr', x, 16, 12.1, -90, 85, 'aa25.P')), one('jp25tr', 118, 2.6, 10.7, -20, 110, 'aa25.P'), ...[22, 15, -71, -78, -93].map((x) => one('jp25tr', x, -16, 12.1, 90, 85, 'aa25.S')), one('jp25tr', 118, -2.6, 10.7, 20, 110, 'aa25.S'),
    ],
  }, { sec: '12.7 cm dual purpose', aa25: '25 mm AA' }),

  yamato: cls({
    id: 'yamato', name: 'Yamato', cls: 'Yamato class', nation: 'Japan', era: 'WW2', type: 'BB', year: 1944,
    blurb: 'The largest battleship ever built, with nine 46 cm guns and armor no other ship could match. Her fire control radar was poor, so she needed daylight to use them.',
    L: 263, B: 38.9, T: 10.86, std: 65027, full: 71659, speed: 27.5, power: '150,000 shp, 4 shafts', crew: 2767, range: '7,200 nm at 16 kts',
    belt: 410, deck: 200, turret: 650, tds: 0.5, hull: yamHull, citadel: [-72, 66], superstr: [-50, 16, 10, 22], eye: 38, top: 44, turn: 640, accel: 0.04,
    radar: [{ name: 'Type 22 surface search', range: 28, h: 34, fc: false }], searchlights: 6, smoke: true,
    mounts: [
      one('jp46', 51.5, 0, 8.6, 0, 145, 'main'), one('jp46', 29.6, 0, 12.2, 0, 145, 'main'), one('jp46', -66, 0, 9.3, 180, 145, 'main'),
      one('jp155', 12.8, 0, 15.6, 0, 135, 'sec'), one('jp155', -47.2, 0, 13.8, 180, 135, 'sec'),
      ...[[-8, 11.6], [-18.8, 11.6], [-28.6, 12]].flatMap(([x, y]) => pair('jp127hl', x, y, 11.4, 90, 85, 'dp')), ...[-13, -24, -33].flatMap((x) => pair('jp127hl', x, 7.2, 14.3, 90, 80, 'dp')),
      ...([[-49, 9.9, 8.9], [-43.8, 10.8, 8.9], [-35.4, 13, 9], [-1.4, 10.4, 9], [5.8, 9, 9], [-30.2, 17.9, 8.9], [-6, 17.9, 8.9], [-23.6, 16.6, 8.9], [-39.4, 8.6, 11.4], [-2.4, 6.4, 14.4], [2.6, 5.2, 11.6], [-92, 12.4, 7.6], [-100, 9.6, 7.4]] as const).flatMap(([x, y, z]) => pair('jp25tr', x, y, z, x < -60 ? 120 : x < -38 ? 110 : x > 0 ? 70 : 90, 85, 'aa25')),
    ],
  }, { main: '46 cm main battery', sec: '15.5 cm secondary', dp: '12.7 cm dual purpose', aa25: '25 mm AA' }),
};
