import { PLANES } from '../sim/planedefs.ts';
import type { Badge } from './airmarks.ts';
import type { Paint } from './airframe.ts';
import { camoKind } from './camo.ts';
import type { Camo } from './camo.ts';

/** What another country's aircraft of a type looks like: marking, paint, stripes on the fin. */
export interface Livery { badge: Badge; paint?: Coat; /** markings toned down to greys */ dull?: boolean; /** colours on the fin; `flat` if they lie on top of one another */ flash?: number[]; flat?: boolean }
export interface Coat { top: number; low: number; mid?: number; line?: number; camo?: Camo }
const c = (top: number, low: number, b?: number, third?: number, size = 3.4, pat = 0, part = third === undefined ? 0.46 : 0.42): Coat => (b === undefined ? { top, low } : { top, low, line: -0.3, camo: { b, c: third, pat, size, part } });
/** Paint schemes, given as the colours look rather than as standard numbers. The first is the main colour above, the second the one below. */
const COATS: Record<string, Coat> = {
  // Greys and metal
  grey: { top: 0x89949a, low: 0xa0aaae }, twotone: { top: 0x757f84, low: 0xa3acb0, mid: 0x8f999d, line: -0.3 }, light: { top: 0xa3adb1, low: 0xb3bbbe }, dark: { top: 0x565f65, low: 0x6b757a }, metal: { top: 0xb2b8ba, low: 0xb2b8ba }, gull: { top: 0xa3aaac, low: 0xd8dad6, line: -0.3 }, white: { top: 0xd4d6d2, low: 0xc6cacb }, blue: { top: 0x5a7488, low: 0x9fb2be, line: -0.3 }, sea: { top: 0x3f4a52, low: 0xb4babc, line: -0.2 }, navy: { top: 0x2c3a4e, low: 0x2c3a4e },
  greys: c(0x99a4a8, 0xa9b4b8, 0x7a868c), blues: c(0x7d95a6, 0x9db2be, 0x5a7890, undefined, 4), aegean: c(0x5c7284, 0xaab4b9, 0x8a98a1, undefined, 4), pixel: c(0x9ca6aa, 0xa6b2b8, 0x6f7c83, 0x525f67, 1.3, 1), splinterblue: c(0x9aaebb, 0xa6b6c0, 0x5f8098, 0x3f5c76, 2.6, 1),
  // Desert
  israel: c(0xc6ab80, 0xa9b9c6, 0x8a6848, 0x8c996d, 4), asia: c(0xae8a5c, 0xbfc5c6, 0x67462f, 0x4b5d40, 4), nile: c(0xc7ab7c, 0xa3b6c2, 0x6b7350, 0x55574f, 4), sand: c(0xc5a87c, 0xa9bac4, 0x8a6a48, undefined, 4), sandgreen: c(0xc3a374, 0xa3b7c4, 0x5f6b43, undefined, 3.6), sandplain: { top: 0xc7ab7e, low: 0xa9b9c2, line: -0.3 }, tornado: c(0xba9d70, 0xb29a72, 0x765940, 0x4d5b41, 4), western: c(0x7a6548, 0x9fbccb, 0xb49a68, undefined, 3.4),
  // Woods and fields
  seasia: c(0x46533a, 0xb8bebe, 0x5f6c48, 0xa1855e, 4), euro: c(0x4b5742, 0x4b5742, 0x353d32, 0x4c5355, 3.6), nato62: c(0x51585b, 0xa7adae, 0x4d4c3b, undefined, 3.2), nato83: c(0x58665a, 0x6d777a, 0x3d4338, 0x586164, 3.2), raf: c(0x4a5442, 0xa6adae, 0x50585b, undefined, 3.4), rafwrap: c(0x4a5442, 0x4a5442, 0x50585b, undefined, 3.4), day: c(0x4a5338, 0x9aaab4, 0x6b5237, undefined, 3), ocean: c(0x4e5751, 0x97a2a7, 0x5b6467, undefined, 3), finn: c(0x44523c, 0xa7b0b3, 0x25292a, undefined, 3), finnold: c(0x4b553b, 0x9fb0ba, 0x24282a, undefined, 2.6), warsaw: c(0x5b6644, 0x9db3bf, 0x6e573c, 0x3f4b3a, 3), jungle: c(0x47553c, 0x9fafb5, 0x66714b, undefined, 3), brazil: c(0x4b5a42, 0xa0a6a8, 0x545c5f, undefined, 3), africa: c(0x565a3f, 0xa0a7a8, 0x86694a, undefined, 3.4), japan: c(0x4a5a40, 0xabb1b1, 0x66734b, 0xa0835b, 3.4), hungary: c(0x8c8362, 0xa3b3bb, 0x56644a, 0x6d7472, 3.4), andes: c(0xb09467, 0xa6b2b6, 0x5d6643, 0x6f5438, 3.6), olive: { top: 0x565b42, low: 0x99a1a2, line: -0.3 }, green: { top: 0x47513b, low: 0x47513b }, sweden: { top: 0x4a5642, low: 0x8f9aa0, line: -0.3 }, axis: c(0x5a6266, 0x9fb0ba, 0x474d49, undefined, 2.4, 1), red41: c(0x4c5a3c, 0x9ab2c4, 0x2c322b, undefined, 2.8),
  redwhite: { top: 0xd2d4cf, low: 0xa8262a, line: -0.1 }, rescue: { top: 0xb03a2a, low: 0xd2d4cf, line: 0.1 }, yellow: { top: 0xcfa92e, low: 0xcfa92e },
};
const R = 0xa8262a, W = 0xe2e2dc, B = 0x2f4c86, K = 0x202833, G = 0x2f6b3f, Y = 0xd3b23a, O = 0xd9822f;
/** Stripes on the fin, first colour in front, or on top where the flag is laid flat. */
const FLASH: Partial<Record<Badge, [number[], boolean?]>> = { raflow: [[0xb06a6e, 0x7d8fb0]], sea: [[R, W, B]], rafc: [[R, W, B]], aero: [[B, W, R]], belgium: [[K, Y, R]], portugal: [[G, R]], greece: [[B, W, B]], egypt: [[R, W, K], true], syria: [[R, W, K], true], iraq: [[R, W, K], true], iran: [[G, W, R], true], jordan: [[K, W, G], true], uae: [[G, W, K], true], kuwait: [[G, W, R], true], oman: [[W, R, G], true], qatar: [[W, 0x6b1f35]], bahrain: [[W, R]], pakistan: [[W, 0x17502f]], india: [[O, W, G]], bangladesh: [[0x17502f, R]], libya: [[0x1f7a3c]], morocco: [[R, G, R], true], algeria: [[G, W]], indonesia: [[R, W], true], thailand: [[R, W, 0x23407f, W, R], true], singapore: [[R, W], true], malaysia: [[0x23407f, Y]], vietnam: [[R]], saudi: [[0x1f5f38]], venezuela: [[Y, B, R], true], ecuador: [[Y, B, R], true], chile: [[B]], bolivia: [[R, Y, G], true], uruguay: [[W, B], true], mexico: [[G, W, R]], romania: [[B, Y, R]], ukraine: [[B, Y], true], turkey: [[R]], canada: [[R, W, R]], cuba: [[B, W, B], true], skorea: undefined };
const NAME: Partial<Record<Badge, string>> = { raflow: 'Britain', sea: 'Britain', rafc: 'Britain', raf: 'Britain', aero: 'France', francew: 'France', iron: 'Germany', cross: 'Germany', italy: 'Italy', fasci: 'Italy', sunw: 'Japan', sun: 'Japan', red: 'USSR', russia: 'Russia', star42: 'USA', star: 'USA', usaf: 'USA', lowvis: 'USA', china: 'China', dutch: 'Netherlands', canada: 'Canada', anzac: 'Australia', india: 'India', greece: 'Greece', sweden: 'Sweden', norway: 'Norway', denmark: 'Denmark', spain: 'Spain', turkey: 'Turkey', brazil: 'Brazil', argentina: 'Argentina', colombia: 'Colombia', peru: 'Peru', yugo: 'Yugoslavia', israel: 'Israel', nigeria: 'Nigeria', saudi: 'Saudi Arabia', iraq: 'Iraq', poland: 'Poland', romania: 'Romania', belgium: 'Belgium', portugal: 'Portugal', swiss: 'Switzerland', finland: 'Finland', austria: 'Austria', czech: 'Czech Republic', slovakia: 'Slovakia', hungary: 'Hungary', bulgaria: 'Bulgaria', egypt: 'Egypt', syria: 'Syria', iran: 'Iran', jordan: 'Jordan', uae: 'United Arab Emirates', kuwait: 'Kuwait', oman: 'Oman', qatar: 'Qatar', bahrain: 'Bahrain', lebanon: 'Lebanon', pakistan: 'Pakistan', bangladesh: 'Bangladesh', vietnam: 'Vietnam', nkorea: 'North Korea', skorea: 'South Korea', taiwan: 'Taiwan', thailand: 'Thailand', indonesia: 'Indonesia', malaysia: 'Malaysia', singapore: 'Singapore', philippines: 'Philippines', safrica: 'South Africa', libya: 'Libya', algeria: 'Algeria', morocco: 'Morocco', tunisia: 'Tunisia', chile: 'Chile', venezuela: 'Venezuela', ecuador: 'Ecuador', bolivia: 'Bolivia', uruguay: 'Uruguay', cuba: 'Cuba', mexico: 'Mexico', ukraine: 'Ukraine', serbia: 'Serbia', croatia: 'Croatia', angola: 'Angola', ethiopia: 'Ethiopia', sudan: 'Sudan', kazakhstan: 'Kazakhstan', belarus: 'Belarus', srilanka: 'Sri Lanka', myanmar: 'Myanmar', yemen: 'Yemen', huncross: 'Hungary', ddr: 'East Germany', svietnam: 'South Vietnam', ussr: 'USSR' };
/** More than one livery under the same marking, or a country without a marking of its own here: what follows the dash in the key. */
const ALSO: Record<string, string> = { nz: 'New Zealand', roc: 'China (Nationalist)', flag: 'Finland', navy: ', navy', old: ', earlier paint', new: ', later paint', late: ', later paint', marines: ', marines', rescue: ', rescue', desert: ', desert paint', tests: ', on trial', home: ', home paint', raf: ', Royal Air Force', rn: ', Royal Navy' };

/** type: then for each user `key paint years`; a paint of `-` keeps the aircraft's own colours, a `~` before the paint tones the markings down to grey. */
const USERS = `
f14: iran asia 1976-
f15: israel ~- 1976-; saudi - 1981-; sunw light 1981-
f15a: israel light 1976-
f15d: israel ~- 1979-; saudi - 1981-; sunw light 1981-
f15e: israel israel 1998-; saudi ~- 1995-; skorea ~dark 2005-; singapore ~dark 2009-; qatar ~dark 2021-
f15ex: israel israel 2029 on order; indonesia dark on order
f16: israel israel 1987-; egypt twotone 1986-; greece aegean 1989-; turkey twotone 1987-; skorea ~twotone 1986-; singapore twotone 1998-; pakistan twotone 1983-; taiwan twotone 1997-; poland ~twotone 2006-; uae twotone 2004-; chile twotone 2006-; oman twotone 2005-; iraq twotone 2014-2020s; jordan twotone 1997-; bahrain twotone 1990-; thailand twotone 1988-; indonesia blues 1989-; morocco twotone 2011-; venezuela seasia 1983-; portugal ~twotone 1994-; romania ~twotone 2016-
f16a: dutch twotone 1979-2024; belgium twotone 1979-; denmark ~grey 1980-; norway grey 1980-2022; israel israel 1980-; egypt twotone 1982-; pakistan twotone 1983-; venezuela seasia 1983-; portugal ~twotone 1994-; jordan twotone 1997-; taiwan twotone 1997-; thailand twotone 1988-; singapore twotone 1988-2005; indonesia blues 1989-; italy twotone 2003-2012; ukraine twotone 2024-
f16d: israel israel 1987-; greece aegean 1989-; singapore twotone 1998-; turkey twotone 1987-; egypt twotone 1986-; uae twotone 2004-
f16v: taiwan twotone 2018-; bahrain twotone 2023-; greece aegean 2022-; slovakia ~twotone 2024-; bulgaria ~twotone 2025-
f35a: israel - 2016-; sunw ~- 2017-; raflow ~- tests; norway ~- 2017-; italy ~- 2016-; dutch ~- 2019-; anzac ~- 2018-; skorea ~- 2019-; denmark ~- 2021-; belgium ~- 2023-; poland ~- 2024-
f35b: raflow ~- 2013-; italy ~- 2018-; sunw ~- 2024-
f4: raflow greys 1984-1991 F-4J(UK)
f4e: israel israel 1969-2004; iran asia 1971-; turkey seasia 1974-; greece aegean 1974-2017; greece-old seasia 1974-1990s; egypt - 1979-2020; skorea seasia 1969-; sunw gull 1971-2008; sunw-new greys 1985-2021; anzac seasia 1970-1973; iron nato62 1973-1980s F-4F; iron-new greys 1990s-2013 F-4F
f4c: spain seasia 1971-1989
rf4c: spain seasia 1978-2002; skorea seasia 1989-2014
f5e: iran asia 1974-; swiss light 1978-; taiwan greys 1974-; skorea ~twotone 1974-; singapore ~greys 1979-2015; thailand seasia 1976-; brazil brazil 1975-; chile greys 1976-; mexico seasia 1982-; jordan greys 1975-; saudi sand 1974-; tunisia sand 1984-; morocco sand 1981-; malaysia seasia 1975-2015; indonesia seasia 1980-; philippines - tests; austria light 2004-2008
f5a: greece seasia 1965-2002; turkey seasia 1965-; norway seasia 1966-2000; canada nato83 1968-1995; dutch seasia 1969-1991; spain nato83 1970-; iran asia 1965-; skorea seasia 1965-; venezuela seasia 1972-; philippines seasia 1965-2005; taiwan seasia 1965-
f86: iron metal 1957-1966; sunw metal 1955-1982; skorea metal 1955-; taiwan metal 1954-; spain metal 1955-1972; pakistan metal 1956-1980; norway metal 1957-1967; canada raf 1950-1968; rafc raf 1953-1956; italy raf 1956-1965; turkey metal 1954-; greece metal 1954-; yugo metal 1956-1971; safrica metal 1950-1953; argentina metal 1960-1986; philippines metal 1957-; thailand metal 1960-; anzac metal 1954-1971; peru metal 1955-; venezuela metal 1955-
f84f: aero nato62 1955-1966; iron nato62 1956-1967; italy nato62 1956-1974; belgium nato62 1955-1971; dutch nato62 1955-1970; greece seasia 1957-1983; turkey metal 1958-
f84g: aero metal 1951-1956; italy metal 1952-1957; belgium metal 1951-1957; dutch metal 1952-1957; norway metal 1951-1960; denmark metal 1951-1961; greece metal 1952-1960; turkey metal 1952-1966; yugo metal 1953-1974; portugal metal 1953-1974; taiwan metal 1953-; iran metal 1957-; thailand metal 1956-
f80: brazil metal 1958-1973; chile metal 1958-; colombia metal 1954-; ecuador metal 1957-; peru metal 1958-
f100: aero nato62 1958-1978; denmark olive 1959-1982; turkey seasia 1958-1982; taiwan seasia 1958-1984
f101: canada metal 1961-1984
f102: greece seasia 1969-1977; turkey seasia 1968-1979
f104: canada nato83 1962-1987; italy nato62 1963-; belgium nato62 1963-1983; dutch nato62 1962-1984; denmark olive 1964-1986; norway grey 1963-1983; greece seasia 1964-1993; turkey seasia 1963-1995; sunw metal 1962-1986; taiwan seasia 1960-1998; spain metal 1965-1972; iron-new nato83 1983-1991
f104c: jordan metal 1967-1977; pakistan metal 1961-1972; taiwan metal 1960-
f104s: turkey greys 1974-1995
a4: israel israel 1967-2015; anzac ocean 1967-1984; anzac-nz jungle 1970-2001; singapore jungle 1974-2005; kuwait sand 1977-1991; brazil greys 1998-; indonesia seasia 1980-2004; malaysia seasia 1985-1999; argentina greys 1997-
a7: greece seasia 1975-2014; portugal seasia 1981-1999; thailand gull 1995-2007
fa18: canada - 1982-; anzac - 1985-2021; spain - 1986-
fa18c: finland - 1995-; swiss - 1996-; kuwait - 1992-
fa18d: malaysia dark 1997-; finland - 1995-; swiss - 1996-; kuwait - 1992-
fa18f: anzac - 2010-; kuwait - 2021-
fa18e: kuwait - 2021-
ea18g: anzac - 2017-
f111: anzac - 1973-2010
f8: aero gull 1964-1999; philippines gull 1977-1991
av8b: spain - 1987-; italy - 1991-
p3: anzac - 1978-2023; sunw gull 1981-; dutch - 1982-2005; norway - 1969-2023; canada - 1980- CP-140 Aurora; spain - 1973-2022; portugal - 1988-; greece - 1996-; iran gull 1975-; pakistan - 1996-; skorea - 1995-; taiwan - 2013-; thailand - 1995-2014; brazil - 2010-; argentina - 1997-; chile - 1993-; iron - 2006-; anzac-nz - 1966-2023
p8: raflow - 2019-; anzac - 2016-; india - 2013-; norway - 2021-; skorea - 2024-; anzac-nz - 2022-; iron - 2025-
p2: anzac - 1951-1977; sunw - 1956-; dutch - 1953-1982; aero - 1953-1983; rafc sea 1952-1957; canada - 1955-1968; argentina - 1958-1982; brazil - 1958-1976; portugal - 1960-1977
p5: aero - 1959-1964; uruguay - 1956-
c130: raflow sandplain 1967-2023; anzac ~grey 1958-; israel israel 1971-; iran asia 1965-; egypt sand 1976-; turkey ~grey 1964-; greece seasia 1975-; saudi sand 1965-; pakistan seasia 1962-; india ~grey 2011-; canada seasia 1960-; italy ~grey 1972-; belgium ~grey 1972-2021; norway ~grey 1969-; denmark ~grey 1975-; portugal seasia 1977-; spain ~grey 1973-2020; sweden sweden 1965-; brazil brazil 1964-2023; chile seasia 1972-; argentina seasia 1968-; peru seasia 1970-; safrica africa 1963-; sunw blue 1984-; taiwan seasia 1986-; indonesia seasia 1960-; malaysia seasia 1966-; singapore seasia 1977-; philippines ~grey 1973-; thailand ~grey 1980-; jordan sand 1972-; algeria sandgreen 1981-; libya sand 1970-; poland ~grey 2009-; austria ~grey 2003-; anzac-nz ~grey 1965-
kc135: aero ~grey 1964-2025; turkey ~grey 1995-; singapore ~grey 1999-2019; chile ~grey 2010-
e3: raflow - 1991-2021; aero - 1991-; saudi - 1986-; belgium - 1982- NATO force
e2: israel - 1978-1994; egypt - 1987-; sunw - 1987-; singapore - 1987-2010; taiwan - 1995-; aero - 1998-
e2d: sunw - 2019-; aero - 2028 on order; taiwan - on order
c47: rafc day 1942-1970; red red41 1942-; anzac green 1943-; canada green 1943-1989; aero metal 1945-; india olive 1946-; safrica africa 1943-; israel israel 1948-2001; finland metal 1942-1984; sweden metal 1949-1982; norway metal 1945-1974; greece metal 1947-2008; turkey metal 1948-; argentina metal 1946-; brazil metal 1944-; china-roc green 1942-; taiwan metal 1949-; thailand metal 1947-; colombia olive 1944-
c46: china-roc green 1943-; sunw metal 1955-1978; skorea metal 1955-1978; israel sandplain 1948
c54: aero metal 1945-; skorea metal 1966-; spain metal 1959-; argentina metal 1946-
c17: raflow ~- 2001-; anzac ~- 2006-; canada ~- 2007-; india ~- 2013-; qatar ~- 2009-; uae ~- 2011-; kuwait ~- 2014-
c119: belgium metal 1952-1973; italy metal 1953-1979; canada metal 1952-1965; india metal 1954-1986; norway metal 1956-1969; taiwan olive 1958-1997; brazil metal 1962-1975; morocco metal 1962-
kc46: sunw light 2021-; israel ~grey 2026-
kc10: dutch ~grey 1995-2021
ov10: iron yellow 1970-1990; thailand seasia 1971-2004; venezuela jungle 1973-2012; indonesia jungle 1976-2015; philippines ~grey 1991-; colombia ~grey 1991-2015; morocco sand 1981-
ov1: israel israel 1976-; argentina olive 1993-2015
s2: sunw - 1957-1984; dutch sea 1960-1975; italy gull 1957-1978; canada - 1957-1990; anzac gull 1967-1984; brazil gull 1961-1996; turkey gull 1971-1994; taiwan gull 1967-2017; skorea gull 1976-2001; thailand gull 1966-; peru gull 1976-1989; uruguay gull 1965-
a1: aero metal 1960-1979; sea sea 1951-1960; svietnam seasia 1960-1975
a1e: aero metal 1960-1979
b57: pakistan greys 1959-1985
b26: rafc western 1942-1945; francew metal 1943-1947; safrica western 1943-1945
b25: rafc olive 1942-1945; red olive 1942-1950; dutch olive 1942-1950; china-roc olive 1942-; brazil olive 1944-; anzac olive 1944-1946; canada metal 1944-1963; indonesia olive 1950-; venezuela metal 1947-; francew olive 1944-
a20: rafc day 1941-1945; red red41 1942-1948; francew day 1940-1945; safrica western 1942-; anzac day 1942-1944
a26: aero metal 1951-1967; brazil metal 1957-1976; cuba metal 1956-; indonesia metal 1959-; chile metal 1954-; taiwan metal 1954-; colombia metal 1954-; peru metal 1954-
b24: rafc western 1942-1946; anzac olive 1944-1948; india western 1948-1968; canada olive 1943-; safrica western 1944-1945
b17: rafc sea 1942-1945; israel olive 1948-1958
b29: rafc metal 1950-1954 Washington
b10: china-roc olive 1937-; dutch olive 1937-1942; argentina metal 1938-; turkey olive 1937-; thailand metal 1937-
p51: rafc ocean 1942-1947; anzac metal 1944-1960; canada metal 1944-1956; china-roc olive 1944-; taiwan metal 1949-1954; sweden metal 1945-1954; swiss metal 1945-1958; israel israel 1948-1961; skorea metal 1950-1954; italy metal 1948-1958; francew metal 1945-1950; dutch metal 1945-1950; indonesia metal 1949-; philippines metal 1945-1959; safrica metal 1944-1952; anzac-nz metal 1945-1957; uruguay metal 1950-1960; cuba metal 1958-1961; bolivia metal 1954-1977
p47: rafc jungle 1944-1946; francew olive 1944-1960; brazil olive 1944-1957; red olive 1944-; italy metal 1950-1953; turkey metal 1948-1954; iran metal 1948-; china-roc metal 1948-; taiwan metal 1949-1957; portugal metal 1952-1956; yugo metal 1952-1961; mexico olive 1945-; colombia metal 1947-; peru metal 1947-; chile metal 1947-; venezuela metal 1947-
p38: francew metal 1943-1945; italy metal 1944-1949; china-roc metal 1944-
p40: rafc western 1941-1945; anzac jungle 1942-1945; china-roc day 1941-1945; red red41 1941-1945; safrica western 1941-1945; canada day 1941-1946; dutch olive 1942-1946; anzac-nz jungle 1942-1946; francew western 1942-1943; turkey western 1941-1949; brazil olive 1942-1954; finland finnold 1943-1945
p39: red olive 1942-1949; francew olive 1943-1946; italy olive 1944-1951; rafc day 1941; portugal olive 1942-1946
p36: francew day 1939-1945; finland finnold 1941-1948; rafc day 1941-1945 Mohawk; dutch olive 1940-1942; norway metal 1940-1945; china-roc olive 1938-; thailand metal 1938-; argentina metal 1938-1954; india day 1941-1942
p35: sweden olive 1940-1946
p26: china-roc olive 1934-1937; philippines olive 1941-1942
hellcat: sea sea 1943-1946; aero navy 1950-1960; uruguay navy 1952-1961
corsair: sea ocean 1943-1946; anzac-nz navy 1944-1949; aero navy 1952-1964; argentina navy 1956-1966
f4u4: argentina navy 1956-1966
avenger: sea ocean 1943-1955; canada navy 1950-1960; dutch navy 1953-1961; aero navy 1951-1965; sunw navy 1954-1960; brazil sea 1956-; anzac-nz navy 1943-1960
wildcat: sea ocean 1940-1945 Martlet
fm2: sea ocean 1944-1945 Wildcat VI
dauntless: francew navy 1944-1949; anzac-nz ocean 1943-1944; chile olive 1945-; mexico olive 1944-
helldiver: aero navy 1949-1954; italy metal 1950-1959; greece olive 1949-1953; portugal navy 1950-1956; thailand navy 1951-1955
bearcat: aero navy 1951-1956; thailand navy 1951-1963
buffalo: finland finnold 1940-1948; rafc jungle 1941-1942; dutch olive 1941-1942
vindicator: francew day 1939-1940 V-156F; sea ocean 1941-1944 Chesapeake
kingfisher: sea ocean 1942-1944; anzac - 1942-1953; chile - 1942-; uruguay - 1942-; cuba - 1943-1959
catalina: rafc sea 1941-1945; anzac navy 1941-1950; canada white 1941-1962; dutch navy 1941-1957; red navy 1943-1955; norway white 1942-1961; sweden metal 1947-1966; denmark white 1947-1970; aero navy 1943-1964; brazil navy 1943-1982; chile navy 1943-; argentina white 1946-1971; israel white 1951; indonesia navy 1950-; anzac-nz sea 1943-1953
liberator: rafc white 1941-1947
mariner: rafc white 1943; anzac navy 1944-1946; dutch navy 1955-1960; uruguay navy 1956-1964
ventura: rafc sea 1942-1945; anzac olive 1943-1946; canada sea 1942-1954; safrica sea 1943-1960; anzac-nz navy 1943-1948; brazil olive 1944-; portugal navy 1953-1960
goose: rafc sea 1942-1945; canada metal 1938-1956; peru metal 1938-; argentina metal 1946-
sh3: canada grey 1963-2018; italy - 1969-2013; sunw - 1964-2006; spain - 1966-2022; brazil white 1970-2012; anzac - 1975-2023; argentina - 1972-; iran olive 1970s-; peru - 1978-
sh60: sunw - 1991-; spain - 1988-; greece - 1995-; taiwan - 1990-; anzac - 1988-2017; turkey - 2002-; thailand - 1997-; skorea ~navy 1990-
mh60r: anzac - 2013-; denmark - 2016-; saudi - 2018-; india - 2021-; greece - 2024-; skorea - 2024-
mh60s: thailand - 2011-
sh2: anzac-nz - 1997-2016; egypt - 1998-; poland - 2002-; pakistan - 1989-
sh34: aero olive 1956-1980; iron ocean 1957-1974; italy sea 1957-; dutch sea 1960-1972; sunw - 1957-; spain white 1959-; belgium sea 1961-1986; israel sandplain 1958-1969; chile - 1960-
uh1h: iron olive 1968-2021; sunw green 1963-2024; anzac green 1962-2007; anzac-nz green 1966-2015; spain olive 1966-2020s; greece olive 1969-; turkey olive 1966-; italy green 1964-; taiwan green 1970-2019; skorea green 1968-2020; philippines green 1969-; thailand green 1968-; brazil brazil 1967-2018; argentina olive 1969-; chile green 1967-; colombia green 1963-; peru green 1965-; israel sandplain 1968-1975; norway olive 1963-1990; canada olive 1968-1995; pakistan olive 1973-; jordan sand 1973-; tunisia sand 1975-
uh1n: canada olive 1971-1996; colombia green 1981-; philippines green 1983-; thailand green 1976-
ah1w: turkey green 1990-; taiwan green 1993-
ah1z: bahrain sandplain 2022-; czech ~grey 2023-
ah1j: iran sand 1974-
ah64: israel olive 1990-; egypt sand 1995-; greece olive 1995-; uae sand 1993-; saudi sand 1993-; dutch olive 1996-; raflow green 2004-; sunw green 2006-; singapore green 2002-; kuwait sand 2006-; taiwan green 2013-; skorea green 2016-; india green 2019-; indonesia green 2017-; qatar sand 2019-
ch46: sweden sweden 1963-2011; sunw green 1966-2023; canada olive 1963-2004; saudi sand 1977-
ch47: raflow green 1981-; dutch green 1995-; spain green 1973-; italy green 1973-; greece olive 1982-; turkey olive 2016-; iran sand 1972-; egypt sand 1980-; sunw green 1986-; skorea green 1988-; taiwan green 1985-; singapore green 1996-; anzac green 1974-; canada green 2008-; morocco sand 1979-; libya sand 1976-; thailand green 1972-; india green 2019-; uae sandplain 2003-
ch53d: israel sandplain 1969-; iron nato83 1972-; iran olive 1975-; austria green 1970-1981; mexico white 2005-2013
ch53k: israel sandplain on order
mv22: sunw - 2020-
oh58d: taiwan green 1993-; croatia green 2016-; tunisia sand 2017-; greece green 2019-
rq4: sunw - 2022-; skorea - 2019-; italy - 2019- NATO force
mq9: raflow - 2007-2025; italy - 2011-; aero - 2013-; spain - 2019-; dutch - 2022-; india - 2020-; poland - 2022-; belgium - 2025-; sunw - 2024-; greece - on order
u2: taiwan navy 1961-1974
hu16: sunw white 1961-1976; norway white 1961-1969; iron white 1958-1971; italy white 1958-1979; spain white 1954-; greece white 1969-; canada white 1960-1970; chile white 1958-; peru white 1963-; brazil white 1958-1980; argentina white 1960-; taiwan white 1959-; indonesia white 1957-; thailand white 1968-; philippines white 1955-
hup: aero navy 1953-1965; canada white 1954-1964
widgeon: rafc sea 1943-1945; brazil metal 1942-; portugal navy 1942-; uruguay metal 1943-
f9f: argentina navy 1957-1969
f9f8: argentina navy 1962-1971
f2h: canada sea 1955-1962
mig15: china metal 1950-; nkorea metal 1950-; poland metal 1951-; czech metal 1951-1983; hungary metal 1951-1975; romania metal 1952-; bulgaria metal 1951-; egypt metal 1955-; iraq metal 1958-; syria metal 1955-; finland metal 1962-1977; ddr metal 1953-; cuba metal 1961-; vietnam metal 1964-; indonesia metal 1958-; pakistan metal 1966-; algeria metal 1962-
mig17: vietnam jungle 1964-1990; vietnam-old metal 1964-1967; china metal 1956-; egypt nile 1956-1980s; syria sandgreen 1957-; nkorea metal 1956-; iraq metal 1958-; poland metal 1955-1990s; ddr metal 1957-1985; hungary metal 1956-1974; romania metal 1955-; bulgaria metal 1955-; czech metal 1955-; cuba metal 1964-; indonesia metal 1960-; algeria metal 1964-; morocco metal 1961-; nigeria jungle 1967-
mig19: china metal 1958-2010; pakistan metal 1965-2002; egypt metal 1961-; iraq metal 1960-; vietnam metal 1969-; nkorea metal 1960-; czech metal 1958-1972; poland metal 1957-1974; ddr metal 1959-1968; bulgaria metal 1957-1978; romania metal 1958-1972; hungary metal 1959-1974; cuba metal 1961-1968; indonesia metal 1961-; bangladesh metal 1975-; iran sandplain 1980s-; sudan sandgreen 1981-
mig21: vietnam metal 1966-; egypt nile 1962-2010s; india greys 1964-2025; india-old metal 1964-1980s; poland warsaw 1961-2003; finland finn 1963-1998; finland-old metal 1963-1978; syria sandgreen 1962-; iraq sandgreen 1962-2003; ddr warsaw 1961-1990; iron metal 1990-1993; czech warsaw 1962-2005; hungary warsaw 1961-2000; romania warsaw 1962-2023; bulgaria warsaw 1963-2015; yugo light 1962-1992; serbia light 1992-2020; croatia greys 1992-2024; cuba warsaw 1963-; nkorea metal 1967-; algeria sandgreen 1965-; libya sandgreen 1975-; angola jungle 1976-; ethiopia sandgreen 1977-; sudan sandgreen 1970-; yemen sandgreen 1980-; nigeria jungle 1975-; indonesia metal 1962-1970; bangladesh metal 1973-; srilanka greys 1991-; slovakia warsaw 1993-2003
mig21f13: finland metal 1963-1986; egypt metal 1962-; china metal 1961-; cuba metal 1962-; czech metal 1962-; india metal 1963-; indonesia metal 1961-1970; iraq metal 1963-; ddr metal 1962-; poland metal 1961-1973; romania metal 1962-; syria metal 1962-; hungary metal 1961-; vietnam metal 1966-
mig21pf: vietnam metal 1966-; india metal 1965-; egypt metal 1964-; iraq metal 1966-; ddr metal 1964-; hungary metal 1964-; poland metal 1964-; romania metal 1965-; bulgaria metal 1965-; cuba metal 1964-; nkorea metal 1967-; indonesia metal 1965-; syria nile 1967-; yugo metal 1967-; czech metal 1964-
mig23: syria sandgreen 1974-; iraq sandgreen 1974-2003; libya sandgreen 1975-; india greys 1982-2007; cuba warsaw 1978-; bulgaria warsaw 1976-2004; czech warsaw 1978-1994; hungary warsaw 1979-1997; poland warsaw 1979-1999; romania warsaw 1979-2001; ddr warsaw 1978-1990; egypt nile 1974-1980; algeria sandgreen 1979-; angola jungle 1985-; ethiopia sandgreen 1978-; nkorea light 1985-; sudan sandgreen 1987-; belarus warsaw 1992-; ukraine warsaw 1992-; srilanka greys 2000-
mig23ms: libya sandgreen 1974-; syria sandgreen 1974-; iraq sandgreen 1974-; egypt nile 1974-1980
mig27: india greys 1985-2019; srilanka jungle 2000-; kazakhstan warsaw 1992-; ukraine warsaw 1992-
mig25: syria - 1979-; iraq sandplain 1980-2003; libya sandplain 1979-; algeria - 1979-2022; ukraine - 1992-
mig25r: india - 1981-2006; syria - 1982-; iraq sandplain 1982-; libya sandplain 1980-; algeria - 1983-; bulgaria - 1982-1991
mig29: poland greys 1989-; ddr - 1988-1990; iron greys 1990-2004; india greys 1987-; hungary hungary 1993-2010; czech - 1989-1995; slovakia - 1993-2022; slovakia-new pixel 2008-2022; bulgaria - 1989-; romania - 1989-2003; yugo greys 1987-1992; serbia greys 1992-; syria sandgreen 1987-; iraq sandgreen 1987-2003; iran blues 1990-; cuba - 1989-; nkorea - 1988-; malaysia greys 1995-2017; ukraine pixel 1992-; ukraine-old - 1992-2010; bangladesh light 1999-; algeria sandgreen 1999-; peru andes 1997-; myanmar greys 2001-; sudan sandgreen 2004-; yemen sandgreen 2002-; belarus greys 1992-; kazakhstan blues 1995-
mig29smt: yemen sandgreen 2004-; algeria greys 2006-2008
mig29k: india greys 2010-
mig29kub: india greys 2010-
mig31: kazakhstan - 1992-
mig35: egypt sandplain 2017-
su27: china blues 1992-; ukraine splinterblue 1992-; ukraine-new pixel 2010-; vietnam blues 1995-; indonesia blues 2003-; ethiopia blues 1998-; angola blues 2000-; kazakhstan blues 1996-; belarus blues 1992-2012
su27ub: china blues 1992-; ukraine splinterblue 1992-; vietnam blues 1995-; ethiopia blues 1998-; indonesia blues 2003-; kazakhstan blues 1996-
su30sm: india greys 2002- Su-30MKI; algeria sand 2007- Su-30MKA; malaysia dark 2007- Su-30MKM; kazakhstan blues 2015-; belarus blues 2019-; myanmar blues 2022-
su30mk2: china blues 2000-; vietnam blues 2004-; indonesia blues 2003-; venezuela jungle 2006-
su35: china - 2016-; algeria sand 2025-; iran sand on order
su57: algeria greys 2025-
su34: algeria sand 2025-
su24: iran sandplain 1991-; syria sandgreen 1988-; libya sandgreen 1989-; algeria sandgreen 1997-; iraq sandgreen 1988-1991; ukraine pixel 1992-; ukraine-old - 1992-; sudan sandgreen 2013-; belarus - 1992-2012; kazakhstan - 1995-
su25: bulgaria warsaw 1985-; czech warsaw 1984-2000; slovakia warsaw 1993-; ukraine warsaw 1992-; ukraine-new pixel 2010-; iraq sandgreen 1986-; iran sandgreen 1991-; nkorea warsaw 1987-; peru andes 1998-; angola jungle 1988-; ethiopia sandgreen 2000-; belarus warsaw 1992-; kazakhstan warsaw 1995-; sudan sandgreen 2008-
su17: poland warsaw 1984-2025; ddr warsaw 1984-1990; czech warsaw 1984-2002; slovakia warsaw 1993-; bulgaria warsaw 1988-2004; hungary warsaw 1983-1997; libya sandgreen 1980-; syria sandgreen 1983-; iraq sandgreen 1982-; peru andes 1977-2006; vietnam blues 1979-; angola jungle 1983-; yemen sandgreen 1980-; iran sandgreen 1991-
su7: india day 1968-1986; egypt nile 1967-1980s; iraq sandgreen 1968-; syria sandgreen 1967-; poland metal 1964-1990; czech metal 1964-1990; algeria sandgreen 1972-; nkorea metal 1971-; vietnam jungle tests
su15: ukraine - 1992-1996
tu16: egypt sandplain 1965-1990; iraq sandplain 1962-1991; indonesia metal 1961-1969
tu22: libya - 1974-1990s; iraq sandgreen 1973-1990; ukraine - 1992-
tu22m: ukraine - 1992-2006
tu142: india gull 1988-2017
tu95ms: ukraine - 1992-2001
tu160: ukraine - 1992-1999
il28t: china metal 1952-; egypt metal 1956-; poland metal 1952-1977; indonesia metal 1959-; vietnam jungle 1965-; nkorea metal 1955-; syria metal 1957-; iraq metal 1958-; cuba metal 1962; czech metal 1954-; romania metal 1955-; hungary metal 1954-; bulgaria metal 1954-; ddr metal 1958-; algeria metal 1963-; nigeria jungle 1967-; finland light 1960-1982
il38: india gull 1977-
il78: india ~grey 2003-; pakistan ~grey 2009-; china light 2014-; algeria light 1995-; ukraine - 1992-; libya -
a50: india ~grey 2009-
be12: ukraine - 1997-; vietnam - 1981-
an12: india metal 1961-1993; egypt sandplain 1962-1990s; iraq olive 1962-; indonesia metal 1960s; poland olive 1966-1995; algeria metal 1966-; syria sandplain 1975-; ethiopia sandgreen 1987-; sudan sandplain 1978-; yugo light 1971-1990s; angola - 1987-; ukraine - 1992-; china -
an26: poland light 1973-2009; hungary light 1974-2020; czech light 1982-2011; romania light 1975-; bulgaria light 1984-; yugo light 1976-; serbia light 1992-; croatia light 1991-; ddr light 1980-; ukraine light 1992-; cuba light 1978-; vietnam light 1979-; libya sandplain 1979-; syria light 1979-; yemen light 1978-; angola light 1980-; ethiopia light 1984-; bangladesh light 1984-; peru andes 1977-
an124: ukraine - 1992-
il14: egypt metal 1955-; poland metal 1955-1995; ddr metal 1956-; czech metal 1957-; hungary metal 1955-; india metal 1955-; china metal 1955-; yugo metal 1957-; vietnam metal 1960-; cuba metal 1961-
il18: poland white 1962-; ddr white 1961-; china white 1961-; yugo white 1961-; syria white 1970s; nkorea white 1960s
ka25: india sea 1980-2009; syria grey 1983-; yugo grey 1974-1990s; vietnam grey 1980s; bulgaria grey 1980s; ukraine grey 1992-
ka27: india sea 1986-; china white 2000-; vietnam grey 1989-; yugo grey 1987-; ukraine - 1992-; skorea white 1995-; algeria grey 2011-; syria grey 1990-
ka29: ukraine - 1992-
ka31: india sea 2003-; china light 2010-
ka52: egypt sandplain 2017-
mi8: egypt sandplain 1968-; syria sandgreen 1971-; iraq sandgreen 1968-; india jungle 1971-; finland green 1973-2010; poland green 1968-; ddr green 1969-; iron nato83 1990-1997; hungary green 1969-; czech green 1969-; romania green 1968-; bulgaria green 1970-; yugo green 1968-; serbia green 1992-; croatia green 1991-; cuba green 1978-; vietnam green 1980-; china green 1970-; libya sandplain 1975-; algeria sandplain 1970s-; peru andes 1973-; pakistan olive 1969-; bangladesh green 1973-; srilanka green 1993-; ukraine warsaw 1992-; angola jungle 1979-; ethiopia sandgreen 1976-; mexico green 1994-; colombia green 1996-; indonesia green 2003-; venezuela jungle 2006-; kazakhstan green 1992-; belarus green 1992-; nkorea green 1980-
mi17: india jungle 1985-; china green 1991-; pakistan olive 1996-; egypt sandplain 1990s-; poland green 1987-; czech green 1985-; slovakia green 1993-; hungary green 1987-; bulgaria green 1989-; serbia green 1990-; croatia green 1994-; peru andes 1983-; colombia green 1997-; mexico green 1994-; venezuela jungle 2006-; ukraine pixel 1992-; srilanka green 1993-; bangladesh green 1992-; iran sandplain 2000-; iraq sandplain 2006-; malaysia white 1998-; indonesia green 2003-; kazakhstan green 1995-; cuba green 1984-; vietnam green 1990-; thailand green 2011-
mi24: poland warsaw 1978-; czech warsaw 1978-2023; hungary warsaw 1978-; bulgaria warsaw 1979-; ddr warsaw 1978-1990; iron nato83 1990-1993; iraq sandgreen 1978-; syria sandgreen 1981-; libya sandgreen 1978-1990s; algeria sandgreen 1978-; india jungle 1984-; vietnam jungle 1980-; cuba warsaw 1983-; angola jungle 1983-; ethiopia sandgreen 1977-; peru andes 1983-; srilanka jungle 1995-; ukraine warsaw 1992-; croatia warsaw 1993-2005; serbia greys 1990-; sudan sandgreen 1995-; belarus warsaw 1992-; kazakhstan warsaw 1992-; nkorea warsaw 1985-; yemen sandgreen 1980-; indonesia jungle 2003-; brazil jungle 2009-2022 AH-2 Sabre
mi24v: poland warsaw 1985-; czech warsaw 1985-2023; hungary warsaw 1985-; india jungle 1990-; ukraine warsaw 1992-; peru andes 1990s-
mi24p: ddr warsaw 1986-1990; ukraine warsaw 1992-; hungary warsaw 1986-; angola jungle 1990-; vietnam jungle 1990-
mi35m: brazil jungle 2009-2022; venezuela jungle 2006-; iraq sandplain 2013-; serbia greys 2019-; nigeria jungle 2018-; kazakhstan warsaw 2018-
mi28: iraq sandgreen 2013-; algeria sandplain 2016-
mi14: poland blue 1981-; ddr grey 1979-1990; iron grey 1990-1991; romania grey 1983-; bulgaria grey 1979-2013; yugo grey 1981-; syria grey 1984-; libya grey 1983-; cuba grey 1983-; ukraine grey 1992-
mi14ps: poland blue 1983-; ddr grey 1984-1990
mi1: poland green 1956-1983; china green 1956-; egypt sandplain 1956-; finland green 1961-1968; hungary green 1955-; czech green 1956-; ddr green 1957-; cuba green 1960-; iraq sandplain 1958-; syria sandplain 1956-
mi2: poland green 1965-; hungary green 1970-; czech green 1970-; romania green 1970-; bulgaria green 1970-; ddr green 1970s-1990; cuba green 1970s-; iraq sandplain 1970s; libya sandplain 1970s; nkorea green 1980s; mexico green
mi4: china green 1957-; india jungle 1960-1980s; egypt sandplain 1956-; poland green 1957-; ddr green 1957-; czech green 1956-; hungary green 1955-; finland green 1962-1979; cuba green 1961-; vietnam green 1964-; indonesia green 1959-; iraq sandplain 1959-; syria sandplain 1957-; nkorea green 1958-; yugo green 1957-
mi6: egypt sandplain 1962-1990s; iraq sandplain 1973-; vietnam green 1975-; peru andes 1978-; algeria sandplain 1970s; syria sandplain 1970s; ethiopia sandgreen 1970s; indonesia green 1964-1968
mi26: india jungle 1986-; ukraine green 1992-; peru andes 1995-; algeria sandplain 2015-; venezuela jungle 2006-; kazakhstan green 1995-; belarus green 1992-; jordan sandplain 2018-
yak9: poland red41 1944-1953; francew day 1943-; bulgaria red41 1945-; yugo red41 1944-; hungary red41 1949-; china red41 1949-; nkorea red41 1948-1951
la5: czech red41 1944-1947
la9: china - 1950-; romania - 1950-; nkorea - 1950-
la11: china - 1950-; nkorea - 1950-; indonesia -
il2: poland red41 1944-1949; czech red41 1945-1949; bulgaria red41 1945-1954; yugo red41 1945-
il10: poland red41 1949-1956; czech red41 1950-1962; hungary red41 1949-1956; romania red41 1950-1960; china red41 1950-1972; nkorea red41 1949-; bulgaria red41 1953-
pe2: poland red41 1944-1951; czech red41 1945-1951; bulgaria red41 1945-; yugo red41 1945-; finland finnold 1942-1946
tu2: china red41 1949-1980s; poland red41 1949-1961; bulgaria red41 1949-; hungary red41 1949-; romania red41 1950-; nkorea red41 1949-
i16: china-roc olive 1937-1943; spain day 1936-1953
i153: china-roc olive 1939-; finland finnold 1941-1945
il4t: finland finnold 1941-1945
mbr2: finland finnold 1941-1945
tu4: china metal 1953-1980s
su25t: ethiopia sandgreen 2000-
j7: pakistan greys 1988- F-7PG; bangladesh greys 1989- F-7BG; egypt nile 1980- F-7B; iraq sandgreen 1983- F-7B; iran sandplain 1986- F-7N; srilanka greys 1991- F-7BS; myanmar greys 1991- F-7M; nigeria greys 2009- F-7NI; sudan sandgreen 1996-
j10: pakistan greys 2022- J-10CE
q5: pakistan greys 1983-2011 A-5C; bangladesh jungle 1986-; nkorea metal 1982-; myanmar jungle 1993-
h6: iraq sandplain 1987-1991 B-6D; egypt nile 1980-2000
y7: iran light 1996-; srilanka light 1991-
z9: pakistan ~grey 2009- Z-9EC
z10: pakistan sand 2023- Z-10ME
kj200: pakistan ~grey 2010- ZDK-03
jl10: bahrain light 2024-
wingloong: uae - 2013-; saudi - 2014-; egypt - 2016-; pakistan - 2018-; algeria - 2021-; nigeria - 2020-; kazakhstan - 2016-; morocco - 2020-
tb2: ukraine - 2019-; poland - 2022-; qatar - 2018-; libya - 2019-; morocco - 2021-; ethiopia - 2021-; pakistan - 2022-; romania - 2024-; kuwait - 2024-; nigeria - 2022-; croatia - 2024-
mirage3: israel metal 1962-1974 Mirage IIICJ; pakistan greys 1967-; safrica africa 1963-1991; anzac greys 1963-1988; swiss light 1964-2003; spain seasia 1970-1992; brazil greys 1972-2005; lebanon - 1967-; egypt sand 1983- Mirage 5; libya sandgreen 1971- Mirage 5; belgium nato62 1970-1994 Mirage 5; peru andes 1968- Mirage 5; chile seasia 1980- Mirage 50; colombia greys 1972-2010; venezuela seasia 1973-2009; uae sand 1974-2007; ecuador jungle 2009-
mirage2000: uae ~greys 1989-; taiwan ~grey 1997-; greece aegean 1988-; india light 1985-; egypt twotone 1986-; qatar - 1997-; peru ~grey 1986-; brazil ~grey 2006-2013; ukraine - 2025-
mirage2000c: india light 1985-; greece aegean 1988-; egypt twotone 1986-; peru sand 1986-; uae sand 1989-; brazil ~grey 2006-2013
miragef1: spain blue 1975-2013; spain-old seasia 1975-1990s; greece blue 1975-2003; morocco sand 1978-; iraq sand 1981-2003; kuwait sand 1976-1990s; libya sandgreen 1978-; jordan sand 1981-2010; safrica africa 1975-1997; ecuador jungle 1979-2011; qatar sand 1983-1997; iran sand 1991-
rafale: india light on order
rafaleb: egypt - 2015-; qatar - 2019-; india light 2019-; greece ~- 2021-; uae ~- 2025-; croatia ~- 2024-; indonesia ~- 2026-
rafalec: egypt - 2015-; qatar - 2019-; india light 2019-; greece ~- 2021-; uae ~- 2025-; croatia ~- 2024-; indonesia ~- 2026-
superetendard: iraq grey 1983-1985
alize: india sea 1961-1991
atlantic1: iron - 1965-2010; dutch - 1969-1984; italy - 1972-2017; pakistan - 1975-
superfrelon: israel sandplain 1966-1991; safrica olive 1967-1990; libya sandplain 1971-; iraq grey 1977-; china light 1977-; syria sandplain
alouette3: india jungle 1964-; safrica africa 1962-2006; dutch olive 1964-2016; swiss green 1964-2010; austria green 1967-; belgium ocean 1971-2021; portugal green 1963-2020; romania green 1971-; yugo green 1974-; serbia green 1992-; pakistan olive 1967-; argentina navy 1970-2010s; denmark navy 1962-1982; greece - 1975-; iraq sandplain 1971-; venezuela green 1970s; chile navy 1977-1992; peru green 1970s-
nh90: iron nato83 2006-; italy green 2007-; finland green 2008-; sweden sweden 2007-; norway - 2011-2022; dutch - 2010-; belgium - 2013-; anzac green 2007-2023; anzac-nz green 2011-; greece green 2011-; spain green 2016-; oman sandplain 2010-; qatar - 2021-
panther: saudi grey 1986-; uae - 1998-; china light 1987-; bulgaria - 2011-; israel - 1996-2024 Atalef; morocco - 2001-; mexico - 2005-; indonesia - 2017-; malaysia - 2002-
puma: aero green 1969-; portugal green 1969-2006; romania green 1977-; safrica africa 1969-; morocco sandplain 1975-; argentina olive 1978-; chile green 1974-; spain green 1973-; indonesia green 1978-; pakistan olive 1977-; ecuador green 1975-; kuwait sandplain 1975-; iraq sandplain 1976-; lebanon olive 1980-; uae sandplain 1972-
gazelle: aero green 1973-; egypt sandplain 1974-; iraq sandplain 1976-; syria sandplain 1976-; yugo green 1973-; serbia green 1992-; kuwait sandplain 1974-; morocco sandplain 1978-; lebanon green 1980-; qatar sandplain 1978-; angola jungle 1984-; ecuador green 1978-
lama: india jungle 1973-; chile green 1972-; ecuador green 1972-
lynx: aero - 1978-2020; dutch - 1978-2012; iron - 1981-2022; denmark sea 1980-2017; norway white 1981-2014; brazil - 1978-; portugal - 1993-; skorea ~grey 1991-; malaysia - 2003-; safrica - 2007-; pakistan - 1994-2003; argentina - 1978-1982
wildcathma: skorea ~- 2016-; philippines - 2019-
merlin: italy - 2001-; canada yellow 2001- CH-149 Cormorant; denmark green 2006-; portugal green 2005-; sunw grey 2006-; india - 2012; norway white 2017- SAR Queen; poland - 2023-; algeria light 2010-
seaking: iron ocean 1973-2023; norway white 1972-2023; india sea 1971-; pakistan sea 1975-; belgium sandplain 1976-2019; egypt grey 1974-; anzac - 1975-2011; qatar sandplain 1975-
wessex: anzac navy 1963-1989
wessexhu5: anzac navy 1967-1989; iraq sandplain 1964-
whirlwind: yugo - 1956-; aero navy 1956-; brazil - 1961-; iran - 1960s; kuwait sandplain 1961-; qatar sandplain 1968-
wasp: safrica - 1964-1990; dutch - 1966-1981; brazil - 1966-1990; anzac-nz - 1966-1998; indonesia - 1981-1998; malaysia - 1988-
sharrier: india sea 1983-2016
harriergr3: spain gull 1976-1997 AV-8A Matador; thailand gull 1997-2006 AV-8S; usaf ocean 1971-1987 AV-8A
hawk: finland finn 1980-; swiss - 1990-2002; saudi sand 1987-; kuwait sand 1985-; uae sand 1983-; oman sand 1993-; india - 2008-; indonesia seasia 1980-2015; malaysia greys 1994-; skorea - 1992-2013; canada navy 2000-; anzac ~grey 2000-; safrica greys 2005-; bahrain - 2006-
hawk200: oman sand 1993-; malaysia greys 1994-; indonesia greys 1996-
jaguar: aero sand 1973-2005; india raf 1979-; oman sand 1977-2014; ecuador jungle 1977-2002; nigeria jungle 1984-1991; india-navy sea 1986-
lightning: saudi metal 1966-1986; kuwait metal 1968-1977
hunter: india raf 1957-1996; swiss raf 1958-1994; singapore jungle 1970-1992; jordan sand 1958-1975; oman sand 1975-1993; iraq sand 1957-1991; kuwait sand 1964-; lebanon raf 1958-; chile seasia 1967-1995; peru raf 1956-1980; sweden sweden 1955-1969; dutch raf 1955-1968; belgium raf 1956-1963; denmark olive 1956-1974; qatar sand 1971-1981; uae sand 1970-1980s; saudi raf 1966-
canberra: india grey 1957-2007; anzac seasia 1953-1982; anzac-nz jungle 1958-1970; peru andes 1956-2008; venezuela greys 1953-1990; ecuador grey 1955-1981; safrica africa 1963-1991; sweden metal 1960-1973; ethiopia sandgreen 1968-; aero metal 1954-; iron metal 1966-
vampire: india metal 1948-; swiss metal 1946-1990; sweden metal 1946-1956; norway metal 1948-1957; aero metal 1948-; italy metal 1950-1960; canada metal 1948-1956; anzac metal 1949-1970; anzac-nz metal 1951-1972; safrica metal 1950-; egypt metal 1950-; iraq metal 1953-; jordan metal 1955-; lebanon metal 1953-; finland metal 1953-1965; venezuela metal 1949-; mexico metal 1961-; myanmar metal 1954-
seavenom: anzac sea 1955-1967
meteor: anzac metal 1951-1963; dutch raf 1948-1959; belgium raf 1949-1963; denmark olive 1949-1962; argentina metal 1947-1970; brazil metal 1953-1974; israel sand 1953-1970; egypt sand 1949-; syria day 1952-; ecuador metal 1954-1980; aero metal 1951-
buccaneer: safrica sea 1965-1991
gannet: anzac sea 1955-1967; iron sea 1958-1966; indonesia sea 1960-
seahawk: iron sea 1958-1965; dutch sea 1957-1964; india sea 1960-1983
seafury: anzac sea 1948-1962; canada sea 1948-1956; dutch sea 1948-1959; iraq sandplain 1946-; pakistan day 1949-; egypt sandplain 1950-; cuba sea 1958-; myanmar sea 1957-; iron yellow 1958-1970s
firefly: anzac ocean 1948-1966; canada ocean 1946-1954; dutch ocean 1946-1961; india ocean 1955-; denmark ocean 1951-1959; sweden yellow 1949-; thailand ocean 1952-; ethiopia ocean 1951-
attacker: pakistan metal 1951-1964
tornadogr: iron nato83 1983-; italy greys 1982-; saudi tornado 1986-
tornadoms: italy greys 1982-
tornadof3: italy ~- 1995-2004; saudi - 1989-2006
tornadoids: italy nato83 1982-; iron nato83 1983-; saudi tornado 1986-
tornadoecr: italy greys 1998-; iron nato83 1990-
eftyphoon: iron ~- 2003-; italy ~- 2004-; spain ~- 2003-; austria - 2007-; saudi - 2009-; oman - 2017-; kuwait ~- 2021-; qatar - 2022-
voyager: anzac ~- 2011- KC-30A; saudi ~- 2011-; uae ~- 2013-; singapore ~- 2018-; aero ~- 2018- A330 Phénix; skorea ~- 2018-; dutch ~- 2020- MMF
wedgetail: anzac ~- 2009-; turkey ~- 2014-; skorea ~- 2011-
spitfire: star42 western 1942-1944; red day 1943-; anzac jungle 1943-1945; canada day 1940-1946; poland day 1941-1946; czech day 1945-1948; francew day 1941-1950; norway day 1942-1952; dutch day 1943-1954; belgium day 1941-1952; denmark day 1947-1955; greece day 1944-1953; turkey day 1942-1954; israel israel 1948-1956; egypt western 1945-1955; india jungle 1945-1950s; safrica western 1943-1954; italy day 1944-1952; yugo western 1944-1952; syria day 1953-; myanmar metal 1954-; thailand metal 1950-1954; portugal day 1942-1955
seafire: francew ocean 1948-1950; canada ocean 1946-1950
hurricane: red day 1941-1944; finland finnold 1940-1945; romania day 1939-1944; yugo day 1938-1941; belgium day 1939-1940; turkey day 1939-; india jungle 1942-1946; canada day 1939-1946; poland day 1940-1942; czech day 1940-1942; francew western 1941-1943; safrica western 1941-1943; egypt western 1941-; portugal day 1943-1950; iran day 1939-; greece western 1941-1943
mosquito: star42 raf 1943-1945; anzac metal 1944-1954; canada raf 1942-1951; norway ocean 1943-1951; francew raf 1944-1953; israel sand 1948-1957; sweden sea 1948-1954; turkey raf 1947-1954; china-roc olive 1948-; belgium raf 1947-1956; yugo raf 1951-1963; czech raf 1945-1950; anzac-nz metal 1946-1952
beaufighter: star42 day 1942-1945; anzac green 1942-1956; canada ocean 1941-1945; turkey raf 1944-1950; israel sand 1948; portugal ocean 1945-1950; safrica western 1943-1945; anzac-nz ocean 1943-1945
beaufort: anzac jungle 1941-1946; canada ocean 1940-1944; turkey day 1943-; safrica western 1941-1943
blenheim: finland finnold 1937-1957; greece western 1939-1941; yugo day 1937-1941; romania day 1939-1944; turkey western 1937-1948; francew western 1940-1942; canada day 1939-; portugal day 1943-; india day 1941-1942
hudson: star42 olive 1942-; anzac jungle 1940-1949; canada day 1939-1948; china-roc olive 1942-; anzac-nz ocean 1941-1948; dutch day 1940-1943; brazil olive 1942-; portugal day
wellington: poland day 1940-1944; czech day 1940-1944; francew white 1944-1952; canada day 1941-; greece white 1946-1947; safrica white 1944-
halifax: francew day 1944-1951; canada day 1942-1948; egypt day 1949-; pakistan day 1948-
lancaster: canada day 1942-1964; anzac day 1941-1945; francew navy 1952-1964; egypt day 1950-; argentina day 1948-1965
lincoln: anzac metal 1946-1961; argentina metal 1947-1967
typhoon: canada day 1944-1945
tempest: india metal 1946-1953; pakistan metal 1947-1953
stirling: belgium metal 1947; egypt sandplain 1948-1951
sunderland: anzac ocean 1939-1947; canada white 1942-1945; norway white 1943-1945; aero sea 1943-1960; anzac-nz white 1944-1967; safrica white 1945-1957
walrus: anzac ocean 1936-1946; aero ocean 1943-; argentina ocean 1947-1958; turkey ocean 1938-; norway ocean 1940s; egypt ocean 1939-
swordfish: canada ocean 1942-1946; dutch ocean 1943-1945
anson: anzac day 1936-1955; canada yellow 1940-1954; finland finnold 1936-1947; turkey day 1937-; egypt day 1930s-; greece day 1939-; iran day 1946-; francew metal 1944-
lysander: canada day 1939-1944; finland finnold 1940-1945; egypt western 1938-; turkey day 1939-; poland day 1940-; francew day 1940-; india day 1941-1943; portugal day 1943-
hart: sweden olive 1932-1947; india metal 1931-1942; safrica metal 1937-
hawkerfury: yugo olive 1931-1941; spain metal 1936-; norway metal 1933-; portugal metal 1934-; safrica olive 1935-1942
battle: poland day 1940; belgium day 1938-1940; canada yellow 1939-1945; turkey day 1939-; greece day 1939-1941; anzac yellow 1940-1949; safrica yellow 1940-
baltimore: italy western 1943-1948; greece western 1943-1945; francew western 1943-1945; turkey western 1944-1949; safrica western 1942-1945
vengeance: anzac jungle 1942-1946; india jungle 1942-1945; brazil olive 1943-; francew olive 1943-1944
seaotter: dutch ocean 1949-; francew ocean 1948-; denmark ocean 1947-1952
hampden: canada ocean 1940-1943; sweden olive 1938-1947; red day 1942-1943; anzac day 1942-1943
barracuda: francew ocean 1944-1953; dutch ocean 1945-1946; canada ocean 1946-1948
bf109: finland finnold 1943-1954; romania axis 1943-1948; huncross axis 1943-1945; fasci axis 1943-1945; swiss axis 1944-1948; bulgaria axis 1943-1946
bf109e: swiss axis 1939-1949; spain axis 1939-; romania axis 1940-1948; yugo axis 1939-1941; bulgaria axis 1940-1946; red axis tests
bf110: huncross axis 1942-; romania axis 1943-; fasci axis 1941-
me262: czech axis 1945-1951 S-92
ju87: romania axis 1940-1944; bulgaria axis 1943-1945; huncross axis 1940-1944; fasci axis 1940-1943
ju88: romania axis 1943-; finland finnold 1943-1948; huncross axis 1943-; francew day 1944-1951; fasci axis 1943
he111: spain axis 1937-1973; romania axis 1940-1955; turkey axis 1937-1946; huncross axis 1941-; china-roc olive 1936-; bulgaria axis 1941-
fw190: turkey axis 1942-1949; huncross axis 1944-1945; francew axis 1945-1949; romania axis 1943-
do17: finland finnold 1941-1948; romania axis 1942-; yugo axis 1937-1941; bulgaria axis 1940-; spain axis 1937-
do24: dutch navy 1937-1944; spain sea 1944-1970; sweden sea 1944-1952; anzac green 1942-1944; francew navy 1944-1955
ju52: spain grey 1936-1978; swiss light 1939-1981; aero metal 1945-1960; portugal grey 1937-1972; norway metal 1945-1956; sweden metal 1935-; romania axis 1939-; huncross axis 1937-; austria olive 1935-1938; china-roc metal 1935-; argentina metal 1937-; greece metal 1938-1941; safrica olive 1937-; colombia metal 1933-; bolivia metal 1932-
fi156: aero green 1945- Criquet; swiss axis 1940-1967; sweden sweden 1939-1961; finland finnold 1939-1960; romania axis 1939-; huncross axis 1940-; yugo olive 1941-; greece axis 1939-; spain grey 1939-
ar196: bulgaria - 1941-; romania - 1941-; fasci - 1940s; norway - 1940
hs126: greece olive 1939-1941; spain axis 1938-; bulgaria axis 1940-
hs123: china-roc olive 1937-; spain axis 1936-1953
hs129: romania axis 1943-1945
he115: norway sea 1939-1940; finland finnold 1940-; sweden olive 1939-1952
he114: sweden olive 1941-1945; romania axis 1941-1960; spain grey 1942-
he51: spain axis 1936-
he59: finland finnold 1943-
he60: greece sea; spain sea 1936-
ju86: sweden olive 1936-1958; huncross axis 1937-; austria olive 1937-1938; chile metal 1938-; portugal olive 1938-; safrica western 1939-1942
fw58: huncross axis 1938-; romania axis; bulgaria axis 1938-; turkey yellow; sweden sweden; brazil metal 1937-
fw189: romania axis 1943-; huncross axis 1943-; bulgaria axis 1943-; norway axis 1945-
b534: czech olive 1935-1939; bulgaria olive 1939-1945; slovakia olive 1939-; yugo olive 1938-; greece olive 1936-
bo105: spain green 1979-; dutch olive 1975-; sweden sweden 1987-; philippines white 1980-; indonesia green 1976-; chile green 1980-; mexico white 1981-; colombia green; peru green; iraq sandplain 1979-; canada white 1986- Coast Guard
g91: italy nato62 1958-1992; portugal nato62 1966-1993
cr42: sweden olive 1940-1945; belgium day 1940; huncross axis 1939-1944; cross axis 1943-1945
cr32: huncross axis 1936-; spain day 1936-1953; austria metal 1936-1938; china-roc metal 1933-; venezuela metal 1938-
g50: finland finnold 1939-1946; spain day 1939-
sm79: romania axis 1937-; yugo day 1939-1941; spain day 1937-; iraq western 1937-1941; lebanon metal 1949-; brazil metal 1938-
sm81: spain day 1936-1950
re2000: sweden olive 1941-1945; huncross axis 1940-1944
mc205: egypt western 1948-1951
g55: argentina olive 1947-; egypt western 1948-
z506: spain grey 1938-
br20: sun olive 1938-1940; spain day 1937-; venezuela metal 1938-
ca310: norway olive 1938-; huncross axis 1938-; yugo olive 1938-; romania axis 1938-
ca313: sweden olive 1940-1945
ca135: huncross axis 1938-; peru metal 1937-
ro37: huncross axis; austria olive 1937-; spain day 1937-; uruguay metal 1937-; ecuador metal
s55: brazil white 1927-; romania white 1930s; red white 1933-; spain white
sm82: cross axis 1943-
ab212: spain olive 1974-; greece - 1979-; turkey - 1977-; peru - 1978-; venezuela - 1980-; iran - 1974-; iraq grey 1984; austria green 1980-
amx: brazil brazil 1989-
mb339: peru andes 1981-; malaysia greys 1983-; uae - 1984-; nigeria jungle 1984-; anzac-nz jungle 1991-2001; italy greys 1979-
mb326: italy yellow 1962-; brazil brazil 1971-2010; safrica africa 1966-; anzac redwhite 1967-2000; tunisia sand 1965-
gripen: czech - 2005-; hungary - 2006-; safrica - 2008-; thailand - 2011-; brazil - 2020-; raflow - 1999- test pilots' school
gripene: brazil - 2020-; thailand - 2026-
draken: finland finn 1974-2000; denmark olive 1970-1993; austria light 1987-2005
b17a: finland finnold 1959-1960; ethiopia metal 1947-1977
ki43: thailand - 1942-1949; china-roc olive 1945-; francew olive 1945-; indonesia olive 1945-; nkorea olive 1945-
ki27: thailand - 1942-1945
ki21: thailand olive 1940-
ki30: thailand olive 1940-
ki36: thailand - 1942-; china olive 1945-; indonesia -
ki48: china-roc olive 1945-
ki61: china-roc olive 1945-
ki84: china-roc olive 1945-; china olive 1945-
zero: china-roc - 1945-
e8n: thailand - 1938-
pucara: uruguay jungle 1981-2017; colombia ~grey 1989-; srilanka jungle 1993-1999
learjet: brazil white 1987- R-35A; chile white 1976-; peru white 1983-; finland light 1982-; sunw white 1985- U-36A
p95: brazil - 1977-; chile - 1978-
caribou: anzac olive 1964-2009; india jungle 1963-; spain olive 1968-; malaysia jungle 1966-; usaf olive 1961-
cf100: belgium raf 1957-1964
d520: fasci axis 1943; bulgaria axis 1943-
ms406: finland finnold 1940-1948; swiss day 1939-1954; turkey day 1940-; poland day 1940
mb152: greece day 1940-1941; poland day 1940
potez63: greece olive 1938-; romania olive 1938-; poland day 1940; china-roc olive
mb210: romania olive 1938-
mb200: czech olive 1937-; bulgaria axis 1939-
martin167: rafc western 1940-1942
d510: china-roc olive 1938-
p24: greece olive 1937-1941; romania olive 1937-; turkey olive 1937-; bulgaria olive 1937-
d21: finland finnold 1936-1948; denmark olive 1938-
fokkertviii: rafc sea 1940
do22: greece sea 1938-1941; finland finnold 1942-1945
strutter: francew olive 1916-; belgium olive 1917-
sopbaby: norway olive 1917-
short184: sun grey 1916-; aero olive; greece olive 1918-
fbah: italy olive 1915-; rafc grey 1915-
l39: czech warsaw 1974-; czech-new greys 1990s-; ukraine warsaw 1992-; iraq sandgreen 1975-; syria sandgreen 1979-; libya sandgreen 1978-; algeria sandplain 1987-; egypt redwhite 1991-; hungary warsaw 1993-2009; slovakia warsaw 1993-; romania warsaw 1981-; bulgaria warsaw 1986-; thailand greys 1994-; vietnam light 1980-; ethiopia sandgreen 1983-; nigeria jungle 1986-; yemen sandplain 1999-; cuba warsaw 1982-; belarus warsaw 1992-; kazakhstan greys 1992-; ddr light 1977-1990; usaf redwhite private
supertucano: colombia ~grey 2006-; chile greys 2009-; ecuador jungle 2010-; indonesia greys 2012-; philippines ~grey 2020-; nigeria greys 2021-; lebanon ~grey 2017-; angola jungle 2013-; usaf ~grey 2020-; portugal ~grey 2025-
fa50: philippines ~grey 2015- FA-50PH; iraq ~grey 2017- T-50IQ; indonesia blues 2013- T-50I; thailand greys 2018- T-50TH; poland ~grey 2023- FA-50GF; malaysia ~grey 2026- FA-50M
kfir: colombia greys 1989-; ecuador jungle 1982-2014; srilanka greys 1996-; lowvis sandgreen 1985-1989 F-21A
cheetah: ecuador jungle 2010-
tiger: aero green 2009-; anzac green 2004-; spain green 2005-
a129: turkey green 2014- T129 Atak; philippines green 2022- T129B
ec725: brazil brazil 2010-; malaysia ~grey 2012-; indonesia green 2016-; thailand green 2012-; kuwait sandplain 2019-; singapore ~grey 2021-; hungary ~green 2023-
saab105: austria redwhite 1970-2020
`;
interface User { key: string; name: string; years?: string; livery: Livery }
/** The years are from general knowledge and have not been checked one by one, so each is marked as assumed. */
export interface Flyer { key: string; name: string; years?: string; assumed?: true }
const BOOK = new Map<string, User[]>();
for (const row of USERS.trim().split('\n')) {
  const i = row.indexOf(':'), id = row.slice(0, i), l: User[] = [];
  for (const q of row.slice(i + 1).split(';')) {
    const [key, paint, ...rest] = q.trim().split(' '); if (!key || !paint) continue; const [b, tail] = key.split('-'), badge = b as Badge, base = NAME[badge]; if (!base) continue;
    const dull = paint[0] === '~', p = COATS[dull ? paint.slice(1) : paint], more = tail ? ALSO[tail] : undefined; if (tail && more === undefined) continue; const words = rest.join(' '), m = /^([\d][\d s–-]*)?\s*(.*)$/.exec(words)!, years = m[1]?.trim() || undefined, note = m[2];
    const name = more === undefined ? base : more[0] === ',' ? base + more : more, f = FLASH[badge]; l.push({ key, name: note ? `${name}, ${note}` : name, years, livery: { badge, paint: p, dull, flash: dull ? undefined : f?.[0], flat: f?.[1] } });
  }
  if (l.length) BOOK.set(id, l);
}
// Schemes must be known before the first aircraft is drawn.
for (const p of Object.values(COATS)) if (p.camo) camoKind(p.top, p.camo);
const HOME: Record<string, string> = { USSR: 'USSR and Russia' };
/** Everyone who flies a type, the maker's own country first with an empty key. Draw one as `id@key`. */
export function liveriesOf(id: string): Flyer[] {
  const t = PLANES[id]; if (!t) return []; const own: Flyer = { key: '', name: HOME[t.nation] ?? t.nation }; return [own, ...(BOOK.get(id) ?? []).map(({ key, name, years }): Flyer => (years ? { key, name, years, assumed: true } : { key, name }))];
}
/** Types that other countries fly. */
export const flownAbroad = (): string[] => [...BOOK.keys()].filter((id) => PLANES[id]);
export const liveryOf = (id: string, key: string): Livery | undefined => BOOK.get(id)?.find((q) => q.key === key)?.livery;
/** The paint of a table-built aircraft changed for that of a livery: whatever marks its own country's units goes. */
export function coated(p: Paint, l: Livery): Paint { const q = l.paint; if (!q) return { ...p, fin: undefined, rudder: undefined, bands: undefined }; return { top: q.top, low: q.low, mid: q.mid, line: q.line ?? p.line, camo: q.camo, nose: p.nose, glare: p.glare }; }
