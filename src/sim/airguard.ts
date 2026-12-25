import type { PlaneType } from './planedefs.ts';
import type { Missile } from './weapons.ts';
import type { Plane } from './air.ts';
import type { MslRun } from './missiles.ts';
import type { World } from './world.ts';

/* How an aircraft under attack looks after itself: burning flares for missiles that home on heat, and bundles of
   foil for those that follow radar. Bombers threw foil from 1943; cartridges fired by the crew or by a warning set
   came into general use from the late 1960s, also on aircraft built before then. */
export interface Guard { flares: number; chaff: number }
const FOIL = /^(lancaster|halifax|stirling|wellington|b17|b24|b29|b32|liberator|privateer|lincoln|mosquito|b47|b36|b45|b57|b66|canberra|ju88|ju188|ju388|do217|he177|me264|tu4|warwick)$/, KEPT = /^(a4|a4b|a4c|a3|a6|ea6|a7|f4|f8|f100|f101|f105|f111|b52|b58|a1|a1e|p3|c130|e2|ov10|atlantic1?|y8q|alize|s2|s2ar|gannet|tu16|tu22|tu95|tu95ms|tu142|il38|be12|vulcan|victor|buccaneer|mirage3|mirage3ar|dagger|f104|f104s|f5e|draken|lansen|viggen|g91|pucara|mb339|uh1h|ch46|ch47|sh3|seaking|wessex|wessexhu5|lynx|mi8|mi14|tu95|an12|an26|c119|kc135|shackleton)$/;
const NONE = /trainer|airship|target|experimental/i, STEALTH = /^(b2|b21|f117|rah66|ah56|mi1|mi2|mi4|hup|uh2|ch54|sr71|yf12|a12|xb70|u2)$/;
export function selfDefence(t: PlaneType): Guard {
  if (FOIL.test(t.id)) return { flares: 0, chaff: t.id === 'mosquito' ? 12 : 30 }; if (STEALTH.test(t.id) || NONE.test(t.job)) return { flares: 0, chaff: 0 };
  const y = t.year ?? (t.kind === 'prop' ? 0 : 1975); if (!KEPT.test(t.id) && (y < 1966 || y > 2100 || (t.kind === 'prop' && y < 1975))) return { flares: 0, chaff: 0 }; const n = t.span > 25 ? 60 : t.kind === 'helo' ? 30 : 32; return { flares: n, chaff: n };
}
const HEAT = /^(aim9x?|aim9b|r60|r73|r3s|r23|asraam|magic|mica|redtop|firestreak|pl5|pl8|pl10|ram|searam|sadral|simbad|tetral|gibka|san3|hhq10[se]?|umkhonto|aim26)$/, PICTURE = /^(aim9x|asraam|pl10|sadral|simbad|tetral|ram|searam|hhq10[se]?|r73|mica|umkhonto|micavl)$/, OWN = /^(sm6|micavl|tc2n|aster|aim120|meteor|r77|r37|aim54|pl12|pl15|hhq9|seaceptor|barak8|san6|cdome|redut)/;
export const homesOnHeat = (m: Missile) => HEAT.test(m.id);
/** Share of missiles that go for the decoy. Seekers that see a picture, or carry a radar of their own, are hard to fool. */
export const spoils = (m: Missile) => (homesOnHeat(m) ? (PICTURE.test(m.id) ? 0.15 : 0.5) : m.id === 'seacat' || m.id === 'seacat3' || m.id === 'talos7' ? 0 : OWN.test(m.id) ? 0.14 : 0.3);
/** An aircraft notices what is coming for it and throws something out. Asked at every step of a missile in the air; it acts once for each. */
export function guard(w: World, m: MslRun, p: Plane, d: number) {
  if (m.met || d > Math.max(1500, m.v * 4.5)) return; m.met = true; const heat = homesOnHeat(m.w), k = heat ? 'flares' : 'chaff'; p.guard ??= selfDefence(p.type); if (p.guard[k] <= 0 || !w.rng.chance(heat ? 0.7 : 0.88)) return;
  const n = Math.min(p.guard[k], heat ? 6 : 5); p.guard[k] -= n; m.spoil = spoils(m.w); w.events.push({ k: 'decoy', x: p.x, y: p.y, z: p.z, hdg: p.hdg, v: p.v, heat, n });
}
