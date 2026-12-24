import type { ShipClass } from './shipdef.ts';
import { SHIPS } from './ships.ts';

type Batch = NonNullable<ShipClass['batch']>;
/** Flights, batches, groups and refits of classes whose entries are not plans, or were written before plans had the field: id: [family, name, how it differs]. */
export const BATCHES: Record<string, Batch> = {
  arleighburke: ['arleighburke', 'Flight I', 'No hangar: a deck to land a helicopter on, Harpoon amidships and 90 launching cells.'],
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
  losangeles: ['la_dallas', 'Flight II', 'Twelve upright tubes for Tomahawk in the bow, and still planes on the sail.'], virginia: ['virginia', 'Blocks I and II', 'Twelve single upright tubes and a round sonar in the bow.'], ohio: ['ohio', 'Trident I (C-4)', 'The first eight, with the smaller C-4 missile.'],
  seawolf97: ['seawolf97', 'Seawolf', 'The two boats as designed, for hunting.'], sturgeon: ['sturgeon', 'Short hull', 'The first 28 boats.'], ssbn616: ['ssbn616', 'Lafayette', 'As built, with sixteen Polaris and later Poseidon.'], gato: ['wahoo42', 'Cut down, 1943', 'Fairwater cut away round the periscope shears, more light guns.'],
  u2a: ['u2iia', 'IIB', 'Three frames longer, with more fuel; the usual type.'], ub1: ['ub1', 'UB I', 'Tiny boats sent to the coast in pieces by rail.'], ub3: ['ub1', 'UB III', 'Seagoing at last, with five tubes and an 88 or 105 mm gun.'],
  hms_triton: ['hms_triton', 'First group', 'Ten tubes, all firing ahead, and a high blunt bow.'], hms_safari: ['hms_sturgeon', 'Third group', 'The wartime boats, longer again, many with a seventh tube aft.'], upholder: ['hms_undine', 'Second group', 'The wartime boats, most without the two outside tubes.'],
  guppy: ['guppy1', 'GUPPY IA', 'The cheaper refit of 1951: snorkel and better batteries of the old size.'], ara_santafe: ['guppy1', 'GUPPY II', 'All four diesels, snorkel and four big batteries.'],
  i153: ['i153', 'KD3', 'Eight tubes, two of them in the stern, and one low-angle gun.'], i176: ['i153', 'KD6', 'Longer and three knots faster, for work with the battle fleet.'], i16: ['i16', 'C1', 'Eight bow tubes, and clamps abaft the tower for a midget submarine.'],
  i19: ['i19', 'B1', 'Seaplane hangar and catapult ahead of the tower, big engines and high speed.'], i58: ['i19', 'B3', 'Smaller engines and more range; I-58 gave up her gun and aircraft for Kaiten.'], rm_scire: ['rm_medusa', 'Adua', 'The most numerous batch; Scirè herself carried three manned torpedoes in cylinders on deck.'],
  su_whiskey: ['su_whiskey', 'Torpedo boat', 'As built, 215 of them.'], su_zulu: ['su_zulu', 'Torpedo boat', 'As built, with ten tubes.'], su_golf: ['su_golf', 'Golf II', 'Rebuilt to fire a longer-ranged missile from under water.'], su_yankee: ['su_yankee', 'Yankee I', 'Sixteen tubes for the liquid-fuelled R-27.'], su_l3: ['su_l3', 'Series II', 'The first boats, with a bluff bow and weak engines.'],
  charlie: ['charlie', 'Charlie I', 'Eight short-ranged P-70 missiles that could be fired from under water.'], oscar2: ['oscar2', 'Oscar II', 'Ten metres longer, with quieter machinery and a towed array.'], su_sierra: ['su_sierra', 'Sierra I', 'Short rounded sail and a fat pod on the fin.'], akula: ['akula', 'Akula I', 'As first built, loud by the standard of the later ones.'],
  kilo: ['kilo', '877', 'The first type, with a six-bladed screw and torpedoes only.'], severodvinsk: ['severodvinsk', 'Yasen', 'The first boat, longer, with a sphere sonar filling the bow.'], sna_rubis: ['sna_rubis', 'As built', 'Short, with a flat-topped bow, and louder than was hoped.'], snle_redoutable: ['snle_redoutable', 'As built', 'Sixteen missiles with a single warhead and a low deck over them.'],
  ara_sanluis: ['ara_sanluis', '209/1200', 'The usual export size of the 1970s.'], thresher: ['thresher', 'Short hull', 'The first ten, with a very small sail.'],
  bluebell: ['bluebell', 'Original', 'Short forecastle and minesweeping gear.'], charlock43: ['bluebell', 'Modified', 'Long forecastle, more sheer and flare, Hedgehog.'],
  fletcher: ['fletcher', 'As in the war', 'Five 5-inch guns and ten torpedo tubes.'], fletcherdde: ['fletcher', 'DDE conversion', 'Rebuilt to hunt submarines, with Weapon Alfa in place of guns.'],
};
/** The flight or batch of a ship, if her class had several. */
export const batchOf = (c: ShipClass): Batch | undefined => c.batch ?? BATCHES[c.id];
/** All versions of the class in the game, the first one first; empty if there is only this one. */
export function family(c: ShipClass): ShipClass[] {
  const f = batchOf(c)?.[0]; if (!f) return []; const all = Object.values(SHIPS).filter((s) => batchOf(s)?.[0] === f);
  return all.length < 2 ? [] : all.sort((a, b) => +(b.id === f) - +(a.id === f) || batchOf(a)![1].localeCompare(batchOf(b)![1], undefined, { numeric: true }));
}
