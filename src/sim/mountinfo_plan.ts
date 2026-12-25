/* Guns, tubes and mines of ships built from plans: ids | nation | year | note. Mounts of the same gun share a row; the name comes from the weapon. ELEV holds limits found in a reference; the rest show only the upper limit used in the game. */
export const PLAN_ARMS = `
uk12_35t|Britain|1895|The first big British gun made for smokeless powder. Only the later ships could load it at any bearing.
uk12_40t|Britain|1897|Armstrong gun made for Japan's first battleships and then for the Royal Navy.
uk6_40 uk6_40c|Britain|1892|Quick-firing gun with a brass case. It made the slow breech-loaders of the 1880s out of date almost at once.
uk47mm|Britain|1886|Small Hotchkiss gun against torpedo boats, often placed in a fighting top.
uk68c|Britain|1846|The heaviest smooth-bore in general use at sea, cast in one piece and fired with solid round shot.
uk110c|Britain|1861|Early Armstrong breech-loader. The loose vent piece could blow out, so the navy went back to loading from the muzzle.
uk14_45o|Britain|1915|Elswick gun designed for Chile. HMS Canada carried ten of them at Jutland and later went to Chile under her first name.
us10_30t us6_30|USA|1889|Among the first modern steel guns built in America, slow to load and fired with brown powder.
us57_45|USA|1886|Six-pounder against torpedo boats, light enough for a man to swing by hand.
ru12_40t|Russia|1895|Main gun of most Russian battleships at Tsushima, made at the Obukhov works in Saint Petersburg.
ru6_45t ru6_45 ru6_45c|Russia|1892|Quick-firing gun to a French Canet design, built in Russia and carried by most of the large ships before 1905.
ru120_50c|Russia|1907|Vickers gun chosen for the armored cruiser Rurik and later set in the sides of the first Russian dreadnoughts.
ru75_50 ru75_50c|Russia|1892|Canet gun against torpedo boats. In 1904 it fired solid shot, which did little harm to a destroyer.
se152_50 se152_50t|Sweden|1912|Bofors gun for coast defense ships, in single or twin turrets.
nl15_50|Netherlands|1926|Bofors gun behind a shield on the big Dutch gunboats built for the East Indies.
uk4_44t|Britain|1916|Three guns on one mounting, each with its own crew. The loaders got in each other's way and the rate never reached the promise.
uk6_50 uk6_50s|Britain|1910|Long and fast-shooting, but heavy to handle. Later British cruisers went back to a shorter gun.
uk6_45t|Britain|1903|Two guns in one small turret. It was cramped, and British cruisers did not have the like again for twenty years.
uk55_50|Britain|1914|First ordered by Greece. Its lighter shell could be loaded quickly for much longer than a 6-inch one.
jp203_40t jp203_40|Japan|1899|Armstrong gun of the armored cruisers that fought in the line at Tsushima.
jp254_45t|Japan|1910|Gun of the side turrets of Satsuma, where 12-inch guns had been wanted.
jp254_40|Japan|1904|Armstrong gun that could rise higher and shoot farther than many 12-inch guns of its day. One stood in the bow of Kasuga.
jp260_35|Germany|1884|Krupp gun on an open mounting at bow and stern of cruisers built abroad for Asian navies.
jp24_35|Germany|1884|Krupp gun on an open mounting in the side sponsons of a French-built cruiser for Japan.
jp320_38|France|1891|A huge Canet gun put in a small cruiser to beat Chinese battleships. In battle it fired only a few rounds.
jp120_40 jp120_40c|Britain|1889|Elswick quick-firing gun. A row of them gave the Japanese cruisers their hail of shells off the Yalu in 1894.
jp240_20c|Germany|1877|Short Krupp breech-loader set in an armored box in the middle of the ship.
cn305_25t|Germany|1884|Krupp guns in two turrets amidships, set one ahead of the other so that both could fire toward the bow.
cn210_35t cn210_35|Germany|1887|Krupp guns of the Chinese cruisers that fought on the Yalu, two forward and one aft.
cn150_35 kr15_35 kr15_35c|Germany|1884|Krupp gun sold to many navies, in turrets, on open pivots or in the ship's side.
kr12_35|Germany|1881|Light Krupp breech-loader for the broadsides of small cruisers and sloops.
ru305_30t ru305_30|Russia|1889|Obukhov gun of the first Black Sea battleships, able to fire about one shot in three minutes.
ru305_20t|Russia|1877|Short gun in the two turrets of Petr Veliky, one of the strongest warships of the 1870s.
ru254_45t|Russia|1897|Lighter main gun that let Peresvet save weight for speed and coal.
ru229_35c ru229_35|Russia|1889|Obukhov gun that gave gunboats and older battleships one heavy shot to each side.
ru203_50t ru203_50c|Russia|1908|Second battery of the last Russian pre-dreadnoughts, in turrets at the corners and behind armor between them.
ru203_45 ru203_45b|Russia|1897|Heavy gun of the cruisers built to hunt British merchant ships on the oceans.
ru102_60t|USSR|1936|Two old destroyer guns in the turret of a river monitor, able to rise far enough to fire at aircraft.
bm14|USSR|1967|Fires its rockets within seconds to sweep a beach before the landing craft reach it.
ru203_35 ru203_35t|Russia|1885|Obukhov gun carried by many Russian cruisers and gunboats of the 1880s.
ru6_35 ru6_35c|Russia|1880|Short gun with separate powder and shell, loaded far more slowly than the Canet gun that followed.
ru120_45|Russia|1892|Canet quick-firing gun, the main battery of light cruisers such as Novik.
ru130_55 ru130_55c|Russia|1913|Main gun of the light cruisers and second battery of the Black Sea dreadnoughts.
ru180_60|USSR|1931|Single gun turret made for one rebuilt cruiser. It fired very far and wore out its barrels very fast.
ru102_60|Russia|1911|The gun that made the Novik type some of the strongest destroyers of their day.
uk16mlt|Britain|1880|An 80-ton gun loaded from the muzzle. The turret turned toward a sloping cover in the deck, where machines pushed the charge in.
uk125mlt uk12mlt|Britain|1873|Rifled gun loaded from the muzzle, worked in a heavy turret turned by steam.
uk12ml|Britain|1871|One gun in a house that did not turn. Inside, the gun was moved round from port to port on a turntable.
uk12mlc uk10mlc uk9mlc uk8mlc uk7mlc|Britain|1866|Rifled muzzle-loader on a sliding carriage, run out through a port in the ship's side by its crew.
uk1625t uk1625|Britain|1887|The heaviest British gun of its day at about 111 tons. The long barrel drooped under its own weight and wore out after few shots.
uk135_30 uk135_30t|Britain|1888|Big breech-loader for brown powder. On open barbettes it stood high above the water and could be worked in a sea.
uk12_25t|Britain|1882|One of the first heavy breech-loaders the Royal Navy accepted after its return to muzzle-loading.
uk10_32t uk10_32|Britain|1892|Gun of the second-class battleships meant for service in the Far East.
uk10_32g|Britain|1881|Elswick gun in a house that did not turn, a heavy blow from a very small ship.
uk92_31 uk92_40|Britain|1889|Bow and stern gun of the big cruisers. The longer pattern stood in a closed turret.
uk75_50|Britain|1905|High-velocity gun of the last British armored cruisers, singly in turrets along the side.
uk8_30|Britain|1885|Medium breech-loader for cruisers and colonial gunboats.
uk6_26 uk6_26c|Britain|1884|Standard medium gun of British cruisers before the quick-firing gun came in.
uk47_40p uk47_40c|Britain|1888|The first large British quick-firing gun. It fired many times faster than the 5-inch gun it replaced.
uk11ml|Britain|1877|The gun sank below the edge of its pit after each shot and was loaded there under cover.
uk9mls|Britain|1866|One heavy gun alone in a turning turret, trained by men at a winch. Turrets like this were the first in the Royal Navy.
uk105sbs uk105sbt|Britain|1864|Smooth-bore that threw a 150-pound round ball from the first turrets of the Royal Navy. It was soon replaced by rifled guns.
uk10mlt uk9mlt uk8mlt uk7mlt|Britain|1865|Muzzle-loading rifles in an early turning turret, whose crew ran the guns in after every shot to load them.
uk9ml uk7ml uk5ml|Britain|1866|Muzzle-loading rifle on a sliding carriage that could be pulled round on rails to fire to either side.
ru229_20t|Russia|1871|Short guns in the turrets of Russian coast defense ships.
uk64ml|Britain|1865|Lighter muzzle-loading rifle on a sliding carriage, for the bow and stern of cruising ships.
uk5_25|Britain|1881|Small breech-loader for corvettes, sloops and gunboats, worked by hand on an open deck.
uk10ml|Britain|1868|Eighteen tons of gun on a sliding carriage, the whole reason for the little flat-iron gunboats that carried one in the bow.
uk20rbl|Britain|1859|Small Armstrong gun loaded from the breech, a boat and deck gun for sloops and gunboats.
uk64c|Britain|1871|Muzzle-loading rifle for the broadsides of cruising ships on distant stations.
uk5_25c|Britain|1881|Small breech-loader for the broadsides of corvettes.
uk18t uk14t|Britain|1877|Tube through the hull below the waterline, out of reach of enemy shells.
jp61fix|Japan|1926|Tubes let into the side of the hull under the upper deck, aimed by turning the ship. Given up for trainable mounts that could not blow up the engine rooms.
uk18s uk21s|Britain|1890|One tube on a turntable on deck, trained by hand.
it533q|Italy|1942|Four tubes on one turntable, two groups to a ship in the fast Capitani Romani cruisers.
jp12_45t|Japan|1926|Twin anti-aircraft gun, trained and raised by power but loaded by hand.
ru450tr ru450t|Russia|1906|Deck tubes on a common turntable, the main weapon of Russian destroyers until larger torpedoes came in.
jp20_50c|Japan|1927|Heavy cruiser gun in the side of a carrier, near the water and seldom of use. Akagi and Kaga still had theirs at Midway.
jpmine|Japan|1933|Moored contact mine with horns, laid over the stern from rails.
ru6_28|Russia|1877|Early Obukhov breech-loader of the clippers and corvettes that cruised in the Pacific.
ru203_22 ru203_22c|Russia|1870|Among the first rifled breech-loaders at sea. The first came from Krupp, and the Obukhov works near St Petersburg soon copied them.
ru6_23 ru6_23c|Russia|1870|The smaller mate of the 8-inch gun in the ironclads and clippers of the 1870s.
ru6_50r|Russia|1910|The end turrets of the big Amur monitors. No other river gunboat of the time carried anything as heavy.
ru120_50r|Russia|1910|A pair of long guns in a low round turret, two of them to each Amur monitor.
ru120_45r|Russia|1908|The Canet gun of the cruisers behind thin plates that keep out rifle fire on a river.
ru305_20|Russia|1875|The heavier gun of the second round ironclad. Two stood side by side in the open ring amidships, each on its own slide, and it took ten minutes to load and lay one.
ru280_20|Russia|1873|One of a pair of guns on separate slides in an open armored ring. The locks of the turntables were weak, and a story grew that the ship spun when she fired.
ru229_20e|Russia|1867|Rifled guns put into the American-pattern turrets of the Russian monitors in place of their first smooth-bores.
de88_76t|Germany|1932|Twin gun on a stabilized mounting, able to follow aircraft while the ship rolled.
ah305_45tr|Austria-Hungary|1912|One of the first triple turrets at sea. It was compact, but the air inside turned foul when the guns fired quickly.
ah305_45t|Austria-Hungary|1910|Skoda gun of the last Austrian battleships with a mixed main battery.
uk4_62|Britain|1960|Automatic gun made by Vickers for two Chilean destroyers and used by no other navy.
dk240_43|Denmark|1908|Bofors gun at bow and stern of a small coast defense ship.
ah240_45t|Austria-Hungary|1910|Second battery in turrets along the side, nearly as heavy as the main guns of older ships.
ah150_50c ah100_50 ah100_50c ah66_50|Austria-Hungary|1910|Skoda gun for the defense of large ships and the main battery of smaller ones.
fr240_50t|France|1911|Six twin turrets of these stood along the sides of each Danton class ship, firing faster than the 305 mm guns.
es280_35|Spain|1893|Gun of the Spanish armored cruisers of 1898, under a light hood on a tall armored ring. Many shells and breeches proved defective in battle.
fr340_42 fr340_42t|France|1890|Slow, very heavy French gun of the 1880s, one to a turret at first and then two.
fr194_45c|France|1911|The last French armored cruisers had this gun at every corner, some of them in the side of the hull.
fr194sbc|France|1849|Smooth-bore for round shot and shell that stood beside the first rifled guns in the oldest ironclads.
fr164_19c|France|1860|Rifled gun that loaded from the muzzle, then from the breech. Gloire, the first armored battleship, carried 36 of them.
fr194_20c fr194_20 fr240_19c fr240_19|France|1870|Breech-loader of cast iron strengthened with steel hoops, the usual gun of French ironclads and cruisers of the 1870s.
fr274_18c fr274_18|France|1870|Heavy breech-loader of the French central battery ships, in ports below and on open platforms above them.
fr240_19t fr274_20t|France|1868|Two breech-loaders in a round turret on a coast defense ship, turned by steam.
fr274_28 fr240_28|France|1885|One heavy gun with a long reach made up most of an armored gunboat.
fr340_21c fr340_21|France|1880|First of the really big French guns. One burst aboard Amiral Duperré in 1888 and killed six men.
fr340_28 fr370_28 fr420_22|France|1887|Giant gun on an open turntable inside a ring of armor, with only a thin hood over the breech. It took several minutes to load.
fr164_28 fr164_28c|France|1881|First steel gun of this size in the French navy, later altered to use brass cases and fire faster.
fr138_21 fr138_21c|France|1870|Common gun of French cruisers and sloops, on open slides along the deck and in broadside ports.
fr138_30 fr138_45o|France|1884|Deck gun behind a light shield for cruisers, the later kind quick-firing and much longer.
fr100_45c fr100_26 fr90_24 fr65_50|France|1885|Light gun of sloops, torpedo gunboats and the first French destroyers.
fr45s fr45d|France|1890|Tubes on a turntable on deck, one or two together, trained by hand.
fr38t fr45t|France|1886|Tube fixed in the hull and laid by turning the ship; many were taken out again as a danger to their own ship.
fr138_30c|France|1885|The light gun of the French ships of the 1880s, a long row of them on each side to wreck the unarmoured parts of an enemy.
fr164_45s fr138_45c|France|1899|Medium guns of the French battleships around 1900, high up in single turrets and lower down behind ports.
it431_27|Italy|1885|Four 100-ton guns stood in the open in the middle of the ship on turntables, and one shot could pierce any armor of the day.
it450mlt|Italy|1880|The heaviest muzzle-loading gun ever put in a ship. It was loaded from below the deck by machinery, about once in ten or fifteen minutes.
fr305_40 fr274_45|France|1894|French battleships of the 1890s carried one big gun fore and aft and one on each beam, each in its own closed turret.
fr305_40t|France|1902|Twin turret with which French battleships went over to four heavy guns fore and aft.
fr194_40 fr194_40t|France|1896|Main gun of the French armored cruisers and second battery of the last battleships with mixed guns.
fr164_45 fr164_45c fr164_45t|France|1896|Common French medium gun, behind shields, in the ship's side and in small turrets.
fr138_45|France|1893|Quick-firing gun in small turrets along the sides of French battleships.
it164c it164|Italy|1862|Cast-iron rifled gun with hoops, the common broadside piece of the Italian fleet at Lissa in 1866.
it220|Italy|1870|Armstrong muzzle-loader that Italy fitted in the 1870s in place of a row of lighter guns.
it229s|Britain|1865|Armstrong muzzle-loader firing a 300-pound shell. Affondatore carried one in each of her two turrets.
it254_40t it254_40|Britain|1893|Armstrong gun of the light Italian battleships and of the first Garibaldi class cruisers.
it305_40|Britain|1903|Armstrong gun in a single turret at each end of a fast battleship, trained and loaded by electric power.
it203_45t|Britain|1906|Twin turrets with this gun stood along the sides of fast Italian battleships.
fr75_65c|France|1911|Gun against torpedo boats set in a port in the ship's side.
it254_45t it190_45t|Italy|1908|Guns of the last Italian armored cruisers, the larger kind fore and aft and the smaller along the sides.
it120_50c it120_50|Britain|1909|Armstrong gun sold widely, in the sides of battleships and on the decks of scouts and destroyers.
uk92_31t|Britain|1883|Twin turret on armoured trunks, worked by water pressure, made for the two Brazilian turret ships.
fr270_34|France|1888|Slow-firing Canet gun on an armoured barbette under a light steel hood.
cn120_45t|France|1890|Small electric twin turret with Armstrong quick-firing guns, fitted in Capitan Prat, the first ship to have such turrets.
it102_45t|Italy|1923|Two 4-inch guns in one mounting behind one shield, first carried by the Curtatone class.
it102_45|Italy|1917|Common gun of Italian destroyers from the First World War, also sent abroad with ships built in Italy.
it76_50|Italy|1911|Light gun for torpedo defense, later set on mountings that could rise against aircraft.
uk4_50c|Britain|1913|Vickers gun along the sides of the small Spanish dreadnoughts.
ar190_52t|Italy|1931|Unusual size chosen by Argentina for two cruisers built in Italy.
no210_44|Britain|1897|Single gun in a small turret at each end of the ship.
nl280_42|Germany|1909|Krupp gun in single turrets, the heaviest of the Dutch coast defense ships.
se120_50 se120_50t|Sweden|1912|Bofors destroyer gun, also bought by Poland and Norway.
de21_45t|Germany|1910|Main gun of Blücher, the last and largest of the German armored cruisers.
de24_40t|Germany|1901|Smaller than the 12-inch guns of other battleships, but quicker to load.
se254_45t|Sweden|1932|Bofors turrets that gave two small Finnish coast defense ships the punch of much larger ones.
se105_50t se105_50|Sweden|1932|Bofors gun of small destroyers and coast defense ships.
us13_35t|USA|1895|Main gun of the battleships of the war with Spain. The early turrets were not balanced, and the ship leaned when they trained to one side.
us12_35 us12_35t|USA|1895|Gun of early American battleships and monitors, which needed minutes between shots when new.
us12_40t|USA|1902|American heavy gun made for smokeless powder, which allowed a longer barrel and a flatter shot.
us10_40t|USA|1906|Main gun of the largest American armored cruisers.
us8_35t us8_35|USA|1886|Second battery of the first battleships and main gun of the early steel cruisers.
us7_45c|USA|1906|Its shell was thought to be the heaviest one man could lift. In practice it was too heavy.
us6_50 us6_50c us6_40 us6_40c|USA|1889|Medium gun of the new steel navy, on open pivots or behind the side plating.
us6_47s|USA|1936|The cruiser gun on an open mounting, carried only by the two gunboats of the Erie class.
us5_40 us5_40c us5_50 us5_50c|USA|1892|Quick-firing gun against torpedo boats and light ships.
us4_40 us4_40c us3_50c|USA|1892|Small quick-firing gun that shared the defense against torpedo craft.
us15dt us11dt|USA|1862|Smooth-bore guns in Ericsson's turning turret. Iron shutters closed the ports while the crew loaded.
us11dc us9dc us11p|USA|1856|Dahlgren's bottle-shaped gun, thickest at the breech where the strain was greatest.
us8rmlc|USA|1876|An old smooth-bore with a rifled tube set inside, a cheap way to a modern gun.
cs7c cs64c|Confederate States|1861|John Mercer Brooke's rifle, a cast-iron gun with bands of wrought iron shrunk on over the breech. The best heavy gun the South made.
us64p|USA|1862|Cast-iron rifle with a wrought-iron band round the breech. Cheap and accurate, but it could burst.
us15z|USA|1888|Three long fixed tubes that threw a dynamite shell with compressed air. The ship herself had to be pointed at the target.
us18tt us18td|USA|1902|Deck tubes on a turntable, turned by hand.
usmk6m|USA|1917|Moored mine with a long copper wire above it. A steel hull touching the wire set it off, so one mine guarded a great depth.
de26pc de240pc de24pc de21pc de17pc de15pc|Germany|1870|Krupp breech-loader on a sliding carriage behind a port in the ship's side. It loaded from the back, years before the British navy went that way for good.
de26_22t|Germany|1876|Two Krupp guns in a round turret turned by steam, the only turrets of the masted German fleet.
de21_19 de17_25 de15_22 ah150_26 ah150_26c de87_24|Germany|1872|Short Krupp breech-loader on a pivot, standing in the open for the crew to walk around.
de21_19t|Germany|1870|Two guns in a turret of Captain Coles's type, turned by a crew working cranks below.
de105_35|Germany|1890|First quick-firing gun of the German cruisers, loaded by hand with a shell of 16 kg. It could throw ten a minute.
de305_22 dk35_25|Germany|1876|A huge short gun that pointed almost straight ahead. The whole ship had to be turned to aim it.
de35_45t|Germany|1917|Made for the battlecruisers of the Mackensen class, which were never finished. Some of the guns went to the army on railway wagons.
de17_40s|Germany|1904|The heaviest shell that men could still load by hand, in a turret for one gun at each corner of the upper deck.
de24_40s|Germany|1902|Main gun of the older German armored ships, here alone in its turret at bow and stern.
de36pc|Germany|1859|Smooth-bore of the wooden screw ships, a row of them to each side.
de50_40|Germany|1892|Light quick-firer against torpedo boats.
ah48pc ah30pc|Austria-Hungary|1860|Smooth-bore gun firing round shot. At Lissa hardly any of them hurt an armored side.
ah15pc|Austria-Hungary|1863|Bronze or iron rifle loaded from behind, with a wedge that closed the breech.
ah305_35|Austria-Hungary|1889|Krupp barrel on an Armstrong carriage, standing in the open above a ring of armor.
ah240_40s ah190_42s ah190_42c ah150_40c|Austria-Hungary|1900|Guns of the last armored cruisers of the monarchy, most of them made by Skoda at Pilsen.
uk11mlt|Britain|1870|Two muzzle-loaders in a round turret, pulled back inside and tipped down to be loaded.
nl28_22t nl28_22|Netherlands|1877|Short Krupp guns in the low turret of a river or harbor monitor.
nl21_35|Netherlands|1890|Krupp gun behind a curved shield on the bow of the small Dutch armored ships.
dk26_35|Denmark|1886|Krupp gun alone in a round turret at bow and stern.
dk150_45|Denmark|1922|Bofors gun with a shield, ten of them in the last big ship the Danish navy had.
se152_53tr|Sweden|1947|Automatic gun that could rise to 70 degrees and fire at aircraft, a rare thing at this size.
se25_42 se24_19t se120_45|Sweden|1897|Guns of the Swedish coast defense ships and monitors, made at Finspong and Bofors.
uk16_45m2|Britain|1942|Never sent to sea. A new gun with a heavier shell than Nelson's, ordered for the Lion class of 1938; a few barrels were made before work stopped.
uk18_45tr|Britain|1925|Never sent to sea. Designed for the N3 battleships of 1921 and dropped with them under the Washington Treaty before a gun was finished.
uk20_42t|Britain|1918|Never built. Fisher wanted it for his battlecruiser Incomparable in 1915; weight, speed and range here are estimates.
us16_50t|USA|1924|Never sent to sea. The Mark 2 gun was made in numbers for the ships of the 1916 program and went to the Army for coast defense when they were scrapped. This was the twin turret of the battlecruisers.
us16_50o|USA|1924|Never sent to sea. Triple turret of the South Dakota class of 1920. The guns survived the ships and ended up guarding the Panama Canal and other coasts.
us18_50tr|USA|1922|A paper turret from the study of 1917 for Senator Tillman. The Navy later built and fired one 18-inch gun, but not this one; range and weights are estimates.
jp46_45t|Japan|1927|Never built. The No. 13 class of 1921 was to have it, and the 46 cm gun came back in a new form fifteen years later. Figures here are borrowed from that later gun.
jp51_45t|Japan|1946|Never sent to sea. Two trial barrels were begun at Kure in 1941 for the battleships that were to follow Yamato. Range is an estimate.
de406_52t|Germany|1944|Never sent to sea. Made for the H class of 1939; when the ships were broken up on the slip the guns went to coast batteries in Norway and near Calais.
de42_45t|Germany|1920|Never built. Meant for the L 20e design of 1918, with a shell of a full tonne.
fr340_45q|France|1916|Never sent to sea. Two pairs of guns side by side in one turret for the Normandie class; the idea came back in Dunkerque and Richelieu.
fr380_45tr|France|1945|A paper turret: the 38 cm gun of Richelieu, three to a turret, for the Alsace class. No drawing of it is known to have survived the war.
it381_40t|Italy|1919|Never sent to sea in a battleship. The guns made for Francesco Caracciolo and her sisters fought from monitors, railway cars and the shore instead.
ru406_45q|Russia|1918|Never made. The Obukhov works had a 16-inch gun under way when the revolution came, and the Navy asked for it in turrets of three or four. This follows the four-gun turret; loading speed and armor are estimates.
ru406_50tr|USSR|1943|Never sent to sea. One B-37 gun in a test mounting outside Leningrad fired on the Germans through the siege. The triple turret was never finished.
ru305_54tr|USSR|1943|Never sent to sea. High-velocity gun for the battlecruiser Kronshtadt; the design was behind schedule when German guns were bought instead.
ru305_61tr|USSR|1955|Never sent to sea. Radar-laid turret for the Stalingrad class. One gun was fired on the proving ground and carried a shell beyond fifty kilometres.
ru152_57t|USSR|1942|Never sent to sea in this form. Twin turret for the Soviet battleships and battlecruisers; the same gun later armed the Sverdlov class in triples.
ru100_56t|USSR|1942|Never sent to sea. Closed and stabilized twin mount for heavy anti-aircraft fire from the battleships of Project 23.
ru37q|USSR|1943|Never sent to sea. Four water-cooled 37 mm guns in a small armored turret, planned for every large Soviet ship of the war years.
nl120_45t|Netherlands|1944|Planned for the Dutch battlecruisers of 1939, close to the high-angle twins of the destroyers of the time. Its exact design was never settled.
`;
export const ELEV: Record<string, [number, number]> = {
  uk16_45m2: [-3, 40], uk18_45tr: [-3, 40], us16_50t: [-4, 40], us16_50o: [-4, 40], de406_52t: [-5, 30], fr380_45tr: [-5, 35], ru406_45q: [-5, 25], ru406_50tr: [-2, 45], ru305_54tr: [-3, 45], ru305_61tr: [-3, 50], ru152_57t: [-5, 45], ru100_56t: [-8, 85],
  us13_35t: [-5, 15], us12_35: [-5, 15], us12_35t: [-3, 15], us12_40t: [-3, 15], us10_40t: [-3, 14], us8_35t: [-4, 13], us8_35: [-5, 20], us7_45c: [-7, 15], us5_50: [-10, 15], us5_50c: [-10, 15], us4_40: [-15, 20], us4_40c: [-15, 20],
  uk12_35t: [-3, 13.5], uk12_40t: [-3, 13.5], uk75_50: [-7.5, 15], ru12_40t: [-5, 15], ru130_55: [-5, 30], ru130_55c: [-5, 30], ru102_60: [-10, 30],
};
