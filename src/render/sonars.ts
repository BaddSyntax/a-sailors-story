import { GEARS } from '../sim/gear.ts';
import type { Yard } from './yard.ts';
import { gearModel } from './gearkit.ts';
import { sonar, tail } from './kit_us.ts';

type Row = Record<string, [string, number?][]>;
const keel = (id: string, u: number, ships: string): Row => Object.fromEntries(ships.split(' ').map((k) => [k, [[id, u]]])), bow = (id: string, ships: string): Row => Object.fromEntries(ships.split(' ').map((k) => [k, [[id]]]));
/** Hull and bow sonars of the ships whose own plans do not fit them. A number after the name puts a dome on the keel at that share of the length ahead of amidships; without one it is a bulb in the forefoot, or an array inside the bow of a submarine. */
const SET: Row = {
  fletcher: [['qc', 0.3]], atlanta: [['qc', 0.3]], sumner: [['qc', 0.3]], gearing: [['qc', 0.3]], benson: [['qc', 0.3]], buckley: [['qc', 0.3]], gato: [['qc', 0.34]],
  losangeles: [['bqq5']], virginia: [['bqq10']], zumwalt: [['sqs60']], zumwaltcps: [['sqs60']], zumwalt26: [['sqs60']], avenger: [['sqq32', 0.18]],
  z39: [['sgeraet', 0.32]], typeXXI: [['ghg', 0.36]], bremen: [['dsqs23']], sachsen: [['dsqs23']], dezeven: [['dsqs23']], type212: [['dbqs40']],
  belfast: [['t128', 0.32]], cossack: [['t128', 0.3]], bluebell: [['t128', 0.28]], abdiel: [['t128', 0.3]], hunt2: [['t128', 0.3]], upholder: [['t128', 0.34]], lochfada: [['t144', 0.28]], riverff: [['t144', 0.28]], algerine: [['t144', 0.28]],
  exeter: [['t184', 0.3]], antrim: [['t184', 0.32]], leander: [['t184', 0.3], ['t170', 0.2]], broadsword: [['t2016', 0.3]], invincible: [['t2016', 0.33]], illustrious14: [['t2016', 0.33]], daring: [['mfs7000']], trafalgar: [['t2020']], astute: [['t2076']],
  fubuki: [['t93sonar', 0.3]], yukikaze: [['t93sonar', 0.3]], akizuki: [['t93sonar', 0.3]], yubari: [['t93sonar', 0.3]], i19: [['t93sonar']],
  kirov: [['horsejaw']], udaloy: [['horsejaw']], sovremennyy: [['bullhorn', 0.33]], slava: [['bullhorn', 0.34]], kara: [['bullnose']], krivak: [['bullnose']], kronstadt: [['bullnose']], kashin: [['wolfpaw', 0.3]], grisha: [['argun', 0.26]], kiev: [['moosejaw']], neustrashimy: [['zvezda']], gorshkov: [['zarya']],
  foxtrot: [['hercules']], charlie: [['kerch']], alfa: [['alfaokean']], victor3: [['sharkgill']], akula: [['sharkgill']], oscar2: [['sharkgill']], kilo: [['rubikon']], severodvinsk: [['irtysh']], nanchang: [['sjd']],
  // Ships built from plans, where the books name the set.
  ...keel('qc', 0.3, 'mahan gridley somers benham butler edsall pce pc173 treasury'), ...keel('sqs4', 0.3, 'dealey claudjones sherman ernestsmall mitscher harukaze murasame59'), ...keel('sqs23', 0.31, 'coontz bainbridge albany cfadams somers68 gearingfram amatsukaze yamagumo takatsuki'), ...bow('sqs26', 'belknap truxtun california garcia brooke glover bronstein'),
  ...keel('t128', 0.3, 'achates icarus faulknor35 jervis legion onslaught ambuscade brissenden wellington kittiwake'), ...keel('t144', 0.29, 'hind hadleigh egret rocket caesar'), ...keel('t177', 0.3, 'torquay mohawk63 londonderry'), ...keel('t184', 0.3, 'bristol73 alacrity euryalus64 canterbury71'), ...keel('t2016', 0.3, 'andromeda gloucester85 coventry88'), ...bow('t2050', 'cornwall88 norfolk90'),
  ...bow('dubv23', 'suffren67 aconit tourville gleygues galisson56'), ...bow('oqs4', 'hatsuyuki hatakaze asagiri murasame'), ...keel('oqs3', 0.3, 'haruna tachikaze minegumo chikugo'),
  ...keel('t93sonar', 0.3, 'mutsuki hatsuharu shigure asashio yugumo shimakaze matsu otori shimushu mikura kaibokan2 ch28 w19 kitakami nagara'),
  ...keel('t128', 0.3, 'stlaurent plover dragonfly bendigo sheffield penelope hobart'), ...keel('t170', 0.28, 'puma salisbury mermaid73'), ...keel('t184', 0.3, 'godavari'), ...keel('sgeraet', 0.32, 'z23'), ...keel('argun', 0.26, 'kotor kaszub'), ...bow('moosejaw', 'moskva'),
  ...keel('sqs23', 0.31, 'lutjens doria64 vveneto impavido baleares73'), ...keel('sqs56', 0.3, 'descubierta minerva yavuz hydra92'), ...keel('sqs4', 0.3, 'isuzu'), ...bow('sqs26', 'kongo atago07 maya20'), ...bow('oqs4', 'takanami'), ...bow('dsqs23', 'brandenburg sejong'), ...bow('sjd', 'lanzhou kunming'), ...keel('bullhorn', 0.33, 'guangzhou maanshan xuzhou'),
  ...keel('qc', 0.34, 'tarpon sargo balao tench'), ...bow('sharkgill', 'su_typhoon su_delta4 su_sierra su_komsomolets'), ...bow('kerch', 'su_yankee su_delta1 su_delta2 su_delta3 su_victor1 su_victor2 su_papa'), ...keel('tamir', 0.34, 'su_whiskey su_quebec su_zulu'), ...bow('bqq5', 'sturgeon'), ...bow('t2020', 'ssn_swiftsure hms_splendid'),
  ...keel('t128', 0.3, 'atherstone40 talybont43 codrington30 express39 blackswan40 whitehaven41 charybdis42 uganda44 liverpool45 london41 lookout42'), ...keel('t144', 0.29, 'barfleur44 scorpion47 mountsbay49'), ...keel('t170', 0.28, 'cavalier66 ulster57 exmouth68 llandaff66 rothesay60 otago63 derwent64 vampire73 anzac61 trishul79 nigeria65'),
  ...keel('t177', 0.3, 'gurkha79'), ...keel('t184', 0.3, 'amazon74 taragiri80'), ...bow('t2050', 'argyll18'), ...keel('sqs4', 0.3, 'assiniboine63 mackenzie62'), ...keel('wolfpaw', 0.3, 'rajput80'),
  ...bow('bullnose', 'kynda kanin'), ...keel('argun', 0.26, 'koni parchim2'), ...keel('hercules', 0.28, 'petya mirka poti'), ...keel('tamir', 0.28, 'sverdlov skoryy t43 t58'),
};
const TOWED: Record<string, [string, number][]> = { kirov: [['horsetail', -0.44]], udaloy: [['horsetail', -0.46]], kiev: [['marestail', -0.46]] };

/** Puts an array inside the bow of a submarine, as far forward as it fits within the skin. */
function bowArray(y: Yard, id: string) {
  const m = gearModel(id, y.paint).base.p, h = y.c.L / 2, p = y.g.p, ring = new Map<number, [number, number, number]>(); let z0 = 0; for (let i = 2; i < m.length; i += 3) z0 = Math.min(z0, m[i]);
  for (let i = 0; i < p.length; i += 3) if (p[i] > h * 0.3 && Math.abs(p[i + 1]) < y.c.B * 0.52) { const k = Math.round(p[i]), r = ring.get(k) ?? [0, 1e9, -1e9]; r[0] = Math.max(r[0], Math.abs(p[i + 1])); r[1] = Math.min(r[1], p[i + 2]); r[2] = Math.max(r[2], p[i + 2]); ring.set(k, r); }
  let last: [number, number, number] | undefined; for (let k = Math.ceil(h); k > h * 0.3; k--) { const r = ring.get(k); if (r) last = r; else if (last) ring.set(k, last); }
  const mid = (x: number) => { const r = ring.get(Math.round(x)); return r ? (r[1] + r[2]) / 2 : 0; };
  let x = h * 0.92; for (; x > h * 0.55; x -= 0.5) { const z = mid(x) - z0 / 2; let ok = true; for (let i = 0; i < m.length && ok; i += 3) { const r = ring.get(Math.floor(x + m[i] + 1)); ok = !!r && Math.hypot(m[i + 1] / r[0], (z + m[i + 2] - (r[1] + r[2]) / 2) / ((r[2] - r[1]) / 2)) < 0.97; } if (ok) break; }
  y.fit(id, x, 0, mid(x) - z0 / 2); const r = ring.get(Math.round(x)); if (r) y.g.tube([x, 0, mid(x)], [x, 0, r[1] + 0.02], 0.3, 0.3, y.p.steel, 8); // its seat on the keel
}
export function hullSonar(y: Yard) {
  const have = y.fitted.some((f) => GEARS[f.id]?.kind === 'sonar' && !/tail|sqr/.test(f.id)); if (have) return;
  for (const [id, u] of SET[y.c.id] ?? []) if (u !== undefined) sonar(y, id, u * y.c.L); else if (y.c.type === 'SS') bowArray(y, id); else if (y.rakeB < 0) y.fit(id, y.c.L / 2 + y.rakeB - 7, 0, -y.c.T + GEARS[id].h * 0.42); else sonar(y, id);
  for (const [id, u] of TOWED[y.c.id] ?? []) tail(y, u * y.c.L, [id]);
}
