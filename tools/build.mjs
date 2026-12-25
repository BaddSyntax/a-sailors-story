/** Builds game/index.html, the public game, and, where there is a folder `private`, game/ass.html with the units in it. Stops if anything of the private ones is found in the public file.  node tools/build.mjs */
import { build } from 'vite';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
const root = resolve(import.meta.dirname, '..'), own = join(root, 'private/words.txt');
await build({ configFile: join(root, 'vite.config.ts') });
if (existsSync(join(root, 'private/data.ts'))) {
  await build({ configFile: join(root, 'vite.config.ts'), mode: 'private' });
  const page = readFileSync(join(root, 'game/index.html'), 'utf8').toLowerCase().replace('- pomone; - prometheus; - proserpine', ''/* the Pelorus class cruiser of 1898 */), words = existsSync(own) ? readFileSync(own, 'utf8').toLowerCase().split(/\s*\n\s*/).filter(Boolean) : [], found = words.filter((w) => page.includes(w));
  if (found.length) { console.error('PRIVATE WORDS IN index.html: ' + found.join(', ')); process.exitCode = 1; } else console.log(`index.html has none of ${words.length} private words`);
}
