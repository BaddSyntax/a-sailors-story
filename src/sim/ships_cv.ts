import { both, build, form, lines, on } from './shape.ts';
import type { MountDef, ShipClass } from './shipdef.ts';

const US = { sec: '5" guns', aa40: '40 mm Bofors', aa20: '20 mm Oerlikon' };
const UK = { sec: '4.5" guns', pom: 'Pom-poms', aa20: '20 mm Oerlikon', dart: 'Sea Dart', ciws: 'Phalanx' };
const USN = { g127: '5"/54 guns', sam: 'Sea Sparrow', ciws: 'Phalanx' };
const SU = { g76: '76 mm guns', ciws: 'AK-630', rbu: 'RBU-6000', osa: 'Osa-M (SA-N-4)', shtorm: 'Shtorm (SA-N-3)', bazalt: 'Bazalt (SS-N-12)' };
/** On a sponson: height above the waterline, not the deck. */
const at = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
const pair = (w: string, x: number, y: number, z: number, arc: number, b: string, one = false): MountDef[] => [at(w, x, y, z, -90, arc, one ? b : b + '.P'), at(w, x, -y, z, 90, arc, one ? b : b + '.S')];
const r = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc });
/** Kiev: sideways place of the island, the same as its wall in sim/deck.ts; and the hull, blunt at the deck forward and stepped down at the quarters. */
const ISL = -10.2, kievHull: number[][] = [[0, 0.74, 0.5, 9.2], [0.02, 0.8, 0.58, 9.2], [0.05, 0.88, 0.68, 9.2], [0.085, 0.96, 0.78, 9.2], [0.1, 0.98, 0.82, 12.7], [0.16, 1, 0.92, 12.7], [0.25, 1, 0.98, 12.7], [0.35, 1, 1, 12.7], [0.5, 1, 1, 12.7], [0.58, 1, 0.985, 12.7], [0.65, 0.99, 0.93, 12.7], [0.7, 0.965, 0.84, 12.75], [0.75, 0.92, 0.71, 13], [0.8, 0.84, 0.55, 13.4], [0.85, 0.725, 0.38, 13.9], [0.9, 0.6, 0.22, 14.7], [0.95, 0.485, 0.085, 15.6], [0.985, 0.41, 0.012, 16.3], [1, 0.37, 0, 16.6]];
export const FLEET_CV: Record<string, ShipClass> = {
  enterprise: build({
    id: 'enterprise', name: 'USS Enterprise', cls: 'Yorktown class', nation: 'USA', era: 'WW2', type: 'CV', year: 1942,
    blurb: 'The Big E. For part of 1942 she was the only American fleet carrier left in the Pacific, patched up between battles and sent out again.',
    L: 246.7, B: 25.4, T: 7.9, std: 19800, full: 25500, speed: 32.5, power: '120,000 shp, 4 shafts', crew: 2217, range: '12,500 nm at 15 kts', air: [['wildcat', 36], ['dauntless', 36], ['avenger', 15]],
    belt: 102, deck: 38, turret: 0, tds: 0.35, hull: lines(246.7, 25.4, { d: [[-119.6, 6.04], [-111, 8.38], [-96.2, 10.54], [-74, 11.81], [-49.3, 12.57], [-18.5, 12.7], [12.3, 12.7], [30.8, 12.26], [49.3, 10.92], [67.8, 10.16], [86.3, 8.13], [101.1, 6.22], [113.5, 4.32], [120.3, 2.41]],
      w: [[-123.3, 1.52], [-111, 6.04], [-93.7, 9.49], [-71.5, 11.81], [-43.2, 12.7], [2.5, 12.57], [24.7, 11.18], [46.9, 8.38], [67.8, 5.46], [88.8, 2.79], [107.3, 0.95], [123.3, 0]], z: [[-123.35, 7.6], [70, 7.6], [92, 9], [123.35, 12]] }), citadel: [-66, 70], superstr: [-120, 118, 15, 20.5], eye: 32, top: 44, turn: 740, accel: 0.055, deckBeam: 20,
    radar: [r('SG surface search', 38, 34), r('Mk 4 fire control', 34, 30, true)], searchlights: 4, smoke: true,
    mounts: [...pair('us5_38o', 88, 15.6, 13.6, 85, 'sec'), ...pair('us5_38o', 80, 16.4, 13.6, 85, 'sec'), ...pair('us5_38o', -82, 16.4, 13.6, 85, 'sec'), ...pair('us5_38o', -90, 15.8, 13.6, 85, 'sec'), at('us40q', 35.2, -13.6, 19.5, 60, 120, 'aa40.S'), at('us40q', -10, -13.6, 19.5, 120, 120, 'aa40.S'), at('us40q', 58, 17.4, 14, -80, 85, 'aa40.P'), at('us40q', -58, 17.4, 14, -100, 85, 'aa40.P'), ...[46, 42, 38, -30, -34, -38, -42].flatMap((x) => pair('us20', x, 16.3, 14.8, 85, 'aa20'))],
  }, US),
  illustrious: build({
    id: 'illustrious', name: 'HMS Illustrious', cls: 'Illustrious class', nation: 'Britain', era: 'WW2', type: 'CV', year: 1941,
    blurb: 'An armored box with a flight deck for a lid. She carried few aircraft, but took six heavy bombs in ten minutes off Malta and steamed away.',
    L: 229.6, B: 29.2, T: 8.5, std: 23000, full: 28619, speed: 30.5, power: '111,000 shp, 3 shafts', crew: 1200, range: '10,700 nm at 10 kts', air: [['swordfish', 24], ['fulmar', 12]],
    belt: 114, deck: 76, turret: 0, tds: 0.45, hull: lines(229.6, 29.2, { d: [[-111.4, 7.36], [-103.3, 10.22], [-89.5, 12.41], [-68.9, 13.58], [-45.9, 14.45], [-17.2, 14.6], [11.5, 14.6], [28.7, 14.09], [45.9, 12.56], [63.1, 11.68], [80.4, 9.34], [94.1, 7.15], [105.6, 4.96], [111.9, 2.77]],
      w: [[-114.8, 1.75], [-103.3, 7.36], [-87.2, 11.13], [-66.6, 13.58], [-40.2, 14.6], [2.3, 14.45], [23, 12.85], [43.6, 9.64], [63.1, 6.28], [82.7, 3.21], [99.9, 1.09], [114.8, 0]], z: [[-114.8, 11.9], [114.8, 11.9]] }), citadel: [-64, 66], superstr: [-112, 108, 15, 17], eye: 28, top: 40, turn: 760, accel: 0.05, deckBeam: 19,
    radar: [r('Type 279 warning', 28, 36), r('Type 285 fire control', 25, 24, true)], searchlights: 4, smoke: true,
    mounts: [...pair('uk45_45', 76, 15.1, 11.9, 105, 'sec'), ...pair('uk45_45', 67, 15.9, 11.9, 105, 'sec'), ...pair('uk45_45', -66, 15.9, 11.9, 105, 'sec'), ...pair('uk45_45', -75, 15.4, 11.9, 105, 'sec'), at('ukpom', 46.2, -13, 13.7, 50, 125, 'pom.S'), at('ukpom', 39.8, -13, 15, 50, 125, 'pom.S'), at('ukpom', -10, -13, 14, 130, 125, 'pom.S'), at('ukpom', -0.6, -13, 17.6, 100, 100, 'pom.S'), at('ukpom', 50, 16.6, 11.6, -80, 85, 'pom.P'), at('ukpom', -46, 16.6, 11.6, -100, 85, 'pom.P'), ...[30, 26, -30, -34].flatMap((x) => pair('us20', x, 15.3, 11.55, 85, 'aa20'))],
  }, UK),
  invincible: build({
    id: 'invincible', name: 'HMS Invincible', cls: 'Invincible class', nation: 'Britain', era: 'Cold War', type: 'CV', year: 1983,
    blurb: 'Ordered as a "through-deck cruiser" because nobody would pay for a carrier. The ramp at the bow lets a loaded Sea Harrier leap off a deck half the usual length.',
    L: 209.1, B: 27.5, T: 6.6, std: 16860, full: 20600, speed: 28, power: '97,200 shp, 4 gas turbines, 2 shafts', crew: 1051, range: '7,000 nm at 19 kts', air: [['sharrier', 8], ['seaking', 11]],
    belt: 0, deck: 0, turret: 0, tds: 0.15, hull: form({ bow: 0.42, run: 0.26, stern: 0.93, swl: 0.6, z: [12.7, 12.7, 12.8], full: 2.5 }), citadel: [-52, 56], superstr: [-100, 80, 14, 17], eye: 28, top: 46, turn: 720, accel: 0.08, deckBeam: 17,
    radar: [r('Type 992 surface search', 45, 38), r('Type 909 fire control', 36, 28, true)], airR: 270, sonar: { active: 8000, passive: 9000 }, ecm: 0.4, chaff: 32, decoys: 6, defense: 3, noise: 0.7, searchlights: 0, smoke: false,
    mounts: [at('seadart', 82, -5, 14.8, 0, 140, 'dart'), at('phalanx', 95, 0, 12.9, 0, 140, 'ciws'), at('phalanx', -98, -13, 14.6, 180, 140, 'ciws')],
  }, UK),
  kiev: build({
    id: 'kiev', name: 'Kiev', cls: 'Project 1143 Krechyet', nation: 'USSR', era: 'Cold War', type: 'CV', year: 1977,
    blurb: 'Half missile cruiser, half aircraft carrier. Officially a "heavy aircraft-carrying cruiser", so that she could pass the Turkish Straits.',
    L: 273, B: 32.7, T: 9.5, std: 30530, full: 41370, speed: 32, power: '200,000 shp, 4 shafts', crew: 1612, range: '13,500 nm at 18 kts', air: [['yak38', 12], ['ka27', 16], ['ka25', 2]],
    belt: 0, deck: 20, turret: 5, tds: 0.3, hull: kievHull, citadel: [-72, 72], superstr: [-132, 56, 14, 20], eye: 34, top: 56, turn: 900, accel: 0.07, deckBeam: 31,
    radar: [r('Volga surface search', 48, 44), r('Argument targeting', 70, 34, true)], airR: 330, sonar: { active: 12000, passive: 15000 }, tow: { name: 'Vega variable-depth sonar', gain: 1.6, max: 16 }, ecm: 0.42, chaff: 48, decoys: 8, defense: 7, noise: 1, searchlights: 2, smoke: false,
    mounts: [...both('bazalt', 86.5, 5.9, 0.1, 3, 180, 'bazalt', true), ...both('bazalt', 59.8, 7.8, 0.05, 3, 180, 'bazalt', true), at('san3', 62, 0, 17.5, 0, 140, 'shtorm'), at('san3', -28, ISL, 20.5, 180, 130, 'shtorm'), at('ru76t', 88, 0, 17.55, 0, 145, 'g76'), at('ru76t', -42, ISL - 2.2, 16.7, 180, 120, 'g76'), on('san4', 54.4, 10.8, 0.1, -70, 110, 'osa'), at('san4', -42, -18, 13.9, 110, 110, 'osa'), on('rbu6000', 121.8, 0, 0.1, 0, 150, 'rbu'), on('rbu6000', 109.4, 0, 0.1, 0, 150, 'rbu'),
      at('ak630', 49.2, 18.6, 12.4, -60, 110, 'ciws.P'), at('ak630', 57.6, 16, 12.4, -50, 110, 'ciws.P'), at('ak630', 42.9, ISL, 18.8, 50, 110, 'ciws.S'), at('ak630', 47, ISL, 18.8, 50, 110, 'ciws.S'), at('ak630', -129.5, 13.6, 10.4, -130, 100, 'ciws.P'), at('ak630', -118.5, 14.6, 10.4, -120, 100, 'ciws.P'), at('ak630', -129.6, -16.5, 10.4, 130, 100, 'ciws.S'), at('ak630', -118.6, -17.4, 10.4, 120, 100, 'ciws.S')],
  }, SU),
};
