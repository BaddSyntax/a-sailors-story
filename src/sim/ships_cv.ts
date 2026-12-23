import { both, build, form, on } from './shape.ts';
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
const ISL = -6.9, kievHull: number[][] = [[0, 0.74, 0.5, 9.2], [0.02, 0.8, 0.58, 9.2], [0.05, 0.88, 0.68, 9.2], [0.085, 0.96, 0.78, 9.2], [0.1, 0.98, 0.82, 12.7], [0.16, 1, 0.92, 12.7], [0.25, 1, 0.98, 12.7], [0.35, 1, 1, 12.7], [0.5, 1, 1, 12.7], [0.58, 1, 0.985, 12.7], [0.65, 0.99, 0.93, 12.7], [0.7, 0.965, 0.84, 12.75], [0.75, 0.92, 0.71, 13], [0.8, 0.84, 0.55, 13.4], [0.85, 0.725, 0.38, 13.9], [0.9, 0.58, 0.22, 14.4], [0.95, 0.44, 0.085, 15], [0.985, 0.345, 0.012, 15.5], [1, 0.31, 0, 15.7]];
export const FLEET_CV: Record<string, ShipClass> = {
  enterprise: build({
    id: 'enterprise', name: 'USS Enterprise', cls: 'Yorktown class', nation: 'USA', era: 'WW2', type: 'CV', year: 1942,
    blurb: 'The Big E. For part of 1942 she was the only American fleet carrier left in the Pacific, patched up between battles and sent out again.',
    L: 246.7, B: 25.4, T: 7.9, std: 19800, full: 25500, speed: 32.5, power: '120,000 shp, 4 shafts', crew: 2217, range: '12,500 nm at 15 kts', air: [['wildcat', 36], ['dauntless', 36], ['avenger', 15]],
    belt: 102, deck: 38, turret: 0, tds: 0.35, hull: form({ bow: 0.42, run: 0.3, stern: 0.6, swl: 0.36, z: [7.6, 7.8, 12], full: 2.2 }), citadel: [-66, 70], superstr: [-120, 118, 15, 20.5], eye: 32, top: 44, turn: 740, accel: 0.055, deckBeam: 20,
    radar: [r('SG surface search', 38, 34), r('Mk 4 fire control', 34, 30, true)], searchlights: 4, smoke: true,
    mounts: [...pair('us5_38o', 88, 15.6, 13.6, 85, 'sec'), ...pair('us5_38o', 80, 16.4, 13.6, 85, 'sec'), ...pair('us5_38o', -82, 16.4, 13.6, 85, 'sec'), ...pair('us5_38o', -90, 15.8, 13.6, 85, 'sec'), at('us40q', 34, -13.6, 19.4, 60, 120, 'aa40.S'), at('us40q', -9, -13.6, 19.4, 120, 120, 'aa40.S'), at('us40q', 58, 17.4, 14, -80, 85, 'aa40.P'), at('us40q', -58, 17.4, 14, -100, 85, 'aa40.P'), ...[46, 42, 38, -30, -34, -38, -42].flatMap((x) => pair('us20', x, 17.2, 14.8, 85, 'aa20'))],
  }, US),
  illustrious: build({
    id: 'illustrious', name: 'HMS Illustrious', cls: 'Illustrious class', nation: 'Britain', era: 'WW2', type: 'CV', year: 1941,
    blurb: 'An armored box with a flight deck for a lid. She carried few aircraft, but took six heavy bombs in ten minutes off Malta and steamed away.',
    L: 229.6, B: 29.2, T: 8.5, std: 23000, full: 28619, speed: 30.5, power: '111,000 shp, 3 shafts', crew: 1200, range: '10,700 nm at 10 kts', air: [['swordfish', 24], ['fulmar', 12]],
    belt: 114, deck: 76, turret: 0, tds: 0.45, hull: form({ bow: 0.42, run: 0.3, stern: 0.66, swl: 0.42, z: [8.4, 8.8, 11], full: 2.2 }), citadel: [-64, 66], superstr: [-112, 108, 15, 17], eye: 28, top: 40, turn: 760, accel: 0.05, deckBeam: 19,
    radar: [r('Type 279 warning', 28, 36), r('Type 285 fire control', 25, 24, true)], searchlights: 4, smoke: true,
    mounts: [...pair('uk45_45', 76, 14.6, 11.4, 105, 'sec'), ...pair('uk45_45', 67, 15.6, 11.4, 105, 'sec'), ...pair('uk45_45', -66, 15.6, 11.4, 105, 'sec'), ...pair('uk45_45', -75, 15, 11.4, 105, 'sec'), at('ukpom', 45, -13, 15.4, 50, 125, 'pom.S'), at('ukpom', 40, -13, 18, 50, 125, 'pom.S'), at('ukpom', -14, -13, 15.4, 130, 125, 'pom.S'), at('ukpom', 50, 16.6, 11.6, -80, 85, 'pom.P'), at('ukpom', -46, 16.6, 11.6, -100, 85, 'pom.P'), ...[30, 26, -30, -34].flatMap((x) => pair('us20', x, 16.8, 11.8, 85, 'aa20'))],
  }, UK),
  invincible: build({
    id: 'invincible', name: 'HMS Invincible', cls: 'Invincible class', nation: 'Britain', era: 'Cold War', type: 'CV', year: 1983,
    blurb: 'Ordered as a "through-deck cruiser" because nobody would pay for a carrier. The ramp at the bow lets a loaded Sea Harrier leap off a deck half the usual length.',
    L: 209.1, B: 27.5, T: 6.6, std: 16860, full: 20600, speed: 28, power: '97,200 shp, 4 gas turbines, 2 shafts', crew: 1051, range: '7,000 nm at 19 kts', air: [['sharrier', 8], ['seaking', 11]],
    belt: 0, deck: 0, turret: 0, tds: 0.15, hull: form({ bow: 0.42, run: 0.26, stern: 0.8, swl: 0.56, z: [11, 11.4, 14], full: 2.5 }), citadel: [-52, 56], superstr: [-100, 80, 14, 17], eye: 28, top: 46, turn: 720, accel: 0.08, deckBeam: 17,
    radar: [r('Type 992 surface search', 45, 38), r('Type 909 fire control', 36, 28, true)], airR: 270, sonar: { active: 8000, passive: 9000 }, ecm: 0.4, chaff: 32, decoys: 6, defense: 3, noise: 0.7, searchlights: 0, smoke: false,
    mounts: [at('seadart', 82, -5, 14.8, 0, 140, 'dart'), at('phalanx', 95, 0, 14.6, 0, 140, 'ciws'), at('phalanx', -98, -13, 14.6, 180, 140, 'ciws')],
  }, UK),
  tarawa: build({
    id: 'tarawa', name: 'USS Tarawa', cls: 'Tarawa class', nation: 'USA', era: 'Cold War', type: 'CV', year: 1988,
    blurb: 'Built to put a battalion of Marines ashore by helicopter and landing craft. Here she is loaded as a sea control ship: twenty Harriers and six Seahawks, all of them lifting straight off her deck.',
    L: 254, B: 32.5, T: 7.9, std: 25588, full: 39967, speed: 24, power: '70,000 shp, 2 boilers, 2 shafts', crew: 964, range: '10,000 nm at 20 kts', air: [['av8b', 20], ['sh60', 6]],
    belt: 0, deck: 0, turret: 0, tds: 0.2, hull: form({ bow: 0.36, run: 0.2, stern: 0.94, swl: 0.8, z: [12, 12.4, 14.4], full: 2.7 }), citadel: [-66, 66], superstr: [-120, 118, 15, 22], eye: 32, top: 53, turn: 800, accel: 0.05, deckBeam: 18,
    radar: [r('SPS-10 surface search', 48, 46), r('SPG-60 fire control', 40, 38, true)], airR: 380, ecm: 0.4, chaff: 40, decoys: 6, defense: 3, noise: 1.1, searchlights: 0, smoke: false,
    mounts: [at('us5_54', 119, 11.6, 14.6, -8, 130, 'g127'), at('us5_54', 119, -11.6, 14.6, 8, 130, 'g127'), at('us5_54', -122, -13.6, 14.2, 160, 120, 'g127'), at('ssparrow', 44, -9.4, 19.6, 20, 130, 'sam'), at('ssparrow', -122.4, 13, 14.2, -160, 130, 'sam'), at('phalanx', 33, -9.8, 28.6, 20, 140, 'ciws'), at('phalanx', -40, -13, 25.4, 170, 140, 'ciws')],
  }, USN),
  kiev: build({
    id: 'kiev', name: 'Kiev', cls: 'Project 1143 Krechyet', nation: 'USSR', era: 'Cold War', type: 'CV', year: 1977,
    blurb: 'Half missile cruiser, half aircraft carrier. Officially a "heavy aircraft-carrying cruiser", so that she could pass the Turkish Straits.',
    L: 273, B: 32.7, T: 9.5, std: 30530, full: 41370, speed: 32, power: '200,000 shp, 4 shafts', crew: 1612, range: '13,500 nm at 18 kts', air: [['yak38', 12], ['ka27', 16], ['ka25', 2]],
    belt: 0, deck: 20, turret: 5, tds: 0.3, hull: kievHull, citadel: [-72, 72], superstr: [-132, 56, 14, 20], eye: 34, top: 56, turn: 900, accel: 0.07, deckBeam: 31,
    radar: [r('Volga surface search', 48, 44), r('Argument targeting', 70, 34, true)], airR: 330, sonar: { active: 12000, passive: 15000 }, tow: { name: 'Vega variable-depth sonar', gain: 1.6, max: 16 }, ecm: 0.42, chaff: 48, decoys: 8, defense: 7, noise: 1, searchlights: 2, smoke: false,
    mounts: [...both('bazalt', 91.4, 6, 0.4, 4, 180, 'bazalt', true), ...both('bazalt', 65.4, 7.6, 0.4, 4, 180, 'bazalt', true), on('san3', 66, 0, 2.5, 0, 140, 'shtorm'), at('san3', -25.5, ISL, 19.5, 180, 130, 'shtorm'), on('ru76t', 95, 0, 2.7, 0, 145, 'g76'), at('ru76t', -39.5, ISL, 15.7, 180, 120, 'g76'), on('san4', 58.2, 13.2, 0.7, -70, 110, 'osa'), at('san4', -39, -14.6, 14.2, 110, 110, 'osa'), on('rbu6000', 122.4, 0, 0.1, 0, 150, 'rbu'), on('rbu6000', 112.4, 0, 0.1, 0, 150, 'rbu'),
      at('ak630', 57.6, 20.4, 12.7, -60, 110, 'ciws.P'), at('ak630', 64.4, 17.2, 12.7, -50, 110, 'ciws.P'), at('ak630', 48.8, ISL, 17.4, 50, 110, 'ciws.S'), at('ak630', 52.2, ISL, 17.4, 50, 110, 'ciws.S'), at('ak630', -132, 17.4, 9.5, -130, 100, 'ciws.P'), at('ak630', -128, 18.6, 9.5, -120, 100, 'ciws.P'), at('ak630', -131.8, -10.9, 9.5, 130, 100, 'ciws.S'), at('ak630', -127.8, -11.7, 9.5, 120, 100, 'ciws.S')],
  }, SU),
};
