import type { DepthCharge, Gun, Missile, Torpedo, Weapon } from './weapons.ts';

const gun = (g: Omit<Gun, 'kind'>): Gun => ({ kind: 'gun', ...g });
type M = Partial<Missile> & Pick<Missile, 'id' | 'name' | 'role' | 'speed' | 'range' | 'warhead'>;
const msl = (m: M): Missile => ({ kind: 'msl', min: 1500, alt: 15, term: 5, seek: 12000, tubes: 8, reload: 0, gap: 3, rounds: 8, launcher: 'box', pk: 0.7, ceil: 0, channels: 0, rcs: 0.1, train: 0, icon: 'ssm', size: 2, engage: m.range * 0.9, armor: 0, len: 5, dia: 0.34, ...m });
const torp = (t: Omit<Torpedo, 'kind' | 'icon' | 'armor' | 'train' | 'size' | 'wake'> & Partial<Torpedo>): Torpedo => ({ kind: 'torp', icon: 'torp', armor: 0, train: 0, size: 0.4, wake: false, ...t });

const mk46 = { speed: 45, range: 11000, warhead: 44, homing: 'active' as const, acq: 1500, asw: true };

export const MODERN: Record<string, Weapon> = {
  // ---- Guns
  us5_54: gun({ id: 'us5_54', name: '5"/54 Mk 45', cal: 127, len: 54, mass: 31.8, v0: 808, maxElev: 47, maxRange: 23700, rof: 20, barrels: 1, train: 30, casing: true, ap: false, engage: 18000, rounds: 600, icon: 'single', size: 2.4, armor: 5 }),
  us76_62: gun({ id: 'us76_62', name: '76 mm Mk 75', cal: 76, len: 62, mass: 6.3, v0: 925, maxElev: 45, maxRange: 18400, rof: 85, barrels: 1, train: 60, casing: true, ap: false, engage: 12000, rounds: 400, icon: 'single', size: 2.2, armor: 4 }),
  ru130_70: gun({ id: 'ru130_70', name: '130 mm AK-130 twin', cal: 130, len: 70, mass: 33.4, v0: 850, maxElev: 45, maxRange: 23000, rof: 40, barrels: 2, train: 25, casing: true, ap: false, engage: 18000, rounds: 440, icon: 'dual', size: 3.2, armor: 8 }),
  ru100_59: gun({ id: 'ru100_59', name: '100 mm AK-100', cal: 100, len: 59, mass: 15.6, v0: 880, maxElev: 45, maxRange: 21500, rof: 60, barrels: 1, train: 35, casing: true, ap: false, engage: 14000, rounds: 600, icon: 'single', size: 2.4, armor: 5 }),
  ru57t: gun({ id: 'ru57t', name: '57 mm AK-725 twin', cal: 57, len: 75, mass: 2.8, v0: 1020, maxElev: 45, maxRange: 12700, rof: 100, barrels: 2, train: 35, casing: true, ap: false, engage: 7000, rounds: 1100, icon: 'aa', size: 2, armor: 4 }),
  phalanx: gun({ id: 'phalanx', name: '20 mm Phalanx CIWS', cal: 20, len: 76, mass: 0.1, v0: 1030, maxElev: 30, maxRange: 5500, rof: 3000, barrels: 1, train: 100, casing: true, ap: false, engage: 1500, rounds: 6000, icon: 'aa', size: 1.1, armor: 0 }),
  ak630: gun({ id: 'ak630', name: '30 mm AK-630 CIWS', cal: 30, len: 54, mass: 0.39, v0: 900, maxElev: 35, maxRange: 8100, rof: 4500, barrels: 1, train: 70, casing: true, ap: false, engage: 3000, rounds: 8000, icon: 'aa', size: 1.1, armor: 0 }),

  // ---- Surface-to-surface missiles
  harpoon: msl({ id: 'harpoon', name: 'RGM-84 Harpoon', role: 'ssm', speed: 285, range: 124000, warhead: 222, alt: 25, term: 3, tubes: 4, rounds: 4, size: 2, len: 4.6 }),
  tasm: msl({ id: 'tasm', name: 'Tomahawk (anti-ship)', role: 'ssm', speed: 245, range: 460000, warhead: 454, alt: 20, term: 5, seek: 22000, tubes: 4, rounds: 4, size: 2.4, len: 6.2, dia: 0.52, raise: true, nuke: 200 }),
  tasm61: msl({ id: 'tasm61', name: 'Tomahawk, Mk 41 cells', role: 'ssm', speed: 245, range: 460000, warhead: 454, alt: 20, term: 5, seek: 22000, tubes: 61, rounds: 45, launcher: 'vls', size: 4, len: 6.2, dia: 0.52, gap: 4, nuke: 200 }),
  tasmcap: msl({ id: 'tasmcap', name: 'Tomahawk, bow tubes', role: 'ssm', speed: 245, range: 460000, warhead: 454, alt: 20, term: 5, seek: 22000, tubes: 12, rounds: 12, launcher: 'vls', size: 0.5, len: 6.2, dia: 0.52, gap: 6, nuke: 200 }),
  harpoonsub: msl({ id: 'harpoonsub', name: 'UGM-84 Harpoon, torpedo tubes', role: 'ssm', speed: 285, range: 124000, warhead: 222, alt: 25, term: 3, tubes: 2, rounds: 6, reload: 180, launcher: 'tube', size: 0.4, len: 4.6, gap: 5 }),
  ssn19: msl({ id: 'ssn19', name: 'P-700 Granit (SS-N-19)', role: 'ssm', speed: 750, slow: 520, range: 550000, warhead: 750, alt: 14000, term: 25, seek: 40000, tubes: 20, rounds: 20, launcher: 'vls', size: 6, len: 10, dia: 0.85, rcs: 1.2, gap: 4, nuke: 500 }),
  ssn22: msl({ id: 'ssn22', name: 'P-80 Moskit (SS-N-22)', role: 'ssm', speed: 760, range: 100000, warhead: 300, alt: 20, term: 7, seek: 14000, tubes: 4, rounds: 4, size: 3, len: 9.4, dia: 0.8, rcs: 1, gap: 3, nuke: 120 }),
  ssn9: msl({ id: 'ssn9', name: 'P-120 Malakhit (SS-N-9)', role: 'ssm', speed: 300, range: 120000, warhead: 500, alt: 60, term: 25, seek: 16000, tubes: 3, rounds: 3, size: 2.6, len: 8.8, dia: 0.78, rcs: 0.8, gap: 3, nuke: 200 }),
  ssn7: msl({ id: 'ssn7', name: 'P-70 Ametist (SS-N-7)', role: 'ssm', speed: 310, range: 65000, warhead: 530, alt: 60, term: 30, seek: 14000, tubes: 4, rounds: 4, launcher: 'vls', size: 0.5, len: 7, dia: 0.55, rcs: 0.7, gap: 4, nuke: 200 }),

  // ---- Anti-submarine missiles and rockets
  asroc: msl({ id: 'asroc', name: 'ASROC, Mk 16 launcher', role: 'asw', speed: 300, range: 10000, min: 800, warhead: 44, alt: 900, term: 300, tubes: 8, rounds: 16, reload: 60, launcher: 'arm', train: 20, size: 3, icon: 'asw', payload: 'mk46air', gap: 4, len: 4.5, nuke: 10 }),
  vlasroc: msl({ id: 'vlasroc', name: 'ASROC, Mk 41 cells', role: 'asw', speed: 300, range: 12000, min: 1000, warhead: 44, alt: 900, term: 300, tubes: 16, rounds: 16, launcher: 'vls', size: 0.5, icon: 'asw', payload: 'mk46air', gap: 4, len: 4.9 }),
  ssn14: msl({ id: 'ssn14', name: 'Rastrub (SS-N-14)', role: 'asw', nuke: 5, speed: 290, range: 50000, min: 5000, warhead: 185, alt: 400, term: 150, tubes: 4, rounds: 4, size: 2.8, icon: 'asw', payload: 'ut40air', gap: 5, len: 7.2, dia: 0.57, rcs: 0.6 }),
  ssn14l: msl({ id: 'ssn14l', name: 'Rastrub (SS-N-14), deck launcher', role: 'asw', nuke: 5, speed: 290, range: 50000, min: 5000, warhead: 185, alt: 400, term: 150, tubes: 4, rounds: 4, size: 2.8, icon: 'asw', payload: 'ut40air', gap: 5, len: 7.2, dia: 0.57, rcs: 0.6 }),
  rbu6000: { kind: 'dc', id: 'rbu6000', name: 'RBU-6000 rocket launcher', charge: 23, sink: 11, tubes: 12, reload: 60, rounds: 96, throw: 0, fwd: 5800, icon: 'dc', size: 1.7, train: 30, engage: 5500, armor: 0 } as DepthCharge,
  rbu1000: { kind: 'dc', id: 'rbu1000', name: 'RBU-1000 rocket launcher', charge: 55, sink: 11, tubes: 6, reload: 120, rounds: 48, throw: 0, fwd: 1000, icon: 'dc', size: 1.6, train: 20, engage: 1000, armor: 0 } as DepthCharge,

  // ---- Surface-to-air missiles
  sm2er: msl({ id: 'sm2er', name: 'Standard SM-2ER, Mk 10 launcher', role: 'sam', speed: 1000, range: 150000, min: 3000, warhead: 62, ceil: 24000, tubes: 2, rounds: 60, reload: 30, gap: 0.8, launcher: 'arm', train: 30, size: 3.4, icon: 'sam', channels: 4, pk: 0.68, len: 8, dia: 0.34 }),
  ssparrow: msl({ id: 'ssparrow', name: 'NATO Sea Sparrow, Mk 29', role: 'sam', speed: 830, range: 15000, min: 1200, warhead: 40, ceil: 5000, tubes: 8, rounds: 24, reload: 240, gap: 1.2, launcher: 'arm', train: 45, size: 2.2, icon: 'sam', channels: 1, pk: 0.6, len: 3.7, dia: 0.2 }),
  san6: msl({ id: 'san6', name: 'S-300F Fort (SA-N-6)', role: 'sam', speed: 1500, range: 75000, min: 5000, warhead: 130, ceil: 25000, tubes: 96, rounds: 96, gap: 3, launcher: 'vls', size: 5, icon: 'sam', channels: 6, pk: 0.7, len: 7.3, dia: 0.5 }),
  san7: msl({ id: 'san7', name: 'Uragan (SA-N-7)', role: 'sam', speed: 830, range: 25000, min: 3000, warhead: 70, ceil: 14000, tubes: 1, rounds: 24, reload: 12, gap: 12, launcher: 'arm', train: 40, size: 2.4, icon: 'sam', channels: 3, pk: 0.62, len: 5.6, dia: 0.4 }),
  san4: msl({ id: 'san4', name: 'Osa-M (SA-N-4)', role: 'sam', speed: 500, range: 13000, min: 1600, warhead: 19, ceil: 5000, tubes: 2, rounds: 20, reload: 18, gap: 2, launcher: 'arm', train: 50, size: 1.9, icon: 'sam', channels: 1, pk: 0.45, len: 3.1, dia: 0.21 }),
  san9: msl({ id: 'san9', name: 'Kinzhal (SA-N-9)', role: 'sam', speed: 800, range: 12000, min: 1500, warhead: 15, ceil: 6000, tubes: 32, rounds: 32, gap: 1.5, launcher: 'vls', size: 3.4, icon: 'sam', channels: 4, pk: 0.62, len: 2.9, dia: 0.24 }),

  // ---- Air-launched weapons
  aim54: msl({ id: 'aim54', name: 'AIM-54 Phoenix', role: 'aam', speed: 1300, range: 135000, min: 4000, warhead: 60, ceil: 30000, pk: 0.6, len: 4.01, dia: 0.38 }),
  aim7: msl({ id: 'aim7', name: 'AIM-7 Sparrow', role: 'aam', speed: 1000, range: 40000, min: 1500, warhead: 39, ceil: 24000, pk: 0.55, len: 3.66, dia: 0.2 }),
  aim9: msl({ id: 'aim9', name: 'AIM-9 Sidewinder', role: 'aam', speed: 850, range: 9000, min: 500, warhead: 9.4, ceil: 18000, pk: 0.68, len: 2.87, dia: 0.13 }),
  agm84: msl({ id: 'agm84', name: 'AGM-84 Harpoon', role: 'ssm', speed: 285, range: 120000, warhead: 222, alt: 25, term: 3, len: 3.8 }),
  agm88: msl({ id: 'agm88', name: 'AGM-88 HARM', role: 'arm', speed: 680, range: 70000, warhead: 66, alt: 6000, term: 20, seek: 70000, len: 4.2, dia: 0.25 }),

  kh22: msl({ id: 'kh22', name: 'Kh-22 (AS-4 Kitchen)', role: 'ssm', speed: 1000, slow: 700, range: 300000, warhead: 960, alt: 18000, term: 1200, seek: 45000, len: 11.7, dia: 0.92, rcs: 1.5, nuke: 350 }),
  lrasm: msl({ id: 'lrasm', name: 'AGM-158C LRASM', role: 'ssm', speed: 270, range: 370000, warhead: 454, alt: 30, term: 4, seek: 20000, len: 4.3, dia: 0.55, rcs: 0.03 }),

  // ---- Torpedoes
  mk48: torp({ id: 'mk48', name: 'Mk 48 torpedo', speed: 55, range: 35000, warhead: 295, tubes: 4, reload: 240, rounds: 20, engage: 20000, homing: 'active', acq: 2500, asw: true }),
  mk32: torp({ id: 'mk32', name: 'Mk 46 torpedo, Mk 32 tubes', tubes: 3, reload: 0, rounds: 6, engage: 8000, size: 1.4, train: 15, ...mk46 }),
  mk32f: torp({ id: 'mk32f', name: 'Mk 46 torpedo, fixed tubes', tubes: 3, reload: 300, rounds: 9, engage: 8000, ...mk46 }),
  mk46air: torp({ id: 'mk46air', name: 'Mk 46 torpedo', tubes: 1, reload: 0, rounds: 1, engage: 8000, ...mk46 }),
  ut40air: torp({ id: 'ut40air', name: 'UMGT-1 torpedo', speed: 41, range: 8000, warhead: 60, tubes: 1, reload: 0, rounds: 1, engage: 6000, homing: 'active', acq: 1500, asw: true }),
  at1: torp({ id: 'at1', name: 'AT-1M torpedo', speed: 28, range: 5000, warhead: 70, tubes: 1, reload: 0, rounds: 1, engage: 5000, homing: 'active', acq: 1000, asw: true }),
  ru533t4: torp({ id: 'ru533t4', name: '53 cm quadruple tubes', speed: 40, range: 15000, warhead: 200, tubes: 4, reload: 0, rounds: 4, engage: 11000, size: 2.4, train: 10, homing: 'active', acq: 1500, asw: true }),
  ru533t2: torp({ id: 'ru533t2', name: '53 cm twin tubes', speed: 40, range: 15000, warhead: 200, tubes: 2, reload: 0, rounds: 2, engage: 11000, size: 2, train: 10, homing: 'active', acq: 1500, asw: true }),
  ru533t5: torp({ id: 'ru533t5', name: '53 cm quintuple tubes', speed: 40, range: 15000, warhead: 200, tubes: 5, reload: 600, rounds: 10, engage: 11000, size: 2.4, train: 10, homing: 'active', acq: 1500, asw: true }),
  ru5365: torp({ id: 'ru5365', name: '53-65K wake-homing torpedo', speed: 45, range: 19000, warhead: 300, tubes: 4, reload: 300, rounds: 8, engage: 12000, homing: 'wake', acq: 1200 }),
  ruset65: torp({ id: 'ruset65', name: 'SET-65 torpedo', speed: 40, range: 16000, warhead: 205, tubes: 2, reload: 300, rounds: 6, engage: 11000, homing: 'active', acq: 1500, asw: true }),
};
export type { Missile };
