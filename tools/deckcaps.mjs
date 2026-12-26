/* Flies every carrier with her deck full and writes how full it may be without slowing down the flying: src/sim/deckcaps.ts.
   node tools/deckcaps.mjs [part of parts] prints the lines of that part only, so that several can run side by side. */
import { World, DT } from '../src/sim/world.ts';
import { makeWeather } from '../src/sim/weather.ts';
import { SHIPS } from '../src/sim/ships.ts';
import { launch, recall } from '../src/sim/air.ts';
import { aboard, DECKS, forget } from '../src/sim/deck.ts';
import { PLANES } from '../src/sim/planedefs.ts';
import { foot, meets } from '../src/sim/footprint.ts';
import { DeckShow } from '../src/ui/deckshow.ts';
import { CAPS } from '../src/sim/deckcaps.ts';
import { work } from '../src/sim/footprint.ts';

function fly(id) {
  const w = new World({ title: '', seed: 11, hour: 12, moon: 0.5, weather: makeWeather('clear', 4, Math.PI), depth: 4000, ships: [{ cls: id, side: 0, x: 0, y: 0, hdg: 0, ai: false, speed: 20 }] }), s = w.ships[0], d = s.deck; let up = 0, down = 0, bad = 0; const off = new Set();
  const deck = d.planes.filter((p) => p.low < 0.5).length, kinds = s.air.filter((g) => g.ready > 0).slice(0, 4); for (const g of kinds) { const t = PLANES[g.type]; launch(w, s, g.type, (t.loads.find((l) => l.role === 'cap') ?? t.loads[0]).id, kinds.length > 1 ? 2 : 4, { x: 9000, y: 9000 }); } for (const f of w.flights) f.prep = 4;
  for (let i = 0; i < 1500 / DT; i++) {
    w.over = -1; w.step(); for (const e of w.events) { if (e.k === 'takeoff') { up++; for (const p of w.planes) off.add(p.type.id); } if (e.k === 'landed') down++; } w.events.length = 0; if (i % 10) continue; if (w.t > 600) for (const f of w.flights) if (f.phase !== 'home') recall(w, f);
    const l = d.planes.filter((p) => p.low < 0.5 && p.st !== 'hangar'); for (const p of l) { if (p.h < 0.5 && p.st === 'move' && !aboard(d.spec, p.type, p.x, p.y, p.r)) bad++; const over = p.h >= 1 && (PLANES[p.type].kind === 'helo' || !!d.spec.pads); for (const q of l) if (q !== p && (over || (p.h < 6.5 && q.h < 6.5)) && (over || p.id < q.id) && meets(foot(p.type, !p.folded || over), p.x, p.y, p.r, foot(q.type, !q.folded), q.x, q.y, q.r)) bad++; }
  }
  return { deck, up, down, bad, off, store: d.spec.store?.length ?? 0 };
}
/** The show in the encyclopedia: is it ever quiet, does everything happen, and how much work is it? */
let why = '';
function show(id) {
  const D = new DeckShow({ c: SHIPS[id], deck: null, floats: null }), w = D.w, s = w.ships[0], d = s.deck, at = new Map(), seen = new Set(); let still = 0, most = 0, lift = !d.spec.lifts.length, sum = 0, peak = 0, n = 0; const step = w.step.bind(w); w.step = () => { const a = work.n; step(); if (w.t < 180) { sum += work.n - a; n++; peak = Math.max(peak, work.n - a); } };
  /* a deck that is full to the landing area is cleared before anybody can come down */ const len = d.spec.store?.some((q) => q.on) ? 6000 : 3200; for (let i = 0; i < len; i++) { if (i > 3200 && lift && seen.has('roll') && seen.has('trap')) break; D.step(0.1); let moved = w.planes.some((p) => !p.dead && Math.hypot(p.x - s.x, p.y - s.y) < 900) || d.tugs.some((t) => t.plan); for (const p of d.planes) { seen.add(p.st); if (p.low > 0.98) continue; const k = `${p.x} ${p.y} ${p.r} ${p.h} ${p.low}`; if (at.get(p.id) !== k) moved = true; at.set(p.id, k); } if (d.lifts.some((l) => l.who >= 0)) lift = true; still = moved || i >= len - 200 ? 0 : still + 0.1; most = Math.max(most, still); }
  why = [most > 20 && `quiet ${most.toFixed(0)}`, !lift && 'no lift', !seen.has('roll') && 'no roll', !seen.has('trap') && 'no trap', sum / n >= 7300 && `work ${(sum / n).toFixed(0)}`, peak >= 39000 && `peak ${peak}`].filter(Boolean).join(', '); return !why;
}
const part = +(process.argv[2] ?? 0), parts = +(process.argv[3] ?? 1);
for (const id of Object.keys(DECKS).filter((_, i) => i % parts === part)) {
  if (!SHIPS[id]?.air) continue; const go = (cap) => { CAPS[id] = cap; forget(); return fly(id); }, base = go([0, 0]), full = go([999, 1]), good = (q) => (why = '', true) && !q.bad && /* every kind gets into the air */ [...base.off].every((t) => q.off.has(t)) && q.up >= Math.max(4, Math.ceil(base.up * 0.75)) && q.down >= Math.min(base.down, Math.max(1, Math.ceil(base.down * 0.6))) && show(id);
  if (good(full)) { console.log(`ok ${id} ${full.deck} (${base.deck})`); continue; } let best = null, was = `${why}; up ${full.up}/${base.up} down ${full.down}/${base.down} bad ${full.bad}`;
  for (const files of DECKS[id].fwd?.length && full.deck > base.deck ? [1, 0] : [0]) { let last = -1; const top = files ? full.deck : go([999, 0]).deck; for (const k of [1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0]) { const n = Math.floor(top * k); if (n === last || (best && n <= best.deck && !files)) continue; last = n; const q = go([n, files]); if (good(q)) { if (!best || q.deck > best.deck) best = { deck: q.deck, cap: [n, files] }; break; } } }
  /* the usual park, if that is the fuller deck of the two */ if (best && best.deck < base.deck && good(go([0, 0]))) best = { deck: base.deck, cap: [0, 0] };
  console.log(`  ${id}: [${best?.cap ?? [0, 0]}], // ${best?.deck ?? base.deck} instead of ${full.deck}, small park ${base.deck}; ${was}${best ? '' : ' NOTHING WORKS'}`);
}
