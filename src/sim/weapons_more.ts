import type { DepthCharge, Gun, Missile, Torpedo, Weapon } from './weapons.ts';

/* Mounts carried by many classes in the books, ready for ships that are still to be added.
   Ids: nation, bore, calibre length, then t twin, tr triple, q quad, s single, c casemate or hull mount. */
type G = Partial<Gun> & Pick<Gun, 'cal' | 'len' | 'mass' | 'v0' | 'maxElev' | 'maxRange' | 'rof' | 'barrels' | 'rounds' | 'size'>;
type M = Partial<Missile> & Pick<Missile, 'role' | 'speed' | 'range' | 'warhead'>;
export const WEAPONS_MORE: Record<string, Weapon> = {};
const put = (w: Weapon) => { WEAPONS_MORE[w.id] = w; };
/** Main and secondary turrets of armoured ships. */
const heavy = (id: string, name: string, g: G) => put({ kind: 'gun', id, name, train: g.cal > 250 ? 4 : 6, casing: false, ap: true, engage: Math.round(g.maxRange * (g.cal > 250 ? 0.85 : 0.75)), icon: g.barrels > 3 ? 'turret4' : g.barrels > 2 ? 'turret3' : 'turret2', armor: 150, ...g });
/** Destroyer guns, secondaries and long-range anti-aircraft guns. */
const small = (id: string, name: string, g: G) => put({ kind: 'gun', id, name, train: 12, casing: true, ap: g.cal > 110, engage: Math.round(g.maxRange * 0.7), icon: g.barrels > 1 ? 'dual' : 'single', armor: 4, ...g });
/** Close-range automatic guns. */
const auto = (id: string, name: string, engage: number, g: G) => put({ kind: 'gun', id, name, train: 40, casing: true, ap: false, engage, icon: 'aa', armor: 0, ...g });
const msl = (id: string, name: string, m: M) => put({ kind: 'msl', id, name, min: 1500, alt: 15, term: 5, seek: 12000, tubes: 4, reload: 0, gap: 3, rounds: m.tubes ?? 4, launcher: 'box', pk: 0.7, ceil: 0, channels: 0, rcs: 0.1, train: 0, icon: m.role === 'sam' ? 'sam' : m.role === 'asw' ? 'asw' : 'ssm', size: 2, engage: m.range * 0.9, armor: 0, len: 5, dia: 0.34, ...m });
const torp = (id: string, name: string, tubes: number, speed: number, range: number, warhead: number, size: number, o: Partial<Torpedo> = {}) => put({ kind: 'torp', id, name, speed, range, warhead, tubes, reload: 0, rounds: tubes, wake: true, icon: 'torp', size, train: size > 1 ? 10 : 0, engage: Math.min(range * 0.8, 6000), armor: 0, ...o });
const dc = (id: string, name: string, d: Partial<DepthCharge> & Pick<DepthCharge, 'charge' | 'rounds' | 'tubes'>) => put({ kind: 'dc', id, name, sink: 2.7, reload: 60, throw: 0, icon: 'dc', size: 1.6, train: 0, engage: 120, armor: 0, ...d });
const SAM = { role: 'sam' as const, launcher: 'arm' as const }, ACT = { homing: 'active' as const, acq: 1500, asw: true, wake: false };

// ---- United States, guns
heavy('us14_45tr', '14"/45 triple', { cal: 355.6, len: 45, mass: 680, v0: 792, maxElev: 30, maxRange: 31360, rof: 1.75, barrels: 3, rounds: 300, size: 7.6, armor: 457 });
heavy('us14_45t', '14"/45 twin', { cal: 355.6, len: 45, mass: 680, v0: 792, maxElev: 15, maxRange: 21000, rof: 1.75, barrels: 2, rounds: 200, size: 6.8, armor: 406 });
heavy('us14_50tr', '14"/50 triple', { cal: 355.6, len: 50, mass: 680, v0: 823, maxElev: 30, maxRange: 33650, rof: 1.75, barrels: 3, rounds: 300, size: 7.8, armor: 457 });
heavy('us16_45t', '16"/45 Mk 5 twin', { cal: 406.4, len: 45, mass: 1016, v0: 768, maxElev: 30, maxRange: 32000, rof: 1.5, barrels: 2, rounds: 200, size: 7.6, armor: 457 });
heavy('us12_45t', '12"/45 Mk 5 twin', { cal: 304.8, len: 45, mass: 394.6, v0: 823, maxElev: 15, maxRange: 18290, rof: 2, barrels: 2, rounds: 200, size: 6.4, armor: 305 });
heavy('us12_50t', '12"/50 Mk 7 twin', { cal: 304.8, len: 50, mass: 394.6, v0: 884, maxElev: 15, maxRange: 21950, rof: 2, barrels: 2, rounds: 200, size: 6.6, armor: 305 });
heavy('us12_50tr', '12"/50 Mk 8 triple', { cal: 304.8, len: 50, mass: 517, v0: 762, maxElev: 45, maxRange: 35270, rof: 2.7, barrels: 3, train: 5, rounds: 498, size: 7.4, armor: 325 });
heavy('us8_55t', '8"/55 Mk 9 twin', { cal: 203.2, len: 55, mass: 118, v0: 853, maxElev: 41, maxRange: 29130, rof: 3.5, barrels: 2, rounds: 200, size: 4.6, armor: 64 });
heavy('us8_55n', '8"/55 Mk 9 triple, light gunhouse', { cal: 203.2, len: 55, mass: 118, v0: 853, maxElev: 41, maxRange: 29130, rof: 3.5, barrels: 3, rounds: 300, size: 5.2, armor: 64 });
heavy('us8_55rf', '8"/55 RF Mk 16 triple', { cal: 203.2, len: 55, mass: 152, v0: 762, maxElev: 41, maxRange: 27480, rof: 10, barrels: 3, rounds: 450, size: 6.2, armor: 203, casing: true });
heavy('us8_45t', '8"/45 Mk 6 twin', { cal: 203.2, len: 45, mass: 118, v0: 838, maxElev: 20, maxRange: 20570, rof: 2, barrels: 2, rounds: 250, size: 4.2, armor: 165 });
heavy('us6_47dp', '6"/47 DP Mk 16 twin', { cal: 152.4, len: 47, mass: 59, v0: 762, maxElev: 45, maxRange: 23880, rof: 12, barrels: 2, train: 25, rounds: 600, size: 4.4, armor: 165, casing: true });
heavy('us6_53t', '6"/53 Mk 12 twin', { cal: 152.4, len: 53, mass: 47.6, v0: 914, maxElev: 30, maxRange: 23130, rof: 6, barrels: 2, rounds: 400, size: 3.4, armor: 25 });
small('us6_53c', '6"/53 Mk 12 casemate', { cal: 152.4, len: 53, mass: 47.6, v0: 914, maxElev: 20, maxRange: 19300, rof: 6, barrels: 1, casing: false, rounds: 200, size: 2.6, armor: 25 });
small('us5_51', '5"/51 Mk 8 single', { cal: 127, len: 51, mass: 22.7, v0: 960, maxElev: 20, maxRange: 14490, rof: 8, barrels: 1, casing: false, rounds: 240, size: 2.3, armor: 0 });
small('us5_51c', '5"/51 Mk 8 casemate', { cal: 127, len: 51, mass: 22.7, v0: 960, maxElev: 15, maxRange: 12850, rof: 8, barrels: 1, casing: false, rounds: 240, size: 2.4, armor: 25 });
small('us5_54s', '5"/54 Mk 39 single', { cal: 127, len: 54, mass: 31.8, v0: 808, maxElev: 45, maxRange: 23690, rof: 15, barrels: 1, train: 30, rounds: 350, size: 2.8, armor: 19 });
small('us5_54rf', '5"/54 Mk 42 single', { cal: 127, len: 54, mass: 31.8, v0: 808, maxElev: 45, maxRange: 23690, rof: 28, barrels: 1, train: 40, rounds: 600, size: 2.9, armor: 6 });
small('us4_50', '4"/50 Mk 9 single', { cal: 101.6, len: 50, mass: 15, v0: 884, maxElev: 20, maxRange: 14560, rof: 9, barrels: 1, rounds: 300, size: 1.8, armor: 0 });
small('us3_70', '3"/70 Mk 37 twin', { cal: 76.2, len: 70, mass: 6.8, v0: 1036, maxElev: 45, maxRange: 17830, rof: 45, barrels: 2, train: 24, rounds: 600, size: 2.5 });
small('us3_50rf', '3"/50 RF Mk 34 single', { cal: 76.2, len: 50, mass: 5.9, v0: 823, maxElev: 45, maxRange: 13350, rof: 45, barrels: 1, train: 24, rounds: 400, size: 1.9, armor: 0 });
auto('us40s', '40 mm Bofors single, Mk 3', 4500, { cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 42, maxRange: 10180, rof: 120, barrels: 1, train: 30, rounds: 1500, size: 1.4 });
auto('us20t', '20 mm Oerlikon twin, Mk 24', 1500, { cal: 20, len: 70, mass: 0.123, v0: 835, maxElev: 35, maxRange: 4389, rof: 300, barrels: 2, train: 60, rounds: 4000, size: 0.9 });
auto('us50s', '.50 cal Browning M2', 1100, { cal: 12.7, len: 90, mass: 0.0459, v0: 893, maxElev: 35, maxRange: 6600, rof: 500, barrels: 1, train: 80, rounds: 3000, size: 0.6 });
auto('us25', '25 mm Mk 38 Bushmaster', 2300, { cal: 25, len: 87, mass: 0.184, v0: 1100, maxElev: 35, maxRange: 6800, rof: 175, barrels: 1, train: 60, rounds: 700, size: 1.1 });
auto('us30', '30 mm Mk 46', 3000, { cal: 30, len: 75, mass: 0.36, v0: 1080, maxElev: 35, maxRange: 6500, rof: 200, barrels: 1, train: 60, rounds: 400, size: 1.4 });
small('us57', '57 mm Mk 110', { cal: 57, len: 70, mass: 2.4, v0: 1035, maxElev: 45, maxRange: 17000, rof: 220, barrels: 1, train: 57, rounds: 1000, size: 2.1, engage: 9000 });
// ---- United States, missiles and anti-submarine weapons
msl('tartar', 'Tartar RIM-24, Mk 13 launcher', { ...SAM, speed: 610, range: 30000, min: 2500, warhead: 52, ceil: 20000, tubes: 1, rounds: 40, reload: 8, gap: 8, train: 60, size: 2.6, channels: 2, pk: 0.5, len: 4.6, dia: 0.34 });
msl('tartar11', 'Tartar RIM-24, Mk 11 twin launcher', { ...SAM, speed: 610, range: 30000, min: 2500, warhead: 52, ceil: 20000, tubes: 2, rounds: 42, reload: 15, gap: 2, train: 45, size: 2.8, channels: 2, pk: 0.5, len: 4.6, dia: 0.34 });
msl('sm1mk22', 'Standard SM-1MR, Mk 22 launcher', { ...SAM, speed: 830, range: 38000, min: 2500, warhead: 62, ceil: 18000, tubes: 1, rounds: 16, reload: 10, gap: 10, train: 60, size: 2.4, channels: 1, pk: 0.58, len: 4.5, dia: 0.34 });
msl('sm1er', 'Standard SM-1ER, Mk 10 launcher', { ...SAM, speed: 860, range: 65000, min: 3000, warhead: 62, ceil: 24000, tubes: 2, rounds: 40, reload: 30, gap: 1, train: 30, size: 3.4, channels: 4, pk: 0.6, len: 8, dia: 0.34 });
msl('sm2mk26', 'Standard SM-2MR, Mk 26 launcher', { ...SAM, speed: 1100, range: 74000, min: 3000, warhead: 62, ceil: 24000, tubes: 2, rounds: 44, reload: 10, gap: 1, train: 90, size: 2.9, channels: 8, pk: 0.7, len: 4.7, dia: 0.34 });
msl('bpdms', 'Sea Sparrow, Mk 25 launcher', { ...SAM, speed: 830, range: 11000, min: 1500, warhead: 30, ceil: 5000, tubes: 8, rounds: 8, gap: 2, train: 40, size: 2.6, channels: 1, pk: 0.45, len: 3.7, dia: 0.2 });
msl('mk48vls', 'Sea Sparrow, Mk 48 vertical launcher', { role: 'sam', launcher: 'vls', speed: 830, range: 15000, min: 1200, warhead: 40, ceil: 5000, tubes: 16, gap: 1.2, size: 3, channels: 2, pk: 0.6, len: 3.7, dia: 0.2 });
msl('mk57', 'Evolved Sea Sparrow, Mk 57 cells', { role: 'sam', launcher: 'vls', speed: 1200, range: 50000, min: 1000, warhead: 39, ceil: 15000, tubes: 4, rounds: 16, gap: 0.8, size: 2.2, channels: 2, pk: 0.74, len: 3.7, dia: 0.25 });
msl('mk57sm2', 'Standard SM-2MR, Mk 57 cells', { role: 'sam', launcher: 'vls', speed: 1100, range: 120000, min: 3000, warhead: 62, ceil: 24000, tubes: 4, gap: 1.2, size: 2.2, channels: 2, pk: 0.72, len: 4.7 });
msl('mk57mst', 'Tomahawk, Mk 57 cells', { role: 'ssm', launcher: 'vls', speed: 245, range: 1500000, warhead: 454, alt: 20, term: 4, seek: 24000, tubes: 4, gap: 4, size: 2.2, len: 6.2, dia: 0.52, engage: 460000 });
msl('mk57asr', 'ASROC, Mk 57 cells', { role: 'asw', launcher: 'vls', speed: 300, range: 12000, min: 1000, warhead: 44, alt: 900, term: 300, tubes: 4, gap: 4, size: 2.2, payload: 'mk46air', len: 4.9 });
msl('sm2d', 'Standard SM-2MR, Mk 41 cells', { role: 'sam', launcher: 'vls', speed: 1100, range: 120000, min: 3000, warhead: 62, ceil: 24000, tubes: 24, gap: 1.2, size: 4, channels: 6, pk: 0.72, len: 4.7 });
msl('asrocm', 'ASROC, Mk 41 module', { role: 'asw', launcher: 'vls', speed: 300, range: 12000, min: 1000, warhead: 44, alt: 900, term: 300, tubes: 8, gap: 4, size: 0.5, payload: 'mk46air', len: 4.9 });
msl('mstvpt', 'Maritime Strike Tomahawk, payload tubes', { role: 'ssm', launcher: 'vls', speed: 245, range: 1500000, warhead: 454, alt: 20, term: 4, seek: 24000, tubes: 12, gap: 4, size: 0.5, len: 6.2, dia: 0.52, engage: 460000 });
msl('nsm', 'Naval Strike Missile', { role: 'ssm', speed: 290, range: 185000, warhead: 125, alt: 12, term: 3, seek: 20000, len: 4, dia: 0.4, rcs: 0.02 });
msl('regulus', 'Regulus I', { role: 'ssm', speed: 270, range: 925000, min: 9000, warhead: 1400, alt: 10000, term: 3000, seek: 20000, tubes: 1, rounds: 3, reload: 900, size: 4, len: 10.4, dia: 1.42, rcs: 4, nuke: 2000, engage: 300000 });
dc('alfa', 'Weapon Alpha Mk 108', { charge: 113, rounds: 22, tubes: 1, reload: 5, sink: 12, fwd: 725, near: 230, scatter: 15, size: 2.2, train: 30, engage: 700 });
dc('mousetrap', 'Mousetrap Mk 22', { charge: 14, rounds: 32, tubes: 8, reload: 180, sink: 7, fwd: 270, near: 180, scatter: 20, size: 1.2, engage: 270 });
torp('us21tr', '21" Mk 8 triple tubes', 3, 36, 14630, 211, 2, { engage: 5000 }); torp('us21t', '21" Mk 11 twin tubes', 2, 46, 5490, 227, 1.8);

// ---- Britain, guns
heavy('uk12_50t', '12"/50 Mk XI twin', { cal: 304.8, len: 50, mass: 386, v0: 865, maxElev: 15, maxRange: 19380, rof: 1.5, barrels: 2, rounds: 200, size: 6.6, armor: 279 });
heavy('uk15_42a', '15"/42 Mk I/N twin, Vanguard', { cal: 381, len: 42, mass: 879, v0: 752, maxElev: 30, maxRange: 26520, rof: 2, barrels: 2, rounds: 200, size: 7.4, armor: 330 });
heavy('uk92_47t', '9.2"/47 Mk X twin', { cal: 233.7, len: 47, mass: 172, v0: 853, maxElev: 15, maxRange: 14200, rof: 2, barrels: 2, rounds: 200, size: 4.8, armor: 190 });
small('uk92_47', '9.2"/47 Mk X single', { cal: 233.7, len: 47, mass: 172, v0: 853, maxElev: 15, maxRange: 14200, rof: 2, barrels: 1, casing: false, rounds: 100, size: 3.6, armor: 190, train: 5 });
small('uk75_45', '7.5"/45 Mk VI single', { cal: 190.5, len: 45, mass: 90.7, v0: 844, maxElev: 30, maxRange: 19300, rof: 5, barrels: 1, casing: false, rounds: 100, size: 3, armor: 25, train: 6 });
heavy('uk8_50', '8"/50 Mk VIII twin', { cal: 203.2, len: 50, mass: 116, v0: 855, maxElev: 45, maxRange: 28030, rof: 4, barrels: 2, rounds: 250, size: 4.4, armor: 25 });
heavy('uk6_50l', '6"/50 Mk XXIII twin, Mk XXI mounting', { cal: 152.4, len: 50, mass: 50.8, v0: 841, maxElev: 45, maxRange: 23300, rof: 6, barrels: 2, rounds: 400, size: 3.8, armor: 25, casing: true });
heavy('uk6_50n', '6"/50 QF Mk N5 twin, Mk 26 mounting', { cal: 152.4, len: 50, mass: 58.9, v0: 768, maxElev: 45, maxRange: 22860, rof: 15, barrels: 2, train: 40, rounds: 400, size: 4.6, armor: 76, casing: true });
heavy('uk525d', '5.25"/50 QF Mk I twin, Dido', { cal: 133.4, len: 50, mass: 36.3, v0: 814, maxElev: 45, maxRange: 22010, rof: 8, barrels: 2, train: 10, rounds: 680, size: 3.2, armor: 25, casing: true });
small('uk47_50t', '4.7"/50 QF Mk XI twin', { cal: 119.4, len: 50, mass: 28.1, v0: 774, maxElev: 45, maxRange: 19420, rof: 10, barrels: 2, rounds: 500, size: 3, armor: 12 });
small('uk47_45s', '4.7"/45 QF Mk IX single', { cal: 119.4, len: 45, mass: 22.7, v0: 808, maxElev: 40, maxRange: 15520, rof: 10, barrels: 1, rounds: 250, size: 2.1, armor: 3 });
small('uk47_40', '4.7"/43 QF Mk VIII single', { cal: 119.4, len: 40, mass: 22.7, v0: 749, maxElev: 45, maxRange: 14780, rof: 10, barrels: 1, rounds: 250, size: 2.2, armor: 0 });
small('uk45_4t', '4.5"/45 QF Mk IV twin, Battle', { cal: 114, len: 45, mass: 24.95, v0: 746, maxElev: 45, maxRange: 18970, rof: 12, barrels: 2, train: 20, rounds: 700, size: 3 });
small('uk45_5', '4.5"/45 QF Mk V single', { cal: 114, len: 45, mass: 24.95, v0: 746, maxElev: 45, maxRange: 18970, rof: 14, barrels: 1, train: 20, rounds: 300, size: 2.2 });
small('uk45_6', '4.5"/45 QF Mk 6 twin', { cal: 114, len: 45, mass: 24.95, v0: 746, maxElev: 45, maxRange: 18970, rof: 20, barrels: 2, train: 40, rounds: 700, size: 3 });
small('uk4_45h', '4"/45 QF Mk V high-angle', { cal: 101.6, len: 45, mass: 14.1, v0: 728, maxElev: 45, maxRange: 15000, rof: 10, barrels: 1, rounds: 150, size: 1.9, armor: 0 });
small('uk4_45m', '4"/45 QF Mk XVI twin, Mk XIX mounting', { cal: 101.6, len: 45, mass: 15.9, v0: 811, maxElev: 45, maxRange: 18150, rof: 12, barrels: 2, train: 15, rounds: 500, size: 2.4 });
small('uk3_70', '3"/70 QF Mk N1 twin, Mk 6', { cal: 76.2, len: 70, mass: 6.8, v0: 1036, maxElev: 45, maxRange: 17830, rof: 60, barrels: 2, train: 50, rounds: 700, size: 2.7 });
auto('uk40s', '40 mm Bofors single, Mk 7', 4500, { cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 42, maxRange: 10180, rof: 120, barrels: 1, train: 50, rounds: 1000, size: 1.4 });
auto('uk40t', '40 mm Bofors twin, Mk 5', 4500, { cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 42, maxRange: 10180, rof: 120, barrels: 2, train: 35, rounds: 2500, size: 1.8 });
auto('uk40h', '40 mm Bofors twin, Hazemeyer Mk IV', 4500, { cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 42, maxRange: 10180, rof: 120, barrels: 2, train: 25, rounds: 2500, size: 1.9 });
auto('uk40x', '40 mm Bofors sextuple, Mk 6', 4500, { cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 42, maxRange: 10180, rof: 120, barrels: 6, train: 35, rounds: 9000, size: 2.8 });
auto('uk20t', '20 mm Oerlikon twin, Mk V', 1500, { cal: 20, len: 70, mass: 0.123, v0: 835, maxElev: 35, maxRange: 4389, rof: 300, barrels: 2, train: 50, rounds: 4000, size: 1.1 });
auto('uk05q', '0.5" Vickers quadruple', 900, { cal: 12.7, len: 62, mass: 0.0376, v0: 768, maxElev: 40, maxRange: 4570, rof: 450, barrels: 4, train: 60, rounds: 8000, size: 1 });
auto('uk30b', '30 mm DS30B', 3000, { cal: 30, len: 75, mass: 0.36, v0: 1080, maxElev: 40, maxRange: 9000, rof: 650, barrels: 1, train: 55, rounds: 640, size: 1.3 });
auto('uk20b', '20 mm GAM-BO1', 1600, { cal: 20, len: 85, mass: 0.122, v0: 1100, maxElev: 35, maxRange: 5800, rof: 900, barrels: 1, train: 60, rounds: 1000, size: 0.8 });
// ---- Britain, missiles and tubes
msl('seaceptor', 'Sea Ceptor, vertical launch', { role: 'sam', launcher: 'vls', active: true, speed: 1000, range: 25000, min: 500, warhead: 10, ceil: 10000, tubes: 32, gap: 1, size: 3, pk: 0.78, len: 3.2, dia: 0.17 });
msl('seawolfvl', 'Sea Wolf GWS 26, vertical launch', { role: 'sam', launcher: 'vls', speed: 850, range: 10000, min: 700, warhead: 14, ceil: 3500, tubes: 32, gap: 1.5, size: 3, channels: 2, pk: 0.78, len: 3, dia: 0.18 });
torp('ukt5', '21" Mk IX pentad tubes', 5, 41, 10050, 340, 2.3, { engage: 5500 }); torp('uk21t', '21" Mk IV twin tubes', 2, 35, 7300, 234, 1.8);

// ---- Germany
heavy('de28_45t', '28 cm SK L/45 twin', { cal: 283, len: 45, mass: 302, v0: 855, maxElev: 20, maxRange: 20400, rof: 3, barrels: 2, rounds: 165, size: 6.2, armor: 230 });
heavy('de28_40t', '28 cm SK L/40 twin', { cal: 283, len: 40, mass: 240, v0: 820, maxElev: 30, maxRange: 18830, rof: 2, barrels: 2, rounds: 170, size: 5.6, armor: 250 });
small('de17_40c', '17 cm SK L/40 casemate', { cal: 172.6, len: 40, mass: 64, v0: 850, maxElev: 22, maxRange: 14500, rof: 5, barrels: 1, rounds: 130, size: 2.6, armor: 170 });
small('de128_45', '12.8 cm SK C/34 single', { cal: 128, len: 45, mass: 28, v0: 830, maxElev: 30, maxRange: 17400, rof: 15, barrels: 1, train: 10, rounds: 120, size: 2.3 });
small('de105_65s', '10.5 cm SK C/32 single', { cal: 105, len: 45, mass: 15.1, v0: 785, maxElev: 45, maxRange: 15175, rof: 15, barrels: 1, rounds: 240, size: 2 });
auto('de37s', '3.7 cm Flak M42 single', 3500, { cal: 37, len: 69, mass: 0.64, v0: 865, maxElev: 40, maxRange: 6400, rof: 160, barrels: 1, train: 30, rounds: 2000, size: 1.2 });
auto('de37m', '3.7 cm Flak M42 twin', 3500, { cal: 37, len: 69, mass: 0.64, v0: 865, maxElev: 40, maxRange: 6400, rof: 160, barrels: 2, train: 30, rounds: 4000, size: 1.3 });
auto('de20q', '2 cm Flakvierling C/38', 1700, { cal: 20, len: 65, mass: 0.132, v0: 875, maxElev: 36, maxRange: 4900, rof: 220, barrels: 4, train: 50, rounds: 8000, size: 1.3 });
auto('de20t', '2 cm Flakzwilling C/38', 1700, { cal: 20, len: 65, mass: 0.132, v0: 875, maxElev: 36, maxRange: 4900, rof: 220, barrels: 2, train: 50, rounds: 4000, size: 1 });
auto('de40', '4 cm Flak 28 Bofors', 4500, { cal: 40, len: 56, mass: 0.96, v0: 854, maxElev: 42, maxRange: 9600, rof: 120, barrels: 1, train: 40, rounds: 1500, size: 1.4 });
auto('de27', '27 mm MLG 27', 2500, { cal: 27, len: 64, mass: 0.26, v0: 1100, maxElev: 35, maxRange: 5500, rof: 1700, barrels: 1, train: 60, rounds: 90, size: 1 });

// ---- Japan
heavy('jp30_45t', '12"/45 41st Year twin', { cal: 304.8, len: 45, mass: 386, v0: 800, maxElev: 20, maxRange: 20000, rof: 1.5, barrels: 2, rounds: 170, size: 6.2, armor: 254 });
heavy('jp15_50t', '15 cm/50 41st Year twin', { cal: 152.4, len: 50, mass: 45.4, v0: 850, maxElev: 45, maxRange: 21000, rof: 5, barrels: 2, rounds: 300, size: 3.8, armor: 19 });
heavy('jp14_50t', '14 cm/50 3rd Year twin', { cal: 140, len: 50, mass: 38, v0: 850, maxElev: 35, maxRange: 19750, rof: 6, barrels: 2, rounds: 240, size: 3.5, armor: 10 });
small('jp14_50', '14 cm/50 3rd Year single', { cal: 140, len: 50, mass: 38, v0: 850, maxElev: 25, maxRange: 17500, rof: 6, barrels: 1, casing: false, rounds: 120, size: 2.5, armor: 20 });
small('jp12_45', '12 cm/45 3rd Year single', { cal: 120, len: 45, mass: 20.4, v0: 825, maxElev: 33, maxRange: 16000, rof: 5, barrels: 1, rounds: 120, size: 2.1, armor: 3 });
small('jp12_45h', '12 cm/45 10th Year high-angle', { cal: 120, len: 45, mass: 20.4, v0: 825, maxElev: 45, maxRange: 16000, rof: 10, barrels: 1, rounds: 200, size: 2.1, armor: 0 });
small('jp127s', '12.7 cm/40 Type 89 single', { cal: 127, len: 40, mass: 23, v0: 725, maxElev: 45, maxRange: 14800, rof: 10, barrels: 1, train: 8, rounds: 250, size: 2.1, ap: false, armor: 0 });
small('jp8_60', '8 cm/60 Type 98 twin', { cal: 76.2, len: 60, mass: 5.99, v0: 900, maxElev: 45, maxRange: 13600, rof: 25, barrels: 2, train: 16, rounds: 500, size: 2.3 });
auto('jp25s', '25 mm Type 96 single', 2500, { cal: 25, len: 60, mass: 0.25, v0: 900, maxElev: 42, maxRange: 7500, rof: 110, barrels: 1, train: 40, rounds: 1500, size: 0.9 });
auto('jp13t', '13.2 mm Type 93 twin', 1000, { cal: 13.2, len: 76, mass: 0.052, v0: 800, maxElev: 40, maxRange: 6000, rof: 250, barrels: 2, train: 50, rounds: 3000, size: 0.9 });
auto('jp40t', '40 mm Vickers twin, Type 91', 2500, { cal: 40, len: 39, mass: 0.91, v0: 600, maxElev: 42, maxRange: 6500, rof: 60, barrels: 2, train: 20, rounds: 2000, size: 1.4 });
torp('jp61t', '61 cm 8th Year twin tubes', 2, 38, 10000, 346, 2.1, { rounds: 4, reload: 1500 }); torp('jp53t', '53 cm 6th Year twin tubes', 2, 36, 7000, 203, 1.8, { rounds: 4, reload: 1500 }); torp('jp53tr', '53 cm 6th Year triple tubes', 3, 36, 7000, 203, 2);
msl('ssm1b', 'Type 90 (SSM-1B)', { role: 'ssm', speed: 320, range: 150000, warhead: 225, alt: 12, term: 4, seek: 20000, len: 5.1, dia: 0.35 });

// ---- Italy
heavy('it381_50', '381 mm/50 Ansaldo 1934 triple', { cal: 381, len: 50, mass: 885, v0: 850, maxElev: 36, maxRange: 42260, rof: 1.3, barrels: 3, train: 6, rounds: 222, size: 8.2, armor: 380, engage: 32000 });
heavy('it320_44tr', '320 mm/44 Ansaldo 1934 triple', { cal: 320, len: 44, mass: 525, v0: 830, maxElev: 27, maxRange: 28600, rof: 2, barrels: 3, train: 5, rounds: 300, size: 7, armor: 280 });
heavy('it320_44t', '320 mm/44 Ansaldo 1934 twin', { cal: 320, len: 44, mass: 525, v0: 830, maxElev: 27, maxRange: 28600, rof: 2, barrels: 2, train: 5, rounds: 200, size: 6.4, armor: 280 });
heavy('it305_46tr', '305 mm/46 triple', { cal: 304.8, len: 46, mass: 452, v0: 840, maxElev: 20, maxRange: 24000, rof: 1.5, barrels: 3, rounds: 210, size: 6.8, armor: 280 });
heavy('it305_46t', '305 mm/46 twin', { cal: 304.8, len: 46, mass: 452, v0: 840, maxElev: 20, maxRange: 24000, rof: 1.5, barrels: 2, rounds: 140, size: 6.2, armor: 280 });
heavy('it203_53', '203 mm/53 Ansaldo twin', { cal: 203, len: 53, mass: 125.3, v0: 900, maxElev: 45, maxRange: 31500, rof: 3.5, barrels: 2, rounds: 320, size: 4.6, armor: 150 });
heavy('it203_50', '203 mm/50 Ansaldo 1924 twin', { cal: 203, len: 50, mass: 125.3, v0: 840, maxElev: 45, maxRange: 28000, rof: 3, barrels: 2, rounds: 320, size: 4.4, armor: 100 });
heavy('it152_55tr', '152 mm/55 triple', { cal: 152.4, len: 55, mass: 50, v0: 910, maxElev: 45, maxRange: 25740, rof: 4.5, barrels: 3, rounds: 630, size: 4.6, armor: 145 });
heavy('it152_55t', '152 mm/55 twin', { cal: 152.4, len: 55, mass: 50, v0: 910, maxElev: 45, maxRange: 25740, rof: 4.5, barrels: 2, rounds: 420, size: 4.2, armor: 135 });
heavy('it152_53t', '152 mm/53 twin', { cal: 152.4, len: 53, mass: 47.5, v0: 850, maxElev: 45, maxRange: 24600, rof: 5, barrels: 2, rounds: 400, size: 3.8, armor: 23 });
heavy('it135_45t', '135 mm/45 twin', { cal: 135, len: 45, mass: 32.7, v0: 825, maxElev: 45, maxRange: 19600, rof: 6, barrels: 2, train: 10, rounds: 600, size: 3.4, armor: 20, casing: true });
heavy('it135_45tr', '135 mm/45 triple', { cal: 135, len: 45, mass: 32.7, v0: 825, maxElev: 45, maxRange: 19600, rof: 6, barrels: 3, train: 8, rounds: 620, size: 4.2, armor: 120, casing: true });
small('it120_50t', '120 mm/50 twin', { cal: 120, len: 50, mass: 23.5, v0: 920, maxElev: 33, maxRange: 19600, rof: 7, barrels: 2, train: 8, rounds: 360, size: 2.8 });
small('it120_45t', '120 mm/45 twin', { cal: 120, len: 45, mass: 23.2, v0: 850, maxElev: 33, maxRange: 15500, rof: 6, barrels: 2, train: 8, rounds: 360, size: 2.7 });
small('it100_47t', '100 mm/47 OTO twin', { cal: 100, len: 47, mass: 13.8, v0: 850, maxElev: 45, maxRange: 15240, rof: 9, barrels: 2, train: 10, rounds: 500, size: 2.5, ap: false });
small('it100_47s', '100 mm/47 OTO 1937 single', { cal: 100, len: 47, mass: 13.8, v0: 850, maxElev: 45, maxRange: 15240, rof: 9, barrels: 1, train: 10, rounds: 200, size: 2 });
small('it90_50', '90 mm/50 Ansaldo 1938 single', { cal: 90, len: 50, mass: 10.1, v0: 860, maxElev: 45, maxRange: 13000, rof: 12, barrels: 1, train: 20, rounds: 330, size: 2.1, armor: 12 });
auto('it37t', '37 mm/54 Breda twin', 3500, { cal: 37, len: 54, mass: 0.82, v0: 800, maxElev: 42, maxRange: 7800, rof: 120, barrels: 2, train: 20, rounds: 3000, size: 1.5 });
auto('it37s', '37 mm/54 Breda single', 3500, { cal: 37, len: 54, mass: 0.82, v0: 800, maxElev: 42, maxRange: 7800, rof: 120, barrels: 1, train: 30, rounds: 1500, size: 1.2 });
auto('it20t', '20 mm/65 Breda twin', 1600, { cal: 20, len: 65, mass: 0.135, v0: 840, maxElev: 38, maxRange: 5500, rof: 200, barrels: 2, train: 50, rounds: 4000, size: 1 });
small('it76_62m', '76 mm/62 MMI Allargato', { cal: 76.2, len: 62, mass: 6.3, v0: 925, maxElev: 45, maxRange: 18400, rof: 60, barrels: 1, train: 70, rounds: 300, size: 2 });
small('it76sr', '76 mm/62 Super Rapid, stealth shield', { cal: 76.2, len: 62, mass: 6.3, v0: 925, maxElev: 45, maxRange: 18400, rof: 120, barrels: 1, train: 60, rounds: 400, size: 2.3 });
small('it127_54', '127 mm/54 OTO Compact', { cal: 127, len: 54, mass: 31.8, v0: 808, maxElev: 45, maxRange: 23690, rof: 40, barrels: 1, train: 40, rounds: 500, size: 3 });
small('it127_64', '127 mm/64 OTO Lightweight', { cal: 127, len: 64, mass: 31.8, v0: 850, maxElev: 45, maxRange: 25000, rof: 32, barrels: 1, train: 30, rounds: 550, size: 2.9 });
auto('it40t', '40 mm/70 Breda twin, Dardo', 3500, { cal: 40, len: 70, mass: 0.96, v0: 1025, maxElev: 42, maxRange: 12500, rof: 300, barrels: 2, train: 90, rounds: 2000, size: 1.8 });
msl('aspide', 'Aspide, Albatros launcher', { ...SAM, speed: 850, range: 15000, min: 1000, warhead: 33, ceil: 6000, tubes: 8, rounds: 24, reload: 240, gap: 1.2, train: 45, size: 2.3, channels: 1, pk: 0.62, len: 3.7, dia: 0.2 });
msl('otomat', 'Otomat Mk 2, pair', { role: 'ssm', speed: 300, range: 160000, min: 6000, warhead: 210, alt: 20, term: 3, seek: 16000, tubes: 2, size: 2.4, len: 4.5, dia: 0.46 });
torp('it533tr', '533 mm triple tubes', 3, 43, 7000, 270, 2.1, { engage: 5500 }); torp('it450t', '450 mm twin tubes', 2, 44, 3000, 200, 1.7); torp('it533t', '533 mm twin tubes', 2, 43, 7000, 270, 1.9, { engage: 5500 });

// ---- France
heavy('fr380_45', '380 mm/45 Mle 1935 quadruple', { cal: 380, len: 45, mass: 884, v0: 830, maxElev: 35, maxRange: 41700, rof: 1.7, barrels: 4, train: 5, rounds: 416, size: 9, armor: 430, engage: 32000 });
heavy('fr330_50', '330 mm/50 Mle 1931 quadruple', { cal: 330, len: 50, mass: 560, v0: 870, maxElev: 35, maxRange: 41700, rof: 2, barrels: 4, train: 5, rounds: 440, size: 8.2, armor: 330, engage: 31000 });
heavy('fr340_45', '340 mm/45 Mle 1912 twin', { cal: 340, len: 45, mass: 575, v0: 780, maxElev: 23, maxRange: 26600, rof: 2, barrels: 2, rounds: 200, size: 6.8, armor: 340 });
heavy('fr305_45', '305 mm/45 Mle 1906 twin', { cal: 305, len: 45, mass: 432, v0: 783, maxElev: 23, maxRange: 26000, rof: 1.5, barrels: 2, rounds: 200, size: 6.2, armor: 290 });
heavy('fr203_50', '203 mm/50 Mle 1924 twin', { cal: 203, len: 50, mass: 134, v0: 820, maxElev: 45, maxRange: 31000, rof: 4, barrels: 2, rounds: 300, size: 4.6, armor: 30 });
heavy('fr155_50', '155 mm/50 Mle 1920 twin', { cal: 155, len: 50, mass: 56.5, v0: 850, maxElev: 40, maxRange: 26100, rof: 4, barrels: 2, rounds: 300, size: 4, armor: 30 });
heavy('fr152_55', '152 mm/55 Mle 1930 triple', { cal: 152.4, len: 55, mass: 54.2, v0: 870, maxElev: 45, maxRange: 26500, rof: 6, barrels: 3, train: 12, rounds: 660, size: 4.8, armor: 100, casing: true });
heavy('fr130_45q', '130 mm/45 Mle 1932 quadruple', { cal: 130, len: 45, mass: 32.1, v0: 800, maxElev: 45, maxRange: 20800, rof: 10, barrels: 4, train: 12, rounds: 1600, size: 4.4, armor: 135, casing: true });
heavy('fr130_45t', '130 mm/45 Mle 1932 twin', { cal: 130, len: 45, mass: 32.1, v0: 800, maxElev: 45, maxRange: 20800, rof: 10, barrels: 2, train: 12, rounds: 800, size: 3.4, armor: 20, casing: true });
heavy('fr138_50t', '138.6 mm/50 Mle 1934 twin', { cal: 138.6, len: 50, mass: 40.6, v0: 800, maxElev: 30, maxRange: 20000, rof: 7, barrels: 2, train: 10, rounds: 320, size: 3.6, armor: 10, casing: true });
small('fr138_50', '138.6 mm/50 Mle 1929 single', { cal: 138.6, len: 50, mass: 40.6, v0: 800, maxElev: 28, maxRange: 20000, rof: 10, barrels: 1, rounds: 200, size: 2.5 });
small('fr138_55c', '138.6 mm/55 Mle 1910 casemate', { cal: 138.6, len: 55, mass: 39.5, v0: 830, maxElev: 25, maxRange: 16100, rof: 5, barrels: 1, casing: false, rounds: 200, size: 2.5, armor: 180 });
small('fr130_40', '130 mm/40 Mle 1924 single', { cal: 130, len: 40, mass: 34.9, v0: 725, maxElev: 35, maxRange: 18700, rof: 5, barrels: 1, rounds: 150, size: 2.3 });
small('fr100_45t', '100 mm/45 Mle 1930 twin', { cal: 100, len: 45, mass: 13.5, v0: 765, maxElev: 45, maxRange: 15800, rof: 10, barrels: 2, rounds: 400, size: 2.4 });
small('fr100_45', '100 mm/45 Mle 1932 single', { cal: 100, len: 45, mass: 14.9, v0: 755, maxElev: 34, maxRange: 15000, rof: 10, barrels: 1, rounds: 200, size: 2 });
small('fr90_50t', '90 mm/50 Mle 1930 twin', { cal: 90, len: 50, mass: 9.5, v0: 850, maxElev: 45, maxRange: 15400, rof: 12, barrels: 2, rounds: 500, size: 2.2 });
small('fr90_50', '90 mm/50 Mle 1926 single', { cal: 90, len: 50, mass: 9.5, v0: 850, maxElev: 45, maxRange: 15400, rof: 12, barrels: 1, rounds: 250, size: 1.9 });
small('fr75_50', '75 mm/50 Mle 1922 single', { cal: 75, len: 50, mass: 5.93, v0: 850, maxElev: 45, maxRange: 14100, rof: 12, barrels: 1, rounds: 250, size: 1.6, armor: 0 });
auto('fr37t', '37 mm/50 Mle 1933 twin', 3000, { cal: 37, len: 50, mass: 0.725, v0: 850, maxElev: 45, maxRange: 7250, rof: 30, barrels: 2, train: 18, rounds: 2000, size: 1.3 });
auto('fr37s', '37 mm/50 Mle 1925 single', 3000, { cal: 37, len: 50, mass: 0.725, v0: 850, maxElev: 45, maxRange: 7250, rof: 25, barrels: 1, train: 25, rounds: 1000, size: 1.1 });
auto('fr13q', '13.2 mm Hotchkiss Mle 1929 quadruple', 1000, { cal: 13.2, len: 76, mass: 0.052, v0: 800, maxElev: 40, maxRange: 6000, rof: 250, barrels: 4, train: 50, rounds: 5000, size: 1.1 });
small('fr127_54t', '127 mm/54 Mle 1948 twin', { cal: 127, len: 54, mass: 31.8, v0: 808, maxElev: 45, maxRange: 22000, rof: 15, barrels: 2, train: 25, rounds: 700, size: 3.2 });
small('fr57_60t', '57 mm/60 Mle 1951 twin', { cal: 57, len: 60, mass: 2.96, v0: 865, maxElev: 45, maxRange: 13000, rof: 60, barrels: 2, train: 25, rounds: 1000, size: 2.2, engage: 6500 });
small('fr100_55', '100 mm/55 Mle 1953 or 1968', { cal: 100, len: 55, mass: 13.5, v0: 870, maxElev: 40, maxRange: 17000, rof: 60, barrels: 1, train: 40, rounds: 300, size: 2.3 });
auto('fr20', '20 mm Modèle F2', 1700, { cal: 20, len: 100, mass: 0.125, v0: 1050, maxElev: 35, maxRange: 6000, rof: 650, barrels: 1, train: 60, rounds: 600, size: 0.9 });
msl('crotale', 'Crotale Naval', { ...SAM, speed: 780, range: 13000, min: 700, warhead: 14, ceil: 5000, tubes: 8, rounds: 26, reload: 120, gap: 2.5, train: 90, size: 2.2, channels: 1, pk: 0.65, len: 2.9, dia: 0.16 });
msl('masurca', 'Masurca', { ...SAM, speed: 850, range: 55000, min: 5000, warhead: 120, ceil: 23000, tubes: 2, rounds: 48, reload: 40, gap: 3, train: 30, size: 3.6, channels: 2, pk: 0.55, len: 8.6, dia: 0.41 });
msl('mm40', 'MM40 Exocet, quad canisters', { role: 'ssm', speed: 315, range: 70000, warhead: 165, alt: 10, term: 3, seek: 14000, tubes: 4, size: 2.4, len: 5.8, dia: 0.35 });
msl('malafon', 'Malafon', { role: 'asw', launcher: 'arm', speed: 230, range: 13000, min: 2000, warhead: 100, alt: 300, term: 100, tubes: 1, rounds: 13, reload: 60, train: 25, size: 3, payload: 'mk46air', len: 6.1, dia: 0.65 });
msl('sadral', 'Mistral, Sadral launcher', { ...SAM, active: true, speed: 800, range: 6000, min: 500, warhead: 3, ceil: 3000, tubes: 6, rounds: 12, reload: 120, gap: 1.5, train: 90, size: 1.3, pk: 0.62, len: 1.86, dia: 0.09 });
msl('aster15q', 'Aster 15, Sylver A43 eight-cell module', { role: 'sam', launcher: 'vls', active: true, speed: 1000, range: 30000, min: 1500, warhead: 15, ceil: 13000, tubes: 8, gap: 1, size: 2, pk: 0.8, len: 4.2, dia: 0.18 });
torp('fr55tr', '550 mm triple tubes', 3, 39, 8000, 308, 2.2, { engage: 6000 }); torp('fr55t', '550 mm twin tubes', 2, 39, 8000, 308, 2, { engage: 6000 });

// ---- Soviet Union and Russia, guns
heavy('ru305_52', '305 mm/52 Obukhov 1907 triple', { cal: 304.8, len: 52, mass: 470.9, v0: 762, maxElev: 40, maxRange: 29340, rof: 2, barrels: 3, rounds: 300, size: 7.2, armor: 203 });
heavy('ru180_57', '180 mm/57 MK-3-180 triple', { cal: 180, len: 57, mass: 97.5, v0: 920, maxElev: 48, maxRange: 37800, rof: 5, barrels: 3, rounds: 300, size: 5, armor: 70, engage: 24000 });
heavy('ru152_57', '152 mm/57 MK-5bis triple', { cal: 152.4, len: 57, mass: 55, v0: 950, maxElev: 45, maxRange: 30085, rof: 6.5, barrels: 3, train: 13, rounds: 540, size: 4.8, armor: 175, casing: true });
heavy('ru130_50t', '130 mm/50 B-2LM twin', { cal: 130, len: 50, mass: 33.5, v0: 870, maxElev: 45, maxRange: 25730, rof: 12, barrels: 2, train: 10, rounds: 300, size: 3.4, armor: 8, casing: true });
heavy('ru130_58t', '130 mm/58 SM-2-1 twin', { cal: 130, len: 58, mass: 33.4, v0: 950, maxElev: 45, maxRange: 27750, rof: 15, barrels: 2, train: 20, rounds: 500, size: 3.5, armor: 8, casing: true });
small('ru130_50', '130 mm/50 B-13 single', { cal: 130, len: 50, mass: 33.5, v0: 870, maxElev: 45, maxRange: 25730, rof: 8, barrels: 1, rounds: 150, size: 2.5, armor: 13 });
small('ru100_56', '100 mm/56 B-34 single', { cal: 100, len: 56, mass: 15.6, v0: 900, maxElev: 45, maxRange: 22240, rof: 15, barrels: 1, rounds: 250, size: 2.2, armor: 8 });
small('ru100_70t', '100 mm/70 SM-5-1 twin', { cal: 100, len: 70, mass: 15.6, v0: 1000, maxElev: 45, maxRange: 24000, rof: 16, barrels: 2, train: 16, rounds: 500, size: 3, armor: 20 });
small('ru85_52t', '85 mm/52 92-K twin', { cal: 85, len: 52, mass: 9.5, v0: 792, maxElev: 45, maxRange: 15500, rof: 15, barrels: 2, train: 12, rounds: 400, size: 2.6, ap: false });
small('ru85_52', '85 mm/52 90-K single', { cal: 85, len: 52, mass: 9.5, v0: 792, maxElev: 45, maxRange: 15500, rof: 15, barrels: 1, train: 12, rounds: 300, size: 2, ap: false });
small('ru76_55', '76 mm/55 34-K single', { cal: 76.2, len: 55, mass: 6.61, v0: 801, maxElev: 45, maxRange: 14640, rof: 15, barrels: 1, rounds: 300, size: 1.8 });
small('ru57_70q', '57 mm/70 ZIF-75 quadruple', { cal: 57, len: 70, mass: 2.8, v0: 1020, maxElev: 45, maxRange: 12000, rof: 100, barrels: 4, train: 30, rounds: 2200, size: 2.6, engage: 6000 });
small('ru57_70t', '57 mm/70 ZIF-31 twin', { cal: 57, len: 70, mass: 2.8, v0: 1020, maxElev: 45, maxRange: 12000, rof: 100, barrels: 2, train: 30, rounds: 1100, size: 2.2, engage: 6000 });
auto('ru45_85q', '45 mm/85 SM-20-ZIF quadruple', 4500, { cal: 45, len: 85, mass: 1.41, v0: 1080, maxElev: 42, maxRange: 11800, rof: 140, barrels: 4, train: 30, rounds: 3200, size: 2.3, armor: 8 });
auto('ru37t', '37 mm V-11 twin', 4000, { cal: 37, len: 67, mass: 0.73, v0: 880, maxElev: 42, maxRange: 8400, rof: 160, barrels: 2, train: 17, rounds: 2000, size: 1.8 });
auto('ru37s', '37 mm 70-K single', 4000, { cal: 37, len: 67, mass: 0.73, v0: 880, maxElev: 42, maxRange: 8400, rof: 160, barrels: 1, train: 20, rounds: 1000, size: 1.3 });
auto('ru45_46', '45 mm/46 21-K single', 3000, { cal: 45, len: 46, mass: 1.41, v0: 760, maxElev: 40, maxRange: 9200, rof: 25, barrels: 1, train: 18, rounds: 500, size: 1.2 });
auto('ru25t', '25 mm 2M-3 twin', 2600, { cal: 25, len: 79, mass: 0.281, v0: 900, maxElev: 40, maxRange: 7000, rof: 300, barrels: 2, train: 40, rounds: 2000, size: 1.3 });
auto('ru127t', '12.7 mm DShK twin', 1500, { cal: 12.7, len: 84, mass: 0.049, v0: 850, maxElev: 40, maxRange: 6000, rof: 550, barrels: 2, train: 60, rounds: 2000, size: 0.8 });
// ---- Soviet Union and Russia, missiles, rockets and tubes
msl('ssn1', 'KSShch (SS-N-1)', { role: 'ssm', speed: 300, range: 40000, min: 6000, warhead: 620, alt: 60, term: 10, seek: 10000, tubes: 1, rounds: 8, reload: 600, launcher: 'arm', train: 6, size: 5, len: 7.6, dia: 0.9, rcs: 1.5 });
msl('ssn2', 'P-15 Termit (SS-N-2A), hangar box', { role: 'ssm', speed: 310, range: 40000, min: 5000, warhead: 480, alt: 150, term: 50, seek: 9000, tubes: 1, size: 2.4, len: 6.4, dia: 0.76, rcs: 0.9 });
msl('ssn3', 'P-35 (SS-N-3B), quadruple launcher', { role: 'ssm', speed: 440, range: 270000, min: 20000, warhead: 800, alt: 4000, term: 100, seek: 25000, tubes: 4, rounds: 4, launcher: 'arm', train: 6, size: 5, len: 9.8, dia: 0.98, rcs: 1.5, gap: 6, nuke: 350 });
msl('ssn3t', 'P-35 (SS-N-3B), twin launcher', { role: 'ssm', speed: 440, range: 270000, min: 20000, warhead: 800, alt: 4000, term: 100, seek: 25000, tubes: 2, rounds: 2, size: 4, len: 9.8, dia: 0.98, rcs: 1.5, gap: 6, nuke: 350 });
msl('ssn26q', 'P-800 Oniks, inclined canisters', { role: 'ssm', speed: 750, slow: 680, range: 300000, warhead: 250, alt: 14000, term: 10, seek: 50000, tubes: 4, size: 3, len: 8.6, dia: 0.67, rcs: 0.6 });
msl('uksk', 'Kalibr, UKSK eight-cell launcher', { role: 'ssm', launcher: 'vls', speed: 240, sprint: 990, range: 440000, warhead: 200, alt: 15, term: 5, seek: 30000, tubes: 8, gap: 4, size: 2.8, len: 8.2, dia: 0.53, rcs: 0.2 });
msl('suwn1', 'RPK-1 Vikhr (SUW-N-1)', { role: 'asw', launcher: 'arm', speed: 450, range: 24000, min: 10000, warhead: 200, alt: 3000, term: 800, tubes: 2, rounds: 8, reload: 60, train: 20, size: 3, payload: 'ut40air', len: 6, dia: 0.54, nuke: 5 });
msl('san2', 'M-2 Volkhov (SA-N-2)', { ...SAM, speed: 900, range: 29000, min: 8000, warhead: 190, ceil: 22000, tubes: 2, rounds: 10, reload: 90, gap: 5, train: 15, size: 4, channels: 1, pk: 0.35, len: 10.8, dia: 0.5 });
msl('shtilvl', 'Shtil-1, vertical launch', { role: 'sam', launcher: 'vls', speed: 1100, range: 50000, min: 2500, warhead: 70, ceil: 15000, tubes: 12, gap: 2, size: 2.8, channels: 4, pk: 0.68, len: 5.2, dia: 0.36 });
msl('gibka', 'Gibka, Igla missiles', { ...SAM, active: true, speed: 570, range: 5200, min: 500, warhead: 1.2, ceil: 3500, tubes: 8, rounds: 24, reload: 60, gap: 3, train: 60, size: 1.1, pk: 0.45, len: 1.7, dia: 0.07 });
auto('ak306', '30 mm AK-306', 2500, { cal: 30, len: 54, mass: 0.39, v0: 900, maxElev: 35, maxRange: 6000, rof: 1000, barrels: 1, train: 70, rounds: 500, size: 1.1 });
auto('palma', '30 mm Palma (AK-630M-2 Duet)', 3000, { cal: 30, len: 54, mass: 0.39, v0: 900, maxElev: 35, maxRange: 8100, rof: 5000, barrels: 2, train: 60, rounds: 4000, size: 1.5 });
dc('rbu2500', 'RBU-2500 rocket launcher', { charge: 26, rounds: 128, tubes: 16, reload: 180, sink: 11, fwd: 2500, near: 500, scatter: 45, train: 20, engage: 2400, size: 1.7 });
dc('rbu1200', 'RBU-1200 rocket launcher', { charge: 32, rounds: 30, tubes: 5, reload: 120, sink: 6, fwd: 1450, near: 400, scatter: 40, train: 0, engage: 1400, size: 1.3 });
dc('rbu12000', 'RBU-12000 Udav', { charge: 80, rounds: 60, tubes: 10, reload: 150, sink: 14, fwd: 12000, near: 600, scatter: 50, train: 25, engage: 11000, size: 2 });
dc('bmb', 'BMB-1 depth charge thrower', { charge: 135, rounds: 5, tubes: 1, reload: 60, throw: 110, size: 0.8 }); dc('rurail', 'Soviet depth charge rail', { charge: 135, rounds: 12, tubes: 1, reload: 5, size: 1 });
torp('ru533tr', '53 cm triple tubes, 53-38', 3, 44.5, 4000, 300, 2.1); torp('ru533q', '53 cm quintuple tubes, 53-51', 5, 51, 4000, 300, 2.4); torp('ru400t', '40 cm twin tubes, SET-40', 2, 29, 8000, 80, 1.5, { engage: 6000, ...ACT });

// ---- China
small('cn130t', '130 mm/58 Type 76 twin', { cal: 130, len: 58, mass: 33.4, v0: 950, maxElev: 45, maxRange: 27750, rof: 15, barrels: 2, train: 20, rounds: 500, size: 3.4 });
small('cn100t', '100 mm/56 H/PJ-33 twin', { cal: 100, len: 56, mass: 15.6, v0: 900, maxElev: 45, maxRange: 22000, rof: 25, barrels: 2, train: 25, rounds: 400, size: 2.8 });
small('cn100', '100 mm H/PJ-87 single', { cal: 100, len: 55, mass: 13.5, v0: 870, maxElev: 45, maxRange: 17500, rof: 80, barrels: 1, train: 40, rounds: 300, size: 2.4 });
small('cn76', '76 mm H/PJ-26', { cal: 76.2, len: 59, mass: 5.9, v0: 980, maxElev: 45, maxRange: 15600, rof: 120, barrels: 1, train: 60, rounds: 300, size: 2.2 });
auto('cn37t', '37 mm Type 76 twin', 4000, { cal: 37, len: 63, mass: 0.73, v0: 880, maxElev: 42, maxRange: 8500, rof: 180, barrels: 2, train: 25, rounds: 2000, size: 1.6 });
auto('cn37a', '37 mm H/PJ-76A twin, enclosed', 4000, { cal: 37, len: 63, mass: 0.73, v0: 1000, maxElev: 42, maxRange: 9400, rof: 190, barrels: 2, train: 60, rounds: 1600, size: 1.8 });
auto('cn25t', '25 mm Type 61 twin', 2600, { cal: 25, len: 79, mass: 0.281, v0: 900, maxElev: 40, maxRange: 7000, rof: 300, barrels: 2, train: 40, rounds: 2000, size: 1.3 });
auto('cn730', '30 mm Type 730', 2000, { cal: 30, len: 70, mass: 0.36, v0: 1100, maxElev: 35, maxRange: 6000, rof: 700, barrels: 7, train: 100, rounds: 1000, size: 1.6 });
msl('hy2', 'HY-1 or SY-1 (CSS-N-2), triple launcher', { role: 'ssm', speed: 300, range: 85000, min: 8000, warhead: 513, alt: 100, term: 30, seek: 10000, tubes: 3, launcher: 'arm', train: 10, size: 3.8, len: 6.6, dia: 0.76, rcs: 0.9 });
msl('hy2t', 'SY-1 (CSS-N-1), twin launcher', { role: 'ssm', speed: 300, range: 40000, min: 8000, warhead: 513, alt: 100, term: 30, seek: 9000, tubes: 2, launcher: 'arm', train: 10, size: 3.4, len: 6.4, dia: 0.76, rcs: 0.9 });
msl('yj83', 'YJ-83, quad canisters', { role: 'ssm', speed: 300, range: 180000, warhead: 190, alt: 20, term: 5, seek: 16000, tubes: 4, size: 2.2, len: 6.4, dia: 0.36 });
msl('hhq7', 'HHQ-7', { ...SAM, speed: 750, range: 12000, min: 700, warhead: 14, ceil: 5000, tubes: 8, rounds: 24, reload: 120, gap: 2.5, train: 80, size: 2.2, channels: 1, pk: 0.6, len: 3, dia: 0.16 });
msl('hhq61', 'HHQ-61, twin launcher', { ...SAM, speed: 900, range: 10000, min: 2500, warhead: 40, ceil: 8000, tubes: 2, rounds: 12, reload: 60, gap: 3, train: 30, size: 2.6, channels: 1, pk: 0.4, len: 4, dia: 0.29 });
msl('hhq16', 'HHQ-16, vertical launch', { role: 'sam', launcher: 'vls', speed: 1000, range: 40000, min: 3500, warhead: 70, ceil: 18000, tubes: 32, gap: 1.5, size: 4, channels: 4, pk: 0.68, len: 5.2, dia: 0.34 });
dc('fqf2500', 'FQF-2500 rocket launcher', { charge: 26, rounds: 96, tubes: 12, reload: 180, sink: 11, fwd: 1200, near: 300, scatter: 40, train: 20, engage: 1150, size: 1.6 });
dc('fqf3200', 'Type 87 rocket launcher', { charge: 34, rounds: 36, tubes: 6, reload: 120, sink: 11, fwd: 3200, near: 500, scatter: 40, train: 25, engage: 3000, size: 1.6 });

// ---- Sweden, Netherlands, Norway, Israel, India, Switzerland
heavy('se152_53t', '152 mm/53 Bofors 1942 twin', { cal: 152.4, len: 53, mass: 45.8, v0: 900, maxElev: 45, maxRange: 26000, rof: 15, barrels: 2, train: 8, rounds: 500, size: 4.4, armor: 100, casing: true });
heavy('nl15_50t', '15 cm/50 Bofors 1933 twin', { cal: 149.1, len: 50, mass: 46.7, v0: 900, maxElev: 45, maxRange: 25500, rof: 5, barrels: 2, rounds: 400, size: 4, armor: 30, casing: true });

small('se283_45', '283 mm/45 Bofors 1912 twin', { cal: 283, len: 45, mass: 305, v0: 870, maxElev: 35, maxRange: 29000, rof: 4, barrels: 2, casing: false, rounds: 200, size: 6, armor: 200, train: 4, icon: 'turret2' });
small('nl120_50t', '120 mm/50 Bofors 1950 twin', { cal: 120, len: 50, mass: 23.5, v0: 850, maxElev: 45, maxRange: 20500, rof: 42, barrels: 2, train: 25, rounds: 700, size: 3.3, armor: 8 });
small('se120_46', '120 mm/46 Bofors TAK', { cal: 120, len: 46, mass: 21, v0: 800, maxElev: 45, maxRange: 18500, rof: 80, barrels: 1, train: 40, rounds: 400, size: 2.7 });
small('se57', '57 mm/70 Bofors SAK Mk 1 or Mk 2', { cal: 57, len: 70, mass: 2.4, v0: 1025, maxElev: 45, maxRange: 17000, rof: 200, barrels: 1, train: 55, rounds: 600, size: 2, engage: 8500 });
small('se57t', '57 mm/60 Bofors 1950 twin', { cal: 57, len: 60, mass: 2.6, v0: 895, maxElev: 45, maxRange: 14500, rof: 120, barrels: 2, train: 25, rounds: 1000, size: 2.3, engage: 6500 });
auto('se40_70', '40 mm/70 Bofors single', 4500, { cal: 40, len: 70, mass: 0.96, v0: 1005, maxElev: 42, maxRange: 12500, rof: 280, barrels: 1, train: 85, rounds: 1000, size: 1.6 });
auto('oe35t', '35 mm/90 Oerlikon GDM-A twin', 3500, { cal: 35, len: 90, mass: 0.55, v0: 1175, maxElev: 40, maxRange: 11000, rof: 550, barrels: 2, train: 90, rounds: 336, size: 1.8 });
auto('meroka', '20 mm Meroka', 1500, { cal: 20, len: 120, mass: 0.102, v0: 1290, maxElev: 35, maxRange: 5200, rof: 750, barrels: 12, train: 100, rounds: 720, size: 1.7 });
msl('rbs15', 'RBS 15', { role: 'ssm', speed: 300, range: 100000, warhead: 200, alt: 12, term: 3, seek: 18000, tubes: 2, size: 2, len: 4.4, dia: 0.5 });
msl('penguin', 'Penguin', { role: 'ssm', speed: 285, range: 27000, warhead: 120, alt: 40, term: 4, seek: 9000, tubes: 1, size: 1.4, len: 3, dia: 0.28 });
msl('gabriel', 'Gabriel Mk 2', { role: 'ssm', speed: 240, range: 36000, warhead: 180, alt: 20, term: 3, seek: 12000, tubes: 1, size: 1.6, len: 3.4, dia: 0.34 });
msl('gabriel3', 'Gabriel, trainable triple launcher', { role: 'ssm', speed: 240, range: 20000, warhead: 180, alt: 20, term: 3, seek: 10000, tubes: 3, launcher: 'arm', train: 30, size: 2, len: 3.35, dia: 0.34 });
msl('barak1', 'Barak 1, eight-cell launcher', { role: 'sam', launcher: 'vls', speed: 720, range: 10000, min: 500, warhead: 22, ceil: 5500, tubes: 8, gap: 1.5, size: 1.8, channels: 2, pk: 0.68, len: 2.2, dia: 0.17 });
msl('barak8', 'Barak 8, eight-cell launcher', { role: 'sam', launcher: 'vls', active: true, speed: 680, range: 80000, min: 500, warhead: 60, ceil: 16000, tubes: 8, gap: 1.5, size: 2, pk: 0.75, len: 4.5, dia: 0.23 });
msl('brahmos', 'BrahMos, eight-cell launcher', { role: 'ssm', launcher: 'vls', speed: 900, slow: 750, range: 290000, warhead: 250, alt: 14000, term: 10, seek: 45000, tubes: 8, gap: 4, size: 2.8, len: 8.4, dia: 0.67, rcs: 0.6 });
dc('bofors375', '375 mm Bofors rocket launcher, twin', { charge: 100, rounds: 24, tubes: 2, reload: 30, sink: 10, fwd: 3600, near: 650, scatter: 35, train: 30, engage: 3300, size: 1.8 });
dc('bofors375q', '375 mm Bofors rocket launcher, quadruple', { charge: 100, rounds: 36, tubes: 4, reload: 40, sink: 10, fwd: 2200, near: 650, scatter: 40, train: 30, engage: 2100, size: 2 });
dc('menon', 'Menon Mk 113 mortar', { charge: 160, rounds: 40, tubes: 1, reload: 5, sink: 10, fwd: 900, near: 400, scatter: 15, train: 20, engage: 880, size: 1.8 });

// ---- Mounts added from the reference sheets
heavy('us8_71', '8"/55 Mk 71 single', { cal: 203.2, len: 55, mass: 118, v0: 802, maxElev: 45, maxRange: 28700, rof: 12, barrels: 1, train: 20, rounds: 500, size: 4, armor: 5, casing: true, icon: 'single' });
auto('us20q', '20 mm Oerlikon quadruple, Thunderbolt', 1500, { cal: 20, len: 70, mass: 0.123, v0: 835, maxElev: 35, maxRange: 4389, rof: 450, barrels: 4, train: 60, rounds: 6000, size: 1.1 });
small('lcrocket', '5" rocket launcher Mk 105 twin', { cal: 127, len: 15, mass: 22.7, v0: 340, maxElev: 45, maxRange: 9000, rof: 15, barrels: 2, train: 20, rounds: 380, size: 1.4, armor: 0 });
msl('searam', 'SeaRAM', { ...SAM, active: true, speed: 850, range: 9500, min: 500, warhead: 11, ceil: 4000, tubes: 11, rounds: 11, gap: 1.2, train: 100, size: 1.6, pk: 0.8, len: 2.8, dia: 0.13 });
msl('sm1mls', 'Standard ARM, Mk 32 single rail', { role: 'ssm', launcher: 'arm', speed: 850, range: 25000, min: 3000, warhead: 62, alt: 2000, tubes: 1, rounds: 2, reload: 300, train: 30, size: 1.8, len: 4.57, dia: 0.34 });
msl('terrier9', 'Terrier, Mk 9 launcher', { ...SAM, speed: 920, range: 37000, min: 4500, warhead: 99, ceil: 24000, tubes: 2, rounds: 120, reload: 30, train: 30, size: 3.4, channels: 2, pk: 0.5, len: 8, dia: 0.34 });
msl('talos7', 'Talos, Mk 7 launcher', { ...SAM, speed: 850, range: 185000, min: 9000, warhead: 211, ceil: 24000, tubes: 2, rounds: 46, reload: 45, train: 20, size: 4.4, channels: 2, pk: 0.5, len: 9.8, dia: 0.71, rcs: 0.4 });
msl('essm56', 'Evolved Sea Sparrow, Mk 56, 12 cells', { role: 'sam', launcher: 'vls', speed: 1200, range: 50000, min: 1500, warhead: 39, ceil: 15000, tubes: 12, rounds: 12, gap: 1.5, size: 1.8, channels: 2, pk: 0.8, len: 3.66, dia: 0.25 });
small('uk55', '5.5"/50 BL Mk I single', { cal: 139.7, len: 50, mass: 37.2, v0: 850, maxElev: 25, maxRange: 16250, rof: 12, barrels: 1, rounds: 150, size: 2.1 });
small('uk47s', '4.7"/45 BL Mk I single', { cal: 119.4, len: 45, mass: 22.7, v0: 814, maxElev: 30, maxRange: 14450, rof: 6, barrels: 1, rounds: 120, size: 2, armor: 3 });
small('uk3ha', '3"/45 QF 20 cwt high-angle', { cal: 76.2, len: 45, mass: 7.3, v0: 762, maxElev: 45, maxRange: 10740, rof: 13, barrels: 1, rounds: 250, size: 1.4, armor: 0 });
auto('uk40staag', '40 mm Bofors twin, STAAG Mk 2', 4500, { cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 45, maxRange: 10180, rof: 120, barrels: 2, train: 35, rounds: 3000, size: 2 });
auto('uk40bof', '40 mm Bofors single, Boffin', 3500, { cal: 40, len: 56, mass: 0.9, v0: 881, maxElev: 45, maxRange: 10180, rof: 120, barrels: 1, train: 40, rounds: 1500, size: 1.2 });
auto('ukup', '7" UP rocket launcher', 1000, { cal: 177.8, len: 10, mass: 16, v0: 150, maxElev: 45, maxRange: 990, rof: 3, barrels: 20, train: 20, rounds: 200, size: 1.6, casing: false });
msl('seacat3', 'Sea Cat, triple launcher', { ...SAM, speed: 300, range: 5500, min: 500, warhead: 14, ceil: 1500, tubes: 3, rounds: 15, reload: 60, gap: 2, train: 60, size: 1.3, channels: 1, pk: 0.22, len: 1.5, dia: 0.22 });
small('de105u', '10.5 cm SK C/32 on U-boats', { cal: 105, len: 45, mass: 15.1, v0: 785, maxElev: 30, maxRange: 15175, rof: 15, barrels: 1, rounds: 180, size: 1.6, armor: 0 });
torp('det3', '50 cm G7 triple', 3, 37, 4000, 195, 2);
small('jp127a', '12.7 cm/50 3rd Year twin, Model A', { cal: 127, len: 50, mass: 23, v0: 915, maxElev: 40, maxRange: 18380, rof: 8, barrels: 2, train: 6, rounds: 360, size: 2.9, armor: 3 });
torp('t93q5', '61 cm Type 93 quintuple', 5, 48, 20000, 490, 2.7, { engage: 11000, train: 8 });
auto('jprocket', '12 cm rocket launcher, 28 tubes', 1500, { cal: 120, len: 12, mass: 22.5, v0: 219, maxElev: 45, maxRange: 4800, rof: 3, barrels: 28, train: 12, rounds: 280, size: 1.4, casing: false });
small('cn57t', '57 mm/70 Type 66 twin', { cal: 57, len: 70, mass: 2.8, v0: 1000, maxElev: 45, maxRange: 12000, rof: 70, barrels: 2, train: 25, rounds: 1200, engage: 6000, size: 1.8, armor: 0 });
small('cn100s', '100 mm/56 single', { cal: 100, len: 56, mass: 15.6, v0: 900, maxElev: 45, maxRange: 22200, rof: 13, barrels: 1, rounds: 300, size: 2.1 });
msl('yj8', 'YJ-8, twin box', { role: 'ssm', speed: 300, range: 40000, warhead: 165, alt: 20, term: 6, seek: 14000, tubes: 2, size: 2.2, len: 5.8, dia: 0.36 });
msl('yj12s', 'YJ-12A, twin canisters', { role: 'ssm', speed: 900, slow: 700, range: 280000, warhead: 205, alt: 12000, term: 10, seek: 45000, tubes: 2, size: 2.8, len: 7, dia: 0.6, rcs: 0.5 });
msl('rb08', 'RB 08A', { role: 'ssm', speed: 280, range: 70000, min: 5000, warhead: 250, alt: 60, term: 12, seek: 12000, tubes: 2, size: 2.4, len: 5.7, dia: 0.66, rcs: 0.6 });
msl('seakiller', 'Sea Killer Mk 2, five canisters', { role: 'ssm', speed: 300, range: 25000, min: 1500, warhead: 70, alt: 4, term: 4, seek: 8000, tubes: 5, size: 2, len: 4.7, dia: 0.21 });
msl('tetral', 'Mistral, Tetral launcher', { ...SAM, active: true, speed: 800, range: 6000, min: 500, warhead: 3, ceil: 3000, tubes: 4, rounds: 8, reload: 120, gap: 1.5, train: 90, size: 1, pk: 0.62, len: 1.86, dia: 0.09 });
msl('simbad', 'Mistral, Simbad launcher', { ...SAM, active: true, speed: 800, range: 6000, min: 500, warhead: 3, ceil: 3000, tubes: 2, rounds: 6, reload: 90, gap: 2, train: 60, size: 0.7, pk: 0.55, len: 1.86, dia: 0.09 });
auto('oe35m', '35 mm Millennium gun', 3500, { cal: 35, len: 79, mass: 0.75, v0: 1050, maxElev: 45, maxRange: 11000, rof: 1000, barrels: 1, train: 120, rounds: 1000, size: 1.5, ap: true });
