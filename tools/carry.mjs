/** Lists which weapons every ship carries, and writes src/sim/carries.ts, so that the game need not lay out every ship when it starts.  node tools/carry.mjs [--check]   Run it after adding a ship or changing her weapons. */
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const at = (f) => pathToFileURL(resolve(import.meta.dirname, '..', f)).href, file = resolve(import.meta.dirname, '../src/sim/carries.ts');
const { SHIPS } = await import(at('src/sim/ships.ts')), { carriesText } = await import(at('src/sim/carry.ts'));
const text = carriesText(SHIPS), old = existsSync(file) ? readFileSync(file, 'utf8').replace(/\r/g, '') : '';
if (old === text) console.log('nothing changed'); else if (process.argv.includes('--check')) { console.log('out of date: run node tools/carry.mjs'); process.exitCode = 1; } else { writeFileSync(file, text); console.log(`${Object.keys(SHIPS).length} ships written, ${Math.round(text.length / 1024)} KB`); }
