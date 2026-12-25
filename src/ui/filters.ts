import { liveriesOf } from '../render/liveries.ts';
import { madeUp, planeFate, shipFate } from '../sim/unbuilt.ts';
import { SHIPS, TYPE_NAME } from '../sim/ships.ts';
import { batchOf } from '../sim/batches.ts';
import { FACETS, SORTS, FICTION, fits, mainOf, sortOfShip, valuesOf } from './facets.ts';
import { className, classTitle } from '../sim/classnames.ts';
import { sisterLabel, sistersOf } from '../sim/sisters.ts';
import { byYear, listName } from '../sim/listing.ts';
import { PLANES, type PlaneType } from '../sim/planedefs.ts';
import { GEARS, type Gear } from '../sim/gear.ts';
import { service } from '../sim/service.ts';
import { ARMS, armType, infoOf } from './arms.ts';
import { CRAFT } from '../sim/landing.ts';
import { VEHICLES } from '../sim/vehicles.ts';

/** One entry of the encyclopedia, with what it can be filtered by. Ids start with "p:" for aircraft, "w:" for weapons, "c:" for landing craft and vehicles, and "g:" for radars, directors and electronics; ships have none. */
export interface Entry { id: string; name: string; kind: string; era: string; nation: string; type: string; /** for ships, the kind within the type */ sub?: string; year: number; find: string; /** last year in commission, for ships */ last?: number }
const ERAS = ['Before 1906', 'First World War', 'Second World War', 'Cold War', 'Modern'], eraOf = (y: number) => ERAS[y < 1906 ? 0 : y < 1920 ? 1 : y < 1950 ? 2 : y < 1992 ? 3 : 4];
const lateProp = new Set(['e2', 'p3', 'tu95', 'il38']);
const planeType = (p: PlaneType) => p.kind === 'helo' ? 'Helicopter' : /patrol|reconn|submarine/i.test(p.job) ? 'Patrol' : /scout|airborne|electronic|tanker/i.test(p.job) ? 'Scout and support' : /fighter/i.test(p.job) ? 'Fighter' : 'Bomber and attack';
/** The sections, with the word to count them by. */
export const KINDS: Record<string, [string, string]> = { Ships: ['class', 'classes'], Aircraft: ['aircraft', 'aircraft'], Vehicles: ['vehicle', 'vehicles'], Weapons: ['weapon', 'weapons'], Radars: ['radar', 'radars'], 'Fire control': ['director', 'directors'], Electronics: ['system', 'systems'] };
export const gearSection = (g: Gear) => g.kind === 'radar' ? 'Radars' : g.kind === 'director' ? 'Fire control' : 'Electronics';
export const gearType = (g: Gear) => g.kind === 'radar' ? (/three|phased|volume/i.test(g.job) ? 'Three-dimensional and phased array' : /height/i.test(g.job) ? 'Height finding' : /air/i.test(g.job) && !/^surface/i.test(g.job) ? 'Air search' : /surface|boat|horizon/i.test(g.job) ? 'Surface search' : 'Target finding') : g.kind === 'director' ? (/gun|battery|anti-aircraft|mm/i.test(g.job) ? 'Gun director' : 'Missile guidance') : { sonar: 'Sonar', ew: 'Electronic warfare and decoys', nav: 'Navigation and homing', comms: 'Communications' }[g.kind];
const bare = (e: { id: string; kind: string }) => (e.kind === 'Ships' ? e.id : e.id.slice(2));
const invented = (e: { id: string; kind: string }) => (e.kind === 'Vehicles' && !!VEHICLES[bare(e)].fiction) || ((e.kind === 'Ships' || e.kind === 'Aircraft') && madeUp(bare(e), e.kind === 'Aircraft'));
export const ENTRIES: Entry[] = [
  ...Object.values(SHIPS).map((s) => ({ id: s.id, name: classTitle(s), kind: 'Ships', era: eraOf(s.year), nation: s.nation, type: mainOf(sortOfShip(s)), sub: sortOfShip(s), year: service(s)[0], last: service(s)[1], find: `${classTitle(s)}, ${listName(s)}, ${sistersOf(s).map(sisterLabel).join(' ')} ${batchOf(s)?.[1] ?? ''} ${className(s)} ${s.name} ${s.cls} ${s.role ?? ''} ${sortOfShip(s)} ${TYPE_NAME[s.type]}${shipFate(s.id) ? ' hypothetical' : ''}` })),
  ...Object.values(PLANES).map((p) => ({ id: 'p:' + p.id, name: planeFate(p.id) ? `${p.name}, ${planeFate(p.id)}` : p.name, kind: 'Aircraft', era: p.year ? eraOf(p.year) : p.kind === 'prop' && !lateProp.has(p.id) ? ERAS[2] : ERAS[3], nation: p.nation, type: planeType(p), year: p.year ?? 0, find: `${p.name}${planeFate(p.id) ? `, ${planeFate(p.id)} hypothetical` : ''} ${p.job} ${liveriesOf(p.id).slice(1).map((q) => q.name).join(' ')}` })),
  ...Object.entries(VEHICLES).map(([id, v]) => ({ id: 'c:' + id, name: CRAFT[id].name + (v.fiction ? ', from fiction' : ''), kind: 'Vehicles', era: eraOf(v.year), nation: v.nation, type: v.type, year: v.year, find: `${CRAFT[id].name}${v.fiction ? ', from fiction' : ''} ${v.job} ${v.type}` })),
  ...Object.values(ARMS).map((w) => { const i = infoOf(w.id), type = armType(w); return { id: 'w:' + w.id, name: w.name, kind: 'Weapons', era: eraOf(i.year), nation: i.nation, type, year: i.year, find: `${w.name} ${i.designation} ${type}` }; }),
  ...Object.values(GEARS).map((g) => ({ id: 'g:' + g.id, name: g.name, kind: gearSection(g), era: eraOf(g.year), nation: g.nation, type: gearType(g), year: g.year, find: `${g.name} ${g.job} ${gearType(g)}` })),
].map((e) => ({ ...e, find: e.find.toLowerCase() }));

/** Ships by year and then name; everything else by name. */
let rank: Map<Entry, number> | null = null; const words = new Intl.Collator();
const place = (e: Entry) => (rank ??= new Map([...ENTRIES].sort((a, b) => a.kind === 'Ships' && b.kind === 'Ships' ? byYear(SHIPS[a.id], SHIPS[b.id]) : a.kind === b.kind ? words.compare(a.name, b.name) : a.kind < b.kind ? -1 : 1).map((q, i) => [q, i]))).get(e)!;
const order = (a: Entry, b: Entry) => place(a) - place(b);
type Key = 'kind' | 'era' | 'nation' | 'type' | 'sub';
const LABEL: Record<Exclude<Key, 'kind'>, string> = { era: 'All eras', nation: 'All nations', type: 'All types', sub: 'All kinds' };
/** Choices last while the game is open, so leaving an entry does not lose your place. */
type Choice = Record<Exclude<Key, 'sub'>, string> & { sub?: string } & { q: string; /** first and last year, 0 for any: ships that were in commission at any time between them, and other things that came in between them */ from?: number; to?: number; /** choices from the further filters, by key */ more?: Record<string, string>; /** what the list goes by, if not the name */ sort?: string };
const pick: Choice & { more: Record<string, string> } = { kind: 'Ships', era: '', nation: '', type: '', sub: '', q: '', from: 0, to: 0, more: {}, sort: '' };
/** On a phone the filters fold away. */
let wide = false;
/** The further filters are open. */
let deep = false;
export const matches = (f: Choice, skip?: string) => ENTRIES.filter((e) => (skip === 'fate' || invented(e) === (f.more?.fate === FICTION)) && (['kind', 'era', 'nation', 'type', 'sub'] as Key[]).every((k) => k === skip || !f[k] || e[k] === f[k]) && (!f.from || (e.last ?? e.year) >= f.from) && (!f.to || (e.year > 0 && e.year <= f.to)) && f.q.toLowerCase().split(/\s+/).every((t) => e.find.includes(t)) && Object.entries(f.more ?? {}).every(([k, v]) => { if (!v || k === skip) return true; const q = FACETS[e.kind]?.find((x) => x.key === k); return !q || fits(e.kind, q, bare(e), v); }));
const clear = () => { pick.era = pick.nation = pick.type = pick.sub = pick.q = ''; pick.from = pick.to = 0; pick.more = {}; };
const narrowed = () => !!(pick.era || pick.nation || pick.type || pick.sub || pick.q || pick.from || pick.to || Object.values(pick.more).some(Boolean));

/** Filters, a name dropdown, and a short list once the choice is narrow enough to read. */
export function filterBar(el: HTMLElement, id: string, open: (id: string) => void) {
  const cur = ENTRIES.find((e) => e.id === id)!; if (pick.kind !== cur.kind) { pick.kind = cur.kind; pick.type = pick.sub = pick.sort = ''; pick.more = {}; }
  if (!matches(pick).some((e) => e.id === id)) { clear(); if (invented(cur)) pick.more.fate = FICTION; }
  const facet = (want: (f: { key: string }) => boolean) => (FACETS[pick.kind] ?? []).filter(want).map((f) => `<select data-m="${f.key}" aria-label="${f.label.replace(/^Any /, '')}"></select>`).join('');
  el.innerHTML = `<div class="fl2">${Object.keys(KINDS).map((k) => `<button data-k="${k}">${k}</button>`).join('')}</div><div class="yrs"><input type="number" data-y="from" placeholder="Start year" aria-label="Start year"><input type="number" data-y="to" placeholder="End year" aria-label="End year"></div><select data-f="nation" aria-label="Nation"></select><select data-f="type" aria-label="Type"></select><select data-f="sub" aria-label="Kind"></select><input type="search" placeholder="Search" aria-label="Search by name or class">${facet((f) => f.key === 'fate')}<button class="mor"></button><div class="deep">${facet((f) => f.key !== 'fate')}<select class="srt" aria-label="Sort"></select></div><button class="clr">Clear filters</button><div class="go2"><button class="pv" aria-label="Previous">‹</button><select class="nm2" aria-label="Choose one to view"></select><button class="nx" aria-label="Next">›</button><button class="flt" aria-label="Filters">Filter</button></div><div class="cnt"></div><div class="hits"></div>`;
  const $ = <T extends HTMLElement>(s: string) => el.querySelector(s) as T, search = $<HTMLInputElement>('input[type=search]'), names = $<HTMLSelectElement>('.nm2'); search.value = pick.q;
  const opt = (v: string, t: string, on: boolean) => { const o = document.createElement('option'); o.value = v; o.textContent = t; o.selected = on; return o; };
  const draw = () => {
    const hits = matches(pick), here = hits.some((e) => e.id === id);
    el.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => b.classList.toggle('on', b.dataset.k === pick.kind));
    el.querySelectorAll<HTMLSelectElement>('[data-f]').forEach((s) => { const k = s.dataset.f as 'era' | 'nation' | 'type' | 'sub', n = new Map<string, number>(); if (k === 'sub') { s.hidden = pick.kind !== 'Ships'; if (s.hidden) return; } for (const e of matches(pick, k)) n.set(e[k] ?? '', (n.get(e[k] ?? '') ?? 0) + 1); const vals = [...n.keys()]; vals.sort((a, b) => k === 'era' ? ERAS.indexOf(a) - ERAS.indexOf(b) : a.localeCompare(b)); s.replaceChildren(opt('', LABEL[k], !pick[k]), ...vals.map((v) => opt(v, `${v} (${n.get(v)})`, pick[k] === v))); if (pick[k] && !n.has(pick[k])) s.append(opt(pick[k]!, `${pick[k]} (0)`, true)); s.classList.toggle('set', !!pick[k]); });
    const far = FACETS[pick.kind] ?? []; el.querySelectorAll<HTMLSelectElement>('[data-m]').forEach((s) => { const f = far.find((q) => q.key === s.dataset.m); if (!f) { s.hidden = true; return; } const on = pick.more[f.key] ?? ''; if (!deep && f.key !== 'fate') return; const n = new Map<string, number>(); for (const e of matches(pick, f.key)) for (const v of valuesOf(pick.kind, f, bare(e))) n.set(v, (n.get(v) ?? 0) + 1); s.replaceChildren(opt('', f.label, !on), ...f.opts.map((v) => [v, n.get(v) ?? 0] as const).filter(([v, n]) => n || v === on).map(([v, n]) => opt(v, `${v} (${n})`, v === on))); s.classList.toggle('set', !!on); });
    const set = far.filter((f) => f.key !== 'fate' && pick.more[f.key]).length ; $('.mor').textContent = (deep ? 'Fewer filters' : 'More filters') + (set ? ` (${set} set)` : ''); $('.mor').classList.toggle('on', set > 0); $('.deep').hidden = !deep; $('.clr').hidden = !narrowed();
    const by = SORTS[pick.kind]?.find((s) => s[0] === pick.sort)?.[1], going = by ? (a: Entry, b: Entry) => by(bare(a)) - by(bare(b)) || order(a, b) : order; $<HTMLSelectElement>('.srt').replaceChildren(opt('', pick.kind === 'Ships' ? 'Sorted by year' : 'Sorted by name', !pick.sort), ...(SORTS[pick.kind] ?? []).map(([n]) => opt(n, `Sorted by ${n.toLowerCase()}`, pick.sort === n)));
    names.replaceChildren(...(here ? [] : [opt('', hits.length ? 'Choose…' : 'Nothing matches', true)])); const groups = new Map<string, HTMLOptGroupElement>();
    if (by) names.append(...[...hits].sort(going).map((e) => opt(e.id, e.name, e.id === id))); else for (const e of [...hits].sort(order)) { const t = (pick.type && e.sub) || e.type; let g = groups.get(t); if (!g) { g = document.createElement('optgroup'); g.label = t; groups.set(t, g); } g.append(opt(e.id, e.name, e.id === id)); } names.append(...[...groups.keys()].sort().map((k) => groups.get(k)!));
    $('.cnt').textContent = `${hits.length} ${KINDS[pick.kind][hits.length === 1 ? 0 : 1]}`;
    $('.hits').replaceChildren(...(hits.length <= 12 ? [...hits].sort(going) : []).map((e) => { const b = document.createElement('button'); b.textContent = b.title = e.name; b.classList.toggle('on', e.id === id); b.addEventListener('click', () => open(e.id)); return b; }));
    return hits;
  };
  const changed = () => { const hits = draw(); if (hits.length && !hits.some((e) => e.id === id)) open(names.options[1].value); };
  const step = (d: number) => { const o = [...names.options].filter((q) => q.value); if (!o.length) return; const i = o.findIndex((q) => q.value === id); open(o[(i + d + o.length) % o.length].value); };
  el.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => b.addEventListener('click', () => { if (pick.kind === b.dataset.k) return; pick.kind = b.dataset.k!; pick.type = pick.sub = pick.sort = ''; pick.q = ''; pick.more = {}; if (!matches(pick).length) { pick.nation = pick.era = ''; pick.from = pick.to = 0; } changed(); }));
  el.querySelectorAll<HTMLSelectElement>('[data-m]').forEach((s) => s.addEventListener('change', () => { pick.more[s.dataset.m!] = s.value; changed(); }));
  el.querySelectorAll<HTMLInputElement>('[data-y]').forEach((s) => { const k = s.dataset.y as 'from' | 'to'; s.value = pick[k] ? String(pick[k]) : ''; s.addEventListener('input', () => { const v = parseInt(s.value, 10); pick[k] = v >= 1000 ? v : 0; draw(); }); s.addEventListener('change', () => changed()); s.addEventListener('keydown', (e) => e.stopPropagation()); });
  $('.srt').addEventListener('change', () => { pick.sort = $<HTMLSelectElement>('.srt').value; draw(); }); $('.mor').addEventListener('click', () => { deep = !deep; draw(); });
  $('.clr').addEventListener('click', () => { clear(); search.value = ''; el.querySelectorAll<HTMLInputElement>('[data-y]').forEach((s) => (s.value = '')); draw(); });
  el.querySelectorAll<HTMLSelectElement>('[data-f]').forEach((s) => s.addEventListener('change', () => { pick[s.dataset.f as Key] = s.value; if (s.dataset.f === 'type') { if (pick.sub && mainOf(pick.sub) !== s.value) pick.sub = ''; } changed(); }));
  search.addEventListener('input', () => { pick.q = search.value.trim(); draw(); }); search.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') changed(); });
  names.addEventListener('change', () => names.value && open(names.value)); $('.pv').addEventListener('click', () => step(-1)); $('.nx').addEventListener('click', () => step(1)); $('.flt').addEventListener('click', () => { wide = !wide; el.classList.toggle('wide', wide); }); el.classList.toggle('wide', wide); draw();
  const on = $('[data-k].on'); on.parentElement!.scrollLeft = on.offsetLeft - 60;
}
