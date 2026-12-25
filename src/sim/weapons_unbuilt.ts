import { WEAPONS } from './weapons.ts';
import type { Gun, Weapon } from './weapons.ts';

/* Guns of capital ships that were designed or begun and never finished. Several were built and fired on a range; the rest are paper guns, and their figures are the designers' or worked out from a neighbour. */
type G = Partial<Gun> & Pick<Gun, 'cal' | 'len' | 'mass' | 'v0' | 'maxElev' | 'maxRange' | 'rof' | 'barrels' | 'rounds' | 'size'>;
const gun = (id: string, name: string, g: G) => { WEAPONS[id] = { kind: 'gun', id, name, train: g.cal > 250 ? 3.5 : 7, casing: g.cal < 140, ap: g.cal > 70, engage: Math.round(g.maxRange * 0.72), icon: g.barrels > 2 ? 'turret3' : g.cal > 200 ? 'turret2' : 'dual', armor: 0, ...g } as Weapon; };
gun('uk16_45m2', '16"/45 Mk II triple', { cal: 406.4, len: 45, mass: 1077, v0: 747, maxElev: 40, maxRange: 36900, rof: 2, barrels: 3, rounds: 300, size: 8.8, armor: 330 });
gun('uk18_45tr', '18"/45 Mk II triple', { cal: 457.2, len: 45, mass: 1323, v0: 808, maxElev: 40, maxRange: 37000, rof: 1.5, barrels: 3, rounds: 240, size: 10, armor: 457 });
gun('uk20_42t', '20"/42 twin', { cal: 508, len: 42, mass: 1588, v0: 762, maxElev: 30, maxRange: 32000, rof: 1.2, barrels: 2, rounds: 80, size: 9, armor: 279 });
gun('us16_50t', '16"/50 Mk 2 twin', { cal: 406.4, len: 50, mass: 953, v0: 853, maxElev: 40, maxRange: 40850, rof: 1.5, barrels: 2, rounds: 200, size: 8, armor: 279 });
gun('us16_50o', '16"/50 Mk 2 triple', { cal: 406.4, len: 50, mass: 953, v0: 853, maxElev: 40, maxRange: 40850, rof: 1.5, barrels: 3, rounds: 300, size: 8.4, armor: 457 });
gun('us18_50tr', '18"/50 triple (1917 study)', { cal: 457.2, len: 50, mass: 1315, v0: 823, maxElev: 30, maxRange: 35500, rof: 1.2, barrels: 3, rounds: 300, size: 9.6, armor: 533 });
gun('jp46_45t', '46 cm/45 twin (No. 13 class)', { cal: 460, len: 45, mass: 1460, v0: 780, maxElev: 30, maxRange: 36000, rof: 1.5, barrels: 2, rounds: 200, size: 8.6, armor: 330 });
gun('jp51_45t', '51 cm/45 Type 98 twin', { cal: 510, len: 45, mass: 1950, v0: 760, maxElev: 45, maxRange: 43000, rof: 1.2, barrels: 2, rounds: 200, size: 10, armor: 800, train: 2 });
gun('de406_52t', '40.6 cm SK C/34 twin', { cal: 406.4, len: 52, mass: 1030, v0: 810, maxElev: 30, maxRange: 36800, rof: 2, barrels: 2, rounds: 260, size: 8.2, armor: 385, casing: true });
gun('de42_45t', '42 cm SK L/45 twin', { cal: 420, len: 45, mass: 1000, v0: 800, maxElev: 30, maxRange: 33000, rof: 1.7, barrels: 2, rounds: 180, size: 8, armor: 350, casing: true });
gun('fr340_45q', '340 mm/45 Mle 1912M quadruple', { cal: 340, len: 45, mass: 540, v0: 794, maxElev: 18, maxRange: 22500, rof: 2, barrels: 4, rounds: 400, size: 8.2, armor: 340, icon: 'turret4' });
gun('fr380_45tr', '380 mm/45 Mle 1935 triple', { cal: 380, len: 45, mass: 884, v0: 830, maxElev: 35, maxRange: 41700, rof: 1.7, barrels: 3, rounds: 312, size: 8.6, armor: 430, engage: 32000 });
gun('it381_40t', '381 mm/40 Ansaldo 1914 twin', { cal: 381, len: 40, mass: 884, v0: 700, maxElev: 20, maxRange: 19800, rof: 1.5, barrels: 2, rounds: 160, size: 7.4, armor: 400 });
gun('ru406_45q', '16"/45 Obukhov quadruple', { cal: 406.4, len: 45, mass: 1116, v0: 758, maxElev: 25, maxRange: 23600, rof: 1.5, barrels: 4, rounds: 320, size: 9.6, armor: 406 });
gun('ru406_50tr', '406 mm/50 B-37 in MK-1 triple', { cal: 406.4, len: 50, mass: 1108, v0: 830, maxElev: 45, maxRange: 45670, rof: 2, barrels: 3, rounds: 300, size: 9.2, armor: 495 });
gun('ru305_54tr', '305 mm/54 B-50 in MK-15 triple', { cal: 304.8, len: 54, mass: 470, v0: 900, maxElev: 45, maxRange: 47580, rof: 3, barrels: 3, rounds: 300, size: 7.6, armor: 305 });
gun('ru305_61tr', '305 mm/61 SM-33 in SM-31 triple', { cal: 304.8, len: 61, mass: 467, v0: 950, maxElev: 45, maxRange: 53000, rof: 3.3, barrels: 3, rounds: 240, size: 8, armor: 240 });
gun('ru152_57t', '152 mm/57 B-38 in MK-17 twin', { cal: 152.4, len: 57, mass: 55, v0: 950, maxElev: 45, maxRange: 30085, rof: 7, barrels: 2, rounds: 340, size: 4.2, armor: 100 });
gun('ru100_56t', '100 mm/56 B-54 in MZ-14 twin', { cal: 100, len: 56, mass: 15.6, v0: 895, maxElev: 45, maxRange: 22400, rof: 16, barrels: 2, rounds: 800, size: 3, armor: 40, train: 12 });
gun('ru37q', '37 mm 46-K quadruple', { cal: 37, len: 67, mass: 0.73, v0: 880, maxElev: 42, maxRange: 8400, engage: 4000, rof: 160, barrels: 4, rounds: 4000, size: 2.4, train: 17, ap: false, icon: 'aa' });
gun('nl120_45t', '120 mm/45 Bofors twin, high-angle', { cal: 120, len: 45, mass: 24, v0: 900, maxElev: 45, maxRange: 19500, rof: 10, barrels: 2, rounds: 600, size: 3, armor: 13, train: 12 });
