import { World } from './sim/world.ts'; import { makeWeather } from './sim/weather.ts'; import { AMPH, landTroops, drill } from './sim/landing.ts';
const ids = process.argv[2] ? process.argv[2].split(',') : Object.keys(AMPH);
for (const id of ids) for (const mode of ['land', 'drill']) {
  const w = new World({ title: '', seed: 5, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, 1), depth: 200, beach: mode === 'land' ? { x: 0, y: 5000, hdg: 0, side: 0 } : undefined, ships: [{ cls: id, side: 0, x: 200, y: 0, hdg: 1, ai: false, speed: 1 }] } as never);
  const s = w.ships[0], l = s.landing!; s.throttle = 0.05; if (mode === 'land') console.log(id, landTroops(w, s, 100, 5000)); else drill(s); const tot = l.hold; let t1 = 0, mx = 0, bad = '';
  const T = mode === 'land' ? 6 * 3600 : 4000; const log: string[] = []; let last = '';
  for (let i = 0; i < T * 10; i++) { w.over = -1; w.step(); w.events.length = 0; mx = Math.max(mx, w.craft.length); if (!t1 && w.landed[0]) t1 = w.t; const sum = l.hold + w.craft.reduce((a, c) => a + c.troops, 0) + w.landed[0] + w.drowned[0] + w.saved[0]; if (sum !== tot) bad = 'sum ' + sum + '/' + tot; if (l.st === 'idle') break; }
  console.log(id, mode, 'min', (w.t / 60).toFixed(1), 'first', (t1 / 60).toFixed(1), 'landed', w.landed[0], '/', tot, 'max', mx, l.st, 'craft', w.craft.length, w.craft.map((c) => c.def.id + ':' + c.st).join(), bad);
}
