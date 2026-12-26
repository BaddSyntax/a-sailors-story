import { WEAPONS_CW } from './weapons_cw.ts';
import { WEAPONS_WW2B } from './weapons_ww2b.ts';
import { WEAPONS_WW1 } from './weapons_ww1.ts';
import { MODERN } from './weapons_mod.ts';
import { WEAPONS_AIR } from './weapons_air.ts';
import { WEAPONS_NEW } from './weapons_new.ts';
import { WEAPONS_MORE } from './weapons_more.ts';

export interface Gun {
  kind: 'gun'; id: string; name: string; cal: number; /** calibres */ len: number;
  mass: number; v0: number; maxElev: number; maxRange: number;
  /** rounds per minute per barrel */ rof: number; barrels: number; /** deg/s */ train: number;
  casing: boolean; ap: boolean; /** furthest range the crew will open fire on a surface target */ engage: number;
  rounds: number; icon: string; /** mount radius, m */ size: number; /** mount armor face, mm */ armor: number;
  /** fires rockets, not shells */ rocket?: boolean;
  /** its shots are glowing bolts of this colour */ bolt?: [number, number, number];
  /** a laser: burns no ammunition and needs clear air */ beam?: boolean;
}
export interface Torpedo {
  kind: 'torp'; id: string; name: string; speed: number; range: number; warhead: number; tubes: number;
  reload: number; rounds: number; wake: boolean; icon: string; size: number; train: number; engage: number; armor: number;
  /** seeker type and acquisition range, m */ homing?: 'passive' | 'active' | 'wake'; acq?: number; /** can attack submerged boats */ asw?: boolean; /** yield in kt of the nuclear version */ nuke?: number; /** there is no other version */ only?: 'N';
}
export interface DepthCharge {
  kind: 'dc'; id: string; name: string; charge: number; sink: number; tubes: number; reload: number; rounds: number;
  /** yield in kt of a nuclear one */ nuke?: number; /** m thrown abeam */ throw: number; /** rocket launchers: range ahead, m */ fwd?: number; /** nearest they reach, m */ near?: number; /** spread of the pattern, m */ scatter?: number; /** left in the water instead of sinking to a set depth */ mine?: 'contact' | 'influence' | 'captor'; icon: string; size: number; train: number; engage: number; armor: number;
}
export interface Missile {
  kind: 'msl'; id: string; name: string; role: 'ssm' | 'sam' | 'asw' | 'aam' | 'arm';
  /** m/s, cruise and terminal */ speed: number; slow?: number; /** m */ range: number; min: number; /** kg */ warhead: number;
  /** cruise and terminal height, m */ alt: number; term: number; /** seeker range, m */ seek: number; /** highest target, m */ ceil: number;
  tubes: number; reload: number; /** seconds between missiles */ gap: number; rounds: number; launcher: 'vls' | 'arm' | 'box' | 'tube';
  /** launcher box lifts before firing, to 35 degrees or to this many */ raise?: boolean | number; /** single-shot kill chance under good conditions */ pk: number; /** targets one mount can guide against at once */ channels: number; rcs: number;
  /** torpedo carried */ payload?: string; /** yield in kt of the nuclear version */ nuke?: number;
  /** has its own radar seeker, so it ties up no guidance channel */ active?: boolean; /** speed of the final dash, m/s */ sprint?: number; /** steered by radio from its aircraft */ command?: boolean; /** falls steeply enough to go through decks */ plunge?: boolean; /** goes up out of the air and comes down on a place, not on a ship: warheads, and how far they stray, m */ ballistic?: { rv: number; cep: number }; /** made with a nuclear warhead only */ only?: 'N'; /** lights its rocket under water */ burn?: boolean;
  train: number; icon: string; size: number; engage: number; armor: number; len: number; dia: number;
}
export type Weapon = Gun | Torpedo | DepthCharge | Missile;

const gun = (g: Omit<Gun, 'kind'>): Gun => ({ kind: 'gun', ...g });

export const WEAPONS: Record<string, Weapon> = {
  us16_50: gun({ id: 'us16_50', name: '16"/50 Mk 7 triple', cal: 406.4, len: 50, mass: 1225, v0: 762, maxElev: 45, maxRange: 38720, rof: 2, barrels: 3, train: 4, casing: false, ap: true, engage: 34000, rounds: 390, icon: 'turret3', size: 8.6, armor: 495 }),
  de38_52: gun({ id: 'de38_52', name: '38 cm SK C/34 twin', cal: 380, len: 52, mass: 800, v0: 820, maxElev: 30, maxRange: 35550, rof: 2.4, barrels: 2, train: 5, casing: true, ap: true, engage: 32000, rounds: 210, icon: 'turret2', size: 7.8, armor: 360 }),
  de15_55: gun({ id: 'de15_55', name: '15 cm SK C/28 twin', cal: 149.1, len: 55, mass: 45.3, v0: 875, maxElev: 40, maxRange: 23000, rof: 6, barrels: 2, train: 8, casing: true, ap: true, engage: 17000, rounds: 260, icon: 'turret2', size: 4.3, armor: 100 }),
  de105_65: gun({ id: 'de105_65', name: '10.5 cm SK C/33 twin', cal: 105, len: 65, mass: 15.1, v0: 900, maxElev: 45, maxRange: 17700, rof: 15, barrels: 2, train: 8, casing: true, ap: false, engage: 11000, rounds: 800, icon: 'dual', size: 2.6, armor: 15 }),
  us5_38t: gun({ id: 'us5_38t', name: '5"/38 Mk 28 twin', cal: 127, len: 38, mass: 25, v0: 792, maxElev: 45, maxRange: 15900, rof: 15, barrels: 2, train: 25, casing: true, ap: false, engage: 13000, rounds: 900, icon: 'dual', size: 2.9, armor: 60 }),
  us5_38s: gun({ id: 'us5_38s', name: '5"/38 Mk 30 single', cal: 127, len: 38, mass: 25, v0: 792, maxElev: 45, maxRange: 15900, rof: 15, barrels: 1, train: 28, casing: true, ap: false, engage: 13000, rounds: 425, icon: 'single', size: 2.4, armor: 6 }),
  de88_45: gun({ id: 'de88_45', name: '8.8 cm SK C/35', cal: 88, len: 45, mass: 9, v0: 700, maxElev: 30, maxRange: 11950, rof: 13, barrels: 1, train: 10, casing: true, ap: false, engage: 5000, rounds: 220, icon: 'single', size: 1.3, armor: 0 }),
  us40q: gun({ id: 'us40q', name: '40 mm Bofors quad', cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 42, maxRange: 10180, rof: 120, barrels: 4, train: 26, casing: true, ap: false, engage: 4500, rounds: 8000, icon: 'aa', size: 2, armor: 10 }),
  us40t: gun({ id: 'us40t', name: '40 mm Bofors twin', cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 42, maxRange: 10180, rof: 120, barrels: 2, train: 26, casing: true, ap: false, engage: 4500, rounds: 4000, icon: 'aa', size: 1.6, armor: 10 }),
  us20: gun({ id: 'us20', name: '20 mm Oerlikon', cal: 20, len: 70, mass: 0.123, v0: 835, maxElev: 35, maxRange: 4389, rof: 300, barrels: 1, train: 60, casing: true, ap: false, engage: 1500, rounds: 4000, icon: 'aa', size: 0.8, armor: 0 }),
  de37: gun({ id: 'de37', name: '3.7 cm SK C/30 twin', cal: 37, len: 83, mass: 0.745, v0: 1000, maxElev: 36, maxRange: 8500, rof: 30, barrels: 2, train: 12, casing: true, ap: false, engage: 4000, rounds: 4000, icon: 'aa', size: 1.4, armor: 0 }),
  de20: gun({ id: 'de20', name: '2 cm Flak C/30', cal: 20, len: 65, mass: 0.134, v0: 835, maxElev: 36, maxRange: 4900, rof: 120, barrels: 1, train: 60, casing: true, ap: false, engage: 1500, rounds: 3000, icon: 'aa', size: 0.8, armor: 0 }),
  mk15: { kind: 'torp', id: 'mk15', name: '21" Mk 15 quintuple', speed: 45, range: 5486, warhead: 374, tubes: 5, reload: 0, rounds: 5, wake: true, icon: 'torp', size: 2.2, train: 10, engage: 5000, armor: 0 },
  g7e4: { kind: 'torp', id: 'g7e4', name: 'G7e bow tubes', speed: 30, range: 4938, warhead: 300, tubes: 4, reload: 900, rounds: 12, wake: false, icon: 'torp', size: 0.4, train: 0, engage: 4000, armor: 0 },
  g7e1: { kind: 'torp', id: 'g7e1', name: 'G7e stern tube', speed: 30, range: 4938, warhead: 300, tubes: 1, reload: 900, rounds: 2, wake: false, icon: 'torp', size: 0.4, train: 0, engage: 4000, armor: 0 },
  dcrail: { kind: 'dc', id: 'dcrail', name: 'Depth charge rail', charge: 272, sink: 2.7, tubes: 1, reload: 4, rounds: 12, throw: 0, icon: 'dc', size: 1, train: 0, engage: 120, armor: 0 },
  kgun: { kind: 'dc', id: 'kgun', name: 'K-gun Mk 6', charge: 136, sink: 2.5, tubes: 1, reload: 14, rounds: 5, throw: 70, icon: 'dc', size: 0.8, train: 0, engage: 120, armor: 0 },
  uk15_42: gun({ id: 'uk15_42', name: '15"/42 Mk I twin', cal: 381, len: 42, mass: 879, v0: 752, maxElev: 30, maxRange: 26520, rof: 2, barrels: 2, train: 2, casing: false, ap: true, engage: 25000, rounds: 240, icon: 'turret2', size: 7.4, armor: 381 }),
  uk14_45q: gun({ id: 'uk14_45q', name: '14"/45 Mk VII quadruple', cal: 355.6, len: 45, mass: 721, v0: 757, maxElev: 40, maxRange: 35260, rof: 1.5, barrels: 4, train: 2, casing: false, ap: true, engage: 30000, rounds: 400, icon: 'turret4', size: 8.6, armor: 324 }),
  uk14_45t: gun({ id: 'uk14_45t', name: '14"/45 Mk VII twin', cal: 355.6, len: 45, mass: 721, v0: 757, maxElev: 40, maxRange: 35260, rof: 1.7, barrels: 2, train: 2, casing: false, ap: true, engage: 30000, rounds: 200, icon: 'turret2', size: 7, armor: 324 }),
  uk525: gun({ id: 'uk525', name: '5.25"/50 QF Mk I twin', cal: 133.4, len: 50, mass: 36.3, v0: 814, maxElev: 45, maxRange: 22010, rof: 8, barrels: 2, train: 10, casing: true, ap: true, engage: 15000, rounds: 800, icon: 'dual', size: 3.3, armor: 38 }),
  uk4: gun({ id: 'uk4', name: '4"/45 QF Mk XVI twin', cal: 101.6, len: 45, mass: 15.9, v0: 811, maxElev: 45, maxRange: 18150, rof: 13, barrels: 2, train: 15, casing: true, ap: false, engage: 11000, rounds: 500, icon: 'dual', size: 2.4, armor: 0 }),
  ukpom: gun({ id: 'ukpom', name: '2 pdr pom-pom octuple', cal: 40, len: 39, mass: 0.76, v0: 732, maxElev: 42, maxRange: 6220, rof: 115, barrels: 8, train: 15, casing: true, ap: false, engage: 3500, rounds: 14400, icon: 'aa', size: 2.6, armor: 0 }),
  de28_52: gun({ id: 'de28_52', name: '28 cm SK C/28 triple', cal: 283, len: 52, mass: 300, v0: 910, maxElev: 40, maxRange: 36475, rof: 2.5, barrels: 3, train: 6, casing: true, ap: true, engage: 28000, rounds: 315, icon: 'turret3', size: 7, armor: 140 }),
  de15s: gun({ id: 'de15s', name: '15 cm SK C/28 single', cal: 149.1, len: 55, mass: 45.3, v0: 875, maxElev: 35, maxRange: 22000, rof: 6, barrels: 1, train: 9, casing: true, ap: true, engage: 17000, rounds: 120, icon: 'single', size: 2.6, armor: 30 }),
  us5_38o: gun({ id: 'us5_38o', name: '5"/38 Mk 24 open single', cal: 127, len: 38, mass: 25, v0: 792, maxElev: 45, maxRange: 15900, rof: 15, barrels: 1, train: 28, casing: true, ap: false, engage: 13000, rounds: 450, icon: 'single', size: 2.4, armor: 0 }),
  us3_50: gun({ id: 'us3_50', name: '3"/50 Mk 20 single', cal: 76.2, len: 50, mass: 5.9, v0: 823, maxElev: 43, maxRange: 13350, rof: 15, barrels: 1, train: 20, casing: true, ap: false, engage: 7000, rounds: 300, icon: 'single', size: 1.4, armor: 0 }),
  us11q: gun({ id: 'us11q', name: '1.1" quad Mk 2', cal: 28, len: 75, mass: 0.416, v0: 823, maxElev: 42, maxRange: 6770, rof: 100, barrels: 4, train: 24, casing: true, ap: false, engage: 3000, rounds: 8000, icon: 'aa', size: 1.8, armor: 0 }),
  us37: gun({ id: 'us37', name: '37 mm M3 anti-tank gun', cal: 37, len: 53, mass: 0.87, v0: 884, maxElev: 15, maxRange: 5000, rof: 15, barrels: 1, train: 20, casing: true, ap: false, engage: 2000, rounds: 100, icon: 'single', size: 0.9, armor: 0 }),
  us50t: gun({ id: 'us50t', name: '.50 cal Browning twin', cal: 12.7, len: 90, mass: 0.0459, v0: 893, maxElev: 35, maxRange: 6600, rof: 500, barrels: 2, train: 80, casing: true, ap: false, engage: 1100, rounds: 6000, icon: 'aa', size: 0.7, armor: 0 }),
  jp46: gun({ id: 'jp46', name: '46 cm/45 Type 94 triple', cal: 460, len: 45, mass: 1460, v0: 780, maxElev: 45, maxRange: 42030, rof: 1.6, barrels: 3, train: 2, casing: false, ap: true, engage: 33000, rounds: 300, icon: 'turret3', size: 9.6, armor: 650 }),
  jp155: gun({ id: 'jp155', name: '15.5 cm/60 3rd Year triple', cal: 155, len: 60, mass: 55.9, v0: 925, maxElev: 45, maxRange: 27400, rof: 5, barrels: 3, train: 6, casing: false, ap: true, engage: 19000, rounds: 450, icon: 'turret3', size: 4.6, armor: 25 }),
  jp127hl: gun({ id: 'jp127hl', name: '12.7 cm/40 Type 89 twin', cal: 127, len: 40, mass: 23, v0: 725, maxElev: 45, maxRange: 14800, rof: 10, barrels: 2, train: 8, casing: true, ap: false, engage: 10500, rounds: 500, icon: 'dual', size: 2.6, armor: 0 }),
  jp127hlo: gun({ id: 'jp127hlo', name: '12.7 cm/40 Type 89 twin, open', cal: 127, len: 40, mass: 23, v0: 725, maxElev: 45, maxRange: 14800, rof: 10, barrels: 2, train: 8, casing: true, ap: false, engage: 10500, rounds: 500, icon: 'dual', size: 2.6, armor: 0 }),
  jp127hly: gun({ id: 'jp127hly', name: '12.7 cm/40 Type 89 twin, Yamato shield', cal: 127, len: 40, mass: 23, v0: 725, maxElev: 45, maxRange: 14800, rof: 10, barrels: 2, train: 8, casing: true, ap: false, engage: 10500, rounds: 500, icon: 'dual', size: 2.6, armor: 0 }),
  jp25tr: gun({ id: 'jp25tr', name: '25 mm Type 96 triple', cal: 25, len: 60, mass: 0.25, v0: 900, maxElev: 42, maxRange: 7500, rof: 110, barrels: 3, train: 18, casing: true, ap: false, engage: 2500, rounds: 6000, icon: 'aa', size: 1.4, armor: 0 }),
  jp127: gun({ id: 'jp127', name: '12.7 cm/50 3rd Year twin', cal: 127, len: 50, mass: 23, v0: 915, maxElev: 40, maxRange: 18380, rof: 8, barrels: 2, train: 6, casing: true, ap: false, engage: 14000, rounds: 360, icon: 'dual', size: 2.9, armor: 3 }),
  jp25t: gun({ id: 'jp25t', name: '25 mm Type 96 twin', cal: 25, len: 60, mass: 0.25, v0: 900, maxElev: 42, maxRange: 7500, rof: 110, barrels: 2, train: 18, casing: true, ap: false, engage: 2500, rounds: 4000, icon: 'aa', size: 1.3, armor: 0 }),
  jp8_40: gun({ id: 'jp8_40', name: '8 cm/40 3rd Year', cal: 76.2, len: 40, mass: 5.99, v0: 680, maxElev: 45, maxRange: 10800, rof: 13, barrels: 1, train: 12, casing: true, ap: false, engage: 6000, rounds: 200, icon: 'single', size: 1.4, armor: 0 }),
  mk15q: { kind: 'torp', id: 'mk15q', name: '21" Mk 15 quadruple', speed: 45, range: 5486, warhead: 374, tubes: 4, reload: 0, rounds: 4, wake: true, icon: 'torp', size: 2, train: 10, engage: 5000, armor: 0 },
  mk8: { kind: 'torp', id: 'mk8', name: '21" Mk 8 in tube', speed: 27, range: 14600, warhead: 211, tubes: 1, reload: 0, rounds: 1, wake: true, icon: 'torp', size: 0.8, train: 0, engage: 2600, armor: 0 },
  mk14b: { kind: 'torp', id: 'mk14b', name: 'Mk 14 bow tubes', speed: 46, range: 4115, warhead: 292, tubes: 6, reload: 600, rounds: 16, wake: true, icon: 'torp', size: 0.4, train: 0, engage: 3800, armor: 0 },
  mk14s: { kind: 'torp', id: 'mk14s', name: 'Mk 14 stern tubes', speed: 46, range: 4115, warhead: 292, tubes: 4, reload: 600, rounds: 8, wake: true, icon: 'torp', size: 0.4, train: 0, engage: 3800, armor: 0 },
  g7a4: { kind: 'torp', id: 'g7a4', name: 'G7a quadruple', speed: 44, range: 6000, warhead: 280, tubes: 4, reload: 0, rounds: 4, wake: true, icon: 'torp', size: 2, train: 10, engage: 5000, armor: 0 },
  t90: { kind: 'torp', id: 't90', name: '61 cm Type 90 triple', speed: 46, range: 7000, warhead: 375, tubes: 3, reload: 1500, rounds: 6, wake: true, icon: 'torp', size: 2.2, train: 8, engage: 7000, armor: 0 },
  jprail: { kind: 'dc', id: 'jprail', name: 'Type 95 charge rail', charge: 100, sink: 1.9, tubes: 1, reload: 5, rounds: 6, throw: 0, icon: 'dc', size: 1, train: 0, engage: 120, armor: 0 },
  jpthrow: { kind: 'dc', id: 'jpthrow', name: 'Type 94 thrower', charge: 100, sink: 1.9, tubes: 1, reload: 25, rounds: 6, throw: 75, icon: 'dc', size: 0.8, train: 0, engage: 120, armor: 0 },
  type91: { kind: 'torp', id: 'type91', name: 'Type 91 aerial torpedo', speed: 42, range: 2000, warhead: 235, tubes: 1, reload: 0, rounds: 1, wake: true, icon: 'torp', size: 0.4, train: 0, engage: 1300, armor: 0 },
  mk13: { kind: 'torp', id: 'mk13', name: 'Mk 13 aerial torpedo', speed: 33, range: 3700, warhead: 272, tubes: 1, reload: 0, rounds: 1, wake: true, icon: 'torp', size: 0.4, train: 0, engage: 1500, armor: 0 },
  fido: { kind: 'torp', id: 'fido', name: 'Mk 24 homing torpedo', speed: 12, range: 3700, warhead: 42, tubes: 1, reload: 0, rounds: 1, wake: false, icon: 'torp', size: 0.4, train: 0, engage: 1500, armor: 0, homing: 'passive', acq: 1200, asw: true },
  dbomb: { kind: 'dc', id: 'dbomb', name: '147 kg depth bomb', charge: 113, sink: 3.5, tubes: 4, reload: 0, rounds: 4, throw: 0, icon: 'dc', size: 1, train: 0, engage: 200, armor: 0 },
  ...MODERN, ...WEAPONS_WW1, ...WEAPONS_WW2B, ...WEAPONS_CW, ...WEAPONS_NEW, ...WEAPONS_MORE, ...WEAPONS_AIR,
};
