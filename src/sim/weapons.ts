export interface Gun {
  kind: 'gun'; id: string; name: string; cal: number; /** calibres */ len: number;
  mass: number; v0: number; maxElev: number; maxRange: number;
  /** rounds per minute per barrel */ rof: number; barrels: number; /** deg/s */ train: number;
  casing: boolean; ap: boolean; /** furthest range the crew will open fire on a surface target */ engage: number;
  rounds: number; icon: string; /** mount radius, m */ size: number; /** mount armor face, mm */ armor: number;
}
export interface Torpedo {
  kind: 'torp'; id: string; name: string; speed: number; range: number; warhead: number; tubes: number;
  reload: number; rounds: number; wake: boolean; icon: string; size: number; train: number; engage: number; armor: number;
}
export interface DepthCharge {
  kind: 'dc'; id: string; name: string; charge: number; sink: number; tubes: number; reload: number; rounds: number;
  /** m thrown abeam */ throw: number; icon: string; size: number; train: number; engage: number; armor: number;
}
export type Weapon = Gun | Torpedo | DepthCharge;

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
};
