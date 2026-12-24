import { SHIPS, TYPE_NAME } from '../sim/ships.ts';
import { className } from '../sim/classnames.ts';
import { byName, listName } from '../sim/listing.ts';
import { PLANES, type PlaneType } from '../sim/planedefs.ts';
import { GEARS, type Gear } from '../sim/gear.ts';
import { ARMS, armType, infoOf } from './arms.ts';

/** One entry of the encyclopedia, with what it can be filtered by. Ids start with "p:" for aircraft, "w:" for weapons and "g:" for radars, directors and electronics; ships have none. */
export interface Entry { id: string; name: string; kind: string; era: string; nation: string; type: string; find: string }
const ERAS = ['Before 1906', 'First World War', 'Second World War', 'Cold War', 'Modern'], eraOf = (y: number) => ERAS[y < 1906 ? 0 : y < 1920 ? 1 : y < 1950 ? 2 : y < 1992 ? 3 : 4];
const lateProp = new Set(['e2', 'p3', 'tu95', 'il38']);
const planeType = (p: PlaneType) => p.kind === 'helo' ? 'Helicopter' : /patrol|reconn|submarine/i.test(p.job) ? 'Patrol' : /scout|airborne|electronic|tanker/i.test(p.job) ? 'Scout and support' : /fighter/i.test(p.job) ? 'Fighter' : 'Bomber and attack';
/** The sections, with the word to count them by. */
export const KINDS: Record<string, [string, string]> = { Ships: ['class', 'classes'], Aircraft: ['aircraft', 'aircraft'], Weapons: ['weapon', 'weapons'], Radars: ['radar', 'radars'], 'Fire control': ['director', 'directors'], Electronics: ['system', 'systems'] };
export const gearSection = (g: Gear) => g.kind === 'radar' ? 'Radars' : g.kind === 'director' ? 'Fire control' : 'Electronics';
export const gearType = (g: Gear) => g.kind === 'radar' ? (/three|phased|volume/i.test(g.job) ? 'Three-dimensional and phased array' : /height/i.test(g.job) ? 'Height finding' : /air/i.test(g.job) && !/^surface/i.test(g.job) ? 'Air search' : /surface|boat|horizon/i.test(g.job) ? 'Surface search' : 'Target finding') : g.kind === 'director' ? (/gun|battery|anti-aircraft|mm/i.test(g.job) ? 'Gun director' : 'Missile guidance') : { sonar: 'Sonar', ew: 'Electronic warfare and decoys', nav: 'Navigation and homing', comms: 'Communications' }[g.kind];
export const ENTRIES: Entry[] = [
  ...Object.values(SHIPS).map((s) => ({ id: s.id, name: listName(s), kind: 'Ships', era: eraOf(s.year), nation: s.nation, type: TYPE_NAME[s.type], find: `${listName(s)} ${className(s)} ${s.name} ${s.cls} ${s.role ?? ''}` })),
  ...Object.values(PLANES).map((p) => ({ id: 'p:' + p.id, name: p.name, kind: 'Aircraft', era: p.year ? eraOf(p.year) : p.kind === 'prop' && !lateProp.has(p.id) ? ERAS[2] : ERAS[3], nation: p.nation, type: planeType(p), find: `${p.name} ${p.job}` })),
  ...Object.values(ARMS).map((w) => { const i = infoOf(w.id), type = armType(w); return { id: 'w:' + w.id, name: w.name, kind: 'Weapons', era: eraOf(i.year), nation: i.nation, type, find: `${w.name} ${i.designation} ${type}` }; }),
  ...Object.values(GEARS).map((g) => ({ id: 'g:' + g.id, name: g.name, kind: gearSection(g), era: eraOf(g.year), nation: g.nation, type: gearType(g), find: `${g.name} ${g.job} ${gearType(g)}` })),
].map((e) => ({ ...e, find: e.find.toLowerCase() }));

/** Ships by name, American ones by hull number; everything else by name. */
const order = (a: Entry, b: Entry) => a.kind === 'Ships' && b.kind === 'Ships' ? byName(SHIPS[a.id], SHIPS[b.id]) : a.name.localeCompare(b.name);
type Key = 'kind' | 'era' | 'nation' | 'type';
const LABEL: Record<Exclude<Key, 'kind'>, string> = { era: 'All eras', nation: 'All nations', type: 'All types' };
/** Choices last while the game is open, so leaving an entry does not lose your place. */
const pick: Record<Key, string> & { q: string } = { kind: 'Ships', era: '', nation: '', type: '', q: '' };
/** On a phone the filters fold away. */
let wide = false;
export const matches = (f: Record<Key, string> & { q: string }, skip?: Key) => ENTRIES.filter((e) => (['kind', 'era', 'nation', 'type'] as Key[]).every((k) => k === skip || !f[k] || e[k] === f[k]) && f.q.toLowerCase().split(/\s+/).every((t) => e.find.includes(t)));

/** Filters, a name dropdown, and a short list once the choice is narrow enough to read. */
export function filterBar(el: HTMLElement, id: string, open: (id: string) => void) {
  const cur = ENTRIES.find((e) => e.id === id)!; if (pick.kind !== cur.kind) { pick.kind = cur.kind; pick.type = ''; }
  if (!matches(pick).some((e) => e.id === id)) { pick.era = pick.nation = pick.type = pick.q = ''; }
  el.innerHTML = `<div class="fl2">${Object.keys(KINDS).map((k) => `<button data-k="${k}">${k}</button>`).join('')}</div><select data-f="era" aria-label="Era"></select><select data-f="nation" aria-label="Nation"></select><select data-f="type" aria-label="Type"></select><input type="search" placeholder="Search" aria-label="Search by name or class"><div class="go2"><button class="pv" aria-label="Previous">‹</button><select class="nm2" aria-label="Choose one to view"></select><button class="nx" aria-label="Next">›</button><button class="flt" aria-label="Filters">Filter</button></div><div class="cnt"></div><div class="hits"></div>`;
  const $ = <T extends HTMLElement>(s: string) => el.querySelector(s) as T, search = $<HTMLInputElement>('input'), names = $<HTMLSelectElement>('.nm2'); search.value = pick.q;
  const opt = (v: string, t: string, on: boolean) => { const o = document.createElement('option'); o.value = v; o.textContent = t; o.selected = on; return o; };
  const draw = () => {
    const hits = matches(pick), here = hits.some((e) => e.id === id);
    el.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => b.classList.toggle('on', b.dataset.k === pick.kind));
    el.querySelectorAll<HTMLSelectElement>('[data-f]').forEach((s) => { const k = s.dataset.f as 'era' | 'nation' | 'type', n = new Map<string, number>(); for (const e of matches(pick, k)) n.set(e[k], (n.get(e[k]) ?? 0) + 1); const vals = [...n.keys()]; vals.sort((a, b) => k === 'era' ? ERAS.indexOf(a) - ERAS.indexOf(b) : a.localeCompare(b)); s.replaceChildren(opt('', LABEL[k], !pick[k]), ...vals.map((v) => opt(v, `${v} (${n.get(v)})`, pick[k] === v))); if (pick[k] && !n.has(pick[k])) s.append(opt(pick[k], `${pick[k]} (0)`, true)); s.classList.toggle('set', !!pick[k]); });
    names.replaceChildren(...(here ? [] : [opt('', hits.length ? 'Choose…' : 'Nothing matches', true)])); const groups = new Map<string, HTMLOptGroupElement>();
    for (const e of [...hits].sort(order)) { let g = groups.get(e.type); if (!g) { g = document.createElement('optgroup'); g.label = e.type; groups.set(e.type, g); } g.append(opt(e.id, e.name, e.id === id)); } names.append(...[...groups.keys()].sort().map((k) => groups.get(k)!));
    $('.cnt').textContent = `${hits.length} ${KINDS[pick.kind][hits.length === 1 ? 0 : 1]}`;
    $('.hits').replaceChildren(...(hits.length <= 12 ? [...hits].sort(order) : []).map((e) => { const b = document.createElement('button'); b.textContent = b.title = e.name; b.classList.toggle('on', e.id === id); b.addEventListener('click', () => open(e.id)); return b; }));
    return hits;
  };
  const changed = () => { const hits = draw(); if (hits.length && !hits.some((e) => e.id === id)) open(names.options[1].value); };
  const step = (d: number) => { const o = [...names.options].filter((q) => q.value); if (!o.length) return; const i = o.findIndex((q) => q.value === id); open(o[(i + d + o.length) % o.length].value); };
  el.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => b.addEventListener('click', () => { if (pick.kind === b.dataset.k) return; pick.kind = b.dataset.k!; pick.type = ''; pick.q = ''; if (!matches(pick).length) pick.nation = pick.era = ''; changed(); }));
  el.querySelectorAll<HTMLSelectElement>('[data-f]').forEach((s) => s.addEventListener('change', () => { pick[s.dataset.f as Key] = s.value; changed(); }));
  search.addEventListener('input', () => { pick.q = search.value.trim(); draw(); }); search.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') changed(); });
  names.addEventListener('change', () => names.value && open(names.value)); $('.pv').addEventListener('click', () => step(-1)); $('.nx').addEventListener('click', () => step(1)); $('.flt').addEventListener('click', () => { wide = !wide; el.classList.toggle('wide', wide); }); el.classList.toggle('wide', wide); draw();
  const on = $('[data-k].on'); on.parentElement!.scrollLeft = on.offsetLeft - 60;
}
