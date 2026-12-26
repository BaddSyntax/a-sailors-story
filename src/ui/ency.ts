import { outfit, type Outfit } from '../sim/outfit.ts';
import { sisterLabel, sistersOf } from '../sim/sisters.ts';
import { loadsOf } from '../sim/shiploads.ts';
import { wingsOf } from '../sim/wings.ts';
import { liveriesOf } from '../render/liveries.ts';
import { FITS } from '../sim/fits.ts';
import { partOf } from '../sim/cells.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { SUBPLANS } from '../sim/subplan.ts';
import { FATE, madeUp, planeFate, shipFate, type Fate } from '../sim/unbuilt.ts';
import { serviceText } from '../sim/service.ts';
import { ENTRIES, KINDS, filterBar, gearSection, gearType } from './filters.ts';
import { ARMS, armType, figures, holes, infoOf, kg, km, paintOf, planesWith, roundsOf, shipsWith } from './arms.ts';
import type { Look, Showroom } from './showroom.ts';
import { SHIPS, TYPE_NAME } from '../sim/ships.ts';
import type { ShipClass } from '../sim/ships.ts';
import { className } from '../sim/classnames.ts';
import { sortOfShip } from './facets.ts';
import { batchOf, family } from '../sim/batches.ts';
import { byName, listName } from '../sim/listing.ts';
import { GEARS } from '../sim/gear.ts';
import type { Gear } from '../sim/gear.ts';
import { PLANES } from '../sim/planedefs.ts';
import { AMPH, CRAFT } from '../sim/landing.ts';
import { VEHICLES } from '../sim/vehicles.ts';
import { KTS } from '../sim/math.ts';
import { buildHull } from '../render/hulls.ts';

/** "Iowa class", but "Kawasaki tanker" as it is. */
export const classLine = (c: ShipClass) => className(c) + (/ship|tanker|refit|\(/i.test(className(c)) ? '' : ' class');

/** The catalogue item a sensor named on a ship's data sheet stands for, if there is one. */
export function gearNamed(text: string, nation: string): Gear | undefined {
  const flat = (s: string) => ` ${s.toLowerCase().replace(/an\//g, '').replace(/[^a-z0-9]+/g, ' ').replace(/(\d)([a-z])\b/g, '$1').trim()} `, t = flat(text), own = nation === 'Russia' ? 'USSR' : nation;
  const names = (g: Gear) => { const [a, b] = g.name.replace(/^AN\/| CAS$/g, '').split(' ('), o = [flat(a.split(/ with | \/ |\//)[0])]; for (const q of (b ?? '').replace(')', '').split(',')) if (q.trim().length > 2) o.push(flat(q)); for (const q of a.split(/ with | \/ /).slice(1)) if (/[a-z]/i.test(q)) o.push(flat(q)); return o.filter((x) => x.trim().length > 1); };
  let best: Gear | undefined, n = 0; for (const g of Object.values(GEARS)) for (const q of names(g)) { if (!t.includes(q) || (g.nation !== own && !/\d/.test(q))) continue; if (/^ (type|mk) \d+ $/.test(q) && g.nation !== own) continue; if (q.length > n) { n = q.length; best = g; } } return best;
}

/** What is fitted to each class, read from the models. They take a while to build, so this is done a hull at a time. */
const fitted = new Map<string, Map<string, number>>();
function gearOf(c: ShipClass): Map<string, number> {
  let m = fitted.get(c.id); if (m) return m; m = new Map(); for (const f of buildHull(c).fitted) m.set(f.id, (m.get(f.id) ?? 0) + 1);
  for (const n of [...c.radar.map((r) => r.name), ...(c.tow ? [c.tow.name] : [])]) { const g = gearNamed(n, c.nation); if (g && !m.has(g.id)) m.set(g.id, 0); } fitted.set(c.id, m); return m;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const link = (id: string, name: string) => `<button class="lk" data-o="${id}">${esc(name)}</button>`, dim = (s: string) => `<span class="dm">${s}</span>`;
const row = (a: string, b: string) => `<tr><th>${a}</th><td>${b}</td></tr>`, table = (r: string[]) => (r.length ? `<table>${r.join('')}</table>` : ''), part = (t: string, r: string[]) => (r.length ? `<h3>${t}</h3>${table(r)}` : '');
const title = (name: string, sub: string, text = '') => `<h2>${esc(name)}</h2><div class="dm">${esc(sub)}</div>${text ? `<p>${esc(text)}</p>` : ''}`;
const VIEWS: [Look, string][] = [['orbit', 'Orbit'], ['top', 'Top'], ['side', 'Side'], ['below', 'Below']];

const never = (f?: Fate) => (f ? `<p class="never"><b>${f[0].toUpperCase() + f.slice(1)}</b>${FATE[f]}</p>` : '');
export class Ency {
  room: Showroom; id = ''; private host: { menu: () => void; tick: () => void; show: (e: HTMLElement) => void; drive: (ship: string, fit: Outfit) => void }; private page: HTMLElement | null = null; private trail: { id: string; at: number }[] = []; private one = -1; private job = 0;
  constructor(room: Showroom, host: Ency['host']) { this.room = room; this.host = host; room.same = true; }
  private $<T extends HTMLElement>(q: string) { return this.page!.querySelector(q) as T; }

  /** Open an entry by id. `via` is set when a link on another page was followed, so that there is a way back. */
  open(id: string, via = false, scroll = 0) {
    if (via && this.id) this.trail.push({ id: this.id, at: this.$('.info')?.scrollTop ?? 0 }); const fresh = !this.page?.isConnected; this.id = id; this.one = -1; this.job++;
    if (fresh) {
      const t = document.createElement('template'); t.innerHTML = `<div class="page clear"><div class="bar"><h2>Encyclopedia</h2><button id="back">Back</button></div><div class="ency"><div class="list"></div><div class="mid"><div class="tags"></div><div class="views"><div class="tst"></div>${VIEWS.map(([k, n]) => `<button data-v="${k}">${n}</button>`).join('')}<button data-t="hangar" id="hg">Hangar</button><button data-t="well" id="wl">Vehicle deck</button><button data-t="sonar" id="snr">Tow array</button><button data-t="fire:" id="fire">Fire</button><button data-t="same" id="sc">Same scale</button><button data-t="open" id="tt">Test</button><button id="vo" aria-label="Zoom out">−</button><button id="vi" aria-label="Zoom in">+</button><small></small></div></div><div class="info"></div></div></div>`;
      this.page = t.content.firstElementChild as HTMLElement; this.$('#back').addEventListener('click', () => { this.host.tick(); this.trail = []; this.id = ''; this.host.menu(); });
      this.page.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-o],[data-r],[data-v],[data-b],[data-d],[data-t],#vi,#vo'); if (!b) return; this.host.tick(); const d = b.dataset; if (d.t) { if (d.t === 'open') { this.testing = !this.testing; this.tests(); } else if (d.t === 'same') { this.room.same = !this.room.same; const q = this.id; this.room.id = 'x'; this.room.showPlane(q.slice(2) + (this.as ? '@' + this.as : '')); this.room.view('orbit'); this.lit(); this.tests(); this.loads(); this.hint(); } else if (d.t === 'hangar') { this.room.below(); this.lit(); } else if (d.t === 'well') { this.room.dig(); this.lit(); } else if (d.t.startsWith('dive:')) { this.room.order(d.t); this.lit(); } else if (d.t === 'sonar') { this.room.stream(!this.room.sonar); this.lit(); } else { this.room.order(d.t); if (this.id.startsWith('p:')) { this.tests(); this.loads(); } } } else if (d.d) this.host.drive(d.d, this.fit); else if (d.o) this.open(d.o, true); else if (d.r) this.pick(+d.r); else if (d.v) { if (d.v === 'below') this.room.look(false); this.room.glide(d.v as Look); this.lit(); } else if (d.b) { const q = this.trail.pop(); if (q) this.open(q.id, false, q.at); } else this.room.zoomBy(b.id === 'vi' ? 1.5 : 1 / 1.5); });
    }
    if (fresh) this.page!.addEventListener('change', (e) => { const s = e.target as HTMLSelectElement; if (s.dataset.c) this.choose(s.dataset.c, s.value); });
    // Choosing from the list starts afresh; stepping through weapons or radars keeps the way back to the ship.
    filterBar(this.$('.list'), id, (i) => { this.host.tick(); if (!/^[wg]:/.test(i)) this.trail = []; this.open(i); });
    const k = id.slice(0, 2), q = id.slice(2), info = this.$('.info'), back = this.trail.at(-1), room = this.room; let body: string;
    if (k === 'p:') { if (this.fitted !== id) { this.fitted = id; this.as = ''; } room.showPlane(q + (this.as ? '@' + this.as : '')); body = this.plane(q); } else if (k === 'c:') { room.showCraft(q); body = this.vehicle(q); } else if (k === 'w:') { room.showWeapon(q); body = this.weapon(q); } else if (k === 'g:') { const g = GEARS[q]; room.showSet(q, paintOf(g.nation, g.year)); body = this.gear(g); } else { if (this.fitted !== id) { this.fitted = id; this.fit = {}; } room.show(id, this.fit); body = this.ship(outfit(SHIPS[id], this.fit)); if (body.includes('class="gs"')) body = body.replace('<!--red-->', '<div class="dm"><span class="gs">Red</span>: worked out for the game, not from a source.</div>'); }
    room.view('orbit'); if (k === 'w:' || k === 'g:' || k === 'c:') { room.az = -0.75; room.el = 0.34; } this.lit(); info.innerHTML = (back ? `<button class="bk" data-b="1">‹ Back to ${esc(ENTRIES.find((e) => e.id === back.id)?.name ?? '')}</button>` : '') + body; info.scrollTop = scroll; this.tests(); this.loads();
    if (fresh) this.host.show(this.page!); this.hint(); this.tags(); if (k === 'g:') this.carriers(q);
  }
  /** What was chosen for the ship on show: which of the class, her launchers, her air group. */
  private fit: Outfit = {}; private fitted = ''; /** country whose paint the aircraft on show wears, '' for the maker's own */ private as = '';
  private choices(c: ShipClass) {
    const base = SHIPS[c.id], sis = sistersOf(base), loads = loadsOf(base), wings = wingsOf(base), sel = (k: string, label: string, o: [string, string][], v: string) => (o.length > 1 ? `<label>${label}<select data-c="${k}">${o.map(([a, t]) => `<option value="${esc(a)}"${a === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>` : '');
    const note = loads.find((l) => l.id === (this.fit.load ?? ''))?.note, w = wings[this.fit.wing ?? 0], s = sel('name', 'Ship', sis.map((q) => [q.name, sisterLabel(q)]), c.name.replace(/ \([^)]*\)$/, '')) + sel('load', 'Weapons aboard', loads.map((l) => [l.id, l.name]), this.fit.load ?? '') + (note ? dim(esc(note)) : '') + sel('wing', 'Air group', wings.map((q, i) => [String(i), `${q.year && !q.name.includes(String(q.year)) ? q.year + ' ' : ''}${q.name}${q.trial ? ' (never embarked)' : ''}`]), String(this.fit.wing ?? 0)) + (w?.note ? dim(esc(w.note)) : ''); return s ? `<div class="fit">${s}</div>` : '';
  }
  private flyers(id: string) { const l = liveriesOf(id); return l.length > 1 ? `<div class="fit"><label>Flown by<select data-c="as">${l.map((q) => `<option value="${esc(q.key)}"${q.key === this.as ? ' selected' : ''}>${esc(q.name + (q.years ? ` (${q.years})` : ''))}</option>`).join('')}</select></label></div>` : ''; }
  private choose(k: string, v: string) { if (k === 'as') { this.as = v; const r = this.room, keep = { az: r.az, el: r.el, zoom: r.zoom, mode: r.mode }; this.open(this.id, false, this.$('.info').scrollTop); Object.assign(r, keep); this.lit(); return; } const f = { ...this.fit }; if (k === 'wing') { if (+v) f.wing = +v; else delete f.wing; } else if (k === 'load') { if (v) f.load = v; else delete f.load; } else f.name = v; this.fit = f; const r = this.room, keep = { az: r.az, el: r.el, zoom: r.zoom, mode: r.mode }, at = r.at.clone(); this.open(this.id, false, this.$('.info').scrollTop); Object.assign(r, keep); r.at.copy(at); this.lit(); }
  /** Marks the load that hangs on the aircraft. */
  private loads() { const at = this.room.show2?.load ?? -1; this.page!.querySelectorAll<HTMLElement>('.info [data-t^="load:"]').forEach((b) => { const on = b.dataset.t === 'load:' + at; b.classList.toggle('on', on); b.textContent = on ? 'Fitted' : 'Fit'; }); }
  private testing = innerWidth > 1100 && innerHeight > 640;
  /** Buttons to fire the weapons, work the aircraft and craft, and damage the ship. */
  private tests() {
    const o = this.room.orders, el = this.$('.tst'); this.$('#tt').hidden = !o.length; this.$('#fire').hidden = !o.some(([q]) => q.startsWith('fire')); this.$('#tt').classList.toggle('on', this.testing); el.hidden = !this.testing || !o.length; const rows: [string, string][] = [['shape', 'Shape'], ['load', 'Load'], ['fire', 'Fire'], ['guns', 'Guns'], ['bay', 'Bomb bay'], ['tank', 'Drop tanks'], ['gear', 'Wheels'], ['burn', 'Engine'], ['self', 'Under attack'], ['chute', 'Troops'], ['sail', 'Sails'], ['wind', 'Wind'], ['mast', 'Masts'], ['wing', this.id === 'p:mv22' ? 'Rotors' : 'Wings'], ['air', 'Aircraft'], ['land', 'Craft'], ['sea', 'Sea'], ['dive', 'Depth'], ['hurt', 'Damage']];
    el.innerHTML = rows.map(([k, n]) => { const b = o.filter(([q]) => q.startsWith(k) || (k === 'hurt' && q === 'mend')); return b.length ? `<div><b>${n}</b>${b.map(([q, l]) => `<button data-t="${q}"${q === 'mend' ? ' id="mend"' : ''}>${esc(b.length === 1 && q === 'fire:' ? 'Fire the weapon' : l)}</button>`).join('')}</div>` : ''; }).join('') + '<i id="tst"></i>';
  }
  private lit() { const sc = this.$('#sc'); sc.hidden = !this.id.startsWith('p:'); sc.classList.toggle('on', this.room.same); const q = this.$('#snr'); q.hidden = this.room.sonar === null; q.textContent = this.room.sonarName; q.classList.toggle('on', !!this.room.sonar); const h = this.$('#hg'); h.hidden = this.room.hangar === null; h.textContent = this.room.hangarName; h.classList.toggle('on', !!this.room.hangar); const v = this.$('#wl'); v.hidden = this.room.well === null; v.textContent = this.room.wellName; v.classList.toggle('on', !!this.room.well); this.page!.querySelectorAll<HTMLElement>('[data-v]').forEach((b) => b.classList.toggle('on', b.dataset.v === this.room.mode)); }
  private hint() { const g = this.room.grid; this.$('.views small').textContent = (this.id.startsWith('p:') && this.room.same && PLANES[this.id.slice(2)].len < 66 && PLANES[this.id.slice(2)].span < 72 ? 'Every aircraft is at the same scale. ' : '') + (g ? `Squares are ${g < 1 ? '10 cm' : g + ' m'}. ` : '') + 'Drag to turn. Right-drag or two fingers to move. Wheel, pinch, or + and − to zoom.'; }

  /** Look at one round alone, or at -1 go back to the mount. */
  private pick(i: number) { this.one = i; const room = this.room; room.showWeapon(this.id.slice(2), i); room.view('orbit'); room.az = i < 0 ? -0.75 : -1.2; room.el = 0.34; this.lit(); this.page!.querySelectorAll<HTMLElement>('.info [data-r]').forEach((b) => b.classList.toggle('on', +b.dataset.r! === i)); this.hint(); this.tags(); this.tests(); }
  private tags() { const el = this.$('.tags'), room = this.room; el.innerHTML = this.one >= 0 ? `<button class="rt" data-r="-1">‹ Show all</button>` : room.spots.map((s) => `<button class="tg" data-r="${s.i}">${esc(s.name)}</button>`).join(''); }

  /** Draw one picture, with the model in the clear space between the panels. */
  frame(dt: number) {
    const w = innerWidth, h = innerHeight, m = this.page?.isConnected ? this.$('.mid').getBoundingClientRect() : null; if (!m) { this.room.render(dt, 0, 0, 0); return; }
    const v = this.$('.views').getBoundingClientRect(), st = this.page!.querySelector('#tst'); if (st) { const q = this.room.range?.state ?? ''; if (st.textContent !== q) st.textContent = q; } this.room.render(dt, m.left, w - m.right, h - Math.max(m.top + 80, v.top), m.top); if (!this.$(`[data-v="${this.room.mode}"]`).classList.contains('on')) this.lit();
    const tags = this.page!.querySelectorAll<HTMLElement>('.tg'), used: number[][] = []; this.room.spots.forEach((s, i) => { const t = tags[i]; if (!t) return; let [x, y] = this.room.project(s.at); const tw = t.offsetWidth, th = t.offsetHeight; x = Math.max(tw / 2 + 4, Math.min(m.width - tw / 2 - 4, x - m.left)); y = Math.max(4, Math.min(v.top - m.top - th - 4, y - m.top + 14)); for (const u of used) if (Math.abs(u[0] - x) < (u[2] + tw) / 2 + 4 && Math.abs(u[1] - y) < th + 3) y = u[1] + (y < u[1] ? -1 : 1) * (th + 4); used.push([x, y, tw]); t.style.transform = `translate(${(x - tw / 2).toFixed(1)}px,${y.toFixed(1)}px)`; });
  }

  // ---- Pages
  private ship(c: ShipClass) {
    // Figures no source gives: worked out by the game's own rules, or made up with the ship. They are shown in red.
    const story = shipFate(c.id) === 'from fiction', sub = SUBPLANS[c.id], red = (t: string, yes = story) => (yes ? `<span class="gs" title="Worked out for the game, not from a source">${t}</span>` : t);
    const count = new Map<string, number>(), cells = new Map<string, number>(); for (const m of c.mounts) { const q = partOf(m.w), w = q?.w ?? m.w; if (q) cells.set(w, (cells.get(w) ?? 0) + (WEAPONS[m.w] as { rounds: number }).rounds); else if ((WEAPONS[m.w] as { mine?: string }).mine && this.fit.load) cells.set(w, m.rounds ?? 0); count.set(w, (count.get(w) ?? 0) + 1); } const set = gearOf(c), seen = new Set<string>();
    const arms = [...count].map(([w, n]) => { const q = ARMS[w]; return row(cells.has(w) ? `${cells.get(w)} rounds` : `${n} ×`, `<button class="fw" data-t="fire:#${w}" aria-label="Fire ${esc(q.name)}">Fire</button>${link('w:' + w, q.name)}<br>${dim(q.kind === 'gun' ? `${km(q.maxRange)}, ${q.v0} m/s, ${q.mass} kg shell, ${q.rof} rpm` : q.kind === 'torp' ? `${km(q.range)} at ${q.speed} kts, ${q.warhead} kg warhead` : q.kind === 'msl' ? `${km(q.range)}, ${Math.round(q.speed)} m/s, ${q.warhead} kg warhead${q.nuke ? `, or ${q.nuke} kt nuclear` : ''}` : q.kind === 'dc' ? `${q.charge} kg charge${q.fwd ? `, ${km(q.fwd)}` : ''}` : '')}`); });
    const sens = c.radar.map((r) => { const g = gearNamed(r.name, c.nation); if (g) seen.add(g.id); return row('Radar', `${g ? link('g:' + g.id, r.name) : esc(r.name)}<br>${dim(`${r.range} km on a large ship`)}`); });
    if (c.sonar) sens.push(row('Sonar', red(`${c.sonar.active ? `Active ${km(c.sonar.active)}, p` : 'P'}assive up to ${(c.sonar.passive / 1000).toFixed(0)} km`, true))); if (c.tow) { const g = gearNamed(c.tow.name, c.nation); if (g) seen.add(g.id); sens.push(row('Towed', g ? link('g:' + g.id, c.tow.name) : esc(c.tow.name))); }
    const rest = [...set].filter(([g]) => !seen.has(g)).map(([g, n]) => [GEARS[g], n] as const).sort((a, b) => Object.keys(KINDS).indexOf(gearSection(a[0])) - Object.keys(KINDS).indexOf(gearSection(b[0]))).map(([g, n]) => row(n > 1 ? `${n} ×` : '1 ×', `${link('g:' + g.id, g.name)}<br>${dim(esc(g.job))}`));
    return title(c.no === undefined ? listName(c) : `${c.year} ${c.name}${c.no ? ` (${c.no})` : ''}`, `${classLine(c)}${batchOf(c) && !classLine(c).includes(batchOf(c)![1]) ? `, ${batchOf(c)![1]}` : ''}, ${c.role ?? sortOfShip(c)}, ${c.nation}${/^(Project|Type)/.test(c.cls) && !c.cls.startsWith(className(c)) ? ', ' + c.cls.replace(/ \(.*/, '') : ''}`, c.blurb) + never(shipFate(c.id)) + this.choices(c) + `<!--red--><button class="td" data-d="${c.id}">Test drive<small>A dozen targets that lie still and never shoot back</small></button>`
      + table([...(shipFate(c.id) ? [] : [row('In commission', serviceText(c))]), row('Length', red(c.L.toFixed(1) + ' m')), row('Beam', red(c.B.toFixed(1) + ' m')), row('Draft', red(c.T.toFixed(1) + ' m')), row('Displacement', red(`${c.std.toLocaleString()} t standard, ${c.full.toLocaleString()} t ${c.type === 'SS' ? 'submerged' : 'full load'}`)), row('Speed', red((c.hover ? 'hovers on the spot' : c.speed + ' kts') + (c.subSpeed ? `, ${c.subSpeed} kts submerged` : ''))), row('Machinery', red(c.power)), row('Range', red(c.range)), row('Crew', red(c.crew.toLocaleString())), ...(c.belt ? [row('Armor', red(`Belt ${c.belt} mm, deck ${c.deck} mm, turrets ${c.turret} mm`))] : []), ...(c.maxDepth ? [row('Diving depth', red(c.maxDepth + ' m', story || (!!sub && !sub.depth)))] : [])])
      + part('Flights and batches', family(c).map((s) => { const [, n, d] = batchOf(s)!; return `<tr${s.id === c.id ? ' class="me"' : ''}><td>${s.id === c.id ? `<b>${esc(n)}</b>, shown here` : link(s.id, n)}<br>${dim(`${listName(s)}, ${s.L.toFixed(0)} m, ${s.full.toLocaleString()} t`)}<br>${dim(esc(d))}</td></tr>`; }))
      + part('Weapons', arms) + part('Aircraft', (c.air ?? []).map(([a, n]) => row(wingsOf(SHIPS[c.id])[this.fit.wing ?? 0]?.assumed ? `<span class="gs" title="Worked out, not from a source">${n} ×</span>` : `${n} ×`, `${link('p:' + a, PLANES[a].name)}<br>${dim(PLANES[a].job)}`))) + part('Sensors', sens) + part('Radars, directors and electronics fitted', rest);
  }
  private plane(id: string) {
    const c = PLANES[id], k = (v: number) => `${Math.round(v / KTS)} kts`;
    return title(c.name, `${c.job}, ${c.nation}`, c.blurb) + never(planeFate(id)) + this.flyers(id) + table([row('Length', c.len + ' m'), row(c.kind === 'helo' ? 'Rotor' : 'Span', c.span + ' m'), row('Crew', String(c.crew)), row('Cruise', k(c.cruise)), row('Maximum speed', k(c.max)), row('Ceiling', c.ceil.toLocaleString() + ' m'), row('Endurance', (c.endurance / 3600).toFixed(1) + ' h'), ...(c.dives ? [row('Under water', `down to ${c.dives[0].toLocaleString()} m at ${k(c.dives[1])}`)] : []), ...(c.radar ? [row('Radar', Math.round(c.radar / 1000) + ' km')] : []), ...(c.sonar ? [row('Sonar', Math.round(c.sonar / 1000) + ' km')] : [])])
      + part('Guns', FITS[id]?.guns?.map((g) => row(`${g.n * (g.both ? 2 : 1)} ×`, esc(g.name) + `<br>${dim(g.def ? 'defensive' + (g.aim === 'turret' ? ' turret' : '') : g.aim === 'side' ? 'out of the side' : 'offensive')}`)) ?? []) + part('Drop tanks', FITS[id]?.tanks?.map(([y, l]) => row(`${y ? 2 : 1} ×`, `${l.toLocaleString()} litres`)) ?? [])
      + part('Loads', c.loads.map((l, i) => `<tr><td><button class="fw" data-t="load:${i}">Fit</button>${esc(l.label)}${l.stores.length ? '<br>' + l.stores.map((s) => `${dim(s.n + ' ×')} ${link('w:' + s.w, ARMS[s.w].name)}`).join('<br>') : ''}</td></tr>`))
      + part('Carried by', Object.values(SHIPS).filter((s) => s.air?.some((a) => a[0] === id) && (!madeUp(s.id) || madeUp(id, true))).sort(byName).map((s) => row(`${s.air!.find((a) => a[0] === id)![1]} ×`, link(s.id, listName(s)))));
  }
  private vehicle(id: string) {
    const v = VEHICLES[id], d = CRAFT[id], by = Object.entries(AMPH).filter(([s, a]) => SHIPS[s] && (a.stock.some(([t]) => t === id) || a.davits.some((q) => q.craft === id)) && (!madeUp(s) || v.fiction)).map(([s, a]) => [SHIPS[s], a.stock.reduce((n, [t, k]) => n + (t === id ? k : 0), 0) + a.davits.filter((q) => q.craft === id).length] as const).sort((a, b) => byName(a[0], b[0]));
    return title(d.name, `${v.job}, ${v.nation}, ${v.year}`, v.blurb) + (v.fiction ? never('from fiction') : '') + table([row('Length', d.len + ' m'), ...(v.long ? [row('With gun', v.long + ' m')] : []), row('Width', d.beam + ' m'), ...(v.high ? [row('Height', v.high + ' m')] : []), ...(v.tons ? [row('Weight', v.tons + ' t')] : []), ...(v.legs ? [row('Legs', String(v.legs))] : []), ...(v.crew ? [row('Crew', String(v.crew))] : []), ...(v.road ? [row('Speed on a road', v.road + ' km/h')] : []), ...(d.bed ? [row('Walks at', Math.round(d.kts * 1.852) + ' km/h'), row('On the sea bed', `${Math.round(d.kts * 0.926)} km/h, down to ${d.bed} m`)] : d.land || !d.kts ? [] : [row(d.swims ? 'Speed afloat' : 'Speed', Math.round(d.kts) + ' kts')]), ...(v.reach ?? (d.land ? 0 : d.km) ? [row('Range', (v.reach ?? d.km) + ' km')] : []), ...(d.troops ? [row('Troops', String(d.troops))] : []), ...(v.arms ? [row('Weapons', esc(v.arms))] : [])])
      + part('Carried by', by.map(([s, n]) => row(`${n} ×`, link(s.id, listName(s)))));
  }
  private weapon(id: string) {
    const q = ARMS[id], i = infoOf(id), rs = roundsOf(id), gun = q.kind === 'gun' ? holes(q) : [], ships = shipsWith(id).filter(([s]) => !madeUp(s.id)), planes = planesWith(id);
    return title(q.name, `${armType(q)}, ${i.nation}, ${i.year}${i.designation !== q.name ? '. ' + i.designation : ''}`, i.description ?? '')
      + (rs.length ? `<h3>What it fires</h3><div class="rds">${rs.map((r, n) => `<button data-r="${n}">${esc(r.name)}<small>${esc(r.kind)}, ${kg(r.mass)}</small></button>`).join('')}</div>` : '') + part('Figures', figures(id).map(([a, b]) => row(a, esc(b))))
      + (gun.length ? `<h3>Penetration</h3><table class="pen"><tr><th>Range</th><th>Side</th><th>Deck</th><th>Strikes at</th><th>Flight</th></tr>${gun.map((g) => `<tr><td>${g.range / 1000} km</td><td>${Math.round(g.belt)} mm</td><td>${Math.round(g.deck)} mm</td><td>${Math.round(g.v)} m/s</td><td>${Math.round(g.tof)} s</td></tr>`).join('')}</table>` : '')
      + part('Carried by', [...ships].sort((a, b) => byName(a[0], b[0])).map(([s, n]) => row(`${n} ×`, link(s.id, listName(s))))) + part('Dropped or fired from', planes.map((p) => row(p.nation, link('p:' + p.id, p.name)))) + (ships.length || planes.length ? '' : '<p class="dm">Nothing in the game carries this yet.</p>');
  }
  private gear(g: Gear) {
    const how = { spin: 'Turns all the time', track: 'Turns to follow a target', fixed: 'Fixed' }[g.move];
    return title(g.name, `${gearType(g)}, ${g.nation}, ${g.year}`, g.blurb ?? '') + table([row('Job', esc(g.job)), ...(g.range ? [row('Reach', `${g.range} km`)] : []), row('Size', `${g.w} m wide, ${g.h} m high`), row('Mounting', how), row('In service', String(g.year))]) + '<h3>Carried by</h3><div id="carry" class="dm">Looking through the fleet…</div>';
  }
  /** Fill in the ships that carry a set, building a hull at a time so that the picture keeps moving. */
  private carriers(id: string) {
    const job = this.job, near = GEARS[id].nation, left = Object.values(SHIPS).filter((s) => !madeUp(s.id)).sort((a, b) => +(b.nation === near) - +(a.nation === near)), got: [ShipClass, number][] = [];
    const put = (done: boolean) => { const el = this.page?.querySelector('#carry'); if (!el) return; got.sort((a, b) => byName(a[0], b[0])); el.innerHTML = table(got.map(([s, n]) => row(n ? `${n} ×` : '', link(s.id, listName(s))))) + (done ? (got.length ? '' : 'No ship in the game carries this yet.') : 'Looking through the fleet…'); };
    const go = () => { if (job !== this.job || !this.page?.isConnected) return; const t = performance.now(); let hit = false; while (left.length && performance.now() - t < 12) { const c = left.shift()!, n = gearOf(c).get(id); if (n !== undefined) { got.push([c, n]); hit = true; } } if (hit || !left.length) put(!left.length); if (left.length) setTimeout(go, 30); }; setTimeout(go, 200);
  }
}
