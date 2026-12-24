import type { Craft } from './airframe.ts';
import { US_WW2 } from './craft_usw.ts';
import { US_JET } from './craft_usj.ts';
import { US_HELO } from './craft_ush.ts';
import { US_AF } from './craft_usa.ts';
import { UK_JET } from './craft_ukj.ts';
import { UK_WW2 } from './craft_ukw.ts';
import { FRANCE_WW2 } from './craft_fr.ts';
import { NATO } from './craft_nato.ts';
import { AXIS } from './craft_axis.ts';
import { JAPAN } from './craft_jp.ts';
import { ITALY } from './craft_it.ts';
import { SOVIET } from './craft_su.ts';
import { CHINA } from './craft_cn.ts';
import { US_MORE } from './craft_us2.ts';
import { COMMON } from './craft_cw2.ts';
import { JAPAN_MORE } from './craft_jp2.ts';
import { GERMAN_MORE } from './craft_de2.ts';
import { ITALY_MORE } from './craft_it2.ts';
import { FRANCE_MORE } from './craft_fr2.ts';
import { EAST_MORE } from './craft_su2.ts';
import { GREAT_WAR } from './craft_ww1.ts';
import { SOUTH } from './craft_ar.ts';

/** Every aircraft built from a table by airframe.ts. */
export const SETS: Record<string, Craft>[] = [US_WW2, US_JET, US_HELO, US_AF, UK_JET, UK_WW2, FRANCE_WW2, NATO, AXIS, JAPAN, ITALY, SOVIET, CHINA, US_MORE, COMMON, JAPAN_MORE, GERMAN_MORE, ITALY_MORE, FRANCE_MORE, EAST_MORE, GREAT_WAR, SOUTH];
export const CRAFTS: Record<string, Craft> = Object.assign({}, ...SETS);
