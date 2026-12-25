/* Guns, rockets and missiles against targets on land and at sea. The format is in landveh.ts. */
export const BOOK_GUNS = `
# Coast missile launcher | Missiles against ships from the shore
v_sopka|S-2 Sopka|USSR|1958|10||4.8|3.5|12|6||||1 KS-1 missile, about 95 km|First Soviet coast missile, a small pilotless jet on a ramp. The crews in Cuba had them in October 1962.
v_redut|4K44 Redut|USSR|1966|13.5||2.86|3.53|21|5|40|500|0|1 P-35 missile, about 270 km|One huge missile in a round tank that tips up. It could carry a nuclear warhead. The Kynda cruisers fired the same missile.
v_rubezh|4K51 Rubezh|USSR|1978|14.2||3.15|4.05|41|6|60|630|0|2 P-15M missiles, about 80 km|Two Styx missiles with their own radar on one vehicle. Export went to nations from Cuba to Vietnam.
v_bastion|K-300P Bastion|Russia|2010|12.7||3.05|3.6|41|3|70|1000|0|2 P-800 Oniks missiles, about 300 km|Two missiles that fly at more than twice the speed of sound. They stand in the Crimea, Syria and Vietnam.
v_bal|3K60 Bal|Russia|2008|12.7||3.05|3.6|40|6|60|850|0|8 Kh-35 missiles, 130 to 260 km|Eight small missiles that skim the waves, fired three seconds apart.
v_neptune|RK-360MC Neptune|Ukraine|2021|10.5||2.55|3.6|28|3|70|1000|0|4 R-360 missiles, about 280 km|Two of its missiles sank the cruiser Moskva on 14 April 2022.
v_nmesis|NMESIS|USA|2023|6.2||2.5|2.9|7||80|480|0|2 NSM missiles, about 185 km|Driverless JLTV with two Norwegian missiles, for marines on small islands.
v_harpoon|Harpoon coast battery|USA|1984|11||2.5|4|24|2|80|700|0|4 Harpoon missiles, about 120 km|Harpoon on a lorry. Denmark and South Korea were among the first owners, and Ukraine used Danish ones to clear the waters round Snake Island.
v_mm40|Exocet MM40 coast battery|France|1985|9.6||2.5|3.6|22|2|85|800|0|4 Exocet MM40 missiles, 70 to 180 km|The Exocet of the frigates on a lorry, sold to Qatar, Greece, Chile and others. Argentina used a homemade one with two older missiles to hit HMS Glamorgan in 1982.
v_rbs15|RBS 15 coast battery|Sweden|1993|10.6||2.55|3.9|30|3|80|800|0|4 RBS 15 missiles, 70 to 200 km|Swedish missile that waits in the forest behind the skerries.
v_nsm|NSM coast battery|Poland|2013|10.4||2.55|3.7|26|3|85|700|0|4 NSM missiles, about 185 km|Norwegian missile that finds a ship by its picture and not by radar. Poland guards its Baltic coast with it.
v_t88ssm|Type 88 SSM|Japan|1988|9.3||2.5|3.2|20|3|80|700|0|6 missiles, about 180 km|Six missiles that fly low over the land to the far coast. Hokkaido has most of them.
v_t12ssm|Type 12 SSM|Japan|2012|11.2||2.5|3.4|25|3|80|700|0|6 missiles, about 200 km|Follows the Type 88. It guards the straits between the southern islands.
v_hy2|HY-2 Silkworm|China|1970|8.2||2.4|3|8|6||||1 missile, about 95 km|A larger Styx on a towed ramp. Iran fired them at tankers off Kuwait in 1987.
v_yj62|YJ-62 coast battery|China|2010|12.8||3.05|3.6|38|3|60|650|0|3 missiles, about 280 km|The missile of the Type 052C destroyers on a truck.
v_yj12|YJ-12B coast battery|China|2015|12.8||3.05|3.6|38|3|60|650|0|3 missiles, about 300 km|Very fast missile against ships. It was set up on the islands of the South China Sea in 2018.
v_brahmos|BrahMos battery|India|2007|12.6||3|3.8|38|4|65|500|0|3 BrahMos missiles, about 290 km|Made with Russia from the Oniks. The Philippines were its first buyer abroad.
v_noor|Noor coast battery|Iran|2000|8.13||2.5|3.4|18|3|75|700|0|3 Noor missiles, about 120 km|Iranian missile taken from the Chinese C-802. One of this family hit the corvette Hanit off Beirut in 2006.
v_hf3|Hsiung Feng battery|Taiwan|2011|15.3||2.5|3.8|32|3|75|600|0|4 missiles, 150 to 400 km|Brave Wind: Taiwan keeps these launchers moving along its west coast.
# Ballistic missile launcher | Ballistic missiles
v_frog7|9P113 Luna-M (FROG-7)|USSR|1964|10.69||2.8|3.35|19|4|60|650|0|1 rocket, about 70 km, conventional or nuclear|Large unguided rocket. Thirty-six of them with nuclear warheads were in Cuba in 1962.
v_scud|9P117 Uragan with Scud-B|USSR|1965|13.36||3.02|3.33|37|4|60|650|0|1 R-17 missile, about 300 km, conventional, chemical or nuclear|The most used ballistic missile since the V-2. Its launchers hid in the Iraqi desert in 1991.
v_tochka|9P129 Tochka|USSR|1976|9.48||2.78|2.37|18.2|4|60/8@1.45|650|0|1 missile, 70 to 120 km, conventional or nuclear|The missile lies inside the hull and rises through the roof. The vehicle swims.
v_iskander|9P78 Iskander-M|Russia|2006|13.07||3.07|3.29|42|3|70|1000|0|2 missiles, up to 500 km, conventional or nuclear|Two missiles that weave on their way down.
v_df21|DF-21D|China|2010|15||3.05|3.6|42|4|60|800|0|1 missile, about 1,500 km|Ballistic missile made to hit an aircraft carrier at sea.
v_df26|DF-26|China|2016|17.5||3.05|3.7|50|4|60|900|0|1 missile, about 4,000 km, conventional or nuclear|It reaches Guam, and one version is made to hit ships.
# Rocket launcher | Rocket artillery
v_bm13|BM-13 Katyusha|USSR|1941|6.55||2.24|2.8|6.4|6|70|320|0|16 rockets of 132 mm, about 8.5 km|Rails for sixteen rockets on an American Studebaker truck. The Germans called it Stalin's organ.
v_bm21|BM-21 Grad|USSR|1963|7.35||2.4|3.09|13.7|3|75|750|0|40 rockets of 122 mm, about 20 km|Forty rockets in twenty seconds. Soviet landing ships carry a naval version to clear the beach.
v_bm30|BM-30 Smerch|USSR|1989|12.1||3.05|3.05|43.7|3|60|850|0|12 rockets of 300 mm, 70 to 90 km|One salvo covers more than sixty hectares.
v_phl03|PHL-03|China|2004|12||3.05|3.1|43|4|60|650|0|12 rockets of 300 mm, 70 to 150 km|Chinese launcher taken from the Smerch.
v_t63mrl|Type 63 107 mm|China|1963|2.6||1.4|1.1|0.6|5||||12 rockets of 107 mm, about 8 km|Small enough for a boat, a jeep or a mule.
v_nebel|15 cm Nebelwerfer 41|Germany|1941|3.6||1.66|1.6|0.77|5||||6 rockets of 158 mm, about 7 km|Smoke thrower was its cover name. Allied soldiers called it the Moaning Minnie.
v_m270|M270 MLRS|USA|1983|6.86||2.97|2.6|25|3|64|480|0|12 rockets or 2 missiles, 32 to 300 km|Twelve rockets from an armored box, fired within a minute. Many NATO armies have it.
v_himars|M142 HIMARS|USA|2005|7||2.44|3.2|16.3|3|85|480|0|6 rockets or 1 missile, 70 to 300 km|Half a launcher on a truck, light enough for a Hercules transport.
v_k239|K239 Chunmoo|South Korea|2015|9||2.5|3.3|25|3|80|450|0|12 rockets of 239 mm, about 80 km|Korean rocket truck. Poland has bought hundreds.
# Coast gun | Guns against ships from the shore
v_bereg|A-222 Bereg|USSR|1988|12.95||3.05|3.94|43.7|8|60|650|0|130 mm gun, about 23 km|The last coast gun: the 130 mm of the Sovremenny destroyers on wheels, with a radar car.
v_sm41|SM-4-1|USSR|1951|12.8||3|3.1|19|12||||130 mm gun, about 29 km|Towed coast gun that could be moved to any threatened bay. Egypt and Cuba had them.
v_karin|12 cm KARIN|Sweden|1978|11.5||2.5|2.5|11|6||||120 mm gun, about 21 km|Swedish coast gun with its own small engine, moved along the coast from one prepared place to the next.
v_gpf|155 mm GPF|France|1917|9||2.2|1.8|11.7|10||||155 mm gun, about 19 km|French long gun. The Americans set it on round concrete mounts all along their coasts and in the Philippines.
# Self-propelled gun | Self-propelled howitzer
v_m7|M7 Priest|USA|1942|6.02||2.88|2.95|23|7|39|190|0|105 mm howitzer, 12.7 mm machine gun|The round place for the machine gun looked like a pulpit, and so the British gave it its name. They fired from landing craft on the way in to Normandy.
v_sexton|Sexton|Britain|1943|6.12||2.72|2.44|25.9|6|40|200|0|88 mm (25-pounder) gun|The 25-pounder on a Canadian tank hull.
v_m109|M109A6 Paladin|USA|1992|6.2|9.68|3.15|3.24|28.8|4|64|340|0|155 mm howitzer, 12.7 mm machine gun|The most widely used armored howitzer of the West since 1963.
v_m110|M110A2|USA|1977|5.72|10.73|3.15|3.14|28.3|13|55|520|0|203 mm howitzer|Heavy gun with no cover for its crew. It could fire nuclear shells.
v_m107|M107|USA|1963|5.72|11.3|3.15|3.14|28.3|13|56|720|0|175 mm gun|The long gun fired 33 km. American batteries shelled North Vietnam with it from just below the border.
v_wespe|Wespe|Germany|1943|4.81||2.28|2.3|11|5|40|220|0|105 mm howitzer|Light field howitzer on the hull of the Panzer II.
v_hummel|Hummel|Germany|1943|7.17||2.97|2.81|24|6|42|215|0|150 mm howitzer|The bumblebee, on parts of the Panzer III and IV.
v_pzh2000|Panzerhaubitze 2000|Germany|1998|7.87|11.67|3.58|3.06|55.3|5|60|420|0|155 mm gun, machine gun|Fires ten rounds a minute to 30 km and more. One of its turrets was tried on the frigate Hamburg.
v_abbot|FV433 Abbot|Britain|1965|5.28|5.84|2.64|2.49|16.6|4|47|390|0|105 mm gun, machine gun|Light howitzer on the parts of the FV432.
v_as90|AS-90|Britain|1993|7.2|9.9|3.4|3|45|5|55|370|0|155 mm gun, machine gun|Built in the shipyard at Barrow. All of them went to Ukraine.
v_auf1|AMX-30 AuF1|France|1979|6.7|10.25|3.15|3.25|42|4|60|450|0|155 mm gun, machine gun|Large turret with a loading machine on the AMX-30 hull.
v_2s1|2S1 Gvozdika|USSR|1972|7.26||2.85|2.73|15.7|4|60/4.5@1.35|500|0|122 mm howitzer|The carnation. This howitzer swims.
v_2s3|2S3 Akatsiya|USSR|1971|6.97|7.76|3.25|3.05|27.5|4|60|500|0|152 mm howitzer, machine gun|The Soviet answer to the M109.
v_2s7|2S7 Pion|USSR|1976|10.5|13.12|3.38|3|46.5|7|50|650|0|203 mm gun|One of the largest guns on tracks, with a range of 37 to 47 km.
v_2s9|2S9 Nona-S|USSR|1981|6.02||2.63|2.3|8.7|4|60/9@1.25|500|0|120 mm gun-mortar|Swims, and can be dropped by parachute. Soviet naval infantry has it.
v_2s19|2S19 Msta-S|USSR|1989|7.15|11.92|3.38|2.99|42|5|60|500|0|152 mm gun, 12.7 mm machine gun|Gun with a large turret on parts of the T-80 and T-72.
v_t75|Type 75|Japan|1975|6.64|7.79|3.09|2.95|25.3|6|47|300|0|155 mm howitzer|Japanese armored howitzer, now out of service.
v_t99|Type 99|Japan|1999|6.7|11.3|3.2|3.2|40|4|50|300|0|155 mm gun, 12.7 mm machine gun|Took over from the Type 75.
v_plz05|PLZ-05|China|2008|6.8|11.6|3.38|3.3|35|4|56|450|0|155 mm gun, 12.7 mm machine gun|Chinese howitzer in the class of the German one.
v_k9|K9 Thunder|South Korea|1999|7.44|12|3.4|3.28|47|5|67|480|0|155 mm gun, 12.7 mm machine gun|The best sold howitzer of this century. North Korea shelled a battery of them on Yeonpyeong in 2010, and it fired back.
v_bandkanon|Bandkanon 1|Sweden|1967|6.56|11|3.37|3.85|53|5|28|230|0|155 mm gun|Emptied its fifteen rounds in 45 seconds and drove away.
# Self-propelled gun | Gun on wheels
v_caesar|CAESAR|France|2008|10||2.55|3.2|17.7|5|100|600|0|155 mm gun|Gun on a truck that is ready within a minute and away again as fast.
v_pcl181|PCL-181|China|2018|9.5||2.55|3.2|25|6|100|1000|0|155 mm gun|Chinese gun on a truck, seen first on the high border with India.
v_archer|Archer|Sweden|2013|14.1||3|3.3|30|4|70|500|0|155 mm gun, machine gun|A forestry truck with a gun that no man touches. The crew stays in the cab.
v_g6|G6 Rhino|South Africa|1987|9.2|10.34|3.4|3.4|46|6|85|700|0|155 mm gun, 12.7 mm machine gun|Six tall wheels carry it across the bush.
# Towed gun | Field howitzer
v_m101|105 mm M101|USA|1941|5.94||2.21|1.73|2.26|8||||105 mm howitzer, about 11 km|The field gun of the American army and marines from Guadalcanal to Vietnam.
v_m114|155 mm M114|USA|1942|7.32||2.44|1.8|5.6|11||||155 mm howitzer, about 15 km|Heavy brother of the 105.
v_m777|155 mm M777|USA|2005|10.2||3.7|2.26|4.2|8||||155 mm gun, 24 to 40 km|Titanium keeps it so light that a helicopter can carry it from ship to shore.
v_pdr25|25-pounder|Britain|1940|4.6||2.13|1.65|1.63|6||||88 mm gun, about 12 km|The field gun of the whole Commonwealth. It stands on a round platform to turn quickly.
v_l118|105 mm L118 Light Gun|Britain|1976|6.6||1.78|1.45|1.86|6||||105 mm gun, about 17 km|Commandos flew it by helicopter to the hills round Stanley.
v_m30|122 mm M-30|USSR|1940|5.9||1.98|1.82|2.45|8||||122 mm howitzer, about 12 km|Simple and reliable howitzer that some armies still fire.
v_ml20|152 mm ML-20|USSR|1937|8.1||2.35|2.27|7.3|9||||152 mm gun-howitzer, about 17 km|The first Soviet gun to fire into Germany, in August 1944.
v_m46gun|130 mm M-46|USSR|1954|11.73||2.45|2.55|7.7|8||||130 mm gun, about 27 km|Grown from a naval gun. North Vietnam outranged most American guns with it. China makes it as the Type 59-1.
v_d30|122 mm D-30|USSR|1963|7||4.5|1.7|3.2|7||||122 mm howitzer, about 15 km|Three legs let it turn all the way round.
v_lefh18|10.5 cm leFH 18M|Germany|1942|5.75||1.98|1.8|1.99|6||||105 mm howitzer, about 12 km|Standard field howitzer of the German divisions. Four of them at Brécourt fired on Utah Beach.
v_sfh18|15 cm sFH 18|Germany|1934|7.85||2.23|1.71|5.5|7||||150 mm howitzer, about 13 km|Heavy howitzer of the German divisions.
v_m59|155 mm M1 Long Tom|USA|1941|11||2.5|2.1|13.9|14||||155 mm gun, about 23 km|Long Tom. American coast batteries used it too, and it shot from one island of the Pacific to the next.
v_d20|152 mm D-20|USSR|1955|8.65||2.35|1.95|5.65|10||||152 mm gun-howitzer, about 17 km|Its gun went into the 2S3 as well. China makes it as the Type 66.
v_fh70|155 mm FH70|Britain|1978|9.8||2.2|2.2|9.3|8|16|20||155 mm howitzer, about 24 km|Made by Britain, West Germany and Italy. A small engine moves the gun a short way without its truck. Japan has most of them.
v_fh77|155 mm Haubits 77|Sweden|1979|10.4||2.6|2.2|11.5|6|8|20||155 mm howitzer, about 22 km|Swedish howitzer with its own engine. India fired them in the mountains at Kargil in 1999.
v_c75|75 mm Mle 1897|France|1898|4.45||1.51|1.4|1.54|6||||75 mm gun, about 8 km|The first gun that stood still when it fired. Navies used it against submarines and aircraft too.
v_m56|105 mm M56 pack howitzer|Italy|1957|3.65||1.5|1.55|1.29|7||||105 mm howitzer, about 10 km|Comes apart into twelve loads for mules. Royal Marines used it in Borneo and Argentina in the Falklands.
v_t96|15 cm Type 96|Japan|1937|6.95||2.12|1.75|4.14|8||||149 mm howitzer, about 12 km|Heavy howitzer that shelled Corregidor and Henderson Field. The marines there called one Pistol Pete.
`;
