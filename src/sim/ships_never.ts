import './weapons_plan_usa.ts';
import { both, build } from './shape.ts';
import { hullAt } from './shipdef.ts';
import type { MountDef, Raw, ShipClass } from './shipdef.ts';
import type { DeckSpec } from './deck.ts';
import { FLEET3 } from './ships_mod.ts';
import { FLEET_LATE } from './ships_late.ts';
import { FLEET_DESIGN } from './ships_design.ts';
import { FLEET_AMPH } from './ships_amph.ts';
import { FLEET_IJN } from './ships_ijn.ts';

/* Conversions that were studied, drawn or offered and never built. Hulls come from the ships they would have been made of; what was to go on them is as reported, and where it stood is worked out here when no report says. */
const LABEL: Record<string, string> = { cps: 'Conventional Prompt Strike', us30: '30 mm guns', main: '16" main battery', sec: '5" secondary', talos: 'Talos', tartar: 'Tartar', asroc: 'ASROC', regulus: 'Regulus', aa: '3" guns', ssm: 'Harpoon', slbm: 'Polaris', ciws: 'Phalanx', tlam: 'Tomahawk', sm2: 'Standard SM-2', sm6: 'Standard SM-6', mst: 'Maritime Strike Tomahawk', gun: '8" gun', ram: 'RAM', g30: '30 mm guns', tt: 'Mk 46 torpedoes' };
const from = (b: ShipClass, o: Partial<Raw>, keep: (m: MountDef) => boolean, add: MountDef[]): ShipClass => { const { batteries: _, ...r } = b; return build({ ...r, ...o, mounts: [...b.mounts.filter(keep), ...add] } as Raw, LABEL); };
const at = (w: string, x: number, y: number, z: number, face: number, arc: number, b: string): MountDef => ({ w, x, y, z, face, arc, b });
const pair = (w: string, x: number, y: number, z: number, arc: number, b: string, face = 90, one = false): MountDef[] => [at(w, x, y, z, -face, arc, one ? b : b + '.P'), at(w, x, -y, z, face, arc, one ? b : b + '.S')];
const r = (name: string, range: number, h: number, fc = false) => ({ name, range, h, fc });
/** 320 cells: a block of 32 and one of 64 in each of three columns, and one more block of 32 in the middle. Middle of the block, height. */
const cells = (x: number, z: number): MountDef[] => [...[6.5, 0, -6.5].flatMap((y) => [at('tasm61', x, y, z, 0, 180, 'tlam'), at('tasm16', x, y, z + 0.01, 0, 180, 'tlam'), at('sm2c', x + 8, y, z, 0, 180, 'sm2')]), at('sm2c', x - 8, 0, z, 0, 180, 'sm2')];
const { zumwalt } = FLEET_LATE, { iowa84, longbeach } = FLEET3, { montana84 } = FLEET_DESIGN, { sanantonio } = FLEET_AMPH;
const gone = (...x: number[]) => (m: MountDef) => !(m.w === 'us16_50' && x.some((q) => Math.abs(q - m.x) < 1));
const guns = (f: (m: MountDef) => boolean) => (m: MountDef) => f(m) && /^us(16|5)_/.test(m.w);
const sixties = { era: 'Cold War', chaff: 0, decoys: 0, ecm: 0.2, airR: 380 };

/** Her forward launching cells, from behind the raised deck back along the foot of the deckhouse. */
const AFT = [37.7, 33.3, 28.9, 24.5, 20.1, 15.7], moved = (l: MountDef[]) => { const xs = [...new Set(l.filter((m) => m.w.startsWith('mk57') && m.x > 0).map((m) => m.x))].sort((p, q) => q - p); return l.map((m) => { const i = m.w.startsWith('mk57') ? xs.indexOf(m.x) : -1; if (i < 0) return m; const h = hullAt(zumwalt, AFT[i]); return { ...m, x: AFT[i], y: Math.sign(m.y) * (h.hb - 1.5), z: h.z + (m.z - hullAt(zumwalt, m.x).z) }; }); };
const refitted: ShipClass = { ...zumwalt, mounts: moved(zumwalt.mounts) };
const tubes = at('cps', 47.7, 0, 9.2, 0, 180, 'cps');
export const FLEET_NEVER: Record<string, ShipClass> = {
  zumwaltcps: from(refitted, {
    id: 'zumwaltcps', name: 'USS Zumwalt, one gun kept', year: 2025, batch: ['zumwalt', 'Missile refit as first drawn', 'Four wide tubes with twelve hypersonic missiles where the forward gun stood; the after gun stays.'],
    blurb: 'The Navy first meant to give up only the forward gun for the new hypersonic missiles, and early drawings show the after one still in place. By the time the work was done both had gone ashore. This is the ship of those drawings.',
  }, (m) => !(m.w === 'us155' && m.x > 40), [tubes]),
  // Real, and here only because she is made from another ship like the rest.
  zumwalt26: from(refitted, {
    id: 'zumwalt26', name: 'USS Zumwalt', year: 2026, batch: ['zumwalt', 'Hypersonic missile refit', 'Both guns gone. Four wide tubes with twelve hypersonic missiles under a raised foredeck; the place of the after gun is kept for something later.'],
    blurb: 'Rebuilt at Pascagoula from 2023 and back at sea in January 2026. Her guns never had a shell they could afford to fire, so both were lifted out, and four wide tubes for Conventional Prompt Strike took the place of the forward one. She carries the first hypersonic missiles of the U.S. Navy to go to sea in a surface ship.',
  }, (m) => m.w !== 'us155', [tubes]),
  iowa58: from(iowa84, {
    id: 'iowa58', name: 'USS Iowa (1958 study)', cls: 'Iowa class, missile battleship study', role: 'Missile battleship', year: 1962, ...sixties, std: 45000, full: 57500, crew: 2000, turret: 0, defense: 9,
    batch: ['iowa', '1958 missile study', 'Every gun gone; Talos fore and aft, Tartar on both beams, ASROC and four Regulus.'],
    blurb: 'In 1958 the Bureau of Ships drew an Iowa without a single gun: two twin Talos, two twin Tartar, ASROC and four Regulus cruise missiles. So much weight came off that thousands of tons of extra fuel had to go in as ballast. At nearly two hundred million dollars a ship, the Navy said no.',
    radar: [r('SPS-10 surface search', 50, 42), r('SPG-49 guidance', 45, 30, true)], sonar: { active: 9000, passive: 12000 },
  }, () => false, [at('talos', 62, 0, 10.9, 0, 145, 'talos'), at('talos', -72, 0, 10.9, 180, 145, 'talos'), ...pair('tartar11', 1.2, 12.2, 8.9, 85, 'tartar'), at('asroc', 39, 0, 13.4, 0, 140, 'asroc'), at('regulus', -104, 0, 6.5, 180, 100, 'regulus')]),
  kentucky56: from(iowa84, {
    id: 'kentucky56', name: 'USS Kentucky (BBG-1)', cls: 'Iowa class, BBG-1 study', role: 'Missile battleship', year: 1961, ...sixties, std: 45000, full: 57500, crew: 2100, turret: 0, defense: 14,
    batch: ['iowa', 'BBG-1, 1956 study', 'Four twin Talos in place of the turrets, Tartar along both sides and sixteen Polaris tubes aft.'],
    blurb: 'Kentucky lay unfinished for years while plans to complete her as a missile ship came and went. The boldest, early in 1956, gave her four Talos launchers with 80 rounds each, a dozen Tartar launchers and sixteen Polaris in tubes. She was scrapped instead, and her engines went into two supply ships.',
    radar: [r('SPS-10 surface search', 50, 42), r('SPG-49 guidance', 45, 30, true)],
  }, () => false, [at('talos', 66, 0, 9.5, 0, 145, 'talos'), at('talos', 48, 0, 13.3, 0, 145, 'talos'), at('talos', -68, 0, 13.3, 180, 145, 'talos'), at('talos', -86, 0, 9.5, 180, 145, 'talos')].map((m): MountDef => ({ ...m, rounds: 80 })).concat([13, 1.2, -10.6].flatMap((x) => pair('tartar11', x, 12.2, 8.9, 80, 'tartar')), [-22.6, -33.4, -44.2].flatMap((x) => pair('tartar11', x, 12.6, 8.9, 80, 'tartar')), { ...at('polarisa1', -109.85, 0, 7.9, 0, 180, 'slbm'), rounds: 16 })),
  iowa62: from(iowa84, {
    id: 'iowa62', name: 'USS Iowa (commando ship)', cls: 'Iowa class, commando ship study', role: 'Commando battleship', year: 1967, ...sixties, std: 47000, crew: 1700, defense: 3, air: [['ch46', 14], ['uh1n', 4]],
    batch: ['iowa', 'Commando ship, 1961 study', 'No after turret: a hangar and a deck for helicopters, landing craft and 1,800 Marines.'],
    blurb: 'A plan of 1961 took out the after turret and put a helicopter deck, a hangar and berths for 1,800 Marines in its place, with fourteen landing craft along her sides. She would have landed a battalion and then shelled the beach for it. The study said it could be done; the price ended it.',
    radar: [r('SPS-10 surface search', 50, 42), r('Mk 13 fire control', 41, 35, true)],
  }, guns(gone(-66.4)), []),
  iowaias: from(iowa84, {
    id: 'iowaias', name: 'USS Iowa (assault ship)', cls: 'Iowa class, Interdiction Assault Ship', role: 'Interdiction assault ship', year: 1989, std: 50000, full: 59000, crew: 1900, defense: 5, deckBeam: 20.4, air: [['av8b', 12], ['sh60', 2]],
    batch: ['iowa', 'Assault ship, 1980s proposal', 'V-shaped flight deck with two ski jumps, a hangar for twelve Harriers and 320 launching cells in place of the after turret.'],
    blurb: 'Offered in the early 1980s as the second step after the refit the Iowas did get. The after turret goes; a flight deck shaped like a V runs up both sides of the after tower and ends in two ski jumps, and 320 launching cells fill the space between. Twelve Harriers, five hundred Marines and six 16-inch guns in one ship. The plan was dropped in 1984.',
  }, (m) => guns(gone(-66.4))(m) || (m.w === 'phalanx' && m.x > 0), cells(-68.4, 12.64)),
  iowacv: from(iowa84, {
    id: 'iowacv', name: 'USS Iowa (angled deck)', cls: 'Iowa class, battlecarrier study', role: 'Battlecarrier', year: 1988, std: 50000, full: 59500, crew: 2200, defense: 3, deckBeam: 32.2, air: [['fa18', 8], ['sh60', 2]],
    batch: ['iowa', 'Angled deck, 1981 idea', 'A slanting flight deck with one catapult and arresting wires, for Hornets, in place of the after turret.'],
    blurb: 'While the Navy argued over what the after turret should give way to, one reader of its journal went further than the Harrier ship: a flight deck slanting out over the port side with a steam catapult and arresting wires, so that Hornets could fly from a battleship. It never got past sketches.',
  }, (m) => guns(gone(-66.4))(m) && !(m.y > 0 && m.x < 0) || (m.w === 'phalanx' && m.x > 0), [at('phalanx', -50, -5.6, 10.9, 110, 100, 'ciws.S')]),
  iowatinian: from(iowa84, {
    id: 'iowatinian', name: 'USS Iowa (Marine deck)', cls: 'Iowa class, assault battleship', role: 'Assault battleship', year: 1987, std: 49500, full: 58500, crew: 1950, defense: 4, deckBeam: 20.4, air: [['ch46', 6], ['av8b', 6], ['ah1w', 2]],
    batch: ['iowa', 'Marine flight deck', 'A broad flat flight deck and a hangar for helicopters and Harriers in place of the after turret, with no launching cells.'],
    blurb: 'The simplest of the ideas for putting Marines aboard a battleship: take away the after turret, carry a wide flat deck from the after tower to the stern, and put a hangar and landing craft beneath it. This one follows a large display model that carries the name USS Tinian.',
  }, (m) => (guns(gone(-66.4))(m) && m.x > -36) || (m.w === 'phalanx' && m.x > 0), [at('phalanx', -129.4, 0, 6.5, 180, 140, 'ciws.P')]),
  yamato90: from(FLEET_IJN.yamato, {
    id: 'yamato90', name: 'Yamato (modernized)', cls: 'Yamato class, had she lived', role: 'Missile battleship', era: 'Cold War', year: 1990, std: 66000, full: 73000, crew: 1700, defense: 5, chaff: 8, decoys: 1, ecm: 0.5, airR: 460, air: [['sh60', 2]],
    batch: ['yamato41', 'Imagined 1990 refit', 'Launching cells in armored boxes where the 5-inch guns stood, Phalanx, Harpoon and a helicopter deck aft.'],
    blurb: 'Pure imagination: suppose Yamato had not sailed for Okinawa and had been given the refit the Iowas got. Her twelve 5-inch mounts and the light guns make way for 244 launching cells, the 6.1-inch turrets for quick 5-inch guns, and the floatplanes for helicopters. The three great turrets stay.',
    radar: [r('SPS-49 air search', 460, 36), r('OPS-28 surface search', 55, 40), r('SPG-62 illuminators', 45, 24, true)],
  }, (m) => m.w === 'jp46', [at('us5_54rf', 12.8, 0, 12.6, 0, 135, 'sec'), at('us5_54rf', -47.2, 0, 11.2, 180, 135, 'sec'), ...pair('tasm61', -13, 12, 12.42, 180, 'tlam', 0, true), ...pair('sm2vls', -27, 12, 12.42, 180, 'sm2', 0, true), ...pair('phalanx', 3.4, 7.2, 10.9, 100, 'ciws', 70), ...pair('phalanx', -40.4, 8.2, 10.9, 100, 'ciws', 110), ...pair('harpoon', -54.5, 9.6, 8.9, 60, 'ssm')]),
  montanaias: from(montana84, {
    id: 'montanaias', name: 'USS Montana (assault ship)', cls: 'Montana class, assault ship', role: 'Interdiction assault ship', year: 1990, std: 63000, full: 73500, crew: 2100, defense: 5, deckBeam: 21.4, air: [['av8b', 12], ['ch46', 4], ['sh60', 2]],
    batch: ['montana', 'Assault ship', 'A flight deck with two ski jumps over a long hangar in place of both after turrets; launching cells amidships.'],
    blurb: 'Nobody drew this one: it is the assault ship that was offered for the Iowas, carried over to a Montana. Two turrets come out aft instead of one, which leaves room for a hangar eighty metres long under a deck without a gap. Her launching cells stay amidships, and illuminators for Standard missiles stand where the after directors were.',
  }, (m) => (guns(gone(-48.2, -69.6))(m) && (m.x > 0 || !m.w.startsWith('us5'))) || (m.w === 'phalanx' && m.x > 0) || m.w === 'sm2c' || (m.w.startsWith('tasm') && m.x > -5), []),
  longbeach80: from(longbeach, {
    id: 'longbeach80', name: 'USS Long Beach (Aegis)', cls: 'Long Beach, Aegis conversion', role: 'Aegis cruiser', year: 1984, std: 15600, full: 17300, crew: 900, airR: 460, defense: 9, ecm: 0.45, noise: 1,
    batch: ['longbeach61', 'Aegis conversion, 1976 plan', 'A new superstructure with SPY-1 radar, two Mk 26 launchers and an 8-inch gun.'],
    blurb: 'Congress paid for the first steps in the 1970s. The tall square tower was to be cut away for two low deckhouses with the flat radars of the Aegis system, two Mark 26 launchers with 128 missiles between them, an 8-inch gun, Tomahawk and Harpoon. The money was withdrawn, and she got a smaller refit instead.',
    radar: [r('SPS-67 surface search', 50, 40), r('SPG-62 illuminators', 45, 30, true)],
  }, () => false, [at('us8_71', 81, 0, 7.5, 0, 145, 'gun'), ...[[59, 10.2, 0], [-76, 7, 180]].flatMap(([x, z, f]) => [{ ...at('sm2mk26', x, 0, z, f, 145, 'sm2'), rounds: 52 }, { ...at('asroc26', x, 0, z, f, 145, 'asroc'), rounds: 12 }]),
    ...pair('harpoon', 48.6, 2.6, 9.9, 180, 'ssm', 90, true), ...pair('harpoon', 44.2, 2.6, 9.9, 180, 'ssm', 90, true), ...pair('tasm', -95, 3.4, 6.9, 180, 'tlam', 90, true), ...pair('phalanx', 1.5, 6.6, 12.9, 100, 'ciws'), ...both('mk32', -14, 9.2, 0.1, 90, 70, 'tt', true)]),
  sanantoniobmd: from(sanantonio, {
    id: 'sanantoniobmd', name: 'San Antonio missile ship', cls: 'San Antonio class, missile defense ship', role: 'Missile defense ship', type: 'CG', year: 2026, std: 20000, full: 27000, crew: 250, air: [['mh60r', 2]], airR: 520, defense: 14, ecm: 0.6,
    batch: ['sanantonio', 'Missile defense proposal', '288 launching cells along the deck edges, a 5-inch gun and a big flat radar. The hangar and flight deck stay; the troops and the dock go.'],
    blurb: 'The builders of the San Antonio class showed a model of this around 2013: the same hull with no troops and no dock, a radar far stronger than that of any destroyer, and up to 288 launching cells in rows along the edges of the decks, so that helicopters could still land between them. The Navy never asked for one, but writers who want bigger magazines at sea were still holding it up as an example in 2026.',
    radar: [r('SPQ-9B surface search', 46, 40), r('SPY-6 radar', 60, 34, true)], sonar: undefined,
  }, () => false, [at('us5_62', 73.4, 0, 15.6, 0, 145, 'gun'), ...[12.7, -12.7].flatMap((y) => [...[-94, -85.6, -77.2, -68.8].map((x, i) => at(i % 3 ? 'mst24' : 'sm6', x, y, 11.14, 0, 180, i % 3 ? 'mst' : 'sm6')), ...[-9, 2.4].map((x) => at('sm6', x, y, 17.24, 0, 180, 'sm6'))]), at('ram', 57.4, 0, 21.4, 0, 145, 'ram'), at('ram', -35.4, 0, 22.7, 180, 145, 'ram')]),
};

const inner = (x0: number, x1: number, hs: number, ht: number, apex: number, w: number, out: number): [number, number][] => { // the V: outer edge from the stern to the tip of a leg, back along the leg to the apex, and the same on the other side
  const s: [number, number][] = [[x0, -hs], [x0 + 4, -ht], [x0 + 18, -out + 1.4], [x0 + 28, -out], [x1, -out], [x1, -w], [apex + 3.4, -w], [apex, -w + 3.4]]; return [...s, ...s.map(([a, b]): [number, number] => [a, -b]).reverse()]; };
const vee = (x0: number, x1: number, apex: number, w: number, out: number, z: number): DeckSpec => { const m = (w + out) / 2 + 0.1; return {
  z, lane: m, lanes: [m - 1.6, 0, -m, 8, -8], edge: inner(x0, x1, 10, 14, apex, w, out), sto: true, ramp: [x1 - 20, x1, 3.6], walls: [{ x: (apex + x1 + 14) / 2, y: 0, l: x1 + 14 - apex, w: 2 * w - 0.6 }],
  pads: [{ x: apex - 15, y: -12.4, r: 0, t: 'av8b' }, { x: apex + 12, y: -m, r: 0, t: 'av8b' }], launch: [{ x: x0 + 20, y: m, r: 0, run: x1 - x0 - 22 }], land: { x: x0 + 12, y: 0, r: 0, run: 46 },
  lifts: [{ x: apex - 10.4, y: 0, l: 15.2, w: 9.8 }, { x: apex - 28, y: 0, l: 15.2, w: 9.8 }], helo: [{ x: x0 + 13.6, y: -8, r: 0, t: 'sh60' }], park: [apex + 29].filter((x) => x < x1 - 28).map((x) => ({ x, y: -m, r: 0, t: 'av8b' })),
  hangar: { z: 6.9, x0: x0 + 6, x1: apex - 0.5, half: 12, rows: [-6, 6], lane: 0, step: 14.4, r: 0 } }; };
/** Flight decks of these ships. */
export const NEVER_DECKS: Record<string, DeckSpec> = {
  iowaias: vee(-134, -17.4, -80.6, 10.6, 20.4, 12.6), montanaias: { ...vee(-139, -19, -53.4, 11, 21.4, 12.8), pads: [{ x: -96, y: -12.4, r: 0, t: 'av8b' }, { x: -64, y: -16.3, r: 0, t: 'av8b' }], park: [-48, -80].map((x) => ({ x, y: -16.3, r: 0, t: 'av8b' })), helo: [{ x: -125.4, y: -8, r: 0, t: 'sh60' }] },
  iowacv: { z: 12.6, lane: -3, lanes: [-9, 1, 6, 12], half: 8, edge: [[-134, -10], [-129, -14], [-108, -17.5], [-61, -17.5], [-61, 9.3], [-16, 14], [-4, 17], [-6, 32.2], [-61, 24], [-120, 15.1], [-129, 13.6], [-134, 10]], walls: [{ x: -30, y: 0, l: 58, w: 18 }, { x: -8.5, y: 0, l: 9, w: 26 }],
    launch: [{ x: -84, y: 12.4, r: 0.15, run: 77, cat: true, waist: true }], land: { x: -100, y: 10, r: 0.15, run: 74 }, wires: [-13, -7, -1, 5], wireHalf: 7.5, rota: 80, helo: [{ x: -96, y: -9.2, r: 0, t: 'sh60' }], park: [{ x: -119, y: -8, r: 0, t: 'fa18' }], lifts: [{ x: -71, y: -8.6, l: 18, w: 12 }],
    hangar: { z: 6.9, x0: -127, x1: -61, half: 13, rows: [-6, 6], lane: 0, step: 17.6, r: 0 } },
  iowatinian: { z: 12.6, lane: 11, lanes: [12, 8, -3, 0, -12], edge: [[-125, -9], [-117, -14], [-96, -20.4], [-40, -20.4], [-40, -11.4], [-59, -11.4], [-59, 11.4], [-40, 11.4], [-40, 20.4], [-96, 20.4], [-117, 14], [-125, 9]], sto: true, walls: [{ x: -49, y: 0, l: 19, w: 22 }],
    launch: [{ x: -98, y: 15.9, r: 0, run: 56 }], land: { x: -112, y: 0, r: 0, run: 48 }, pads: [{ x: -78, y: 9, r: 0, t: 'av8b' }, { x: -98, y: 9, r: 0, t: 'av8b' }], lifts: [{ x: -68.4, y: -7, l: 15.6, w: 11 }],
    helo: [[-113, -4, 'ch46'], [-90, -9, 'ch46']].map(([x, y, t]) => ({ x: x as number, y: y as number, r: 0, t: t as string })), park: [{ x: -50, y: -15.8, r: 0, t: 'av8b' }], hangar: { z: 6.9, x0: -118, x1: -59, half: 13, rows: [-6, 6], lane: 0, step: 15, r: 0 } },
  iowa62: { z: 12.6, lane: 3, lanes: [5, 0, -4], edge: [[-134, -8], [-130, -12], [-112, -15.4], [-59, -16.6], [-59, 16.6], [-112, 15.4], [-130, 12], [-134, 8]], launch: [{ x: -124, y: 0, r: 0, run: 58 }], land: { x: -118, y: 0, r: 0, run: 50 }, park: [], lifts: [{ x: -69, y: 0, l: 15.6, w: 9.4 }],
    helo: [[-88, 8, 'ch46'], [-88, -8, 'ch46'], [-117, 0, 'ch46']].map(([x, y, t]) => ({ x: x as number, y: y as number, r: 0, t: t as string })), hangar: { z: 6.9, x0: -128, x1: -59, half: 13, rows: [-6, 6], lane: 0, step: 15, r: 0 } },
};
