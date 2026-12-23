import type { DepthCharge, Gun, Weapon } from './weapons.ts';
type G = Partial<Gun> & Pick<Gun, 'id' | 'name' | 'cal' | 'len' | 'mass' | 'v0' | 'maxElev' | 'maxRange' | 'rof' | 'barrels' | 'rounds' | 'size'>;
const heavy = (g: G): Gun => ({ kind: 'gun', train: g.cal > 250 ? 3 : 6, casing: false, ap: true, engage: g.maxRange * (g.cal > 250 ? 0.85 : 0.75), icon: g.barrels > 2 ? 'turret3' : 'turret2', armor: 250, ...g });
const small = (g: G): Gun => ({ kind: 'gun', train: 12, casing: true, ap: g.cal > 110, engage: g.maxRange * 0.72, icon: g.barrels > 1 ? 'dual' : 'single', armor: 5, ...g });
const torp = (id: string, name: string, tubes: number, speed: number, range: number, warhead: number, size: number, o: object = {}): Weapon => ({ kind: 'torp', id, name, speed, range, warhead, tubes, reload: 0, rounds: tubes, wake: true, icon: 'torp', size, train: size > 1 ? 10 : 0, engage: Math.min(range * 0.8, 6000), armor: 0, ...o });
export const WEAPONS_WW2B: Record<string, Weapon> = {
  us16_45: heavy({ id: 'us16_45', name: '16"/45 Mk 6 triple', cal: 406.4, len: 45, mass: 1225, v0: 701, maxElev: 45, maxRange: 33741, rof: 2, barrels: 3, train: 4, rounds: 390, size: 8.4, armor: 406 }),
  us8_55: heavy({ id: 'us8_55', name: '8"/55 Mk 12 triple', cal: 203.2, len: 55, mass: 152, v0: 762, maxElev: 41, maxRange: 27480, rof: 3.5, barrels: 3, rounds: 450, size: 5.6, armor: 203 }),
  us6_47: heavy({ id: 'us6_47', name: '6"/47 Mk 16 triple', cal: 152.4, len: 47, mass: 59, v0: 762, maxElev: 45, maxRange: 23880, rof: 9, barrels: 3, rounds: 600, size: 4.8, armor: 165, casing: true }),
  us5_25: small({ id: 'us5_25', name: '5"/25 Mk 11 single', cal: 127, len: 25, mass: 24.4, v0: 657, maxElev: 45, maxRange: 13260, rof: 15, barrels: 1, rounds: 400, size: 2, ap: false }),
  de28_54: heavy({ id: 'de28_54', name: '28 cm SK C/34 triple', cal: 283, len: 54.5, mass: 330, v0: 890, maxElev: 40, maxRange: 40930, rof: 3.5, barrels: 3, train: 7, casing: true, engage: 29000, rounds: 450, size: 7.2, armor: 360 }),
  de203_60: heavy({ id: 'de203_60', name: '20.3 cm SK C/34 twin', cal: 203, len: 60, mass: 122, v0: 925, maxElev: 37, maxRange: 33540, rof: 4, barrels: 2, train: 8, casing: true, engage: 22000, rounds: 280, size: 5, armor: 160 }),
  de15_48t: small({ id: 'de15_48t', name: '15 cm TbtsK C/36 twin', cal: 149.1, len: 48, mass: 45.3, v0: 835, maxElev: 45, maxRange: 21950, rof: 7, barrels: 2, train: 8, rounds: 240, size: 3.8, armor: 30 }),
  de15_48: small({ id: 'de15_48', name: '15 cm TbtsK C/36 single', cal: 149.1, len: 48, mass: 45.3, v0: 835, maxElev: 30, maxRange: 19400, rof: 7, barrels: 1, train: 10, rounds: 120, size: 2.7, armor: 10 }),
  uk6_50t: heavy({ id: 'uk6_50t', name: '6"/50 Mk XXIII triple', cal: 152.4, len: 50, mass: 50.8, v0: 841, maxElev: 45, maxRange: 23300, rof: 6, barrels: 3, casing: true, rounds: 600, size: 4.7, armor: 102 }),
  uk47_45: small({ id: 'uk47_45', name: '4.7"/45 QF Mk XII twin', cal: 119.4, len: 45, mass: 22.7, v0: 808, maxElev: 40, maxRange: 15520, rof: 12, barrels: 2, rounds: 500, size: 2.8 }),
  uk4_45s: small({ id: 'uk4_45s', name: '4"/45 BL Mk IX', cal: 101.6, len: 45, mass: 14.1, v0: 800, maxElev: 30, maxRange: 12660, rof: 10, barrels: 1, rounds: 100, size: 1.9, ap: false }),
  ukpom4: small({ id: 'ukpom4', name: '2 pdr pom-pom quadruple', cal: 40, len: 39, mass: 0.76, v0: 732, maxElev: 42, maxRange: 6220, rof: 115, barrels: 4, train: 25, engage: 3500, rounds: 7200, icon: 'aa', size: 1.8, armor: 0 }),
  ukpom1: small({ id: 'ukpom1', name: '2 pdr pom-pom single', cal: 40, len: 39, mass: 0.76, v0: 732, maxElev: 42, maxRange: 6220, rof: 115, barrels: 1, train: 25, engage: 3500, rounds: 1800, icon: 'aa', size: 1.2, armor: 0 }),
  jp36_45: heavy({ id: 'jp36_45', name: '36 cm/45 41st Year twin', cal: 355.6, len: 45, mass: 673.5, v0: 775, maxElev: 43, maxRange: 35450, rof: 2, barrels: 2, rounds: 200, size: 7, armor: 254 }),
  jp41_45: heavy({ id: 'jp41_45', name: '41 cm/45 3rd Year twin', cal: 410, len: 45, mass: 1020, v0: 780, maxElev: 43, maxRange: 38430, rof: 1.7, barrels: 2, rounds: 180, size: 7.8, armor: 460 }),
  jp20_50: heavy({ id: 'jp20_50', name: '20.3 cm/50 3rd Year No. 2 twin', cal: 203.2, len: 50, mass: 125.85, v0: 835, maxElev: 45, maxRange: 29400, rof: 4, barrels: 2, rounds: 240, size: 4.6, armor: 25 }),
  jp15_50c: small({ id: 'jp15_50c', name: '15 cm/50 41st Year casemate', cal: 152.4, len: 50, mass: 45.4, v0: 850, maxElev: 30, maxRange: 19500, rof: 5, barrels: 1, casing: false, rounds: 130, size: 2.6, armor: 100 }),
  jp14_50c: small({ id: 'jp14_50c', name: '14 cm/50 3rd Year casemate', cal: 140, len: 50, mass: 38, v0: 850, maxElev: 25, maxRange: 17400, rof: 6, barrels: 1, casing: false, rounds: 130, size: 2.5, armor: 25 }),
  t93q: torp('t93q', '61 cm Type 93 quadruple', 4, 48, 20000, 490, 2.5, { engage: 11000, reload: 1500, rounds: 8, train: 8 }),
  g7a3: torp('g7a3', 'G7a triple', 3, 44, 6000, 280, 1.9), g7a1: torp('g7a1', 'G7a bow tube', 1, 44, 6000, 280, 0.9, { rounds: 2, reload: 150, engage: 2800 }),
  ukt4: torp('ukt4', '21" Mk IX quadruple', 4, 41, 10050, 340, 2, { engage: 5500 }), ukt3: torp('ukt3', '21" Mk IX triple', 3, 41, 10050, 340, 1.9, { engage: 5500 }),
  hedgehog: { kind: 'dc', id: 'hedgehog', name: 'Hedgehog', charge: 16, sink: 7, tubes: 24, reload: 180, rounds: 144, throw: 0, fwd: 230, icon: 'dc', size: 1.5, train: 10, engage: 230, armor: 0 } as DepthCharge,
};
