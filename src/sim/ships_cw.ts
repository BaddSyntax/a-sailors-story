import { both, build, form, on, sheer } from './shape.ts';
import type { ShipClass } from './shipdef.ts';
import { sh } from './ships_mod.ts';

const US = { ciws: 'Phalanx', ssm: 'Harpoon', tlam: 'Tomahawk', tt: 'Mk 46 torpedoes', sam: 'Sea Sparrow', asroc: 'ASROC', gun: '5" guns', sm2: 'Standard SM-2MR', sm1: 'Standard SM-1MR' };
const UK = { gun: '4.5" gun', dart: 'Sea Dart', wolf: 'Sea Wolf', exo: 'Exocet', aa: '30 mm guns', ciws: 'Phalanx', tt: 'Mk 46 torpedoes', tube: 'Tigerfish', ssm: 'Harpoon' };
const SU = { gun: '130 mm guns', g76: '76 mm guns', ciws: 'AK-630', aa: 'AK-230', rbu: 'RBU-6000', rbu1: 'RBU-1000', osa: 'Osa-M (SA-N-4)', fort: 'S-300F Fort (SA-N-6)', shtorm: 'Shtorm (SA-N-3)', metel: 'Rastrub (SS-N-14)', bazalt: 'Bazalt (SS-N-12)', termit: 'Termit (SS-N-2C)', moskit: 'Moskit (SS-N-22)', tt: '53 cm torpedoes', tube: 'Anti-ship torpedoes', asw: 'Homing torpedoes', heavy: '65 cm torpedoes', vodopad: 'Vodopad (SS-N-16)' };
const E = 'Cold War', r = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc });
const none = { belt: 0, deck: 0, turret: 0, tds: 0 }, sub = { ...none, citadel: [0, 0] as [number, number], searchlights: 0, smoke: false };
export const FLEET_CW: Record<string, ShipClass> = {
  bunkerhill: build({
    id: 'bunkerhill', name: 'USS Bunker Hill', cls: 'Ticonderoga class', nation: 'USA', era: E, type: 'CG', year: 1988,
    blurb: 'Aegis at sea. Four fixed radar faces see everything at once, and 122 launch cells answer. Built to stop the regimental missile raid that older ships could not.',
    L: 172.8, B: 16.8, T: 7, std: 8910, full: 9957, speed: 32.5, power: '80,000 shp, 4 gas turbines, 2 shafts', crew: 387, range: '6,000 nm at 20 kts', air: [['sh60', 2]], ...none, turret: 5,
    hull: form({ bow: 0.46, run: 0.2, stern: 0.76, swl: 0.64, z: [4.4, 7, 10.4], step: [0.14, 4.4] }), citadel: [-40, 40], superstr: [-31, 34, 7.8, 19], eye: 28, top: 46, turn: 780, accel: 0.16,
    radar: [r('SPS-55 surface search', 45, 38), r('SPQ-9A fire control', 37, 32, true)], airR: 370, sonar: { active: 18000, passive: 24000 }, tow: { name: 'SQR-19 towed array', gain: 2.5, max: 16 }, ecm: 0.48, chaff: 48, decoys: 6, defense: 6, noise: 0.4, searchlights: 0, smoke: false,
    mounts: [on('us5_54', 53.6, 0, 0.2, 0, 150, 'gun'), on('us5_54', -71.8, 0, 0.2, 180, 150, 'gun'), on('sm2vls', 41.4, 0, 0.35, 0, 180, 'sm2'), on('tasm16', 41.4, 0, 0.36, 0, 180, 'tlam'), on('sm2vls', -56.7, 0, 0.35, 0, 180, 'sm2'), on('vlasroc', -56.7, 0, 0.36, 0, 180, 'asroc'), on('harpoon', -81.4, -0.6, 0.05, -90, 180, 'ssm'), on('harpoon', -84.2, 0.6, 0.05, 90, 180, 'ssm'), ...both('phalanx', 3.5, 5.4, 9, 90, 125, 'ciws', true), ...both('mk32', -43.5, 6, -2.5, 90, 45, 'tt', true)],
  }, US),
  arleighburke: build({
    id: 'arleighburke', name: 'USS Arleigh Burke', cls: 'Arleigh Burke class', nation: 'USA', era: E, type: 'DD', year: 1991,
    blurb: 'All-steel, broad in the beam and built around Aegis from the keel. The last major American design of the Cold War, and the pattern for the fleet ever since.',
    L: 153.9, B: 20.1, T: 6.3, std: 6630, full: 8315, speed: 31, power: '100,000 shp, 4 gas turbines, 2 shafts', crew: 337, range: '4,400 nm at 20 kts', ...none, turret: 5,
    hull: form({ bow: 0.48, run: 0.24, stern: 0.72, swl: 0.62, z: [4, 6.1, 9.4], step: [0.178, 4], full: 2.2, flare: 0.6 }), citadel: [-38, 38], superstr: [-42, 34, 8, 16], eye: 26, top: 44, turn: 700, accel: 0.17,
    radar: [r('SPS-67 surface search', 45, 36), r('SPY-1D', 40, 18, true)], airR: 370, sonar: { active: 20000, passive: 24000 }, tow: { name: 'SQR-19 towed array', gain: 2.5, max: 16 }, ecm: 0.5, chaff: 36, decoys: 6, defense: 5, noise: 0.32, searchlights: 0, smoke: false,
    mounts: [on('us5_54', 48.6, 0, 0.2, 0, 150, 'gun'), on('sm2b', 40.2, 0, 0.35, 0, 180, 'sm2'), on('vlasroc8', 40.2, 0, 0.36, 0, 180, 'asroc'), on('sm2vls', -40.6, 0, 0.35, 0, 180, 'sm2'), on('tasm16', -40.6, 0, 0.36, 0, 180, 'tlam'), on('harpoon', -31.4, 0.6, 0.05, 90, 180, 'ssm'), on('harpoon', -34, -0.6, 0.05, -90, 180, 'ssm'), { ...on('phalanx', 31.2, 0, 0, 0, 140, 'ciws'), z: 12.85 }, { ...on('phalanx', -27.2, 0, 0, 180, 140, 'ciws'), z: 11.3 }, ...both('mk32', -47.4, 6.8, 0.1, 90, 60, 'tt', true).map((m) => ({ ...m, stow: 0 }))],
  }, US),
  perry: build({
    id: 'perry', name: 'USS Samuel B. Roberts', cls: 'Oliver Hazard Perry class', role: 'Frigate', nation: 'USA', era: E, type: 'DD', year: 1988,
    blurb: 'A cheap escort that turned out to be very hard to kill. She broke her keel on an Iranian mine in 1988 and her crew cabled her back together.',
    L: 135.6, B: 13.7, T: 4.5, std: 3010, full: 4100, speed: 29, power: '41,000 shp, 2 gas turbines, 1 shaft', crew: 214, range: '4,500 nm at 20 kts', air: [['sh60', 2]], ...none,
    hull: form({ bow: 0.48, run: 0.24, stern: 0.7, swl: 0.58, z: [4.1, 4.5, 7.8] }), citadel: [-30, 26], superstr: [-40, 28, 6.4, 12], eye: 20, top: 34, turn: 620, accel: 0.14,
    radar: [r('SPS-55 surface search', 42, 28), r('Mk 92 fire control', 36, 20, true)], airR: 250, sonar: { active: 8000, passive: 12000 }, tow: { name: 'SQR-19 towed array', gain: 4.2, max: 16 }, ecm: 0.38, chaff: 24, decoys: 6, defense: 2, noise: 0.5, searchlights: 0, smoke: false,
    mounts: [{ ...on('sm1mr', 37.6, 0, 0, 0, 150, 'sm1'), z: 6.65 }, { ...on('harpoon13', 37.6, 0, 0, 0, 180, 'ssm'), z: 6.65 }, { ...on('us76_62', -14.6, 0, 0, 180, 150, 'gun'), z: 10.05 }, { ...on('phalanx', -39.6, 0, 0, 180, 150, 'ciws'), z: 10.25 }, ...both('mk32', -8, 6.1, 0.1, 90, 60, 'tt', true).map((m) => ({ ...m, stow: 0 }))],
  }, { ...US, gun: '76 mm gun' }),
  knox: build({
    id: 'knox', name: 'USS Knox', cls: 'Knox class', role: 'Frigate', nation: 'USA', era: E, type: 'DD', year: 1985,
    blurb: 'Forty-six of these single-screw ocean escorts carried the convoy war on paper for twenty years. A big bow sonar, ASROC and one long gun.',
    L: 133.5, B: 14.3, T: 4.6, std: 3011, full: 4250, speed: 27, power: '35,000 shp steam, 1 shaft', crew: 283, range: '4,500 nm at 20 kts', air: [['sh2', 1]], ...none,
    hull: form({ bow: 0.46, run: 0.26, stern: 0.62, swl: 0.5, z: [4.6, 4.4, 7.6] }), citadel: [-26, 26], superstr: [-40, 30, 6, 12], eye: 19, top: 34, turn: 700, accel: 0.11,
    radar: [r('SPS-67 surface search', 42, 29), r('SPG-53 fire control', 34, 17, true)], airR: 230, sonar: { active: 15000, passive: 15000 }, tow: { name: 'SQR-18 towed array', gain: 2.6, max: 14 }, ecm: 0.36, chaff: 24, decoys: 6, defense: 1, noise: 0.7, searchlights: 0, smoke: false,
    mounts: [on('us5_54', 45, 0, 0.35, 0, 145, 'gun'), { ...on('asroc', 30.6, 0, 0, 0, 140, 'asroc'), z: 5.75 }, { ...on('harpoon13', 30.6, 0, 0, 0, 180, 'ssm'), z: 6.15 }, { ...on('phalanx', -59.4, 0, 0, 180, 150, 'ciws'), z: 5.3 }, ...both('mk32f', 8.4, 4.4, 0, 45, 40, 'tt', true).map((m) => ({ ...m, z: 7 }))],
  }, { ...US, gun: '5" gun' }),
  exeter: build({
    id: 'exeter', name: 'HMS Exeter', cls: 'Type 42 destroyer', nation: 'Britain', era: E, type: 'DD', year: 1987,
    blurb: 'Area air defense on a tight budget. Exeter shot down four aircraft in the Falklands with Sea Dart, two of them on one afternoon.',
    L: 125, B: 14.3, T: 4.2, std: 3850, full: 4350, speed: 30, power: '50,000 shp, 2 gas turbines, 2 shafts', crew: 299, range: '4,000 nm at 18 kts', air: [['lynx', 1]], ...none,
    hull: form({ bow: 0.46, run: 0.24, stern: 0.68, swl: 0.56, z: [5.3, 5.3, 7] }), citadel: [-28, 26], superstr: [-44, 25, 6, 12], eye: 21, top: 37, turn: 620, accel: 0.15,
    radar: [r('Type 1006 navigation', 40, 27), r('Type 909 fire control', 36, 18, true)], airR: 270, sonar: { active: 8000, passive: 9000 }, ecm: 0.4, chaff: 32, decoys: 4, defense: 2, noise: 0.6, searchlights: 1, smoke: false,
    mounts: [on('uk45_55', 42.2, 0, 0.1, 0, 150, 'gun'), on('seadart', 31, 0, 0.2, 0, 145, 'dart'), ...both('phalanx', -2.6, 5, 2.6, 90, 120, 'ciws', true), ...both('stingray', -22, 5.6, 0.2, 90, 60, 'tt', true)],
  }, UK),
  broadsword: build({
    id: 'broadsword', name: 'HMS Broadsword', cls: 'Type 22 frigate', role: 'Frigate', nation: 'Britain', era: E, type: 'DD', year: 1982,
    blurb: 'Submarine hunter with two Sea Wolf launchers that can hit a shell in flight. A bomb went through her stern off Pebble Island and out again without exploding.',
    L: 131.2, B: 14.8, T: 4.3, std: 4000, full: 4400, speed: 30, power: '54,000 shp, 2 gas turbines, 2 shafts', crew: 222, range: '4,500 nm at 18 kts', air: [['lynx', 2]], ...none,
    hull: sheer(form({ bow: 0.46, run: 0.24, stern: 0.7, swl: 0.58, z: [5.8, 6.4, 8] }), 131.2, [[-65.6, 4.1], [-35, 4.1], [-32, 6.4], [6, 6.5], [36, 7.2], [37.6, 5.8], [46.5, 5.9], [49.5, 7.6], [65.6, 8.2]]), citadel: [-30, 28], superstr: [-46, 30, 6.4, 13], eye: 22, top: 38, turn: 650, accel: 0.15,
    radar: [r('Type 1006 navigation', 40, 28), r('Type 910 tracker', 30, 20, true)], airR: 200, sonar: { active: 13000, passive: 16000 }, tow: { name: 'Type 2031 towed array', gain: 2.6, max: 14 }, ecm: 0.42, chaff: 32, decoys: 6, defense: 2, noise: 0.4, searchlights: 1, smoke: false,
    mounts: [...both('exocet', 43, 2, 0.1, 8, 180, 'exo', true), on('seawolf', 38.8, 0, 2.2, 0, 145, 'wolf'), on('seawolf', -42.3, 0, 4.85, 180, 145, 'wolf'), ...both('uk30', 8, 4.7, 2.35, 90, 85, 'aa', true), ...both('stingray', -17, 6.3, 0.2, 90, 60, 'tt', true)],
  }, UK),
  bremen: build({
    id: 'bremen', name: 'Bremen', cls: 'Bremen class (F122)', role: 'Frigate', nation: 'Germany', era: E, type: 'DD', year: 1984,
    blurb: 'West Germany\'s workhorse: eight Harpoons, Sea Sparrow, two Lynx helicopters, and a posting at the mouth of the Baltic.',
    L: 130, B: 14.6, T: 4.3, std: 3700, full: 3800, speed: 30, power: '51,600 shp, 2 gas turbines, 2 shafts', crew: 189, range: '4,000 nm at 18 kts', air: [['lynx', 2]], ...none,
    hull: sheer(form({ bow: 0.46, run: 0.24, stern: 0.68, swl: 0.56, z: [4.7, 5, 7.3] }), 130, [[-65, 4.7], [0, 5.1], [18, 6], [65, 7.3]]), citadel: [-28, 28], superstr: [-38, 30, 6.2, 12], eye: 20, top: 35, turn: 620, accel: 0.15,
    radar: [r('3RM20 surface search', 40, 27), r('WM25 fire control', 38, 24, true)], airR: 190, sonar: { active: 9000, passive: 11000 }, ecm: 0.38, chaff: 24, decoys: 6, defense: 2, noise: 0.45, searchlights: 1, smoke: false,
    mounts: [on('us76_62', 43.6, 0, 0.1, 0, 150, 'gun'), on('ssparrow', 35.8, 0, 2.1, 0, 145, 'sam'), ...both('harpoon', 10.2, 2.8, 0.2, 90, 180, 'ssm', true), ...both('mk32', -12.2, 6.2, 0.2, 90, 60, 'tt', true)],
  }, { ...US, gun: '76 mm gun' }),
  slava: build({
    id: 'slava', name: 'Slava', cls: 'Project 1164 Atlant', nation: 'USSR', era: E, type: 'CG', year: 1983,
    blurb: 'Sixteen Bazalt missiles in tubes the size of railway tank cars, pointed at one carrier. Fort missiles aft are there to keep her alive until she has fired them.',
    L: 186.4, B: 20.8, T: 7.6, std: 10000, full: 12500, speed: 32, power: '110,000 shp, 4 gas turbines, 2 shafts', crew: 480, range: '7,500 nm at 15 kts', air: [['ka25', 1]], ...none, turret: 10,
    hull: [[0, 0.72, 0.5, 4.2], [0.02, 0.81, 0.62, 4.2], [0.06, 0.9, 0.76, 4.1], [0.115, 0.97, 0.88, 4.1], [0.145, 1, 0.92, 4.1], [0.165, 1, 0.94, 6.8], [0.3, 1, 1, 6.8], [0.5, 1, 0.99, 6.9], [0.6, 1, 0.92, 7.1], [0.68, 1, 0.8, 7.5], [0.75, 0.99, 0.66, 8.1], [0.8, 0.94, 0.53, 8.6], [0.85, 0.81, 0.39, 9.3], [0.9, 0.63, 0.24, 10.1], [0.94, 0.44, 0.12, 10.8], [0.97, 0.27, 0.05, 11.3], [0.985, 0.17, 0.02, 11.6], [1, 0.02, 0, 11.8]], citadel: [-46, 44], superstr: [-58, 44, 6, 15], eye: 30, top: 48, turn: 900, accel: 0.12,
    radar: [r('Volga surface search', 45, 34), r('Argument targeting', 70, 28, true)], airR: 300, sonar: { active: 9000, passive: 13000 }, tow: { name: 'Platina towed sonar', gain: 1.6, max: 14 }, ecm: 0.42, chaff: 32, decoys: 6, defense: 6, noise: 1, searchlights: 2, smoke: false,
    mounts: [on('ru130_70', 63.2, 0, 0.6, 0, 145, 'gun'), ...[48.9, 36.9, 24.9, 12.9].flatMap((x) => both('bazalt', x, 7.9, 2.1, 0, 180, 'bazalt', true)), on('san6s', -42, 0, 0.7, 0, 180, 'fort'), ...both('san4', -71.2, 5.6, 2.9, 130, 120, 'osa', true), on('ak630', 52.4, 0, 5.5, 0, 140, 'ciws.P'), on('ak630', 46.4, 0, 5.8, 0, 140, 'ciws.S'), ...both('ak630', -9.4, 8.6, 3.2, 90, 100, 'ciws'), ...both('ak630', -2.6, 8.6, 3.2, 90, 100, 'ciws'), ...both('rbu6000', 40, 2.6, 5.9, 10, 150, 'rbu', true), ...both('ru533t5', -69.6, 7.6, 0.2, 90, 60, 'tt', true).map((m) => ({ ...m, stow: 0 }))],
  }, SU),
  kara: build({
    id: 'kara', name: 'Nikolayev', cls: 'Project 1134B Berkut-B (Kara)', nation: 'USSR', era: E, type: 'CG', year: 1976,
    blurb: 'Big submarine hunter of the Black Sea and Mediterranean squadrons: Rastrub, a variable-depth sonar, a Hormone and more launchers than there seems room for.',
    L: 173.4, B: 18.5, T: 5.4, std: 6700, full: 8565, speed: 32, power: '120,000 shp, 4 gas turbines, 2 shafts', crew: 389, range: '7,100 nm at 18 kts', air: [['ka25', 1]], ...none,
    hull: [[0, 0.55, 0.36, 3], [0.025, 0.69, 0.52, 3], [0.06, 0.77, 0.64, 3], [0.068, 0.785, 0.66, 5.2], [0.18, 0.93, 0.86, 4.7], [0.33, 1, 1, 4.3], [0.5, 1, 1, 4.2], [0.57, 1, 0.97, 4.2], [0.66, 0.955, 0.85, 4.4], [0.75, 0.86, 0.66, 5], [0.84, 0.67, 0.4, 5.9], [0.9, 0.48, 0.22, 6.7], [0.95, 0.29, 0.085, 7.4], [0.985, 0.12, 0.015, 7.9], [1, 0.03, 0, 8.1]], citadel: [-44, 42], superstr: [-48, 44, 6.4, 14], eye: 28, top: 46, turn: 850, accel: 0.13,
    radar: [r('Volga surface search', 45, 32), r('Turel fire control', 34, 18, true)], airR: 260, sonar: { active: 11000, passive: 14000 }, tow: { name: 'Vega variable-depth sonar', gain: 1.6, max: 16 }, ecm: 0.36, chaff: 24, decoys: 6, defense: 4, noise: 1, searchlights: 2, smoke: false,
    mounts: [...both('ssn14', 31.6, 6.7, 0.05, 0, 180, 'metel', true), on('san3', 51.8, 0, 2.4, 0, 145, 'shtorm'), on('san3', -49.6, 0, 3.7, 180, 145, 'shtorm'), ...both('san4', -10.6, 6, 3.35, 90, 90, 'osa', true), ...both('ru76t', 4.4, 6.3, 3.3, 90, 90, 'g76'), ...both('ak630', -26, 7.7, 3, 90, 100, 'ciws'), ...both('ak630', -20.6, 7.8, 3, 95, 100, 'ciws'), ...both('rbu6000', 65.4, 2.4, 0.2, 10, 150, 'rbu', true), ...both('rbu1000', -62, 5.4, 0.2, 170, 110, 'rbu1', true), ...both('ru533t5', -41.4, 6.7, 0.2, 90, 60, 'tt', true).map((m) => ({ ...m, stow: 0 }))],
  }, SU),
  krivak: build({
    id: 'krivak', name: 'Bditelnyy', cls: 'Project 1135 Burevestnik (Krivak)', role: 'Frigate', nation: 'USSR', era: E, type: 'DD', year: 1977,
    blurb: 'NATO sailors knew her by the rhyme: hot dog pack, smokestack, guns in back. A capable escort with four Rastrubs on the bow.',
    L: 123.5, B: 14.2, T: 4.6, std: 2810, full: 3200, speed: 32, power: '46,000 shp, 4 gas turbines, 2 shafts', crew: 197, range: '5,000 nm at 14 kts', ...none,
    hull: [[0, 0.8, 0.55, 2.4], [0.02, 0.84, 0.62, 2.4], [0.08, 0.9, 0.75, 2.3], [0.16, 0.95, 0.87, 2.3], [0.235, 0.98, 0.94, 2.3], [0.252, 0.985, 0.95, 4.2], [0.36, 1, 1, 4.2], [0.52, 1, 0.98, 4.2], [0.62, 0.98, 0.88, 4.3], [0.7, 0.92, 0.72, 4.6], [0.77, 0.82, 0.54, 4.95], [0.83, 0.7, 0.38, 5.35], [0.89, 0.54, 0.22, 5.8], [0.94, 0.35, 0.09, 6.2], [0.975, 0.19, 0.025, 6.55], [0.992, 0.09, 0.005, 6.7], [1, 0.03, 0, 6.8]], citadel: [-30, 26], superstr: [-34, 28, 5.6, 11], eye: 19, top: 33, turn: 600, accel: 0.14,
    radar: [r('Volga surface search', 42, 25), r('Turel fire control', 34, 14, true)], airR: 190, sonar: { active: 8000, passive: 10000 }, tow: { name: 'Vega variable-depth sonar', gain: 1.6, max: 14 }, ecm: 0.32, chaff: 16, decoys: 4, defense: 2, noise: 0.8, searchlights: 1, smoke: false,
    mounts: [on('ssn14l', 38.6, 0, 0.5, 0, 180, 'metel'), on('san4', 28.1, 0, 1.75, 0, 145, 'osa'), on('san4', -27.2, 0, 1.7, 180, 145, 'osa'), ...both('rbu6000', 22.7, 2.6, 1.85, 0, 150, 'rbu', true), on('ru76t', -33.8, 0, 1.9, 180, 145, 'g76'), on('ru76t', -40.6, 0, 0.2, 180, 150, 'g76'), ...both('ru533t4', -4.2, 5.4, 0.2, 90, 60, 'tt', true).map((m) => ({ ...m, stow: 0 }))],
  }, SU),
  osa: build({
    id: 'osa', name: 'R-113', cls: 'Project 205U (Osa II)', nation: 'USSR', era: E, type: 'PG', year: 1974,
    blurb: 'Four half-ton warheads on a wooden-deck budget. Boats like this one sank Eilat and burned Karachi harbor, and every navy had to learn about missiles in a hurry.',
    L: 38.6, B: 7.6, T: 1.7, std: 186, full: 226, speed: 40, power: '15,000 bhp, 3 diesels', crew: 28, range: '800 nm at 30 kts', ...none,
    hull: [[0, 1, 0.86, 1.8], [0.3, 1, 0.9, 1.85], [0.6, 1, 0.82, 2], [0.66, 0.995, 0.75, 2.1], [0.72, 0.96, 0.65, 2.25], [0.78, 0.9, 0.52, 2.45], [0.85, 0.77, 0.34, 2.7], [0.9, 0.62, 0.21, 2.9], [0.94, 0.44, 0.1, 3.05], [0.97, 0.27, 0.04, 3.15], [1, 0.02, 0, 3.25]], citadel: [-12, 4], superstr: [-12, 9, 2, 4.5], eye: 7, top: 12, turn: 420, accel: 0.3,
    radar: [r('Rangout (Square Tie)', 40, 9, true)], ecm: 0.12, defense: 0, searchlights: 1, smoke: true,
    mounts: [...both('ssn2c', -1.5, 2.5, 0.2, 2, 180, 'termit', true), ...both('ssn2c', -12.9, 2.55, 0.3, 2, 180, 'termit', true), on('ru30t', 10.4, 0, 0.15, 0, 140, 'aa'), on('ru30t', -16.4, 0, 0.9, 180, 140, 'aa')],
  }, SU),
  tarantul: build({
    id: 'tarantul', name: 'R-47', cls: 'Project 1241.1 Molniya (Tarantul III)', nation: 'USSR', era: E, type: 'PG', year: 1987,
    blurb: 'A corvette with a destroyer\'s punch: four Moskits, forty-two knots, and enough guns to have a chance of getting home.',
    L: 56.1, B: 10.2, T: 2.5, std: 392, full: 493, speed: 42, power: '32,000 shp, 4 gas turbines, 2 shafts', crew: 41, range: '1,650 nm at 14 kts', ...none,
    hull: [[0, 0.86, 0.76, 2.95], [0.02, 0.88, 0.79, 2.95], [0.32, 0.9, 0.86, 2.85], [0.336, 1, 0.87, 2.85], [0.48, 1, 0.86, 2.85], [0.495, 0.88, 0.85, 2.9], [0.6, 0.85, 0.74, 3.1], [0.7, 0.78, 0.58, 3.4], [0.8, 0.63, 0.36, 3.75], [0.9, 0.37, 0.12, 4.1], [0.96, 0.16, 0.03, 4.3], [1, 0.02, 0, 4.4]], citadel: [-18, 8], superstr: [-19, 13, 3, 6], eye: 11, top: 20, turn: 460, accel: 0.28,
    radar: [r('Mineral (Band Stand)', 65, 13, true), r('Kivach', 35, 16)], airR: 70, ecm: 0.32, chaff: 32, defense: 2, searchlights: 1, smoke: true,
    mounts: [on('ru76_59', 16, 0, 0.2, 0, 150, 'g76'), ...both('ssn22p', -3.8, 4.1, 0.5, 0, 180, 'moskit', true), ...both('ak630', -16.4, 2.2, 3.05, 170, 130, 'ciws', true)],
  }, SU),
  trafalgar: build({
    id: 'trafalgar', name: 'HMS Trafalgar', cls: 'Trafalgar class', nation: 'Britain', era: E, type: 'SS', year: 1985,
    blurb: 'Tiled, pump-jetted and probably the quietest nuclear submarine of her day. Spent her life listening to people who did not know she was there.',
    L: 85.4, B: 9.8, T: 9.5, std: 4740, full: 5208, speed: 20, subSpeed: 30, power: '15,000 shp, PWR reactor', crew: 130, range: 'Unlimited by fuel', ...sub, hull: sh('trafalgar', 85.4, 9.8), superstr: [7, 16, 1, 8], eye: 8, top: 9, turn: 380, accel: 0.11,
    radar: [r('Type 1007', 30, 11)], sonar: { active: 0, passive: 42000 }, tow: { name: 'Type 2026 towed array', gain: 1.6, max: 12 }, maxDepth: 400, battery: 1e12, decoys: 6, noise: 0.14, mounts: [on('tigerfish', 34, 0, 0, 0, 110, 'tube'), on('harpoonsub', 34, 0, 0, 0, 180, 'ssm')].map((m) => ({ ...m, z: -4 })),
  }, UK),
  victor3: build({
    id: 'victor3', name: 'K-324', cls: 'Project 671RTM Shchuka (Victor III)', nation: 'USSR', era: E, type: 'SS', year: 1982,
    blurb: 'The pod on her rudder holds a towed array. In 1983 K-324 surfaced off Carolina with an American array wrapped round her screw.',
    L: 107.1, B: 10.6, T: 7.4, std: 6990, full: 7250, speed: 12, subSpeed: 30, power: '31,000 shp, 2 reactors', crew: 98, range: 'Unlimited by fuel', ...sub, hull: sh('victor3', 107.1, 10.6, 0.3), superstr: [2, 20, 1.4, 7], eye: 7, top: 8, turn: 400, accel: 0.11,
    radar: [r('MRK-50 Snoop Tray', 28, 10)], sonar: { active: 0, passive: 27000 }, tow: { name: 'Skat towed array', gain: 1.5, max: 12 }, maxDepth: 400, battery: 1e12, decoys: 5, noise: 0.36, mounts: [on('ru5365', 45, 0, 0, 0, 100, 'tube'), on('ruset65', 45, 0, 0, 0, 100, 'asw'), on('ssn16', 45, 0, 0, 0, 180, 'vodopad')].map((m) => ({ ...m, z: -3.5 })),
  }, SU),
  akula: build({
    id: 'akula', name: 'K-317 Pantera', cls: 'Project 971 Shchuka-B (Akula)', nation: 'USSR', era: E, type: 'SS', year: 1990,
    blurb: 'The boat that ended NATO\'s easy advantage in silence. Long low sail, teardrop array pod, and eight torpedo tubes of two sizes.',
    L: 110.3, B: 13.6, T: 9.7, std: 8140, full: 12770, speed: 11, subSpeed: 33, power: '43,000 shp, 1 reactor', crew: 73, range: 'Unlimited by fuel', ...sub, hull: sh('akula', 110.3, 13.6, 0.3), superstr: [-6, 19, 1.6, 8], eye: 8, top: 9, turn: 430, accel: 0.11,
    radar: [r('Medyanka', 30, 11)], sonar: { active: 0, passive: 34000 }, tow: { name: 'Skat-3 towed array', gain: 1.6, max: 12 }, maxDepth: 480, battery: 1e12, decoys: 6, noise: 0.2, mounts: [on('ru5365', 46, 0, 0, 0, 100, 'tube'), on('ruset65', 46, 0, 0, 0, 100, 'asw'), on('ru65', 46, 0, 0, 0, 80, 'heavy'), on('ssn16', 46, 0, 0, 0, 180, 'vodopad')].map((m) => ({ ...m, z: -4 })),
  }, SU),
  kilo: build({
    id: 'kilo', name: 'B-248', cls: 'Project 877 Paltus (Kilo)', nation: 'USSR', era: E, type: 'SS', year: 1985,
    blurb: 'A diesel boat nicknamed the Black Hole. On her battery at four knots there is almost nothing to hear; the trouble starts when she has to snorkel.',
    L: 72.6, B: 9.9, T: 6.6, std: 2325, full: 3076, speed: 10, subSpeed: 17, power: '5,900 shp diesel-electric', crew: 52, range: '6,000 nm at 7 kts', ...sub, hull: sh('kilo', 72.6, 9.9, 0.34), superstr: [-2, 13, 1.6, 7], eye: 7, top: 8, turn: 300, accel: 0.06,
    radar: [r('MRK-50 Snoop Tray', 28, 10)], sonar: { active: 0, passive: 20000 }, maxDepth: 300, battery: 400 * 1852, decoys: 4, noise: 0.13, mounts: [on('ru5365k', 30, 0, 0, 0, 100, 'tube'), on('test71', 30, 0, 0, 0, 100, 'asw')].map((m) => ({ ...m, z: -3 })),
  }, SU),
};
