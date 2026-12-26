import type { Ship, World } from '../sim/world.ts';
import type { Flight, Plane } from '../sim/air.ts';
import type { MslRun } from '../sim/missiles.ts';
import { POSTS } from '../sim/ashore.ts';
import { parked, stripAir } from '../sim/airfield.ts';
import { BOMBS, PLANES } from '../sim/planedefs.ts';
import { TYPE_NAME } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { burn, plant, reach, storeName } from '../sim/stores.ts';
import { nukesLeft } from '../sim/nuclear.ts';
import { KTS, clamp } from '../sim/math.ts';
import { tell } from '../sim/score.ts';
import { esc, floodOf, km, state } from './foe.ts';

/** Anything that can be looked at: a ship, a flight of aircraft or one of them, a missile, a position ashore, the airstrip, a landing craft, a squad. */
export interface Subject { k: 'ship' | 'flight' | 'plane' | 'msl' | 'site' | 'strip' | 'craft' | 'squad'; id: number }
export interface Spot { x: number; y: number; z: number; hdg: number; v: number; /** metres across */ size: number; name: string; side: number }
export const same = (a: Subject | null, b: Subject | null) => !!a && !!b && a.k === b.k && a.id === b.id;

const inFlight = (w: World, id: number) => w.planes.filter((p) => p.flight.id === id && !p.dead);
const planeName = (p: Plane) => p.type.name;
/** Where it is now, or null once it is gone. */
export function spotOf(w: World, q: Subject): Spot | null {
  if (q.k === 'ship') { const s = w.ships[q.id]; return s ? { x: s.x, y: s.y, z: -s.depth, hdg: s.hdg, v: s.spd, size: s.cls.L, name: s.name, side: s.side } : null; }
  if (q.k === 'flight' || q.k === 'plane') { const l = q.k === 'plane' ? w.planes.filter((p) => p.uid === q.id && !p.dead) : inFlight(w, q.id), p = l[0]; return p ? { x: p.x, y: p.y, z: p.z, hdg: p.hdg, v: p.v, size: Math.max(p.type.len, p.type.span) * (l.length > 1 ? 2.4 : 1), name: l.length > 1 ? `${l.length} × ${planeName(p)}` : planeName(p), side: p.side } : null; }
  if (q.k === 'msl') { const m = w.missiles.find((o) => o.uid === q.id && !o.dead); return m ? { x: m.x, y: m.y, z: m.z, hdg: m.hdg, v: m.v, size: Math.max(6, m.w.len), name: m.w.name.replace(/,.*/, ''), side: m.side } : null; }
  if (q.k === 'craft') { const c = w.craft.find((o) => o.uid === q.id); return c ? { x: c.x, y: c.y, z: c.z, hdg: c.hdg, v: c.v, size: c.def.len, name: c.def.name, side: c.side } : null; }
  const g = w.ground; if (!g) return null;
  if (q.k === 'strip') { const s = w.strip; return s ? { x: s.x, y: s.y, z: 4, hdg: s.hdg, v: 0, size: 420, name: `${g.zone.name} airstrip`, side: s.side } : null; }
  if (q.k === 'site') { const s = g.sites.find((o) => o.id === q.id); return s ? { x: s.x, y: s.y, z: 3, hdg: s.face, v: 0, size: 60, name: POSTS[s.kind].name, side: 1 - g.side } : null; }
  const s = g.squads.find((o) => o.uid === q.id); return s ? { x: s.x, y: s.y, z: 3, hdg: s.hdg, v: s.v, size: 50, name: s.kind === 'tank' ? 'Tanks' : 'Rifle platoon', side: g.side } : null;
}
/** Everything the arrows step through: ships, then flights, then the airstrip, positions and troops ashore, and one craft of each wave. */
export function subjects(w: World): Subject[] {
  const out: Subject[] = w.ships.filter((s) => !s.sunk).map((s) => ({ k: 'ship', id: s.id })); for (const f of w.flights) if (inFlight(w, f.id).length) out.push({ k: 'flight', id: f.id });
  if (w.strip) out.push({ k: 'strip', id: 0 }); if (w.ground) { for (const s of w.ground.sites) if (s.men > 0) out.push({ k: 'site', id: s.id }); for (const s of w.ground.squads) if (s.men > 0) out.push({ k: 'squad', id: s.uid }); }
  const waves = new Set<string>(); for (const c of w.craft) { const k = `${c.home}/${c.wave}/${c.def.name}`; if (waves.has(k)) continue; waves.add(k); out.push({ k: 'craft', id: c.uid }); } return out;
}
export function step(w: World, now: Subject, d: number): Subject {
  const l = subjects(w); if (!l.length) return now; const p = now.k === 'plane' ? w.planes.find((q) => q.uid === now.id) : undefined, at = p ? { k: 'flight' as const, id: p.flight.id } : now; let i = l.findIndex((q) => same(q, at)); if (i < 0) i = d > 0 ? -1 : l.length; return l[(i + d + l.length) % l.length];
}
/** What lies under a tap. `at` gives a thing's place on the screen, and `scale` metres to a pixel there. */
export function under(w: World, px: number, py: number, at: (x: number, y: number, z: number) => { x: number; y: number; mpp: number } | null): Subject | null {
  let best: Subject | null = null, bd = 0; const near = (q: Subject, x: number, y: number, z: number, size: number, slack: number) => { const p = at(x, y, z); if (!p) return; const d = Math.hypot(p.x - px, p.y - py) - Math.min(140, (size * 0.45) / p.mpp) - slack; if (d < bd) { bd = d; best = q; } };
  for (const p of w.planes) if (!p.dead) near({ k: 'plane', id: p.uid }, p.x, p.y, p.z, p.type.len, 14); for (const m of w.missiles) if (!m.dead) near({ k: 'msl', id: m.uid }, m.x, m.y, m.z, m.w.len, 10); if (best) return best;
  for (const c of w.craft) near({ k: 'craft', id: c.uid }, c.x, c.y, c.z, c.def.len, 8); if (best) return best;
  for (const s of w.ships) if (!s.sunk || s.sinkT < 60) near({ k: 'ship', id: s.id }, s.x, s.y, -s.depth, s.cls.L, 14); if (best) return best;
  const g = w.ground; if (!g) return null; for (const s of g.sites) near({ k: 'site', id: s.id }, s.x, s.y, 2, 30, 12); for (const s of g.squads) near({ k: 'squad', id: s.uid }, s.x, s.y, 2, 30, 10); if (best) return best;
  if (w.strip) near({ k: 'strip', id: 0 }, w.strip.x, w.strip.y, 2, 700, 10); return best;
}

const row = (a: string, b: string) => `<tr><th>${a}</th><td>${b}</td></tr>`, part = (t: string) => `<div class="lv">${t}</div>`, pc = (v: number) => `${Math.round(clamp(v, 0, 1) * 100)}%`, n0 = (v: number) => (v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(v < 10 ? 1 : 0)), kts = (v: number) => `${Math.round(Math.abs(v) / KTS)} kts`;
const bar = (n: string, v: number, t: string) => `<div class="b"><span>${n}</span><i><u style="width:${clamp(v * 100, 0, 100)}%;background:${v > 0.6 ? '#6fbf7a' : v > 0.3 ? '#dba63f' : '#d9584a'}"></u></i><em>${t}</em></div>`;
const sides = (n: number) => (n === 0 ? 'Blue side' : 'Red side');
const armName = (id: string) => BOMBS[id]?.name ?? WEAPONS[id]?.name ?? id;

/** Title and particulars of whatever is being watched, with nothing held back. */
export function describe(w: World, q: Subject): [string, string] {
  const at = spotOf(w, q); if (!at) return ['Gone', '<small>Lost, or back aboard.</small>'];
  if (q.k === 'ship') return [at.name, shipText(w, w.ships[q.id])];
  if (q.k === 'plane') return [at.name, planeText(w, w.planes.find((p) => p.uid === q.id)!)];
  if (q.k === 'flight') return [at.name, flightText(w, w.flights.find((f) => f.id === q.id) ?? inFlight(w, q.id)[0].flight)];
  if (q.k === 'msl') { const m = w.missiles.find((o) => o.uid === q.id)! as MslRun, own = w.ships[m.from], tgt = m.air ? w.planes.find((p) => p.uid === m.tgt)?.type.name ?? w.missiles.find((p) => p.uid === m.tgt)?.w.name : w.ships[m.tgt]?.name; return [at.name, `<small>${sides(m.side)}, from ${esc(own?.name ?? '')}</small><table>${row('After', esc(tgt ?? 'nothing yet'))}${row('Speed', `Mach ${(m.v / 340).toFixed(1)}`)}${row('Height', `${Math.round(m.z)} m`)}${row('Flown', km(m.run))}${row('Warhead', m.nuke && m.w.nuke ? `${m.w.nuke} kt nuclear` : `${m.w.warhead} kg`)}</table>`]; }
  if (q.k === 'craft') { const c = w.craft.find((o) => o.uid === q.id)!; return [at.name, `<small>${sides(c.side)}, from ${esc(w.ships[c.home]?.name ?? '')}</small>${bar('Condition', c.hp / c.def.hp, pc(c.hp / c.def.hp))}${bar('Fuel', c.fuel, pc(c.fuel))}<table>${row('Troops', `${Math.round(c.troops)}`)}${row('Speed', kts(c.v))}</table>`]; }
  const g = w.ground!;
  if (q.k === 'strip') { const s = w.strip!, up = w.planes.filter((p) => p.flight.strip && !p.dead).length; return [at.name, `<small>${sides(s.side)}, ${s.flag.nation}</small>${part('Condition')}${bar('Runway', 1 - s.holes / 2, s.closed ? 'closed' : s.holes > 0.05 ? 'cratered' : 'open')}${bar('Aircraft', stripAir(w, s) / Math.max(1, s.n0), `${stripAir(w, s)} of ${s.n0}`)}${part('Aircraft')}<table>${s.air.map((a) => row(esc(PLANES[a.type].name), `${a.ready} ready${a.turn.length ? `, ${a.turn.length} being serviced` : ''}`)).join('')}</table><small>${up} in the air, ${parked(s).length} parked, ${s.burnt} burnt on the ground</small>`]; }
  if (q.k === 'site') { const s = g.sites.find((o) => o.id === q.id)!; return [at.name, `<small>${sides(1 - g.side)}, guarding ${esc(g.goals[s.goal]?.name ?? 'the shore')}</small>${bar('Garrison', s.men / s.men0, `${Math.round(s.men)} of ${s.men0}`)}<table>${row('State', s.men <= 0 ? 'Silenced' : s.supp > 0.4 ? 'Heads down under fire' : 'Fighting')}${row('Reach', km(POSTS[s.kind].range))}</table>`]; }
  const s = g.squads.find((o) => o.uid === q.id)!; return [at.name, `<small>${sides(g.side)}</small>${bar('Strength', s.men / s.men0, `${Math.round(s.men)} of ${s.men0}`)}<table>${row('Doing', { move: 'Moving up', ready: 'Waiting for the word', assault: 'Attacking', hold: 'Holding' }[s.st])}</table>`];
}
function shipText(w: World, o: Ship): string {
  const k = o.cls, st = state(o), hp = clamp(o.hp / o.maxHp, 0, 1), fl = floodOf(o), p = plant(k), v = o.avn, hits = w.strikes.filter((q) => q.ship === o.id).slice(-5).reverse(), tgt = o.bats.map((b) => b.targetId).find((i) => i >= 0), up = w.planes.filter((q) => q.flight.home === o.id && !q.flight.strip && !q.dead);
  const mags = k.batteries.map((d, i) => { const full = d.mounts.reduce((a, m) => a + (k.mounts[m].rounds ?? WEAPONS[k.mounts[m].w].rounds), 0), left = d.mounts.reduce((a, m) => a + o.mounts[m].ammo, 0), ok = d.mounts.filter((m) => o.mounts[m].hp > 0).length, hot = nukesLeft(o, i); return bar(`${esc(d.label)}${d.side ? (d.side === 'P' ? ' port' : ' stbd') : ''}`, left / Math.max(1, full), `${n0(left)}${hot ? `, ${hot} nuclear` : ''}${ok < d.mounts.length ? `, ${ok}/${d.mounts.length} up` : ''}`); });
  return `<small>${sides(o.side)}. ${esc(/class/i.test(k.cls) ? k.cls : `${k.cls} class`)}, ${TYPE_NAME[k.type].toLowerCase()}, ${k.nation}, ${Math.floor(k.year)}</small>${part('Condition')}${bar('Upper works', hp, pc(hp))}${bar('Fire', 1 - o.fire / 8, o.fire < 0.1 ? 'none' : o.fire > 3 ? 'major' : 'burning')}${bar('Buoyancy', 1 - fl, pc(1 - fl))}${bar('Engines', o.engine, pc(o.engine))}<small class="${st.length ? 'bad' : 'ok'}">${esc(st.join('. ')) || (hp > 0.98 ? 'No damage' : 'Hit, but fighting fit')}</small>${hits.map((q) => `<small class="no">${esc(tell(q))}</small>`).join('')}`
    + `${part('Now')}<table>${row('Speed', k.hover ? 'Hovering' : `${kts(o.spd)} of ${k.speed}`)}${o.depth > 1 ? row('Depth', `${Math.round(o.depth)} m`) : ''}${row('Engaging', tgt === undefined ? 'Nobody' : esc(w.ships[tgt].name))}${row('Score', `${o.kills} sunk, ${o.airKills} aircraft and missiles down, ${o.hits} hits from ${o.shots.toLocaleString('en-US')} rounds`)}</table>`
    + `${part('Fuel')}${p.kind === 'nuclear' ? '<small>Reactors: no limit</small>' : `${bar('Bunkers', o.fuel / p.bunkers, `${n0(o.fuel)} t`)}<small>${n0(burn(o))} t an hour${Number.isFinite(reach(o)) && reach(o) > 1 ? `, ${n0(reach(o))} nm left at this speed` : ''}</small>`}${part('Magazines')}${mags.join('')}`
    + (v ? `${part('Aircraft')}<table>${o.air.map((a) => row(esc(PLANES[a.type].name), `${a.ready} ready${a.turn.length ? `, ${a.turn.length} being serviced` : ''}`)).join('')}${up.length ? row('In the air', `${up.length}`) : ''}</table>${bar(k.year < 1950 ? 'Avgas' : 'Jet fuel', v.gas / v.gasMax, `${n0(v.gas)} t`)}${Object.entries(v.ordMax).filter(([, m]) => m > 0).map(([id, m]) => bar(esc(storeName(id)), (v.ord[id] ?? 0) / m, `${v.ord[id] ?? 0}`)).join('')}` : '');
}
const DOING: Record<Plane['mode'], string> = { climb: 'Climbing out', fly: 'On its way', run: 'Attacking', dive: 'Diving on the target', egress: 'Getting clear', land: 'Going home', tank: 'Refuelling in the air' };
const errand = (w: World, f: Flight) => `${f.load.label}${f.targetId >= 0 ? `, after ${w.ships[f.targetId].name}` : ''}`;
function planeText(w: World, p: Plane): string {
  const t = p.type, home = w.ships[p.flight.home], left = p.stores.filter((s) => s.n > 0);
  return `<small>${sides(p.side)}. ${esc(t.job)}, ${p.flight.strip ? 'from the airstrip' : p.flight.base ? 'from an airfield ashore' : `from ${esc(home?.name ?? '')}`}</small>${part('Condition')}${bar('Airframe', p.hp / t.hp, pc(p.hp / t.hp))}${bar('Fuel', p.fuel / t.endurance, `${Math.round(p.fuel / 60)} min`)}${part('Stores')}${left.length ? left.map((s) => `<small>${s.n} × ${esc(armName(s.w))}</small>`).join('') : `<small>${p.flight.load.stores.length ? 'Nothing left on the racks' : 'None carried'}</small>`}${t.guns ? `<small>Guns: ${Math.round(p.ammo)} s of fire</small>` : ''}${p.buoys > 0 ? `<small>${p.buoys} sonobuoys</small>` : ''}`
    + `${part('Now')}<table>${row('Doing', p.dip ? 'Sonar in the water' : DOING[p.mode])}${row('Orders', esc(errand(w, p.flight)))}${row('Height', `${Math.round(p.z / 10) * 10} m`)}${row('Speed', `${Math.round(p.v * 3.6)} km/h, top ${Math.round(t.max * 3.6)}`)}</table>`;
}
function flightText(w: World, f: Flight): string {
  const l = inFlight(w, f.id), lead = l[0], sum = new Map<string, number>(); for (const p of l) for (const s of p.stores) if (s.n > 0) sum.set(s.w, (sum.get(s.w) ?? 0) + s.n);
  return `<small>${sides(f.side)}, ${f.strip ? 'from the airstrip' : f.base ? 'from an airfield ashore' : `from ${esc(w.ships[f.home]?.name ?? '')}`}</small><table>${row('Orders', esc(errand(w, f)))}${row('Aircraft', `${l.length} flying${f.left ? `, ${f.left} to launch` : ''}${f.lost ? `, ${f.lost} lost` : ''}`)}${row('Height', `${Math.round(lead.z / 10) * 10} m`)}${row('Speed', `${Math.round(lead.v * 3.6)} km/h`)}</table>${part('Stores')}${[...sum].map(([id, n]) => `<small>${n} × ${esc(armName(id))}</small>`).join('') || `<small>${f.load.stores.length ? 'Nothing left on the racks' : 'None carried'}</small>`}${part('Aircraft, and fuel left')}${l.map((p, i) => bar(`No. ${i + 1}`, p.hp / p.type.hp, `${Math.round(p.fuel / 60)} min`)).join('')}`;
}

/** The sheet that lies open beside a watched battle. */
export class LookPanel {
  el: HTMLElement; private t = 1; private last = ''; private w: World; private of: () => Subject;
  constructor(w: World, of: () => Subject) { this.w = w; this.of = of; this.el = document.createElement('div'); this.el.className = 'airp foe look panel'; this.el.hidden = true; this.el.innerHTML = '<div class="hd"><b></b><button aria-label="Close">×</button></div><div class="fb"></div>'; this.el.querySelector('button')!.addEventListener('click', () => (this.el.hidden = true)); }
  toggle() { this.el.hidden = !this.el.hidden; this.now(); }
  open() { this.el.hidden = false; this.now(); }
  now() { this.t = 1; this.tick(0); }
  tick(dt: number) { this.t += dt; if (this.t < 0.4 || this.el.hidden) return; this.t = 0; const [n, h] = describe(this.w, this.of()), b = this.el.querySelector('b')!; if (b.textContent !== n) b.textContent = n; if (h !== this.last) { this.last = h; const at = this.el.scrollTop; this.el.querySelector('.fb')!.innerHTML = h; this.el.scrollTop = at; } }
}
