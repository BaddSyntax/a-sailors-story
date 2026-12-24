import { MEDIUM, open } from './mounts_medium.ts';
import { TURRETS } from './mounts_turret.ts';
import { port, round, table } from './mounts_plan.ts';
import type { MountModel, Paint } from './mounts.ts';

/* Mounts for the weapons in sim/weapons_euro.ts. */
const EURO: Record<string, (p: Paint) => MountModel> = {
  de21_45t: (p) => TURRETS.de21_40(p), de88_76t: (p) => MEDIUM.de105_65(p), ah305_45tr: (p) => TURRETS.it305_46tr(p), ah305_45t: (p) => TURRETS.it305_46t(p), ah150_50c: (p) => MEDIUM.de15_45c(p), ah100_50c: (p) => MEDIUM.us5_51c(p), ah100_50: (p) => MEDIUM.de105_45(p), ah66_50: (p) => MEDIUM.ru75_50(p),
  dk240_43: (p) => round(p, { f: 3, b: 3.4, w: 2.9, h: 2.5, cal: 0.24, l: 6.6, gap: 0, n: 1, q: 2.4 }), ah240_45t: (p) => round(p, { f: 3.6, b: 4.4, w: 3.4, h: 2.5, cal: 0.238, l: 7.2, gap: 1.8, q: 2.6 }), fr240_50t: (p) => round(p, { f: 3.7, b: 4.5, w: 3.3, h: 2.4, cal: 0.24, l: 8, gap: 1.8, q: 3 }), fr75_65c: (p) => MEDIUM.ru75_50c(p),
  fr340_42t: (p) => round(p, { f: 4.4, b: 5, w: 4.1, h: 2.7, cal: 0.34, l: 9.6, gap: 2.2, q: 2.4 }), fr340_42: (p) => round(p, { f: 3.3, b: 3.8, w: 3.1, h: 2.6, cal: 0.34, l: 8, gap: 0, n: 1, q: 2.4 }), fr194_45c: (p) => MEDIUM.us6_53c(p), fr138_45c: (p) => MEDIUM.fr138_55c(p),
  fr164_45s: (p) => round(p, { f: 1.8, b: 2.2, w: 1.7, h: 2, cal: 0.165, l: 5, gap: 0, n: 1, q: 2.4 }), it431_27: (p) => table(p, { r: 5.2, cal: 0.432, l: 8.8, gap: 2.8, n: 2 }), it450mlt: (p) => round(p, { f: 4.9, b: 4.9, w: 4.9, h: 2.9, cal: 0.45, l: 3.4, gap: 2.6, q: 2 }),
  es280_35: (p) => round(p, { f: 2.7, b: 3.1, w: 2.8, h: 2.1, cal: 0.28, l: 6.6, gap: 0, n: 1, q: 2 }), fr305_40: (p) => round(p, { f: 2.9, b: 3.3, w: 2.8, h: 2.5, cal: 0.305, l: 7.4, gap: 0, n: 1, q: 2.6 }), fr305_40t: (p) => round(p, { f: 3.9, b: 4.5, w: 3.6, h: 2.6, cal: 0.305, l: 7.6, gap: 2, q: 2.6 }),
  fr274_45: (p) => round(p, { f: 2.7, b: 3.1, w: 2.6, h: 2.4, cal: 0.274, l: 7.6, gap: 0, n: 1, q: 2.6 }), fr194_40: (p) => round(p, { f: 2.1, b: 2.5, w: 2, h: 2.1, cal: 0.194, l: 5, gap: 0, n: 1, q: 2.4 }), fr194_40t: (p) => round(p, { f: 2.9, b: 3.4, w: 2.7, h: 2.2, cal: 0.194, l: 5.8, gap: 1.4, q: 2.6 }),
  fr164_45: (p) => open(p, { cal: 0.165, l: 5.8, tz: 1.35, r: 1.15, rec: 'under', sh: { x: 1.15, w: 1.35, h: 2.3, d: 1.5, lean: 0.2 } }), fr164_45c: (p) => MEDIUM.fr155_50c(p), fr164_45t: (p) => round(p, { f: 2.2, b: 2.6, w: 2.1, h: 2.1, cal: 0.165, l: 5, gap: 1.1, q: 2.4 }), fr138_45: (p) => round(p, { f: 1.6, b: 1.9, w: 1.5, h: 2, cal: 0.139, l: 4.4, gap: 0, n: 1, q: 2.4 }),
  it164c: (p) => port(p, 0.164, 2.1, 0.3), it164: (p) => open(p, { cal: 0.18, l: 2.2, tz: 1.15, r: 0.9, rec: 'under' }), it220: (p) => open(p, { cal: 0.24, l: 2.4, tz: 1.25, r: 1.1, rec: 'under' }), it229s: (p) => round(p, { f: 3.3, b: 3.3, w: 3.3, h: 2.2, cal: 0.24, l: 0.9, gap: 0, n: 1, q: 2 }),
  it254_40t: (p) => round(p, { f: 3.8, b: 4.4, w: 3.6, h: 2.4, cal: 0.254, l: 6.6, gap: 2, q: 2.6 }), it254_40: (p) => round(p, { f: 2.7, b: 3.4, w: 2.6, h: 2.5, cal: 0.254, l: 6.6, gap: 0, n: 1, q: 2.6 }), it305_40: (p) => round(p, { f: 3.6, b: 5, w: 3.1, h: 2.6, cal: 0.305, l: 7.2, gap: 0, n: 1, q: 3 }),
  it203_45t: (p) => round(p, { f: 2.9, b: 3.4, w: 2.7, h: 2.2, cal: 0.203, l: 6, gap: 1.5, q: 3 }),
  it254_45t: (p) => round(p, { f: 4, b: 4.8, w: 3.6, h: 2.5, cal: 0.254, l: 7.6, gap: 1.9, q: 3 }), it190_45t: (p) => round(p, { f: 3, b: 3.5, w: 2.8, h: 2.2, cal: 0.19, l: 5.6, gap: 1.5, q: 3 }), it120_50c: (p) => MEDIUM.us5_51c(p), uk4_50c: (p) => MEDIUM.us5_51c(p),
  it120_50: (p) => open(p, { cal: 0.12, l: 4.9, tz: 1.3, r: 0.95, rec: 'under', sh: { x: 0.9, w: 1.15, h: 2.1, d: 1.1, lean: 0.15 } }), it102_45: (p) => open(p, { cal: 0.102, l: 3.9, tz: 1.35, r: 0.85, rec: 'under' }), it76_50: (p) => MEDIUM.ru75_50(p),
  ar190_52t: (p) => TURRETS.it203_50(p), no210_44: (p) => round(p, { f: 3, b: 3.4, w: 2.9, h: 2.3, cal: 0.21, l: 6.2, gap: 0, n: 1, q: 2.2 }), nl280_42: (p) => round(p, { f: 3.8, b: 4.6, w: 3.4, h: 2.6, cal: 0.283, l: 8.2, gap: 0, n: 1, q: 2.4 }),
  se120_50: (p) => open(p, { cal: 0.12, l: 4.9, tz: 1.45, r: 1.05, rec: 'top', sh: { x: 1.15, w: 1.35, h: 2.35, d: 1.7, roof: 1.1, lean: 0.35 } }), se120_50t: (p) => open(p, { cal: 0.12, l: 4.9, n: 2, gap: 0.8, tz: 1.5, r: 1.35, rec: 'top', sh: { x: 1.35, w: 1.7, h: 2.5, d: 2.5, roof: 1.9, lean: 0.35 } }),
  de24_40t: (p) => round(p, { f: 3.7, b: 4.6, w: 3.5, h: 2.5, cal: 0.24, l: 6.4, gap: 1.9, q: 2.6 }),
  se254_45t: (p) => round(p, { f: 3.6, b: 4.6, w: 3.4, h: 2.3, cal: 0.254, l: 8, gap: 1.9, q: 3 }), se105_50t: (p) => open(p, { cal: 0.105, l: 4.2, n: 2, gap: 0.6, tz: 1.5, r: 1.2, rec: 'top', sh: { x: 1.25, w: 1.5, h: 2.5, d: 2, roof: 1.3, lean: 0.35 } }), uk4_62: (p) => open(p, { cal: 0.102, l: 5.6, tz: 1.5, r: 1.35, rec: 'top', sh: { x: 1.5, w: 1.6, h: 2.4, d: 3.4, roof: 2.8, lean: 0.4 } }), se105_50: (p) => open(p, { cal: 0.105, l: 4.2, tz: 1.45, r: 1, rec: 'top', sh: { x: 1.05, w: 1.2, h: 2.2, d: 1.6, roof: 1, lean: 0.35 } }),
};
Object.assign(MEDIUM, EURO);
