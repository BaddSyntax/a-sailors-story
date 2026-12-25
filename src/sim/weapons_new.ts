import type { DepthCharge, Gun, Missile, Torpedo, Weapon } from './weapons.ts';

type G = Partial<Gun> & Pick<Gun, 'id' | 'name' | 'cal' | 'len' | 'mass' | 'v0' | 'maxElev' | 'maxRange' | 'rof' | 'barrels' | 'rounds' | 'size'>;
const gun = (g: G): Gun => ({ kind: 'gun', train: 30, casing: true, ap: false, engage: g.maxRange * 0.65, icon: g.barrels > 1 ? 'dual' : 'single', armor: 4, ...g });
type M = Partial<Missile> & Pick<Missile, 'id' | 'name' | 'role' | 'speed' | 'range' | 'warhead'>;
const msl = (m: M): Missile => ({ kind: 'msl', min: 1500, alt: 15, term: 5, seek: 12000, tubes: 8, reload: 0, gap: 3, rounds: 8, launcher: 'box', pk: 0.7, ceil: 0, channels: 0, rcs: 0.1, train: 0, icon: m.role === 'sam' ? 'sam' : m.role === 'asw' ? 'asw' : 'ssm', size: 2, engage: m.range * 0.9, armor: 0, len: 5, dia: 0.34, ...m });
const torp = (t: Omit<Torpedo, 'kind' | 'icon' | 'armor' | 'train' | 'size' | 'wake'> & Partial<Torpedo>): Torpedo => ({ kind: 'torp', icon: 'torp', armor: 0, train: 0, size: 0.4, wake: false, ...t });
const dc = (d: Partial<DepthCharge> & Pick<DepthCharge, 'id' | 'name' | 'charge' | 'rounds'>): DepthCharge => ({ kind: 'dc', sink: 2.7, tubes: 1, reload: 9, throw: 0, icon: 'dc', size: 1, train: 0, engage: 120, armor: 0, ...d });
const mine = (id: string, name: string, charge: number, rounds: number, kind: DepthCharge['mine'] = 'contact') => dc({ id, name, charge, rounds, mine: kind });
const AIM = { homing: 'active' as const, asw: true };

export const WEAPONS_NEW: Record<string, Weapon> = {
  // First and Second World War guns.
  de38_45: gun({ id: 'de38_45', name: '38 cm SK L/45 twin', cal: 380, len: 45, mass: 750, v0: 800, maxElev: 16, maxRange: 20250, rof: 2, barrels: 2, train: 3, casing: true, ap: true, engage: 19500, rounds: 180, icon: 'turret2', size: 7.6, armor: 350 }),
  de21_40: gun({ id: 'de21_40', name: '21 cm SK L/40', cal: 209.3, len: 40, mass: 108, v0: 780, maxElev: 30, maxRange: 16300, rof: 4, barrels: 2, train: 4, ap: true, engage: 14000, rounds: 170, icon: 'turret2', size: 4.2, armor: 170 }),
  de21_40c: gun({ id: 'de21_40c', name: '21 cm SK L/40 casemate', cal: 209.3, len: 40, mass: 108, v0: 780, maxElev: 16, maxRange: 12400, rof: 4, barrels: 1, train: 4, ap: true, engage: 12000, rounds: 85, size: 2, armor: 150 }),
  de105_45: gun({ id: 'de105_45', name: '10.5 cm SK L/45', cal: 105, len: 45, mass: 17.4, v0: 710, maxElev: 30, maxRange: 12700, rof: 15, barrels: 1, train: 10, engage: 9500, rounds: 150, size: 1.6, armor: 0 }),
  uk16_45: gun({ id: 'uk16_45', name: '16"/45 Mk I triple', cal: 406.4, len: 45, mass: 929, v0: 797, maxElev: 40, maxRange: 36375, rof: 1.5, barrels: 3, train: 4, casing: false, ap: true, engage: 30000, rounds: 300, icon: 'turret3', size: 8.8, armor: 406 }),
  de15_60: gun({ id: 'de15_60', name: '15 cm SK C/25 triple', cal: 149.1, len: 60, mass: 45.5, v0: 960, maxElev: 40, maxRange: 25700, rof: 7, barrels: 3, train: 8, ap: true, engage: 17000, rounds: 360, icon: 'turret3', size: 4.6, armor: 30 }),
  jp10_65: gun({ id: 'jp10_65', name: '10 cm/65 Type 98 twin', cal: 100, len: 65, mass: 13, v0: 1000, maxElev: 45, maxRange: 19500, rof: 17, barrels: 2, train: 14, engage: 13000, rounds: 400, size: 2.6, armor: 3 }),
  jp14_40: gun({ id: 'jp14_40', name: '14 cm/40 11th Year', cal: 140, len: 40, mass: 38, v0: 700, maxElev: 30, maxRange: 15000, rof: 5, barrels: 1, train: 6, engage: 6000, rounds: 60, size: 1.6, armor: 0 }),
  uk6_50w: gun({ id: 'uk6_50w', name: '6"/50 Mk XXII twin', cal: 152.4, len: 50, mass: 45.4, v0: 902, maxElev: 45, maxRange: 23590, rof: 5, barrels: 2, train: 5, ap: true, engage: 16000, rounds: 270, icon: 'turret2', size: 4, armor: 38 }),
  mk15t: torp({ id: 'mk15t', name: '21" triple tubes, Mk 15', speed: 33.5, range: 9150, warhead: 374, tubes: 3, reload: 0, rounds: 3, engage: 7000, size: 2.6, train: 10, wake: true }),
  t93t: torp({ id: 't93t', name: '61 cm triple tubes, Type 93', speed: 49, range: 22000, warhead: 490, tubes: 3, reload: 1200, rounds: 6, engage: 13000, size: 2.8, train: 10 }),
  // Cold War and after.
  us3_50t: gun({ id: 'us3_50t', name: '3"/50 Mk 33 twin', cal: 76.2, len: 50, mass: 5.9, v0: 823, maxElev: 45, maxRange: 13350, rof: 45, barrels: 2, engage: 6500, rounds: 600, size: 2.2 }),
  ru57_80: gun({ id: 'ru57_80', name: '57 mm AK-725 twin', cal: 57, len: 80, mass: 2.8, v0: 1020, maxElev: 45, maxRange: 12700, rof: 100, barrels: 2, engage: 6000, rounds: 1100, icon: 'dual', size: 2 }),
  us5_62: gun({ id: 'us5_62', name: '5"/62 Mk 45 Mod 4', cal: 127, len: 62, mass: 31.75, v0: 833, maxElev: 45, maxRange: 24100, rof: 20, barrels: 1, rounds: 600, size: 2.5 }),
  us155: gun({ id: 'us155', name: '155 mm Advanced Gun System', cal: 155, len: 62, mass: 102, v0: 825, maxElev: 45, maxRange: 41000, rof: 10, barrels: 1, train: 20, casing: false, rounds: 300, size: 3.4 }),
  ru130a: gun({ id: 'ru130a', name: '130 mm A-192M', cal: 130, len: 54, mass: 33.4, v0: 850, maxElev: 45, maxRange: 23000, rof: 30, barrels: 1, rounds: 478, size: 2.6 }),
  cn130: gun({ id: 'cn130', name: '130 mm H/PJ-38', cal: 130, len: 70, mass: 33.4, v0: 930, maxElev: 45, maxRange: 29500, rof: 40, barrels: 1, rounds: 480, size: 2.8 }),
  goalkeeper: gun({ id: 'goalkeeper', name: '30 mm Goalkeeper', cal: 30, len: 80, mass: 0.36, v0: 1109, maxElev: 35, maxRange: 6000, rof: 600, barrels: 7, train: 100, engage: 2000, rounds: 1190, icon: 'aa', size: 1.6, armor: 0 }),
  cn1130: gun({ id: 'cn1130', name: '30 mm H/PJ-11', cal: 30, len: 80, mass: 0.36, v0: 1100, maxElev: 35, maxRange: 6000, rof: 1000, barrels: 11, train: 100, engage: 2000, rounds: 1280, icon: 'aa', size: 1.6, armor: 0 }),
  kashtan: gun({ id: 'kashtan', name: '30 mm twin Gatling, Kortik or Palash', cal: 30, len: 54, mass: 0.39, v0: 960, maxElev: 35, maxRange: 5000, rof: 830, barrels: 12, train: 70, engage: 2000, rounds: 2000, icon: 'aa', size: 1.9, armor: 0 }),
  helios: gun({ id: 'helios', name: 'HELIOS 60 kW laser', cal: 20, len: 70, mass: 0.123, v0: 835, maxElev: 35, maxRange: 4389, rof: 200, barrels: 1, train: 60, casing: false, engage: 0, rounds: 1, icon: 'aa', size: 1.1, armor: 0, beam: true }),

  // Area defense from the first missile ships to the present.
  talos: msl({ id: 'talos', name: 'Talos, Mk 12 launcher', role: 'sam', speed: 860, range: 130000, min: 9000, warhead: 136, ceil: 24000, tubes: 2, rounds: 52, reload: 50, gap: 4, launcher: 'arm', train: 20, size: 4.6, channels: 2, pk: 0.5, len: 9.75, dia: 0.71, nuke: 4 }),
  terrier: msl({ id: 'terrier', name: 'Terrier, Mk 10 launcher', role: 'sam', speed: 920, range: 74000, min: 4500, warhead: 99, ceil: 24000, tubes: 2, rounds: 60, reload: 30, gap: 3, launcher: 'arm', train: 30, size: 3.4, channels: 2, pk: 0.55, len: 8, dia: 0.34, nuke: 1 }),
  seaslug: msl({ id: 'seaslug', name: 'Sea Slug Mk 2', role: 'sam', speed: 800, range: 32000, min: 5000, warhead: 135, ceil: 19000, tubes: 2, rounds: 24, reload: 45, gap: 3, launcher: 'arm', train: 20, size: 4, channels: 1, pk: 0.4, len: 6.1, dia: 0.42 }),
  seacat: msl({ id: 'seacat', name: 'Sea Cat', role: 'sam', speed: 300, range: 5500, min: 500, warhead: 14, ceil: 1500, tubes: 4, rounds: 24, reload: 60, gap: 2, launcher: 'arm', train: 60, size: 1.8, channels: 1, pk: 0.22, len: 1.5, dia: 0.19 }),
  san1: msl({ id: 'san1', name: 'Volna (SA-N-1)', role: 'sam', speed: 600, range: 22000, min: 4000, warhead: 60, ceil: 14000, tubes: 2, rounds: 16, reload: 45, gap: 4, launcher: 'arm', train: 30, size: 3, channels: 1, pk: 0.45, len: 5.9, dia: 0.55 }),
  // Missiles with their own radar seekers need no guidance channel, and can be sent at targets another ship or aircraft is holding.
  sm6: msl({ id: 'sm6', name: 'Standard SM-6, Mk 41 cells', role: 'sam', active: true, speed: 1200, range: 240000, min: 3000, warhead: 64, ceil: 33000, tubes: 24, rounds: 24, gap: 1.2, launcher: 'vls', size: 0.5, pk: 0.76, len: 6.6, dia: 0.34 }),
  sm2c: msl({ id: 'sm2c', name: 'Standard SM-2MR, Mk 41 cells', role: 'sam', speed: 1100, range: 120000, min: 3000, warhead: 62, ceil: 24000, tubes: 32, rounds: 32, gap: 1.2, launcher: 'vls', size: 4, channels: 6, pk: 0.72, len: 4.7 }),
  essm: msl({ id: 'essm', name: 'Evolved Sea Sparrow', role: 'sam', speed: 1200, range: 50000, min: 1000, warhead: 39, ceil: 15000, tubes: 32, rounds: 32, gap: 0.8, launcher: 'vls', size: 0.5, channels: 6, pk: 0.74, len: 3.7, dia: 0.25 }),
  ram: msl({ id: 'ram', name: 'Rolling Airframe Missile', role: 'sam', active: true, speed: 850, range: 9500, min: 500, warhead: 11, ceil: 4000, tubes: 21, rounds: 21, gap: 1.2, launcher: 'arm', train: 80, size: 1.7, pk: 0.8, len: 2.8, dia: 0.13 }),
  aster30: msl({ id: 'aster30', name: 'Aster 30, Sylver cells', role: 'sam', active: true, speed: 1400, range: 120000, min: 3000, warhead: 15, ceil: 20000, tubes: 32, rounds: 32, gap: 1, launcher: 'vls', size: 4, pk: 0.8, len: 4.9, dia: 0.18 }),
  aster15: msl({ id: 'aster15', name: 'Aster 15, Sylver cells', role: 'sam', active: true, speed: 1000, range: 30000, min: 1500, warhead: 15, ceil: 13000, tubes: 16, rounds: 16, gap: 1, launcher: 'vls', size: 0.5, pk: 0.8, len: 4.2, dia: 0.18 }),
  redut: msl({ id: 'redut', name: 'Redut (9M96)', role: 'sam', active: true, speed: 1000, range: 120000, min: 1000, warhead: 26, ceil: 30000, tubes: 32, rounds: 32, gap: 1.5, launcher: 'vls', size: 4, pk: 0.7, len: 5.6, dia: 0.24 }),
  kortik: msl({ id: 'kortik', name: 'Kortik missiles (SA-N-11)', role: 'sam', speed: 750, range: 8000, min: 1500, warhead: 9, ceil: 3500, tubes: 8, rounds: 32, reload: 90, gap: 2, launcher: 'arm', train: 70, size: 0.6, channels: 1, pk: 0.62, len: 2.6, dia: 0.17 }),
  hhq9: msl({ id: 'hhq9', name: 'HHQ-9B', role: 'sam', active: true, speed: 1400, range: 200000, min: 4000, warhead: 180, ceil: 27000, tubes: 48, rounds: 48, gap: 1.2, launcher: 'vls', size: 4.4, pk: 0.7, len: 6.8, dia: 0.47 }),
  hhq10: msl({ id: 'hhq10', name: 'HHQ-10', role: 'sam', active: true, speed: 750, range: 9000, min: 500, warhead: 6, ceil: 4000, tubes: 24, rounds: 24, gap: 1.2, launcher: 'arm', train: 80, size: 1.7, pk: 0.76, len: 2, dia: 0.12 }),

  // Anti-ship missiles that sprint, dive or go hypersonic.
  mst: msl({ id: 'mst', name: 'Maritime Strike Tomahawk', role: 'ssm', speed: 245, range: 1500000, warhead: 454, alt: 20, term: 4, seek: 24000, tubes: 12, rounds: 12, gap: 4, launcher: 'vls', size: 0.5, len: 6.2, dia: 0.52, engage: 460000 }),
  mst24: msl({ id: 'mst24', name: 'Maritime Strike Tomahawk, 24 cells', role: 'ssm', speed: 245, range: 1500000, warhead: 454, alt: 20, term: 4, seek: 24000, tubes: 24, rounds: 24, gap: 4, launcher: 'vls', size: 0.5, len: 6.2, dia: 0.52, engage: 460000 }),
  kalibr: msl({ id: 'kalibr', name: 'Kalibr 3M-54 (SS-N-27)', role: 'ssm', speed: 240, sprint: 990, range: 440000, warhead: 200, alt: 15, term: 5, seek: 30000, tubes: 8, rounds: 8, gap: 4, launcher: 'vls', size: 0.5, len: 8.2, dia: 0.53, rcs: 0.2 }),
  oniks: msl({ id: 'oniks', name: 'P-800 Oniks (SS-N-26)', role: 'ssm', speed: 750, slow: 680, range: 300000, warhead: 250, alt: 14000, term: 10, seek: 50000, tubes: 24, rounds: 24, gap: 4, launcher: 'vls', size: 0.5, len: 8.6, dia: 0.67, rcs: 0.6 }),
  tsirkon: msl({ id: 'tsirkon', name: '3M22 Tsirkon (SS-N-33)', role: 'ssm', speed: 2400, slow: 1700, range: 800000, warhead: 300, alt: 28000, term: 20, seek: 50000, tubes: 8, rounds: 8, gap: 5, launcher: 'vls', size: 3, len: 9, dia: 0.6, rcs: 0.5, engage: 500000 }),
  yj18: msl({ id: 'yj18', name: 'YJ-18', role: 'ssm', speed: 270, sprint: 1000, range: 540000, warhead: 300, alt: 15, term: 5, seek: 30000, tubes: 32, rounds: 32, gap: 3, launcher: 'vls', size: 0.5, len: 8.2, dia: 0.53, rcs: 0.2 }),
  yj21: msl({ id: 'yj21', name: 'YJ-21 anti-ship ballistic missile', role: 'ssm', speed: 2600, slow: 2000, range: 1200000, min: 60000, warhead: 400, alt: 40000, term: 40, seek: 60000, tubes: 8, rounds: 8, gap: 6, launcher: 'vls', size: 0.5, len: 8.6, dia: 0.8, rcs: 0.8, engage: 600000 }),
  granit24: msl({ id: 'granit24', name: 'P-700 Granit (SS-N-19)', role: 'ssm', speed: 830, slow: 520, range: 550000, warhead: 750, alt: 14000, term: 25, seek: 50000, tubes: 24, rounds: 24, gap: 3, launcher: 'tube', size: 0.4, len: 10, dia: 0.85, rcs: 1.2, nuke: 500 }),
  uran: msl({ id: 'uran', name: 'Uran (SS-N-25)', role: 'ssm', speed: 280, range: 130000, warhead: 145, alt: 12, term: 4, seek: 20000, tubes: 4, rounds: 4, size: 2, len: 4.4, dia: 0.42 }),
  // Steered by radio from the aircraft that dropped them, all the way in.
  hs293: msl({ id: 'hs293', name: 'Hs 293 glide bomb', role: 'ssm', command: true, speed: 230, range: 13000, min: 2500, warhead: 295, alt: 1300, term: 6, len: 3.8, dia: 0.47, rcs: 1 }),
  fritzx: msl({ id: 'fritzx', name: 'Fritz X guided bomb', role: 'ssm', command: true, plunge: true, speed: 290, range: 7500, min: 2000, warhead: 320, alt: 6000, term: 6, len: 3.3, dia: 0.56, rcs: 0.8 }),

  // Anti-submarine.
  ikara: msl({ id: 'ikara', name: 'Ikara', role: 'asw', speed: 200, range: 18500, min: 1400, warhead: 44, alt: 300, term: 100, tubes: 1, rounds: 20, reload: 45, gap: 5, launcher: 'arm', train: 30, size: 3, payload: 'mk46air', len: 3.4, dia: 0.6 }),
  rastrub4: msl({ id: 'rastrub4', name: 'Metel (SS-N-14), quad launcher', role: 'asw', speed: 290, range: 50000, min: 5000, warhead: 100, alt: 400, term: 150, tubes: 4, rounds: 4, gap: 8, size: 3, payload: 'ut40air', len: 7.2, dia: 0.55, nuke: 5 }),
  squid: dc({ id: 'squid', name: 'Squid mortar', charge: 94, sink: 13.3, tubes: 3, reload: 60, rounds: 60, fwd: 330, near: 130, scatter: 13, engage: 300, size: 1.6 }),
  limbo: dc({ id: 'limbo', name: 'Limbo mortar Mk 10', charge: 94, sink: 13.3, tubes: 3, reload: 45, rounds: 60, fwd: 915, near: 330, scatter: 13, engage: 880, size: 1.8 }),
  shkval: torp({ id: 'shkval', name: 'VA-111 Shkval rocket torpedo', speed: 195, range: 11000, warhead: 210, tubes: 1, reload: 420, rounds: 2, engage: 9000, wake: true, asw: true, nuke: 100 }),
  paket: torp({ id: 'paket', name: 'Paket-NK, 32 cm', speed: 50, range: 20000, warhead: 70, tubes: 4, reload: 0, rounds: 4, engage: 10000, size: 1.4, train: 15, acq: 2000, ...AIM }),

  // Submarine torpedoes.
  g6b: torp({ id: 'g6b', name: '50 cm G/6 torpedo', speed: 35, range: 2200, warhead: 164, tubes: 2, reload: 900, rounds: 4, engage: 1800, wake: true }),
  g6s: torp({ id: 'g6s', name: '50 cm G/6, stern tubes', speed: 35, range: 2200, warhead: 164, tubes: 2, reload: 900, rounds: 2, engage: 1800, wake: true }),
  uk18b: torp({ id: 'uk18b', name: '18" Mk VIII bow tubes', speed: 35, range: 2300, warhead: 145, tubes: 2, reload: 900, rounds: 5, engage: 1800, wake: true }),
  mk8u: torp({ id: 'mk8u', name: '21" Mk VIII bow tubes', speed: 45.5, range: 4570, warhead: 365, tubes: 4, reload: 700, rounds: 8, engage: 3800, wake: true }),
  lut21: torp({ id: 'lut21', name: 'G7e T IIIa bow tubes', speed: 30, range: 7500, warhead: 280, tubes: 4, reload: 300, rounds: 14, engage: 5000 }),
  t5: torp({ id: 't5', name: 'T V Zaunkönig homing torpedo', speed: 24.5, range: 5700, warhead: 274, tubes: 2, reload: 300, rounds: 6, engage: 4600, homing: 'passive', acq: 600 }),
  t95: torp({ id: 't95', name: 'Type 95 oxygen torpedo', speed: 49, range: 9000, warhead: 405, tubes: 6, reload: 1200, rounds: 17, engage: 6500 }),
  ru533n: torp({ id: 'ru533n', name: '53-58 torpedo, nuclear', speed: 40, range: 10000, warhead: 300, tubes: 1, reload: 600, rounds: 1, engage: 8000, wake: true, nuke: 10 }),
  adcap: torp({ id: 'adcap', name: 'Mk 48 ADCAP', speed: 55, range: 38000, warhead: 295, tubes: 4, reload: 300, rounds: 24, engage: 24000, acq: 3000, ...AIM }),
  spearfish: torp({ id: 'spearfish', name: 'Spearfish', speed: 65, range: 48000, warhead: 301, tubes: 6, reload: 300, rounds: 26, engage: 26000, acq: 3000, ...AIM }),
  dm2a4: torp({ id: 'dm2a4', name: 'DM2A4 Seehecht', speed: 50, range: 50000, warhead: 255, tubes: 6, reload: 420, rounds: 12, engage: 24000, acq: 2800, ...AIM }),
  fizik: torp({ id: 'fizik', name: 'UGST Fizik torpedo', speed: 50, range: 40000, warhead: 300, tubes: 8, reload: 360, rounds: 24, engage: 22000, acq: 2500, ...AIM }),

  // Mines, laid over the stern.
  mineema: mine('mineema', 'EMA contact mine', 150, 60), minexvii: mine('minexvii', 'Mk XVII contact mine', 227, 78), mineemc: mine('mineemc', 'EMC contact mine', 300, 15), minelmb: mine('minelmb', 'LMB magnetic mine', 705, 15, 'influence'),
  minekb: mine('minekb', 'KB contact mine', 230, 9), mineamd: mine('mineamd', 'AMD-1000 influence mine', 782, 12, 'influence'), captor: mine('captor', 'Mk 60 CAPTOR', 44, 8, 'captor'),
};
