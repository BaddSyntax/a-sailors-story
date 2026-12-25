import type { Wing } from './wings.ts';

/* Air groups in short: ship |name |year |plane:number ... |flags |note. Flags: a = numbers worked out, t = trials or a proposal that never sailed. Numbers without `a` are those given for the ship herself, or for the standard group of her kind and year, in the ship histories. */
const TEXT = `
essex|Air Group 9|1943|hellcat:36 dauntless:36 avenger:18||The group with which the class went to war; later in 1943 Helldivers took the place of the Dauntless.
essex|Air Group 15|1944|hellcat:36 helldiver:36 avenger:18|a|Marianas and Leyte Gulf. Numbers of a standard group of the time.
essex|Kamikaze summer|1945|hellcat:37 corsair:36 helldiver:15 avenger:15||Fighters doubled and bombers cut to hold off suicide aircraft.
essex43|Late 1944|1944|hellcat:54 helldiver:24 avenger:18|a|
essex43|Early 1945|1945|hellcat:73 helldiver:15 avenger:15||Two fighter squadrons and a night flight, one squadron each of bombers and torpedo planes.
randolph|All Hellcats|1945|hellcat:73 helldiver:15 avenger:15||
randolph|After the war|1947|bearcat:32 helldiver:24 avenger:24|a|
oriskany|Late Korea|1952|f9f:36 corsair:18 a1:14|a|Air Group 102 fought with Panthers, Corsairs and Skyraiders.
oriskany|Banshees|1953|f9f:28 f2h:14 a1:14|a|
enterprise|Pearl Harbor|1941|wildcat:18 dauntless:37 devastator:18||
enterprise|Midway|1942|wildcat:27 dauntless:38 devastator:14||
enterprise|Santa Cruz|1942|wildcat:36 dauntless:34 avenger:12|a|Air Group 10.
enterprise|Truk|1944|hellcat:36 dauntless:30 avenger:18|a|Her Avengers made the first night radar strike from a carrier.
enterprise|Night Air Group 90|1945|hellcat:34 avenger:21|a|A carrier that flew only at night.
hornet8|Doolittle raid|1942|b25:16 wildcat:30 dauntless:30 devastator:12|a|Sixteen Army bombers tied down on the after deck; her own aircraft waited below until they had gone.
hornet8|Santa Cruz|1942|wildcat:36 dauntless:36 avenger:15|a|
lexington|Coral Sea|1942|wildcat:21 dauntless:35 devastator:12||
lexington|Between the wars|1936|f4b:36 bm2:18 sbu:20|a|
saratoga44|Night carrier|1945|hellcat:53 avenger:17|a|Iwo Jima, with night fighters for the invasion fleet.
saratoga44|Indian Ocean|1944|hellcat:27 dauntless:24 avenger:18|a|With the British Eastern Fleet against Sabang and Soerabaja.
ranger4|Before the war|1938|f3f:36 sbc:20 sbu:20|a|
ranger4|Norway|1943|wildcat:27 dauntless:27 avenger:18|a|Operation Leader, against shipping off Bodo.
wasp7|Malta runs|1942|spitfire:47 wildcat:20||Spitfires for Malta, flown off from the western Mediterranean.
wasp7|Before the war|1941|wildcat:27 vindicator:34|a|
independence22|As first planned|1943|hellcat:12 dauntless:9 avenger:9||The dive bombers were soon left out.
independence22|Night group|1944|hellcat:19 avenger:8||Night Air Group 41 of USS Independence.
saipan|Jets|1948|fh1:16||Fighter Squadron 17A, the first jet squadron to qualify on a carrier.
saipan|Trainer|1947|bearcat:18 avenger:12|a|
midway|After the war|1947|corsair:64 helldiver:64|a|
midway|Neptune trials|1949|p2:3 bearcat:24 corsair:24 a1:24|ta|Neptunes could take off with a bomb but not land again.
midway|Mixed group|1950|f9f:24 corsair:32 a1:24 aj1:4|a|
bogue|Early 1943|1943|wildcat:12 avenger:8||
bogue|Late 1944|1944|wildcat:9 avenger:14|a|Mostly Avengers, for hunting submarines at night.
casablanca|Hunter-killer|1944|wildcat:9 avenger:12||
casablanca|Aircraft ferry|1944|hellcat:40|a|New aircraft on their way to the front, not for use from the ship.
sangamon|Torch|1942|wildcat:12 dauntless:9 avenger:9||
sangamon|Leyte Gulf|1944|hellcat:24 avenger:9|a|
commencementbay|Antisubmarine|1951|avenger:18 corsair:8|a|
langley|Fleet problem|1929|f4b:24 bm2:12|a|
longisland|Trials|1941|f2a3:7 soc:13|a|
shangrila|Attack carrier|1962|f8:24 a4:36 a1:12|a|
shangrila|Vietnam|1970|f8:24 a4:36 e1:4|a|
midway71|Vietnam, first line period|1965|f4:12 f8:12 a4:24 a1:12 a3:7|a|
midway71|Indochina, last strikes|1973|f4:24 a7:24 a6:12 ea6:4 e2:4 sh3:6||
midway71|Japan, Hornets|1987|fa18:36 a6:16 ea6:4 e2:4 sh3:6||CVW-5 with three Hornet squadrons and no Tomcats.
midway71|Desert Storm|1991|fa18:36 a6:18 ea6:4 e2:4 sh3:6|a|
midway71|Frequent Wind|1975|ch53d:10 ch46:8|a|Fast attack aircraft landed to make room for the helicopters of the evacuation of Saigon.
forrestal|As completed|1956|f3h:12 fj4:12 f9f8:12 a1:14 a3:10|a|
forrestal|Vietnam|1967|f4:24 a4:24 a6:9 a5:6 a3:4 e2:4|a|CVW-17 at the time of the fire.
forrestal|Phantoms and Corsairs|1973|f4:24 a7:24 a6:12 a5:4 ea6:4 e2:4 sh3:6|a|
kittyhawk|Attack carrier|1963|f4:12 f8:12 a4:24 a1:12 a3:6 e1:4|a|
kittyhawk|Vietnam|1968|f4:24 a7:14 a4:14 a6:9 a5:6 a3:4 e2:4|a|
kittyhawk|Libya|1986|f14:24 a7:24 a6:10 s3:10 ea6:4 e2:4 sh3:6||
kittyhawk|Desert Storm|1991|f14:20 fa18:20 a6:14 s3:8 ea6:4 e2:4 sh3:6|a|
kittyhawk|Haiti, Army helicopters|1994|ch47:15 mh60s:40|a|Army and special forces helicopters in place of her own wing. MH-60S stands in for the Army Black Hawk.
kittyhawk|Iraq|2003|f14:10 fa18:36 s3:8 ea6:4 e2:4 sh60:8||
enterprise65|First Vietnam cruise|1965|f4:24 a4:52 a5:6 a3:6 e1:4|a|
enterprise65|First Tomcats|1974|f14:24 a7:24 a6:12 a5:6 ea6:4 e2:4 sh3:6||Fighter Squadrons 1 and 2 brought the Tomcat to sea.
enterprise65|Iran|1988|f14:24 a7:24 a6:12 s3:10 ea6:4 e2:4 sh3:6||CVW-11, Operation Praying Mantis.
enterprise65|Afghanistan|2001|f14:20 fa18:36 s3:8 ea6:4 e2:4 sh60:8|a|
enterprise65|Last cruise|2012|fa18e:24 fa18:24 ea6:4 e2:4 sh60:8|a|
kennedy|Without Phantoms|1976|f14:24 a7:24 a6:12 s3:10 ea6:4 e2:4 sh3:6||CVW-1.
kennedy|All Intruders|1983|f14:24 a6:28 s3:10 ea6:4 e2:4 sh3:6||CVW-3 off Lebanon, with two Intruder squadrons and no light attack aircraft.
kennedy|Desert Storm|1991|f14:20 a7:24 a6:14 s3:8 ea6:5 e2:5 sh3:6|a|The last war cruise of the Corsair II.
kennedy|Afghanistan|2002|f14:20 fa18:36 s3:8 ea6:4 e2:4 sh60:8|a|
nimitz86|First cruise|1976|f4:24 a7:24 a6:12 a5:4 ea6:4 e2:4 sh3:6|a|CVW-8.
nimitz86|Iran hostages|1980|f14:24 a7:24 a6:12 ea6:4 e2:4 sh3:6 ch53d:8|a|With the eight helicopters of the failed rescue; RH-53D shown as CH-53D.
nimitz86|All Grumman|1989|f14:20 a6:20 fa18:20 s3:10 ea6:4 e2:4 sh3:6|a|
nimitz86|Gulf|1991|f14:20 fa18:24 a6:10 s3:8 ea6:4 e2:4 sh3:6|a|
nimitz|Iraq|2003|fa18e:24 fa18:24 s3:8 ea6:4 e2:4 sh60:8||CVW-11, with the first two-seat Super Hornets.
nimitz|Growlers|2013|fa18e:24 fa18:24 ea18g:5 e2:4 mh60s:8 mh60r:5|a|
nimitz|Standard wing|2020|fa18e:44 ea18g:5 e2d:5 mh60s:8 mh60r:5|a|
nimitz|With F-35C|2022|fa18e:34 f35c:10 ea18g:7 e2d:5 mh60s:6 mh60r:5 mv22:3|a|As CVW-2 and CVW-9 sailed.
nimitz|With MQ-25|2027|fa18e:24 f35c:20 ea18g:7 e2d:5 mq25:4 mh60s:5 mh60r:5 mv22:3|ta|
nimitz|X-47B trials|2013|x47b:2|t|The first unmanned aircraft to land on a carrier, aboard USS George H.W. Bush.
ford|First deployment|2023|fa18e:46 ea18g:5 e2d:4 mh60s:8 mh60r:5 c2:2|a|CVW-8. No F-35C aboard.
ford|All stealth|2035|f35c:44 ea18g:7 e2d:5 mq25:8 mh60s:5 mh60r:6 mv22:3|ta|A proposal, no such wing has been formed.
tarawa|Standard|1980|ch46:12 ch53d:9 ah1w:4 uh1n:2||
tarawa|Sea control|1991|av8b:20 uh1n:2 ah1w:4||USS Nassau in the Gulf, flying as a light carrier.
wasp|Standard|1998|ch46:12 ch53e:4 av8b:6 ah1w:4 uh1n:3||A Marine expeditionary unit.
wasp|Harrier carrier|2003|av8b:24|a|Iraq, as USS Bataan and USS Bonhomme Richard.
wasp|F-35B|2018|f35b:6 mv22:10 ch53e:4 ah1z:4 uh1y:3 mh60s:2|a|
wasp|Lightning carrier|2022|f35b:20 mh60s:2|a|
america|Lightning carrier|2022|f35b:20 mh60s:2||
america|Standard|2021|f35b:6 mv22:12 ch53e:4 ah1z:4 uh1y:3 mh60s:2|a|
iwojima|Vietnam|1967|sh34:24 uh1n:2|a|Older UH-34; UH-1E shown as UH-1N.
iwojima|Mine clearing|1973|ch53d:12|a|Clearing the mines off North Vietnam.
iwojima|Sea control trials|1972|av8b:6 sh3:8|ta|USS Guam tested the Sea Control Ship; AV-8A shown as AV-8B.
iwojima|Gulf|1990|ch46:12 ch53d:6 ah1w:4 uh1n:2|a|
scs74|As a trials ship|1972|av8b:6 sh3:8|ta|
vss78|Harriers|1984|av8b:18 sh60:4|ta|
wright|Command post|1968|sh3:3|a|
cva58|More fighters|1952|f2h:80 aj1:4|ta|
cvv|Early group|1980|f4:24 a7:24 a6:10 ea6:4 e2:4 sh3:6|ta|
illustrious|Taranto|1940|swordfish:24 fulmar:15 gladiator:2||Two waves of 21 Swordfish put half the Italian battle fleet out of action.
illustrious|Madagascar|1942|wildcat:25 swordfish:21 fulmar:1||
illustrious|Mediterranean|1943|wildcat:28 seafire:10 barracuda:12|a|
illustrious|Eastern Fleet|1944|corsair:28 barracuda:21||Strikes on Sabang and Port Blair.
illustrious|Pacific|1945|corsair:36 avenger:16 walrus:2||
hermes24|Between the wars|1928|fairey3c:18|a|Fairey IIIF shown as IIIC.
eagle24|Early in the war|1940|swordfish:18 gladiator:3||
eagle24|Malta runs|1942|spitfire:31 seahurricane:4||
furious42|Norway|1940|swordfish:18 gladiator:6|a|
furious42|Tirpitz|1944|seafire:18 barracuda:18|a|
glorious35|Norway|1940|gladiator:10 swordfish:6 hurricane:7|a|With RAF fighters taken off from Bardufoss when she was sunk.
arkroyal38|First year of war|1939|swordfish:26 skua:24||
arkroyal38|Force H|1940|swordfish:30 skua:12 fulmar:12||
arkroyal38|Bismarck and Malta|1941|swordfish:36 fulmar:18||
indomitable|Pedestal|1942|wildcat:10 seahurricane:24 albacore:16|a|
indomitable|Sicily|1943|seafire:40 albacore:15|a|
indomitable|Korea years|1951|seafury:20 firefly:12|a|
indefatigable44|Tirpitz|1944|seafire:24 firefly:12 barracuda:21|a|
unicorn43|Repair ship|1945|seafire:8 barracuda:8|a|
unicorn43|Korea|1950|seafire47:12 firefly:12|a|Carrying spare aircraft to the light carriers.
colossus45|Korea|1950|seafire47:12 firefly:12||HMS Triumph, 800 and 827 Squadrons.
colossus45|Korea|1952|seafury:22 firefly:12|a|HMS Ocean and Glory.
argus42|Training|1940|swordfish:9 skua:6|a|
argus42|Club Run|1940|hurricane:12 skua:2||The first Hurricanes for Malta.
audacity41|Second convoy|1941|wildcat:8||
activity43|Arctic|1944|wildcat:7 swordfish:12|a|
nairana43|Early|1944|swordfish:12 seahurricane:6|a|
nairana43|Arctic|1945|swordfish:14 wildcat:6||
avenger42|Torch|1942|seahurricane:12 swordfish:3||
attacker43|Convoys|1943|swordfish:9 seafire:6|a|
attacker43|Salerno|1943|seafire:20||
emperor44|Tirpitz|1944|hellcat:20||
emperor44|Convoys|1944|wildcat:20|a|
pretoriacastle|Jet trials|1945|p39:1|t|An Airacobra was landed on deck. In 1945 a Sea Vampire followed on another ship.
victorious58|Vixens|1960|scimitar:12 seavixen:12 gannetaew:4 whirlwind:8|a|
victorious58|Buccaneers|1963|buccaneers1:8 seavixen:12 gannetaew:4 wessex:8|a|
victorious58|Last air wing|1967|buccaneer:9 seavixen:10 gannetaew:5 wessex:7||
centaur61|New Year 1959|1959|seahawk:14 seavenom:8 skyraideraew:4 whirlwind:8||
centaur61|Aden and Tanganyika|1964|seavixen:12 gannetaew:4 whirlwind:1 wessex:6||
centaur61|As completed|1954|seahawk:9 seafury:9 avenger:6||
hermes59|Buccaneers|1964|buccaneers1:7 seavixen:12 gannetaew:4 wessex:6|a|
hermes59|Last as a fleet carrier|1970|buccaneer:7 seavixen:12 gannetaew:5 wessex:6||
hermes59|Phantom trials|1969|phantomfg:4 buccaneer:7|ta|She proved too small for them.
hermes82|After the ski-jump refit|1981|sharrier:5 seaking:12||
hermes82|Sailing for the South Atlantic|1982|sharrier:12 seaking:18||
hermes82|Autumn exercise|1983|sharrier:12 harriergr3:10 seaking:10||
hermes82|Indian Navy|1990|sharrier:12 seaking:7 alouette3:2|a|As INS Viraat.
eagle64|Suez|1956|seahawk:24 seavenom:9 wyvern:9 skyraideraew:4 whirlwind:2|a|
eagle64|Aden|1967|buccaneer:14 seavixen:12 gannetaew:5 wessex:7|a|
eagle64|Last air wing|1971|buccaneer:14 seavixen:12 gannetaew:5 seaking:6 wessex:2||
eagle64|Phantoms|1973|phantomfg:12 buccaneer:14 gannetaew:4 seaking:6 wessex:2|ta|The refit that would have made this possible was cancelled.
arkroyal70|Sixties|1965|scimitar:8 seavixen:12 gannetaew:4 wessex:8|a|
arkroyal70|Last commission|1978|phantomfg:12 buccaneer:14 gannetaew:5 seaking:7 wessex:2||
bonaventure68|Banshees|1957|f2h:16 s2:8 ho4s:4|a|Number of helicopters worked out.
bonaventure68|Submarine hunter|1962|s2:8 ho4s:14||
melbourne69|As completed|1955|seavenom:8 gannet:16||
melbourne69|Mid-sixties|1965|seavenom:4 gannet:6 wessex:10||
melbourne69|Sea Kings|1972|a4:8 s2:6 seaking:10 wessex:3||
vikrant61|War with Pakistan|1971|seahawk:18 alize:4 alouette3:2|a|
vikrant61|Sea Harriers|1987|sharrier:6 seaking:9 alouette3:1|a|After the ski-jump was fitted; the model shows her as she was in 1961.
invincible|Falklands|1982|sharrier:8 seaking:12||
invincible|After the refit|1989|sharrier:9 seaking:12||
invincible|Joint Force Harrier|2004|harriergr:12 seaking:6 merlin:4|a|
invincible|Strike|2004|harriergr:18 merlin:4|a|
invincible|Harrier trial|1998|sharrier:8 harriergr:8 seaking:3|a|
illustrious14|Harriers|2009|harriergr:12 seaking:4 merlin:4|a|
illustrious14|Typhoon relief|2013|lynx:3 merlin:4|a|Philippines, Operation Patwin.
queenelizabeth17|First F-35 trials|2018|f35b:2 merlin:6||
queenelizabeth17|CSG21|2021|f35b:18 merlin:7 wildcathma:4||Eight British and ten US Marine F-35B. One was lost in November.
queenelizabeth17|CSG23|2023|f35b:8 merlin:5 wildcathma:3||
queenelizabeth17|Fully loaded|2025|f35b:36 merlin:4||The largest load normally planned.
queenelizabeth17|Catapults|2020|f35c:24 merlin:9 e2d:3|ta|As ordered in 2010, given up in 2012.
ocean|Sierra Leone|2000|seaking:6 lynx:4 ch47:2|a|
ocean|Libya|2011|ah64:5 lynx:4 seaking:3||Apaches of the Army Air Corps.
cva01|With Phantoms and AEW|1975|phantomfg:18 buccaneer:18 gannetaew:4 seaking:5 wessex:2|ta|
malta|Jets|1950|attacker:24 firefly:24 wyvern:16|ta|
hosho|Midway|1942|b4y:8||Biplanes only, for keeping submarines away.
hosho|China|1937|a5m:9 b4y:6|a|
akagi|Rebuilt|1938|a5m:12 d1a2:19 b4y:35||
akagi|Pearl Harbor|1941|zero:21 val:18 kate:27||
kaga|China|1937|a5m:16 d1a2:14 b4y:32|a|
kaga|Pearl Harbor|1941|zero:21 val:27 kate:27||
soryu|Pearl Harbor|1941|zero:21 val:18 kate:18||
soryu|Midway with Judy|1942|zero:21 val:16 d4y:2 kate:18||Two of the new bombers flew as scouts.
hiryu|China|1939|a5m:15 d1a2:18 b4y:21|a|
hiryu|Pearl Harbor|1941|zero:21 val:18 kate:18||
ryujo|Philippines|1941|a5m:18 kate:14|a|
ryujo|Aleutians|1942|zero:16 kate:18|a|
shokaku|Pearl Harbor|1941|zero:18 val:27 kate:27||
shokaku|Coral Sea|1942|zero:18 val:21 kate:19|a|
shokaku|Santa Cruz|1942|zero:20 val:21 kate:24|a|
shokaku|Philippine Sea|1944|a6m5:34 d4y:18 b6n:12 val:3|a|
zuiho|Midway|1942|a5m:6 zero:6 kate:12||
zuiho|Rabaul|1943|zero:18 val:8||
zuiho|Philippine Sea|1944|a6m5:21 kate:6 b6n:3|a|
chitose|Leyte Gulf|1944|a6m5:12 b6n:6|a|Few of the aircraft and fewer of the crews were left.
hiyo|Philippine Sea|1944|a6m5:27 val:18 b6n:6|a|
taiho|As designed|1944|a7m:24 b7a:24 c6n:4|t|The aircraft she was built for came too late.
shinano|As designed|1945|a7m:18 b7a:18 c6n:6|ta|
shinano|Last voyage|1944|ohka:50||Only a cargo of flying bombs, with a few boats, when she was torpedoed.
unryu|As designed|1944|a7m:18 b7a:27 c6n:6|ta|
unryu|Last voyage|1944|ohka:30||Rocket bombs for Luzon as cargo.
taiyo|Aircraft ferry|1942|zero:26|a|
shinyo|Convoy escort|1944|kate:14||
kaiyo|Convoy escort|1944|kate:12 a6m5:6|a|
ryuho|As planned|1943|zero:24 kate:9|a|
moskva|Early|1968|ka25:14||
moskva|Mine clearing at Suez|1974|mi8:8 ka25:4|a|Leningrad with Mi-8 helicopters.
moskva|Yak-38 trials|1972|yak38:1 ka25:6|ta|The first deck landing of a Soviet jet.
kiev|First cruise|1976|yak38:5 ka25:14|a|
kiev|Late years|1987|yak38:12 ka27:16|a|
kiev|Yak-41|1991|yak41:12 ka27:16|ta|The supersonic jump jet never went into service.
kuznetsov|First deployment|1996|su33:13 su25:2 ka27:9 ka31:2|a|Eleven helicopters, split between types here.
kuznetsov|Syria|2016|su33:8 mig29k:4 ka27:6 ka31:1 ka52:4|a|
kuznetsov|Full load|2016|su33:14 mig29k:16 su25:2 ka27:15 ka31:2||
kuznetsov|Soviet plan|1991|yak41:18 su33:18 ka27:15 ka31:3|ta|
ulyanovsk|With early warning aircraft|1997|su33:27 mig29k:27 yak44:4 ka27:16|ta|
liaoning|Early trials|2012|j15:4 z8:2|a|
liaoning|Pacific|2022|j15:24 z8:6 z9:2|a|
shandong|Pacific|2023|j15:24 z8:4 z9:2|a|
shandong|With J-35|2027|j15:12 j35:24 z8:4 z20:4|ta|
fujian|Trials|2025|j15:3 j35:2 kj600:1 z20:2|a|The types that showed launches from her catapults in 2025.
type004|With drones|2030|j15:12 j35:48 kj600:4 z20:12|ta|Stealth drones are expected aboard but none is in the game, so more J-35 stand here.
type004|Early, all J-15|2030|j15:60 kj600:4 z20:12|ta|
hyuga09|Standard|2009|sh60:3 merlin:1||The group normally aboard.
hyuga09|Full load|2011|sh60:9 merlin:2|a|
izumo15|Full load|2017|sh60:14|a|
izumo15|F-35B trials|2021|f35b:2 sh60:3|t|US Marine aircraft.
izumo24|Submarine hunter|2024|sh60:7 merlin:2||
clemenceau|First years|1963|etendard:12 seavenom:8 alize:9 sh34:4|a|French Aquilons shown as Sea Venoms.
clemenceau|Lebanon|1983|superetendard:12 crusaderfn:8 etendard:4 alize:6 superfrelon:2 alouette3:2|a|
clemenceau|Late standard|1990|superetendard:15 etendard:4 crusaderfn:8 alize:8 panther:2 superfrelon:2||
clemenceau|To the Gulf with the Army|1990|gazelle:30 puma:12 alize:3|a|Operation Salamandre. Forty or so Army helicopters.
foch|Djibouti|1977|crusaderfn:10 etendard:12 alize:7 superfrelon:2 alouette3:2|a|
foch|Kosovo|1999|superetendard:16 etendard:4 alize:3 panther:2|a|
foch|Rafale trials|1993|rafale:1|t|
saopaulo|Refit plan|2010|a4:12 s2:6 sh3:6|ta|
arromanches|Indochina|1953|hellcat:12 helldiver:12|a|
arromanches|Suez|1956|corsair:36 avenger:5|a|
arromanches|Helicopter training|1968|sh34:24|a|
doorman48|After the refit|1959|avenger:14 seahawk:10 ho4s:2||
doorman48|Attack carrier|1950|firefly:14 seafury:10|a|
doorman48|Submarine hunter|1961|s2:8 sh34:6||
mayo25|As commissioned|1969|f9f:8 f9f8:2 s2ar:4 alouette3:2|a|
mayo25|After the war|1984|supetar:8 a4q:3 s2ar:6 sh3ar:4|a|
minasgerais|First group|1965|s2:7 ho4s:4|a|
minasgerais|Skyhawks|2000|a4:6 sh3:4|a|
bearn|Before the war|1930|pl7:12 pl101:12|a|
bearn|Fighters|1939|d376:12 pl7:12 pl101:9|a|
bearn|Modern dive bombers|1940|vindicator:12 ln401:12||
aquila|Full deck|1943|re2001:51|t|Counting those parked on deck.
gzeppelin|First plan|1938|bf109:10 fi167:20 ju87:13|t|
cdgaulle|Afghanistan|2001|superetendard:16 rafale:2 e2:1 panther:2 alouette3:2|a|Helicopters worked out.
cdgaulle|Syria|2015|rafale:18 superetendard:8 e2:2 panther:2 alouette3:2|a|
cdgaulle|All Rafale|2019|rafale:30 e2:2 panther:2 nh90:1||
cdgaulle|Clemenceau 25|2025|rafale:24 e2:2 panther:2 nh90:2|a|Four helicopters, split between types here.
garibaldi85|Submarine hunter|1987|sh3:16||
garibaldi85|Afghanistan|2002|av8b:8 sh3:4|a|
garibaldi85|Libya|2011|av8b:8 merlin:2 ab212:2|a|
cavour09|Helicopters|2010|merlin:6 sh3:4 ab212:2|a|Relief for Haiti.
cavour09|F-35B|2024|f35b:8 av8b:7 nh90:3 merlin:2|a|Pacific cruise.
cavour09|Full F-35B group|2029|f35b:16 merlin:6|ta|
asturias|Submarine hunter|1989|av8b:6 sh3:10 ab212:4|a|
asturias|Strike|1999|av8b:12 sh3:6 ab212:4||
juancarlos|Light carrier|2014|av8b:12 sh3:6 ab212:4|a|
juancarlos|Landing|2016|ch47:6 sh3:4 ab212:4|a|
juancarlos|F-35B|2030|f35b:12 sh3:4 nh90:6|ta|The aircraft were never ordered.
habakkuk|Bombers|1945|mosquito:100 seafire:50|ta|
colossus45|Jet landings|1945|vampire:1|t|3 December 1945 aboard HMS Ocean, the first jet landing on a carrier.
`;
export const BOOK: Record<string, Wing[]> = {};
for (const line of TEXT.trim().split('\n')) {
  const [id, name, year, air, flags, note] = line.split('|'); (BOOK[id] ??= []).push({ name, year: +year, air: air.split(' ').map((q): [string, number] => { const [t, n] = q.split(':'); return [t, +n]; }), ...(flags.includes('t') ? { trial: true } : {}), ...(flags.includes('a') ? { assumed: true } : {}), ...(note ? { note } : {}) });
}
