import { build, form } from './shape.ts';
import type { MountDef, ShipClass } from './shipdef.ts';
import type { DeckSpec } from './deck.ts';
import type { Shed } from './sheds.ts';

/* Landing ships: assault carriers, docks, tank landing ships and attack transports. What they carry to the beach is in landing.ts. */
const at = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
const pair = (w: string, x: number, y: number, z: number, arc: number, b: string, face = 90): MountDef[] => [at(w, x, y, z, -face, arc, b + '.P'), at(w, x, -y, z, face, arc, b + '.S')];
const r = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc });
const US = { g127: '5"/54 guns', g76: '3"/50 guns', sec: '5"/38 gun', aa40: '40 mm Bofors', aa20: '20 mm guns', sam: 'Sea Sparrow', ram: 'RAM', ciws: 'Phalanx', g30: '30 mm guns' };
const UK = { aa40: '40 mm Bofors', cat: 'Sea Cat', ciws: 'Phalanx', g30: '30 mm guns' };
const SU = { g76: '76 mm guns', g57: '57 mm guns', ciws: 'AK-630', osa: 'Osa-M (SA-N-4)', rkt: '140 mm rockets', sam: 'Igla', ciws2: '30 mm guns' };
const none = { belt: 0, deck: 0, turret: 0, searchlights: 0 };

export const FLEET_AMPH: Record<string, ShipClass> = {
  zubr: build({
    id: 'zubr', name: 'Zubr, Yevgeny Kocheshkov', cls: 'Zubr class, Project 12322 (Pomornik)', role: 'Landing hovercraft', nation: 'Russia', era: 'Modern', type: 'AK', year: 1990, cushion: true,
    blurb: 'The largest military hovercraft ever built. Three airscrews in rings drive her at sixty knots over water, sand, marsh and low walls with three battle tanks or ten carriers of naval infantry, and rockets clear the beach ahead of her. Greece and China bought some too.',
    L: 57.3, B: 25.6, T: 0.6, std: 480, full: 555, speed: 60, power: '50,000 hp, 5 gas turbines: 3 airscrews, 4 lift fans', crew: 31, range: '300 nm at 55 kts',
    ...none, tds: 0, hull: form({ bow: 0.04, run: 0.03, stern: 0.92, swl: 0.96, z: [5.7, 5.7, 5.2], full: 6, flare: 1 }), citadel: [-20, 20], superstr: [-10, 9, 6, 13], eye: 10, top: 22, turn: 520, accel: 0.32,
    radar: [r('Ekran air and surface search', 45, 19), r('Vympel gun control', 24, 14, true)], airR: 90, ecm: 0.2, chaff: 8, decoys: 0, defense: 2, noise: 1.3, smoke: false,
    mounts: [...pair('ak630', 11.6, 7.2, 6.93, 120, 'ciws', 40), ...pair('bm14', 20.6, 5, 6.03, 60, 'rkt', 10), at('gibka', -13, 0, 6.43, 180, 160, 'sam')],
  }, SU),
  aist: build({
    id: 'aist', name: 'Aist, MDK-88', cls: 'Aist class, Project 1232.1 Dzheyran', role: 'Landing hovercraft', nation: 'USSR', era: 'Cold War', type: 'AK', year: 1975, cushion: true,
    blurb: 'The first big assault hovercraft of the Soviet Navy, called Dzheyran, a gazelle, at home. She could put two light tanks and a platoon ashore at seventy knots, loudly enough to be heard for miles, and drank fuel at a rate that kept most of her journeys short.',
    L: 47.3, B: 17.8, T: 0.5, std: 210, full: 298, speed: 65, power: '2 gas turbines: 4 airscrews and 2 lift fans', crew: 21, range: '200 nm at 60 kts',
    ...none, tds: 0, hull: form({ bow: 0.05, run: 0.03, stern: 0.92, swl: 0.96, z: [6.6, 6.6, 6.8], full: 6, flare: 1 }), citadel: [-16, 16], superstr: [3, 15, 7, 10], eye: 10, top: 15, turn: 480, accel: 0.34,
    radar: [r('Don-2 surface search', 25, 15), r('Drum Tilt gun control', 22, 11, true)], airR: 60, chaff: 0, defense: 1, noise: 1.3, smoke: false,
    mounts: [...pair('ru30t', 17.3, 5.3, 7.92, 120, 'ciws2', 40)],
  }, SU),
  tarawa: build({
    id: 'tarawa', name: 'USS Tarawa', cls: 'Tarawa class', role: 'Assault ship', nation: 'USA', era: 'Cold War', type: 'CV', year: 1988,
    blurb: 'One hull that does the work of four: hangar, hospital, troop ship and dock. She can lift a battalion of Marines ashore by helicopter while landing craft and swimming tractors leave through the gate in her stern.',
    L: 254, B: 32.5, T: 7.9, std: 25588, full: 39967, speed: 24, power: '70,000 shp, 2 boilers, 2 shafts', crew: 964, range: '10,000 nm at 20 kts', air: [['av8b', 20], ['sh60', 6]],
    ...none, tds: 0.2, hull: form({ bow: 0.32, run: 0.2, stern: 0.94, swl: 0.84, z: [15.4, 15.4, 16.6], full: 4.4, flare: 0.4 }), citadel: [-66, 66], superstr: [-120, 118, 15, 25], eye: 34, top: 57, turn: 800, accel: 0.05, deckBeam: 18,
    radar: [r('SPS-10 surface search', 48, 50), r('SPG-60 fire control', 40, 38, true)], airR: 380, ecm: 0.4, chaff: 40, decoys: 6, defense: 2, noise: 1.1, smoke: false,
    mounts: [at('us5_54', 113.5, 13, 17.4, -20, 125, 'g127'), at('us5_54', 113.5, -13, 17.4, 20, 125, 'g127'), at('phalanx', 34, -9.6, 23.4, 10, 140, 'ciws'), at('phalanx', -117, 13, 16.4, -150, 125, 'ciws')],
  }, US),
  wasp: build({
    id: 'wasp', name: 'USS Wasp', cls: 'Wasp class', role: 'Assault ship', nation: 'USA', era: 'Modern', type: 'CV', year: 1998,
    blurb: 'The Tarawa design taken a step further: a longer, narrower dock shaped round three air-cushion craft, a lower island, and a gate that drops down instead of folding up.',
    L: 257.3, B: 32.3, T: 8.1, std: 28233, full: 40532, speed: 22, power: '70,000 shp, 2 boilers, 2 shafts', crew: 1080, range: '9,500 nm at 18 kts', air: [['av8b', 8], ['sh60', 6]],
    ...none, tds: 0.2, hull: form({ bow: 0.34, run: 0.2, stern: 0.95, swl: 0.84, z: [15.6, 15.6, 17], full: 3.6, flare: 0.42 }), citadel: [-66, 66], superstr: [-120, 118, 15, 24], eye: 33, top: 52, turn: 800, accel: 0.05, deckBeam: 18,
    radar: [r('SPS-67 surface search', 48, 44), r('Mk 95 illuminators', 30, 32, true)], airR: 420, ecm: 0.45, chaff: 48, decoys: 6, defense: 4, noise: 1.05, smoke: false,
    mounts: [at('ssparrow', 25.5, -12.4, 27.6, 0, 140, 'sam'), at('ssparrow', -131.4, 0, 16.2, 180, 100, 'sam'), at('phalanx', 32.4, -12.4, 24.2, 10, 140, 'ciws'), ...pair('phalanx', -121, 12.8, 16.4, 125, 'ciws', 150)],
  }, US),
  america: build({
    id: 'america', name: 'USS America', cls: 'America class', role: 'Assault ship', nation: 'USA', era: 'Modern', type: 'CV', year: 2014,
    blurb: 'An assault ship for aircraft alone. The dock of the ships before her made way for a longer hangar, workshops and far more aviation fuel, so that Ospreys and Lightnings can take the Marines far inland; a landing craft cannot use her at all.',
    L: 257, B: 32.3, T: 8.7, std: 34000, full: 45000, speed: 22, power: '70,000 shp, 2 gas turbines, 2 shafts', crew: 1059, range: '9,500 nm at 20 kts', air: [['mv22', 12], ['f35b', 10], ['ch53e', 4], ['mh60s', 2]],
    ...none, tds: 0.2, hull: form({ bow: 0.34, run: 0.2, stern: 0.95, swl: 0.84, z: [15.6, 15.6, 17], full: 3.6, flare: 0.42 }), citadel: [-66, 66], superstr: [-120, 118, 15, 24], eye: 33, top: 54, turn: 800, accel: 0.055, deckBeam: 18,
    radar: [r('SPS-67 surface search', 48, 44), r('SPQ-9B fire control', 38, 46, true), r('Mk 95 illuminators', 30, 32, true)], airR: 450, ecm: 0.55, chaff: 48, decoys: 8, defense: 5, noise: 0.95, smoke: false,
    mounts: [at('ssparrow', 26, -13, 27.6, 0, 140, 'sam'), at('ssparrow', -131.4, 0, 16.2, 180, 100, 'sam'), at('ram', 33, -13, 24.2, 10, 140, 'ram'), at('ram', -121, 12.8, 16.4, -150, 125, 'ram'), at('phalanx', -121, -12.8, 16.4, 150, 125, 'ciws'), at('phalanx', -38, -13, 27.6, 180, 130, 'ciws'), ...pair('us50t', 114, 15, 17.2, 80, 'hmg', 60), ...pair('us50t', -100, 16.6, 17.4, 80, 'hmg')],
  }, { ...US, hmg: '.50 cal guns' }),
  whidbey: build({
    id: 'whidbey', name: 'USS Whidbey Island', cls: 'Whidbey Island class', role: 'Dock landing ship', nation: 'USA', era: 'Cold War', type: 'AK', year: 1985,
    blurb: 'Drawn round four air-cushion landing craft. The dock runs three quarters of her length, and everything else is stacked at the bow end.',
    L: 185.8, B: 25.6, T: 6, std: 11125, full: 15726, speed: 22, power: '33,000 shp, 4 diesels, 2 shafts', crew: 376, range: '8,000 nm at 18 kts',
    ...none, tds: 0.05, hull: form({ bow: 0.32, run: 0.12, stern: 0.96, swl: 0.92, z: [11.4, 11.6, 15.2], full: 2.8, flare: 0.5 }), citadel: [-40, 55], superstr: [-18, 68, 11, 24], eye: 23, top: 46, turn: 620, accel: 0.06,
    radar: [r('SPS-67 surface search', 44, 42)], airR: 380, ecm: 0.35, chaff: 40, decoys: 6, defense: 2, noise: 0.95, smoke: false,
    mounts: [at('phalanx', 65, 0, 20.4, 0, 145, 'ciws'), at('phalanx', 21, 0, 27.4, 180, 140, 'ciws'), ...pair('us20', 59, 11.2, 17.4, 80, 'aa20')],
  }, US),
  austin: build({
    id: 'austin', name: 'USS Austin', cls: 'Austin class', role: 'Dock transport', nation: 'USA', era: 'Cold War', type: 'AK', year: 1968,
    blurb: 'Half troop ship, half dock. A flight deck for helicopters lies over the well, and tanks drive straight from their garage into the landing craft.',
    L: 173.8, B: 25.6, T: 7, std: 11050, full: 16900, speed: 21, power: '24,000 shp, 2 boilers, 2 shafts', crew: 420, range: '7,700 nm at 20 kts',
    ...none, tds: 0.05, hull: form({ bow: 0.36, run: 0.12, stern: 0.95, swl: 0.9, z: [9.8, 9.8, 14.4], full: 2.6, flare: 0.5 }), citadel: [-24, 46], superstr: [-24, 58, 11, 18], eye: 24, top: 49, turn: 600, accel: 0.06, air: [['sh2', 1]],
    radar: [r('SPS-10 surface search', 44, 46)], airR: 250, ecm: 0.2, chaff: 20, defense: 1, noise: 1.05, smoke: false,
    mounts: [...pair('us3_50t', 62, 5.6, 14.4, 120, 'g76', 40), ...pair('us3_50t', -27.5, 10.4, 12.6, 85, 'g76', 105)],
  }, US),
  sanantonio: build({
    id: 'sanantonio', name: 'USS San Antonio', cls: 'San Antonio class', role: 'Dock transport', nation: 'USA', era: 'Modern', type: 'AK', year: 2010,
    blurb: 'Sloped sides, boats behind doors, and aerials hidden inside two faceted masts: a ship the size of a pocket battleship drawn to look like a trawler on radar.',
    L: 208.5, B: 31.9, T: 7, std: 18000, full: 24900, speed: 22, power: '41,600 shp, 4 diesels, 2 shafts', crew: 360, range: '9,000 nm at 16 kts', air: [['sh60', 1]],
    ...none, tds: 0.08, hull: form({ bow: 0.36, run: 0.1, stern: 0.94, swl: 0.9, z: [11, 11.2, 15.4], full: 2.4, flare: 0.5 }), citadel: [-50, 55], superstr: [-40, 60, 12, 22], eye: 25, top: 44, turn: 700, accel: 0.06,
    radar: [r('SPS-73 surface search', 46, 40), r('SPQ-9B fire control', 38, 40, true)], airR: 420, ecm: 0.6, chaff: 60, decoys: 8, defense: 5, noise: 0.75, smoke: false,
    mounts: [at('ram', 57, 0, 21.2, 0, 145, 'ram'), at('ram', -36.5, 0, 21.4, 180, 145, 'ram'), at('uk30', 66, 0, 16.6, 0, 145, 'g30'), at('uk30', -29, 0, 24.8, 180, 135, 'g30')],
  }, US),
  newport: build({
    id: 'newport', name: 'USS Newport', cls: 'Newport class', role: 'Tank landing ship', nation: 'USA', era: 'Cold War', type: 'AK', year: 1970,
    blurb: 'Bow doors held older landing ships to a crawl. The answer was a sharp bow and a 34-metre ramp slung over it from two great derrick arms; amphibious tractors swim out of the stern.',
    L: 159.2, B: 21.2, T: 5.3, std: 5190, full: 8342, speed: 20, power: '16,500 bhp, 6 diesels, 2 shafts', crew: 262, range: '14,250 nm at 14 kts',
    ...none, tds: 0.03, hull: form({ bow: 0.42, run: 0.14, stern: 0.86, swl: 0.78, z: [8.8, 8.4, 12.4], full: 2.1, step: [0.746, 8.4] }), citadel: [-45, 20], superstr: [-34, 31, 9, 15], eye: 19, top: 36, turn: 560, accel: 0.07,
    radar: [r('SPS-10 surface search', 40, 34)], airR: 40, defense: 0, noise: 1.1, smoke: false,
    mounts: [...pair('us3_50t', 9.2, 7.6, 16.8, 100, 'g76')],
  }, US),
  lst2: build({
    id: 'lst2', name: 'USS LST-325', cls: 'LST Mk 2', role: 'Tank landing ship', nation: 'USA', era: 'WW2', type: 'AK', year: 1943,
    blurb: 'Crews said the letters stood for Large Slow Target. She crosses an ocean on her ballast tanks, pumps them out off the beach, and opens her bow.',
    L: 99.98, B: 15.24, T: 3, std: 1625, full: 3880, speed: 11.6, power: '1,800 bhp, 2 diesels, 2 shafts', crew: 111, range: '24,000 nm at 9 kts',
    ...none, tds: 0, hull: form({ bow: 0.2, run: 0.09, stern: 0.72, swl: 0.62, z: [6.2, 6, 8.6], full: 3.4, flare: 0.8 }), citadel: [-40, 10], superstr: [-42, -18, 5.4, 9.5], eye: 13, top: 24, turn: 420, accel: 0.05,
    radar: [r('SO surface search', 18, 21)], smoke: true, noise: 1, magRisk: 0.6,
    mounts: [at('us40t', 43.4, 0, 9.6, 0, 140, 'aa40'), at('us40t', -46.5, 0, 9.2, 180, 140, 'aa40'), ...pair('us20', 37.5, 4.7, 8.8, 90, 'aa20', 60), ...pair('us20', 31.5, 5.6, 8.1, 85, 'aa20', 80), ...pair('us20', -17.4, 5.6, 6.05, 85, 'aa20'), ...pair('us20', -44, 4.6, 8.4, 85, 'aa20', 110)],
  }, US),
  haskell: build({
    id: 'haskell', name: 'USS Haskell', cls: 'Haskell class', role: 'Attack transport', nation: 'USA', era: 'WW2', type: 'AK', year: 1944,
    blurb: 'A Victory cargo hull turned into a barracks with boats. Two dozen landing craft hang along her sides or sit on her hatches, and a battalion goes down the nets into them.',
    L: 138.69, B: 18.9, T: 7.32, std: 6873, full: 14800, speed: 17.7, power: '8,500 shp, 1 shaft', crew: 536, range: '17,000 nm at 15 kts',
    ...none, tds: 0, hull: form({ bow: 0.34, run: 0.2, stern: 0.62, swl: 0.3, z: [9.4, 7.6, 11.4], full: 2.3 }), citadel: [-30, 25], superstr: [-17, 9, 8, 14], eye: 18, top: 33, turn: 560, accel: 0.045,
    radar: [r('SG surface search', 32, 30)], airR: 60, smoke: true, noise: 1.05,
    mounts: [at('us5_38s', -62.4, 0, 10.4, 180, 140, 'sec'), at('us40q', -54, 0, 13, 180, 135, 'aa40'), at('us40t', 59.5, 0, 14.2, 0, 135, 'aa40'), ...pair('us40t', 54, 4, 12.6, 110, 'aa40', 50), at('us40t', -48.4, 0, 11.8, 180, 100, 'aa40'), ...pair('us20', 1.6, 7.7, 13.4, 85, 'aa20'), ...pair('us20', -3.6, 7.7, 13.4, 85, 'aa20'), ...pair('us20', -12.6, 7.7, 13.4, 85, 'aa20')],
  }, US),
  rogov: build({
    id: 'rogov', name: 'Ivan Rogov', cls: 'Project 1174 Nosorog', role: 'Dock landing ship', nation: 'USSR', era: 'Cold War', type: 'AK', year: 1978,
    blurb: 'The largest Soviet landing ship. Tanks can roll off through her bow, hovercraft fly out of the dock in her stern, and her helicopters have a hangar with a door at each end.',
    L: 158, B: 24, T: 6.7, std: 11000, full: 13000, speed: 21, power: '36,000 shp, 2 gas turbines, 2 shafts', crew: 239, range: '8,000 nm at 20 kts', air: [['ka27', 2]],
    ...none, tds: 0.05, hull: form({ bow: 0.38, run: 0.1, stern: 0.96, swl: 0.86, z: [11.2, 6.4, 10.4], full: 2.5, step: [0.7, 6.4], flare: 0.6 }), citadel: [-40, 30], superstr: [-49, 14, 11, 20], eye: 25, top: 45, turn: 580, accel: 0.06,
    radar: [r('Don-Kay navigation', 42, 34), r('Owl Screech fire control', 30, 28, true)], airR: 280, ecm: 0.35, chaff: 40, decoys: 4, defense: 3, noise: 1.1, smoke: false,
    mounts: [at('ru76t', 65, 0, 8.7, 0, 145, 'g76'), at('san4', -47.5, 0, 18.9, 180, 145, 'osa'), ...pair('ak630', -14.5, 9.6, 25.4, 95, 'ciws', 100), ...pair('ak630', -5, 9.6, 25.4, 95, 'ciws', 75)],
  }, SU),
  ropucha: build({
    id: 'ropucha', name: 'BDK-91', cls: 'Project 775', role: 'Tank landing ship', nation: 'USSR', era: 'Cold War', type: 'AK', year: 1976,
    blurb: 'Built in Poland for the Soviet fleet. Doors at both ends and a garage all the way through: ten tanks can drive on at the stern and off at the bow. NATO called her Ropucha, the toad.',
    L: 113, B: 14.5, T: 3.6, std: 3450, full: 4080, speed: 17.5, power: '19,200 bhp, 2 diesels, 2 shafts', crew: 87, range: '6,000 nm at 12 kts',
    ...none, tds: 0, hull: form({ bow: 0.26, run: 0.1, stern: 0.9, swl: 0.78, z: [4.8, 6.4, 8.4], full: 3, flare: 0.7, step: [0.2, 4.8] }), citadel: [-32, 20], superstr: [-41, 18, 6, 12], eye: 14, top: 26, turn: 440, accel: 0.07,
    radar: [r('Don-2 navigation', 32, 22), r('Muff Cob fire control', 22, 17, true)], airR: 150, ecm: 0.1, defense: 1, noise: 1.15, smoke: false,
    mounts: [at('ru57_80', 14.6, 0, 9.2, 0, 145, 'g57'), at('ru57_80', -40, 0, 8, 180, 145, 'g57')],
  }, SU),
  alligator: build({
    id: 'alligator', name: 'Voronezhsky Komsomolets', cls: 'Project 1171 Tapir', role: 'Tank landing ship', nation: 'USSR', era: 'Cold War', type: 'AK', year: 1966,
    blurb: 'A Soviet cargo ship with bow doors and a stern ramp, used for everything from beach assaults to long quiet stays in the Mediterranean.',
    L: 112.8, B: 15.6, T: 4.5, std: 3400, full: 4700, speed: 16.5, power: '9,000 bhp, 2 diesels, 2 shafts', crew: 55, range: '10,000 nm at 15 kts',
    ...none, tds: 0, hull: form({ bow: 0.28, run: 0.14, stern: 0.84, swl: 0.66, z: [9, 6.8, 11.8], full: 2.8, step: [0.4, 9] }), citadel: [-34, 10], superstr: [-34, -11, 6.4, 16], eye: 20, top: 33, turn: 460, accel: 0.06,
    radar: [r('Don-2 navigation', 34, 29)], airR: 40, defense: 0, noise: 1.15, smoke: false,
    mounts: [at('ru57t', -7.6, 0, 11.6, 0, 140, 'g57')],
  }, SU),
  fearless: build({
    id: 'fearless', name: 'HMS Fearless', cls: 'Fearless class', role: 'Assault ship', nation: 'Britain', era: 'Cold War', type: 'AK', year: 1982,
    blurb: 'Her four big landing craft float out of a flooded dock and four smaller ones come down from davits. She ran the San Carlos landing from the operations room amidships.',
    L: 158.5, B: 24.4, T: 6.3, std: 11060, full: 12120, speed: 21, power: '22,000 shp, 2 boilers, 2 shafts', crew: 580, range: '5,000 nm at 20 kts',
    ...none, tds: 0.05, hull: form({ bow: 0.36, run: 0.12, stern: 0.92, swl: 0.82, z: [8.3, 8.6, 12], full: 2.4, flare: 0.6 }), citadel: [-30, 40], superstr: [-9, 53, 10, 17], eye: 23, top: 40, turn: 560, accel: 0.06,
    radar: [r('Type 978 navigation', 40, 32)], airR: 160, ecm: 0.2, chaff: 32, decoys: 4, defense: 1, noise: 1, smoke: false,
    mounts: [...pair('seacat', 5.6, 8.6, 17.4, 100, 'cat'), ...pair('seacat', 48.6, 6.6, 15.4, 100, 'cat', 70), ...pair('uk30', 40, 8.6, 17.2, 90, 'g30')],
  }, UK),
  ocean: build({
    id: 'ocean', name: 'HMS Ocean', cls: 'Ocean', role: 'Helicopter assault ship', nation: 'Britain', era: 'Modern', type: 'CV', year: 1998,
    blurb: 'A flat deck for a commando group at the price of a frigate, built largely to merchant rules. Four landing craft hang in alcoves cut into her sides.',
    L: 203.4, B: 28.5, T: 6.6, std: 17000, full: 21578, speed: 18, power: '18,360 bhp, 2 diesels, 2 shafts', crew: 285, range: '8,000 nm at 15 kts', air: [['seaking', 12], ['lynx', 6]],
    ...none, tds: 0.05, hull: form({ bow: 0.36, run: 0.16, stern: 0.9, swl: 0.74, z: [13.2, 13.2, 14.6], full: 3, flare: 0.5 }), citadel: [-40, 40], superstr: [-95, 90, 13, 20], eye: 27, top: 42, turn: 700, accel: 0.05, deckBeam: 15.6,
    radar: [r('Type 1007 navigation', 42, 32)], airR: 220, ecm: 0.35, chaff: 48, decoys: 6, defense: 2, noise: 0.95, smoke: false,
    mounts: [at('phalanx', 98, 0, 15.2, 0, 145, 'ciws'), at('phalanx', -97.5, 9.8, 13.9, -150, 125, 'ciws'), at('phalanx', -97.5, -9.8, 13.9, 150, 125, 'ciws'), ...pair('uk30', 58, 15.4, 13.6, 80, 'g30'), ...pair('uk30', -72, 15.4, 13.6, 80, 'g30')],
  }, UK),
  type071: build({
    id: 'type071', name: 'Kunlun Shan', cls: 'Type 071', role: 'Dock transport', nation: 'China', era: 'Modern', type: 'AK', year: 2007,
    blurb: 'China\'s first big dock ship. Four air-cushion craft sit in line in the well, amphibious fighting vehicles fill the deck ahead of them, and she has been to Aden and back on patrol.',
    L: 210, B: 28, T: 7, std: 18500, full: 25000, speed: 25, power: '63,000 bhp, 4 diesels, 2 shafts', crew: 156, range: '6,000 nm at 18 kts', air: [['ka27', 2]],
    ...none, tds: 0.06, hull: form({ bow: 0.34, run: 0.08, stern: 0.97, swl: 0.9, z: [11, 11.2, 15.4], full: 2.6, flare: 0.5 }), citadel: [-50, 60], superstr: [-37, 60, 13, 22], eye: 25, top: 45, turn: 700, accel: 0.06,
    radar: [r('Type 364 search', 44, 36), r('Type 344 fire control', 34, 28, true)], airR: 220, ecm: 0.4, chaff: 48, decoys: 6, defense: 3, noise: 0.9, smoke: false,
    mounts: [at('ru76_59', 72, 0, 14.4, 0, 145, 'g76'), ...pair('ak630', 47, 11.9, 20.6, 90, 'ciws2', 75), ...pair('ak630', -30, 10.4, 21.4, 90, 'ciws2', 105)],
  }, SU),
};
type Spot = DeckSpec['park'][number];
const sym = (h: [number, number][]): [number, number][] => [...h.map(([a, b]): [number, number] => [a, -b]), ...[...h].reverse()], pads = (xs: number[], y: number, t: string): Spot[] => xs.map((x) => ({ x, y, r: 0, t }));
/** Flight decks of the assault ships. */
export const AMPH_DECKS: Record<string, DeckSpec> = {
  tarawa: {
    z: 19, lane: 7.5, edge: sym([[-127, 9.4], [-125, 10.4], [-109, 10.4], [-106, 13.4], [-104, 17.6], [99.5, 17.6], [99.5, 15.6], [109, 10.5], [125, 10.5], [127, 9.4]]), sto: true, lanes: [4, 10, 1, 13], walls: [{ x: -2, y: -9.6, l: 80, w: 12.2 }], pads: pads([31, -4, -42, -79], 9.6, 'av8b'),
    launch: [{ x: -57, y: 9.6, r: 0, run: 152 }], land: { x: -100, y: 9.6, r: 0, run: 60 }, lifts: [{ x: -58.5, y: 23, l: 15.2, w: 10.4 }, { x: -109.5, y: 0, l: 18.6, w: 10.8 }],
    helo: [{ x: 92.6, y: -9.2, r: 0, t: 'sh60' }, { x: 113, y: -1.6, r: 0, t: 'sh60' }], park: [...[45.2, 55.4, 65.6, 75.8].map((x): Spot => ({ x, y: -10.4, r: 1.25, t: 'av8b' })), ...[-59, -69.5, -80, -90.5].map((x): Spot => ({ x, y: -10.4, r: 1.25, t: 'av8b' }))],
    hangar: { z: 10.6, x0: -100, x1: 0, half: 12, rows: [-7, 7], lane: 0, step: 14.4, r: 0 },
  },
  wasp: {
    z: 19, lane: 7.5, edge: sym([[-128.4, 9.4], [-117, 9.4], [-116, 17.6], [120, 17.6], [126, 13.6], [128.4, 9.4]]), sto: true, lanes: [4, 10, 1, 13], walls: [{ x: -4, y: -12.4, l: 80, w: 8.4 }], pads: pads([31, -4, -42, -79], 9.6, 'av8b'),
    launch: [{ x: -57, y: 9.6, r: 0, run: 168 }], land: { x: -100, y: 9.6, r: 0, run: 60 }, lifts: [{ x: -58.5, y: -23, l: 15.2, w: 10.4 }, { x: -14, y: 23, l: 15.2, w: 10.4 }],
    helo: [{ x: 94, y: -9.4, r: 0, t: 'sh60' }, { x: 113, y: -1.6, r: 0, t: 'sh60' }], park: [...[47, 57.5, 68, 78.5].map((x): Spot => ({ x, y: -10.4, r: 1.25, t: 'av8b' })), ...[-76, -86.5, -97, -107.5].map((x): Spot => ({ x, y: -10.4, r: 1.25, t: 'av8b' }))],
    hangar: { z: 10.6, x0: -100, x1: 0, half: 12, rows: [-7, 7], lane: 0, step: 14.4, r: 0 },
  },
  // Ospreys and Stallions stand on nine spots along the port side. Lightnings are parked along the island side, roll between the two rows, and settle on the starboard quarter or near the bow.
  america: {
    z: 19, lane: -0.8, edge: sym([[-128.4, 9.4], [-117, 9.4], [-116, 17.6], [120, 17.6], [126, 13.6], [128.4, 9.4]]), sto: true, lanes: [1.6, -2.4, 4, 7, 10], walls: [{ x: -4, y: -13, l: 76, w: 7.8 }], pads: [[-79, -12.2], [-101, -12.2], [106, -12.2]].map(([x, y]): Spot => ({ x, y, r: 0, t: 'f35b' })),
    launch: [{ x: -57, y: -0.8, r: 0, run: 168 }], land: { x: -100, y: -0.8, r: 0, run: 60 }, lifts: [{ x: -58.5, y: -24.2, l: 15.2, w: 13 }, { x: -14, y: 24.2, l: 15.2, w: 13 }],
    helo: [[111, 'ch53e'], [83, 'mv22'], [61, 'mv22'], [39, 'mv22'], [17, 'mv22'], [-42, 'mv22'], [-64, 'mv22'], [-86, 'mv22'], [-112, 'ch53e']].map(([x, t]): Spot => ({ x: x as number, y: 12, r: 0, t: t as string })), park: [[55, -12], [71.5, -12], [88, -12]].map(([x, y]): Spot => ({ x, y, r: 0, t: 'f35b' })),
    hangar: { z: 10.6, x0: -112, x1: 34, half: 14.4, rows: [-6.6, 6.6], lane: 0, step: 23, r: 0 },
  },
  ocean: {
    z: 16.6, lane: 6, edge: sym([[-101.4, 6.6], [-93, 6.6], [-92, 14.6], [66, 14.6], [84, 12], [97, 7.4], [100, 5]]), lanes: [4, 8, 1, 10], walls: [{ x: 6, y: -11.2, l: 62, w: 6.6 }, { x: 61.6, y: -11.2, l: 2, w: 2 }], launch: [{ x: -60, y: 5, r: 0, run: 120 }], land: { x: -90, y: 5, r: 0, run: 60 }, lifts: [{ x: 50, y: -8.6, l: 16.8, w: 9.8 }, { x: -46, y: -8.6, l: 16.8, w: 9.8 }],
    helo: [...pads([72, 46], 4.4, 'lynx'), ...pads([20, -6, -32, -58, -84], 4.4, 'seaking')], park: [], hangar: { z: 9.4, x0: -78, x1: 60, half: 10.4, rows: [-5.4, 5.4], lane: 0, step: 17, r: 0 },
  },
};
/** Landing spots and hangars of the dock ships. */
export const AMPH_SHEDS: Record<string, Shed> = {
  austin: { z: 9.86, pad: -40, door: -24, ys: [0], hb: 11.4, w: 7, h: 5.2 }, sanantonio: { z: 11.1, pad: -56, door: -40, ys: [0], hb: 14.4, w: 8, h: 5.4 },
  sanantoniobmd: { z: 11.1, pad: -56, door: -40, ys: [0], hb: 14.4, w: 8, h: 5.4 },
  rogov: { z: 11.2, pad: -64, door: -49, ys: [3.6, -3.6], hb: 11, w: 6, h: 5.6 }, type071: { z: 11.1, pad: -56, door: -37, ys: [5, -5], hb: 13, w: 7, h: 5.8 },
};
