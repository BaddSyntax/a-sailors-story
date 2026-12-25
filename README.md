# A Sailor's Story

A real-time, top-down naval combat game for phones and PC. You command one ship or submarine. Sizes, ranges, speeds and shell flight are to scale.

**Status:** playable. More than a thousand classes of ship and submarine and nearly four hundred aircraft types, from the ironclads of the 1860s to the 2010s, with battles, a test drive, a mission editor, and an encyclopedia that shows every ship, aircraft, weapon, radar, director and sonar in 3D.

What is simulated:

- Shell flight from real muzzle velocities, armour penetration, torpedoes, missiles, point defence.
- Damage above the waterline (fires, wrecked systems) kept apart from flooding below it, which is what sinks or capsizes a ship.
- Fires that start where the hit was, grow, spread and are fought. Aircraft, fuel and bombs make them far worse on carriers.
- Landings on a beach or an island: landing craft, air-cushion craft, amphibious tractors and helicopters, a garrison that fights back, troops who form up and attack, and guns and aircraft on call.
- Minefields, minelaying, wire and influence sweeps, minehunting and CAPTOR.
- Ahead-throwing mortars, rocket-carried torpedoes, supercavitating and nuclear torpedoes, anti-torpedo rockets.
- Star shell, radio-guided bombs, sprinting, hypersonic and ballistic anti-ship missiles, a shipboard laser.
- Radar, sonar, towed arrays, sonobuoys, chaff, jamming and data links.
- Fuel by speed and engine type, ammunition by mount, aviation fuel and ordnance on carriers.
- Carrier air groups with deck and hangar handling, an air operations map, tankers, and shore-based aircraft on call.
- Command of a group, or service in one: a flagship gives you orders and can relieve you.

## Play

Open `game/index.html` in a browser. The whole game is in that one file.

| Action | Touch / mouse | Key |
|---|---|---|
| Set course | Tap the sea | |
| Course | Tap a heading on the compass | |
| Speed | Tap an engine order, − and + for one knot | W S |
| Rudder | Slider under the compass | A D |
| Steady on this heading | Steady | X |
| Pick a target | Tap an enemy, or its edge marker | |
| Select a battery | Tap its card | 1 to 9 |
| Fire | Tap an enemy with a manual battery selected, or FIRE | F |
| Automatic / manual | Lower half of a battery card | |
| Slower, faster, pause | Top bar | - + Space |
| Star shell, sweep, lay mines | Buttons on ships that carry them | |
| Zoom, pan | Pinch or wheel, drag | C recentres |

## Develop

    npm install
    npm run dev         # live version at http://localhost:5173
    npm run play        # the built game at http://localhost:4173, with the Fiction units
    npm test            # simulation tests
    npm run typecheck
    npm run build       # writes game/index.html

- `src/sim`: the simulation. No graphics, deterministic for a given seed.
- `src/render`: procedural ships, sea, wakes, effects. `hulls.ts` builds ships from a kit of parts; `mounts.ts` holds the weapon mounts.
- `src/ui`: menus, overlay, sound (all synthesised in code), encyclopedia.
- `src/tests/balance.ts`: runs AI battles from the command line, e.g. `node src/tests/balance.ts duel 5`.

To add a ship: give it an entry in one of the `src/sim/ships_*.ts` files and a builder in the matching `src/render/hulls_*.ts`. `src/sim/ships_cw.ts` and `src/render/hulls_cw.ts` are the shortest examples.

## License

MIT. Uses [three.js](https://threejs.org) (MIT, see `THIRD-PARTY.md`).
