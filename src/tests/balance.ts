// Not a test: prints how AI battles play out. Usage: node src/tests/balance.ts <briefId|watch> <runs>
import { World } from '../sim/world.ts';
import { BRIEFS, watchBattle } from '../sim/scenarios.ts';
const id = process.argv[2] ?? 'duel', n = +(process.argv[3] ?? 4), T0 = Date.now();
for (let k = 0; k < n && Date.now() - T0 < 50000; k++) {
  const w = new World(id === 'watch' ? watchBattle(k + 1) : BRIEFS.find((b) => b.id === id)!.make(k + 1));
  const log: string[] = [], vb = process.argv[4] === 'v'; let shot = [0, 0], ssm = 0;
  for (const s of w.ships) { s.ai = true; for (const q of s.bats) q.auto = true; }
  const st = Date.now(); let first = 0;
  while (w.t < 7200 && w.over < 0) { w.step(); if (!first && w.ships.some((s) => s.hits)) first = w.t; for (const e of w.events) { if (e.k === 'airkill' && e.plane) shot[0]++; else if (e.k === 'airkill') shot[1]++; else if (e.k === 'mlaunch') ssm++; if (vb && e.k === 'msg') log.push(`${(w.t / 60).toFixed(1)} [${e.side}] ${e.text}`); } w.events.length = 0; }
  console.log(`${id}#${k + 1} ${w.weather.kind} ${w.hour.toFixed(1)}h end ${(w.t / 60).toFixed(0)}min winner ${w.over} firstHit ${(first / 60).toFixed(0)}min cpu ${Date.now() - st}ms air ${w.planes.length} up, ${shot[0]} planes ${shot[1]} missiles shot down of ${ssm} fired | ` + w.ships.map((s) => `${s.name}[${s.side}] hp${((100 * s.hp) / s.maxHp).toFixed(0)}% fl${(s.flood.reduce((a, b) => a + b, 0) * 10).toFixed(0)}% h${s.hits}/${s.shots}`).join('; ')); if (vb) console.log(log.filter((l, i) => l !== log[i - 1]).slice(0, +(process.argv[5] ?? 150)).join('\n'));
}
