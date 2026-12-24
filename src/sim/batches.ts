import type { ShipClass } from './shipdef.ts';
import { SHIPS } from './ships.ts';

type Batch = NonNullable<ShipClass['batch']>;
/** Flights, batches, groups and refits of classes whose entries are not plans, or were written before plans had the field: id: [family, name, how it differs]. */
export const BATCHES: Record<string, Batch> = {
  arleighburke: ['arleighburke', 'Flight I', 'No hangar: a deck to land a helicopter on, Harpoon amidships and 90 launching cells.'],
  spruance: ['elliot', 'Vertical launchers', 'The ASROC box gave way to 61 cells for Tomahawk; Phalanx, Harpoon and a towed array came as well.'], bunkerhill: ['ticonderoga', 'Vertical launchers', '122 cells in place of two twin-arm launchers, so Tomahawk as well as Standard.'],
  perry: ['ohperry', 'Long hull', 'Stern drawn out by eight feet to take the gear that hauls down a Seahawk.'], knox: ['roark', '1980s', 'Phalanx on the stern and a raised bulwark on a bow that had always been too wet.'],
  preble: ['arleighburke', 'Flight IIA', 'Hangars for two helicopters aft, 96 cells, no Harpoon and no towed array.'],
  exeter: ['sheffield82', 'Batch 2', 'Type 1022 search radar in place of the old 965, which found low aircraft over land.'],
  sheffield82: ['sheffield82', 'Batch 1', 'The short first ships with the Type 965 radar.'],
  gloucester85: ['sheffield82', 'Batch 3', 'Sixteen metres longer, with more fuel and a strengthening beam along the side.'],
  broadsword: ['broadsword', 'Batch 1', 'No gun over 40 mm, Exocet on the forecastle, blunt bow.'],
  coventry88: ['broadsword', 'Batch 2', 'Longer, with a raked bow over a large bow sonar.'],
  cornwall88: ['broadsword', 'Batch 3', 'A 4.5-inch gun forward, Harpoon behind the bridge and Goalkeeper.'],
  essex43: ['essex43', 'As completed', 'Short bow and light flak of 1943.'], essex: ['essex43', '1945', 'More 40 mm guns outside the hull and new radars.'],
  oriskany: ['essex43', 'SCB-27A', 'Rebuilt for jets: no twin turrets on the deck, a smaller island, stronger catapults.'], shangrila: ['essex43', 'SCB-125', 'Angled deck, closed bow and a lift at the deck edge.'],
  nimitz86: ['nimitz86', '1980s', 'As in the last years of the Cold War, with Tomcats and Intruders.'], nimitz: ['nimitz86', '2000s', 'New island mast and radars, RAM launchers and Super Hornets.'],
  euryalus64: ['euryalus64', 'As built', 'Twin 4.5-inch turret, Wasp helicopter, Limbo mortar.'], leander: ['euryalus64', 'Batch 1, Ikara', 'The gun gave way to the Ikara anti-submarine missile.'],
  argonaut82: ['euryalus64', 'Batch 2, Exocet', 'Four Exocet in place of the turret, and Seacat.'], canterbury71: ['euryalus64', 'Batch 3, broad beam', 'Two feet wider, for stability and room.'], andromeda: ['euryalus64', 'Batch 3A, Sea Wolf', 'Broad-beam ship with Sea Wolf and Exocet forward.'],
  u30: ['u30', 'VIIA', 'The first ten: stern tube on deck, little fuel.'], typeVII: ['u30', 'VIIC', 'The boat of the Atlantic battle, longer to fit a better sonar.'], u7d: ['u30', 'VIID', 'Ten metres longer behind the tower, for five mine shafts.'],
  u9a: ['u9a', 'IXA', 'The first eight, with two periscopes in the control room.'], u505: ['u9a', 'IXC', 'More fuel in the outer tanks: 13,000 miles.'], u9d2: ['u9a', 'IXD2', 'Eleven metres longer with extra diesels, for the Indian Ocean.'],
  su_victor1: ['su_victor1', 'Victor I', 'The first, 93 metres long.'], su_victor2: ['su_victor1', 'Victor II', 'Longer, with 650 mm tubes.'], victor3: ['su_victor1', 'Victor III', 'Quieter, with a towed array in the pod on the rudder.'],
  su_echo1: ['su_echo1', 'Echo I', 'Six missiles against land targets, later taken out.'], su_echo2: ['su_echo1', 'Echo II', 'Eight missiles against carriers and a guiding radar in the sail.'],
  su_delta1: ['su_delta1', 'Delta I', 'Twelve missiles.'], su_delta2: ['su_delta1', 'Delta II', 'Sixteen metres longer for sixteen missiles.'], su_delta3: ['su_delta1', 'Delta III', 'A higher casing over missiles with several warheads each.'], su_delta4: ['su_delta1', 'Delta IV', 'Quieter, with a towed array and torpedo tubes for missiles.'],
  bluebell: ['bluebell', 'Original', 'Short forecastle and minesweeping gear.'], charlock43: ['bluebell', 'Modified', 'Long forecastle, more sheer and flare, Hedgehog.'],
  fletcher: ['fletcher', 'Round bridge, 1943', 'The first ships, with a tall rounded bridge, five 5-inch guns and ten torpedo tubes.'], fletcherdde: ['fletcher', 'DDE conversion', 'Rebuilt to hunt submarines, with Weapon Alfa in place of guns.'],
  cfadams: ['cfadams', 'As built', 'The Mk 11 launcher with two arms, two 5-inch guns and ASROC.'],
  coontz: ['coontz', 'As built', 'Terrier aft, two twin 3-inch mounts amidships, gun and ASROC forward.'],
  leahy: ['leahy', 'As built', 'Terrier at both ends and two twin 3-inch mounts.'],
  sherman: ['sherman', 'As built', 'Three automatic 5-inch guns and four 3-inch.'],
  somers68: ['sherman', 'Missile conversion', 'A Tartar launcher aft in place of two guns, and heavy lattice masts for its radars.'],
  decatur: ['sherman', 'Missile conversion, Decatur', 'The first of the four converted.'],
  longbeach: ['longbeach61', '1980s', 'Talos and the flat radars gone; Harpoon, Phalanx, Tomahawk and turning radars instead.'],
  cleveland: ['cleveland', 'As in the war', 'Two thin funnels and a tall superstructure.'],
  baltimore: ['baltimore', 'As in the war', 'Two funnels.'],
  wickes: ['wickes', 'As built', 'Four 4-inch guns and twelve torpedo tubes.'],
  clemson: ['clemson', 'As built', 'Four 4-inch guns, twelve torpedo tubes and 35 knots.'],
  buckley: ['buckley', 'As built', 'Three 3-inch guns and three torpedo tubes.'],
  iowa: ['iowa', 'As in the war', 'Eighty 40 mm guns and fifty 20 mm against aircraft, three seaplanes on the stern.'],
  iowa84: ['iowa', '1980s', 'Tomahawk, Harpoon and Phalanx in place of four of the 5-inch mounts.'],
  treasury: ['treasury', 'Convoy escort, 1944', 'Two old 5-inch guns, 3-inch and 20 mm against aircraft, and a full outfit of depth charges.'],
  paulding: ['paulding', 'Three funnels', 'The middle two boilers share one broad funnel.'],
};
/** The flight or batch of a ship, if her class had several. */
export const batchOf = (c: ShipClass): Batch | undefined => c.batch ?? BATCHES[c.id];
/** All versions of the class in the game, the first one first; empty if there is only this one. */
export function family(c: ShipClass): ShipClass[] {
  const f = batchOf(c)?.[0]; if (!f) return []; const all = Object.values(SHIPS).filter((s) => batchOf(s)?.[0] === f);
  return all.length < 2 ? [] : all.sort((a, b) => +(b.id === f) - +(a.id === f) || batchOf(a)![1].localeCompare(batchOf(b)![1], undefined, { numeric: true }));
}
