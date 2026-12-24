import { WEAPONS } from './weapons.ts';
import type { Gun, Weapon } from './weapons.ts';

/* Mounts of the ironclad and pre-dreadnought years, and a few odd ones, for ships built from plans.
   Same id rule as weapons_more.ts: nation, bore, length, then t twin, c in the ship's side. */
type G = Partial<Gun> & Pick<Gun, 'cal' | 'len' | 'mass' | 'v0' | 'maxElev' | 'maxRange' | 'rof' | 'barrels' | 'rounds' | 'size'>;
const W: Record<string, Weapon> = {};
const gun = (id: string, name: string, g: G) => { W[id] = { kind: 'gun', id, name, train: g.cal > 200 ? 3 : g.cal > 100 ? 7 : 15, casing: g.cal < 130, ap: g.cal > 70, engage: Math.round(g.maxRange * 0.65), icon: g.barrels > 1 ? (g.cal > 200 ? 'turret2' : 'dual') : 'single', armor: 0, ...g } as Weapon; };
const like = (id: string, of: string, o: Partial<Weapon>) => { W[id] = { ...WEAPONS[of], ...o, id } as Weapon; };
gun('uk12_35t', '12"/35 Mk VIII twin', { cal: 305, len: 35, mass: 386, v0: 721, maxElev: 13, maxRange: 12000, rof: 0.7, barrels: 2, rounds: 160, size: 5.6, armor: 254 });
gun('uk12_40t', '12"/40 Elswick twin', { cal: 305, len: 40, mass: 386, v0: 732, maxElev: 14, maxRange: 13700, rof: 0.75, barrels: 2, rounds: 160, size: 5.8, armor: 254 });
gun('uk6_40', '6"/40 QF single', { cal: 152.4, len: 40, mass: 45.4, v0: 671, maxElev: 15, maxRange: 9140, rof: 5, barrels: 1, rounds: 200, size: 2.3 });
gun('uk6_40c', '6"/40 QF casemate', { cal: 152.4, len: 40, mass: 45.4, v0: 671, maxElev: 14, maxRange: 9140, rof: 5, barrels: 1, rounds: 200, size: 2.5, armor: 152 });
gun('uk47mm', '3 pdr/40 Hotchkiss', { cal: 47, len: 40, mass: 1.5, v0: 610, maxElev: 25, maxRange: 4600, rof: 20, barrels: 1, rounds: 300, size: 0.9 });
gun('uk68c', '68 pdr smooth-bore, broadside', { cal: 206, len: 15, mass: 30.8, v0: 481, maxElev: 12, maxRange: 2900, rof: 1, barrels: 1, rounds: 100, size: 2, armor: 114, ap: false, train: 2 });
gun('uk110c', '110 pdr Armstrong breech-loader, broadside', { cal: 178, len: 14, mass: 49, v0: 350, maxElev: 12, maxRange: 3600, rof: 0.7, barrels: 1, rounds: 100, size: 2, armor: 114, ap: false, train: 2 });
gun('uk14_45o', '14"/45 Mk I twin', { cal: 355.6, len: 45, mass: 719, v0: 764, maxElev: 20, maxRange: 22300, rof: 2, barrels: 2, rounds: 180, size: 7, armor: 254 });
gun('us10_30t', '10"/30 Mk 1 twin', { cal: 254, len: 30, mass: 231, v0: 610, maxElev: 13, maxRange: 9000, rof: 0.4, barrels: 2, rounds: 90, size: 4.8, armor: 203 });
gun('us6_30', '6"/30 Mk 3 single', { cal: 152.4, len: 30, mass: 47.6, v0: 594, maxElev: 12, maxRange: 7800, rof: 1.5, barrels: 1, rounds: 120, size: 2.2 });
gun('us57_45', '6 pdr/45 Hotchkiss', { cal: 57, len: 45, mass: 2.7, v0: 683, maxElev: 20, maxRange: 5500, rof: 20, barrels: 1, rounds: 300, size: 1 });
gun('ru12_40t', '12"/40 Obukhov twin', { cal: 305, len: 40, mass: 331.7, v0: 792, maxElev: 15, maxRange: 14600, rof: 0.7, barrels: 2, rounds: 120, size: 5.6, armor: 254 });
gun('ru6_45t', '6"/45 Canet twin', { cal: 152.4, len: 45, mass: 41.4, v0: 792, maxElev: 15, maxRange: 11500, rof: 3, barrels: 2, rounds: 360, size: 3, armor: 152 });
gun('ru6_45', '6"/45 Canet single', { cal: 152.4, len: 45, mass: 41.4, v0: 792, maxElev: 20, maxRange: 11500, rof: 4, barrels: 1, rounds: 200, size: 2.4 });
gun('ru120_50c', '120 mm/50 Vickers casemate', { cal: 120, len: 50, mass: 29, v0: 792, maxElev: 20, maxRange: 13700, rof: 7, barrels: 1, rounds: 250, size: 2.3, armor: 127 });
gun('ru75_50', '75 mm/50 Canet single', { cal: 75, len: 50, mass: 4.9, v0: 823, maxElev: 20, maxRange: 7900, rof: 12, barrels: 1, rounds: 300, size: 1.5 });
gun('ru75_50c', '75 mm/50 Canet in a gunport', { cal: 75, len: 50, mass: 4.9, v0: 823, maxElev: 15, maxRange: 7000, rof: 12, barrels: 1, rounds: 300, size: 1.5 });
gun('se152_50', '152 mm/50 Bofors 1912 single', { cal: 152, len: 50, mass: 45.4, v0: 850, maxElev: 15, maxRange: 13000, rof: 6, barrels: 1, rounds: 150, size: 2.6, armor: 125 });
gun('se152_50t', '152 mm/50 Bofors 1912 twin', { cal: 152, len: 50, mass: 45.4, v0: 850, maxElev: 15, maxRange: 13000, rof: 6, barrels: 2, rounds: 300, size: 3.8, armor: 125 });
gun('nl15_50', '15 cm/50 Bofors 1933 single', { cal: 149.1, len: 50, mass: 46.7, v0: 900, maxElev: 45, maxRange: 25500, rof: 6, barrels: 1, rounds: 150, size: 2.7, armor: 25 });
like('uk18t', 'uk18b', { name: '18" submerged tube', range: 1500, speed: 28, warhead: 90, tubes: 1, rounds: 3, engage: 900 } as Partial<Weapon>);
like('it533q', 'it533tr', { name: '533 mm quadruple tubes', tubes: 4 } as Partial<Weapon>);
like('t93q5', 't93q', { name: '61 cm Type 93 quintuple', tubes: 5, rounds: 5, size: 2.7 } as Partial<Weapon>);
like('jp12_45t', 'jp12_45h', { name: '12 cm/45 10th Year high-angle twin', barrels: 2, rounds: 400, size: 2.6, icon: 'dual' } as Partial<Weapon>);
like('jpmine', 'minekb', { name: 'Type 93 contact mine', charge: 100, rounds: 12 } as Partial<Weapon>);
for (const [id, w] of Object.entries(W)) WEAPONS[id] = w;
