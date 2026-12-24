// Triangle count of every table-built aircraft, or of the ones named: node tools/tris.mjs [id ...]
const { plane } = await import('../src/render/planes.ts'), { CRAFTS } = await import('../src/render/crafts.ts');
for (const id of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CRAFTS)) { const n = (s) => plane(id, s).p.length / 9; console.log(id.padEnd(12), n('flying'), 'flying', n('parked'), 'parked'); }
