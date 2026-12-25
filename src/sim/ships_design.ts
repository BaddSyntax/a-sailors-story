import { cls, pair } from './shipdef.ts';
import { lines } from './shape.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

/* Battleships that were designed but never built. */
const one = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
const search = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc });
const montanaHull = lines(281.94, 36.88, { d: [[-136, 5.2], [-127, 8.6], [-118, 11], [-109, 13], [-101, 14.6], [-84, 16.7], [-66, 17.8], [-45, 18.3], [-15, 18.44], [8, 18.44], [20, 18.3], [37, 17.1], [54, 15.3], [71, 12.9], [89, 9.9], [106, 6.6], [123, 3.8], [134, 2.2]],
  w: [[-135.5, 0], [-126, 4.6], [-114, 9], [-98, 13.4], [-78, 16.8], [-56, 18.2], [-30, 18.44], [8, 18.44], [28, 17.2], [48, 14.4], [68, 10.6], [88, 6.4], [106, 3], [122, 1], [136, 0]], z: [[-140.97, 6.6], [-60, 6], [20, 6], [50, 6.4], [80, 7.6], [112, 9.4], [140.97, 11.4]] });
const h44Hull = lines(345, 51.5, { d: [[-166, 9.6], [-154, 14.2], [-134, 19.4], [-108, 23.4], [-78, 25.3], [-40, 25.75], [22, 25.75], [55, 24.6], [84, 21.4], [112, 16.2], [137, 10.6], [153, 6.6], [166, 3.2]],
  w: [[-172.5, 0], [-157, 6.8], [-138, 12.6], [-110, 19.8], [-76, 24.6], [-42, 25.75], [15, 25.75], [48, 23.8], [76, 19.6], [103, 13.6], [130, 7.2], [151, 2.8], [172.5, 0]], z: [[-172.5, 7.9], [-120, 6.9], [-55, 6.5], [55, 6.5], [98, 7.1], [138, 8.8], [172.5, 10.8]] });
const US = { main: '16" main battery', sec: '5"/54 secondary', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon', vls: 'Tomahawk, vertical launchers', tlam: 'Tomahawk, armored boxes', sm2: 'Standard SM-2', ssm: 'Harpoon', ciws: 'Phalanx' };
const main16 = [one('us16_50', 70.4, 0, 7.5, 0, 150, 'main'), one('us16_50', 49, 0, 10.6, 0, 148, 'main'), one('us16_50', -48.2, 0, 10.2, 180, 148, 'main'), one('us16_50', -69.6, 0, 6.9, 180, 150, 'main')];
const two = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef[] => [one(w, x, y, z, -face, arc, b), one(w, x, -y, z, face, arc, b)];

export const FLEET_DESIGN: Record<string, ShipClass> = {
  montana: cls({
    id: 'montana', name: 'USS Montana', cls: 'Montana class', nation: 'USA', era: 'WW2', type: 'BB', year: 1945,
    blurb: 'Ordered in 1940 and cancelled in 1943 with no keel laid: Iowa guns, but twelve of them, behind armor made to stop their own shells. Slower than Iowa and too wide for the Panama Canal. Shown as she might have looked in 1945.',
    L: 281.94, B: 36.88, T: 11.07, std: 61469, full: 71632, speed: 28, power: '172,000 shp, 4 shafts', crew: 2149, range: '15,000 nm at 15 kts', air: [['kingfisher', 3]],
    belt: 409, deck: 187, turret: 572, tds: 0.65, hull: montanaHull, citadel: [-84, 86], superstr: [-38, 41, 10, 21], eye: 40, top: 50, turn: 800, accel: 0.045,
    radar: [search('SG surface search', 41, 38), search('Mk 8 fire control', 37, 35, true)], searchlights: 4, smoke: true,
    mounts: [...main16, ...[29.2, 1.2, -26.2].flatMap((x) => pair('us5_54t', x, 14.6, 6.4, 90, 82, 'sec')), ...[15.2, -12.4].flatMap((x) => pair('us5_54t', x, 11.4, 9, 90, 80, 'sec')),
      ...pair('us40q', 96.8, 5.2, 9.2, 45, 100, 'aa40'), ...pair('us40q', 53.4, 11.8, 7.4, 70, 85, 'aa40'), one('us40q', 44.9, 0, 14.75, 0, 150, 'aa40.S'), ...pair('us40q', 25.9, 7.5, 12, 75, 85, 'aa40'), ...pair('us40q', 18.4, 7.6, 14.6, 80, 85, 'aa40'), ...pair('us40q', -22.9, 6.2, 14.4, 95, 80, 'aa40'), ...pair('us40q', -29.4, 6, 12.2, 105, 80, 'aa40'), one('us40q', -41.6, 0, 14.35, 180, 150, 'aa40.S'), ...pair('us40q', -48.5, 14.4, 7.2, 110, 90, 'aa40'), ...pair('us40q', -102.5, 11.6, 7.4, 125, 95, 'aa40'), ...pair('us40q', -135.2, 3.9, 7.6, 150, 95, 'aa40'),
      ...[89.6, 86.6].flatMap((x) => pair('us20', x, 8.2, 8, 50, 95, 'aa20')), ...[38.6, 35.8].flatMap((x) => pair('us20', x, 9.8, 8.7, 65, 85, 'aa20')), ...[20, 22.4, -9, -11.4, -14, -17].flatMap((x) => pair('us20', x, 17, 6.1, 90, 85, 'aa20')), ...[-41, -43.4].flatMap((x) => pair('us20', x, 11, 8.7, 105, 85, 'aa20')), ...[-80, -83, -86, -89].flatMap((x) => pair('us20', x, 13.4, 6.4, 100, 85, 'aa20'))],
  }, US),
  montana84: cls({
    id: 'montana84', name: 'USS Montana (1988)', cls: 'Montana class, modernized', nation: 'USA', era: 'Cold War', type: 'BB', year: 1988,
    blurb: 'What might have been: Montana finished after the war, laid up, then brought back beside the Iowas with a deeper refit. Vertical launchers fill the space between her funnels, and more of them, for Standard missiles, stand where four of her 5-inch mounts were. Two illuminators took the place of the forward and after 5-inch directors. Twelve 16-inch guns, 90 Tomahawks, 128 Standards and four Phalanx.',
    L: 281.94, B: 36.88, T: 11.3, std: 62000, full: 72300, speed: 28, power: '172,000 shp, 4 shafts', crew: 1800, range: '15,000 nm at 15 kts',
    belt: 409, deck: 187, turret: 572, tds: 0.65, hull: montanaHull, citadel: [-84, 86], superstr: [-38, 41, 10, 21], eye: 40, top: 52, turn: 800, accel: 0.045,
    radar: [search('SPS-67 surface search', 50, 42), search('Mk 13 fire control', 41, 35, true), search('SPG-62 illuminators', 45, 30, true)], airR: 330, ecm: 0.42, chaff: 40, decoys: 4, defense: 8, searchlights: 2, smoke: false,
    mounts: [...main16, ...[29.2, 1.2, -26.2].flatMap((x) => pair('us5_54t', x, 14.6, 6.4, 90, 82, 'sec')),
      ...[3.3, -3.3].flatMap((y) => [one('tasm61', -1.6, y, 11.14, 0, 180, 'vls'), one('tasm16', -1.6, y, 11.15, 0, 180, 'vls')]), ...[-30.4, -35.4].flatMap((x) => two('tasm', x, 7.4, 11.3, 90, 180, 'tlam')),
      ...[15.3, -12.6].flatMap((x) => two('sm2c', x, 11.5, 8.68, 0, 180, 'sm2')), ...pair('phalanx', 23.4, 7.4, 17.6, 60, 120, 'ciws'), ...pair('phalanx', -24.4, 7.6, 15.6, 115, 110, 'ciws')],
  }, US),
  h44: cls({
    id: 'h44', name: 'H-44 study', cls: 'H-44 study', nation: 'Germany', era: 'WW2', type: 'BB', year: 1944,
    blurb: 'A paper ship of 131,000 tons, the last and largest of the H studies. No gun, turret or yard for her existed; her designers never meant to build her. Drawn here from the H-39 battleship that was begun, made as large as the study says.',
    L: 345, B: 51.5, T: 12.7, std: 131000, full: 141500, speed: 29.8, power: '266,000 shp, diesel and steam, 4 shafts', crew: 3600, range: '20,000 nm at 19 kts', air: [['ar196', 6]],
    belt: 380, deck: 330, turret: 385, tds: 0.75, hull: h44Hull, citadel: [-118, 112], superstr: [-66, 60, 12, 24], eye: 42, top: 56, turn: 1150, accel: 0.03,
    radar: [search('FuMO 26 Seetakt', 25, 38, true)], sonar: { active: 0, passive: 9000 }, searchlights: 8, smoke: true,
    mounts: [one('de508', 97, 0, 8.4, 0, 145, 'main'), one('de508', 71, 0, 12.6, 0, 145, 'main'), one('de508', -79, 0, 12.2, 180, 145, 'main'), one('de508', -105, 0, 8, 180, 145, 'main'),
      ...pair('de15_55', 40, 20.6, 7.3, 65, 80, 'sec'), ...pair('de15_55', 11, 21.6, 7.2, 90, 78, 'sec'), ...pair('de15_55', -26, 21.6, 7.2, 110, 80, 'sec'),
      ...pair('de105_65', 25, 17.4, 9.9, 80, 80, 'flak'), ...pair('de105_65', -7.4, 17.6, 9.9, 90, 80, 'flak'), ...pair('de105_65', -39, 17, 9.9, 100, 80, 'flak'), ...pair('de105_65', -52, 15.6, 9.9, 115, 80, 'flak'),
      ...pair('de37', 57, 4.6, 14.9, 50, 95, 'aa37'), ...pair('de37', 42, 9, 17.4, 70, 85, 'aa37'), ...pair('de37', 14, 9.4, 14.2, 90, 80, 'aa37'), ...pair('de37', -14, 9.4, 14.2, 90, 80, 'aa37'), ...pair('de37', -30, 9.4, 14.2, 95, 80, 'aa37'), ...pair('de37', -46, 9, 14.2, 110, 85, 'aa37'), ...pair('de37', -57.6, 4.6, 14.2, 140, 90, 'aa37'),
      ...pair('de20q', 120, 6, 8.3, 40, 95, 'aa20'), ...pair('de20q', 31, 10.4, 14.2, 80, 85, 'aa20'), ...pair('de20q', -40, 5.4, 16.8, 100, 85, 'aa20'), ...pair('de20q', -124, 14, 7.2, 120, 90, 'aa20'), ...pair('de20q', -140, 10, 7.4, 140, 95, 'aa20')],
  }, { main: '50.8 cm main battery', sec: '15 cm secondary', flak: '10.5 cm flak', aa37: '3.7 cm flak', aa20: '2 cm flak' }),
};
