/** Checks submarines built from plans.  node tools/subplan.mjs [id ...]   With no ids, all of them. */
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const at = (f) => pathToFileURL(resolve(import.meta.dirname, '..', f)).href, { SHIPS } = await import(at('src/sim/ships.ts')), { SUBPLANS } = await import(at('src/sim/subplan.ts')), { check } = await import(at('src/tests/subcheck.ts'));
let n = 0, bad = 0; for (const id of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(SUBPLANS)) { if (!SUBPLANS[id]) { console.log(`${id}: no such plan`); continue; } const r = check(id); n++; bad += r.faults.length; console.log(`${id.padEnd(13)} ${(r.tris / 1000).toFixed(1).padStart(5)}k triangles  hull ${Math.round(r.t)}/${SHIPS[id].full} t  ${SHIPS[id].mounts.length} mounts`); for (const f of r.faults.slice(0, 12)) console.log('    ' + f); }
console.log(`${n} submarines, ${bad} faults`);
