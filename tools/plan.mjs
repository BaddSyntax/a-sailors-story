/** Checks ships built from plans.  node tools/plan.mjs [id | plans file ...] [--rules]   With nothing named, all of them; a file stands for its ships, e.g. plans_japan3. Named ships are also looked at as drawn. --rules compares the worked-out figures with the ships entered by hand. */
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const at = (f) => pathToFileURL(resolve(import.meta.dirname, '..', f)).href, a = process.argv.slice(2);
const { PLANS } = await import(at('src/sim/shipplan.ts')), { SHIPS } = await import(at('src/sim/ships.ts')), { check } = await import(at('src/tests/plancheck.ts'));
const ids = a.filter((q) => !q.startsWith('--')).flatMap((q) => (q.startsWith('plans_') ? [...readFileSync(resolve(import.meta.dirname, '../src/sim', q.endsWith('.ts') ? q : `${q}.ts`), 'utf8').matchAll(/\bid: '(\w+)'/g)].map((m) => m[1]).filter((id) => PLANS[id]) : [q])), drawn = ids.length ? await import(at('src/tests/fitcheck.ts')) : null; let hard = 0, bytes = 0, n = 0;
for (const id of ids.length ? ids : Object.keys(PLANS)) {
  if (!PLANS[id]) { console.log(`${id}: no such plan`); continue; } const r = check(id), c = SHIPS[id]; if (drawn) for (const f of drawn.fits(c, true)) if (drawn.plain(f)) r.faults.push({ hard: true, what: `${f.w} at ${((c.mounts[f.i].x / c.L) * 100 + 50).toFixed(1)}%${c.mounts[f.i].y ? (c.mounts[f.i].y > 0 ? ' port' : ' starboard') : ''}, as drawn: ${f.kind}, ${f.what}` }); n++; bytes += r.bytes; hard += r.faults.filter((f) => f.hard).length;
  console.log(`${id.padEnd(16)} ${String(Math.round(r.tris / 100) / 10).padStart(5)}k triangles  ${String(r.bytes).padStart(5)} characters  hull ${Math.round(r.tonnes)}/${c.full} t  ${c.mounts.length} mounts`); for (const f of r.faults) console.log(`    ${f.hard ? 'FAULT' : 'look '} ${f.what}`);
  if (ids.length && ids.length < 4) for (const m of c.mounts) if (m.y >= 0) console.log(`      ${m.w.padEnd(11)} ${(m.x / c.L * 100 + 50).toFixed(1).padStart(5)}%  y ${m.y.toFixed(1).padStart(5)}  z ${m.z.toFixed(1).padStart(5)}  face ${String(m.face).padStart(4)} arc ${m.arc}  ${m.b}`);
}
console.log(`${n} plans, ${hard} faults, ${Math.round(bytes / Math.max(1, n))} characters each`);
if (a.includes('--rules')) {
  const { rules, Layout } = await import(at('src/sim/shipplan.ts')), err = {}; for (const c of Object.values(SHIPS)) { if (PLANS[c.id] || ['SS', 'AK', 'PT', 'PG'].includes(c.type)) continue; const p = { ...c, dim: [c.L, c.B, c.T], t: [c.std, c.full], kts: c.speed, arm: [c.belt, c.deck, c.turret], hull: { z: [0, 6, 100, 8] }, parts: [], guns: c.mounts.map((m) => [m.w, (m.x / c.L) * 100 + 50, 0, 0]), range: undefined, crew: undefined }, r = rules(p, new Layout(p)); for (const [k, x, y] of [['accel', r.accel, c.accel], ['turn', r.turn, c.turn], ['crew', r.crew, c.crew], ['citadel length', r.citadel[1] - r.citadel[0], c.citadel[1] - c.citadel[0]], ['range', +r.range.replace(/ nm.*|,/g, ''), +(c.range.match(/^[\d,]+/)?.[0].replace(/,/g, '') ?? NaN)]]) if (y) (err[k] ??= []).push([Math.abs(x / y - 1), c.id]); }
  for (const [k, v] of Object.entries(err)) { v.sort((p, q) => q[0] - p[0]); console.log(`${k.padEnd(15)} mean error ${(100 * v.reduce((s, q) => s + q[0], 0) / v.length).toFixed(0)}% over ${v.length} ships, worst ${v.slice(0, 4).map(([e, i]) => `${i} ${(e * 100).toFixed(0)}%`).join(', ')}`); }
}
