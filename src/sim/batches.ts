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
  bluebell: ['bluebell', 'Original', 'Short forecastle and minesweeping gear.'], charlock43: ['bluebell', 'Modified', 'Long forecastle, more sheer and flare, Hedgehog.'],
  fletcher: ['fletcher', 'As in the war', 'Five 5-inch guns and ten torpedo tubes.'], fletcherdde: ['fletcher', 'DDE conversion', 'Rebuilt to hunt submarines, with Weapon Alfa in place of guns.'],
  // Asia
  kirishima: ['hiei14', '1942, rebuilt', 'Eight metres longer, two funnels, a pagoda mast and 30 knots: a fast battleship.'], fuso: ['yamashiro17', '1939, rebuilt', 'One funnel, bulges, a longer stern and a forty-metre pagoda bridge.'],
  ise44: ['ise18', '1944, hybrid carrier', 'Hangar and flying-off deck for seaplane bombers in place of the two after turrets.'], nagato: ['nagato20', '1944, rebuilt', 'One funnel, bulges, a massive pagoda and close to a hundred 25 mm guns.'],
  mogami: ['mikuma38', '1940, 8-inch guns', 'Ten 8-inch guns in twin turrets put into the old barbettes.'], atago: ['atago', '1942', 'Ten 8-inch guns, eight 5-inch high-angle guns and the largest cruiser bridge in the fleet.'], myoko: ['nachi29', '1941, rebuilt', 'Bulged, with twin 5-inch high-angle guns, trainable tubes for sixteen torpedoes and two catapults.'],
  furutaka: ['kako26', '1941, rebuilt', 'The six single guns replaced by three twin turrets, with a catapult and trainable tubes.'], kitakami: ['oi22', '1941, torpedo cruiser', 'Forty torpedo tubes in ten mounts on decks built out over the sides.'], nagara: ['kinu26', '1943', 'Catapult, tripod mainmast, a twin 5-inch high-angle mount and radar.'],
  fubuki: ['fubuki28', 'Group II, 1943', 'Guns that elevate to 75 degrees and a larger, closed bridge.'], yukikaze: ['yukikaze', '1942', 'As built: six 5-inch guns and eight tubes with reloads.'], akizuki: ['akizuki', '1944', 'The first group, with curved lines and quadruple tubes amidships.'], matsu: ['matsu', 'Matsu group', 'The first ships, with a rounded forecastle edge and a finer stern.'],
  shimushu: ['shimushu', 'Type A', 'The first four, built like small sloops with much curved plating.'], mikura: ['shimushu', 'Type B', 'High-angle guns and up to 120 depth charges.'], ukuru: ['shimushu', 'Improved Type B', 'All straight lines, welded in sections in four months.'], kaibokan2: ['kaibokan1', 'Type D', 'One merchant turbine for want of diesels: a knot faster and two thousand miles shorter in range, with a funnel close behind the bridge.'],
  luda: ['luda', 'Luda I', 'Two twin 130 mm mounts and six large missiles of the Styx family, with no helicopter.'], jianghu: ['jianghu', 'Jianghu I', 'The first and largest group, with two single 100 mm guns.'], xuzhou: ['xuzhou', 'First group', 'Seven-barrelled Type 730 guns beside the hangar and hull sonar only.'], kunming: ['kunming', 'Type 052D', 'The first ships, 157 metres long, with a flight deck for the small Z-9.'],
  liaoning: ['liaoning', 'Type 001', 'The unfinished Soviet Varyag, completed at Dalian.'], izumo15: ['izumo15', '2015, as built', 'A helicopter carrier with the port corner of the bow cut away.'],
  cheonan: ['pohang84', 'Anti-submarine flight', 'Later ships: a second 76 mm gun, 40 mm guns, torpedoes and depth charges, and Harpoon on some.'], incheon: ['incheon', 'FFX Batch I', 'Turning radar, a RAM launcher before the bridge and gas turbines for speed.'], daegu: ['incheon', 'FFX Batch II', 'Sixteen vertical cells and quiet electric drive with one large gas turbine.'],
  dingyuan: ['dingyuan', 'As built', 'Chinese, with a 15 cm gun in a small turret at each end.'],
  yamato: ['yamato41', '1944', 'The two wing turrets gone for twelve more 5-inch guns, and close to a hundred 25 mm guns behind shields.'],
};
/** The flight or batch of a ship, if her class had several. */
export const batchOf = (c: ShipClass): Batch | undefined => c.batch ?? BATCHES[c.id];
/** All versions of the class in the game, the first one first; empty if there is only this one. */
export function family(c: ShipClass): ShipClass[] {
  const f = batchOf(c)?.[0]; if (!f) return []; const all = Object.values(SHIPS).filter((s) => batchOf(s)?.[0] === f);
  return all.length < 2 ? [] : all.sort((a, b) => +(b.id === f) - +(a.id === f) || batchOf(a)![1].localeCompare(batchOf(b)![1], undefined, { numeric: true }));
}
