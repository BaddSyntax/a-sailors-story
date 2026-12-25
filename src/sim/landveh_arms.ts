/* Weapons against aircraft. Guns, rockets and missiles against ground and sea are in landveh_guns.ts. The format is in landveh.ts. */
export const BOOK_ARMS = `
# Anti-aircraft vehicle | Gun vehicle against aircraft
v_m16|M16 Quad mount|USA|1943|6.32||2.16|2.3|9|5|72|280|0|Four 12.7 mm machine guns|Half-track with four heavy machine guns turned by one man. They called it the meat chopper.
v_m42|M42 Duster|USA|1953|5.82|6.36|3.22|2.85|22.5|6|72|160|0|Two 40 mm guns|Two Bofors guns on a light tank hull. In Vietnam it mostly fired along the ground.
v_m163|M163 Vulcan|USA|1968|4.86||2.85|2.74|12.3|4|68|480|0|20 mm six-barrelled gun|The gun of the Phantom fighter on a troop carrier.
v_zsu57|ZSU-57-2|USSR|1955|6.22|8.48|3.27|2.75|28|6|50|420|0|Two 57 mm guns|Two heavy guns on a T-54 hull, aimed by eye.
v_zsu23|ZSU-23-4 Shilka|USSR|1964|6.54||2.95|3.05|19|4|50|450|0|Four 23 mm guns|With its own radar and four water-cooled guns it made low flying deadly over Sinai in 1973.
v_wirbel|Wirbelwind|Germany|1944|5.92||2.88|2.76|22|5|38|200|0|Four 20 mm guns|Open nine-sided turret on the Panzer IV.
v_gepard|Gepard|Germany|1976|7.0|7.3|3.25|3.29|47.5|3|65|550|0|Two 35 mm guns|Two radars and two guns on the Leopard hull. After years in store it shot down drones over Ukraine.
v_type87|Type 87|Japan|1987|6.7|7.0|3.18|3.4|38|3|53|300|0|Two 35 mm guns|The Japanese sister of the Gepard, on the Type 74 hull.
v_pgz95|PGZ-95|China|1999|6.71||3.2|3.1|22.5|3|53|450|0|Four 25 mm guns, 4 missiles|Guns and shoulder missiles together on one turret.
v_pgz09|PGZ-09|China|2009|6.8||3.2|3.4|35|3|55|450|0|Two 35 mm guns|Chinese twin 35 mm gun tank with search and tracking radar.
v_biho|K30 Biho|South Korea|2002|6.77||3.29|3.3|26.5|4|60|500|0|Two 30 mm guns, 4 missiles|Flying Tiger: two guns, a radar and four missiles on the hull of the K200 carrier.
v_sidam|SIDAM 25|Italy|1989|5.04||2.69|2.7|14.5|3|65|500|0|Four 25 mm guns|Four guns aimed by television on the M113.
v_lvkv|Lvkv 9040|Sweden|1994|6.55||3.19|2.9|24|5|70|320|0|40 mm Bofors gun|Fires shells that burst as they pass the target.
# Anti-aircraft vehicle | Guns and missiles together
v_tunguska|2K22 Tunguska|USSR|1982|7.93||3.24|3.9|34|4|65|500|0|Two double 30 mm guns, 8 missiles|Took over from the Shilka. The naval Kortik uses the same guns and missiles.
v_pantsir|Pantsir-S1|Russia|2012|10.4||2.5|4.2|30|3|90|600|0|Two double 30 mm guns, 12 missiles|Guards the long-range missile batteries. The Pantsir-M of the newer ships is its sister.
v_mshorad|M-SHORAD Stryker|USA|2021|6.95||2.72|3.3|20|3|97|480|0|30 mm gun, 4 Stinger missiles, 2 Hellfire missiles|Stryker with guns, missiles and flat radars, bought in haste when drones came.
# Anti-aircraft vehicle | Short-range missiles
v_m48sam|M48 Chaparral|USA|1969|6.06||2.69|2.68|11.5|5|61|490|0|4 Sidewinder missiles|The Sidewinder of the fighters fired from the ground.
v_avenger|AN/TWQ-1 Avenger|USA|1989|4.57||2.16|2.64|3.9|2|89|440|0|8 Stinger missiles, 12.7 mm machine gun|Humvee with a turret of shoulder missiles. It can fire while driving.
v_sa9|9K31 Strela-1 (SA-9)|USSR|1968|5.75||2.4|2.65|7|3|100|750|0|4 heat-seeking missiles|Scout car with four missiles that seek the heat of an engine. It still swims well enough to cross a river, though not the sea.
v_sa13|9K35 Strela-10 (SA-13)|USSR|1976|6.6||2.85|2.9|12.3|3|61|500|0|4 heat-seeking missiles|Four better missiles on a tracked carrier.
v_sa8|9K33 Osa (SA-8)|USSR|1971|9.14||2.8|4.2|17.5|5|80|500|0|6 radio-guided missiles|First with radar and missiles on one vehicle. Osa-M, the same missile, armed most Soviet frigates.
v_tor|9K330 Tor (SA-15)|USSR|1986|7.5||3.3|5.1|32|4|65|500|0|8 radio-guided missiles|Its missiles jump straight up out of the turret and then turn. The naval Kinzhal is the same missile.
v_roland|Roland 2|Germany|1981|6.8||3.24|3.2|32.5|3|70|520|0|2 missiles ready, 8 inside|Missile of France and Germany on the Marder. Argentina shot at Harriers with it at Stanley.
v_rapier|Rapier|Britain|1971|4.05||1.96|2.15|1.2|5||||4 missiles|Light launcher of the air force regiment and the army. Twelve were flown ashore at San Carlos in 1982.
v_trapier|Tracked Rapier|Britain|1983|6.4||2.6|2.78|14|3|48|300|0|8 missiles|Rapier on a tracked carrier, first ordered by the Shah.
v_stormer|Stormer HVM|Britain|1997|5.27||2.44|2.65|13.5|3|80|650|0|8 Starstreak missiles|Fires darts at more than three times the speed of sound.
v_crotale|Crotale|France|1971|6.22||2.65|2.75|14.8|3|70|600|0|4 missiles|Made for South Africa first. Naval Crotale stands on many French and Saudi frigates.
v_hq7|HQ-7|China|1991|6.22||2.65|2.75|14.8|3|60|500|0|4 missiles|Chinese missile taken from the Crotale. Destroyers and frigates carry the same launcher.
v_hq17|HQ-17|China|2011|7.5||3.3|5.1|32|4|65|500|0|8 radio-guided missiles|The Tor built in China.
v_type81|Type 81 Tan-SAM|Japan|1981|5.7||2.36|3.0|11.8|2|80|400|0|4 missiles|Short-range missile of the Japanese army and air force.
# Anti-aircraft vehicle | Medium-range missiles
v_sa4|2K11 Krug (SA-4)|USSR|1965|7.5|9.46|3.2|4.47|28.2|3|35|780|0|2 ramjet missiles|Two great missiles with ramjets on a tracked carrier. They reach 50 km.
v_sa6|2K12 Kub (SA-6)|USSR|1967|6.79||3.18|3.45|14|3|44|300|0|3 missiles|Three missiles with ramjets. It took a heavy toll of Israeli aircraft in October 1973.
v_sa11|9K37 Buk (SA-11)|USSR|1980|8.4||3.25|3.8|32.3|4|65|500|0|4 missiles|Each launcher has its own radar. The naval Shtil of the Sovremenny class fires the same missile.
v_nasams|NASAMS|Norway|1998|9.2||2.55|3.8|24|2|90|600|0|6 AMRAAM missiles|Fighter missiles in boxes, first set up in Norway and now round Washington.
v_irist|IRIS-T SLM|Germany|2022|9.4||2.55|3.9|28|2|90|600|0|8 missiles|Short-range fighter missile with a larger motor. It has guarded Kyiv since 2022.
v_skysabre|Sky Sabre|Britain|2021|10.1||2.55|3.9|30|2|85|600|0|8 CAMM missiles|The land sister of the Sea Ceptor of the Type 23 frigates.
v_type03|Type 03 Chu-SAM|Japan|2003|11.2||2.49|3.5|27|2|90|700|0|6 missiles|Eight-wheeled launcher that guards bases and islands.
# Anti-aircraft vehicle | Long-range missiles
v_patriot|MIM-104 Patriot|USA|1984|16.9||2.87|3.99|37|3|80|700|0|4 missiles, or 16 of the small PAC-3|Launcher on a trailer. It shot at Scuds in 1991 and at everything that flew in Ukraine.
v_thaad|THAAD|USA|2008|12||2.5|3.9|30|3|80|500|0|8 interceptors|Meets ballistic missiles at the edge of space and destroys them by hitting them.
v_s300|S-300PM (SA-10)|USSR|1985|12.2||3.05|3.8|42|4|60|650|0|4 missiles|Four tubes that stand up over the tail and can fire five minutes after a stop. The naval S-300F of the Slava class is its sister.
v_s400|S-400 (SA-21)|Russia|2007|16.4||2.75|4|42|3|60|800|0|4 missiles, up to 250 km|The long reach of Russian air defence. China, India and Turkey have bought it.
v_sampt|SAMP/T|France|2010|10.4||2.5|3.9|30|2|90|700|0|8 Aster 30 missiles|The Aster of the air-defence frigates fired from a lorry. Italy uses it as well.
v_hq9|HQ-9|China|2001|12.8||3.05|3.8|42|4|60|600|0|4 missiles, about 200 km|Chinese long-range missile. The destroyers from the Type 052C on carry the same one.
# Anti-aircraft launcher | Missile launcher in a fixed position
v_sa2|S-75 Dvina (SA-2)|USSR|1957|10.8||2.6|4|10|5||||1 missile, about 45 km|It brought down the U-2 over Sverdlovsk in 1960 and over a hundred aircraft in Vietnam.
v_hq2|HQ-2|China|1967|10.8||2.6|4|10|5||||1 missile, about 35 km|The S-75 made in China. It shot down five U-2s flown from Taiwan.
v_sa3|S-125 Neva (SA-3)|USSR|1961|6.1||3.6|3.4|9|4||||4 missiles, about 25 km|Made for low flyers. A Serbian battery shot down a stealth aircraft with it in 1999. The naval Volna is its sister.
v_hawk|MIM-23 HAWK|USA|1960|5.08||2.46|2.9|2.5|6||||3 missiles, about 40 km|The most widely used Western missile of its time. The marines landed it at Da Nang in 1965.
v_nike|MIM-14 Nike Hercules|USA|1958|12.5||2.7|2.3|12|6||||1 missile, about 140 km, conventional or nuclear|It stood round the harbors and cities of America and Europe.
v_bloodhound|Bloodhound Mk 2|Britain|1964|8.46||2.83|3.6|9|4||||1 missile, about 85 km|Two ramjets and four boosters. It guarded the bomber airfields of the east coast.
v_spada|Spada|Italy|1983|4.6||2.3|3.1|6|3||||6 Aspide missiles|The Aspide of the Italian frigates set up round airfields.
v_dome|Iron Dome|Israel|2011|7.5||2.5|4.6|12|3||||20 Tamir missiles|Shoots down rockets that would fall on towns. A version for ships stands on the Sa'ar 6 corvettes.
# Anti-aircraft gun | Light gun
v_flak38|2 cm Flak 38|Germany|1939|2.4||1.9|1.7|0.42|7||||20 mm gun|The light gun of every German column, train and escort.
v_zu23|ZU-23-2|USSR|1960|4.57||2.88|1.22|0.95|6||||Two 23 mm guns|It is seen on the back of trucks in every war since the 1960s.
v_bofors|40 mm Bofors L/60|Britain|1939|6.38||1.72|2|2.0|6||||40 mm gun|The Swedish gun that every navy and army of the Allies used.
v_type55|Type 55|China|1955|5.5||1.8|2.1|2.1|8||||37 mm gun|The Soviet 37 mm gun made in China. North Vietnam had thousands.
# Anti-aircraft gun | Medium gun
v_s60|S-60|USSR|1950|8.6||2.07|2.37|4.7|7||||57 mm gun|Radar-laid gun met over Korea, Vietnam and the Middle East. The naval AK-725 fires a like shell.
v_gdf|Oerlikon GDF|Switzerland|1963|7.8||2.26|2.6|6.4|3||||Two 35 mm guns|Two fast guns with a radar beside them. Argentina used them at Stanley and Goose Green.
# Anti-aircraft gun | Heavy gun
v_flak36|8.8 cm Flak 36|Germany|1936|7.62||2.3|2.42|5|10||||88 mm gun|The 88. Built against bombers, and dreaded most by tanks.
v_inch37|3.7-inch gun|Britain|1938|8.69||2.4|2.5|8|7||||94 mm gun|British heavy gun of the Blitz. With radar and proximity fuzes it stopped most of the flying bombs of 1944.
v_type88|Type 88 75 mm|Japan|1928|4.54||1.95|2.02|2.4|7||||75 mm gun|The usual heavy gun round Japanese island bases, and as much feared by tanks as by aircraft.
`;
