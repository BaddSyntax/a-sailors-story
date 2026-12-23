import type { Setup } from './world.ts';
import { DEG, Rng } from './math.ts';
import { makeWeather, WEATHER_KINDS } from './weather.ts';
import type { WeatherKind } from './weather.ts';

export interface Brief { id: string; title: string; text: string; player: string; make: (seed: number) => Setup }
const base = (title: string, seed: number, hour: number, kind: WeatherKind, wind: number, depth: number, ships: Setup['ships'], moon = 0.6): Setup =>
  ({ title, seed, hour, moon, weather: makeWeather(kind, wind, (seed % 360) * DEG), depth, ships });

export const BRIEFS: Brief[] = [
  { id: 'duel', title: 'Clash of Giants', player: 'iowa', text: 'What if they had met? Iowa finds Bismarck in the open Atlantic on a bright afternoon.', make: (n) => base('Clash of Giants', n, 14, 'partly', 4, 3500, [{ cls: 'iowa', side: 0, x: 0, y: 0, hdg: 40 * DEG, ai: false }, { cls: 'bismarck', side: 1, x: 17000, y: 18500, hdg: 250 * DEG }]) },
  { id: 'raider', title: 'Break Out', player: 'bismarck', text: 'You command Bismarck. Two Fletchers shadow you while Iowa closes. Fight your way through.', make: (n) => base('Break Out', n, 17.2, 'overcast', 5, 2800, [{ cls: 'bismarck', side: 0, x: 0, y: 0, hdg: 200 * DEG, ai: false }, { cls: 'iowa', side: 1, x: 9000, y: -19000, hdg: 300 * DEG }, { cls: 'fletcher', side: 1, x: -9000, y: -13000, hdg: 40 * DEG }, { cls: 'fletcher', name: 'USS Radford', side: 1, x: -10200, y: -14000, hdg: 40 * DEG }]) },
  { id: 'hunter', title: 'Hunter-Killer', player: 'fletcher', text: 'A U-boat has been reported ahead. Use sonar at low speed, run over it, and drop depth charges.', make: (n) => base('Hunter-Killer', n, 9, 'clear', 3, 900, [{ cls: 'fletcher', side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 15 }, { cls: 'typeVII', side: 1, x: 700, y: 2900, hdg: 200 * DEG, depth: 12, speed: 4 }]) },
  { id: 'wolf', title: 'Lone Wolf', player: 'typeVII', text: 'Iowa is coming your way with one escort. Get ahead of her, stay at periscope depth and make the spread count.', make: (n) => base('Lone Wolf', n, 7, 'overcast', 3, 1800, [{ cls: 'typeVII', side: 0, x: 0, y: 0, hdg: 60 * DEG, ai: false, depth: 12, speed: 4 }, { cls: 'iowa', side: 1, x: 6500, y: 3400, hdg: 248 * DEG, speed: 15 }, { cls: 'fletcher', side: 1, x: 5000, y: 4300, hdg: 248 * DEG, speed: 15 }]) },
  { id: 'night', title: 'Night Torpedo Attack', player: 'fletcher', text: 'Three destroyers against Bismarck in the dark. Your radar sees her long before she sees you.', make: (n) => base('Night Torpedo Attack', n, 23.5, 'partly', 3, 2200, [{ cls: 'fletcher', side: 0, x: 0, y: 0, hdg: 10 * DEG, ai: false }, { cls: 'fletcher', name: 'USS Nicholas', side: 0, x: -900, y: -500, hdg: 10 * DEG }, { cls: 'fletcher', name: 'USS O\'Bannon', side: 0, x: 900, y: -500, hdg: 10 * DEG }, { cls: 'bismarck', side: 1, x: 2500, y: 16500, hdg: 190 * DEG }], 0.35) },
];

/** A random AI-only battle for Watch mode. */
export function watchBattle(seed: number): Setup {
  const r = new Rng(seed), kind = WEATHER_KINDS[Math.floor(r.next() * WEATHER_KINDS.length)], ships: Setup['ships'] = [];
  const dd = ['USS Fletcher', 'USS Radford', 'USS Nicholas', 'USS O\'Bannon'], n = 1 + Math.floor(r.next() * 4), gap = kind === 'fog' ? 9000 : kind === 'storm' || kind === 'snow' ? 13000 : 23000;
  if (r.chance(0.8)) ships.push({ cls: 'iowa', side: 0, x: 0, y: 0, hdg: 20 * DEG });
  for (let i = 0; i < n; i++) ships.push({ cls: 'fletcher', name: dd[i], side: 0, x: (i - 1.5) * 1600, y: 2200, hdg: 10 * DEG });
  ships.push({ cls: 'bismarck', side: 1, x: 3000, y: gap, hdg: 200 * DEG });
  if (r.chance(0.4)) ships.push({ cls: 'bismarck', name: 'Tirpitz', side: 1, x: 4500, y: gap + 1400, hdg: 200 * DEG });
  for (let i = 0; i < Math.floor(r.next() * 3); i++) ships.push({ cls: 'typeVII', name: `U-${96 + i * 101}`, side: 1, x: r.range(-5000, 5000), y: gap * 0.45, hdg: 180 * DEG, depth: 12, speed: 4 });
  return { title: 'Watch', seed, hour: r.chance(0.65) ? r.range(6, 18) : r.range(0, 24), moon: r.next(), weather: makeWeather(kind, kind === 'storm' ? 9 : Math.round(r.range(1, 6)), r.range(0, 6.28)), depth: r.range(150, 4000), ships };
}
