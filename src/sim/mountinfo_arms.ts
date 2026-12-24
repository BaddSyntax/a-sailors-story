/* Missiles, torpedoes, depth charges, mines and bombs, in the same columns as mountinfo_guns.ts:
 * id | designation | nation | year in service | weight t | elevation low | high | train deg/s | rate | crew | description | other users. */
export const ARMS = `
harpoon|RGM-84 Harpoon in Mark 141 canister launcher|USA|1977|5.9|35|35|||0|Four sealed canisters on a fixed welded frame, aimed roughly by where the frame points. The missile flies low on a small jet engine and finds the target with its own radar.|Most American cruisers and destroyers, about thirty navies
harpoon13|RGM-84 Harpoon fired from a rail launcher|USA|1978||||||0|Harpoon with small fold-out fins, stored below with the anti-aircraft missiles. The launcher picks whichever kind is called for.|Oliver Hazard Perry, Charles F. Adams and Knox classes
harpoonsub|UGM-84 Harpoon in a torpedo tube capsule|USA|1977||||||0|The missile leaves the torpedo tube in a buoyant capsule that opens at the surface. It lets a submarine strike a ship beyond torpedo range.|Los Angeles, Sturgeon and Trafalgar classes
tasm|BGM-109B Tomahawk in Armored Box Launcher Mark 143|USA|1983|25|0|35|||0|An armored box that lies flat until needed, then lifts its front end and opens its doors. It holds four Tomahawks.|Iowa class, Long Beach, California and Virginia classes, some Spruances
tasm61|BGM-109 Tomahawk in Mark 41 launcher, 61 cells|USA|1986||90|90|||0|Block of eight-cell modules with a reloading crane taking the room of three cells. Every cell is ready to fire at once.|Spruance class refits
tasm16|BGM-109 Tomahawk in Mark 41 cells|USA|1986||90|90|||0|Tomahawks that share a launcher with anti-aircraft missiles. The load of each cell is chosen before the ship sails.|Ticonderoga and Arleigh Burke classes
tasmcap|UGM-109 Tomahawk in vertical bow tubes|USA|1985||90|90|||0|Twelve upright tubes outside the pressure hull, ahead of the sail. They leave the torpedo room free for torpedoes.|Los Angeles class from Providence on, first Virginia class boats
mst|Maritime Strike Tomahawk, RGM-109E Block Va, in Mark 41 cells|USA|2023||90|90|||0|A Tomahawk with a new seeker so that it can hit a moving ship. It has far more reach than any other American anti-ship missile.|Arleigh Burke class
mstvpt|Maritime Strike Tomahawk in Virginia Payload Tubes|USA|2023||90|90|||0|Two wide upright tubes in the bow, each holding six Tomahawks in a ring. They replaced twelve separate tubes in later boats.|Virginia class from North Dakota on
mk57mst|Tomahawk in Mark 57 launcher, four cells|USA|2016||90|90|||0|Four large cells in line along the edge of the deck. If one blows up, the blast goes outward and not into the ship.|Zumwalt class
mk57sm2|Standard SM-2MR in Mark 57 launcher, four cells|USA|2016||90|90|||0|The Zumwalt launcher with standard anti-aircraft missiles. Its cells are wider than those of the Mark 41.|Zumwalt class
mk57asr|Vertical Launch ASROC in Mark 57 launcher, four cells|USA|2016||90|90|||0|Anti-submarine rockets in the deck-edge cells of Zumwalt. Each carries a homing torpedo.|Zumwalt class
mk57|RIM-162 Evolved Sea Sparrow in Mark 57 launcher, four cells|USA|2016||90|90|||0|Each cell takes a pack of four small missiles. One module therefore holds sixteen.|Zumwalt class
sm2vls|RIM-66 Standard SM-2MR in Mark 41 launcher, 61 cells|USA|1986||90|90|||0|Eight modules of eight cells, less three for a crane. Exhaust escapes through the long hatches between the rows.|Ticonderoga and early Arleigh Burke classes
sm2b|RIM-66 Standard SM-2MR in Mark 41 launcher, 29 cells|USA|1991||90|90|||0|Four modules with a reloading crane in place of three cells. The crane was little used, and later ships fill the space with missiles.|Arleigh Burke Flights I and II
sm2c|RIM-66 Standard SM-2MR in Mark 41 launcher, 32 cells|USA|2000||90|90|||0|Four complete modules with no crane. Arleigh Burkes built from 2000 have this block ahead of the bridge.|Arleigh Burke Flight IIA, Kongo, Sachsen and De Zeven Provinciën classes
sm2d|RIM-66 Standard SM-2MR in Mark 41 launcher, 24 cells|USA|2000||90|90|||0|Three modules in a block that leaves room for a fourth with other missiles.|Sachsen class
sm2mk26|RIM-66C Standard SM-2MR on Mark 26 launcher|USA|1982|209|||||0|Twin-arm launcher that can fire a pair every nine seconds, with missiles standing on belts below. It handles ASROC as well.|First five Ticonderogas, Virginia class, Kidd class
sm2er|RIM-67 Standard SM-2ER on Mark 10 launcher|USA|1980|125|-10|90|30||0|Two-stage missile fired from a twin-arm launcher. Fins are fitted by hand as the missiles slide out of the magazine.|Leahy, Belknap, Long Beach, Farragut classes
sm1er|RIM-67A Standard SM-1ER on Mark 10 launcher|USA|1969|125|-10|90|30||0|Replaced the Terrier on the same launcher and rails. The long booster drops off after a few seconds.|Leahy, Belknap and Farragut classes
sm1mr|RIM-66 Standard SM-1MR on Mark 13 launcher|USA|1967|61|-10|95|90||0|Single arm fed from two rings of missiles standing upright below it. The crew nicknamed it the one-armed bandit.|Oliver Hazard Perry, Charles F. Adams and Mississippi class ships, allied frigates
sm1mk22|RIM-66 Standard SM-1MR on Mark 22 launcher|USA|1966||-10|95|90||0|Smaller relative of the Mark 13 with one ring of 16 missiles. It suited escorts that were short of space.|Brooke class, Spanish Baleares class
sm6|RIM-174 Standard SM-6 in Mark 41 cells|USA|2013||90|90|||0|Carries its own radar seeker, so it can hit targets beyond the ship's horizon. It can also be fired at ships.|Arleigh Burke and Ticonderoga classes
tartar|RIM-24 Tartar on Mark 13 launcher|USA|1962|61|-10|95|90||0|A Terrier without its booster, for ships too small for the larger weapon. The single arm reloads itself in about eight seconds.|Charles F. Adams class, German, French, Italian and Australian ships
tartar11|RIM-24 Tartar on Mark 11 launcher|USA|1960||||||0|First Tartar launcher, with two arms over a ring of missiles. The simpler single-arm Mark 13 soon took its place.|First thirteen Charles F. Adams class ships, Albany class in another version
terrier|RIM-2 Terrier on Mark 10 launcher|USA|1956|125|-10|90|30||0|One of the first missiles in regular service with any fleet. Early ones rode on a radar beam, later ones homed on the echo.|Leahy, Belknap, Farragut classes, Kitty Hawk, Italian Garibaldi
talos|RIM-8 Talos on Mark 12 launcher|USA|1959|||||||A ramjet missile the size of a small aircraft, with a range of over 100 km. Chicago and Long Beach shot down aircraft over Vietnam with it.|Galveston and Albany classes, Long Beach
ssparrow|RIM-7 Sea Sparrow on Mark 29 launcher|USA|1973|6.5|-15|85|||0|Eight cells in two boxes on a light turntable. The missile comes from the fighter's Sparrow, with folding wings.|Nimitz and Spruance classes, many NATO ships
bpdms|RIM-7E Sea Sparrow on Mark 25 launcher|USA|1967|14.5|||||0|Emergency close defense made from an ASROC launcher on an old gun carriage. An operator points the radar by hand.|Carriers, Knox class, amphibious ships
mk48vls|RIM-7 Sea Sparrow in Mark 48 launcher|USA|1991||90|90|||0|Upright canisters standing on deck or against the hangar. A missile turns over toward the target just after it leaves.|Halifax and Karel Doorman classes, Japan, Korea, Greece
essm|RIM-162 Evolved Sea Sparrow in Mark 41 cells|USA|2004||90|90|||0|New, faster missile that shares only a name with the old Sea Sparrow. Four fit in one cell.|Arleigh Burke class, most NATO frigates, Japan, Australia
ram|RIM-116 Rolling Airframe Missile, Mark 49 launcher|USA|1992|5.8|-25|80|||0|Twenty-one small missiles that spin in flight and home on radar or heat. The launcher uses the turning gear of the Phalanx.|American carriers and amphibious ships, German navy, Korea
asroc|RUR-5 ASROC on Mark 16 launcher|USA|1961|22|-3|85|||0|Eight-cell pepperbox whose cells lift in pairs. Each rocket drops a homing torpedo, or once a nuclear depth bomb, near a submarine.|Knox, Charles F. Adams, Spruance and Gearing FRAM classes, Japan
vlasroc|RUM-139 VL-ASROC in Mark 41 cells|USA|1993||90|90|||0|ASROC with a stronger rocket that can steer over after an upright launch. The torpedo comes down on a parachute.|Ticonderoga, Spruance and Arleigh Burke classes, Japan
vlasroc8|RUM-139 VL-ASROC in Mark 41 cells|USA|1993||90|90|||0|The anti-submarine load of the forward launcher. A ship usually carries only a few of them.|Arleigh Burke class
asrocm|RUM-139 VL-ASROC in one Mark 41 module|USA|1993||90|90|||0|One module of eight cells given to anti-submarine rockets. Any other missile could stand in the same cells.|Arleigh Burke Flight IIA
nsm|Naval Strike Missile, RGM-184|Norway|2012||||||0|Stealthy missile that flies just over the waves and recognizes ships with a heat camera. It gives off no radar signals.|Norwegian Nansen and Skjold classes, American Littoral Combat Ships, Poland
regulus|SSM-N-8 Regulus I on launching ramp|USA|1954|||||||Jet-powered nuclear bomb with wings, launched from a ramp with two booster rockets. Submarines had to surface to fire it.|Grayback, Growler, Halibut, four Baltimore class cruisers
aim54|AIM-54 Phoenix|USA|1974||||||0|Long-range missile made for the F-14, which could guide six at once at six targets. It dives on its target from very high up.|F-14 Tomcat, Iran
aim7|AIM-7 Sparrow|USA|1958||||||0|Medium-range missile that follows the echo of the fighter's radar. The fighter must keep pointing at the target until it hits.|F-4, F-14, F-15, F/A-18
aim9|AIM-9 Sidewinder|USA|1956||||||0|Simple heat-seeking missile for close combat. Small rollers on the tail fins, spun by the wind, keep it steady.|Nearly every western fighter
agm84|AGM-84 Harpoon|USA|1979||||||0|Air-launched Harpoon without the booster. An aircraft can drop it while well outside the reach of most ships' missiles.|P-3, S-3, A-6, F/A-18, B-52
agm88|AGM-88 HARM|USA|1985||||||0|Fast missile that homes on radar transmitters. It remembers where a radar was if the crew turns it off.|A-7, EA-6B, F/A-18, F-16
lrasm|AGM-158C LRASM|USA|2018||||||0|Stealthy cruise missile that can sort out ships by itself with little help. It keeps low and goes around known defenses.|B-1B, F/A-18E/F
exocet|MM38 Exocet in box launcher|France|1973|||||||The best-known sea-skimming missile. Each one waits in a ribbed box set at a low angle on deck.|French, British, German, Greek and South American ships
mm40|MM40 Exocet in quadruple canisters|France|1981|||||||Longer-ranged Exocet with folding wings, so a slim round tube is enough. The newest version has a jet engine.|La Fayette, Cassard, Horizon and many export ships
masurca|Masurca on twin launcher|France|1967|||||||France's first long-range naval missile, two stages long like the Terrier. Only three ships had it.|Suffren, Duquesne, Colbert
malafon|Malafon launcher|France|1965|||||||A glider with a torpedo in its nose, thrown off a ramp by two boosters. It parachutes the torpedo near the submarine.|Suffren, Tourville, D'Estrées, Aconit
crotale|Crotale Naval, eight-round launcher|France|1979||||||0|Small fast missiles in two groups of four with a tracking radar between them. The magazine below reloads the tubes.|Georges Leygues, Tourville, La Fayette classes, Saudi Arabia
sadral|Sadral launcher for Mistral|France|1988|1.1|||||0|Six heat-seeking missiles on a remote mount with a camera. It guards against missiles and helicopters nearby.|Cassard, Jeanne d'Arc, refitted French frigates, Finland
aster15|Aster 15 in Sylver launcher|France|2001||90|90|||0|A small dart with a booster and side jets that push it onto the target in the last moment. The short booster is for close defense.|Charles de Gaulle, Horizon and FREMM types, Daring class
aster15q|Aster 15 in one eight-cell Sylver module|France|2001||90|90|||0|A single module of two rows with an exhaust hatch between them. Small ships carry one or two.|Charles de Gaulle, FREMM type, Singapore's Formidable class
aster30|Aster 30 in Sylver launcher|France|2010||90|90|||0|The same dart as Aster 15 on a much larger booster. It reaches over 100 km and can hit some ballistic missiles.|Daring class, Horizon type
seadart|Sea Dart GWS 30, twin launcher|Britain|1973|||||||Ramjet missile with a sharp nose and four small probes round the air intake. It shot down several aircraft in 1982 and a Silkworm missile in 1991.|Sheffield class, Bristol, Invincible class
seawolf|Sea Wolf GWS 25, six-barreled launcher|Britain|1979|||||||Small, fast missile guided by radar or television, able to hit a shell in flight. The six barrels are loaded by hand.|Broadsword class, refitted Leanders
seawolfvl|Sea Wolf GWS 26, vertical launcher|Britain|1990||90|90|||0|Sea Wolf with a booster in upright tubes, 32 in the forecastle. The tubes stand up above the deck.|Duke class (Type 23)
seaceptor|Sea Ceptor (CAMM) in vertical launcher|Britain|2018||90|90|||0|A puff of gas throws the missile out before its motor lights. It carries its own radar seeker, so many can fly at once.|Duke class refits, New Zealand, Type 26 and 31
seaslug|Sea Slug GWS 1 or 2, twin launcher|Britain|1961|||||||A large missile held inside a lattice launcher and pushed by four boosters round its nose. The magazine runs through half the ship.|County class
seacat|Sea Cat GWS 20, quadruple launcher|Britain|1962|4.8|||||0|Small slow missile steered with a thumb stick by a man watching its flare. It replaced the Bofors gun in many navies.|Leander, Tribal and County classes, many export ships
seaeagle|Sea Eagle|Britain|1985||||||0|Jet-powered sea skimmer for British strike aircraft. It searches with its own radar and chooses its target.|Buccaneer, Tornado, Sea Harrier, Indian Sea King
ikara|Ikara GWS 40|Australia|1966|||||||Little rocket plane that is steered over the submarine and drops a homing torpedo. The missile and its launcher sit in a deep well on deck.|Perth and River classes, British Leander class, Bristol
otomat|Otomat Mk 2 (Teseo)|Italy|1977|||||||Italian and French missile with a small jet engine and two boosters. A helicopter can pass on corrections in flight.|Lupo, Maestrale and Garibaldi, many export ships
aspide|Aspide in Albatros launcher|Italy|1979|7.5|||||0|Italian development of the Sparrow with a better motor and seeker. The eight-cell launcher is reloaded from below on larger ships.|Lupo, Maestrale and Garibaldi, Germany's allies and export ships
rbs15|RBS 15|Sweden|1985|||||||Swedish missile that can fly to turning points among islands before it attacks. Two rocket boosters give it a start.|Stockholm, Göteborg and Visby classes, Finland, Germany, Poland
penguin|Penguin|Norway|1972||||||0|Heat-seeking missile for fast boats in fjords, where radar sees too many rocks. It can turn on its way to the target.|Norwegian Snøgg, Storm and Hauk classes, Sweden, helicopters
gabriel|Gabriel Mark 2|Israel|1972||||||0|First western answer to the Soviet Termit, flown low to stay under radar. In 1973 Israeli boats won every fight with it.|Sa'ar and Reshef classes, South Africa
gabriel3|Gabriel in triple trainable launcher|Israel|1970||||||0|Three missiles in a turning box that takes the place of a gun. It was fitted to boats built in France without weapons.|Sa'ar 1 to 3 boats
barak1|Barak 1 vertical launcher|Israel|1993|1.7|90|90|||0|Very compact eight-cell launcher for defense against missiles. The rounds steer hard over right after launch.|Sa'ar 4.5 and 5 classes, India, Chile
barak8|Barak 8 vertical launcher|India|2016||90|90|||0|Long-range missile developed by India and Israel together. It has an active radar seeker and a motor that fires twice.|Kolkata, Visakhapatnam and Nilgiri classes, Vikrant, Sa'ar 6 class
brahmos|BrahMos in vertical launcher|India|2005||90|90|||0|Ramjet missile almost three times as fast as sound, made with Russia from the Oniks. Its speed alone does great damage.|Rajput, Talwar, Kolkata and Shivalik classes
ssm1b|Type 90 ship-to-ship missile (SSM-1B)|Japan|1992|||||||Japanese missile much like the Harpoon, made from a coast defense weapon. Canisters fit the same frames.|Murasame, Takanami and Akizuki classes
ssn1|KSShch Shchuka (SS-N-1 Scrubber) on SM-59 launcher|USSR|1959|||||||First Soviet ship-launched missile, an unmanned jet on a long armored rail. It was obsolete within a few years.|Kildin and Krupny classes
ssn2|P-15 Termit (SS-N-2A Styx) in hangar launcher|USSR|1960||||||0|The missile that sank the destroyer Eilat in 1967 and changed naval warfare. Each boat carries a few in closed sheds with a rail inside.|Komar and Osa I classes, many navies
ssn2c|P-15M Termit (SS-N-2C Styx) in canister|USSR|1970||||||0|Improved Styx with folding wings, longer range and a lower flight. The round tube replaced the big shed.|Osa II, Tarantul I and Kashin refits, India
ssn3|P-35 (SS-N-3B Shaddock), quadruple SM-70 launcher|USSR|1962|||||||Four big tubes on a turntable, lifted before firing. The missile sends a radar picture back to the ship, where a man picks the target.|Kynda class
ssn3t|P-35 (SS-N-3B Shaddock), twin launcher|USSR|1967|||||||Fixed pair beside the bridge, raised for firing. An aircraft or helicopter had to find targets beyond the horizon.|Kresta I class
ssn7|P-70 Ametist (SS-N-7 Starbright)|USSR|1968||||||0|First missile that a submarine could fire from under water. Its short range forced the boat to come close.|Charlie I class
ssn9|P-120 Malakhit (SS-N-9 Siren)|USSR|1972||||||0|Medium-range missile that gave a 670-tonne corvette the punch of a cruiser. Three tubes stand on each side.|Nanuchka, Sarancha, Charlie II
bazalt|P-500 Bazalt (SS-N-12 Sandbox)|USSR|1973||||||0|Supersonic missile with a range of 550 km, made to hit carriers. In a salvo one missile looks from high up and guides the others.|Slava class, Kiev class, Echo II refits
ssn14|85R Metel or 85RU Rastrub (SS-N-14 Silex), KT-100 launcher|USSR|1973||||||0|Rocket plane that carries a homing torpedo under its belly to a submarine up to 50 km away. The later one can also dive on ships.|Kresta II, Kara and Udaloy classes
ssn14l|85R Metel (SS-N-14 Silex), four-tube deck launcher|USSR|1973||||||0|Four tubes side by side on the forecastle, the row NATO sailors called the hot dog pack. It is the main weapon of the ship against submarines.|Krivak class, Kirov in a reloading version
rastrub4|85RU Rastrub (SS-N-14 Silex), quadruple launcher|USSR|1984||||||0|Later launcher for the version that works against ships as well. Two over two tubes stand beside the bridge.|Udaloy, Kara and Kresta II classes
ssn16|RPK-6 Vodopad (SS-N-16 Stallion)|USSR|1981||||||0|Fired from a torpedo tube, it climbs out of the water, flies and drops a torpedo. It reaches far beyond an ordinary torpedo.|Victor III, Akula, Oscar II, Neustrashimyy
ssn19|P-700 Granit (SS-N-19 Shipwreck) in SM-233 launchers|USSR|1981||60|60|||0|Seven-tonne supersonic missile fired from slanted tubes under the deck. The tubes are flooded with sea water before launch.|Kirov class, Admiral Kuznetsov
granit24|P-700 Granit (SS-N-19 Shipwreck) in submarine tubes|USSR|1981||40|40|||0|Twenty-four slanted tubes outside the pressure hull, two under each hatch. The boat fires while submerged.|Oscar I and II classes
ssn22|P-80 Moskit (SS-N-22 Sunburn), quadruple KT-190|USSR|1981||||||0|Ramjet sea skimmer at more than twice the speed of sound. Defenders have about half a minute from the horizon to impact.|Sovremennyy class, Udaloy II
ssn22p|P-80 Moskit (SS-N-22 Sunburn), twin launcher|USSR|1984||||||0|Two tubes one over the other on each side of a missile corvette. Four such missiles can stop a cruiser.|Tarantul III, Dergach
ssn26q|P-800 Oniks (SS-N-26 Strobile) in inclined canisters|Russia|2002||||||0|Ramjet missile in a sealed tube that needs no care for years. The first ship trials used slanted canisters on deck.|Nanuchka IV
oniks|P-800 Oniks (SS-N-26 Strobile) in submarine launcher|Russia|2013||90|90|||0|Vertical shafts behind the sail, each holding several missiles. The same shafts take the Kalibr.|Yasen class
uksk|3M-54 Kalibr in 3S14 UKSK launcher|Russia|2012||90|90|||0|Eight common cells for anti-ship, land-attack and anti-submarine missiles. Even small Russian corvettes have it.|Steregushchiy, Gorshkov, Buyan-M and Karakurt classes
kalibr|3M-54 Kalibr (SS-N-27 Sizzler) in vertical cells|Russia|2012||90|90|||0|Flies like an ordinary cruise missile, then drops its engine and dashes the last 20 km at nearly three times the speed of sound.|Gorshkov class, Kilo and Yasen classes, India
tsirkon|3M22 Tsirkon (SS-N-33) in vertical cells|Russia|2023||90|90|||0|Hypersonic missile with an air-breathing engine, said to fly at eight times the speed of sound. Little about it has been shown in public.|Gorshkov class, Yasen class
uran|3M24 Uran (SS-N-25 Switchblade)|Russia|2003||||||0|Subsonic missile so like the Harpoon that it is nicknamed Harpoonski. India bought it before Russia could afford it.|Neustrashimyy, Steregushchiy, Indian and Vietnamese ships
suwn1|RPK-1 Vikhr (SUW-N-1), twin launcher MS-18|USSR|1968|||||||Unguided rocket with a nuclear depth bomb for use against submarines. There was no ordinary warhead.|Moskva and Kiev classes
san1|M-1 Volna (SA-N-1 Goa), twin launcher ZIF-101|USSR|1962||||||0|Naval form of the army's S-125. It loads straight up from drums below, with missiles hanging under the arms.|Kynda, Kashin, Kresta I and Kotlin SAM classes
san2|M-2 Volkhov (SA-N-2 Guideline)|USSR|1962|||||||The missile that shot down a U-2, tried on one cruiser. It was too big and its fuel too dangerous for ships.|Dzerzhinskiy
san3|M-11 Shtorm (SA-N-3 Goblet), twin launcher B-187|USSR|1969||||||0|Large single-stage missile for area defense. It could be used against ships as well.|Moskva, Kresta II, Kara and Kiev classes
san4|4K33 Osa-M (SA-N-4 Gecko), launcher ZIF-122|USSR|1973|6.9|||||0|The launcher hides under a round lid in the deck and pops up to fire. It holds 20 missiles below.|Krivak, Kara, Grisha, Nanuchka and Kirov classes
san6|S-300F Fort (SA-N-6 Grumble), B-204 launchers|USSR|1983||90|90|||0|Round drums of eight missiles that turn below deck to bring the next one under a single hatch. A gas charge throws the missile out before the motor fires.|Kirov class
san6s|S-300F Fort (SA-N-6 Grumble), eight B-204 launchers|USSR|1983||90|90|||0|Eight drums in the after deck, with 64 missiles. It gave a Soviet cruiser real long-range air defense.|Slava class
san7|M-22 Uragan (SA-N-7 Gadfly), launcher MS-196|USSR|1983|30|||||0|Single-arm launcher that fires every twelve seconds from a 24-round magazine. Several small directors let the ship engage many targets.|Sovremennyy class, Provornyy, India
san9|3K95 Kinzhal (SA-N-9 Gauntlet)|USSR|1989|41|90|90|||0|Turning drums of eight small missiles under flat round lids. The radar guides eight missiles at four targets.|Udaloy, Neustrashimyy, Admiral Kuznetsov
shtilvl|3S90M Shtil-1 vertical launcher|Russia|2016||90|90|||0|The Uragan missile without wings, in upright cells. Twelve cells fit in the space of one old launcher.|Admiral Grigorovich class, India
redut|3K96 Redut|Russia|2018||90|90|||0|Active radar missiles of several sizes in square cells. Four of the smallest fit in one cell.|Gorshkov and Steregushchiy classes
kortik|9M311 missiles of the Kortik mount (SA-N-11 Grison)|USSR|1989|13.5|-10|85|70||0|Two groups of four tubes on the sides of the gun turret. The narrow dart flies on after its booster drops away.|Admiral Kuznetsov, Kirov, Neustrashimyy
gibka|3M-47 Gibka|Russia|2006||||||1|Mount for eight Igla shoulder-launched missiles, aimed from inside the ship. It gives small vessels some air defense.|Buyan-M class, minesweepers
hy2|HY-1 or SY-1 (CSS-N-2), triple launcher|China|1975|||||||Chinese copies of the Soviet Styx in a turning box of three. Two boxes were the main weapon of the first Chinese missile destroyers.|Type 051 Luda class
hy2t|SY-1 (CSS-N-1), twin launcher|China|1967|||||||Two Styx copies on one turntable, fore and aft of the funnel. The frigates had no missiles for air defense.|Type 053H Jianghu class
yj83|YJ-83 in quadruple canisters|China|1998||||||0|Standard Chinese sea skimmer, driven by a small jet. It is sold abroad as the C-802A.|Types 052B, 053H3, 054A, Pakistan, Iran
yj18|YJ-18 in vertical cells|China|2018||90|90|||0|Cruises slowly and then drops a stage that sprints at three times the speed of sound. It follows the idea of the Russian Kalibr.|Types 052D and 055
yj21|YJ-21 in vertical cells|China|2022||90|90|||0|Ballistic missile fired from a destroyer at ships far away. Most figures for it are estimates.|Type 055
hhq7|HHQ-7, eight-round launcher|China|1990||||||0|Chinese version of the French Crotale. A crew had to reload it by hand in most ships.|Types 052, 053H3 and 051 refits
hhq9|HHQ-9 in vertical cells|China|2004||90|90|||0|Long-range missile thrown out cold before the motor lights. Newer ships use square cells that take many kinds of missile.|Types 052C, 052D and 055
hhq10|HHQ-10|China|2012||||||0|Small missiles for the last line of defense, homing on radar or heat. It is much like the American RAM.|Liaoning, Types 052D, 055 and 056
hhq16|HHQ-16 in 32-cell launcher|China|2008||90|90|||0|Medium-range missile that owes much to the Russian Shtil. It fires hot, with an exhaust hatch between the rows.|Type 054A
hhq61|HHQ-61, twin launcher|China|1986|||||||China's first ship-launched anti-aircraft missile, used by only two frigates. It hung from a two-armed launcher.|Type 053K Jiangdong class
kh22|Kh-22 Burya (AS-4 Kitchen)|USSR|1962||||||0|Six-tonne missile that climbs to 25 km and dives at more than three times the speed of sound. It needs a bomber to carry it.|Tu-22, Tu-22M, Tu-95K-22
kh23|Kh-23 Grom (AS-7 Kerry)|USSR|1974||||||0|Small missile that the pilot steers by radio with a stick. He must watch it all the way to the target.|MiG-23, Su-17, Su-24, Yak-38
r60|R-60 (AA-8 Aphid)|USSR|1973||||||0|One of the smallest air-to-air missiles made. It is meant for very close, turning fights.|MiG-21 to MiG-31, Su-17, Yak-38
hs293|Henschel Hs 293 A|Germany|1943||||||0|Glide bomb with a rocket under it, steered by radio from the bomber. It sank the sloop Egret, the first ship lost to a guided missile.|Do 217, He 111, He 177, Fw 200
fritzx|Ruhrstahl PC 1400 X, Fritz X|Germany|1943||||||0|Heavy armor-piercing bomb with radio-steered tail. Two of them sank the battleship Roma.|Do 217, He 177
mk15|21" quintuple torpedo tubes Mark 14 or 15|USA|1937|||||||Five tubes on one turntable amidships, with a rounded shield for the trainer on many. They fire the Mark 15 torpedo.|Fletcher, Sims, Sumner and Gearing classes
mk15q|21" quadruple torpedo tubes Mark 12|USA|1934|||||||Four tubes on a turntable, often on both sides of the ship. Many were landed to make room for guns.|Benham, Gridley and Bagley classes, Atlanta class
mk15t|21" triple torpedo tubes Mark 15 mount|USA|1943|||||||Triple mount for the longer-ranged torpedo of escorts. Most ships gave it up for more Bofors guns.|Buckley and Rudderow class escorts
mk8|21" torpedo tube Mark 18 for the Mark 8|USA|1941||||||0|Single deck tube of the early PT boats, swung out to fire. Later boats dropped lighter torpedoes over the side from racks.|Elco and Higgins PT boats
mk14b|21" bow torpedo tubes, Mark 14|USA|1931||||||0|Six tubes in the bow of a fleet submarine. For almost two years the torpedo ran too deep and its exploders failed.|Gato, Balao, Tambor classes
mk14s|21" stern torpedo tubes, Mark 14|USA|1931||||||0|Four tubes that let the boat shoot at an escort while running from it. They use the same torpedoes as the bow.|Gato, Balao, Tambor classes
mk13|Mark 13 aerial torpedo|USA|1938||||||0|Short, fat torpedo for carrier aircraft. With a plywood drag ring and box tail it became very reliable by 1944.|TBD, TBF, SB2C, PT boats
fido|Mark 24 mine, "Fido"|USA|1942||||||0|A small homing torpedo that was called a mine to keep it secret. It listened for a diving submarine's propellers.|TBF, Liberator, Catalina, Swordfish
mk48|Mark 48 torpedo in bow tubes|USA|1971||||||0|Fast wire-guided torpedo for use against submarines and ships. If it misses, it turns round and searches again.|Los Angeles, Sturgeon, Ohio classes
adcap|Mark 48 ADCAP torpedo in bow tubes|USA|1989||||||0|Improved Mark 48 with an electronic sonar and more fuel. It can chase deep, fast boats.|Los Angeles, Seawolf, Virginia and Ohio classes, Australia
mk32|Mark 32 triple torpedo tubes, Mark 46 torpedo|USA|1960|1|||||0|Three light tubes in a pyramid, fired over the side by compressed air. They swing outboard by hand or power.|Nearly every western warship since 1960
mk32f|Mark 32 tubes, fixed inside the deckhouse|USA|1969||||||0|The same light tubes built into the hangar wall at an angle. Reloads can be handled under cover.|Knox class, Oliver Hazard Perry class in another form
mk46air|Mark 46 torpedo dropped from aircraft|USA|1966||||||0|Light homing torpedo that enters the water by parachute and circles to search. Most western helicopters used it.|SH-2, SH-3, SH-60, P-3, Lynx
stingray|STWS triple tubes with Mark 46 torpedo|Britain|1975||||||0|British mounting for American light torpedoes, later used with the Stingray. It stands on the deck edge.|Type 42, Type 22, Type 21 and Leander classes
captor|Mark 60 CAPTOR|USA|1979||||||0|A capsule moored on the sea floor with a homing torpedo inside. It listens for a submarine and lets the torpedo go.|P-3, B-52, submarines
us21tr|21" triple torpedo tubes, Mark 8 torpedo|USA|1918|||||||Triple mount of the flush-deck destroyers, two on each side. The old Mark 8 was slow and unreliable.|Wickes and Clemson classes, Omaha class
us21t|21" twin torpedo tubes|USA|1927|||||||Light mount planned for the treaty cruisers. The US Navy took torpedoes off its heavy cruisers in the 1930s.|Omaha class
g7e4|53.3 cm bow tubes, G7e T II|Germany|1939||||||0|Four bow tubes of the type VII. The electric torpedo leaves no trail of bubbles but is slower than the steam one.|Type VII, IX, X and XIV boats
g7e1|53.3 cm stern tube, G7e T II|Germany|1939||||||0|A single tube over the rudders, useful against a pursuer. Loading it again meant hours of work.|Type VII boats
lut21|53.3 cm bow tubes, G7e T IIIa LUT|Germany|1944||||||0|Torpedo that runs on a planned zigzag through a convoy. The type XXI could load all six tubes again in under ten minutes.|Type XXI and late type VII and IX boats
t5|G7es T V Zaunkönig|Germany|1943||||||0|Acoustic torpedo that homes on an escort's propellers. The Allies soon towed noisemakers to draw it away.|Type VII, IX and XXI boats
g7a4|53.3 cm quadruple torpedo tubes, G7a|Germany|1934|||||||Standard mount of German destroyers and heavy ships. The G7a burns oil with air and reaches 44 knots.|Destroyers Z1 to Z39, Deutschland class
g7a3|53.3 cm triple torpedo tubes, G7a|Germany|1927|||||||Triple mount for cruisers, torpedo boats and Scharnhorst. Those in the battleships came from light cruisers.|Hipper and Königsberg classes, torpedo boats
g7a1|53.3 cm bow tube of an S-boat|Germany|1932||||||0|Two tubes inside or beside the bow, with a second pair of torpedoes ready behind. The boat fires at low speed and turns away.|S-boats
det2|50 cm twin torpedo tubes, G/7|Germany|1913|||||||Twin mount of the German torpedo boats of the first war. Six tubes in three mounts were usual.|High Seas Fleet torpedo boats V25 on
det1|50 cm single torpedo tube, G/7|Germany|1912|||||||Single tube on deck, two of them near the bow on large torpedo boats. Light cruisers had them amidships.|Torpedo boats, light cruisers
det1b|50 cm submerged torpedo tube|Germany|1909||||||0|Tube under water in the ship's side or bow. Battleships of the time all had them, and they almost never hit anything.|Nassau to Bayern classes, battlecruisers
g6b|50 cm bow tubes, G/6|Germany|1911||||||0|Two bow tubes of the boats that began unrestricted submarine war. U 35 sank more ships than any other submarine, mostly with her gun.|U 31 type and other boats
g6s|50 cm stern tubes, G/6|Germany|1911||||||0|Two stern tubes with one torpedo each.|U 31 type and other boats
dm2a4|DM2A4 Seehecht in bow tubes|Germany|2004||||||0|Electric torpedo guided through a glass-fiber cable. Batteries in sections set its range.|Types 212 and 214, Israel, Spain, Turkey
ukt4|21" quadruple torpedo tubes, Mark IX|Britain|1930|||||||Usual mount of British destroyers of the 1930s. The Mark IX with a special engine was fast and dependable.|A to H classes, Tribal class, cruisers
ukt3|21" triple torpedo tubes, Mark IX|Britain|1930|||||||Triple mount for cruisers, one on each side under the boat deck.|Leander, Southampton, Belfast and Fiji classes
ukt5|21" pentad torpedo tubes, Mark IX|Britain|1936|||||||Five tubes abreast, first used in the G and I classes. Two mounts give the J class ten torpedoes.|I, J, K, L and M classes
ukt2|21" twin torpedo tubes, Mark II|Britain|1914|||||||Twin mount of the war-built destroyers at Jutland. Two mounts stood on the centerline.|M, R and S classes, flotilla leaders
ukt1b|21" submerged torpedo tube|Britain|1910||||||0|Broadside tube below the waterline in a large flat that flooded easily when hit. The habit died out after the war.|Dreadnoughts and battlecruisers
uk21t|21" twin torpedo tubes, Mark IV|Britain|1917|||||||Twin tubes with the improved Mark IV torpedo, on cruisers and late war destroyers.|C class, V class
uk18b|18" bow tubes, Mark VIII|Britain|1913||||||0|Two bow tubes of the E class submarines. E 11 used them in the Sea of Marmara.|E class submarines
mk8u|21" bow tubes, Mark VIII**|Britain|1932||||||0|The most used British torpedo of the second war, and still in service when Conqueror sank General Belgrano in 1982.|S, T, U and V classes, postwar boats
mk12air|18" Mark XII aerial torpedo|Britain|1937||||||0|Torpedo of the Swordfish and Beaufort, dropped from very low. One of them jammed Bismarck's rudder.|Swordfish, Albacore, Beaufort, Beaufighter
tigerfish|Mark 24 Tigerfish|Britain|1980||||||0|Quiet electric torpedo guided by wire. It took over ten years to make it work well.|Swiftsure, Trafalgar and Resolution classes
spearfish|Spearfish|Britain|1994||||||0|Very fast torpedo with a gas turbine and pump jet. It steers itself in the last part of the run.|Trafalgar, Vanguard and Astute classes
t90|61 cm Type 90 triple torpedo tubes, Type 12|Japan|1931|||||||Triple mount of the Fubuki class with a closed shield. Reloads next to it let the ship fire a second full salvo.|Fubuki, Hatsuharu, cruisers
t93q|61 cm Type 92 quadruple tubes, Type 93 torpedo|Japan|1936|18.3||||||The oxygen-driven Long Lance ran 20 km at 48 knots and left almost no trail. Spare torpedoes could be loaded in a few minutes.|Shiratsuyu to Yugumo classes, Takao class
t93t|61 cm Type 90 triple tubes, Type 93 torpedo|Japan|1935|||||||Long Lance in the older triple mount, under the cruisers' upper deck. The oxygen flasks were a danger when the ship was hit.|Mogami, Tone and Agano related classes
t95|53 cm bow tubes, Type 95|Japan|1938||||||0|Submarine version of the oxygen torpedo, the best submarine torpedo of the war. I-19 hit a carrier, a battleship and a destroyer with one salvo.|Types A, B and C submarines
type91|45 cm Type 91 aerial torpedo|Japan|1933||||||0|Torpedo of Pearl Harbor, with wooden fins for shallow water. It could be dropped at much higher speed than others.|B5N, G3M, G4M, B6N
jp61t|61 cm twin torpedo tubes, 8th Year Type|Japan|1922|||||||First 61 cm mount, larger than any torpedo tubes abroad.|Nagara and Sendai classes
jp53t|53 cm twin torpedo tubes, 6th Year Type|Japan|1919|||||||Twin mount of the first large Japanese destroyers.|Minekaze and Kamikaze classes, Kuma class
jp53tr|53 cm triple torpedo tubes, 6th Year Type|Japan|1919|||||||Triple mount that stood in the well ahead of the bridge of small destroyers and cruisers.|Tenryu class
it533tr|533 mm triple torpedo tubes|Italy|1928|||||||Usual mount of Italian destroyers, two per ship on the centerline. The Whitehead torpedoes from Fiume and Naples were very good.|Navigatori, Folgore, Maestrale and Soldati classes
it533t|533 mm twin torpedo tubes|Italy|1928|||||||Twin mount of the light cruisers, one on each side.|Condottieri type cruisers
it450t|450 mm twin torpedo tubes|Italy|1935|||||||Light tubes with smaller torpedoes for torpedo boats.|Spica class
fr55tr|550 mm triple torpedo tubes, Modèle 1928|France|1928|||||||French torpedoes were wider than other navies' 533 mm ones. Three mounts on the centerline were common.|Contre-torpilleurs, L'Adroit class, cruisers
fr55t|550 mm twin torpedo tubes|France|1932|||||||Twin mount for torpedo boats and the beam of large destroyers.|La Melpomène class, Vauquelin class
ru533t4|533 mm quadruple torpedo tubes ChTA-53|USSR|1970||||||0|Four long tubes with a flat cover, fired by powder charge or air. They take anti-ship and anti-submarine torpedoes.|Krivak, Udaloy classes
ru533t2|533 mm twin torpedo tubes DTA-53|USSR|1970||||||0|Twin tubes on each side for homing torpedoes. They also accept rocket-thrown weapons in some ships.|Sovremennyy, Grisha and Nanuchka related classes
ru533t5|533 mm quintuple torpedo tubes PTA-53|USSR|1962||||||0|Five tubes behind doors in the ship's side or on deck.|Kynda, Kashin, Kara, Kirov and Slava classes
ru533tr|533 mm triple torpedo tubes 39-Yu|USSR|1938|||||||Triple mount of the prewar destroyers. The torpedo came from an Italian model.|Gnevny and Soobrazitelny classes
ru533q|533 mm quintuple torpedo tubes PTA-53|USSR|1950|||||||Five tubes with a small cab for the crew, for the postwar destroyers.|Skoryy and Kotlin classes
ru400t|400 mm torpedo tubes, SET-40|USSR|1962||||||0|Light tubes for small anti-submarine ships.|Poti, Petya and Mirka classes
ru5365|53-65K torpedo in bow tubes|USSR|1969||||||0|Oxygen torpedo that follows a ship's wake up to the stern. Decoys do little against it.|Victor, Alfa and Charlie classes
ru5365k|53-65KE torpedo in bow tubes|USSR|1969||||||0|Wake-homing torpedo in the version also sold abroad.|Foxtrot, Kilo and Oscar classes
ruset65|SET-65 torpedo in bow tubes|USSR|1965||||||0|Electric homing torpedo for use against submarines.|Victor, Alfa and Charlie classes, surface ships
test71|TEST-71 torpedo in bow tubes|USSR|1971||||||0|SET-65 with a wire, so the operator can guide it.|Kilo, Tango, Victor III, India
ru65|65-76 Kit torpedo in 650 mm tubes|USSR|1976||||||0|Huge torpedo that can run 50 km and carries nearly half a tonne of explosive. One of its family destroyed Kursk.|Victor III, Akula, Sierra, Oscar II
ru533n|53-58 torpedo, nuclear warhead|USSR|1959||||||0|Unguided torpedo with a 10-kiloton head. A Foxtrot captain came close to firing one off Cuba in 1962.|Foxtrot, November and other boats
shkval|VA-111 Shkval|USSR|1977||||||0|Rocket torpedo that runs at 200 knots inside a bubble of gas. It cannot listen for its target at that speed.|Akula, Oscar II, Victor III
fizik|UGST Fizik|Russia|2002||||||0|Modern Russian heavy torpedo with a wire and a pump jet.|Yasen and Borei classes
at1|AT-1M torpedo|USSR|1962||||||0|First Soviet homing torpedo made for helicopters and patrol aircraft.|Ka-25, Be-12, Il-38
ut40air|UMGT-1 Orlan torpedo|USSR|1981||||||0|Fast light torpedo dropped by aircraft or thrown by rocket.|Ka-27, Il-38, Tu-142, SS-N-14 and SS-N-16
paket|Paket-NK, SM-588 launcher|Russia|2011||||||0|Tubes for 324 mm rounds that attack submarines or stop incoming torpedoes. It is the first ship system made for both.|Steregushchiy and Gorshkov classes
dcrail|Depth charge track Mark 9 with Mark 7 charges|USA|1941||||||2|Sloping rails at the stern from which 600-pound drums roll into the sea. A lever lets them go one at a time.|All American destroyers and escorts
kgun|Depth charge projector Mark 6, K-gun|USA|1942||||||3|Throws one charge about 60 to 140 m to the side. With the stern tracks it lays a wide pattern around the submarine.|Destroyers and escorts from 1942
jprail|Type 95 depth charge on stern rail|Japan|1935|||||||Stern rack for 160 kg charges that at first could be set no deeper than 60 m. Allied submarines often escaped below them.|Japanese destroyers and escorts
jpthrow|Type 94 depth charge thrower|Japan|1934|||||||Thrower that hurls one charge from each arm. Escorts of 1944 carried many of them.|Destroyers, Kaibokan escorts
rurail|Depth charge rail with BB-1 charges|USSR|1933|||||||Stern rack for 165 kg charges, much the same in every Soviet escort.|Destroyers, submarine chasers
bmb|BMB-1 depth charge thrower|USSR|1940|||||||Thrower that sends a large charge up to 110 m to the side.|Destroyers, submarine chasers, Riga class
dbomb|Mark 17 or 44 aerial depth bomb|USA|1942||||||0|Depth charge shaped to fall straight from an aircraft and set to burst near the surface. It killed many U-boats caught on top.|Catalina, Avenger, Liberator, Hudson
hedgehog|Hedgehog, Mark 10 or 11 projector|Britain|1942||||||2|Throws 24 small bombs ahead of the ship, which burst only if they hit. Sonar contact is not lost, as it is when depth charges go off.|British, American and Canadian escorts
mousetrap|Mousetrap, Mark 20 or 22|USA|1942|0.1||||||Rails for rockets with Hedgehog warheads. Small ships could carry it because it has no recoil.|Submarine chasers, Coast Guard cutters
alfa|Weapon Alpha, Mark 108 launcher|USA|1951|||||||Turret that fires a heavy depth charge rocket every five seconds. Homing torpedoes soon made it needless.|Norfolk, Mitscher, Dealey classes
squid|Squid|Britain|1943|10|||||3|Three mortar barrels that drop a triangle of large bombs ahead, set for depth by the sonar. Two mounts gave the best chance of a kill.|Loch and Castle classes, destroyers after the war
limbo|Limbo, Mortar Mark 10|Britain|1955|35|||||0|Steadied three-barreled mortar that fires in any direction. It usually sits in a well at the stern.|Leander, Rothesay and Tribal classes, Canada, Australia
menon|Menon, K 113 mortar|Italy|1956|||||||Single-barreled trainable mortar in a turret with quick automatic loading.|Centauro and Bergamini classes
bofors375|375 mm rocket launcher SR 375, twin|Sweden|1956||||||0|Two tubes that reload themselves from below. The fuzes are set just before firing.|German Köln class refits, export ships
bofors375q|375 mm rocket launcher SR 375, quadruple|Sweden|1954|7.3|||||0|Four-tube launcher first made for the Halland class.|Halland class, Dutch Holland and Friesland classes, French copies with six tubes
rbu6000|RBU-6000 Smerch-2 (A-215)|USSR|1961|3.1|-15|65|30||0|Horseshoe of twelve tubes that swings upright to load from below. It can throw rockets at submarines or in the way of torpedoes.|Almost all large Soviet warships since 1961
rbu1000|RBU-1000 Smerch-3|USSR|1961|2.9|||20||0|Six larger tubes for a heavier, short-range rocket. It usually stands aft against torpedoes.|Kashin, Kresta, Kara, Sovremennyy and Kirov classes
rbu2500|RBU-2500 Smerch|USSR|1957|||||||Two rows of eight tubes, reloaded by hand.|Kotlin, Riga, Petya classes, India
rbu1200|RBU-1200 Uragan|USSR|1954|||||||Five fixed tubes that only elevate, so the ship must aim. Small craft carry two.|SO-1 and T-43 classes, minesweepers
rbu12000|RBU-12000 Udav-1 (RKPTZ-1)|USSR|1989||||||0|Ten tubes made to stop homing torpedoes with drifting mines and depth charges.|Admiral Kuznetsov, later Kirovs, Udaloy II
fqf2500|FQF-2500|China|1972|||||||Chinese launcher with twelve tubes derived from a Soviet one.|Types 051 and 053 classes
fqf3200|Type 87 rocket launcher|China|1987||||||0|Six-tube launcher for a 240 mm rocket.|Types 052B, 054 and 054A
mineema|EMA contact mine|Germany|1914|||||||First-war moored mine with lead horns that break and close a circuit. Its 150 kg charge could sink a cruiser.|Minelaying cruisers, U-boats, destroyers
mineemc|EMC contact mine|Germany|1924|||||||Large moored mine with a 300 kg charge and horns.|Cruisers, destroyers, minelayers
minexvii|Mark XVII contact mine|Britain|1940|||||||Standard British moored mine, laid from rails by fast ships at night.|Abdiel class, destroyers, minelayers
minelmb|LMB ground mine|Germany|1939||||||0|Magnetic mine dropped by parachute. One that fell on the mud at Shoeburyness was taken apart and gave the secret away.|He 111, He 115, Ju 88, S-boats
minekb|KB contact mine|USSR|1931|||||||Heavy moored mine with a cast-iron cover over each horn that drops off after laying.|Destroyers, cruisers, minelayers
mineamd|AMD-1000 ground mine|USSR|1957||||||0|Bottom mine set off by a ship's magnetism, noise or pressure. Ships and bombers can lay it.|Tu-16, Il-28, surface ships
gp500|500 lb general purpose bomb AN-M64|USA|1942||||||0|The most common American bomb. Against ships it wrecks upper works, since the case is too thin to go through armor.|SBD, SB2C, F6F, F4U, medium bombers
ap1000|1,000 lb armor-piercing bomb AN-Mk 33|USA|1942||||||0|Thick-walled bomb for dive bombers. It is made to pass through deck armor before it bursts.|SBD, SB2C, TBF
hvar|5" High Velocity Aircraft Rocket|USA|1944||||||0|Unguided rocket nicknamed Holy Moses. A salvo from a fighter was compared with a destroyer's broadside.|F6F, F4U, TBF, P-47
mk82|500 lb Mark 82 bomb|USA|1954||||||0|Slim, low-drag bomb that is the base of many guided bombs.|Most western attack aircraft
mk83|1,000 lb Mark 83 bomb|USA|1954||||||0|Middle size of the low-drag bombs, much used by the US Navy.|A-6, A-7, F/A-18
gbu10|GBU-10 Paveway II|USA|1976||||||0|A 2,000-pound bomb with a laser seeker and moving fins. An aircraft holds a laser spot on the target.|A-6, F-111, F-15E, F/A-18
sc250|SC 250 general purpose bomb|Germany|1939||||||0|Standard German bomb with thin walls and much explosive.|Ju 87, Ju 88, He 111, Do 217
jp250|250 kg Type 99 No. 25 armor-piercing bomb|Japan|1940||||||0|The bomb of the Val dive bomber. It broke through the decks of American carriers in the battles of 1942.|D3A, D4Y
uk1000|1,000 lb medium capacity bomb|Britain|1943||||||0|British bomb still in use forty years later in the Falklands.|Lancaster, Vulcan, Sea Harrier, Argentine A-4
uk250|250 lb general purpose bomb|Britain|1936||||||0|Small bomb of the Swordfish and Skua.|Swordfish, Skua, Albacore, Blenheim
fab250|FAB-250 bomb|USSR|1938||||||0|Standard Soviet high-explosive bomb in many shapes. The low-drag model dates from 1962.|Pe-2, Il-28, Su-17, Yak-38
`;
