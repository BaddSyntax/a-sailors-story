# A Sailor's Story

A real-time, top-down naval combat game for phones and PC. You command one ship or submarine. Sizes, ranges, speeds and shell flight are to scale.

**Status:** playable. 75 ships and submarines, 44 aircraft types, 53 scenarios, AI battles to watch and a mission editor.

- **First World War:** ten British and German ships, from Dreadnought and Lion to Seydlitz, König and the torpedo boat V 29.
- **Second World War:** 35 American, British, German and Japanese ships, including Iowa, Bismarck, Yamato, Warspite, Scharnhorst, Enterprise, Essex, Illustrious, Shokaku, Belfast, Fletcher, U-96 and PT-109.
- **Cold War:** 30 NATO and Soviet ships, including Nimitz, Bunker Hill, Arleigh Burke, Broadsword, Exeter, Invincible, Bremen, Kiev, Kirov, Slava, Krivak, Osa II, Trafalgar, Akula and Kilo.

What is simulated:

- Shell flight from real muzzle velocities, armour penetration, torpedoes, missiles, point defence.
- Damage above the waterline (fires, wrecked systems) kept apart from flooding below it, which is what sinks or capsizes a ship.
- Radar, sonar, towed arrays, sonobuoys, chaff, jamming and data links.
- Fuel by speed and engine type, ammunition by mount, aviation fuel and ordnance on carriers.
- Carrier air groups with deck and hangar handling, an air operations map, tankers, and shore-based aircraft on call.
- Command of a group, or service in one: a flagship gives you orders and can relieve you.

## Play

Open `game/index.html` in a browser.

| Action | Touch / mouse | Key |
|---|---|---|
| Set course | Tap the sea | |
| Rudder, throttle | Sliders | A D, W S |
| Steady on this heading | Steady | X |
| Pick a target | Tap an enemy, or its edge marker | |
| Select a battery | Tap its card | 1 to 9 |
| Fire | Tap an enemy with a manual battery selected, or FIRE | F |
| Automatic / manual | Lower half of a battery card | |
| Slower, faster, pause | Top bar | - + Space |
| Zoom, pan | Pinch or wheel, drag | C recentres |

## Develop

    npm install
    npm run dev         # live version at http://localhost:5173
    npm test            # simulation tests
    npm run typecheck
    npm run build       # writes game/

- `src/sim`: the simulation. No graphics, deterministic for a given seed.
- `src/render`: procedural ships, sea, wakes, effects. `hulls.ts` builds ships from a kit of parts; `mounts.ts` holds the weapon mounts.
- `src/ui`: menus, overlay, sound (all synthesised in code), encyclopedia.
- `src/tests/balance.ts`: runs AI battles from the command line, e.g. `node src/tests/balance.ts duel 5`.

To add a ship: give it an entry in one of the `src/sim/ships_*.ts` files and a builder in the matching `src/render/hulls_*.ts`. `src/sim/ships_cw.ts` and `src/render/hulls_cw.ts` are the shortest examples.

## License

MIT. Uses [three.js](https://threejs.org) (MIT, see `THIRD-PARTY.md`).
