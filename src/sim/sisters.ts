import type { ShipClass } from './shipdef.ts';
import { hullNo } from './listing.ts';
import { PLANS } from './shipplan.ts';
import { SISTERS_US } from './sisters_us.ts';
import { SISTERS_EU } from './sisters_eu.ts';
import { SISTERS_ROW } from './sisters_row.ts';
import { SISTERS_TODAY } from './sisters_today.ts';

/** One ship of a class: her full name, and the number she wore, '' for none. */
export interface Sister { name: string; no: string }
const PREFIX = /^(JDS|RSS|SAS|KD|KDB|BRP|USS|USNS|USCGC|USAT|CSS|SS|MV|RMS|HM[A-Z]{1,2}S|HMS|RFA|SMS|KMS|FGS|ORP|HNLMS|HNoMS|HDMS|HSwMS|INS|PNS|TCG|NRP|JS|FS|ITS|ARA|BNS|ROKS|PLANS|ROCS|HTMS|KRI|BAP|ACH|SPS|HS|FNS|KNM|USAV|HMT|HMCS|HMAS|HMNZS|HMIS|HMVS) (?=\S)/;
const plain = (n: string) => n.replace(/ \([^)]*\)$/, ''), bare = (n: string) => plain(n).replace(PREFIX, '');
const own = (c: ShipClass): Sister => { const n = PLANS[c.id]?.num; return { name: plain(c.name), no: hullNo(c) ?? (typeof n === 'string' ? n : n?.[0]) ?? '' }; };
const made = new Map<string, Sister[]>();
/** Every ship of the class that can be picked; the one the class is shown by is among them. */
export function sistersOf(c: ShipClass): Sister[] {
  let l = made.get(c.id); if (l) return l; const text = SISTERS_US[c.id] ?? SISTERS_EU[c.id] ?? SISTERS_ROW[c.id] ?? SISTERS_TODAY[c.id], me = own(c); l = [];
  if (text) { const front = plain(c.name).slice(0, plain(c.name).length - bare(c.name).length); for (const q of text.split(';')) { const [, no, name] = /^\s*(\S+)\s+(.+?)\s*$/.exec(q) ?? []; if (!name) continue; l.push(bare(name) === bare(c.name) ? { name: me.name, no: me.no || (no === '-' ? '' : no) } : { name: PREFIX.test(name) ? name : front + name, no: no === '-' ? '' : no }); } }
  if (!l.some((q) => q.name === me.name)) l.unshift(me); made.set(c.id, l); return l;
}
/** The class under the name and number of one of its ships. */
export function asSister(c: ShipClass, name?: string): ShipClass { if (!name || name === plain(c.name)) return c; const s = sistersOf(c).find((q) => q.name === name); return s ? { ...c, name: s.name, no: s.no } : c; }
export const sisterLabel = (s: Sister) => s.name + (s.no ? ` (${s.no})` : '');
