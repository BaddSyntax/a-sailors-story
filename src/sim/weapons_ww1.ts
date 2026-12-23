import type { Gun, Weapon } from './weapons.ts';
type G = Partial<Gun> & Pick<Gun, 'id' | 'name' | 'cal' | 'len' | 'mass' | 'v0' | 'maxElev' | 'maxRange' | 'rof' | 'barrels' | 'rounds' | 'size'>;
const heavy = (g: G): Gun => ({ kind: 'gun', train: 3, casing: false, ap: true, engage: g.maxRange * 0.9, icon: g.barrels > 2 ? 'turret3' : 'turret2', armor: 250, ...g });
const small = (g: G): Gun => ({ kind: 'gun', train: 10, casing: g.cal < 130, ap: g.cal > 110, engage: g.maxRange * 0.72, icon: 'single', armor: 8, ...g });
const torp = (id: string, name: string, tubes: number, speed: number, range: number, warhead: number, size: number, rounds = tubes): Weapon => ({ kind: 'torp', id, name, speed, range, warhead, tubes, reload: rounds > tubes ? 600 : 0, rounds, wake: true, icon: 'torp', size, train: size > 1 ? 9 : 0, engage: Math.min(range * 0.8, 5500), armor: 0 });
export const WEAPONS_WW1: Record<string, Weapon> = {
  uk12_45: heavy({ id: 'uk12_45', name: '12"/45 Mk X twin', cal: 304.8, len: 45, mass: 386, v0: 831, maxElev: 13.5, maxRange: 15040, rof: 1.5, barrels: 2, rounds: 160, size: 6.6, armor: 279 }),
  uk135_45: heavy({ id: 'uk135_45', name: '13.5"/45 Mk V twin', cal: 342.9, len: 45, mass: 635, v0: 759, maxElev: 20, maxRange: 21780, rof: 1.6, barrels: 2, rounds: 200, size: 7, armor: 279 }),
  de305_50: heavy({ id: 'de305_50', name: '30.5 cm SK L/50 twin', cal: 305, len: 50, mass: 405, v0: 855, maxElev: 16, maxRange: 20400, rof: 2, barrels: 2, rounds: 180, size: 6.8, armor: 300 }),
  de28_50: heavy({ id: 'de28_50', name: '28 cm SK L/50 twin', cal: 283, len: 50, mass: 302, v0: 880, maxElev: 16, maxRange: 19100, rof: 2.5, barrels: 2, rounds: 174, size: 6.5, armor: 250 }),
  de15_45: small({ id: 'de15_45', name: '15 cm SK L/45', cal: 149.1, len: 45, mass: 45.3, v0: 835, maxElev: 27, maxRange: 16800, rof: 5, barrels: 1, rounds: 150, size: 2.6 }),
  de15_45c: small({ id: 'de15_45c', name: '15 cm SK L/45 casemate', cal: 149.1, len: 45, mass: 45.3, v0: 835, maxElev: 19, maxRange: 14900, rof: 5, barrels: 1, rounds: 160, size: 2.6, armor: 150 }),
  uk6_45: small({ id: 'uk6_45', name: '6"/45 BL Mk XII', cal: 152.4, len: 45, mass: 45.4, v0: 853, maxElev: 15, maxRange: 12340, rof: 6, barrels: 1, rounds: 150, size: 2.6 }),
  uk6_45c: small({ id: 'uk6_45c', name: '6"/45 BL Mk VII casemate', cal: 152.4, len: 45, mass: 45.4, v0: 773, maxElev: 14, maxRange: 11200, rof: 6, barrels: 1, rounds: 130, size: 2.6, armor: 152 }),
  uk4_50: small({ id: 'uk4_50', name: '4"/50 BL Mk VII', cal: 101.6, len: 50, mass: 14.1, v0: 873, maxElev: 15, maxRange: 10610, rof: 8, barrels: 1, rounds: 150, size: 2 }),
  uk4_40: small({ id: 'uk4_40', name: '4"/40 QF Mk IV', cal: 101.6, len: 40, mass: 14.1, v0: 722, maxElev: 20, maxRange: 9330, rof: 12, barrels: 1, rounds: 120, size: 1.9, armor: 0 }),
  uk12pdr: small({ id: 'uk12pdr', name: '12 pdr/50 QF Mk I', cal: 76.2, len: 50, mass: 5.67, v0: 792, maxElev: 20, maxRange: 8500, rof: 15, barrels: 1, rounds: 200, size: 1.4, armor: 0 }),
  de88tb: small({ id: 'de88tb', name: '8.8 cm SK L/45', cal: 88, len: 45, mass: 10, v0: 650, maxElev: 25, maxRange: 10694, rof: 15, barrels: 1, rounds: 150, size: 1.5, armor: 0 }),
  ukt2: torp('ukt2', '21" Mk II twin', 2, 45, 4115, 234, 1.8), ukt1b: torp('ukt1b', '21" submerged tube', 1, 45, 4115, 234, 0.4, 5),
  det2: torp('det2', '50 cm G7 twin', 2, 37, 4000, 195, 1.8), det1: torp('det1', '50 cm G7 single', 1, 37, 4000, 195, 1.2, 2), det1b: torp('det1b', '50 cm submerged tube', 1, 37, 4000, 195, 0.4, 4),
};
