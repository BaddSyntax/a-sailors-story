import type { PlaneType } from './planedefs.ts';
import { US_WW2_AIR } from './planes_usw.ts';
import { US_JET_AIR } from './planes_usj.ts';
import { US_HELO_AIR } from './planes_ush.ts';
import { US_AF_AIR } from './planes_usa.ts';
import { UK_JET_AIR } from './planes_ukj.ts';
import { UK_WW2_AIR } from './planes_ukw.ts';
import { FRANCE_WW2_AIR } from './planes_fr.ts';
import { NATO_AIR } from './planes_nato.ts';
import { AXIS_AIR } from './planes_axis.ts';
import { JAPAN_AIR } from './planes_jp.ts';
import { ITALY_AIR } from './planes_it.ts';
import { SOVIET_AIR } from './planes_su.ts';
import { CHINA_AIR } from './planes_cn.ts';
import { US_MORE_AIR } from './planes_us2.ts';
import { COMMON_AIR } from './planes_cw2.ts';
import { JAPAN_MORE_AIR } from './planes_jp2.ts';
import { GERMAN_MORE_AIR } from './planes_de2.ts';
import { ITALY_MORE_AIR } from './planes_it2.ts';
import { FRANCE_MORE_AIR } from './planes_fr2.ts';
import { EAST_MORE_AIR } from './planes_su2.ts';
import { GREAT_WAR_AIR } from './planes_ww1.ts';
import { SOUTH_AIR } from './planes_ar.ts';

/** Aircraft whose models are in src/render/craft_*.ts. */
export const AIR_FLEET: Record<string, PlaneType> = { ...US_WW2_AIR, ...US_JET_AIR, ...US_HELO_AIR, ...US_AF_AIR, ...UK_JET_AIR, ...UK_WW2_AIR, ...FRANCE_WW2_AIR, ...NATO_AIR, ...AXIS_AIR, ...JAPAN_AIR, ...ITALY_AIR, ...SOVIET_AIR, ...CHINA_AIR, ...US_MORE_AIR, ...COMMON_AIR, ...JAPAN_MORE_AIR, ...GERMAN_MORE_AIR, ...ITALY_MORE_AIR, ...FRANCE_MORE_AIR, ...EAST_MORE_AIR, ...GREAT_WAR_AIR, ...SOUTH_AIR };
