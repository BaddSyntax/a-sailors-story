/** Facts about the weapons only aircraft carry: id, nation, first year, description. */
export const AIR_ARMS = `
aim120|USA|1991|Radar missile with its own seeker for the last part of the flight, so the fighter can turn away after firing.
aim120d|USA|2015|AMRAAM with longer reach and a two-way link to the launching aircraft.
aim9x|USA|2003|Sidewinder with an imaging heat seeker, steered by the pilot's helmet and able to turn hard off the rail.
aim9b|USA|1956|First Sidewinder in quantity use. It had to be fired from close behind the target.
aim4|USA|1956|Small Hughes missile for interceptors, made with radar or heat seekers. It had to hit to explode. Sweden built it as the Rb 27 and Rb 28.
skyflash|Britain|1978|British development of the Sparrow with a better seeker, for the Phantom and Tornado F.3.
redtop|Britain|1964|Large heat-seeking missile of the Sea Vixen and Lightning, able to attack from ahead against a hot target.
firestreak|Britain|1958|First British air-to-air missile in service, with an eight-sided glass nose over its heat seeker.
asraam|Britain|1998|Fast short-range missile with an imaging seeker and hardly any fins.
meteor|Britain|2016|European long-range missile with a throttled ramjet that is still pushing when it reaches the target.
r530|France|1963|First French radar or heat-seeking missile for the Mirage III and the naval Crusader.
s530|France|1979|Fast long-range radar missile of the Mirage F1 and 2000.
magic|France|1975|Dogfight missile made to fit Sidewinder rails, later with an all-aspect seeker.
mica|France|1996|One body with a choice of radar or infrared seeker, for the Mirage 2000 and Rafale.
r3s|USSR|1960|Soviet copy of the Sidewinder, helped by one that stuck in a Chinese MiG in 1958 and did not explode.
r8|USSR|1962|Heavy missile of the interceptors, carried in pairs with one radar and one heat seeker.
r40|USSR|1970|Very large missile made for the MiG-25, with a warhead to match its size.
r23|USSR|1974|Radar and infrared missile of the MiG-23, close to a Sparrow in use.
r33|USSR|1981|Long-range missile carried half sunk under the MiG-31.
r27|USSR|1983|Main missile of the MiG-29 and Su-27, with butterfly-shaped fins and radar or infrared heads.
r73|USSR|1984|Close combat missile aimed with a helmet sight and steered partly by its rocket jet.
r77|USSR|1994|Active radar missile with folding lattice fins at the tail.
r37|USSR|2014|Very long-range missile for the MiG-31BM, meant for radar aircraft and tankers.
pl5|China|1986|Chinese heat-seeking missile of the Sidewinder family.
pl8|China|1988|Chinese-built version of the Israeli Python 3.
pl10|China|2015|Agile short-range missile with an imaging seeker and jet steering.
pl12|China|2005|Active radar missile in the class of the AMRAAM.
pl15|China|2016|Long-range active radar missile carried inside the J-20.
agm12|USA|1959|Early guided missile steered by the pilot with a small stick while he watched a flare in its tail.
agm65|USA|1986|Rocket missile with a television or infrared eye. The Marines' and Navy's version has a heavy warhead for ships.
agm62|USA|1973|Glide bomb with a television eye, steered through a radio link.
agm114|USA|1984|Laser-guided missile of the Apache, Cobra and Seahawk. It sank Iranian boats in the Gulf in 1988.
agm69|USA|1972|Nuclear rocket missile that cleared a bomber's way through the air defenses. A B-52 could carry twenty and an FB-111 six.
agm78|USA|1968|Anti-radar missile made from the Navy's Standard, with a far bigger warhead and reach than the Shrike.
agm119|USA|1994|Norwegian missile with an infrared seeker, carried by Seahawk helicopters.
agm45|USA|1965|First missile to ride down the beam of a hostile radar, made from the body of the Sparrow.
jsm|USA|2025|Version of the Norwegian Naval Strike Missile that fits inside an F-35.
bat|USA|1945|Radar-guided glide bomb dropped by Privateers, the first self-homing weapon to hit ships.
am39|France|1979|Air-launched Exocet. It sank the Sheffield and the Atlantic Conveyor and crippled the frigate Stark.
kormoran|Germany|1977|Sea-skimming missile of the German naval Starfighters and Tornados.
seaskua|Britain|1982|Light missile for the Lynx, guided by the helicopter's radar. It wrecked much of the Iraqi navy in 1991.
martel|Britain|1972|Anglo-French missile, here with a television nose and a data link back to the Buccaneer.
as30l|France|1983|Heavy laser-guided missile for hard targets such as bridges, shelters and ships.
as12|France|1960|Missile steered through a wire by a man with a stick and a sight.
as20|France|1961|Radio-steered missile of the Etendard and other light strike aircraft.
rb04|Sweden|1962|One of the first homing anti-ship missiles, carried by the Lansen and then the Viggen.
rb15|Sweden|1989|Turbojet sea-skimmer launched from aircraft, ships and trucks.
rb05|Sweden|1972|Radio-steered missile with a smokeless motor, carried by the Viggen.
marte|Italy|1987|Sea-skimming helicopter missile grown from the Sea Killer.
ks1|USSR|1953|Little aeroplane without a pilot, hung under the wing of a Tu-4 or Tu-16 and guided by radar beam.
k10s|USSR|1961|Jet-driven missile half sunk in the belly of the Tu-16 of the naval air force.
ksr2|USSR|1962|Rocket missile for the Tu-16. Egypt fired about 25 of them at Israel in 1973.
ksr5|USSR|1969|High and very fast missile that turned the Tu-16 into a danger to carrier groups again.
kh32|USSR|2016|Kh-22 body with a new engine and seeker, flying much higher.
kh15|USSR|1983|Short rocket that climbs to the edge of space and dives at Mach 5.
ataka|USSR|1996|Radio-guided anti-tank missile for the Mi-28 and later Mi-24s.
vikhr|USSR|1992|Laser beam-riding missile fired from the Ka-50 and Ka-52.
tow|USA|1970|Tube-launched missile steered through two wires while the gunner keeps his sight on the target.
hot|France|1978|Franco-German wire-guided missile that leaves its tube fast and follows the gunner's sight.
kh25|USSR|1975|Light missile with laser or radar-seeking heads, close to a Bullpup in shape.
kh29|USSR|1980|Heavy laser or television-guided missile for bridges, runways and ships.
kh59|USSR|2004|Turbojet missile with its engine in a pod below, here with a radar seeker for ships.
kh31a|USSR|1989|Ramjet anti-ship missile that crosses the horizon in under a minute.
kh31p|USSR|1988|Radar-hunting version of the ramjet Kh-31.
kh58|USSR|1978|Anti-radar missile carried by the Su-24 and MiG-25BM.
kh35|USSR|2003|Small subsonic sea-skimmer, much like a Harpoon.
kh47|USSR|2017|Ballistic missile carried under a MiG-31 and released at high speed.
kh101|USSR|2012|Low-observable cruise missile for the Tu-95MS and Tu-160.
yj6|China|1986|Air-launched relative of the Styx, carried two at a time by the H-6D.
yj83k|China|2002|Turbojet sea-skimmer carried by most Chinese strike aircraft.
yj12|China|2015|Large ramjet missile, carried by the H-6 and J-16.
yj91|China|2005|Chinese development of the Kh-31, in anti-radar and anti-ship versions.
tl10|China|2010|Light missile for helicopters against fast boats.
asm2|Japan|1995|Turbojet anti-ship missile with an infrared imaging seeker, carried by the F-2.
f5b|Germany|1941|German 45 cm aerial torpedo, developed from the Norwegian and Italian types.
f5w|Germany|1942|Italian Whitehead aerial torpedo in German use.
siw|Italy|1938|Whitehead aerial torpedo of the Italian torpedo bombers, one of the best of its time.
fr26|France|1926|French 40 cm aerial torpedo for floatplanes and carrier aircraft.
an45|USSR|1939|Soviet aerial torpedo based on an Italian design.
mk15air|Britain|1942|British 18-inch aerial torpedo with a bigger warhead than the Mk XII.
stingrayair|Britain|1983|Light homing torpedo with a computer in its head and a shaped charge to pierce double hulls.
mu90|France|2001|French and Italian light torpedo, electric, quiet and fast.
mk54|USA|2004|Body of the Mk 46 with the thinking of the Mk 50, made for shallow water.
mk44|USA|1957|Electric light torpedo that went to more than twenty navies.
mk43|USA|1951|First small homing torpedo for helicopters and light aircraft.
l4|France|1970|French electric homing torpedo dropped by parachute.
at2|USSR|1965|Large homing torpedo for aircraft and helicopters.
apr3|USSR|1991|Torpedo that circles without power until it hears the submarine, then lights a rocket.
yu7|China|1994|Chinese light torpedo close to the Mk 46.
ndlulu|USA|1958|Nuclear depth bomb of the Navy's patrol aircraft and helicopters. It killed out to a kilometre or so under water.
ndb57|USA|1963|One light bomb that served as bomb and depth bomb. Allied patrol squadrons trained with it under American guard.
ndwe177|Britain|1971|The smaller WE.177 set to burst deep. Frigates carried a few for their helicopters.
ndryu2|USSR|1964|Nuclear depth bomb of the shore-based hunters and later of ship helicopters, known as Skat.
nmk7|USA|1952|First bomb light enough for a fighter to carry.
nb28|USA|1958|Slim bomb with a choice of yields, carried by fighters and bombers alike. The low setting is used here.
nb43|USA|1961|Bomb with a steel nose for release from very low height. The low setting is used here.
nb57|USA|1963|Light tactical bomb that a single naval jet could carry a long way.
nb61|USA|1968|Bomb with a yield set in the cockpit, still in service. A low setting is used here.
nredb|Britain|1961|First British tactical nuclear bomb, carried aboard the fleet carriers.
nwe177|Britain|1969|Small bomb that replaced Red Beard in the Buccaneer and armed the Vulcan and Tornado.
nan52|France|1972|French tactical bomb, carried by the Super Etendards of Foch and Clemenceau.
nrn28|USSR|1972|Small bomb of the Frontal Aviation and naval strike regiments.
ntat|USSR|1954|First Soviet tactical nuclear bomb, for the medium bombers.
dc250|Britain|1941|Aircraft depth charge set to burst shallow, which made patrol aircraft deadly.
mk11|Britain|1950|Depth charge with a stout case for release from helicopters.
plab|USSR|1960|Anti-submarine bomb dropped in patterns over a sonobuoy contact.
wbd|Germany|1940|Depth charge for German floatplanes and flying boats.
gp100|USA|1938|Smallest general purpose bomb, also used for practice and against boats.
gp1000|USA|1942|General purpose bomb, the usual load of dive bombers against ships.
gp2000|USA|1943|Largest bomb most single-engined aircraft could lift.
ap1600|USA|1942|Armour-piercing bomb for use against battleships and cruisers.
mk84|USA|1955|Largest of the slim Mark 80 series of bombs.
gbu12|USA|1976|500 lb bomb with a laser seeker in the nose and folding wings at the tail.
gbu24|USA|1983|Laser-guided 2,000 lb bomb with large wings for release from low level.
jdam|USA|1998|Ordinary bomb with a tail that steers by satellite and gyroscope.
quicksink|USA|2024|JDAM with a cheap seeker that puts it beside a moving ship below the waterline.
gbu39|USA|2006|Small gliding bomb, four to a rack.
gbu53|USA|2020|Small gliding bomb, four to a rack, with a radar, a heat camera and a laser seeker in one nose. It can follow a moving vehicle or boat through cloud.
gbu38|USA|2004|The satellite-guided tail on a 500 lb bomb.
mk82r|USA|1964|Mk 82 with four plates at the tail that spring open and hold it back, so a low aircraft is well clear when it goes off.
blu27|USA|1965|Thin tank of 100 gallons of thickened petrol, dropped low.
cbu97|USA|1992|Lets go ten cylinders that spin and throw forty discs, each of which looks for the heat of an engine and fires a slug down at it.
cbu100|USA|1990|The Rockeye with a covering that holds out longer in a deck fire, for use from ships.
crv7|Canada|1973|Canadian rocket with a much stronger motor than the American one of the same size, nineteen to a pod. It flies flatter and hits harder.
rs82|USSR|1937|Fin-steadied rocket fired from rails under the wings of fighters and attack aircraft.
rs132|USSR|1938|Larger aircraft rocket, father of the Katyusha.
ohkawh|Japan|1945|Armour-piercing warhead in the nose of the Ohka.
hydra|USA|1972|Rocket fired from pods of seven or nineteen, a development of the Mighty Mouse.
zuni|USA|1957|Five-inch folding-fin rocket in pods of four.
ffar|USA|1951|Folding-fin rocket made for shooting at bombers and then used against ground targets.
rp3|Britain|1943|Rocket with a high-explosive head, fired from rails by Typhoons, Beaufighters and Swordfish.
rp3ap|Britain|1943|Solid-headed rocket that went right through a submarine's pressure hull, even under water.
sneb|France|1957|Rocket fired from pods of 6 to 36 by most European attack aircraft.
s5|USSR|1955|Soviet folding-fin rocket for fighters and helicopters.
s8|USSR|1984|Rocket that replaced the S-5, in pods of twenty.
s13|USSR|1983|Heavy rocket in pods of five for concrete and ships.
s24|USSR|1964|Very large unguided rocket carried singly.
wfr21|Germany|1943|Mortar rocket from the army, hung in tubes under fighters to break up bomber formations.
uk500|Britain|1941|Medium-case bomb, standard load of the Royal Air Force from 1941.
uk500s|Britain|1939|Semi-armour-piercing bomb of the Skua and other naval aircraft.
uk1600|Britain|1943|American-made armour-piercing bomb used by Barracudas against the Tirpitz.
uk1000w|Britain|1943|Medium-case bomb that stayed in use past the Falklands.
tallboy|Britain|1944|Streamlined bomb that buried itself before bursting. Tallboys sank the Tirpitz.
paveway2|Britain|1977|British 1,000 lb bomb with American laser guidance.
sc50|Germany|1935|Small high-explosive bomb of the Luftwaffe.
sc500|Germany|1938|Thin-cased bomb with a heavy filling.
sd500|Germany|1938|Thick-walled bomb for ships and buildings.
pc1000|Germany|1939|Armour-piercing bomb nicknamed Esau.
sc1000|Germany|1940|Large blast bomb nicknamed Hermann.
jp60|Japan|1937|Small bomb of fighters and floatplanes.
jp250g|Japan|1938|Land bomb of the Japanese Navy, used against ships without armour.
jp500|Japan|1941|Heavy armour-piercing bomb for dive bombers.
jp800|Japan|1941|Bomb made from a 41 cm battleship shell. One destroyed the Arizona.
it50|Italy|1935|Small bomb of Italian aircraft.
it100|Italy|1935|General purpose bomb of Italian fighters and bombers.
it250|Italy|1936|Main Italian bomb against ships.
it500|Italy|1937|Heaviest bomb in common use on the S.79.
fr50|France|1930|Small French bomb of the 1930s.
fr225|France|1932|Medium French bomb carried by bombers and naval aircraft.
fr500|France|1937|French bomb with a thick nose for decks.
fr250j|France|1960|Low-drag bomb of French jets since the Mirage III.
fab100|USSR|1932|Light bomb of the Second World War, used by almost every Soviet type.
fab500|USSR|1932|Half-tonne high-explosive bomb, made in many shapes since the 1930s.
fab1500|USSR|1954|Large thick-cased bomb for the Tu-16 and Su-24.
fab3000|USSR|1954|Very large bomb for heavy bombers, meant for ships and factories.
kab500|USSR|1975|Laser-guided bomb of half a tonne for the Su-24 and later types.
kab1500|USSR|1984|Laser-guided bomb of one and a half tonnes for bridges and bunkers.
ls500|China|2003|Chinese laser guidance kit on a 500 kg bomb.
cn250|China|1970|Chinese low-drag bomb for fighters.
cn500|China|1970|Chinese low-drag bomb for strike aircraft.
mk81|USA|1954|Smallest of the slim Mark 80 series of bombs.
aim7a|USA|1956|First Sparrow in service. It rode the radar beam of the fighter, which had to keep pointing at the target until it hit.
aim26|USA|1961|Large Falcon for the F-102 with a proximity fuse. The first version had a small nuclear charge; Sweden used this one as the Rb 27.
aim47|USA|1963|Very large Falcon for the F-108 and F-12 interceptors, faster than Mach 4. It was fired from YF-12A test aircraft and never entered service. Its radar and seeker led to the Phoenix.
aamn10|USA|1963|The Navy's Eagle, a two-stage missile for the slow Missileer fighter. It was canceled in 1960 or 1961 before a full round had flown; figures are those that were planned.
air2|USA|1957|Unguided rocket with a 1.5 kiloton warhead for breaking up bomber formations. The game treats it as a very large blast against aircraft only.
stormshadow|Britain|2002|Stealthy cruise missile with a warhead in two stages for hardened targets. It hit the submarine and landing ship in dock at Sevastopol in 2023.
aim92|USA|1986|The shoulder-fired missile on a helicopter, two to a tube launcher.
asm135|USA|1985|Climbs out of the air to hit a satellite. An F-15A shot one down at 555 km in September 1985, the only time it was used on a real target. The game has no satellites, and against aircraft it is close to useless.
irist|Germany|2005|Short-range missile of several European air forces, with a motor that can turn its exhaust. It can also hit another missile.
slam|USA|1990|Harpoon with the television seeker of a Maverick and a satellite receiver, steered onto its aim point from another aircraft.
slamer|USA|2000|SLAM with folding wings and a sharp warhead that goes through concrete. It flies nearly three times as far.
jsow|USA|1999|Gliding bomb with wings that fold out and a heat seeker. It has no motor, so it goes as far as its height allows.
jassm|USA|2003|Stealthy cruise missile for bombers and fighters, and the base of the LRASM.
alarm|Britain|1991|Radar killer that can climb, hang under a parachute and wait for a radar to be switched on again.
brimstone|Britain|2005|Small missile with a millimetre radar seeker, first made against tanks and later used against fast boats.
lmm|Britain|2021|Light missile of the Wildcat for use against small boats, carried up to twenty at a time.
as11|France|1960|Small wire-guided missile, steered by eye with a joystick, for helicopters and light aircraft.
as12|France|1960|Larger wire-guided missile for use against small ships. Wasps hit the submarine Santa Fe with them in 1982.
mxy7|Japan|1945|Piloted rocket bomb let go by a Betty some 20 miles from the ships. Most of the bombers were shot down before they got that close.
uk14air|Britain|1915|Light torpedo of the Short 184. With it a seaplane made the first hit on a ship by an aircraft torpedo, on August 12, 1915.
uk18air1|Britain|1917|Torpedo of the Sopwith Cuckoo, meant for an attack on the High Seas Fleet in harbor.
de45br|Germany|1915|Bronze 45 cm torpedo carried by the twin-engined Gotha and Brandenburg seaplanes from Zeebrugge.
m117|USA|1954|Blunt 750 lb bomb of the Korean War period, carried in great numbers by the B-52 over Vietnam.
gbu28|USA|1991|Deep penetrator first made from old 8 inch gun barrels in a few weeks during the Gulf War.
bl755|Britain|1972|Cluster bomb for low-level attack that throws out 147 small shaped charges.
mk20|USA|1968|Cluster bomb with 247 small shaped charges. Navy aircraft used it against fast boats.
paveway4|Britain|2008|British 500 lb bomb steered by satellite position, laser, or both.
it160as|Italy|1941|Anti-submarine bomb with a delay fuse, carried by the flying boats of the Regia Marina.
uk20c|Britain|1915|Small bomb with a pointed tail, the usual load of fighters in the First World War.
uk65|Britain|1915|Light case bomb of the Royal Naval Air Service, carried by seaplanes looking for submarines.
uk112|Britain|1914|Heavy case bomb of the Royal Laboratory pattern, for large seaplanes and bombers.
uk230d|Britain|1917|Delay-fused bomb that burst under water over a diving submarine.
uk230|Britain|1917|Anti-submarine bomb with a delay fuse for flying boats of the spider-web patrol.
uk520|Britain|1916|Light case bomb with half its weight in explosive, among the largest carried by the big flying boats.
de12|Germany|1915|Smooth steel bomb with canted fins that made it spin as it fell.
de50w|Germany|1915|Streamlined bomb of the German airships and bombers over England.
de100w|Germany|1915|Medium bomb of the naval airships and the Gotha bombers.
de300w|Germany|1916|Largest bomb regularly dropped on Britain by the naval airships.
`;
