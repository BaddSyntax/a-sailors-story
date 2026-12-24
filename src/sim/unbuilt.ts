/** Ships and aircraft that never served, and how far they got. Anything of the kind that is added belongs in this list: it is marked wherever it is shown, and there is a filter for it. */
export type Fate = 'never built' | 'never finished' | 'prototype only';
const LIST: Record<'ships' | 'planes', Record<Fate, string>> = {
  ships: {
    'never built': 'montana montana84 h44 iowa58 kentucky56 iowa62 iowaias iowacv montanaias longbeach80 sanantoniobmd illinois42 g3 n3 incomparable cc1five tillman kii no13 a150 alsace lyon l20 oclass d1047 cvv cva01 malta habakkuk cgn42',
    'never finished': 'gzeppelin mackensen17 ibuki43 aquila lion38 cc1 sodak20 cva58 tosa amagi23 normandie14 caracciolo yorck h39 soyuz kronshtadt stalingrad ulyanovsk',
    'prototype only': '',
  },
  planes: {
    'never built': '',
    'never finished': '',
    'prototype only': 'tsr2 cf105 yak41 p6m ar197',
  },
};
const flip = (k: 'ships' | 'planes') => new Map(Object.entries(LIST[k]).flatMap(([f, ids]) => ids.split(/\s+/).filter(Boolean).map((id): [string, Fate] => [id, f as Fate]))), S = flip('ships'), P = flip('planes');
export const shipFate = (id: string) => S.get(id);
export const planeFate = (id: string) => P.get(id);
export const listed = () => ({ ships: [...S.keys()], planes: [...P.keys()] });
/** What it means, for the page about it. */
export const FATE: Record<Fate, string> = {
  'never built': 'Hypothetical. This was proposed or designed but never built. Where no drawing or figure exists, the game fills the gap with a reasonable guess.',
  'never finished': 'Hypothetical. Work on this began but it was never finished. It is shown as it would have gone into service.',
  'prototype only': 'Hypothetical. Only prototypes were built and it never entered service. Weapons and figures are those that were planned or reasonable for it.',
};
