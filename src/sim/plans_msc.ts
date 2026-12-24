import type { Plan } from './shipplan.ts';

/* Ships of the Military Sealift Command and the Ready Reserve Force. */
const GREY: [number, number] = [0x59636a, 0x1b1d1f];
export const PLANS_MSC: Plan[] = [
  {
    id: 'algol', name: 'USNS Algol', cls: 'Algol class', nation: 'USA', type: 'AK', role: 'Fast sealift ship', year: 1984, coat: GREY, dim: [288.4, 32.2, 11.2], t: [31017, 55350], kts: 33, power: '120,000 shp geared turbines, 2 shafts', crew: 57, range: '12,200 nm at 27 kts',
    blurb: 'Once the fastest container ships in the world, rebuilt with ramps, vehicle decks and cranes to carry an armoured division\'s tanks at thirty-three knots. The eight brought a seventh of all the cargo of the 1990 build-up in Saudi Arabia.',
    hull: { form: 'box', z: [0, 9.8, 29, 9.8, 29, 12.4, 82, 12.4, 82, 10, 88, 10, 100, 13], bow: 'bulb', rake: 13, stern: 'transom', over: 5, ent: 0.5, run: 0.4, full: 1.8, flare: 0.6, sd: 0.7 },
    parts: [['q', 'house', 21.6, 28.6, { w: 0.86, n: 4, h: 2.8 }], ['f', 25, 32, 8, 5, { y: 0.4, cap: 'slant', band: 0xa58a3a }], ['q', 'house', 82.4, 87, { w: 0.78, n: 5, h: 2.8, wing: 1 }], ['m', 84.4, 38, 'pole', { yards: [35, 3] }], ['g', 'sps64', 86, 0, 1.6], ['q', 'crane', 34, 34, { y: 0.22, top: 28, to: [-27] }], ['q', 'crane', 76, 76, { y: 0.22, top: 27, to: [-24] }], ['p', 55, 11], ['q', 'hatch', 4, 19, { n: 2, w: 0.66 }], ['q', 'hatch', 36.6, 44, { w: 0.7, h: 0.8 }], ['q', 'hatch', 65, 73, { w: 0.7, h: 0.8 }], ['q', 'boats', 23, 27.6, { n: 1, y: 0.94, l: 8.5 }], ['q', 'band', 47, 51, { z: [4, 9], col: 0x4b555b }], ['m', 95, 26, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'bobhope', name: 'USNS Bob Hope', cls: 'Bob Hope class', nation: 'USA', type: 'AK', role: 'Large medium-speed ro-ro sealift ship', year: 1998, coat: GREY, smooth: 1, dim: [290, 32.3, 10.6], t: [34408, 62096], kts: 24, power: '65,160 bhp diesels, 2 shafts', crew: 95, range: '12,000 nm at 24 kts',
    blurb: 'Six decks and nearly nine football fields of parking for tanks and lorries, built after the Gulf War showed how few such ships there were. Bob Hope was there at her naming.',
    hull: { form: 'box', z: [0, 15.6, 90, 15.6, 100, 17.6], bow: 'bulb', rake: 11, stern: 'transom', over: 4, ent: 0.38, run: 0.3, sd: 0.97, flare: 0.6 },
    parts: [['q', 'house', 14, 24, { w: 0.96, n: 4, h: 2.8, wing: 1 }], ['q', 'house', 15, 20, { w: 0.6, n: 1, h: 2.6 }], ['f', 17, 42, 11, 8, { cap: 'box', band: 0xa58a3a }], ['m', 21.6, 45, 'pole', { yards: [42, 3] }], ['g', 'sps73', 23, 0, 1.4], ['p', 6.6, 9.6], ['q', 'crane', 44, 44, { y: 0.3, top: 35, to: [28] }], ['q', 'crane', 69, 69, { y: 0.3, top: 35, to: [-28] }], ['q', 'hatch', 27, 41, { n: 2, w: 0.66, h: 1 }], ['q', 'hatch', 47, 66, { n: 3, w: 0.66, h: 1 }], ['q', 'hatch', 72, 86, { n: 2, w: 0.6, h: 1 }], ['q', 'ramp', 0, 2, { y: 0.35, side: -1, w: 0.44, z: [4.6, 15], top: 21 }], ['q', 'band', 50, 56, { z: [4.6, 11], col: 0x4b555b }], ['q', 'boats', 16, 22, { n: 1, y: 0.99, l: 9, z: 19, shut: 1 }], ['q', 'vents', 28, 88, { n: 8, y: 0.9, h: 1.8 }]],
    guns: [],
  },
  {
    id: 'watson', name: 'USNS Watson', cls: 'Watson class', nation: 'USA', type: 'AK', role: 'Large medium-speed ro-ro sealift ship', year: 1998, coat: GREY, smooth: 1, dim: [290, 32.3, 10.4], t: [36127, 62970], kts: 24, power: '64,000 shp gas turbines, 2 shafts', crew: 45, range: '13,800 nm at 24 kts',
    blurb: 'Eight ships of this class wait at anchor, loaded with the tanks, fuel and shells of an army brigade, so that soldiers can fly out and find their vehicles there. Named for soldiers who won the Medal of Honor.',
    hull: { form: 'box', z: [0, 16.4, 88, 16.4, 100, 18.4], bow: 'bulb', rake: 12, stern: 'transom', over: 4, ent: 0.37, run: 0.3, sd: 0.97, flare: 0.6 },
    parts: [['q', 'house', 12, 21, { w: 0.98, n: 3, h: 2.8 }], ['q', 'house', 16, 21, { w: 0.86, n: 2, h: 2.8, wing: 1 }], ['f', 13.6, 38, 8, 6, { y: 0.5, cap: 'box', band: 0xa58a3a }], ['m', 18.4, 47, 'pole', { yards: [44, 3] }], ['g', 'sps73', 20, 0, 1.4], ['p', 5.6, 9], ['q', 'crane', 38, 38, { y: 0.3, top: 36, to: [28] }], ['q', 'crane', 63, 63, { y: 0.3, top: 36, to: [-28] }], ['q', 'hatch', 24, 35, { n: 2, w: 0.66, h: 1 }], ['q', 'hatch', 41, 60, { n: 3, w: 0.66, h: 1 }], ['q', 'hatch', 66, 85, { n: 3, w: 0.6, h: 1 }], ['q', 'ramp', 0, 2, { y: 0.35, side: -1, w: 0.44, z: [4.6, 15.6], top: 22 }], ['q', 'band', 46, 52, { z: [4.6, 11], col: 0x4b555b }], ['q', 'boats', 13, 19, { n: 1, y: 0.99, l: 9, z: 20, shut: 1 }], ['q', 'vents', 24, 86, { n: 8, y: 0.9, h: 1.8 }]],
    guns: [],
  },
  {
    id: 'hauge', name: 'MV Cpl. Louis J. Hauge Jr.', cls: 'Cpl. Louis J. Hauge Jr. class', nation: 'USA', type: 'AK', role: 'Maritime prepositioning sealift ship', year: 1984, coat: GREY, dim: [230.1, 27.4, 10.1], t: [23600, 47300], kts: 17.5, power: '16,800 bhp diesel, 1 shaft', crew: 42, range: '10,800 nm at 17 kts',
    blurb: 'A Danish cargo ship cut in two and lengthened to hold a quarter of a Marine brigade\'s vehicles, ammunition, water and field hospital. Five of them sat at Diego Garcia, ready to sail within hours.',
    hull: { form: 'box', z: [0, 10.4, 26, 10.4, 26, 9.4, 90, 9.6, 90, 12, 100, 13.4], bow: 'bulb', rake: 8, stern: 'transom', over: 4, ent: 0.26, run: 0.28, sd: 0.94 },
    parts: [['q', 'house', 16, 25, { w: 0.86, n: 5, h: 2.7, wing: 1 }], ['f', 17.6, 32, 7, 5.4, { cap: 'slant', band: 0xa58a3a }], ['m', 22, 34, 'pole', { yards: [31, 3] }], ['g', 'sps64', 23.8, 0, 1.6], ['q', 'house', 2, 13, { w: 0.8, n: 1, h: 2.1, look: 'bare' }], ['q', 'pad', 1, 14, { w: 0.96, h: 0.6 }], ['p', 7.4, 9.6], ['q', 'crane', 38, 38, { top: 28, to: [22, -22] }], ['q', 'crane', 60, 60, { top: 28, to: [22, -22] }], ['q', 'crane', 81, 81, { top: 28, to: [-20] }], ['q', 'hatch', 27.6, 36, { w: 0.7, h: 1.2 }], ['q', 'hatch', 40, 58, { n: 2, w: 0.7, h: 1.2 }], ['q', 'hatch', 62, 79, { n: 2, w: 0.7, h: 1.2 }], ['q', 'ramp', 0, 2, { w: 0.34, y: 0.4, side: -1, z: [3.4, 10], top: 12.6 }], ['q', 'boats', 17, 23, { n: 1, y: 0.94, l: 8, shut: 1 }], ['q', 'stack', 41, 57, { w: 0.6, n: 1, z: 10.8 }]],
    guns: [],
  },
  {
    id: 'kocak', name: 'SS Sgt. Matej Kocak', cls: 'Sgt. Matej Kocak class', nation: 'USA', type: 'AK', role: 'Maritime prepositioning sealift ship', year: 1984, coat: GREY, dim: [250.2, 32.2, 9.8], t: [19588, 48754], kts: 20, power: '30,000 shp geared turbine, 1 shaft', crew: 118, range: '13,000 nm at 20 kts',
    blurb: 'A ro-ro container ship lengthened by forty-eight metres, with floating piers, lighters and tugs on deck so that Marines can be landed where there is no harbour.',
    hull: { form: 'box', z: [0, 13.4, 30, 13.4, 30, 11.4, 90, 11.6, 100, 14], bow: 'bulb', rake: 10, stern: 'transom', over: 4, ent: 0.36, run: 0.32, sd: 0.95, flare: 0.7 },
    parts: [['q', 'house', 19, 27, { w: 0.86, n: 5, h: 2.7, wing: 1 }], ['f', 20.6, 36, 7, 6, { cap: 'slant', band: 0xa58a3a }], ['m', 24.6, 40, 'pole', { yards: [37, 3] }], ['g', 'sps64', 26, 0, 1.6], ['p', 9, 11], ['q', 'crane', 41, 41, { y: 0.24, top: 31, to: [24] }], ['q', 'crane', 73, 73, { y: 0.24, top: 31, to: [-24] }], ['q', 'ras', 56, 56, { y: 0.9, top: 28, d: 9, kind: 'steel' }], ['q', 'hatch', 31.6, 39, { w: 0.76, h: 1.2 }], ['q', 'hatch', 44, 70, { n: 3, w: 0.76, h: 1.2 }], ['q', 'hatch', 76, 88, { n: 2, w: 0.64, h: 1.2 }], ['q', 'stack', 60, 70, { w: 0.7, n: 1, z: 13 }], ['q', 'ramp', 0, 2, { y: 0.36, side: -1, w: 0.4, z: [4, 13], top: 18 }], ['q', 'boats', 20, 25, { n: 1, y: 0.94, l: 8.5, shut: 1 }]],
    guns: [],
  },
  {
    id: 'bobo', name: 'MV 2nd Lt. John P. Bobo', cls: '2nd Lt. John P. Bobo class', nation: 'USA', type: 'AK', role: 'Maritime prepositioning sealift ship', year: 1985, coat: GREY, dim: [205.8, 32.2, 9.6], t: [19588, 44330], kts: 18, power: '26,400 bhp diesels, 1 shaft', crew: 139, range: '12,840 nm at 18 kts',
    blurb: 'The first American ships built from the keel for prepositioning: tanks, shells, fuel, drinking water and thirty days of food for a Marine force. Named for a platoon commander who fought on after losing a leg.',
    hull: { form: 'box', z: [0, 13, 28, 13, 28, 12, 88, 12, 100, 14.4], bow: 'bulb', rake: 9, stern: 'transom', over: 3, ent: 0.32, run: 0.3, sd: 0.96, flare: 0.7 },
    parts: [['q', 'house', 17, 26, { w: 0.9, n: 4, h: 2.7, wing: 1 }], ['f', 19, 32.6, 8, 7, { cap: 'box', band: 0xa58a3a }], ['m', 23.4, 37, 'pole', { yards: [34, 3] }], ['g', 'sps64', 25, 0, 1.6], ['p', 8, 10], ['q', 'crane', 36, 36, { y: 0.2, top: 30, to: [21] }], ['q', 'crane', 57, 57, { y: 0.2, top: 30, to: [21] }], ['q', 'crane', 85, 85, { top: 29, to: [-20] }], ['q', 'hatch', 38.6, 54, { n: 2, w: 0.76, h: 1.2 }], ['q', 'hatch', 60, 82, { n: 3, w: 0.76, h: 1.2 }], ['q', 'stack', 61, 74, { w: 0.6, n: 1, z: 13.4 }], ['q', 'ramp', 0, 2, { w: 0.42, z: [3.6, 12.4], top: 15 }], ['q', 'boats', 18, 24, { n: 1, y: 0.97, l: 8.5, shut: 1 }], ['q', 'band', 66, 71, { z: [3.6, 8], col: 0x4b555b }]],
    guns: [],
  },
  {
    id: 'capedecision', name: 'MV Cape Decision', cls: 'Cape D class', nation: 'USA', type: 'AK', role: 'Ready reserve ro-ro sealift ship', year: 1985, coat: GREY, dim: [207.4, 29.6, 9.4], t: [13200, 34617], kts: 19, power: '27,000 bhp diesel, 1 shaft', crew: 27, range: '20,000 nm at 18 kts',
    blurb: 'A French-built ro-ro bought from the trade and kept at five days\' notice with a skeleton crew. The great angled ramp on her quarter lets lorries and tanks drive off onto any ordinary quay.',
    hull: { form: 'box', z: [0, 13.6, 90, 13.6, 100, 15], bow: 'bulb', rake: 9, stern: 'transom', over: 3, ent: 0.38, run: 0.3, sd: 0.97, flare: 0.65 },
    parts: [['q', 'house', 10, 19, { w: 0.82, n: 5, h: 2.7, wing: 1 }], ['f', 7, 29, 8, 6, { cap: 'slant', base: 4, band: 0xa58a3a }], ['m', 16.6, 37, 'pole', { yards: [34, 3] }], ['g', 'sps64', 18, 0, 1.6], ['q', 'stack', 24, 48, { w: 0.86, n: 2 }], ['q', 'stack', 52, 82, { w: 0.86, n: 1 }], ['q', 'vents', 22, 86, { n: 7, y: 0.93, h: 2.4 }], ['q', 'ramp', 0, 2, { y: 0.45, side: -1, w: 0.44, z: [3.4, 13], top: 21 }], ['q', 'boats', 11, 17, { n: 1, y: 0.92, l: 8, shut: 1 }], ['m', 94, 26, 'pole', { yards: [] }]],
    guns: [],
  },
  {
    id: 'keystonestate', name: 'SS Keystone State', cls: 'Keystone State class', nation: 'USA', type: 'AK', role: 'Crane sealift ship', year: 1984, coat: GREY, dim: [203.6, 23.2, 9.8], t: [15000, 31500], kts: 20, power: '19,250 shp geared turbine, 1 shaft', crew: 89, range: '13,000 nm at 20 kts',
    blurb: 'A container ship given three pairs of cranes along her starboard side, to unload other ships where the port has none left standing. Harbours in Somalia and the Gulf were worked by ships like her.',
    hull: { form: 'box', z: [0, 8.6, 28, 8, 88, 8.2, 88, 10.6, 100, 12], bow: 'bulb', rake: 9, stern: 'cruiser', ent: 0.38, run: 0.34, sd: 0.75 },
    parts: [['q', 'house', 18, 27, { w: 0.92, n: 5, h: 2.6, wing: 1 }], ['f', 20.4, 30, 7, 5, { cap: 'slant', band: 0xa58a3a }], ['m', 24.4, 33, 'pole', { yards: [30, 3] }], ['g', 'sps64', 26, 0, 1.6], ['q', 'crane', 34, 34, { y: 0.66, side: -1, top: 32, to: [27] }], ['q', 'crane', 37.4, 37.4, { y: 0.66, side: -1, top: 32, to: [27] }], ['q', 'crane', 56, 56, { y: 0.66, side: -1, top: 32, to: [27] }], ['q', 'crane', 59.4, 59.4, { y: 0.66, side: -1, top: 32, to: [27] }], ['q', 'crane', 81, 81, { y: 0.66, side: -1, top: 32, to: [-27] }], ['q', 'crane', 84.4, 84.4, { y: 0.66, side: -1, top: 32, to: [-27] }], ['q', 'hatch', 4, 16, { n: 2, w: 0.6 }], ['q', 'hatch', 29, 53, { n: 3, w: 0.5, y: 0.2, side: 1, h: 1 }], ['q', 'hatch', 54, 79, { n: 3, w: 0.5, y: 0.2, side: 1, h: 1 }], ['q', 'stack', 41, 52, { w: 0.44, y: 0.2, side: 1, n: 1 }], ['q', 'boats', 19, 25, { n: 1, y: 0.96, l: 8 }]],
    guns: [],
  },
  {
    id: 'mercy', name: 'USNS Mercy', cls: 'Mercy class', nation: 'USA', type: 'AK', role: 'Hospital ship', year: 1986, paint: 'merchant', side: 0xcbccc8, coat: [0x7c8482, 0x6a3029], dim: [272.6, 32.2, 10], t: [24275, 69390], kts: 17.5, power: '24,500 shp geared turbine, 1 shaft', crew: 1275, range: '13,400 nm at 17.5 kts',
    blurb: 'A thousand beds and twelve operating theatres in a hull that used to carry oil. She has treated far more people after earthquakes and tsunamis than in war. The Geneva Conventions protect her, so she carries no guns.',
    hull: { form: 'box', z: [0, 9.4, 100, 11.4], bow: 'bulb', rake: 8, stern: 'transom', over: 4, ent: 0.24, run: 0.28, sd: 0.92 },
    parts: [['q', 'house', 6, 64, { w: 0.96, n: 2, h: 3 }], ['q', 'house', 8, 62, { w: 0.94, n: 2, h: 3 }], ['q', 'house', 10, 24, { w: 0.7, n: 2, h: 2.8 }], ['f', 14, 40, 9, 6.4, { cap: 'slant', band: 0xa58a3a }], ['m', 21, 40, 'pole', { yards: [37, 3] }], ['q', 'house', 65.8, 78.6, { w: 0.9, n: 1, h: 4.1 }], ['q', 'pad', 65.4, 79, { w: 0.98, h: 0.6 }], ['p', 72, 10], ['q', 'house', 81, 88, { w: 0.86, n: 5, h: 2.7, wing: 1 }], ['m', 85, 34, 'pole', { yards: [32, 3] }], ['g', 'sps64', 86.8, 0, 1.6], ['q', 'boats', 14, 58, { n: 6, y: 0.99, l: 9.6, z: 16.4, shut: 1 }], ['+', 10, 5.4, 6.4], ['+', 48, 5.4, 6.4], ['+', 90, 5.8, 5.4], ['q', 'crane', 65, 65, { y: 0.8, top: 24, to: [-10] }]],
    guns: [],
  },
  {
    id: 'spearhead', name: 'USNS Spearhead', cls: 'Spearhead class', nation: 'USA', type: 'AK', role: 'Expeditionary fast sealift transport', year: 2012, coat: GREY, smooth: 1, dim: [103, 28.5, 3.8], t: [1515, 2362], kts: 43, power: '48,800 bhp diesels, 4 water jets (pump jets)', crew: 41, range: '1,200 nm at 35 kts',
    blurb: 'An aluminium catamaran grown out of a car ferry, able to take a company with its vehicles six hundred miles overnight and put it ashore on a bare quay.',
    hull: { form: 'mod', z: [0, 9.8, 100, 10.6], bow: 'raked', rake: 9, stern: 'transom', ent: 0.2, run: 0.1, full: 4, sd: 1, sw: 1, flare: 0.9, ports: 0, twin: [0.27, 4.6] },
    parts: [['q', 'house', 24, 90, { w: 0.96, n: 2, h: 3, r: 1 }], ['q', 'house', 62, 78, { w: 0.6, n: 1, h: 2.6, wing: 0.6 }], ['m', 63, 29, 'pole', { yards: [26, 2] }], ['g', 'sps73', 74, 0, 1], ['p', 12, 8], ['q', 'crane', 2.4, 2.4, { y: 0.55, side: -1, top: 16, to: [9] }], ['q', 'ramp', 0, 2, { y: 0.4, side: -1, w: 0.2, z: [3, 9.4], top: 11 }], ['q', 'boats', 30, 40, { n: 1, y: 0.98, l: 6, z: 11, shut: 1 }]],
    guns: [],
  },
  {
    id: 'montfordpoint', name: 'USNS Montford Point', cls: 'Montford Point class', nation: 'USA', type: 'AK', role: 'Expeditionary transfer dock, sealift', year: 2013, coat: GREY, smooth: 1, dim: [239.3, 50, 9], t: [34500, 78000], kts: 15, power: '32,000 shp diesel-electric, 2 shafts', crew: 34, range: '9,500 nm at 15 kts',
    blurb: 'Half an oil tanker, half a pier at sea. She takes on ballast until her deck is awash and hovercraft drive aboard, while a big ro-ro alongside rolls its tanks down a ramp onto her.',
    hull: { form: 'box', z: [0, 13, 24, 13, 24, 5.4, 89, 5.4, 89, 13, 100, 14], bow: 'bulb', rake: 6, stern: 'transom', over: 3, ent: 0.18, run: 0.22, sd: 0.95 },
    parts: [['q', 'house', 12, 20, { w: 0.6, n: 5, h: 2.8, wing: 1 }], ['f', 8, 32, 8, 7, { cap: 'box', base: 6, band: 0xa58a3a }], ['m', 17, 38, 'pole', { yards: [35, 3] }], ['g', 'sps73', 18.6, 0, 1.4], ['q', 'house', 26, 41, { w: 0.9, n: 1, h: 4.5, look: 'bare' }], ['q', 'pad', 25, 42, { w: 0.98, h: 0.6 }], ['q', 'house', 45, 87, { w: 0.03, y: 0.36, n: 1, h: 1.6, look: 'bare' }], ['q', 'house', 45, 87, { w: 0.03, y: 0.98, n: 1, h: 1.6, look: 'bare' }], ['q', 'boats', 13, 18, { n: 1, y: 0.74, l: 8.5, shut: 1 }], ['q', 'crane', 27, 27, { y: 0.8, top: 24, to: [16] }], ['h', 90, 95, 0.5, 2.6]],
    guns: [],
  },
  {
    id: 'puller', name: 'USS Lewis B. Puller', cls: 'Lewis B. Puller class', nation: 'USA', type: 'AK', role: 'Expeditionary sea base, sealift', year: 2015, num: '3', coat: GREY, smooth: 1, dim: [239.3, 50, 10.5], t: [43500, 90000], kts: 15, power: '32,000 shp diesel-electric, 2 shafts', crew: 345, range: '9,500 nm at 15 kts',
    blurb: 'A tanker hull with a flight deck on stilts: a base for minesweeping helicopters, special forces and their boats where no country will lend one. She has worked in the Gulf since 2017 and carries the name of the most decorated Marine.',
    hull: { form: 'box', z: [0, 11.6, 24, 11.6, 24, 5.6, 75, 5.6, 75, 11.6, 100, 13], bow: 'bulb', rake: 6, stern: 'transom', over: 3, ent: 0.18, run: 0.22, sd: 0.95 },
    parts: [['q', 'house', 12, 21, { w: 0.62, n: 5, h: 2.8, wing: 1 }], ['f', 8, 32, 8, 7, { cap: 'box', base: 6, band: 0xa58a3a }], ['m', 17, 38, 'pole', { yards: [35, 3] }], ['g', 'sps73', 19.6, 0, 1.4], ['q', 'house', 26, 32, { w: 0.8, n: 1, h: 11.2, look: 'bare' }], ['q', 'house', 40, 41, { w: 0.03, y: 0.86, n: 1, h: 11.2, look: 'bare' }], ['q', 'house', 48, 49, { w: 0.03, y: 0.86, n: 1, h: 11.2, look: 'bare' }], ['q', 'house', 56, 57, { w: 0.03, y: 0.86, n: 1, h: 11.2, look: 'bare' }], ['q', 'house', 64, 65, { w: 0.03, y: 0.86, n: 1, h: 11.2, look: 'bare' }], ['q', 'house', 72, 73, { w: 0.03, y: 0.86, n: 1, h: 11.2, look: 'bare' }], ['q', 'pad', 25.6, 75, { w: 0.99, z: 17.4 }], ['p', 65.4, 13], ['p', 43, 13], ['q', 'house', 75.2, 90, { w: 0.9, n: 4, h: 3 }], ['q', 'house', 80, 88, { w: 0.6, n: 1, h: 2.8 }], ['m', 85, 34, 'pole', { yards: [31, 3] }], ['g', 'urn25', 87, 0, 2], ['q', 'crane', 27, 27, { y: 0.9, side: 1, top: 16.4, to: [16] }], ['q', 'boats', 13, 19, { n: 1, y: 0.76, l: 8.5, shut: 1 }]],
    guns: [['us25m2', [13.4, 88.6], 0.4, 0.2]],
    air: [['ch53e', 4]],
  },
];
