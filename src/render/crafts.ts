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

/** Every aircraft built from a table by airframe.ts. */
export const SETS: Record<string, Craft>[] = [US_WW2, US_JET, US_HELO, US_AF, UK_JET, UK_WW2, FRANCE_WW2, NATO, AXIS, JAPAN, ITALY, SOVIET, CHINA];
export const CRAFTS: Record<string, Craft> = Object.assign({}, ...SETS);
