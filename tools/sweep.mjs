/** Measures how much room each mount takes when it trains, and writes src/sim/sweeps.ts.  node tools/sweep.mjs [--check]   Run it after adding a weapon or redrawing a mount. */
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { readFileSync, writeFileSync } from 'node:fs';
const at = (f) => pathToFileURL(resolve(import.meta.dirname, '..', f)).href, file = resolve(import.meta.dirname, '../src/sim/sweeps.ts');
await import(at('src/sim/ships.ts')); await import(at('src/render/hulls.ts')); const { WEAPONS } = await import(at('src/sim/weapons.ts')), { measure } = await import(at('src/tests/sweepsize.ts'));
const rows = Object.keys(WEAPONS).sort().map((w) => [w, measure(w)]).filter((q) => q[1]).map(([w, v]) => `${w} ${v.join(' ')}`);
const text = `/* Room each mount takes when it trains, m: behind and ahead of its axis, half width, lowest and highest point of what overhangs its foot. Written by tools/sweep.mjs from the drawn mounts; do not edit. */\nexport const SWEEPS = \`\n${rows.join('\n')}\n\`;\n`;
const old = readFileSync(file, 'utf8').replace(/\r/g, ''); if (old === text) console.log(`${rows.length} mounts, nothing changed`); else if (process.argv.includes('--check')) { console.log('out of date: run node tools/sweep.mjs'); process.exitCode = 1; } else { writeFileSync(file, text); console.log(`${rows.length} mounts written`); }
