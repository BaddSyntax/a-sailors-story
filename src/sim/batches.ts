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
  krivak: ['krivak', 'Krivak I', 'The first: twin 76 mm guns aft and Rastrub missiles on the bow.'], grisha: ['grisha', 'Grisha I', 'As built for the navy, with one twin 57 mm gun aft and Osa missiles on the bow.'],
  nanuchka: ['nanuchka', 'Nanuchka I', 'Twin 57 mm gun aft, the radar dome low behind the bridge.'], petya: ['petya', 'Petya I', 'One bank of torpedo tubes, and rocket launchers beside the bridge and aft.'], mirka: ['mirka', 'Mirka I', 'One bank of torpedo tubes, with rocket launchers forward and aft.'],
  tarantul: ['tarantul1', 'Tarantul III', 'Four supersonic Moskit in place of the Styx.'], osa: ['osa1', 'Osa II', 'Round tubes for the improved P-15M with folding wings, and stronger diesels.'],
  kashin: ['kashin', 'As built', 'Two twin Volna launchers, four turbine funnels, no missiles against ships.'], kronstadt: ['kresta1', 'Kresta II', 'Turned against submarines: Rastrub missiles in the same places, the Shtorm system and a three-dimensional radar.'],
  kotlin: ['kotlin', 'As built', 'Gun and torpedo destroyer: four 130 mm, sixteen 45 mm and ten tubes.'], kildin: ['kildin', 'As built', 'One great rail aft for the KSShch missile.'], kanin: ['krupnyy', 'Kanin, 57A', 'Rebuilt with Volna against aircraft aft, twelve homing torpedoes and a helicopter deck; the anti-ship missiles went ashore.'], skoryy: ['skoryy', 'As built', 'Two banks of tubes, an old 85 mm turret and light flak.'],
  kirov: ['kirov', 'Kirov', 'The first: two single 100 mm guns, Osa launchers, eight Gatlings and a reloading launcher for Metel missiles on the bow.'], sverdlov: ['sverdlov', 'As built', 'Gun cruiser: twelve 152 mm in four turrets.'],
  polnocny: ['polnocnya', 'Polnocny B', 'Two gun mounts, a longer house and stronger bow doors.'],
  udaloy: ['udaloy', 'Udaloy I', 'Submarine hunter with eight Rastrub missiles and two helicopters.'], sovremennyy: ['sovremennyy', '956', 'As designed, with the first Moskit in short tubes.'],
};
/** The flight or batch of a ship, if her class had several. */
export const batchOf = (c: ShipClass): Batch | undefined => c.batch ?? BATCHES[c.id];
/** All versions of the class in the game, the first one first; empty if there is only this one. */
export function family(c: ShipClass): ShipClass[] {
  const f = batchOf(c)?.[0]; if (!f) return []; const all = Object.values(SHIPS).filter((s) => batchOf(s)?.[0] === f);
  return all.length < 2 ? [] : all.sort((a, b) => +(b.id === f) - +(a.id === f) || batchOf(a)![1].localeCompare(batchOf(b)![1], undefined, { numeric: true }));
}
