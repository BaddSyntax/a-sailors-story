# A Sailor's Story

A real-time, top-down naval combat game for phones and PC. You command one ship or submarine. Sizes, ranges, speeds and shell flight are to scale.

**Status:** playable. 28 ships and submarines from both eras, carrier air groups, missiles, radar, sonar, damage control, 27 scenarios, AI battles to watch and a mission editor.

- **Second World War:** USS Iowa, Bismarck, USS Fletcher, U-96 (Type VIIC), USS Essex, USS Atlanta, PT-109, USS Gato, Admiral Graf Spee, HMS Hood, HMS Prince of Wales, Amagiri, Shokaku, Yamato, a Liberty ship and a Japanese tanker.
- **Cold War:** USS Iowa (1984), USS Nimitz, USS Long Beach, USS Spruance, USS Pegasus, USS Providence, Kirov, Sovremennyy, Udaloy, K-43 (Charlie), K-123 (Alfa) and Burya (Nanuchka).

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

To add a ship: give it an entry in `src/sim/ships.ts` and a builder in `src/render/hulls.ts`.

## License

MIT. Uses [three.js](https://threejs.org) (MIT, see `THIRD-PARTY.md`).
