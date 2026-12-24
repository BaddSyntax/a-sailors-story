import type { Missile, Torpedo, Weapon } from './weapons.ts';
import type { Gun } from './weapons.ts';

type G = Partial<Gun> & Pick<Gun, 'id' | 'name' | 'cal' | 'len' | 'mass' | 'v0' | 'maxElev' | 'maxRange' | 'rof' | 'barrels' | 'rounds' | 'size'>;
const gun = (g: G): Gun => ({ kind: 'gun', train: 40, casing: true, ap: false, engage: g.maxRange * 0.65, icon: g.barrels > 1 ? 'dual' : 'single', armor: 4, ...g });
type M = Partial<Missile> & Pick<Missile, 'id' | 'name' | 'role' | 'speed' | 'range' | 'warhead'>;
const msl = (m: M): Missile => ({ kind: 'msl', min: 1500, alt: 15, term: 5, seek: 12000, tubes: 8, reload: 0, gap: 3, rounds: 8, launcher: 'box', pk: 0.7, ceil: 0, channels: 0, rcs: 0.1, train: 0, icon: 'ssm', size: 2, engage: m.range * 0.9, armor: 0, len: 5, dia: 0.34, ...m });
const torp = (t: Omit<Torpedo, 'kind' | 'icon' | 'armor' | 'train' | 'size' | 'wake'> & Partial<Torpedo>): Torpedo => ({ kind: 'torp', icon: 'torp', armor: 0, train: 0, size: 0.4, wake: false, ...t });
const SM2 = { role: 'sam' as const, speed: 1100, range: 120000, min: 3000, warhead: 62, ceil: 24000, gap: 1.2, launcher: 'vls' as const, icon: 'sam', pk: 0.72, len: 4.7, dia: 0.34 };
const HOMING = { homing: 'active' as const, acq: 1500, asw: true };
export const WEAPONS_CW: Record<string, Weapon> = {
  uk45_55: gun({ id: 'uk45_55', name: '4.5"/55 Mk 8', cal: 114, len: 55, mass: 21, v0: 869, maxElev: 45, maxRange: 22000, rof: 25, barrels: 1, rounds: 300, size: 2.5 }),
  uk45_45: gun({ id: 'uk45_45', name: '4.5"/45 Mk III twin', cal: 114, len: 45, mass: 24.95, v0: 746, maxElev: 45, maxRange: 18970, rof: 12, barrels: 2, rounds: 800, size: 3 }),
  uk30: gun({ id: 'uk30', name: '30 mm Oerlikon twin', cal: 30, len: 75, mass: 0.36, v0: 1080, maxElev: 40, maxRange: 9000, rof: 650, barrels: 2, train: 80, engage: 2500, rounds: 2000, icon: 'aa', size: 1.3, armor: 0 }),
  ru76t: gun({ id: 'ru76t', name: '76 mm AK-726 twin', cal: 76.2, len: 59, mass: 5.9, v0: 902, maxElev: 45, maxRange: 15700, rof: 45, barrels: 2, rounds: 800, size: 2.6 }),
  ru76_59: gun({ id: 'ru76_59', name: '76 mm AK-176', cal: 76.2, len: 59, mass: 5.9, v0: 980, maxElev: 45, maxRange: 15600, rof: 120, barrels: 1, rounds: 316, size: 2.1 }),
  ru30t: gun({ id: 'ru30t', name: '30 mm AK-230 twin', cal: 30, len: 63, mass: 0.36, v0: 1050, maxElev: 35, maxRange: 6700, rof: 1000, barrels: 2, train: 70, engage: 2500, rounds: 1000, icon: 'aa', size: 1.4, armor: 0 }),

  sm2vls: msl({ ...SM2, id: 'sm2vls', name: 'Standard SM-2MR, Mk 41 cells', tubes: 45, rounds: 45, size: 4, channels: 8 }), sm2b: msl({ ...SM2, id: 'sm2b', name: 'Standard SM-2MR, Mk 41 cells', tubes: 21, rounds: 21, size: 3, channels: 4 }),
  tasm16: msl({ id: 'tasm16', name: 'Tomahawk, Mk 41 cells', role: 'ssm', speed: 245, range: 460000, warhead: 454, alt: 20, term: 5, seek: 22000, tubes: 16, rounds: 16, launcher: 'vls', size: 0.5, len: 6.2, dia: 0.52, gap: 4, nuke: 200 }),
  vlasroc8: msl({ id: 'vlasroc8', name: 'ASROC, Mk 41 cells', role: 'asw', speed: 300, range: 12000, min: 1000, warhead: 44, alt: 900, term: 300, tubes: 8, rounds: 8, launcher: 'vls', size: 0.5, icon: 'asw', payload: 'mk46air', gap: 4, len: 4.9 }),
  sm1mr: msl({ id: 'sm1mr', name: 'Standard SM-1MR, Mk 13 launcher', role: 'sam', speed: 830, range: 38000, min: 2500, warhead: 62, ceil: 18000, tubes: 1, rounds: 36, reload: 8, gap: 8, launcher: 'arm', train: 60, size: 2.6, icon: 'sam', channels: 2, pk: 0.6, len: 4.5, dia: 0.34 }),
  harpoon13: msl({ id: 'harpoon13', name: 'RGM-84 Harpoon, Mk 13 launcher', role: 'ssm', speed: 285, range: 124000, warhead: 222, alt: 25, term: 3, tubes: 1, rounds: 4, reload: 22, launcher: 'arm', train: 60, size: 0.6, len: 4.6 }),
  seadart: msl({ id: 'seadart', name: 'Sea Dart, GWS 30', role: 'sam', speed: 1000, range: 65000, min: 4500, warhead: 11, ceil: 18000, tubes: 2, rounds: 22, reload: 18, gap: 2, launcher: 'arm', train: 40, size: 2.8, icon: 'sam', channels: 2, pk: 0.58, len: 4.4, dia: 0.42 }),
  seawolf: msl({ id: 'seawolf', name: 'Sea Wolf, GWS 25', role: 'sam', speed: 680, range: 6000, min: 700, warhead: 14, ceil: 3000, tubes: 6, rounds: 18, reload: 180, gap: 1.5, launcher: 'arm', train: 80, size: 2.3, icon: 'sam', channels: 1, pk: 0.78, len: 1.9, dia: 0.18 }),
  exocet: msl({ id: 'exocet', name: 'MM38 Exocet', role: 'ssm', speed: 310, range: 42000, warhead: 165, alt: 10, term: 3, seek: 12000, tubes: 2, rounds: 2, size: 2.2, len: 5.2, dia: 0.35 }),
  bazalt: msl({ id: 'bazalt', name: 'P-500 Bazalt (SS-N-12)', role: 'ssm', speed: 850, slow: 600, range: 550000, warhead: 1000, alt: 5000, term: 40, seek: 40000, tubes: 2, rounds: 2, size: 3.6, len: 11.7, dia: 0.88, rcs: 1.2, gap: 4, nuke: 350 }),
  ssn2c: msl({ id: 'ssn2c', name: 'P-15M Termit (SS-N-2C)', role: 'ssm', speed: 310, range: 80000, min: 5000, warhead: 513, alt: 35, term: 10, seek: 11000, tubes: 1, rounds: 1, size: 2.2, len: 6.5, dia: 0.78, rcs: 0.8, gap: 3 }),
  ssn22p: msl({ id: 'ssn22p', name: 'P-80 Moskit (SS-N-22), twin', role: 'ssm', speed: 760, range: 100000, warhead: 300, alt: 20, term: 7, seek: 14000, tubes: 2, rounds: 2, size: 2.6, len: 9.4, dia: 0.8, rcs: 1, gap: 3, nuke: 120 }),
  san6s: msl({ id: 'san6s', name: 'S-300F Fort (SA-N-6)', role: 'sam', speed: 1500, range: 75000, min: 5000, warhead: 130, ceil: 25000, tubes: 64, rounds: 64, gap: 3, launcher: 'vls', size: 5, icon: 'sam', channels: 6, pk: 0.7, len: 7.3, dia: 0.5 }),
  san3: msl({ id: 'san3', name: 'Shtorm (SA-N-3)', role: 'sam', speed: 750, range: 50000, min: 3500, warhead: 120, ceil: 22000, tubes: 2, rounds: 36, reload: 45, gap: 3, launcher: 'arm', train: 30, size: 3.4, icon: 'sam', channels: 1, pk: 0.5, len: 6.1, dia: 0.6 }),
  ssn16: msl({ id: 'ssn16', burn: true, name: 'Vodopad (SS-N-16)', role: 'asw', speed: 290, range: 50000, min: 6000, warhead: 100, alt: 500, term: 150, tubes: 2, rounds: 4, reload: 240, launcher: 'tube', size: 0.4, icon: 'asw', payload: 'ut40air', gap: 8, len: 8.2, dia: 0.53, rcs: 0.5, nuke: 10 }),

  seaeagle: msl({ id: 'seaeagle', name: 'Sea Eagle', role: 'ssm', speed: 290, range: 110000, warhead: 230, alt: 15, term: 3, seek: 20000, len: 4.1, dia: 0.4 }),
  kh23: msl({ id: 'kh23', name: 'Kh-23 (AS-7 Kerry)', role: 'ssm', speed: 600, range: 10000, min: 1500, warhead: 111, alt: 600, term: 60, seek: 9000, len: 3.6, dia: 0.28 }),
  r60: msl({ id: 'r60', name: 'R-60 (AA-8 Aphid)', role: 'aam', speed: 850, range: 7000, min: 400, warhead: 3, ceil: 18000, pk: 0.55, len: 2.1, dia: 0.12 }),
  mk12air: torp({ id: 'mk12air', name: '18" Mk XII aerial torpedo', speed: 40, range: 1400, warhead: 176, tubes: 1, reload: 0, rounds: 1, engage: 1100, wake: true }),

  tigerfish: torp({ id: 'tigerfish', name: 'Mk 24 Tigerfish', speed: 35, range: 29000, warhead: 134, tubes: 5, reload: 300, rounds: 20, engage: 16000, homing: 'active', acq: 2000, asw: true }),
  test71: torp({ id: 'test71', name: 'TEST-71 wire-guided torpedo', speed: 40, range: 20000, warhead: 205, tubes: 3, reload: 240, rounds: 10, engage: 13000, homing: 'active', acq: 1800, asw: true }),
  ru5365k: torp({ id: 'ru5365k', name: '53-65KE wake-homing torpedo', speed: 45, range: 19000, warhead: 300, tubes: 3, reload: 240, rounds: 8, engage: 12000, homing: 'wake', acq: 1200 }),
  stingray: torp({ id: 'stingray', name: 'Mk 46 torpedo, STWS tubes', speed: 45, range: 11000, warhead: 44, tubes: 3, reload: 0, rounds: 6, engage: 8000, size: 1.4, train: 15, ...HOMING }),
  ru65: torp({ id: 'ru65', name: '65-76 heavy torpedo', speed: 50, range: 50000, warhead: 557, tubes: 2, reload: 420, rounds: 8, engage: 22000, homing: 'wake', acq: 1500 }),
};
