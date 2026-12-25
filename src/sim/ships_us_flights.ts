import type { MountDef, Raw, ShipClass } from './shipdef.ts';
import { both, build, on } from './shape.ts';
import { FLEET3 } from './ships_mod.ts';
import { FLEET_CW } from './ships_cw.ts';
import { FLEET_LATE } from './ships_late.ts';
import './weapons_plan.ts';
import './weapons_plan_usa.ts';

/* Other flights and refits of American classes that have a hand-built model: the same hull and builder (render/hulls_us.ts, told apart by id), with their own weapons and sensors. */
const LABEL: Record<string, string> = { sm1: 'Standard SM-1MR', sm2: 'Standard SM-2MR', sm6: 'Standard SM-6', asroc: 'ASROC', terrier: 'Terrier', talos: 'Talos', gun: '5" guns', sam: 'Sea Sparrow', essm: 'Evolved Sea Sparrow', mst: 'Tomahawk', aa25: '25 mm guns' };
const from = (b: ShipClass, o: Partial<Raw>, drop: string[], add: MountDef[]): ShipClass => { const { batteries, ...r } = b; return build({ ...r, ...o, mounts: [...b.mounts.filter((m) => !drop.includes(m.w)), ...add] } as Raw, { ...LABEL, ...Object.fromEntries(batteries.map((q) => [q.id.replace(/\.[PS]$/, ''), q.label])) }); };
const r = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc }), at = (m: MountDef, z: number): MountDef => ({ ...m, z });
const { spruance, longbeach } = FLEET3, { bunkerhill, arleighburke, perry, knox } = FLEET_CW, { preble } = FLEET_LATE;
/** Twin-arm launcher whose magazine holds ASROC as well as Standard. */
const mk26 = (x: number, z: number, face: number, asroc: number): MountDef[] => [at(on('sm2mk26', x, 0, 0, face, 145, 'sm2'), z), ...(asroc ? [{ ...at(on('asroc26', x, 0, 0, face, 145, 'asroc'), z), rounds: asroc }] : [])];

export const FLEET_USF: Record<string, ShipClass> = {
  longbeach61: from(longbeach, {
    id: 'longbeach61', name: 'USS Long Beach', year: 1963, std: 14200, full: 15540, crew: 1107, ecm: 0.2, chaff: 0, decoys: 0, defense: 4, airR: 420,
    batch: ['longbeach61', '1960s', 'Talos aft, Terrier forward, two old 5-inch guns amidships and flat fixed radars on the four walls of the tower.'],
    blurb: 'The first cruiser driven by nuclear power. She was finished in 1961 with nothing but missiles; President Kennedy, unhappy at a warship without guns, had two old 5-inch mounts put in amidships the next year.',
    radar: [r('SPS-10 surface search', 42, 40), r('SPG-55 guidance', 38, 36, true)],
  }, ['sm2er', 'tasm', 'harpoon', 'phalanx'], [at(on('terrier', 79, 0, 0, 0, 150, 'terrier'), 7.4), at(on('terrier', 52.4, 0, 0, 0, 145, 'terrier'), 10.2), at(on('talos', -78, 0, 0, 180, 150, 'talos'), 6.3)]),
  elliot: from(spruance, {
    id: 'elliot', name: 'USS Elliot', cls: 'Spruance class, as built', year: 1979, std: 5770, full: 7800, crew: 296, air: [['sh2', 1]], ecm: 0.25, chaff: 24, defense: 1, tow: undefined,
    batch: ['elliot', 'As built', 'An ASROC box before the bridge, two guns and little else: people asked where the weapons were.'],
    blurb: 'A submarine hunter as big as a wartime cruiser, bought thirty at a time and handed over with room to spare. Critics counted two guns and one missile box; the empty spaces were filled in the 1980s.',
  }, ['tasm61', 'vlasroc', 'phalanx'], [at(on('asroc', 37.4, 0, 0, 0, 140, 'asroc'), 7.35)]),
  kidd: from(spruance, {
    id: 'kidd', name: 'USS Kidd', cls: 'Kidd class', year: 1989, std: 6950, full: 9574, crew: 339, air: [['sh2', 1]], ecm: 0.5, chaff: 36, defense: 5, airR: 370, tow: undefined,
    blurb: 'Ordered by the Shah of Iran, who fell before they were finished; the US Navy bought all four and sailors called them the Ayatollah class. They were the best armed destroyers in the fleet until the Burkes came.',
    radar: [r('SPS-55 surface search', 45, 36), r('SPQ-9A fire control', 37, 32, true)],
  }, ['tasm61', 'vlasroc', 'ssparrow'], [...mk26(39.4, 7.4, 0, 0), ...mk26(-58.4, 7.2, 180, 16)]),
  ticonderoga: from(bunkerhill, {
    id: 'ticonderoga', name: 'USS Ticonderoga', year: 1985, std: 7219, full: 9590, crew: 358, air: [['sh2', 2]], tow: undefined, defense: 5, cls: 'Ticonderoga class, Mark 26 ships',
    batch: ['ticonderoga', 'As built', 'Twin-arm launchers fore and aft with 88 rounds, no Tomahawk.'],
    blurb: 'The first ship with Aegis, on the hull of a Spruance. Five were built with twin-arm launchers and retired early, because the arms could not take Tomahawk and could not be changed for cells.',
  }, ['sm2vls', 'tasm16', 'vlasroc'], [...mk26(43, 7.25, 0, 20), ...mk26(-58, 7.1, 180, 0)]),
  mahan98: from(arleighburke, {
    id: 'mahan98', name: 'USS Mahan', cls: 'Arleigh Burke class, Flight II', year: 1998, std: 6731, full: 8800, crew: 346, ecm: 0.58, airR: 390, defense: 6,
    batch: ['arleighburke', 'Flight II', 'Jammers that transmit as well as listen, better Standard missiles, more fuel and the wiring to pass radar pictures to other ships.'],
    blurb: 'Seven ships that look like the first twenty-one and differ inside: a jammer in place of a listening set, longer-ranged Standards and new data links. The hangar everyone wanted had to wait for the next flight.',
  }, [], []),
  lucas: from(preble, {
    id: 'lucas', name: 'USS Jack H. Lucas', cls: 'Arleigh Burke class, Flight III', year: 2024, std: 7800, full: 9850, crew: 359, airR: 560, ecm: 0.62, defense: 10, air: [['sh60', 2]],
    batch: ['arleighburke', 'Flight III', 'SPY-6 radar, thirty times as sensitive, with the power and cooling to feed it. No laser.'],
    blurb: 'The same hull as the ships of 1991 with a new radar that sees a target half the size at twice the distance. She is named for the youngest marine to win the Medal of Honor, seventeen at Iwo Jima.',
    radar: [r('SPQ-9B surface search', 45, 36), r('SPY-6', 45, 18, true)],
  }, ['helios'], []),
  ohperry: from(perry, {
    id: 'ohperry', name: 'USS Oliver Hazard Perry', cls: 'Oliver Hazard Perry class, short hull', L: 135.6, std: 2769, full: 3605, year: 1980, crew: 190, air: [['sh2', 2]], tow: undefined, ecm: 0.3, defense: 1,
    batch: ['ohperry', 'Short hull', 'As first built: the stern too short for a Seahawk, and no Phalanx yet.'],
    blurb: 'Built to a price, with one screw, one missile rail and a small gun amidships. Fifty-one were made for the US Navy, and the first of them could only handle the smaller Seasprite.',
  }, ['phalanx'], []),
  roark: from(knox, {
    id: 'roark', name: 'USS Roark', cls: 'Knox class', year: 1973, full: 4066, crew: 245, ecm: 0.22, chaff: 0, defense: 1, tow: undefined,
    batch: ['roark', 'As built', 'Sea Sparrow on the stern, no Harpoon, and a bow so low that she dug it in.'],
    blurb: 'An ocean escort of 1969 with a boiler plant that sailors called the pressure-fired teakettle until it was changed. In a head sea the forecastle went under, gun and ASROC with it.',
    radar: [r('SPS-10 surface search', 42, 29), r('SPG-53 fire control', 34, 17, true)],
  }, ['phalanx', 'harpoon13'], [at(on('bpdms', -59.4, 0, 0, 180, 145, 'sam'), 5.3)]),
};
/** The same for the two that are defined in ships.ts itself. */
export const lateUsn = (iowa: ShipClass, fletcher: ShipClass): Record<string, ShipClass> => ({
  newjersey68: from(iowa, {
    id: 'newjersey68', name: 'USS New Jersey', era: 'Cold War', year: 1968, std: 48425, full: 57500, crew: 1626, air: undefined, defense: 1, ecm: 0.2,
    batch: ['iowa', 'Vietnam, 1968', 'All the 40 mm and 20 mm guns gone, new radars, and a helicopter deck in place of the catapults.'],
    blurb: 'Brought back for one tour off Vietnam, the only battleship at work in the world. In 120 days on the gun line she fired nearly six thousand 16-inch shells, more than in the whole of the Second World War.',
    radar: [r('SPS-10 surface search', 42, 40), r('Mk 13 fire control', 40, 35, true)],
  }, ['us40q', 'us20'], []),
  kidd661: from(fletcher, {
    id: 'kidd661', name: 'USS Kidd', year: 1945, std: 2325, full: 2980, crew: 329,
    batch: ['fletcher', 'Square bridge, 1945', 'A lower square bridge open all round for watching the sky, and two quadruple 40 mm in place of five torpedo tubes.'],
    blurb: 'Named for the admiral killed in Arizona, she flew a pirate flag. A suicide aircraft hit her forward boiler room off Okinawa in April 1945; she lies at Baton Rouge today, rebuilt to look as she did that summer.',
  }, ['us40t', 'us20', 'mk15'], [{ ...at(on('mk15', -12.2, 0, 0, 90, 180, 'torp'), 6.2), stow: 180 }, at(on('us40t', -25.4, 0, 0, 180, 160, 'aa40'), 8.3), ...both('us40t', 22.6, 4.1, 0, 60, 80, 'aa40').map((m) => at(m, 6)), ...both('us40q', 1.6, 2.9, 0, 90, 80, 'aa40').map((m) => at(m, 6.3)), ...both('us20t', -5, 5, 0, 90, 85, 'aa20').map((m) => at(m, 3.1)), at(on('us20t', -49, 0, 0, 180, 120, 'aa20'), 3.1)]),
});
