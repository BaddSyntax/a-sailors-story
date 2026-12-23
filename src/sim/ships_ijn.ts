import { cls, pair } from './shipdef.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

const one = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
const shoHull = [[0, 0.12, 0.02, 7.6], [0.015, 0.36, 0.1, 7.6], [0.05, 0.58, 0.36, 7.6], [0.12, 0.8, 0.66, 7.6], [0.22, 0.95, 0.9, 7.6], [0.36, 1, 1, 7.6], [0.55, 1, 1, 7.6], [0.68, 0.94, 0.86, 7.8], [0.78, 0.78, 0.6, 8.2], [0.87, 0.56, 0.34, 9], [0.94, 0.36, 0.15, 9.8], [0.98, 0.2, 0.05, 10.3], [1, 0.03, 0, 10.6]];
const yamHull = [[0, 0.06, 0.01, 6.3], [0.015, 0.28, 0.06, 6.3], [0.05, 0.52, 0.3, 6.3], [0.1, 0.74, 0.58, 6.4], [0.16, 0.9, 0.8, 6.7], [0.24, 0.98, 0.94, 7.4], [0.36, 1, 1, 8.2], [0.52, 1, 1, 8.4], [0.62, 0.95, 0.92, 8.1], [0.7, 0.84, 0.74, 7.9], [0.78, 0.68, 0.52, 8.1], [0.85, 0.52, 0.33, 8.7], [0.91, 0.38, 0.18, 9.4], [0.96, 0.24, 0.07, 10], [0.985, 0.14, 0.02, 10.2], [1, 0.03, 0, 10.3]];

export const FLEET_IJN: Record<string, ShipClass> = {
  shokaku: cls({
    id: 'shokaku', name: 'Shokaku', cls: 'Shokaku class', nation: 'Japan', era: 'WW2', type: 'CV', year: 1942,
    blurb: 'The best Japanese carriers of the war: fast, well protected for their type and flown by the most experienced crews afloat. Pearl Harbor, Coral Sea, Santa Cruz.',
    L: 257.5, B: 26, T: 8.87, std: 25675, full: 32105, speed: 34.2, power: '160,000 shp, 4 shafts', crew: 1660, range: '9,700 nm at 18 kts',
    air: [['zero', 27], ['val', 27], ['kate', 18]],
    belt: 46, deck: 65, turret: 0, tds: 0.35, hull: shoHull, citadel: [-72, 74], superstr: [-124, 117, 13, 18], eye: 27, top: 36, turn: 760, accel: 0.06, deckBeam: 21,
    radar: [{ name: 'Type 21 air and surface search', range: 26, h: 28, fc: false }], searchlights: 3, smoke: true,
    mounts: [
      ...[77, 57, -57.5, -72].map((x) => one('jp127hl', x, 16.4, 11.4, -90, 85, 'sec.P')), ...[77, 57, -41, -55].map((x) => one('jp127hl', x, -16.4, 11.4, 90, 85, 'sec.S')),
      ...[1, -6, -13, -20, -42].map((x) => one('jp25tr', x, 16, 12.1, -90, 85, 'aa25.P')), one('jp25tr', 120.5, 3.4, 10.7, -20, 110, 'aa25.P'), ...[22, 15, -71, -78, -93].map((x) => one('jp25tr', x, -16, 12.1, 90, 85, 'aa25.S')), one('jp25tr', 120.5, -3.4, 10.7, 20, 110, 'aa25.S'),
    ],
  }, { sec: '12.7 cm dual purpose', aa25: '25 mm AA' }),

  yamato: cls({
    id: 'yamato', name: 'Yamato', cls: 'Yamato class', nation: 'Japan', era: 'WW2', type: 'BB', year: 1944,
    blurb: 'The largest battleship ever built, with nine 46 cm guns and armor no other ship could match. Her fire control radar was poor, so she needed daylight to use them.',
    L: 263, B: 38.9, T: 10.86, std: 65027, full: 71659, speed: 27.5, power: '150,000 shp, 4 shafts', crew: 2767, range: '7,200 nm at 16 kts',
    belt: 410, deck: 200, turret: 650, tds: 0.5, hull: yamHull, citadel: [-72, 66], superstr: [-50, 16, 10, 22], eye: 38, top: 44, turn: 640, accel: 0.04,
    radar: [{ name: 'Type 22 surface search', range: 28, h: 34, fc: false }], searchlights: 6, smoke: true,
    mounts: [
      one('jp46', 51, 0, 9.3, 0, 145, 'main'), one('jp46', 30.5, 0, 12.6, 0, 145, 'main'), one('jp46', -64.5, 0, 9.0, 180, 145, 'main'),
      one('jp155', 13.2, 0, 16.2, 0, 135, 'sec'), one('jp155', -47.5, 0, 13.6, 180, 135, 'sec'),
      ...[-6, -17, -28].flatMap((x) => pair('jp127hl', x, 12.6, 12.2, 90, 85, 'dp')), ...[-11.5, -22, -33].flatMap((x) => pair('jp127hl', x, 7.8, 15.2, 90, 80, 'dp')),
      ...([[2, 11.5, 12.2], [-39, 11.6, 12.2], [6.5, 9.4, 14.4], [-42, 7, 14.6], [-2, 7.4, 17], [18, 13.5, 8.9], [-37, 17, 8.9], [-51, 16.4, 8.7], [22, 16.2, 8.7], [-56, 16.2, 8.6], [-92, 12.4, 7.2], [-100, 11, 7.1]] as const).flatMap(([x, y, z]) => pair('jp25tr', x, y, z, x < -60 ? 120 : 90, 85, 'aa25')),
    ],
  }, { main: '46 cm main battery', sec: '15.5 cm secondary', dp: '12.7 cm dual purpose', aa25: '25 mm AA' }),
};
