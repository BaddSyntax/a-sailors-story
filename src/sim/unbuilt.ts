/** Ships and aircraft that never served, and how far they got. Anything of the kind that is added belongs in this list: it is marked wherever it is shown, and there is a filter for it. */
import { MADE_UP } from '#extra/data.ts';
export type Fate = 'never built' | 'never finished' | 'prototype only' | 'from fiction';
const LIST: Record<'ships' | 'planes', Record<Fate, string>> = {
  ships: {
    'never built': 'yamato90 bubnov16 montana montana84 h44 iowa58 kentucky56 iowa62 iowaias iowacv iowatinian montanaias longbeach80 sanantoniobmd illinois42 lcsmmc lcsffgx scs74 vss78 arsenal97 csgn76 zumwaltcps g3 n3 incomparable cc1five tillman kii no13 a150 alsace lyon l20 oclass d1047 cvv cva01 malta habakkuk cgn42 la_sealance',
    'never finished': 'gzeppelin mackensen17 ibuki43 aquila lion38 cc1 sodak20 cva58 tosa amagi23 normandie14 caracciolo yorck h39 soyuz kronshtadt stalingrad ulyanovsk type004 glasgow28 venturer27 constellation29 tw_haikun',
    'prototype only': '',
    'from fiction': MADE_UP.ships,
  },
  planes: {
    'from fiction': MADE_UP.planes,
    'never built': 'fb111h f111int b1r st21 f6d xf108 yak44',
    'never finished': 'a12 p1154',
    'prototype only': 'f15se f16xl tsr2 cf105 yak41 p6m ar195 ar197 a7m j7w g8n tu91 a40 x47b f111b yf12 xb70 yf23 rah66 ah56 yf17 x32b f20 f8u3 f5d xfy1 xf5u su47 me264 ho229',
  },
};
const flip = (k: 'ships' | 'planes') => new Map(Object.entries(LIST[k]).flatMap(([f, ids]) => ids.split(/\s+/).filter(Boolean).map((id): [string, Fate] => [id, f as Fate]))), S = flip('ships'), P = flip('planes');
export const shipFate = (id: string) => S.get(id);
export const planeFate = (id: string) => P.get(id);
/** Things out of stories stay out of every list unless they are asked for by name. */
export const madeUp = (id: string, plane = false) => (plane ? P : S).get(id) === 'from fiction';
/** Whether this copy of the game has any of them. The public one does not. */
export const STORIES = !!(MADE_UP.ships || MADE_UP.planes);
export const listed = () => ({ ships: [...S.keys()], planes: [...P.keys()] });
/** What it means, for the page about it. */
export const FATE: Record<Fate, string> = {
  'from fiction': 'Fiction. No navy ever planned this. It comes from a story or was made up for this game, and what no source gives is our own guess.',
  'never built': 'Hypothetical. This was proposed or designed but never built. Where no drawing or figure exists, the game fills the gap with a reasonable guess.',
  'never finished': 'Hypothetical. Work on this began but it was never finished. It is shown as it would have gone into service.',
  'prototype only': 'Hypothetical. Only prototypes were built and it never entered service. Weapons and figures are those that were planned or reasonable for it.',
};
