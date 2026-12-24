import type { Setup } from './world.ts';
import type { StripDef } from './airfield.ts';
import type { Rng } from './math.ts';
import { DEG } from './math.ts';
import { makeWeather } from './weather.ts';

/* An airstrip against a ship or a group of ships, for Watch. The guard boat in the lagoon is all the navy the island has. */
type L = [string, string?][];
interface Fight { hour: [number, number]; strip: StripDef; guard: [string, string]; /** how far off the ships begin, km */ far: [number, number]; ships: L[]; isle: string[] }
const FIGHTS: Fight[] = [
  { hour: [6, 15], far: [38, 60], strip: { nation: 'Japan', year: 1942, air: [['betty', 20], ['zero', 18]] }, guard: ['ch28', 'Ch 28'], isle: ['Taroa', 'Munda', 'Vunakanau'], ships: [[['washington'], ['atlanta'], ['fletcher'], ['fletcher', 'USS Radford']], [['sanfrancisco'], ['northampton'], ['benson'], ['mahan']], [['enterprise'], ['atlanta'], ['sanfrancisco'], ['mahan'], ['benham']]] },
  { hour: [6, 16], far: [35, 55], strip: { nation: 'Japan', year: 1944, air: [['p1y', 16], ['d4y', 16], ['ki84', 18]] }, guard: ['ch28', 'Ch 33'], isle: ['Orote', 'Peleliu', 'Marcus Island'], ships: [[['iowa'], ['cleveland'], ['fletcher'], ['sumner']], [['alaska'], ['baltimore'], ['sumner'], ['gearing']], [['independence22'], ['cleveland'], ['fletcher'], ['fletcher', 'USS Radford']], [['southdakota'], ['fletcher'], ['fletcher', 'USS Nicholas']]] },
  { hour: [27, 30], far: [30, 45], strip: { nation: 'USA', year: 1942, air: [['dauntless', 22], ['wildcat', 16], ['avenger', 10]] }, guard: ['pt109', 'PT-48'], isle: ['Guadalcanal', 'Wake', 'Midway'], ships: [[['kirishima'], ['kirishima', 'Haruna'], ['nagara'], ['yugumo']], [['myoko'], ['atago'], ['fubuki'], ['yukikaze']], [['tenryu'], ['mutsuki'], ['asashio'], ['fubuki']]] },
  { hour: [6, 16], far: [35, 60], strip: { nation: 'Italy', year: 1941, air: [['sm79', 20], ['mc202', 14]] }, guard: ['spica', 'Lupo'], isle: ['Pantelleria', 'Leros', 'Rhodes'], ships: [[['warspite'], ['dido'], ['jervis'], ['cossack']], [['illustrious'], ['sheffield'], ['jervis'], ['legion']], [['belfast'], ['penelope'], ['jervis']]] },
  { hour: [5, 17], far: [40, 60], strip: { nation: 'Germany', year: 1942, air: [['ju88', 16], ['ju87', 12], ['bf109', 12]] }, guard: ['sboat', 'S 26'], isle: ['Banak', 'Kos', 'Scarpanto'], ships: [[['rodney'], ['dido'], ['onslaught'], ['icarus']], [['princewales'], ['norfolk30'], ['faulknor35']], [['cossack'], ['legion'], ['jervis']]] },
  { hour: [6, 17], far: [70, 110], strip: { nation: 'Argentina', year: 1982, air: [['a4b', 18], ['dagger', 12], ['mirage3ar', 6]] }, guard: ['islasmalvinas', 'GC-82 Islas Malvinas'], isle: ['Pebble Island', 'Stanley'], ships: [[['broadsword'], ['sheffield82'], ['alacrity']], [['antrim'], ['argonaut82'], ['plymouth82']], [['invincible'], ['broadsword'], ['exeter'], ['andromeda']]] },
  { hour: [6, 17], far: [90, 150], strip: { nation: 'USSR', year: 1985, air: [['su24', 20], ['mig23', 14]] }, guard: ['osa', 'R-82'], isle: ['Kildin', 'Dahlak', 'Rybachy'], ships: [[['iowa84'], ['bunkerhill'], ['spruance']], [['longbeach'], ['spruance'], ['perry']], [['iowa84'], ['leahy'], ['knox'], ['perry']]] },
];
export function stripBattle(seed: number, r: Rng, only = -1, group = -1): Setup {
  const one = <T,>(a: T[]) => a[Math.floor(r.next() * a.length)], f = only >= 0 ? FIGHTS[only] : one(FIGHTS), list = group >= 0 ? f.ships[group % f.ships.length] : one(f.ships), name = one(f.isle), D = r.range(...f.far) * 1000, off = r.range(-0.5, 0.5), jet = f.strip.year > 1950;
  // The shore faces north (hdg points inland), the ships come from the sea side.
  const n = r.chance(0.35) && !list.some(([c]) => /enterprise|independence|illustrious|invincible|nimitz/.test(c)) ? Math.max(1, Math.floor(r.next() * list.length)) : list.length, c = Math.cos(off), s = Math.sin(off), ships: Setup['ships'] = list.slice(0, n).map(([cls, nm], i) => ({ cls, name: nm, side: 0, x: s * D + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 1600, y: -c * D - Math.ceil(i / 2) * 900, hdg: -off, speed: 22 }));
  ships.push({ cls: f.guard[0], name: f.guard[1], side: 1, x: 1500, y: -1800, hdg: 90 * DEG, speed: 0 });
  return { title: `The airstrip on ${name}`, seed, hour: r.range(...f.hour) % 24, moon: r.next(), weather: makeWeather(one(['clear', 'partly', 'partly', 'overcast'] as const), Math.round(r.range(1, 4)), r.range(0, 6.28)), depth: r.range(400, 2000), ships, beach: { x: 0, y: 0, hdg: 0, w: 4600, isle: 3400, side: 0, name }, strip: { ...f.strip, air: n < 3 && !jet ? f.strip.air.map(([t, k]) => [t, Math.ceil(k * 0.6)] as [string, number]) : f.strip.air } };
}
export const STRIP_FIGHTS = FIGHTS;
