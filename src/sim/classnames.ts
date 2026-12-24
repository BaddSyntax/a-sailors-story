import type { ShipClass } from './shipdef.ts';

/** What the class is usually called, where that is not simply the start of `cls`. */
const TITLE: Record<string, string> = {
  rogov: 'Ivan Rogov', ropucha: 'Ropucha I', alligator: 'Alligator',
  iowa84: 'Iowa (1980s refit)', montana84: 'Montana (1980s refit)', h44: 'H-44 study', tirpitz: 'Bismarck (Tirpitz, 1944)', warspite: 'Queen Elizabeth (rebuilt)', barham: 'Queen Elizabeth (1916)', gneisenau14: 'Scharnhorst (1906)', preble: 'Arleigh Burke Flight IIA', arleighburke: 'Arleigh Burke Flight I',
  typeVII: 'Type VIIC', pt109: 'Elco 80-foot PT', liberty: 'Liberty', toamaru: 'Kawasaki tanker', longbeach: 'Long Beach', kirov: 'Kirov', sovremennyy: 'Sovremennyy', udaloy: 'Udaloy', charlie: 'Charlie I', alfa: 'Alfa', nanuchka: 'Nanuchka I', z39: 'Type 1936A',
  exeter: 'Type 42', broadsword: 'Type 22', slava: 'Slava', kara: 'Kara', krivak: 'Krivak', osa: 'Osa II', tarantul: 'Tarantul III', victor3: 'Victor III', akula: 'Akula', kilo: 'Kilo', kiev: 'Kiev', v29: 'V 25', u35: 'Type U 31', typeXXI: 'Type XXI', i19: 'Type B1',
  kashin: 'Kashin', kronstadt: 'Kresta II', grisha: 'Grisha', foxtrot: 'Foxtrot', oscar2: 'Oscar II', neustrashimy: 'Neustrashimyy', daring: 'Type 45', gorshkov: 'Admiral Gorshkov', nanchang: 'Type 055', type212: 'Type 212A', severodvinsk: 'Yasen',
};
/** Name of the class, without the word "class": "Oliver Hazard Perry", "Type 42". */
export const className = (c: ShipClass) => TITLE[c.id] ?? c.cls.replace(/ class\b.*$/, '');
