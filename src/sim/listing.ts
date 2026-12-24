import type { ShipClass } from './shipdef.ts';

/** US hull numbers, as borne in the year the ship is shown. Ships that never had one are left out. */
const HULL = `iowa BB-61 panay28 PR-5 duane84 WHEC-33 bear83 WMEC-901 polarstar WAGB-10 thetis31 WPC-111 harrietlane26 WSC-141 curtiss40 AV-4 artemis44 AKA-21 lcsl LCS(L)-45 sanfrancisco90 C-5 marblehead94 C-11 castine94 PG-6 paducah05 PG-18 amphitrite95 BM-2 newjersey68 BB-62 kidd661 DD-661 fargo CL-106 oregoncity CA-122 mckean APD-5 childs AVD-1 lawrence43 DD-250 harmon DE-678 randolph CV-15 goldsborough DDG-20 dahlgren DDG-43 yarnell CG-17 barry33 DD-933 longbeach61 CGN-9 fletcher DD-445 essex CV-9 atlanta CL-51 gato SS-212 iowa84 BB-61 nimitz CVN-68 nimitz86 CVN-68 longbeach CGN-9 spruance DD-963 pegasus PHM-1 losangeles SSN-719 washington BB-56 baltimore CA-68 cleveland CL-55 sumner DD-692 sanfrancisco CA-38 bunkerhill CG-52
arleighburke DDG-51 perry FFG-58 knox FF-1052 enterprise CV-6 southdakota BB-57 brooklyn CL-40 buckley DE-51 littlerock CLG-4 leahy DLG-16 avenger MCM-1 preble DDG-88 zumwalt DDG-1000 virginia SSN-774 tarawa LHA-1 wasp LHD-1 america LHA-6 whidbey LSD-41 austin LPD-4 sanantonio LPD-17
newport LST-1179 haskell APA-117 arizona BB-39 nevada BB-36 newmexico BB-40 tennessee BB-43 wyoming BB-32 alaska CB-1 portland CA-33 benson DD-421 gearing DD-710 clemson DD-186 maine95 ACR-1 pennsylvania45 BB-38 westvirginia BB-48 newmexico42 BB-40 pensacola CA-24 wichita CA-45
desmoines CA-148 worcester CL-144 terror CM-5 mahan DD-371 gridley DD-382 somers DD-395 benham DD-404 butler DE-345 edsall DE-329 erie PG-50 treasury WPG-36 colorado BB-45 texas BB-35 utah BB-31 delaware BB-28 southcarolina BB-27 omaha CL-8 caldwell DD-73 sampson DD-63 paulding DD-26
asheville PG-21 sacramento PG-19 eagle PE-2 lexington CV-2 saratoga44 CV-3 ranger4 CV-4 wasp7 CV-7 independence22 CVL-25 saipan CVL-48 northampton CA-26 bogue CVE-9 casablanca CVE-55 sangamon CVE-26 commencementbay CVE-107 midway CVB-43 shangrila CVA-38 midway71 CVA-41 forrestal CVA-59 kittyhawk CV-66
enterprise65 CVAN-65 kennedy CVA-67 essex43 CV-10 oriskany CV-34 hornet8 CV-8 langley CV-1 longisland CVE-1 iwojima LPH-2 ford CVN-78 blueridge LCC-19 thomaston LSD-32 raleigh62 LPD-1 anchorage LSD-36 desoto LST-1175 carronade IFS-1 wickes DD-75 currituck AV-11 tangier AV-8 northwind WAG-282
northland WPG-49 lapwing AM-52 canberra CAG-2 albany CG-10 galveston CLG-3 northampton61 CLC-1 norfolk DL-1 mitscher DL-2 coontz DLG-14 bainbridge DLGN-25 belknap DLG-31 truxtun CGN-35 california CGN-36 sherman DD-932 somers68 DDG-34 cfadams DDG-2 gearingfram DD-853 ernestsmall DDR-838
dealey DE-1014 claudjones DE-1034 bronstein DE-1038 garcia DE-1047 brooke DEG-1 glover AGDE-1 indiana BB-1 iowa97 BB-4 kearsarge BB-5 illinois BB-7 missouri03 BB-11 virginiabb BB-13 connecticut BB-18 idaho10 BB-24 maryland05 ACR-8 tennessee06 ACR-10 stlouis C-20 brooklyn96 ACR-3
newyork ACR-2 olympia C-6 puritan BM-1 arkansas02 BM-7 newark C-1 charleston C-2 baltimore90 C-3 raleigh C-8 columbia94 C-12 denver04 C-14 chester08 CS-1 bainbridge02 DD-1 truxtun02 DD-14 dolphin PG-24 yorktown89 PG-4 petrel PG-2 helena97 PG-9 rboat SS-91 uss_s38 SS-143 tarpon SS-175
sargo SS-197 marlin SS-205 balao SS-311 tench SS-423 guppy SS-406 k1sub SSK-1 tang51 SS-564 nautilus SSN-571 seawolf57 SSN-575 skate SSN-578 barbel SS-581 skipjack SSN-585 tullibee SSN-597 thresher SSN-594 sturgeon SSN-637 growler SSG-577 halibut SSGN-587 ssbn598 SSBN-598
ethanallen SSBN-608 ssbn616 SSBN-616 ohio SSBN-726 sailfish SSR-572 triton SSRN-586 seawolf97 SSN-21 carpenter DDK-825 evarts DE-5 farragut34 DD-348 fletcherdde DDE-449 porter DD-356 sims DD-409 tacoma PF-13 virginia78 CGN-38 aggressive MSO-422 asheville66 PG-84 catskill MCS-1 charleston68 LKA-113 casagrande LSD-13 tulare AKA-112 paulrevere APA-248 andromeda44 AKA-15 terrebonne LST-1156 talbot LST-1153 sacramento64 AOE-1 wichita69 AOR-1 mars AFS-1 kilauea AE-26 cimarron AO-22 waccamaw AO-109 simonlake AS-33 hunley62 AS-31 fulton AS-11 dixie AD-14 vulcan AR-5 mckinley AGC-7 ruchamkin LPR-89 pawnee ATF-74 preserver ARS-8 kittiwake60 ASR-13 hamilton67 WHEC-715 reliance64 WMEC-615 owasco WHEC-39 glacier WAGB-4 bramble WLB-392 auk AM-57 barnegat AVP-10 valcour AGF-1 suribachi AE-21 patapsco AOG-1 bryce AD-36 proteus AS-19 barrett T-AP-196 alacrity520 MSO-520 annapolis AGMR-1 arlington AGMR-2 wright CC-2 nortonsound73 AVM-1 vandenberg T-AGM-10 vanguard69 T-AGM-19 topeka CLG-8 savage DER-386 mitscherddg DDG-35 decatur DDG-31 laffey DD-724
uss_albacore AGSS-569 uss_grayback SSG-574 uss_narwhal SS-167 uss_trout SS-202 montana BB-67 montana84 BB-67
elliot DD-967 kidd DDG-993 ticonderoga CG-47 mahan98 DDG-72 lucas DDG-125 ohperry FFG-7 roark DE-1053`.split(/\s+/);
const NO: Record<string, string> = {}; for (let i = 0; i < HULL.length; i += 2) NO[HULL[i]] = HULL[i + 1];
export const hullNo = (c: Pick<ShipClass, 'id'>): string | undefined => NO[c.id];

/** Numbers that ran on through a change of letters sort as one series: CV-6, CVA-59, CVN-68. */
const series = (h: string) => { const [a] = h.split('-'); return /^CV(?!E)/.test(a) ? 'CV' : /SS/.test(a) ? 'SS' : /^(DL|CG)/.test(a) ? 'CG' : /^(DD|DDE|DDK|DDR)$/.test(a) ? 'DD' : /^(DE|FF)$/.test(a) ? 'DE' : a; };
type Named = Pick<ShipClass, 'id' | 'name' | 'nation' | 'year'>;
/** What a ship is called wherever one is picked or shown: "1944 USS Iowa (BB-61)", "1941 HMS Hood". */
export const listName = (c: Named) => { const n = c.name.replace(/ \([^)]*\)$/, ''), h = NO[c.id]; return `${c.year} ${n}${h ? ` (${h})` : ''}`; };
const bare = (n: string) => n.replace(/^[A-Z]{2,5} (?=\p{L})/u, '');
/** By name, whatever the prefix; American ships after the rest, by hull number, those without one last. */
export function byName(a: Named, b: Named): number {
  const ua = a.nation === 'USA', ub = b.nation === 'USA'; if (ua !== ub) return ua ? 1 : -1;
  if (ua) { const x = NO[a.id], y = NO[b.id]; if (!x !== !y) return x ? -1 : 1; if (x && y) { const d = series(x).localeCompare(series(y)) || +x.split('-')[1] - +y.split('-')[1]; if (d) return d; } }
  return bare(a.name).localeCompare(bare(b.name), undefined, { numeric: true }) || a.year - b.year;
}
