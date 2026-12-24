import type { Brief } from './scenarios.ts';
import { brief, me, u } from './scenarios_mod.ts';

/* Landings: one from each age of landing craft. */
export const LANDINGS: Brief[] = [
  brief('redbeach', 'Boats Away', 'sumner', 'The Philippines, January 1945. An attack transport and two tank landing ships are about to put nine hundred men ashore, and it will take them two hours. They cannot move while their boats are out. Two Japanese destroyers are coming round the headland to stop them. Stand between them and the beach.', [6.6, 'partly', 3, 220],
    () => [u('sumner', 0, -6, -3, 300, 20, me), u('fletcher', 0, -4.5, -4, 300, 18), u('buckley', 0, 4, -2, 60, 16), u('haskell', 0, 0, 0, 0, 12), u('lst2', 0, 1.6, -0.6, 0, 9), u('lst2', 0, -1.6, -0.6, 0, 9, { name: 'USS LST-472' }), u('akizuki', 1, -27, -17, 65, 26), u('fubuki', 1, -28.5, -18.2, 65, 26)],
    { beach: { x: 0, y: 8000, hdg: 0, side: 0, name: 'Red Beach', need: 900, minutes: 170 } }, 'Second World War'),
  brief('bluebeach', 'Marines to the Fjord', 'tarawa', 'North Norway, 1988. You command the landing force. Take Tarawa in, slow down, and use Land troops to send the Marines to the beach; the dock landing ship and the tank landing ship follow on their own. Missile boats are hiding along the coast and a Kilo has been heard. Keep Harriers and Cobras up and put fifteen hundred ashore.', [9, 'overcast', 3, 260],
    () => [u('tarawa', 0, 0, 0, 20, 12, me), u('whidbey', 0, 2.2, -1.4, 20, 12), u('newport', 0, -2.2, -1.4, 20, 12), u('spruance', 0, 6, 3, 20, 16), u('perry', 0, -6, 3, 20, 16), u('nanuchka', 1, 48, 22, 260, 22), u('nanuchka', 1, 49.5, 19.6, 260, 22, { name: 'Volna' }), u('osa', 1, -44, 24, 110, 28), u('osa', 1, -45, 22.6, 110, 28, { name: 'R-82' }), u('kilo', 1, 13, 1, 285, 5, { depth: 60 })],
    { beach: { x: 4400, y: 12000, hdg: 0.35, w: 6400, side: 0, name: 'Blue Beach', need: 1500, minutes: 180 } }),
];
