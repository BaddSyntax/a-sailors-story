import type { Ship, World } from '../sim/world.ts';
import type { Plane } from '../sim/air.ts';
import { LIMIT } from '../sim/damage.ts';
import { aaReach } from '../sim/aa.ts';
import { TYPE_NAME } from '../sim/ships.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { KTS, clamp } from '../sim/math.ts';
import { percent, tell } from '../sim/score.ts';

export const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const km = (m: number) => (m >= 100000 ? `${Math.round(m / 1000)} km` : `${(m / 1000).toFixed(1)} km`);
export const floodOf = (s: Ship) => clamp(s.flood.reduce((a, b) => a + b, 0) / 10 / LIMIT(s), 0, 1);
/** Seen well enough to be known: with the eye, or on the practice range. */
export const known = (w: World, me: Ship, o: Ship) => (o.target && !w.veiled) || w.contact(me.side, o.id)?.src === 'visual';

/** What can be seen to be wrong with a ship, worst first. */
export function state(s: Ship): string[] {
  const li = Math.abs(s.list * 57.3), fl = floodOf(s), dead = s.mounts.filter((m) => m.hp <= 0).length;
  return [s.sunk ? 'Sinking' : s.out ? 'Out of action' : '', s.fire > 5 ? 'Fires out of control' : s.fire > 3 ? 'Major fires' : s.fire > 1 ? 'On fire' : s.fire > 0.1 ? 'Small fire' : '', li > 2 ? `Listing ${li.toFixed(0)}° to ${s.list > 0 ? 'port' : 'starboard'}` : '', fl > 0.02 ? `Flooding, ${Math.round(fl * 100)}% of what sinks it` : '', s.engine < 0.15 ? 'Engines dead' : s.engine < 0.7 ? 'Engines damaged' : '', s.steering < 0.7 ? 'Rudder damaged' : '', s.cls.radar.length && !s.radarOk ? 'Radar out' : '', dead ? `${dead} of ${s.mounts.length} weapons out` : ''].filter(Boolean);
}
/** Rounds of one battery fired and hit so far. */
export function score(s: Ship, bi: number) { const ids = new Set(s.cls.batteries[bi].mounts.map((m) => s.cls.mounts[m].w)); let fired = 0, hit = 0; for (const id of ids) { const q = s.tally.get(id); if (q) { fired += q.fired; hit += q.hit; } } return { fired, hit }; }
export const hitsText = (q?: { fired: number; hit: number }) => (q?.fired ? `${q.hit.toLocaleString('en-US')} of ${q.fired.toLocaleString('en-US')} hit, ${percent(q)}` : 'Nothing fired at it yet');

/** Everything known about the chosen target. */
export class FoePanel {
  el: HTMLElement; private body: HTMLElement; private t = 1; private last = ''; private w: World; private me: Ship;
  constructor(w: World, me: Ship) {
    this.w = w; this.me = me; this.el = document.createElement('div'); this.el.className = 'airp foe panel'; this.el.hidden = true; this.el.innerHTML = '<div class="hd"><b></b><button aria-label="Close">×</button></div><div class="fb"></div>'; this.body = this.el.querySelector('.fb')!; this.el.querySelector('button')!.addEventListener('click', () => (this.el.hidden = true));
  }
  toggle() { this.el.hidden = !this.el.hidden; this.t = 1; this.tick(0); }
  tick(dt: number) { this.t += dt; if (this.t < 0.4 || this.el.hidden) return; this.t = 0; const [n, h] = this.text(); this.el.querySelector('b')!.textContent = n; if (h !== this.last) { this.last = h; const at = this.el.scrollTop; this.body.innerHTML = h; this.el.scrollTop = at; } }
  private text(): [string, string] {
    const { w, me } = this, row = (a: string, b: string) => `<tr><th>${a}</th><td>${b}</td></tr>`, bar = (n: string, v: number, t: string) => `<div class="b"><span>${n}</span><i><u style="width:${clamp(v * 100, 0, 100)}%;background:${v > 0.66 ? '#6fbf7a' : v > 0.33 ? '#dba63f' : '#d9584a'}"></u></i><em>${t}</em></div>`;
    if (me.targetId < 0) {
      const p = w.planes.find((q) => q.uid === me.airPick) as Plane | undefined; if (!p) return ['No target', '<small>Tap an enemy, or swipe left or right over the sea.</small>']; const t = p.type, n = w.planes.filter((q) => q.flight === p.flight).length;
      return [t.name, `<small>${esc(t.job)}, ${t.nation}</small>${bar('Condition', p.hp / t.hp, `${Math.round((100 * p.hp) / t.hp)}%`)}<table>${row('In flight', `${n} aircraft`)}${row('Range', km(Math.hypot(p.x - me.x, p.y - me.y)))}${row('Height', `${Math.round(p.z / 50) * 50} m`)}${row('Speed', `${Math.round(p.v * 3.6)} km/h, top ${Math.round(t.max * 3.6)}`)}${row('Size', `${t.len} m long, ${t.span} m wide`)}</table>`];
    }
    const o = w.ships[me.targetId], c = w.contact(me.side, o.id), d = c ? Math.hypot(c.x - me.x, c.y - me.y) : 0, f = me.foes.get(o.id), mine = w.strikes.filter((k) => k.ship === o.id && k.by === me.id);
    if (!known(w, me, o)) return [c?.src === 'sonar' ? 'Sonar contact' : 'Radar contact', `<small>Not identified yet. Get within sight, or send an aircraft to look.</small><table>${row('Range', km(d))}${row('Speed', `${c ? (Math.hypot(c.vx, c.vy) / KTS).toFixed(0) : '?'} kts`)}</table><small>${hitsText(f)}</small>`];
    const k = o.cls, st = state(o), hp = clamp(o.hp / o.maxHp, 0, 1), fl = floodOf(o), arms = new Map<string, [number, number]>(); k.mounts.forEach((m, i) => { const q = arms.get(m.w) ?? [0, 0]; q[0]++; if (o.mounts[i].hp > 0) q[1]++; arms.set(m.w, q); });
    const reach = (id: string) => { const q = WEAPONS[id]; return q.kind === 'gun' ? q.maxRange : q.kind === 'dc' ? q.fwd ?? 0 : q.range; }, log = mine.slice(-7).reverse();
    return [o.name, `<small>${esc(/class/i.test(k.cls) ? k.cls : `${k.cls} class`)}, ${TYPE_NAME[k.type].toLowerCase()}, ${k.nation}, ${Math.floor(k.year)}</small><div class="lv">Condition</div>${bar('Upper works', hp, `${Math.round(hp * 100)}%`)}${bar('Fire', 1 - o.fire / 8, o.fire < 0.1 ? 'none' : o.fire > 3 ? 'major' : 'burning')}${bar('Buoyancy', 1 - fl, `${Math.round((1 - fl) * 100)}%`)}<small class="${st.length ? 'bad' : 'ok'}">${esc(st.join('. ')) || (hp > 0.98 ? 'No damage to be seen' : 'Hit, but fighting fit')}</small>
<div class="lv">Your fire</div><small>${hitsText(f)}</small>${log.map((q) => `<small class="${q.pen ? 'ok' : 'no'}">${clock(w.t - q.t)} ${esc(tell(q))}</small>`).join('')}
<div class="lv">Ship</div><table>${row('Range', `${km(d)}${o.depth > 2 ? `, ${Math.round(o.depth)} m down` : ''}`)}${row('Size', `${k.L.toFixed(0)} × ${k.B.toFixed(1)} m, ${Math.round(k.full).toLocaleString('en-US')} t`)}${row('Speed', `${(o.spd / KTS).toFixed(0)} kts now, ${k.speed} at most`)}${row('Armor', k.belt + k.deck + k.turret > 20 ? `Belt ${k.belt}, deck ${k.deck}, turrets ${k.turret} mm` : 'None to speak of')}</table>
<div class="lv">Weapons</div>${[...arms].map(([id, [n, up]]) => `<small>${up < n ? `${up} of ${n}` : n} × ${esc(WEAPONS[id].name)}${reach(id) ? `, ${km(reach(id))}` : ''}${aaReach(id) ? ', anti-air' : ''}</small>`).join('')}`];
  }
}
const clock = (s: number) => (s < 90 ? `${Math.round(s)} s ago:` : `${Math.round(s / 60)} min ago:`);
