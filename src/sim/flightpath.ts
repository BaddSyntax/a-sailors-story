/** How each missile leaves its launcher, what drives it, and the way it comes at a ship. */
import type { Missile } from './weapons.ts';

/** Thrown out by gas before the motor lights: Russian and Chinese drums, and a few Western launchers. */
const COLD = /^(san6s?|san9|rifm8?|hhq9[ru]?|redut|seaceptor|haegung|yj21|hyunmoo|navvab)$/;
export const coldLaunch = (id: string) => COLD.test(id);
/** A turbojet or turbofan takes over from the booster: hot air behind it, no smoke and no flame to speak of. */
const JET = /^(harpoon(13|sub)?|agm84|slam(er)?|tasm(16|61|cap)?|mst(vpt)?|tasm7|mk57mst|sealance|lrasm|nsm|jsm|uran|kh35|kalibr|uksk|yj18u?|otomat1?|rbs15|rb15|ssm1b|asm2|yj83k?|yj62|haeseong|hf2|gabriel5|regulus|stormshadow|jassm|seaeagle|atmaca|noor|mdcn|kh59|kh101|ssn3[stcf]?|bazalt|granit24|ssn19|marte)$/;
/** A ramjet: a small clear flame. */
const RAM = /^(ssn22p?|oniks|ssn26q|brahmos|tsirkon|yj12s?|hf3|kh31[ap]|yj91|asm3|talos7?|seadart)$/;
export const engineOf = (id: string): 'jet' | 'ramjet' | 'rocket' => (JET.test(id) ? 'jet' : RAM.test(id) ? 'ramjet' : 'rocket');

/** The way in: `skim` low over the water to the end; `hilo` high and fast, then down to the wave tops for the last stretch; `dive` high until close, then steeply down on the target; `pop` low, a climb at the end and down on the deck; `line` straight at what it was aimed at. */
export type Approach = 'skim' | 'hilo' | 'dive' | 'pop' | 'line';
const DIVE = /^(kh22|kh32|kh15|kh47|ksr[25]|yj21|regulus|ssn3[stcf]?|k10s|alarm)$/, POP = /^(harpoon(13|sub)?|agm84|slam(er)?|jsow|stormshadow|jassm|penguin|agm119)$/, SKIM = /^(ssn1|kh101)$/;
export function approachOf(m: Pick<Missile, 'id' | 'alt' | 'term' | 'role'>): Approach { return DIVE.test(m.id) || m.role === 'arm' ? 'dive' : POP.test(m.id) ? 'pop' : SKIM.test(m.id) ? 'skim' : m.alt >= 5000 && m.term < 60 ? 'hilo' : m.term >= 20 || m.alt >= 300 ? 'line' : 'skim'; }
/** Steepness of the last dive, height lost for each metre forward. */
export const slopeOf = (a: Approach) => (a === 'dive' ? 0.7 : a === 'pop' ? 0.4 : 0.16);
/** The climb of a missile that pops up: where it starts, and how high it goes, m. */
export const POPUP = { from: 3400, top: 420 };
const h = (m: number) => (m >= 1000 ? `${+(m / 1000).toFixed(1)} km` : `${Math.round(m)} m`);
export function pathWords(m: Missile): string {
  if (m.ballistic) return 'Up out of the air and down on the target'; if (m.role === 'asw') return `Flies at ${h(m.alt)}, drops its payload over the submarine`; if (m.role === 'sam' || m.role === 'aam') return 'Straight at the point where it will meet the target';
  return { skim: `Skims the sea at ${h(m.alt)}, the last stretch at ${h(m.term)}`, hilo: `Flies at ${h(m.alt)}, then comes down to ${h(m.term)} for the last stretch`, dive: `Flies at ${h(m.alt)}, then dives steeply on the target`, pop: `Skims the sea at ${h(m.alt)}, climbs to about ${h(POPUP.top)} close in and dives on the target`, line: `Flies at ${h(m.alt)} and comes down at the target in a straight line` }[approachOf(m)];
}

/** Anti-aircraft missiles that can be sent at a ship in sight of the radar in a pinch: how far, m. An SM-6 has its own seeker and goes over the horizon. */
const SURF: Record<string, number> = { sm6: 240000, talos: 35000, talos7: 35000 };
export function surfaceReach(m: Missile): number { return m.role !== 'sam' ? 0 : SURF[m.id] ?? (/^(sm[12]|mk57sm2|tartar|terrier|seadart|essm|mk57$|ssparrow|bpdms|seaslug|san[1347]|seacat|masurca|shtilvl)/.test(m.id) ? Math.min(35000, m.range * 0.8) : 0); }
