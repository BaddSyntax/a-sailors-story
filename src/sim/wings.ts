import type { ShipClass } from './shipdef.ts';
import { BOOK } from './wings_data.ts';

/** One air group a ship carried, or was meant to carry. The first choice is always what her plan gives. */
export interface Wing { /** short name for the menu: "CVW-11", "Falklands", "Trials" */ name: string; year?: number; air: [string, number][]; /** never embarked: a trial or a proposal */ trial?: boolean; /** worked out, not from a source: shown in red */ assumed?: boolean; note?: string }

/** Other air groups of a ship, beside the one in her plan. */
export const WINGS: Record<string, Wing[]> = BOOK;
/** Ships whose own air group (`air` in the plan) is an estimate. */
export const GUESSED_AIR = new Set<string>('iowaias montanaias iowacv iowatinian iowa62 illinois42 saipan midway commencementbay longisland langley oriskany shangrila forrestal wright vss78 cvv cva58 unryu shinano ibuki43 malta habakkuk ulyanovsk fujian izumo24 type004 victorious58 saopaulo juancarlos sangiorgio87 illustrious14 colossus45 kaiyo liaoning ocean unicorn43 pretoriacastle bearn notoro24 kamoi33 mizuho39 kamikawa39 miraglia27 europa15 foudre14 campania15 benmychree15 chitose38 nisshin39 teste32 arkroyal14 engadine15 orlitsa15'.split(' '));

/** All groups she can be shown with, her own first. */
export const wingsOf = (c: ShipClass): Wing[] => (!c.air?.length ? [] : [{ name: 'As built into the game', year: c.year, air: c.air, assumed: GUESSED_AIR.has(c.id) }, ...(WINGS[c.id] ?? [])]);
