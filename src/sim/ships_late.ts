import { both, build, form, on, sheer } from './shape.ts';
import type { MountDef, ShipClass } from './shipdef.ts';
import { sh } from './ships_mod.ts';

/* Missile-age ships that brought weapons the earlier classes lacked, up to the present day. */
/** Four-cell launch modules in line along both deck edges. */
const LOAD: Record<string, string> = { mk57: 'essm', mk57sm2: 'sm2', mk57mst: 'mst', mk57asr: 'asroc' };
const edge = (at: number[][], w: string[]) => at.flatMap(([x, y], i) => both(w[i], x, y, 0, 0, 180, LOAD[w[i]], true));
const L = {
  gun: 'Main gun', main: '6" guns', sec: '5" guns', g3: '3" guns', aa: '20 mm guns', ciws: 'Phalanx', keeper: 'Goalkeeper', kash: 'Palash guns', cn: '30 mm CIWS', laser: 'HELIOS laser', ak: 'AK-630',
  talos: 'Talos', terrier: 'Terrier', slug: 'Sea Slug', cat: 'Sea Cat', volna: 'Volna (SA-N-1)', shtorm: 'Shtorm (SA-N-3)', osa: 'Osa-M (SA-N-4)', klinok: 'Kinzhal (SA-N-9)', kortik: 'Kortik missiles', redut: 'Redut', sm2: 'Standard SM-2MR', sm6: 'Standard SM-6', essm: 'Evolved Sea Sparrow', ram: 'Rolling Airframe Missile', a30: 'Aster 30', a15: 'Aster 15', hq9: 'HHQ-9B', hq10: 'HHQ-10',
  ssm: 'Harpoon', exo: 'Exocet', mst: 'Maritime Strike Tomahawk', granit: 'Granit (SS-N-19)', kalibr: 'Kalibr', oniks: 'Oniks', tsirkon: 'Tsirkon', uran: 'Uran', yj18: 'YJ-18', yj21: 'YJ-21 ballistic missile',
  asroc: 'ASROC', ikara: 'Ikara', metel: 'Metel (SS-N-14)', limbo: 'Limbo mortar', rbu: 'RBU-6000', rbu1: 'RBU-1000', paket: 'Paket-NK', tt: 'Mk 46 torpedoes', tt53: '53 cm torpedoes', tube: 'Torpedo tubes', asw: 'Homing torpedoes', shkval: 'Shkval', nuk: 'Special torpedo', mine: 'Mines', mg: 'Machine guns',
};
const C = 'Cold War', M = 'Modern', r = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc });
const none = { belt: 0, deck: 0, turret: 0, tds: 0, searchlights: 0, smoke: false }, sub = { ...none, citadel: [0, 0] as [number, number] };
const under = (m: MountDef, z = -3): MountDef => ({ ...m, z }), tube = (w: string, x: number, b: string) => under(on(w, x, 0, 0, 0, 100, b)), vls = (w: string, x: number, y: number, up: number, b: string) => on(w, x, y, up, 0, 180, b), NUC = 1e12;
export const FLEET_LATE: Record<string, ShipClass> = {
  littlerock: build({
    id: 'littlerock', name: 'USS Little Rock', cls: 'Galveston class', nation: 'USA', era: C, type: 'CG', year: 1965,
    blurb: 'A 1944 gun cruiser with her after half torn off and rebuilt as a magazine for 46 Talos, a ramjet missile the length of a bus. Off Vietnam, Talos from other cruisers brought down MiGs a hundred kilometres inland.',
    L: 186, B: 20.2, T: 7.8, std: 10670, full: 15142, speed: 31.6, power: '100,000 shp steam, 4 shafts', crew: 1395, range: '8,000 nm at 15 kts', ...none, belt: 127, deck: 51, turret: 165, tds: 0.1,
    hull: form({ bow: 0.46, run: 0.26, stern: 0.6, swl: 0.44, z: [7.5, 6.5, 9.1] }), citadel: [-46, 50], superstr: [-38, 38, 6.4, 16], eye: 30, top: 50, turn: 640, accel: 0.07, radar: [r('SPS-10 surface search', 42, 34), r('SPG-49 guidance', 40, 22, true)], airR: 350, ecm: 0.22, chaff: 8, defense: 2, noise: 1.2, searchlights: 2,
    mounts: [on('us6_47', 57.4, 0, 0.5, 0, 148, 'main'), { ...on('us5_38t', 46.4, 0, 0, 0, 145, 'sec'), z: 9.9 }, on('talos', -64, 0, 0.6, 180, 150, 'talos')],
  }, L),
  leahy: build({
    id: 'leahy', name: 'USS Leahy', cls: 'Leahy class', nation: 'USA', era: C, type: 'CG', year: 1967,
    blurb: 'The first American warship with no main guns at all: a Terrier launcher at each end, forty missiles apiece, and faith that nothing would ever get close.',
    L: 162.5, B: 16.6, T: 7.6, std: 5670, full: 7800, speed: 32.7, power: '85,000 shp steam, 2 shafts', crew: 396, range: '8,000 nm at 20 kts', ...none,
    hull: form({ bow: 0.46, run: 0.26, stern: 0.6, swl: 0.48, z: [4.6, 6.4, 9.9], step: [0.16, 4.6] }), citadel: [-38, 36], superstr: [-42, 38, 6, 13], eye: 25, top: 42, turn: 700, accel: 0.13, radar: [r('SPS-10 surface search', 42, 33), r('SPG-55 guidance', 38, 18, true)], airR: 330, sonar: { active: 11000, passive: 10000 }, ecm: 0.26, chaff: 12, decoys: 4, defense: 3, noise: 0.8,
    mounts: [{ ...on('terrier', 46, 0, 0.5, 0, 145, 'terrier'), rounds: 40 }, on('asroc', 29.4, 0, 0.1, 0, 140, 'asroc'), { ...on('terrier', -61, 0, 0.5, 180, 145, 'terrier'), rounds: 40 }, ...both('us3_50t', -10.4, 6.2, 0, 90, 85, 'g3').map((m) => ({ ...m, z: 9.1 })), ...both('mk32', 16, 7.2, 0.1, 90, 60, 'tt', true).map((m) => ({ ...m, stow: 0 }))],
  }, L),
  antrim: build({
    id: 'antrim', name: 'HMS Antrim', cls: 'County class', nation: 'Britain', era: C, type: 'DD', year: 1982,
    blurb: 'A handsome ship round a missile the size of a car. She led the recapture of South Georgia, and off San Carlos took a bomb through the Sea Slug magazine that did not go off.',
    L: 158.7, B: 16.5, T: 6.3, std: 5440, full: 6200, speed: 30, power: '60,000 shp, steam and gas turbines, 2 shafts', crew: 471, range: '3,500 nm at 28 kts', air: [['lynx', 1]], ...none,
    hull: sheer(form({ bow: 0.44, run: 0.26, stern: 0.6, swl: 0.46, z: [5, 7.4, 10] }), 158.7, [[-79.4, 3.4], [-57, 3.5], [-53.4, 8.2], [0, 8.2], [40, 8.6], [79.4, 9.6]]), citadel: [-34, 34], superstr: [-36, 40, 6, 13], eye: 25, top: 42, turn: 700, accel: 0.12, radar: [r('Type 992 search', 45, 34), r('Type 901 guidance', 34, 18, true)], airR: 220, sonar: { active: 6500, passive: 7000 }, ecm: 0.34, chaff: 24, decoys: 2, defense: 1, noise: 0.8, searchlights: 1,
    mounts: [on('uk45_45', 58, 0, 0.1, 0, 145, 'gun'), ...both('exocet', 47, 1.9, 1.5, 6, 180, 'exo', true), on('seaslug', -62, 0, 0.1, 180, 130, 'slug'), ...both('seacat', -23, 6.3, 0.1, 100, 110, 'cat', true), ...both('us20', 27, 5.4, 5.35, 80, 90, 'aa', true)],
  }, L),
  leander: build({
    id: 'leander', name: 'HMS Leander', cls: 'Leander class, Ikara conversion', role: 'Frigate', nation: 'Britain', era: C, type: 'DD', year: 1976,
    blurb: 'Her gun was traded for Ikara, a pilotless aircraft that carries a homing torpedo out to where the sonar points. A Limbo mortar aft looks after anything closer.',
    L: 113.4, B: 12.5, T: 4.5, std: 2450, full: 3200, speed: 28, power: '30,000 shp steam, 2 shafts', crew: 257, range: '4,000 nm at 15 kts', air: [['lynx', 1]], ...none,
    hull: sheer(form({ bow: 0.44, run: 0.26, stern: 0.6, swl: 0.46, z: [4.6, 5.2, 7] }), 113.4, [[-56.7, 4.2], [30.4, 4.3], [40, 6.7], [56.7, 6.9]]), citadel: [-24, 24], superstr: [-23, 21, 5, 11], eye: 21, top: 35, turn: 480, accel: 0.12, radar: [r('Type 994 search', 40, 27), r('GWS 22 director', 26, 16, true)], airR: 150, sonar: { active: 13000, passive: 10000 }, ecm: 0.3, chaff: 16, decoys: 2, defense: 0.6, noise: 0.45, searchlights: 1,
    mounts: [on('ikara', 29, 0, 0.1, 0, 150, 'ikara'), ...both('seacat', -19.5, 2.8, 4.8, 120, 120, 'cat', true), ...both('us20', 1.4, 3.8, 2.5, 80, 90, 'aa', true), on('limbo', -50, 0, 0.1, 180, 179, 'limbo')],
  }, L),
  kashin: build({
    id: 'kashin', name: 'Obraztsovy', cls: 'Project 61 (Kashin)', nation: 'USSR', era: C, type: 'DD', year: 1970,
    blurb: 'The first big warships to run on gas turbines alone. The whistle carried for miles and sailors called them the singing frigates.',
    L: 144, B: 15.8, T: 4.6, std: 3400, full: 4390, speed: 36, power: '72,000 shp, 4 gas turbines, 2 shafts', crew: 266, range: '3,500 nm at 18 kts', ...none,
    hull: form({ bow: 0.44, run: 0.28, stern: 0.6, swl: 0.46, z: [4.4, 5.4, 8.8] }), citadel: [-32, 32], superstr: [-40, 38, 5, 12], eye: 22, top: 36, turn: 640, accel: 0.16, radar: [r('Head Net search', 40, 28), r('Peel Group guidance', 32, 18, true)], airR: 160, sonar: { active: 4500, passive: 4500 }, ecm: 0.24, chaff: 12, decoys: 2, defense: 1.6, noise: 1.5, searchlights: 2,
    mounts: [on('ru76t', 52, 0, 0.3, 0, 145, 'gun'), on('san1', 41, 0, 2.6, 0, 140, 'volna'), on('san1', -38.4, 0, 2.4, 180, 140, 'volna'), on('ru76t', -48.6, 0, 0.3, 180, 145, 'gun'), { ...on('ru533t5', -2, 0, 0.3, 90, 180, 'tt53'), stow: 180 }, ...both('rbu6000', 28.6, 3.4, 4.9, 15, 150, 'rbu', true), ...both('rbu1000', -31, 4, 2.4, 165, 140, 'rbu1', true)],
  }, { ...L, gun: '76 mm guns' }),
  kronstadt: build({
    id: 'kronstadt', name: 'Kronshtadt', cls: 'Project 1134A (Kresta II)', nation: 'USSR', era: C, type: 'CG', year: 1973,
    blurb: 'Built to find American missile submarines. For years NATO took her two boxes of Metel rockets for anti-ship missiles and planned accordingly.',
    L: 158.9, B: 16.8, T: 6, std: 5600, full: 7535, speed: 34, power: '91,000 shp steam, 2 shafts', crew: 380, range: '5,200 nm at 18 kts', air: [['ka25', 1]], ...none,
    hull: form({ bow: 0.42, run: 0.26, stern: 0.62, swl: 0.48, z: [4.8, 6, 10] }), citadel: [-38, 36], superstr: [-44, 42, 5.6, 14], eye: 26, top: 44, turn: 720, accel: 0.13, radar: [r('Volga surface search', 44, 32), r('Head Lights guidance', 36, 22, true)], airR: 230, sonar: { active: 9000, passive: 8000 }, ecm: 0.32, chaff: 24, decoys: 4, defense: 3, noise: 1.1, searchlights: 2,
    mounts: [on('san3', 45, 0, 2.8, 0, 145, 'shtorm'), on('san3', -42, 0, 2.8, 180, 145, 'shtorm'), ...both('rastrub4', 20.6, 6.8, 0.6, 6, 180, 'metel', true), ...both('ru57_80', -17, 5, 2.9, 90, 85, 'gun'), ...both('ak630', 8.6, 5, 2.9, 85, 110, 'ak'), ...both('ru533t5', -26, 7, 0.3, 90, 60, 'tt53', true), ...both('rbu6000', 61, 3, 0.4, 15, 150, 'rbu', true), ...both('rbu1000', -56, 5, 0.4, 165, 140, 'rbu1', true)],
  }, { ...L, gun: '57 mm guns' }),
  grisha: build({
    id: 'grisha', name: 'MPK-44', cls: 'Project 1124 Albatros (Grisha)', role: 'Corvette', nation: 'USSR', era: C, type: 'DD', year: 1977,
    blurb: 'A pocket submarine hunter for the approaches to Murmansk: 71 metres long, stops dead to dip a sonar over the stern, and carries mines for the way home.',
    L: 71.2, B: 10.2, T: 3.7, std: 950, full: 1200, speed: 34, power: '38,000 shp, gas turbine and 2 diesels, 3 shafts', crew: 70, range: '2,750 nm at 14 kts', ...none,
    hull: form({ bow: 0.44, run: 0.24, stern: 0.76, swl: 0.62, z: [2.8, 3.6, 6.2] }), citadel: [-16, 14], superstr: [-16, 18, 3.4, 8], eye: 14, top: 23, turn: 300, accel: 0.2, radar: [r('Strut Curve search', 30, 18), r('Pop Group guidance', 24, 10, true)], airR: 60, sonar: { active: 7500, passive: 5000 }, ecm: 0.26, chaff: 16, defense: 0.8, noise: 1, searchlights: 1,
    mounts: [on('san4', 25, 0, 0.3, 0, 145, 'osa'), ...both('rbu6000', 17.5, 3, 2.8, 10, 150, 'rbu', true), on('ru57_80', -24, 0, 0.3, 180, 150, 'gun'), ...both('ru533t2', -8, 3.9, 0.3, 90, 60, 'tt53', true), ...both('minekb', -33.6, 2.6, 0.1, 180, 10, 'mine', true)],
  }, { ...L, gun: '57 mm guns' }),
  foxtrot: build({
    id: 'foxtrot', name: 'B-59', cls: 'Project 641 (Foxtrot)', nation: 'USSR', era: C, type: 'SS', year: 1962,
    blurb: 'Hot, blind and hunted off Cuba on 27 October 1962 with a nuclear torpedo in the tube. Two officers said fire it. Vasily Arkhipov said no.',
    L: 91.3, B: 7.5, T: 5.9, std: 1952, full: 2475, speed: 16.8, subSpeed: 15, power: '6,000 hp diesel-electric, 3 shafts', crew: 78, range: '17,900 nm at 8 kts', ...sub,
    hull: form({ bow: 0.34, run: 0.46, stern: 0.08, swl: 0.05, z: [1.3, 2.4, 3.4], full: 2.3 }), superstr: [-6.6, 8.4, 1.3, 8], eye: 7, top: 10, turn: 420, accel: 0.06, radar: [r('Snoop Tray', 26, 9)], sonar: { active: 0, passive: 14000 }, maxDepth: 280, battery: 380 * 1852, decoys: 2, noise: 0.3,
    mounts: [tube('ru5365k', 40, 'tube'), tube('test71', 40, 'asw'), tube('ru533n', 40, 'nuk')],
  }, L),
  oscar2: build({
    id: 'oscar2', name: 'Kursk', cls: 'Project 949A Antey (Oscar II)', nation: 'Russia', era: M, type: 'SS', year: 1995,
    blurb: 'Eighteen metres in the beam, with 24 Granit missiles in the gap between two hulls. She was made to kill a carrier group and died in 2000 of a faulty practice torpedo.',
    L: 154, B: 18.2, T: 9.2, std: 14700, full: 23860, speed: 15, subSpeed: 32, power: '98,000 shp, 2 reactors, 2 shafts', crew: 112, range: 'Unlimited by fuel', ...sub, hull: sh('oscar2', 154, 18.2, 0.4),
    superstr: [2, 33, 2.4, 11], eye: 9, top: 13, turn: 900, accel: 0.05, radar: [r('Snoop Head', 30, 11)], sonar: { active: 0, passive: 34000 }, tow: { name: 'Pelamida towed array', gain: 1.6, max: 12 }, maxDepth: 500, battery: NUC, decoys: 8, noise: 0.24,
    mounts: [under(on('granit24', 11.5, 0, 0, 0, 180, 'granit'), 1), tube('ru5365k', 66, 'tube'), tube('test71', 66, 'asw'), tube('shkval', 66, 'shkval')],
  }, L),
  avenger: build({
    id: 'avenger', name: 'USS Avenger', cls: 'Avenger class', role: 'Mine countermeasures ship', nation: 'USA', era: C, type: 'DD', year: 1991,
    blurb: 'Oak and fir under a plastic skin, so that a magnetic mine will not notice her. She finds them one at a time with a high-frequency sonar and sends a small robot to blow them up.',
    L: 68.4, B: 11.9, T: 3.7, std: 1195, full: 1379, speed: 14, power: '2,400 shp diesel, 2 shafts', crew: 84, range: '2,500 nm at 10 kts', ...none,
    hull: form({ bow: 0.42, run: 0.24, stern: 0.78, swl: 0.62, z: [3.3, 3.5, 6] }), citadel: [-12, 12], superstr: [-14, 18, 4.2, 9], eye: 15, top: 25, turn: 240, accel: 0.08, radar: [r('SPS-55 surface search', 34, 20)], airR: 20, sonar: { active: 1500, passive: 1500 }, sweep: { w: 240, max: 10, kinds: ['contact', 'influence'], hunt: 900 }, ecm: 0.1, noise: 0.25, searchlights: 2,
    mounts: [...both('us50t', 6, 5, 0, 70, 95, 'mg', true), ...both('us50t', -12.6, 4.6, 0, 120, 95, 'mg', true)].map((m) => ({ ...m, z: 6.32 })),
  }, L),

  neustrashimy: build({
    id: 'neustrashimy', name: 'Neustrashimy', cls: 'Project 11540 Yastreb', role: 'Frigate', nation: 'Russia', era: M, type: 'DD', year: 1993,
    blurb: 'Name means Fearless. Her Kortik mounts carry eight missiles and two Gatling guns on one turret: the missiles take the first shot and the guns take the second.',
    L: 129.6, B: 15.6, T: 4.8, std: 3800, full: 4450, speed: 30, power: '110,000 shp, 4 gas turbines, 2 shafts', crew: 210, range: '3,000 nm at 18 kts', air: [['ka27', 1]], ...none,
    hull: form({ bow: 0.46, run: 0.22, stern: 0.74, swl: 0.6, z: [5.4, 6.2, 10] }), citadel: [-30, 28], superstr: [-40, 28, 6.4, 14], eye: 23, top: 38, turn: 600, accel: 0.17, radar: [r('Positiv search', 44, 28), r('Kinzhal guidance', 34, 18, true)], airR: 200, sonar: { active: 13000, passive: 15000 }, tow: { name: 'Vinyetka towed sonar', gain: 1.6, max: 14 }, ecm: 0.42, chaff: 24, decoys: 6, defense: 5, noise: 0.5,
    mounts: [on('ru100_59', 43.8, 0, 0.3, 0, 150, 'gun'), vls('san9', 35.6, 0, 0.5, 'klinok'), on('rbu6000', 29.4, 0, 3, 0, 150, 'rbu'), ...both('uran', -3, 2.6, 2.9, 80, 180, 'uran', true), ...both('kortik', -30.8, 5, 3.7, 120, 130, 'kortik', true), ...both('kashtan', -30.8, 5, 3.69, 120, 130, 'kash', true), ...both('ru533t2', -22, 7, 0.3, 90, 60, 'tt53', true)],
  }, { ...L, gun: '100 mm gun', kash: 'Kortik guns' }),
  preble: build({
    id: 'preble', name: 'USS Preble', cls: 'Arleigh Burke class, Flight IIA', nation: 'USA', era: M, type: 'DD', year: 2024,
    blurb: 'The first destroyer to carry a laser as part of her armament: HELIOS, bolted on ahead of the bridge, burns down drones for the price of the fuel. Behind it are 96 launch cells.',
    L: 155.3, B: 20.1, T: 6.3, std: 6900, full: 9200, speed: 31, power: '100,000 shp, 4 gas turbines, 2 shafts', crew: 320, range: '4,400 nm at 20 kts', air: [['sh60', 2]], ...none, turret: 5,
    hull: form({ bow: 0.48, run: 0.24, stern: 0.74, swl: 0.62, z: [6.2, 6.2, 9.5], full: 2.2, flare: 0.6 }), citadel: [-38, 38], superstr: [-52, 34, 8, 16], eye: 26, top: 44, turn: 700, accel: 0.17, radar: [r('SPS-73 surface search', 45, 36), r('SPY-1D(V)', 42, 18, true)], airR: 420, sonar: { active: 20000, passive: 26000 }, ecm: 0.58, chaff: 48, decoys: 8, defense: 8, noise: 0.3,
    mounts: [on('us5_62', 49, 0, 0.2, 0, 150, 'gun'), vls('sm2c', 40.2, 0, 0.35, 'sm2'), ...([['sm6', -37.29, 1.6, 'sm6'], ['essm', -42.53, 1.6, 'essm'], ['mst', -37.29, -0.84, 'mst'], ['mst', -37.29, -2.36, 'mst'], ['asrocm', -42.53, -1.6, 'asroc']] as const).map(([w, x, yy, b]) => ({ ...vls(w, x, yy, 0, b), z: 11.92 })), { ...on('helios', 31.2, 0, 0, 0, 130, 'laser'), z: 12.85 }, { ...on('phalanx', -47.6, 0, 0, 180, 140, 'ciws'), z: 13.1 }, ...both('mk32', -3, 7.6, 0.1, 90, 60, 'tt', true).map((m) => ({ ...m, stow: 0 }))],
  }, { ...L, gun: '5" gun' }),
  zumwalt: build({
    id: 'zumwalt', name: 'USS Zumwalt', cls: 'Zumwalt class', nation: 'USA', era: M, type: 'DD', year: 2019,
    blurb: 'Fifteen thousand tons that show up on radar as a fishing boat. Built round two 155 mm guns whose guided shells cost so much that nobody bought any; she fires plain ones here.',
    L: 185.9, B: 24.6, T: 8.4, std: 14000, full: 15995, speed: 30, power: '105,000 shp, gas turbines with electric drive, 2 shafts', crew: 175, range: '6,000 nm at 15 kts', air: [['sh60', 1]], ...none, turret: 5,
    hull: form({ bow: 0.6, run: 0.12, stern: 0.86, swl: 0.9, z: [7.4, 7.6, 8], full: 1.8, flare: 1.15 }).map(([t, d, w, z]) => [t, d * 0.88, w, z]), citadel: [-46, 40], superstr: [-50, 22, 7.4, 20], eye: 26, top: 31, turn: 760, accel: 0.12, radar: [r('SPY-3 multi-function', 45, 24, true)], airR: 300, sonar: { active: 12000, passive: 22000 }, tow: { name: 'SQR-20 towed array', gain: 2.6, max: 16 }, ecm: 0.72, chaff: 48, decoys: 6, defense: 6, noise: 0.18,
    mounts: [on('us155', 45.4, 0, 0.1, 0, 150, 'gun'), on('us155', 28.8, 0, 0.1, 0, 145, 'gun'), ...edge([[47, 4.75], [42.5, 5.45], [38, 6.1], [33.5, 6.65], [29, 7.15], [24.5, 7.6]], ['mk57', 'mk57sm2', 'mk57mst', 'mk57sm2', 'mk57mst', 'mk57']), ...edge([[-55, 9.3], [-59.5, 9.3], [-64, 9.3], [-68.5, 9.2]], ['mk57sm2', 'mk57asr', 'mk57mst', 'mk57sm2']), ...both('us30', -44.8, 5.4, 0, 135, 130, 'us30').map((m) => ({ ...m, z: 13.9 }))],
  }, { ...L, gun: '155 mm guns', us30: '30 mm guns' }),
  sachsen: build({
    id: 'sachsen', name: 'Sachsen', cls: 'Sachsen class (F124)', role: 'Air defense frigate', nation: 'Germany', era: M, type: 'DD', year: 2006,
    blurb: 'A cruiser\'s radar on a frigate\'s hull. SM-2 for the long shots, Sea Sparrow for the middle, and 42 small RAM missiles for whatever is left.',
    L: 143, B: 17.4, T: 6, std: 5000, full: 5800, speed: 29, power: '51,600 shp, gas turbine and 2 diesels, 2 shafts', crew: 230, range: '4,000 nm at 18 kts', air: [['lynx', 2]], ...none,
    hull: sheer(form({ bow: 0.46, run: 0.22, stern: 0.74, swl: 0.62, z: [5.4, 6.4, 10] }), 143, [[-71.5, 5.75], [-40, 5.8], [0, 6.4], [24, 7], [48, 8.4], [71.5, 10]]), citadel: [-32, 30], superstr: [-42, 32, 7, 13], eye: 24, top: 38, turn: 600, accel: 0.15, radar: [r('Triton surface search', 42, 28), r('APAR', 40, 26, true)], airR: 400, sonar: { active: 11000, passive: 13000 }, ecm: 0.5, chaff: 36, decoys: 6, defense: 7, noise: 0.32,
    mounts: [on('us76_62', 50.5, 0, 0.2, 0, 150, 'gun'), vls('sm2c', 34, 0, 4.2, 'sm2'), vls('essm', 34, -2.6, 4.21, 'essm'), on('ram', 43.4, 0, 1.25, 0, 145, 'ram'), on('ram', -39, 0, 5, 180, 145, 'ram'), ...both('harpoon', 4.6, 3, 4.6, 90, 180, 'ssm', true), ...both('mk32', -22, 7.4, 0.2, 90, 60, 'tt', true)],
  }, { ...L, gun: '76 mm gun' }),
  dezeven: build({
    id: 'dezeven', name: 'HNLMS De Zeven Provinciën', cls: 'De Zeven Provinciën class', role: 'Air defense frigate', nation: 'Netherlands', era: M, type: 'DD', year: 2005,
    blurb: 'Named after De Ruyter\'s flagship. Her two Goalkeepers use the seven-barrelled gun of the A-10 tank buster, aimed by their own radar and left to get on with it.',
    L: 144.2, B: 18.8, T: 5.2, std: 5200, full: 6050, speed: 30, power: '52,300 shp, 2 gas turbines and 2 diesels, 2 shafts', crew: 202, range: '5,000 nm at 18 kts', air: [['lynx', 1]], ...none,
    hull: sheer(form({ bow: 0.46, run: 0.22, stern: 0.74, swl: 0.62, z: [5.6, 6.4, 10.2] }), 144.2, [[-72.1, 5.9], [-40, 5.95], [0, 6.4], [24, 7], [48, 8.5], [72.1, 10.2]]), citadel: [-32, 30], superstr: [-42, 32, 7.4, 13], eye: 24, top: 39, turn: 600, accel: 0.15, radar: [r('Scout surface search', 40, 28), r('APAR', 40, 27, true)], airR: 400, sonar: { active: 11000, passive: 13000 }, ecm: 0.5, chaff: 36, decoys: 6, defense: 7, noise: 0.32,
    mounts: [on('us5_54', 48.6, 0, 0.2, 0, 150, 'gun'), vls('sm2c', 41, 0, 0.6, 'sm2'), vls('essm', 41, -2.6, 0.61, 'essm'), on('goalkeeper', 34, 0, 4.7, 0, 145, 'keeper'), on('goalkeeper', -38.4, 0, 6.6, 180, 145, 'keeper'), ...both('harpoon', 3, 3, 2.1, 90, 180, 'ssm', true), ...both('mk32', -22, 8, 0.2, 90, 60, 'tt', true)],
  }, { ...L, gun: '127 mm gun' }),
  daring: build({
    id: 'daring', name: 'HMS Daring', cls: 'Type 45 destroyer', nation: 'Britain', era: M, type: 'DD', year: 2012,
    blurb: 'Everything about her serves the radar in the ball on top of the mast. Her sister Diamond shot down drones and a ballistic missile over the Red Sea.',
    L: 152.4, B: 21.2, T: 5.3, std: 7350, full: 8500, speed: 30, power: '57,700 shp, 2 gas turbines with electric drive, 2 shafts', crew: 191, range: '7,000 nm at 18 kts', air: [['lynx', 1]], ...none,
    hull: form({ bow: 0.42, run: 0.24, stern: 0.83, swl: 0.72, z: [7.2, 7.2, 9.3], full: 2.1 }), citadel: [-34, 32], superstr: [-46, 26, 9, 14], eye: 27, top: 40, turn: 640, accel: 0.16, radar: [r('Type 1048 surface search', 44, 32), r('Sampson', 42, 38, true)], airR: 420, sonar: { active: 8000, passive: 9000 }, ecm: 0.54, chaff: 40, decoys: 6, defense: 8, noise: 0.35,
    mounts: [on('uk45_55', 51.4, 0, 0.2, 0, 150, 'gun'), vls('aster30', 37, -1.2, 2.9, 'a30'), vls('aster15', 37, 2.4, 2.91, 'a15'), ...both('harpoon', 29.8, 2.6, 0.9, 90, 180, 'ssm', true), ...both('phalanx', -9.3, 9, 4.1, 90, 125, 'ciws', true), ...both('uk30', 2.6, 8.4, 3.4, 90, 85, 'aa', true)],
  }, { ...L, gun: '4.5" gun', aa: '30 mm guns' }),
  gorshkov: build({
    id: 'gorshkov', name: 'Admiral Gorshkov', cls: 'Project 22350', role: 'Frigate', nation: 'Russia', era: M, type: 'DD', year: 2023,
    blurb: 'Twelve years building, and then the first ship anywhere to go to sea with a hypersonic anti-ship missile. Tsirkon leaves a defender about a minute.',
    L: 135, B: 16, T: 4.5, std: 4500, full: 5400, speed: 29.5, power: '65,000 shp, 2 gas turbines and 2 diesels, 2 shafts', crew: 210, range: '4,850 nm at 14 kts', air: [['ka27', 1]], ...none,
    hull: form({ bow: 0.48, run: 0.22, stern: 0.74, swl: 0.62, z: [5.6, 6.4, 10] }), citadel: [-30, 28], superstr: [-42, 26, 6.8, 14], eye: 24, top: 36, turn: 600, accel: 0.15, radar: [r('Furke-4 search', 44, 30), r('Poliment array', 40, 22, true)], airR: 280, sonar: { active: 13000, passive: 16000 }, tow: { name: 'Vinyetka-M towed sonar', gain: 2, max: 16 }, ecm: 0.5, chaff: 36, decoys: 6, defense: 6, noise: 0.35,
    mounts: [on('ru130a', 40.4, 0, 0.2, 0, 150, 'gun'), vls('redut', 30.6, 0, 0.4, 'redut'), vls('kalibr', 21, 2, 0.5, 'kalibr'), vls('tsirkon', 21, -2, 0.5, 'tsirkon'), ...both('kashtan', -42.6, 4.6, 5, 105, 125, 'kash', true), ...both('paket', -16, 6.8, 0.3, 90, 60, 'paket', true)],
  }, { ...L, gun: '130 mm gun' }),
  nanchang: build({
    id: 'nanchang', name: 'Nanchang', cls: 'Type 055', role: 'Large destroyer', nation: 'China', era: M, type: 'CG', year: 2022,
    blurb: 'A cruiser in all but name, launched four at a time. Her 112 big cells hold long-range air defense, sprinting cruise missiles, and a ballistic missile meant for carriers.',
    L: 180, B: 20, T: 6.6, std: 11000, full: 13000, speed: 30, power: '150,000 shp, 4 gas turbines, 2 shafts', crew: 310, range: '5,000 nm at 12 kts', air: [['ka27', 2]], ...none, turret: 5,
    hull: form({ bow: 0.48, run: 0.22, stern: 0.76, swl: 0.64, z: [6, 7.6, 11.8] }), citadel: [-42, 40], superstr: [-56, 40, 8, 17], eye: 28, top: 42, turn: 800, accel: 0.15, radar: [r('Type 364 surface search', 45, 34), r('Type 346B array', 42, 24, true)], airR: 450, sonar: { active: 15000, passive: 20000 }, tow: { name: 'Towed array', gain: 2.2, max: 16 }, ecm: 0.54, chaff: 48, decoys: 6, defense: 8, noise: 0.35,
    mounts: [on('cn130', 66, 0, 0.2, 0, 150, 'gun'), vls('hhq9', 53, 0, 0.6, 'hq9'), vls('yj18', -27, 1.6, 5.4, 'yj18'), vls('yj21', -27, -2.4, 5.4, 'yj21'), on('cn1130', 42, 0, 3.6, 0, 140, 'cn'), on('hhq10', -53, 0, 6.6, 180, 145, 'hq10')],
  }, { ...L, gun: '130 mm gun' }),
  virginia: build({
    id: 'virginia', name: 'USS Virginia', cls: 'Virginia class', nation: 'USA', era: M, type: 'SS', year: 2024,
    blurb: 'Fly-by-wire, a camera on a stalk instead of a periscope, and twelve Tomahawk tubes in the bow. Meant for shallow water as much as deep.',
    L: 114.9, B: 10.4, T: 9.8, std: 6950, full: 7835, speed: 20, subSpeed: 34, power: '40,000 shp, 1 reactor, pump jet', crew: 132, range: 'Unlimited by fuel', ...sub, hull: sh('virginia', 114.9, 10.4),
    superstr: [14, 25, 1.2, 8], eye: 7, top: 10, turn: 650, accel: 0.07, radar: [r('BPS-16', 28, 9)], sonar: { active: 0, passive: 48000 }, tow: { name: 'TB-29 towed array', gain: 2, max: 14 }, maxDepth: 300, battery: NUC, decoys: 10, noise: 0.07,
    mounts: [tube('adcap', 40, 'tube'), under(on('mst', 38, 0, 0, 0, 180, 'mst'), 1.6)],
  }, L),
  astute: build({
    id: 'astute', name: 'HMS Astute', cls: 'Astute class', nation: 'Britain', era: M, type: 'SS', year: 2015,
    blurb: 'Thirty-nine thousand acoustic tiles and a heavy torpedo that runs at sixty-five knots. On exercise she is said to have listened to a liner leaving New York from the Channel.',
    L: 97, B: 11.3, T: 10, std: 7000, full: 7400, speed: 20, subSpeed: 30, power: '27,000 shp, 1 reactor, pump jet', crew: 98, range: 'Unlimited by fuel', ...sub, hull: sh('astute', 97, 11.3),
    superstr: [4, 17, 1.4, 8.6], eye: 7, top: 11, turn: 580, accel: 0.07, radar: [r('Type 1007', 28, 9)], sonar: { active: 0, passive: 47000 }, tow: { name: 'Type 2065 towed array', gain: 2, max: 14 }, maxDepth: 300, battery: NUC, decoys: 10, noise: 0.07,
    mounts: [tube('spearfish', 34, 'tube')],
  }, L),
  type212: build({
    id: 'type212', name: 'U 31', cls: 'Type 212A', nation: 'Germany', era: M, type: 'SS', year: 2007,
    blurb: 'Runs on hydrogen fuel cells, so she can lie quiet for three weeks without coming up. Non-magnetic steel, a crew of 27, and wire-guided torpedoes with a fifty-kilometre reach.',
    L: 56, B: 6.8, T: 6, std: 1450, full: 1830, speed: 12, subSpeed: 20, power: '3,875 shp diesel-electric with fuel cells', crew: 27, range: '8,000 nm at 8 kts', ...sub, hull: sh('type212', 56, 6.8, 0.3),
    superstr: [0, 9, 1.1, 6.6], eye: 6, top: 9, turn: 260, accel: 0.07, radar: [r('Type 1007', 26, 8)], sonar: { active: 0, passive: 30000 }, tow: { name: 'TAS-3 towed array', gain: 1.8, max: 10 }, maxDepth: 250, battery: 1700 * 1852, decoys: 8, noise: 0.06,
    mounts: [tube('dm2a4', 20, 'tube')],
  }, L),
  severodvinsk: build({
    id: 'severodvinsk', name: 'Severodvinsk', cls: 'Project 885 Yasen', nation: 'Russia', era: M, type: 'SS', year: 2020,
    blurb: 'Twenty years on the slip and worth the wait. Eight launch shafts behind the sail hold thirty-two Oniks and Kalibr missiles, and she is the quietest boat Russia has built.',
    L: 139.2, B: 13, T: 9.4, std: 8600, full: 13800, speed: 16, subSpeed: 31, power: '43,000 shp, 1 reactor', crew: 90, range: 'Unlimited by fuel', ...sub, hull: sh('severodvinsk', 139.2, 13, 0.24),
    superstr: [14, 34, 1.8, 9], eye: 8, top: 11, turn: 780, accel: 0.06, radar: [r('Snoop Pair', 30, 10)], sonar: { active: 0, passive: 42000 }, tow: { name: 'Towed array', gain: 1.8, max: 12 }, maxDepth: 450, battery: NUC, decoys: 8, noise: 0.1,
    mounts: [tube('fizik', 56, 'tube'), under(on('oniks', -6, 0, 0, 0, 180, 'oniks'), 2), under(on('kalibr', -11, 0, 0, 0, 180, 'kalibr'), 2)],
  }, L),
};
