import type { Outfit } from './sim/outfit.ts';
import { sisterLabel, sistersOf } from './sim/sisters.ts';
import { loadsOf } from './sim/shiploads.ts';
import { wingsOf } from './sim/wings.ts';
import { classTitle } from './sim/classnames.ts';
import { madeUp } from './sim/unbuilt.ts';
import { nukesLeft } from './sim/nuclear.ts';
import { seaway } from './sim/seaway.ts';
import { Ency, classLine } from './ui/ency.ts';
import { testDrive } from './sim/testdrive.ts';
import { View, QUALITY } from './render/view.ts';
import type { Quality } from './render/view.ts';
import { World, DT } from './sim/world.ts';
import type { Setup, Ship } from './sim/world.ts';
import { BRIEFS, watchBattle } from './sim/scenarios.ts';
import { stripAir } from './sim/airfield.ts';
import type { Brief } from './sim/scenarios.ts';
import { SHIPS, TYPE_NAME } from './sim/ships.ts';
import { WEAPONS } from './sim/weapons.ts';
import { surfaceReach } from './sim/flightpath.ts';
import { wrap, clamp, DEG, KTS, TAU } from './sim/math.ts';
import { makeWeather, WEATHER_KINDS } from './sim/weather.ts';
import type { WeatherKind } from './sim/weather.ts';
import { Hud } from './ui/hud.ts';
import { ICONS } from './ui/icons.ts';
import { Sound } from './ui/audio.ts';
import { Showroom } from './ui/showroom.ts';
import type { Plane } from './sim/air.ts';
import type { MslRun } from './sim/missiles.ts';
import { eyeHeight, horizon } from './sim/sensors.ts';
import { SensorPanel, openScope, scopesOf } from './ui/sensors.ts';
import { AirPanel } from './ui/airpanel.ts';
import { LOOKS, Rig } from './ui/cam3.ts';
import type { Look3, Mark } from './ui/cam3.ts';
import { hud3 } from './ui/hud3.ts';
import { shotsOf } from './ui/shots.ts';
import type { Shot } from './ui/shots.ts';
import { AirMap } from './ui/airmap.ts';
import { install } from './ui/debug.ts';
import { Editor, removeSaved, saved, toSetup } from './ui/editor.ts';
import type { Mission } from './ui/editor.ts';
import { DamagePanel } from './ui/dcpanel.ts';
import { StoresPanel } from './ui/storespanel.ts';
import { FleetPanel } from './ui/fleetpanel.ts';
import { LandOrder, landText } from './ui/landui.ts';
import { ShorePanel } from './ui/shorepanel.ts';
import { orderText } from './sim/command.ts';
import { starGun, starShell } from './sim/undersea.ts';
import { LookPanel, type Subject, spotOf, step, under } from './ui/look.ts';
import { FoePanel, floodOf, hitsText, known, score, state } from './ui/foe.ts';
import { rings } from './ui/rings.ts';
import { percent, tell } from './sim/score.ts';
import { aaReach } from './sim/aa.ts';
import { fireChaff, how, jamming, knows } from './sim/ew.ts';
import { PLANES } from './sim/planedefs.ts';
import { LIMIT } from './sim/damage.ts';
import { className } from './sim/classnames.ts';
import { HELM, HelmPanel } from './ui/helm.ts';
import { byYear } from './sim/listing.ts';
import type { ShipClass } from './sim/shipdef.ts';
import { Tutor, lessonList } from './ui/tutor.ts';
import type { Lesson } from './sim/lessons.ts';
import { airLeft, cavitating, cavSpeed, awash, firstDive, hasSnort, noiseWord, nuclear, room as clearance, snorting, trail } from './sim/subs.ts';

declare const __BUILT__: string, __VERSION__: string, __BUILD__: number;

const $ = <T extends HTMLElement>(q: string, r: ParentNode = document) => r.querySelector(q) as T;
const ui = $('#ui');
interface Opts { preset: string; brightness: number; weatherFx: boolean; wakes: boolean; water: boolean; shadows: boolean; volume: number; scale: number; /** wind force of the sea in the encyclopedia, 0 for calm */ encySea: number }
const opts: Opts = { preset: /Android|iPhone|iPad/.test(navigator.userAgent) ? 'medium' : 'high', brightness: 1, weatherFx: true, wakes: true, water: true, shadows: true, volume: 0.6, scale: 1, encySea: 0 };
try { Object.assign(opts, JSON.parse(localStorage.getItem('sailor.opts') ?? '{}')); } catch { /* private mode: defaults are fine */ }
const quality = (): Quality => ({ ...QUALITY[opts.preset] ?? QUALITY.high, brightness: opts.brightness, weatherFx: opts.weatherFx, wakes: opts.wakes, water: opts.water, shadow: opts.shadows ? (QUALITY[opts.preset] ?? QUALITY.high).shadow : 0 });
document.documentElement.style.setProperty('--s', String(opts.scale));

const view = new View($('#gl') as HTMLCanvasElement, quality()), hud = new Hud($('#hud') as HTMLCanvasElement), snd = new Sound(), room = new Showroom(view.r, view.sea.tex);
const keepOpts = () => { try { localStorage.setItem('sailor.opts', JSON.stringify(opts)); } catch { /* not persisted */ } };
const SEAS = ['Calm', 'Light air', 'Light breeze', 'Gentle breeze', 'Moderate breeze', 'Fresh breeze', 'Strong breeze', 'Near gale', 'Gale', 'Severe gale'], wave = (f: number) => seaway(f, 0).hs.toFixed(1);
if (!SEAS[opts.encySea]) opts.encySea = 0; const encySea = () => room.sea(opts.encySea || null, 35); encySea(); room.options(opts); room.onSea = (f) => { opts.encySea = f; keepOpts(); };
snd.vol = opts.volume;
// The encyclopedia is heard from close by, with no wait for the sound to arrive.
room.ear = (k, size) => { if (k === 'gun') snd.gun(size, 120, true); else if (k === 'splash') snd.splash(size, 500); else if (k === 'missile') snd.missile(size, 120, true); else if (k === 'blast') snd.boom(size, 120, true); else snd.tube(); };
const SPEEDS = [1, 2, 4, 8, 15, 30, 60, 120, 300];
let panel: AirPanel | null = null, amap: AirMap | null = null, dcp: DamagePanel | null = null, stp: StoresPanel | null = null, flt: FleetPanel | null = null;
let world: World = new World(watchBattle(4)), me: Ship | null = null, mode: 'menu' | 'play' | 'watch' | 'ency' = 'menu', paused = false, speed = 0, follow = true, sel = -1, scope: 'radar' | 'sonar' = 'radar', acc = 0, focus = 0, focusT = 0, ended = false, lastSetup: { make: (seed: number) => Setup } | null = null, targetMpp = 0.6, over = 0, endedAt = 0, nukes = 0, chase = -1;

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
const show = (...e: HTMLElement[]) => ui.replaceChildren(...e);
const fmt = (x: number) => String(Math.round(((x / DEG) % 360 + 360) % 360) % 360).padStart(3, '0');
const click = (el: ParentNode, q: string, f: (e: Event) => void) => $(q, el).addEventListener('click', (e) => { snd.start(); snd.click(); f(e); });

let menuShip = '';
/** A different ship steams past the main menu every time. */
const menuBattle = (): Setup => {
  const ids = Object.keys(SHIPS).filter((k) => k !== menuShip && SHIPS[k].type !== 'AK' && !madeUp(k)), c = SHIPS[(menuShip = ids[Math.floor(Math.random() * ids.length)])], n = seedNow();
  return { title: '', seed: n, hour: 7 + Math.random() * 10, moon: 0.6, weather: makeWeather((['clear', 'partly', 'partly', 'overcast'] as WeatherKind[])[n % 4], 2 + (n % 3), n % 6), depth: 3500, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: (50 + (n % 50)) * DEG, ai: true, speed: c.speed * 0.7 }] };
};

// ---- Menus -------------------------------------------------------------------------------
function menu() {
  mode = 'menu'; me = null; sel = -1; paused = false; speed = 0; load(menuBattle()); world.over = 0; view.mpp = targetMpp = clamp((world.ships[0].cls.L * 1.75) / innerWidth, 0.09, 0.8);
  const m = h(`<div class="menu"><h1>A Sailor's Story</h1><p>One ship, true scale, real guns.</p><nav><button id="b">Battle</button><button id="t">Tutorials</button><button id="w">Watch</button><button id="ed">Mission editor</button><button id="e">Encyclopedia</button><button id="o">Options</button></nav><small class="ver">Version ${__VERSION__}, build ${__BUILD__} (${__BUILT__})</small><small class="who">${world.ships[0].cls.year} ${world.ships[0].name.replace(/ \([^)]*\)$/, '')}<br>${classLine(world.ships[0].cls)}</small></div>`);
  click(m, '#b', battles); click(m, '#t', lessons); click(m, '#w', watch); click(m, '#ed', () => editor()); click(m, '#e', () => { mode = 'ency'; ency.open('iowa'); }); click(m, '#o', options); show(m);
}
let tut: Tutor | null = null;
function lessons() { show(lessonList((l) => { snd.start(); snd.click(); teach(l); }, menu)); }
/** A lesson is a battle with a card of instructions beside it. */
function teach(l: Lesson) {
  play({ id: 'lesson', title: l.title, text: '', player: l.ship, make: l.make }); world.veiled = true;
  tut = new Tutor(l, ui, world, me!, view, { screen: () => ({ mpp: view.mpp, sel, paused, follow, panel: panel && !panel.el.hidden ? 'air' : dcp && !dcp.el.hidden ? 'damage' : '' }), slow: () => { speed = 0; }, click: () => { snd.start(); snd.click(); }, start: teach, leave });
}
/** A player-made mission as something the battle screen can start. */
const asBrief = (q: Mission): Brief => ({ id: 'mine', title: q.title, text: q.text, player: q.ships[q.you].cls, make: (n) => toSetup(q, n) });
function editor(q?: Mission, slot = -1) { const e = new Editor(menu, (m) => play(asBrief(m)), q, slot); show(e.el); }
function battles() {
  const p = h(`<div class="page"><div class="bar"><h2>Battle</h2><button id="back">Back</button></div><div class="scroll"><div class="cards"></div><h2 style="margin:1.2em 0 .6em">Custom battle</h2><div class="form"></div><button id="go" class="on" style="margin-top:1.2em;padding:.7em 2em">Start custom battle</button></div></div>`);
  let era = ''; for (const b of BRIEFS) { const e = b.era ?? 'Second World War'; if (e !== era) { era = e; $('.cards', p).append(h(`<h3 class="era">${e}</h3>`)); } const c = h(`<button class="card"><b>${b.title}</b><i>You command: ${b.make(1).ships.find((q) => q.ai === false)?.name ?? SHIPS[b.player].name}</i><span>${b.text}</span></button>`); c.addEventListener('click', () => { snd.start(); play(b); }); $('.cards', p).append(c); }
  const mine = saved(); if (mine.length) $('.cards', p).append(h('<h3 class="era">Your missions</h3>')); mine.forEach((q, i) => { const c = h('<div class="mine"><button class="card"><b></b><i></i><span></span></button><div class="row"><button class="ee">Edit</button><button class="dd">Delete</button></div></div>'); $('b', c).textContent = q.title; $('i', c).textContent = `You command: ${q.ships[q.you].name || SHIPS[q.ships[q.you].cls].name}`; $('span', c).textContent = q.text; click(c, '.card', () => play(asBrief(q))); click(c, '.ee', () => editor(q, i)); click(c, '.dd', () => { const b = $('.dd', c); if (b.textContent === 'Delete') b.textContent = 'Really delete?'; else { removeSaved(i); battles(); } }); $('.cards', p).append(c); });
  const S = Object.values(SHIPS), one = ([a, t]: [string, string], v: string) => `<option value="${a}"${a === v ? ' selected' : ''}>${t}</option>`, sl = (id: string, label: string, o: [string, string][], v: string) => `<label>${label}<select id="${id}">${o.filter(([a]) => !madeUp(a)).map((q) => one(q, v)).join('')}${o.some(([a]) => madeUp(a)) ? `<optgroup label="Fiction">${o.filter(([a]) => madeUp(a)).map((q) => one(q, v)).join('')}</optgroup>` : ''}</select></label>`, ships = S.sort(byYear).map((s): [string, string] => [s.id, classTitle(s)]);
  $('.form', p).innerHTML = sl('me', 'Your class', ships, 'iowa') + '<span class="fits" data-w="me"></span>' + sl('foe', 'Enemy class', ships, 'bismarck') + '<span class="fits" data-w="foe"></span>' + sl('n', 'Number of enemies', ['1', '2', '3', '4'].map((n) => [n, n]), '1') + sl('rng', 'Starting range', [['3000', '3 km'], ['8000', '8 km'], ['15000', '15 km'], ['25000', '25 km'], ['35000', '35 km']], '15000') + sl('wx', 'Weather', WEATHER_KINDS.map((k) => [k, k[0].toUpperCase() + k.slice(1)]), 'partly') + sl('bf', 'Wind (Beaufort)', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => [String(n), String(n)]), '4') + sl('hr', 'Time of day', [['5.8', 'Dawn'], ['10', 'Morning'], ['14', 'Afternoon'], ['18.2', 'Dusk'], ['23.5', 'Night']], '14') + sl('dp', 'Sea depth', [['40', 'Coastal, 40 m'], ['200', 'Shelf, 200 m'], ['3000', 'Deep ocean']], '3000');
  /* once a class is picked: which ship of it, what is in her launchers, and which air group */
  const fits = (w: 'me' | 'foe') => { const c = SHIPS[val(w)], o = (k: string, label: string, l: [string, string][]) => (l.length > 1 ? `<label>${label}<select id="${w}-${k}">${l.map((q) => one(q, k === 'name' ? c.name : '')).join('')}</select></label>` : ''); $(`.fits[data-w=${w}]`, p).innerHTML = o('name', w === 'me' ? 'Your ship' : 'Enemy ship', sistersOf(c).map((q) => [q.name, sisterLabel(q)])) + o('load', 'Weapons aboard', loadsOf(c).map((q) => [q.id, q.name])) + o('wing', 'Air group', wingsOf(c).map((q, i) => [String(i), q.name])); }, picked = (w: string): Outfit => { const g = (k: string) => (p.querySelector(`#${w}-${k}`) as HTMLSelectElement | null)?.value; return { name: g('name'), load: g('load') || undefined, wing: +(g('wing') ?? 0) || undefined }; };
  const val = (i: string) => ($('#' + i, p) as HTMLSelectElement).value;
  for (const w of ['me', 'foe'] as const) { fits(w); $('#' + w, p).addEventListener('change', () => fits(w)); }
  click(p, '#go', () => { const mine = picked('me'), theirs = picked('foe'), v = { me: val('me'), foe: val('foe'), n: +val('n'), rng: +val('rng'), wx: val('wx') as WeatherKind, bf: +val('bf'), hr: +val('hr'), dp: +val('dp') }; play({ id: 'custom', title: 'Custom battle', text: '', player: v.me, make: (seed) => { const a = (seed % 360) * DEG; return { title: 'Custom battle', seed, hour: v.hr, moon: 0.6, weather: makeWeather(v.wx, v.bf, (seed % 97) / 15), depth: v.dp, ships: [{ cls: v.me, ...mine, side: 0, x: 0, y: 0, hdg: a + 0.6, ai: false }, ...Array.from({ length: v.n }, (_, i) => ({ cls: v.foe, ...theirs, name: foes(v.foe, theirs.name, i, v.n), side: 1, x: Math.sin(a) * v.rng + i * 1200, y: Math.cos(a) * v.rng + i * 700, hdg: a + Math.PI - 0.5, depth: SHIPS[v.foe].type === 'SS' ? 12 : 0, speed: SHIPS[v.foe].type === 'SS' ? 4 : undefined }))] }; } }); });
  click(p, '#back', menu); show(p);
}
/** The enemies of a custom battle: the one picked, then the next ships of her class. */
const foes = (id: string, name: string | undefined, i: number, n: number) => { const l = sistersOf(SHIPS[id]), k = Math.max(0, l.findIndex((q) => q.name === name)); return l.length >= n ? l[(k + i) % l.length].name : n > 1 ? `${SHIPS[id].name} ${i + 1}` : undefined; };
function options() {
  const p = h(`<div class="page"><div class="bar"><h2>Options</h2><button id="back">Done</button></div><div class="scroll"><div class="form">
    <label>Graphics quality<select id="preset">${Object.keys(QUALITY).map((k) => `<option${k === opts.preset ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
    <label>Realistic water<select id="water"><option value="1">On</option><option value="0"${opts.water ? '' : ' selected'}>Off, flat blue</option></select></label>
    <label>Shadows<select id="shadows"><option value="1">On</option><option value="0"${opts.shadows ? '' : ' selected'}>Off</option></select></label>
    <label>Ship wakes<select id="wakes"><option value="1">On</option><option value="0"${opts.wakes ? '' : ' selected'}>Off</option></select></label>
    <label>Rain and snow effects<select id="fx"><option value="1">On</option><option value="0"${opts.weatherFx ? '' : ' selected'}>Off</option></select></label>
    <label>Encyclopedia sea state<select id="sea">${SEAS.map((n, i) => `<option value="${i}"${i === opts.encySea ? ' selected' : ''}>${n}${i ? `, force ${i}, waves ${wave(i)} m` : ''}</option>`).join('')}</select></label>
    <label>Brightness<input id="br" type="range" min="0.7" max="1.8" step="0.05" value="${opts.brightness}"></label>
    <label>Sound volume<input id="vol" type="range" min="0" max="1" step="0.05" value="${opts.volume}"></label>
    <label>Interface size<input id="sc" type="range" min="0.8" max="1.4" step="0.05" value="${opts.scale}"></label></div></div></div>`);
  p.addEventListener('input', () => { opts.preset = ($('#preset', p) as HTMLSelectElement).value; opts.wakes = ($('#wakes', p) as HTMLSelectElement).value === '1'; opts.water = ($('#water', p) as HTMLSelectElement).value === '1'; opts.shadows = ($('#shadows', p) as HTMLSelectElement).value === '1'; room.options(opts); opts.weatherFx = ($('#fx', p) as HTMLSelectElement).value === '1'; opts.brightness = +($('#br', p) as HTMLInputElement).value; opts.volume = +($('#vol', p) as HTMLInputElement).value; opts.scale = +($('#sc', p) as HTMLInputElement).value; snd.setVol(opts.volume); document.documentElement.style.setProperty('--s', String(opts.scale)); view.setQuality(quality()); const sea = +($('#sea', p) as HTMLSelectElement).value; if (sea !== opts.encySea) { opts.encySea = sea; encySea(); } keepOpts(); });
  click(p, '#back', menu); show(p);
}
const ency = new Ency(room, { menu, tick: () => { snd.start(); snd.click(); }, show: (e) => show(e), drive: (id) => drive(id) });

// ---- Battles -----------------------------------------------------------------------------
function load(s: Setup) { rig = new Rig(); shot = null; view.eye = null; over = 0; view.clear(); view.hangarOf = -1; amap = null; world = new World(s); (window as unknown as { game: unknown }).game = { get world() { return world; }, view, get me() { return me; }, room, get ency() { return ency; }, get tut() { return tut; }, chase: (id: number) => { chase = id; } }; chase = -1; acc = 0; ended = false; focus = 0; focusT = 0; follow = true; log.length = 0; const f = world.ships[0]; view.x = f.x; view.y = f.y; view.preload(world); }
const seedNow = () => (Date.now() % 1e6) | 0;
function play(b: Pick<Brief, 'id' | 'title' | 'text' | 'player' | 'make'>) {
  tut = null; lastSetup = b; load(b.make(seedNow())); mode = 'play'; paused = false; speed = 0; sel = -1; me = world.ships.find((s) => !s.ai) ?? world.ships[0]; view.x = me.x; view.y = me.y; targetMpp = view.mpp = Math.max(0.035, (me.cls.L * 2.2) / innerWidth);
  nukes = 0; hud.rings = false; before = 0; tvz = 1; fall = ''; tv = b.id === DRIVE; hud.zoom.radar = hud.zoom.sonar = 0; scope = openScope(me.cls) ?? 'radar'; scoped = -1; me.bats.forEach((q, i) => { q.auto = b.id !== DRIVE && ['aa', 'sam'].includes(WEAPONS[me!.cls.mounts[me!.cls.batteries[i].mounts[0]].w].icon); }); gameUi(); addLog(b.title, 1); if (b.id === DRIVE && world.ground) addLog(`${world.ground.zone.name} lies ${(Math.hypot(world.ground.zone.x - me.x, world.ground.zone.y - me.y) / 1852).toFixed(1)} nm off the bow. Island: call fire on it or land troops`, 1);
}
/** Take the ship on show out among targets that do not fight back. Leaving goes back to her page. */
const DRIVE = 'drive', driven = () => ((lastSetup as Brief | null)?.id === DRIVE ? (lastSetup as Brief).player : '');
function drive(id: string, fit: Outfit = {}) { play({ id: DRIVE, title: `Test drive: ${fit.name ?? SHIPS[id].name}`, text: '', player: id, make: (n) => { const s = testDrive(id, n); Object.assign(s.ships.find((q) => q.ai === false) ?? s.ships[0], fit); return s; } }); }
function leave() { if (tut) { tut = null; menu(); return lessons(); } const id = driven(); if (!id) return menu(); me = null; sel = -1; paused = false; speed = 0; mode = 'ency'; ency.open(id); }
function watch() { mode = 'watch'; me = null; sel = -1; paused = false; speed = 1; load(watchBattle(seedNow())); targetMpp = view.mpp = 0.5; aim(world.strip ? { k: 'strip', id: 0 } : { k: 'ship', id: 0 }, 0); watchUi(); }

const log: { t: number; text: string; level: number }[] = [];
const addLog = (text: string, level: number) => { log.push({ t: performance.now(), text, level }); if (log.length > (innerHeight < 520 ? 5 : 7)) log.shift(); };
const timeBar = () => `<div class="tc panel"><button id="slow" aria-label="Slower">−</button><button id="pause" aria-label="Pause">❚❚</button><button id="fast" aria-label="Faster">+</button><div class="clock"><span id="clk"></span><small id="wxl"></small></div><button id="vw" title="Overhead, 3D views, grid and map (F1 to F6, G, M)">View</button></div><div class="looks panel" id="looks" hidden>${LOOKS.map(([k, n, f]) => `<button data-v="${k}">${n}<small>${f}</small></button>`).join('')}<button id="grd">Grid 1 nm<small>G</small></button><button id="mpb">Map<small>M</small></button></div>`;
function bindTime() { click(ui, '#slow', () => (speed = Math.max(0, speed - 1))); click(ui, '#fast', () => (speed = Math.min(SPEEDS.length - 1, speed + 1))); click(ui, '#pause', () => (paused = !paused)); click(ui, '#vw', () => { $('#looks').hidden = !$('#looks').hidden; marks(); }); $('#looks').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button'); if (b?.dataset.v) lookFrom(b.dataset.v as Look3); }); click(ui, '#grd', grid); click(ui, '#mpb', () => { amap?.toggle(); }); marks(); }
// ---- 3D views ------------------------------------------------------------------------------
/** the camera beside the ships, and the shot it follows */ let rig = new Rig(), shot: Shot | null = null, landed: Mark | null = null, landT = 0, unit3: Mark | null = null, foe3: Mark | null = null;
const marks = () => { for (const b of document.querySelectorAll<HTMLElement>('#looks [data-v]')) b.classList.toggle('on', b.dataset.v === rig.mode); $('#grd')?.classList.toggle('on', view.grid); };
const grid = () => { view.grid = !view.grid; marks(); };
/** The unit the view belongs to: the aircraft or missile being followed, else what is watched, else the player's ship. */
function unitNow(): Mark | null {
  const c = chase >= 0 ? world.air(chase) : undefined; if (c) return { x: c.x + Math.sin(c.hdg) * c.v * acc, y: c.y + Math.cos(c.hdg) * c.v * acc, z: c.z, size: c.kind === 'plane' ? Math.max((c as Plane).type.len, (c as Plane).type.span) * 1.3 : 14, hdg: c.hdg };
  const s = spotOf(world, me && mode === 'play' ? { k: 'ship', id: me.id } : subj); return s && { x: s.x + Math.sin(s.hdg) * s.v * acc, y: s.y + Math.cos(s.hdg) * s.v * acc, z: Math.max(0, s.z), size: s.size, hdg: s.hdg };
}
/** What it fights: its own target, or else the nearest enemy. */
function foeNow(u: Mark): Mark | null {
  const ship = (id: number): Mark | null => { const o = world.ships[id]; if (!o || o.sunk) return null; const c = me && o.side !== me.side ? world.contact(me.side, id) : null, vis = !me || (!!c && c.live && c.src === 'visual'); if (me && !c) return null; return { x: vis ? o.x + Math.sin(o.hdg) * o.spd * acc : c!.x, y: vis ? o.y + Math.cos(o.hdg) * o.spd * acc : c!.y, z: 0, size: o.cls.L, hdg: o.hdg }; }, air = (id: number): Mark | null => { const o = world.air(id); return o ? { x: o.x, y: o.y, z: o.z, size: 18, hdg: o.hdg } : null; };
  if (me) { const p = picked(); if (p && chase < 0) return air(p.uid); const c = chase >= 0 ? world.air(chase) : undefined, id = c?.kind === 'plane' ? (c as Plane).flight.targetId : c?.kind === 'msl' && !(c as MslRun).air ? (c as MslRun).tgt : me.targetId; return ship(id) ?? ship(me.targetId); }
  const side = spotOf(world, subj)?.side ?? 0; if (subj.k === 'ship') { const s = world.ships[subj.id], t = [s.targetId, ...s.bats.map((b) => b.targetId)].find((q) => q >= 0 && world.ships[q] && !world.ships[q].sunk); if (t !== undefined) return ship(t); const m = s.mounts.find((q) => q.air >= 0); if (m) { const a = air(m.air); if (a) return a; } }
  if (subj.k === 'msl') { const m = world.missiles.find((q) => q.uid === subj.id); if (m) return m.air ? air(m.tgt) : ship(m.tgt); } if (subj.k === 'flight' || subj.k === 'plane') { const p = world.planes.find((q) => (subj.k === 'plane' ? q.uid : q.flight.id) === subj.id); if (p) { const t = ship(p.flight.targetId); if (t) return t; } }
  const l = world.ships.filter((s) => s.side !== side && !s.sunk).sort((a, b) => Math.hypot(a.x - u.x, a.y - u.y) - Math.hypot(b.x - u.x, b.y - u.y)); return l.length ? ship(l[0].id) : null;
}
/** The next weapon on its way: this ship's own first, else anybody's on her side, else any at all when watching. */
function nextShot(): boolean {
  const lag = () => acc, id = me ? me.id : subj.k === 'ship' ? subj.id : subj.k === 'flight' || subj.k === 'plane' ? world.planes.find((q) => (subj.k === 'plane' ? q.uid : q.flight.id) === subj.id)?.flight.home ?? -1 : -1; let l = shotsOf(world, (f) => f === id, lag); if (!l.length) l = shotsOf(world, (f) => !me || world.ships[f]?.side === me.side, lag); if (!l.length) return false;
  const i = shot ? l.findIndex((q) => q.o === shot!.o || q.name === shot!.name) : -1; shot = l[(i + 1) % l.length]; landed = null; landT = 0; return true;
}
function lookFrom(m: Look3) {
  if (m === 'shot') { if (!nextShot()) { addLog('Nothing on its way to follow just now.', 1); return; } } else shot = null;
  const u = unitNow(); if ((m === 'target' || m === 'back') && u && !foeNow(u)) { addLog('No target to look at.', 1); if (m === 'back') return; } if (m === 'top') { follow = true; view.eye = null; } rig.set(m, u); marks(); snd.click();
}
/** Place the eye for this frame. */
function sight(dt: number) {
  if (rig.mode === 'top' || (mode !== 'play' && mode !== 'watch')) { view.eye = null; return; } unit3 = unitNow() ?? unit3; if (!unit3) { view.eye = null; return; } foe3 = rig.mode === 'target' || rig.mode === 'back' ? foeNow(unit3) ?? (rig.mode === 'back' ? foe3 : null) : null; let u = unit3;
  if (rig.mode === 'shot') { const q = shot?.at() ?? null; if (q) { landed = q; landT = 0; } else if ((landT += dt) > 3.2 || !landed) { if (!nextShot()) { rig.set('orbit', unit3); marks(); } } u = rig.mode === 'shot' ? q ?? shot?.at() ?? landed ?? unit3 : unit3; }
  view.eye = rig.step(dt, u, foe3); const e = view.eye; if (!e) return; const o = rig.mode === 'free' ? e : rig.mode === 'back' ? foe3 ?? u : u; view.x = o.x; view.y = o.y;
}
/** Farthest the view of the sea draws back, metres to a pixel: about as far as the eye reaches from the bridge, all round. Beyond that comes the map. */
const widest = () => { const r = Math.max(16000, me ? horizon(eyeHeight(me)) * 1.1 : 24000); return r / (Math.min(innerWidth, innerHeight) / 2); };
function newMap(s: Ship | null) {
  amap = new AirMap(world, s, s?.side ?? 0, panel, addLog); amap.floor = widest(); amap.grid = () => view.grid; amap.near = (x, y) => { const b = s ?? world.ships[focus], close = Math.hypot(b.x - x, b.y - y) < 9000; follow = close; chase = -1; view.mpp = targetMpp = widest() * 0.94; if (!close) { view.x = x; view.y = y; } }; ui.append(amap.el); return amap;
}

const isMine = (id: string) => { const q = WEAPONS[id]; return q.kind === 'dc' && !!q.mine; };
let senp: SensorPanel | null = null, lando: LandOrder | null = null, shore: ShorePanel | null = null;
/** Watching the airstrip and not a ship. */
/** what is being watched, and the sheet about it */ let subj: Subject = { k: 'ship', id: 0 }, look: LookPanel | null = null;
/** Turn the view to a unit. The computer takes over again after `hold` seconds; without it the choice stays. */
function aim(q: Subject, hold?: number) {
  subj = q; if (q.k === 'ship') focus = q.id; focusT = hold === undefined ? 1e9 : -hold; follow = true; chase = -1; const s = spotOf(world, q); if (s) targetMpp = clamp((s.size * (q.k === 'ship' ? 1.7 : q.k === 'plane' || q.k === 'flight' || q.k === 'msl' ? 5 : 2.4)) / Math.min(innerWidth, innerHeight * 1.5), q.k === 'ship' ? 0.05 : 0.12, 1.2); look?.now();
}
/** Something worth seeing: ships in action, aircraft on the attack, and the airstrip. */
function pickScene(): Subject {
  const live = world.ships.filter((q) => !q.sunk && !q.out && q.depth < 2), hot = live.filter((q) => world.t - q.lastFired < 30), pool = hot.length ? hot : live, R = Math.random(), raid = world.planes.filter((p) => !p.dead && (p.mode === 'run' || p.mode === 'dive')); if (world.strip && subj.k !== 'strip' && R < 0.3) return { k: 'strip', id: 0 };
  if (raid.length && R < 0.6) return { k: 'flight', id: raid[Math.floor(Math.random() * raid.length)].flight.id }; return pool.length ? { k: 'ship', id: pool[Math.floor(Math.random() * pool.length)].id } : subj;
}
const viewer = () => me ?? world.ships[focus] ?? null;
/** Radar and sonar screens, for the player's ship or whichever ship is being watched. */
function addSensors() { senp = new SensorPanel(world, viewer, (id) => { chase = id; }); ui.append(senp.el); click(ui, '#snb', () => only(senp!)); }
const flying = () => { const s = viewer(); return s && senp ? senp.aircraft(s.side).length : 0; };
function gameUi() {
  const s = me!, sub = !!s.cls.maxDepth, tmp = document.createElement('div');
  tmp.innerHTML = `<div class="tl panel${sub || s.landing ? ' sub' : ''}"><b>${s.name}</b><div class="n"><div><em>Heading</em><span id="hd"></span></div><div><em>Speed</em><span id="sp"></span></div>${sub ? '<div><em>Depth</em><span id="dpt"></span></div>' : ''}${sub && s.cls.battery! < 1e9 ? '<div><em>Battery</em><span id="en"></span></div>' : ''}</div><div class="hp" title="Upper works"><i id="hp"></i></div><div class="hp bu" title="Buoyancy"><i id="hpb"></i></div>${sub ? '<div class="subl" id="subl"></div>' : ''}<div class="stat" id="stat"></div><div class="ord" id="ord"></div>${s.landing ? '<div class="ord" id="lnt" style="white-space:nowrap;max-width:none"></div>' : ''}</div>${timeBar()}
  <div class="tr panel">${scopesOf(s.cls).length ? '<canvas id="scope" width="340" height="340"></canvas>' : ''}<div class="tabs">${s.cls.radar.length ? '<button id="rad">Radar</button>' : ''}${s.cls.sonar ? '<button id="son">Sonar</button>' : ''}<button id="mapb">Map</button><button id="quit">${driven() ? 'Leave' : 'Menu'}</button></div><div class="tgt" id="tgt"><div class="nav"><button id="tp" aria-label="Previous target">‹</button><button id="ti" title="More about this target"></button><button id="tn" aria-label="Next target">›</button></div><div id="tst"></div></div></div>
  <div class="tv" id="tv" hidden><div class="hd"><span id="tvn"></span><button id="tvo" aria-label="Zoom out">−</button><button id="tvi" aria-label="Zoom in">+</button><button id="tvx" aria-label="Close the target view">×</button></div><div class="hole"></div><div class="ft" id="tvf"></div></div>
  <div class="log" id="log"></div>
  ${HELM(sub)}
  <div class="bats" id="bats"></div><div class="hint panel" id="hint" hidden></div>
  <div class="br">${s.cls.belt > 60 ? '<button id="ammo">AP</button>' : ''}<button id="tvb">Target view</button><button id="auto">All auto</button>${s.air.length ? '<button id="airb">Air ops</button>' : ''}<button id="dcb">Damage</button><button id="stb">Stores</button><button id="flb">Fleet</button><button id="snb">Sensors</button>${s.cls.year > 1950 && s.cls.radar.length && !sub ? '<button id="emc">Radar: on</button>' : ''}${s.cls.ecm && s.cls.year > 1950 ? '<button id="chf">Chaff</button><button id="jam">Jammer: auto</button>' : ''}${sub ? `<button id="srf" title="Come up to the surface (V)">Surface</button><button id="pd" title="${s.cls.semi ? 'Semi-submerged: only the island stays above water' : 'Go to periscope depth'}">${s.cls.semi || nuclear(s.cls) ? 'Snorkel/Periscope' : 'Periscope'}</button><button id="dive" title="Dive (V). Each further press goes 10 m deeper">Dive</button>` : ''}${hasSnort(s.cls) ? '<button id="srt" title="Run the diesels at periscope depth">Snorkel</button>' : ''}${s.cls.tow ? '<button id="tow">Array: in</button>' : ''}${s.cls.mounts.some((m) => { const q = WEAPONS[m.w]; return (q.kind === 'msl' || q.kind === 'torp') && q.nuke; }) || s.air.some((g) => PLANES[g.type].loads.some((l) => l.nuke)) ? '<button id="nuk">Nuclear: locked</button>' : ''}${starGun(s) >= 0 ? '<button id="star">Star shell</button>' : ''}${s.rig ? '<button id="sl" title="Set or furl the sails">Sails: in</button>' : ''}${s.cls.sweep ? '<button id="swp">Sweep: in</button>' : ''}${s.cls.mounts.some((m) => isMine(m.w)) ? '<button id="lay">Lay mines</button>' : ''}${s.cls.searchlights ? '<button id="lite">Searchlight</button>' : ''}${s.cls.smoke ? '<button id="smk">Smoke</button>' : ''}<button id="fire" class="fire">FIRE</button></div>`;
  show(...([...tmp.children] as HTMLElement[])); bindTime();
  const br = $('.br'), bl = $('.bl'), fit = new ResizeObserver(() => { if (!br.isConnected) return; ui.style.setProperty('--br', `${Math.max(br.offsetHeight, bl.offsetHeight)}px`); ui.style.setProperty('--bl', `${bl.offsetWidth}px`); }); fit.observe(br); fit.observe(bl); // phone portrait stacks the batteries above the helm and the action buttons, landscape sets them between
  panel = s.air.length ? new AirPanel(world, s, addLog) : null; if (panel) { ui.append(panel.el); click(ui, '#airb', () => { only(panel!); }); }
  const amap = newMap(s); click(ui, '#mapb', () => amap!.toggle()); if (panel) { panel.map = () => amap!.toggle(); panel.look = (hangar) => { view.hangarOf = hangar ? s.id : -1; amap!.el.hidden = true; follow = true; chase = -1; targetMpp = Math.max((s.cls.L * 1.15) / innerWidth, (s.cls.L * 1.25) / innerHeight); }; }
  dcp = new DamagePanel(world, s); ui.append(dcp.el); click(ui, '#dcb', () => only(dcp!)); flt = new FleetPanel(world, s, addLog); ui.append(flt.el); amap.fleet = flt; click(ui, '#flb', () => only(flt!)); stp = new StoresPanel(s); ui.append(stp.el); click(ui, '#stb', () => only(stp!)); if ($('#emc')) click(ui, '#emc', () => { s.radarOn = !s.radarOn; addLog(s.radarOn ? 'Radars transmitting' : 'Radar silence: harder to find, but SAMs are blind', 1); });
  foe = new FoePanel(world, s); ui.append(foe.el); click(ui, '#ti', () => only(foe!)); click(ui, '#tp', () => cycle(-1)); click(ui, '#tn', () => cycle(1)); click(ui, '#tvb', () => { tv = !tv; }); click(ui, '#tvx', () => { tv = false; }); click(ui, '#tvi', () => { tvz = Math.max(0.15, tvz / 1.4); }); click(ui, '#tvo', () => { tvz = Math.min(12, tvz * 1.4); }); flick($('#tv .hole')); flick($('#tgt'));
  addSensors(); shore = world.ground?.side === s.side ? new ShorePanel(world, s, addLog) : null; lando = s.landing && !shore ? new LandOrder(world, s, addLog, $('.br')) : null;
  if (shore) { ui.append(shore.el); const b = document.createElement('button'); b.id = 'isl'; b.textContent = 'Island'; $('.br').prepend(b); click(ui, '#isl', () => only(shore!)); shore.look = (x, y) => { follow = false; chase = -1; view.x = x; view.y = y; targetMpp = Math.min(targetMpp, 1.2); }; }
  if ($('#chf')) { click(ui, '#chf', () => { if (!fireChaff(world, s)) addLog('No chaff left', 2); }); click(ui, '#jam', () => { s.jamOn = !s.jamOn; addLog(s.jamOn ? 'Jamming: enemy radars see less, but know where you are' : 'Jammers will start when missiles are coming', 1); }); }
  if (sub) { click(ui, '#dive', () => plunge(s, true)); click(ui, '#srf', () => { if (s.orderDepth > 0.5) plunge(s); }); click(ui, '#pd', () => { const d = awash(s.cls); if (clearance(s.cls, world.bottom(s.x, s.y)) < d) { addLog('Too shallow for that here', 2); return; } s.orderDepth = d; ($('#dep') as HTMLInputElement).value = String(-d); if (s.cls.semi) addLog(`Semi-submerged, ${d} m: only the island above water`, 1); }); }
  if ($('#srt')) click(ui, '#srt', () => { s.snort = !s.snort; addLog(!s.snort ? 'Snorkel lowered, running on the battery' : s.depth > 14.5 ? 'Snorkel ready: it works at periscope depth, 12 m' : 'Snorkel up. The diesels are loud and the mast shows on radar', 1); });
  if ($('#tow')) click(ui, '#tow', () => { s.towOut = !s.towOut; addLog(s.towOut ? s.cls.tow!.max <= 4 ? `Lowering the ${s.cls.tow!.name}. Stop the ship to listen` : `Streaming the ${s.cls.tow!.name}: four minutes. Listen below ${s.cls.tow!.max} kts` : s.cls.tow!.max <= 4 ? 'Raising the sonar' : 'Recovering the array', 1); });
  if ($('#nuk')) click(ui, '#nuk', () => { nukes = (nukes + 1) % 3; s.release = nukes === 2; s.bats.forEach((b, i) => { const q = WEAPONS[s.cls.mounts[s.cls.batteries[i].mounts[0]].w]; if ((q.kind === 'msl' || q.kind === 'torp') && q.nuke) b.ammo = nukes === 2 && nukesLeft(s, i) > 0 ? 'N' : 'AP'; }); if (nukes === 1) addLog('Nuclear release requested. Tap again to arm.', 2); else if (nukes === 2) addLog('Nuclear weapons armed.', 2); });
  if ($('#star')) click(ui, '#star', () => { const o = world.contact(s.side, s.targetId), a = s.bats.find((b) => b.aim)?.aim ?? o ?? { x: s.x + Math.sin(s.hdg) * 6000, y: s.y + Math.cos(s.hdg) * 6000 }, no = starShell(world, s, a.x, a.y); addLog(no ?? (o ? 'Star shell away' : 'Star shell away, 6 km ahead'), no ? 1 : 0); });
  if ($('#sl')) click(ui, '#sl', () => { const r = s.rig!; r.order = r.order === 0 ? 0.5 : r.order < 1 ? 1 : 0; const d = wrap(world.weather.dir + Math.PI - s.hdg) * 57.2958, off = Math.abs(d), at = `wind ${Math.round(off)}° off the bow to ${d >= 0 ? 'starboard' : 'port'}`; addLog(r.order === 0 ? 'Furling the sails' : `${r.order < 1 ? 'Setting topsails' : 'Setting all plain sail'}: ${at}${off < 60 ? '. Too close: turn away from it or she is taken aback' : ''}`, 1); });
  if ($('#swp')) click(ui, '#swp', () => { s.sweepOut = !s.sweepOut; addLog(s.sweepOut ? `Streaming the sweep: ninety seconds. Keep below ${s.cls.sweep!.max} kts` : 'Recovering the sweep', 1); });
  if ($('#lay')) click(ui, '#lay', () => { s.laying = !s.laying; addLog(s.laying ? 'Laying mines. Keep a steady course' : 'Minelaying stopped', 1); });
  bindScope();
  s.cls.batteries.forEach((b, i) => {
    const w = WEAPONS[s.cls.mounts[b.mounts[0]].w], e = h(`<div class="bat"><button class="top" title="Select ${b.label}">${ICONS[w.icon]}<span class="nm">${b.label}</span><span class="side">${b.side === 'P' ? 'PORT' : b.side === 'S' ? 'STARBOARD' : '&nbsp;'}</span><span class="st"></span><span class="ac"></span></button><button class="mode"></button></div>`);
    click(e, '.top', () => { sel = sel === i ? -1 : i; }); click(e, '.mode', () => { const q = s.bats[i]; q.auto = !q.auto; q.salvo = 0; }); $('#bats').append(e);
  });
  helm = new HelmPanel(ui, world, s);
  const dp = $('#dep') as HTMLInputElement | null; if (dp) { dp.min = String(-Math.ceil((s.cls.maxDepth ?? 200) / 10) * 10); dp.value = String(-s.orderDepth); dp.addEventListener('input', () => (s.orderDepth = -dp.value)); }
  click(ui, '#mid', steady); click(ui, '#ctr', () => { follow = true; chase = -1; }); click(ui, '#fire', fire); click(ui, '#quit', leave);
  click(ui, '#auto', () => { const all = s.bats.every((b) => b.auto); s.bats.forEach((b) => { b.auto = !all; b.salvo = 0; }); });
  if ($('#ammo')) click(ui, '#ammo', () => { const t = s.bats[0].ammo === 'AP' ? 'HE' : 'AP'; s.bats.forEach((b) => (b.ammo = t)); });
  if ($('#lite')) click(ui, '#lite', () => (s.lightOn = !s.lightOn)); if ($('#smk')) click(ui, '#smk', () => (s.smokeOn = !s.smokeOn));
}
function bindScope() {
  if ($('#rad')) click(ui, '#rad', () => { scope = 'radar'; hud.blips.clear(); }); if ($('#son')) click(ui, '#son', () => { scope = 'sonar'; hud.blips.clear(); });
  $('#scope')?.addEventListener('click', () => { const o = scope === 'radar' ? [0, 20000, 50000, 100000, 200000, 400000] : [0, 5000, 10000, 20000, 50000, 100000]; hud.zoom[scope] = o[(o.indexOf(hud.zoom[scope]) + 1) % o.length]; hud.blips.clear(); });
}
/** The small screen and its buttons follow the ship: a set she does not carry is left out. */
function fitScope(s: Ship) {
  const l = scopesOf(s.cls), on = (q: string, v: boolean) => { const e = $(q); if (e) e.style.display = v ? '' : 'none'; }; scoped = s.id; hud.blips.clear(); scope = openScope(s.cls, scope) ?? scope;
  on('#scope', l.length > 0); on('#rad', l.includes('radar')); on('#son', l.includes('sonar'));
}
/** Side panels share one place: opening one closes the others. */
function only(p: { el: HTMLElement; toggle(): void }) { for (const q of [panel, dcp, stp, flt, senp, foe, shore, look]) if (q && q !== p) q.el.hidden = true; p.toggle(); }
/** One target at a time, a ship or an aircraft: whatever is on automatic fires at it and at nothing else. */
let foe: FoePanel | null = null, tv = false, tvz = 1, fall = '', fallT = 0;
function setAir(uid: number) { if (!me) return; me.airPick = uid; me.targetId = -1; me.bats.forEach((b) => { b.targetId = -1; b.aim = null; b.airId = -1; }); }
const picked = () => (me && me.targetId < 0 && me.airPick >= 0 ? world.planes.find((p) => p.uid === me!.airPick && !p.dead && world.airTracks[me!.side].has(p.uid)) : undefined);
/** Ships first, nearest to farthest as they were found, then aircraft. */
function targets(): { id: number; air: boolean }[] {
  const s = me!, l = [...world.contacts[s.side].values()].filter((c) => { const o = world.ships[c.id]; return !o.sunk && !o.out && knows(s, c); }).sort((a, b) => Math.floor(a.firstT / 5) - Math.floor(b.firstT / 5) || Math.round((Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y)) / 3000) || a.id - b.id).map((c) => ({ id: c.id, air: false }));
  return [...l, ...world.planes.filter((p) => p.side !== s.side && !p.dead && world.airTracks[s.side].get(p.uid)?.live).map((p) => ({ id: p.uid, air: true }))];
}
function cycle(d: number) {
  if (!me || me.sunk) return; const l = targets(); if (!l.length) return; const pa = picked(), i = l.findIndex((q) => (pa ? q.air && q.id === pa.uid : !q.air && q.id === me!.targetId)), q = l[i < 0 ? (d > 0 ? 0 : l.length - 1) : (i + d + l.length) % l.length]; if (q.air) setAir(q.id); else setTarget(q.id); snd.click();
}
/** A quick sideways stroke on a panel goes to the next or the previous target. */
function flick(e: HTMLElement) { let x = 0, y = 0; e.addEventListener('pointerdown', (q) => { x = q.clientX; y = q.clientY; }); e.addEventListener('pointerup', (q) => { const dx = q.clientX - x; if (Math.abs(dx) > 40 && Math.abs(dx) > 2 * Math.abs(q.clientY - y)) cycle(dx < 0 ? 1 : -1); }); }
/** Circles round the player's own ship, with the view drawn back far enough to see the guns' reach. */
let before = 0;
function toggleRings() {
  if (!me) return; hud.rings = !hud.rings; follow = true; chase = -1; if (!hud.rings) { if (before) targetMpp = before; return; } before = view.mpp; const l = rings(me).filter((q) => q.kind !== 'sense' && q.r < 45000), R = Math.max(3000, ...l.map((q) => q.r)); targetMpp = Math.max(view.mpp, (R * 2.2) / Math.min(innerWidth, innerHeight));
}
/** Keep the target window on the target. */
function aimWindow() {
  const e = $('#tv'), s = me; if (!e) { view.inset = null; return; } const o = s && s.targetId >= 0 ? world.ships[s.targetId] : null, p = picked(), c = o && world.contact(s!.side, o.id), ok = !!s && tv && !(amap && !amap.el.hidden) && ((!!o && !o.sunk && (o.target || !!c?.live)) || !!p); ui.classList.toggle('tvon', tv); if (e.hidden === tv) e.hidden = !tv; if (!ok) { view.inset = null; return; }
  const r = $('.hole', e).getBoundingClientRect(), L = o ? o.cls.L * 1.5 : 90, t = o ?? p!; view.inset = { x: t.x, y: t.y, mpp: Math.max(L / r.width, (o ? o.cls.L * 1.1 : 60) / r.height) * tvz, px: r.left, py: r.top, w: r.width, h: r.height, id: o ? o.id : -1 };
}
function setTarget(id: number) { if (!me) return; me.airPick = -1; me.targetId = id; me.bats.forEach((b) => { if (!b.auto) { b.targetId = id; b.aim = null; } }); }
let helm: HelmPanel | null = null;
function steady() { if (!me) return; me.helm = null; me.waypoint = null; me.orderHdg = me.hdg; const r = $('#ru') as HTMLInputElement | null; if (r) r.value = '0'; }
function watchUi() {
  const tmp = document.createElement('div'); tmp.innerHTML = `${timeBar()}<div class="tr panel"><canvas id="scope" width="340" height="340"></canvas><div class="tabs"><button id="rad">Radar</button><button id="son">Sonar</button><button id="snb">Sensors</button></div></div><div class="log" id="log" style="top:12px"></div><div class="watch panel"><button id="pv" aria-label="Previous unit">‹</button><button id="who" title="Damage, stores and orders (I)"></button><button id="nx" aria-label="Next unit">›</button><button id="nb">New battle</button><button id="quit">Menu</button></div>`;
  show(...([...tmp.children] as HTMLElement[])); bindTime(); look = new LookPanel(world, () => subj); ui.append(look.el);
  click(ui, '#pv', () => aim(step(world, subj, -1))); click(ui, '#nx', () => aim(step(world, subj, 1))); click(ui, '#who', () => { focusT = 1e9; only(look!); }); click(ui, '#nb', watch); click(ui, '#quit', menu); panel = null; dcp = null; stp = null; flt = null; shore = null; scope = 'radar'; scoped = -1; addSensors(); bindScope(); { const m = newMap(null); m.all = true; m.pick = (id) => { aim({ k: 'ship', id }); m.el.hidden = true; }; }
}
/** Fire the selected battery, or every manual battery if none is selected. */
function fire() {
  const s = me; if (!s || s.sunk || s.out) return; let any = false; const pa = picked();
  s.cls.batteries.forEach((d, i) => { const w = WEAPONS[s.cls.mounts[d.mounts[0]].w], b = s.bats[i]; if (sel >= 0 ? i !== sel : b.auto || w.kind === 'dc') return; if (pa && w.kind === 'gun') { if (s.cls.batteries[i].mounts.some((q) => aaReach(s.cls.mounts[q].w))) { b.burst = world.t + 6; any = true; } return; } if (w.kind === 'dc' && w.fwd) { if (s.targetId >= 0) b.targetId = s.targetId; const o = world.ships[b.targetId]; b.dcDepth = o ? clamp(o.depth + world.rng.gauss() * 12, 15, 400) : 60; if (o || b.aim) { world.fire(s, i); any = true; } return; } if (w.kind === 'dc') { const c = [...world.contacts[s.side].values()].filter((q) => world.ships[q.id].cls.maxDepth).sort((a, q) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(q.x - s.x, q.y - s.y))[0]; b.dcDepth = c ? clamp(world.ships[c.id].depth + world.rng.gauss() * 14, 15, 200) : 60; world.fire(s, i); any = true; return; } if (w.kind === 'msl' && w.role === 'sam') { b.airId = s.airPick; if (b.airId >= 0) { b.targetId = -1; b.salvo++; any = true; } else if (s.targetId >= 0 && surfaceReach(w) && (sel >= 0 || !s.cls.mounts.some((q) => { const o = WEAPONS[q.w]; return o.kind === 'msl' && o.role === 'ssm'; }))) { b.targetId = s.targetId; b.aim = null; b.salvo = Math.min(b.salvo + 1, 4); any = true; } return; } if (b.targetId < 0 && !b.aim) b.targetId = s.targetId; if (b.targetId >= 0 || b.aim) { if (w.kind === 'msl') { if (sel < 0 && w.role === 'asw' && !(b.targetId >= 0 && world.ships[b.targetId].depth > 2)) return; b.salvo = Math.min(b.salvo + 1, 20); } else world.fire(s, i); any = true; } });
  if (!any && sel >= 0 && s.cls.batteries[sel] && (WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w] as { fwd?: number }).fwd) addLog('Tap a submarine or a place on the sea for the rockets first.', 1); else if (!any) addLog(pa ? 'Nothing here can reach an aircraft.' : s.targetId < 0 ? 'No target. Tap an enemy first.' : 'No manual battery to fire.', 1);
}
function tap(px: number, py: number) {
  if (mode === 'watch') { const q = under(world, px, py, (x, y, z) => view.proj(x, y, view.eye ? Math.max(0, z) : 0)); if (q) { const z = targetMpp; aim(q); if (z < 3) targetMpp = z; if (look!.el.hidden) only(look!); snd.click(); } return; }
  if (mode !== 'play' || !me || me.sunk) return; const s = me, P = (x: number, y: number, z = 0) => view.proj(x, y, view.eye ? Math.max(0, z) : 0) ?? { x: -1e5, y: -1e5, mpp: 1 }; let best = -1, bd = 34;
  for (const c of world.contacts[s.side].values()) { const o = world.ships[c.id]; if (o.sunk || !knows(s, c)) continue; const vis = c.src === 'visual' && c.live, q = Hud.pin(view, vis ? o.x : c.x, vis ? o.y : c.y), d = Math.hypot(q.x - px, q.y - py) - (q.off ? 6 : Math.min(120, (o.cls.L * 0.4) / P(c.x, c.y).mpp)); if (d < bd) { bd = d; best = c.id; } }
  const p = view.worldAt(px, py); if (view.eye && best < 0 && Math.hypot(p.x - view.eye.x, p.y - view.eye.y) > 36000 && ![...world.planes, ...world.missiles].some((o) => { const q = P(o.x, o.y, o.z); return Math.hypot(q.x - px, q.y - py) < 22; })) return; if ((panel?.picking && panel.tapSea(p.x, p.y)) || (flt?.picking && flt.tapSea(p.x, p.y)) || lando?.tap(p.x, p.y)) { snd.click(); return; }
  if (best < 0 && sel < 0 && shore?.tap(p.x, p.y, view.mpp)) { if (shore.el.hidden) only(shore); else shore.draw(); snd.click(); return; }
  // Aircraft and missiles, if nothing else is under the finger.
  if (best < 0 && sel < 0) { let ob = -1, od = 20; for (const o of [...world.planes, ...world.missiles]) if (o.side === s.side) { const q = P(o.x, o.y, o.z), d = Math.hypot(q.x - px, q.y - py); if (d < od) { od = d; ob = o.uid; } } if (ob >= 0) { chase = ob; follow = false; snd.click(); return; } }
  if (best < 0) { let ab = -1, ad = 22; for (const c of world.airTracks[s.side].values()) { const o = world.air(c.uid); if (!o || !c.live) continue; const q = P(o.x, o.y, o.z), d = Math.hypot(q.x - px, q.y - py); if (d < ad) { ad = d; ab = c.uid; } } if (ab >= 0) { if (sel < 0) { if (s.airPick === ab && s.targetId < 0) { if (foe!.el.hidden) only(foe!); } else setAir(ab); snd.click(); return; } s.airPick = ab; s.cls.batteries.forEach((d, i) => { const w = WEAPONS[s.cls.mounts[d.mounts[0]].w]; if (w.kind === 'msl' && w.role === 'sam') { s.bats[i].airId = ab; s.bats[i].targetId = -1; if (sel === i && !s.bats[i].auto) s.bats[i].salvo++; } }); snd.click(); return; } }
  if (best >= 0) { if (sel >= 0) { const b = s.bats[sel]; b.targetId = best; b.aim = null; b.airId = -1; s.targetId = best; if (!b.auto) { const q = WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w]; if (q.kind === 'msl' && q.role === 'sam' && !surfaceReach(q)) addLog('These missiles cannot be used against ships.', 1); else if (WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w].kind === 'msl') b.salvo++; else world.fire(s, sel); } } else { setTarget(best); if (foe!.el.hidden) only(foe!); } snd.click(); }
  else if (sel < 0 && view.eye && (() => { const q = P(s.x, s.y, s.cls.L * 0.05); return Math.hypot(q.x - px, (q.y - py) * 1.6) < Math.max(26, (s.cls.L * 0.45) / q.mpp); })()) return;
  else if (sel < 0 && !view.eye && Math.hypot(view.sx(s.x) - px, view.sy(s.y) - py) < Math.max(26, (s.cls.L * 0.45) / view.mpp) && onOwn(s, px, py)) { toggleRings(); snd.click(); }
  else if (sel >= 0) { const b = s.bats[sel]; if (!b.auto) { b.aim = p; b.targetId = -1; } }
  else { s.waypoint = p; s.helm = null; s.orderHdg = null; const r = $('#ru') as HTMLInputElement | null; if (r) r.value = '0'; if (s.throttle < 0.1) s.throttle = 0.5; }
}

/** Down, or up again: to a depth where nothing on the surface sees her, but clear of the bottom. With `more` never up, but ten metres deeper each time. */
function plunge(s: Ship, more = false) {
  const c = s.cls, max = c.maxDepth ?? 0; if (!max) return; const at = s.orderDepth, first = firstDive(c, world.bottom(s.x, s.y)); if (at > 0.5 && !more) { s.orderDepth = 0; addLog('Surfacing', 1); } else if (at > 0.5 && at >= first) { const d = Math.min(max, clearance(c, world.bottom(s.x, s.y)), Math.floor(at / 10 + 1.001) * 10); if (d < at + 1) { addLog(at >= max - 1 ? `${max} m is as deep as she goes` : 'The bottom is too close', 2); return; } s.orderDepth = Math.floor(d); addLog(`Diving to ${s.orderDepth} m`, 1); } else { const deep = first; if (!deep) { addLog('Too shallow to dive here', 2); return; } s.orderDepth = Math.round(deep); addLog(`Diving to ${s.orderDepth} m`, 1); }
  const q = $('#dep') as HTMLInputElement | null; if (q) q.value = String(-s.orderDepth);
}
/** On the hull itself, or on her mark when she is drawn small. */
const onOwn = (s: Ship, px: number, py: number) => { if (s.cls.L / view.mpp < 60) return true; const p = view.worldAt(px, py), l = world.local(s, p.x, p.y); return Math.abs(l.x) < s.cls.L / 2 + 6 && Math.abs(l.y) < s.cls.B / 2 + 14 * view.mpp; };

// ---- Input -------------------------------------------------------------------------------
const gl = $('#gl') as HTMLCanvasElement, ptr = new Map<number, { x: number; y: number }>(); let moved = 0, pinch = 0, slide = false, /* the right button: look round */ turn = false, midX = 0, midY = 0; const start = { t: 0, x: 0, y: 0, vx: 0, vy: 0, follow: true, chase: -1 };
gl.addEventListener('contextmenu', (e) => e.preventDefault());
const zoomAt = (f: number, px: number, py: number) => {
  if (rig.mode !== 'top') { rig.zoom(f); return; } const top = Math.max(widest(), hud.rings ? view.mpp : 0); if (f > 1 && view.mpp >= widest() * 0.999 && amap) { over += Math.log(f); if (over > 0.22) { over = 0; amap.floor = widest(); if (amap.el.hidden) amap.from(view.x, view.y); return; } } else over = 0;
  const a = view.worldAt(px, py); targetMpp = view.mpp = clamp(view.mpp * f, 0.035, top); if (!follow) { const b = view.worldAt(px, py); view.x += a.x - b.x; view.y += a.y - b.y; } };
gl.addEventListener('pointerdown', (e) => { snd.start(); if (mode === 'ency') room.aimAt(e.clientX, e.clientY); gl.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); slide = (mode === 'ency' ? e.button > 0 : e.button === 1) || e.shiftKey; turn = e.button === 2 && !e.shiftKey; if (ptr.size === 1) { moved = 0; Object.assign(start, { t: performance.now(), x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, follow, chase }); } else { moved = 99; const [a, b] = [...ptr.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); midX = (a.x + b.x) / 2; midY = (a.y + b.y) / 2; } });
gl.addEventListener('pointermove', (e) => {
  if (mode === 'ency') room.aimAt(e.clientX, e.clientY); const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (mode === 'ency') { const X = (a.x + b.x) / 2, Y = (a.y + b.y) / 2; room.pan(X - midX, Y - midY); room.zoomBy(d / (pinch || d), X, Y); midX = X; midY = Y; } else { const X = (a.x + b.x) / 2, Y = (a.y + b.y) / 2; if (view.eye) rig.pan(X - midX, Y - midY, 0.83 / innerHeight); midX = X; midY = Y; zoomAt((pinch || d) / d, X, Y); } pinch = d; }
  else if (moved > 8) { if (turn && (mode === 'play' || mode === 'watch') && rig.mode === 'top') { /* from overhead the right button takes the eye down beside the ship */ lookFrom('orbit'); } if (mode === 'ency') { if (slide) room.pan(dx, dy); else room.swipe(dx, dy); } else if (mode !== 'menu' && rig.mode !== 'top') { if (slide) rig.pan(dx, dy, 0.83 / innerHeight); else rig.drag(dx, dy); } else if (mode !== 'menu') { follow = false; chase = -1; view.x -= dx * view.mpp; view.y += dy * view.mpp; } }
});
const up = (e: PointerEvent) => {
  // A quick stroke to the side changes target. The view goes back to where it was.
  const dx = e.clientX - start.x, dy = e.clientY - start.y; if (mode === 'play' && me && !view.eye && e.type === 'pointerup' && ptr.size === 1 && moved < 9000 && !slide && !turn && pinch === 0 && performance.now() - start.t < 330 && Math.abs(dx) > 60 && Math.abs(dx) > 2.2 * Math.abs(dy)) { ptr.delete(e.pointerId); follow = start.follow; chase = start.chase; if (!follow) { view.x = start.vx; view.y = start.vy; } cycle(dx < 0 ? 1 : -1); return; }
  if (ptr.delete(e.pointerId) && !ptr.size && moved <= 8 && !turn && e.type === 'pointerup') tap(e.clientX, e.clientY); if (!ptr.size) pinch = 0; };
gl.addEventListener('pointerup', up); gl.addEventListener('pointercancel', up);
gl.addEventListener('wheel', (e) => { e.preventDefault(); if (mode === 'ency') room.zoomBy(Math.exp(-e.deltaY * 0.0014), e.clientX, e.clientY); else zoomAt(Math.exp(e.deltaY * 0.0012), e.clientX, e.clientY); }, { passive: false });
// Over the panels the wheel still zooms, unless there is a list to scroll under it.
addEventListener('wheel', (e) => { if (mode !== 'ency' || e.target === gl) return; const q = (e.target as HTMLElement).closest?.('.list,.info,select') as HTMLElement | null; if (q && (q.scrollHeight > q.clientHeight + 2 || q.tagName === 'SELECT')) return; e.preventDefault(); room.zoomBy(Math.exp(-e.deltaY * 0.0014), e.clientX, e.clientY); }, { passive: false });
addEventListener('keydown', (e) => {
  if (mode === 'ency' && !/INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName)) {
    const k = e.key, s = 60; if (k === '+' || k === '=') room.zoomBy(1.25); else if (k === '-') room.zoomBy(0.8); else if (k === 'ArrowLeft') room.pan(s, 0); else if (k === 'ArrowRight') room.pan(-s, 0); else if (k === 'ArrowUp') room.pan(0, s); else if (k === 'ArrowDown') room.pan(0, -s); else if (k === '0') room.glide('orbit'); else return; e.preventDefault(); return;
  }
  if (mode !== 'play' && mode !== 'watch') return; const k = e.key.toLowerCase(), s = me;
  if (/^f[1-6]$/.test(k)) { e.preventDefault(); if (!e.repeat) lookFrom(LOOKS[+k[1] - 1][0]); return; } if (k === 'g' && !e.ctrlKey) { grid(); return; }
  if (rig.mode === 'free') { const q = mode === 'watch' ? ({ w: 'arrowup', s: 'arrowdown', a: 'arrowleft', d: 'arrowright' } as Record<string, string>)[k] ?? k : k; if (rig.key(q, true)) { e.preventDefault(); return; } }
  if (k === ' ') { paused = !paused; e.preventDefault(); } else if (k === '+' || k === '=') speed = Math.min(SPEEDS.length - 1, speed + 1); else if (k === '-') speed = Math.max(0, speed - 1); else if (k === 'c') { follow = true; chase = -1; } else if (k === 'm' && amap) amap.toggle();
  if (mode === 'watch') { if (k === 'arrowright' || k === ']') aim(step(world, subj, 1)); else if (k === 'arrowleft' || k === '[') aim(step(world, subj, -1)); else if (k === 'i') only(look!); }
  if (!s) return; const th = $('#th') as HTMLInputElement, ru = $('#ru') as HTMLInputElement;
  if (k === 'w' || k === 's') { helm!.notch(k === 'w' ? 1 : -1); } else if (k === 'a' || k === 'd') { s.waypoint = null; s.orderHdg = null; s.helm = clamp((s.helm ?? 0) + (k === 'd' ? 0.25 : -0.25), -1, 1); ru.value = String(s.helm); } else if (k === 'x') steady(); else if (k === 'f') fire(); else if (k >= '1' && k <= '9' && +k <= s.bats.length) sel = sel === +k - 1 ? -1 : +k - 1; else if (k === 'escape') sel = -1; else if (k === 'arrowright' || k === ']') cycle(1); else if (k === 'arrowleft' || k === '[') cycle(-1); else if (k === 't') tv = !tv; else if (k === 'i') only(foe!); else if (k === 'r') toggleRings(); else if (k === 'v') plunge(s);
});
addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); rig.key(({ w: 'arrowup', s: 'arrowdown', a: 'arrowleft', d: 'arrowright' } as Record<string, string>)[k] ?? k, false); }); addEventListener('blur', () => { for (const k of ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'pageup', 'pagedown']) rig.key(k, false); });
addEventListener('resize', () => { view.resize(); hud.resize(); if (amap) amap.floor = widest(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') paused = true; });

// ---- Frame -------------------------------------------------------------------------------
function endCard() {
  const won = me ? world.over === me.side : false, s = me!, pct = s.shots ? ((100 * s.hits) / s.shots).toFixed(1) : '0';
  const e = h(`<div class="end panel"><h2>${(me!.sunk || me!.out) && !won ? 'Ship lost' : won ? 'Victory' : 'Defeat'}</h2><div>${s.name}: ${s.kills} sunk, ${s.shots} rounds fired, ${s.hits} hits (${pct}%)</div><div>Action lasted ${Math.round(world.t / 60)} minutes</div>${world.why ? `<div>${world.why}</div>` : ''}${world.duty.done + world.duty.failed ? `<div>Orders carried out: ${world.duty.done}. Disregarded: ${world.duty.failed}</div>` : ''}<div class="row"><button id="ag" class="on">${driven() ? 'Drive again' : 'Fight again'}</button><button id="mn">${driven() ? 'Encyclopedia' : 'Menu'}</button></div></div>`);
  ui.append(e); click(e, '#ag', () => play(lastSetup as Brief)); click(e, '#mn', leave);
}
function drain(simDt: number) {
  const near = (x: number, y: number) => Math.hypot(x - view.x, y - view.y) + view.mpp * 250, fast = SPEEDS[speed] > 2, audible = mode !== 'menu';
  for (const e of world.events) {
    if (me && e.k === 'splash' && e.from === me.id && e.cal > 60 && me.targetId >= 0) { const o = world.ships[me.targetId], d = Math.hypot(o.x - me.x, o.y - me.y) || 1, nx = (o.x - me.x) / d, ny = (o.y - me.y) / d, a = (e.x - o.x) * nx + (e.y - o.y) * ny, b = (e.x - o.x) * ny - (e.y - o.y) * nx; if (Math.hypot(a, b) < 4000) { fall = `Last shell: ${Math.abs(a) < 15 ? 'range right' : `${Math.round(Math.abs(a) / 10) * 10} m ${a > 0 ? 'over' : 'short'}`}${Math.abs(b) < 15 ? '' : `, ${Math.round(Math.abs(b) / 10) * 10} m ${b > 0 ? 'right' : 'left'}`}`; fallT = world.t; } }
    view.effect(e, world); if (e.k === 'msg') { if (mode === 'watch' ? e.level > 0 && (e.level === 2 || /sinking|blown/.test(e.text)) && e.side === 0 || (mode === 'watch' && /lost$/.test(e.text) && e.side === 1) : me && e.side === me.side) { addLog(e.text, e.level); if (e.level === 2 && me && e.text.startsWith(me.name)) snd.alarm(); } continue; }
    if (!audible) continue;
    if (e.k === 'muzzle') { if (!e.gun.rocket) snd.gun(e.gun.cal, near(e.x, e.y), fast); else if (e.barrel % 3 === 0) snd.missile(1.4, near(e.x, e.y), fast); } else if (e.k === 'splash') { if (e.cal > 60) snd.splash(e.cal, near(e.x, e.y)); } else if (e.k === 'hit') { if (e.cal > 60) snd.boom(e.cal / 200, near(e.x, e.y), fast); } else if (e.k === 'explode') snd.boom(e.size, near(e.x, e.y), fast); else if (e.k === 'under') snd.under(near(e.x, e.y), e.depth); else if (e.k === 'breach') snd.splash(300, near(e.x, e.y)); else if (e.k === 'rocket') snd.missile(e.small ? 1.2 : 2.2, near(e.x, e.y), fast); else if (e.k === 'plop') snd.splash(130, near(e.x, e.y)); else if (e.k === 'mlaunch') snd.missile(e.len, near(e.x, e.y), fast); else if (e.k === 'flak') snd.flak(near(e.x, e.y) + e.z, e.size); else if (e.k === 'airkill') snd.boom(1, near(e.x, e.y) + e.z, fast); else if (e.k === 'takeoff') { if (e.jet) snd.jet(near(e.x, e.y)); } else if (e.k === 'nuke') snd.nuke(near(e.x, e.y), fast);
  }
  world.events.length = 0; if (simDt > 0) for (const p of world.torps) if (p.aliveT > 0 && (mode !== 'play' || p.w.wake || world.ships[p.from].side === me?.side) && Math.random() < simDt * 5) view.torpedoTrack(p.x, p.y, trail(p.w));
}
let uiT = 0, scoped = -1;
function refresh(dt: number) {
  uiT += dt; const lg = $('#log'); if (lg) { const now = performance.now(), l = log.filter((q) => now - q.t < 9000); lg.replaceChildren(...l.map((q) => { const d = document.createElement('div'); d.className = 'l' + q.level; d.textContent = q.text; return d; })); }
  tut?.tick(); panel?.tick(dt); dcp?.tick(dt); foe?.tick(dt); look?.tick(dt); stp?.tick(dt); flt?.tick(dt); shore?.tick(dt); if (mode === 'play' || mode === 'watch') amap?.tick(dt); { const s = viewer(); senp?.tick(paused ? 0 : dt); if (s && scoped !== s.id) fitScope(s); if (s && $('#scope') && scopesOf(s.cls).length) { hud.scope($('#scope') as HTMLCanvasElement, world, s, scope, paused ? 0 : dt, () => { if (me) snd.ping(); }); } }
  if (uiT < 0.15) return; uiT = 0; const hh = Math.floor(world.hour), mm = Math.floor((world.hour % 1) * 60);
  $('#clk').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}  ${paused ? 'Paused' : SPEEDS[speed] + '×'}`; $('#wxl').textContent = `${world.weather.kind}, force ${world.weather.wind}`; $('#pause').classList.toggle('on', paused);
  { const n = flying(), b = $('#snb'), t = n ? `Sensors: ${n} up` : 'Sensors'; if (b) { if (b.textContent !== t) b.textContent = t; b.classList.toggle('on', !!senp && !senp.el.hidden); const any = !!senp?.any; b.style.display = any ? '' : 'none'; if (mode === 'watch') $('.tr').style.display = any ? '' : 'none'; } $('#rad')?.classList.toggle('on', scope === 'radar'); $('#son')?.classList.toggle('on', scope === 'sonar'); }
  if (mode === 'watch') { const s = world.ships[focus]; if (subj.k !== 'ship') { $('#who').textContent = subj.k === 'strip' && world.strip ? `${world.ground!.zone.name}: ${world.strip.closed ? 'runway closed' : 'airstrip'}, ${stripAir(world, world.strip)} aircraft` : spotOf(world, subj)?.name ?? 'Lost'; return; } $('#who').textContent = `${s.name}, ${s.sunk ? 'sinking' : s.out ? 'burning wreck' : Math.round((100 * s.hp) / s.maxHp) + '%'}`; return; }
  if (!me) return; const s = me, set = (q: string, t: string) => { const e = $(q); if (e && e.textContent !== t) e.textContent = t; };
  set('#hd', fmt(s.hdg) + '°'); set('#sp', (s.spd / KTS).toFixed(0) + ' kts'); set('#dpt', s.depth.toFixed(0) + ' m'); set('#en', Math.round(s.energy * 100) + '%'); if ($('#subl')) { const n = cavitating(s); set('#subl', s.depth <= 3 ? 'Surfaced' : s.cls.semi && Math.abs(s.depth - s.cls.semi) < 1.5 ? 'Semi-submerged' : `Noise: ${noiseWord(s)}${n ? '' : `. Cavitates above ${Math.floor(cavSpeed(s))} kts`}${nuclear(s.cls) ? '' : `. Air ${airLeft(s).toFixed(0)} h`}`); $('#subl').classList.toggle('bad', n || snorting(s) || s.breath < 0.1); $('#pd').classList.toggle('on', s.orderDepth === awash(s.cls)); $('#srf').classList.toggle('on', s.orderDepth < 0.5); $('#dive').classList.toggle('on', s.orderDepth > awash(s.cls)); if ($('#srt')) { set('#srt', !s.snort ? 'Snorkel' : snorting(s) ? 'Snorkelling' : 'Snorkel: ready'); $('#srt').classList.toggle('on', s.snort); } } const hp = clamp(s.hp / s.maxHp, 0, 1); $('#hp').style.width = hp * 100 + '%'; $('#hpb').style.width = clamp(1 - s.flood.reduce((a, b) => a + b, 0) / 10 / LIMIT(s), 0, 1) * 100 + '%'; $('#hp').style.background = hp > 0.6 ? 'var(--green)' : hp > 0.3 ? 'var(--gold)' : 'var(--red)';
  if (s.landing) { lando?.tick(); set('#lnt', landText(world, s)); } const fl = s.flood.reduce((a, b) => a + b, 0) * 10, li = Math.abs(s.list * 57.3), st = [s.out ? 'Abandon ship' : '', li > 3 ? `Listing ${li.toFixed(0)}° ${s.list > 0 ? 'port' : 'starboard'}` : '', s.fire > 0.1 ? (s.fire > 3 ? 'Major fire' : 'Fire') : '', fl > 1 ? `Flooding ${fl.toFixed(0)}%` : '', s.steering < 0.7 ? 'Steering damaged' : '', s.engine < 0.7 ? 'Engines damaged' : '', s.cls.radar.length && !s.radarOk ? 'Radar out' : ''].filter(Boolean); set('#stat', st.join(', '));
  set('#ord', world.boss >= 0 && s.order ? `Orders: ${orderText(world, s.side, s.order)}` : ''); $('#flb').classList.toggle('on', !!flt && !flt.el.hidden);
  helm!.tick(); set('#dl', Math.round(s.orderDepth) + ' m'); 
  [...$('#bats').children].forEach((e, i) => { const b = s.bats[i], d = s.cls.batteries[i], ms = d.mounts.map((m) => s.mounts[m]), alive = ms.filter((m) => m.hp > 0), w = WEAPONS[s.cls.mounts[d.mounts[0]].w], rdy = w.kind === 'dc' ? alive.filter((m) => m.load <= 0 && m.ammo > 0).length : alive.filter((m) => m.onTarget && m.load <= 0 && m.ammo > 0).length, am = alive.reduce((a, m) => a + m.ammo, 0), ld = Math.min(999, ...alive.map((m) => m.load)); e.classList.toggle('sel', sel === i); e.classList.toggle('dead', !alive.length || !am); const q = $('.st', e); q.className = 'st' + (rdy ? ' rdy' : ''); q.textContent = !alive.length ? 'Destroyed' : !am ? 'Empty' : `${rdy ? (w.kind === 'msl' ? 'Ready' : rdy + '/' + d.mounts.length + ' ready') : ld > 1 && ld < 998 ? 'Load ' + Math.ceil(ld) + 's' : alive.some((m) => m.air >= 0) ? 'At aircraft' : (w.kind === 'msl' && w.role === 'sam' ? b.airId < 0 : b.targetId < 0 && !b.aim) ? 'No target' : 'No bearing'} · ${am > 9999 ? Math.round(am / 1000) + 'k' : am}`; const m = $('.mode', e); m.textContent = b.auto ? 'Auto' : 'Manual'; m.classList.toggle('on', b.auto); const sc = score(s, i), ac = $('.ac', e), at = sc.fired ? `${percent(sc)} hits` : ''; if (ac.textContent !== at) { ac.textContent = at; ac.title = `${sc.hit} of ${sc.fired}`; } });
  $('#airb')?.classList.toggle('on', !!panel && !panel.el.hidden); if ($('#nuk')) { set('#nuk', nukes === 0 ? 'Nuclear: locked' : nukes === 1 ? 'Confirm release' : 'NUCLEAR ARMED'); $('#nuk').classList.toggle('on', nukes === 2); }
  if ($('#sl')) { const r = s.rig!; set('#sl', r.masts.every((m) => m.fell >= 0) ? 'Masts gone' : Math.abs(r.set - r.order) > 0.01 ? `Sails: ${Math.round(r.set * 100)}%` : r.set === 0 ? 'Sails: in' : `Sails: ${r.drive < 0 ? 'aback' : `${(r.drive / KTS).toFixed(1)} kts`}`); $('#sl')!.classList.toggle('on', r.set > 0.01); }
  $('#ammo') && set('#ammo', `Shell: ${s.bats[0].ammo}`); $('#lite')?.classList.toggle('on', s.lightOn); $('#smk')?.classList.toggle('on', s.smokeOn); if ($('#chf')) { set('#chf', `Chaff: ${s.chaff}`); const j = jamming(world, s); set('#jam', s.jamOn ? 'Jammer: on' : j ? 'Jamming' : 'Jammer: auto'); $('#jam').classList.toggle('on', j); } if ($('#tow')) { set('#tow', s.tow === 0 && !s.towOut ? 'Array: in' : s.tow === 1 && s.towOut ? 'Array: out' : `Array: ${Math.round(s.tow * 100)}%`); $('#tow').classList.toggle('on', s.towOut); } if ($('#emc')) { set('#emc', s.radarOn ? 'Radar: on' : 'Radar: silent'); $('#emc').classList.toggle('on', s.radarOn); } if ($('#swp')) { set('#swp', s.swept === 0 && !s.sweepOut ? 'Sweep: in' : s.swept === 1 && s.sweepOut ? `Sweep: ${s.cleared} cut` : `Sweep: ${Math.round(s.swept * 100)}%`); $('#swp').classList.toggle('on', s.sweepOut); } if ($('#lay')) { set('#lay', `${s.laying ? 'Laying' : 'Lay mines'}: ${s.cls.mounts.reduce((n, m, i) => n + (isMine(m.w) ? s.mounts[i].ammo : 0), 0)}`); $('#lay').classList.toggle('on', s.laying); } $('#auto').classList.toggle('on', s.bats.every((b) => b.auto)); $('#rad')?.classList.toggle('on', scope === 'radar'); $('#son')?.classList.toggle('on', scope === 'sonar');
  targetCard(s);
  const hint = $('#hint'); if (sel >= 0) { hint.hidden = false; hint.textContent = WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w].kind === 'dc' && !s.bats[sel].auto && !(WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w] as { fwd?: number }).fwd ? 'Depth charges: steer over the contact, then press FIRE to drop a pattern.' : s.bats[sel].auto ? `${s.cls.batteries[sel].label}: automatic. Tap an enemy to prioritise it.` : `${s.cls.batteries[sel].label}: tap an enemy to fire, or tap the sea to set an aim point.`; } else hint.hidden = true;
}
/** The card of the chosen target: where it is, what shape it is in and how the shooting goes. */
function targetCard(s: Ship) {
  const put = (e: HTMLElement, h: string) => { if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; } }, ti = $('#ti'), tst = $('#tst'), air = picked(); let c = s.targetId >= 0 ? world.contact(s.side, s.targetId) : undefined;
  if (!air && s.targetId < 0 && s.airPick >= 0) s.airPick = -1;
  if (!air && (!c || world.ships[c.id].sunk || world.ships[c.id].out || !knows(s, c))) { s.targetId = -1; c = undefined; const l = targets().filter((q) => !q.air).sort((a, q) => { const x = world.contact(s.side, a.id)!, y = world.contact(s.side, q.id)!; return Math.hypot(x.x - s.x, x.y - s.y) - Math.hypot(y.x - s.x, y.y - s.y); }); if (l.length) { setTarget(l[0].id); c = world.contact(s.side, l[0].id); } }
  const tvn = $('#tvn'), tvf = $('#tvf'); $('#tvb').classList.toggle('on', tv);
  if (air) { const d = Math.hypot(air.x - s.x, air.y - s.y); put(ti, `<b>${air.type.name}</b><br>${(d / 1000).toFixed(1)} km, ${Math.round(air.z / 100) * 100} m up`); put(tst, `<small>${s.airKills} shot down so far</small>`); put(tvn, air.type.name); put(tvf, `${(d / 1000).toFixed(1)} km away, ${Math.round(air.z / 100) * 100} m up`); return; }
  if (!c) { put(ti, 'No contacts'); put(tst, ''); put(tvn, 'No target'); put(tvf, ''); return; }
  const o = world.ships[c.id], seen = known(world, s, o), d = Math.hypot(c.x - s.x, c.y - s.y), br = (Math.atan2(c.x - s.x, c.y - s.y) + TAU) % TAU, name = seen ? o.name : c.src === 'radar' ? 'Radar contact' : c.src === 'sonar' ? 'Sonar contact' : 'Radar emission', f = s.foes.get(o.id);
  put(ti, `<b>${name}</b><br>${(d / 1000).toFixed(1)} km, bearing ${fmt(br)}°<br>${(Math.hypot(c.vx, c.vy) / KTS).toFixed(0)} kts${o.depth > 2 && seen ? `, ${Math.round(o.depth)} m down` : ''}${c.live ? (how(s, c) ? ', ' + how(s, c) : '') : ', contact lost'}`);
  const st = state(o), hp = clamp(o.hp / o.maxHp, 0, 1), k = [...world.strikes].reverse().find((q) => q.ship === o.id && q.by === s.id);
  put(tst, `${seen ? `<div class="hp" title="Upper works"><i style="width:${hp * 100}%;background:var(--${hp > 0.6 ? 'green' : hp > 0.3 ? 'gold' : 'red'})"></i></div><div class="hp bu" title="Buoyancy"><i style="width:${(1 - floodOf(o)) * 100}%"></i></div>${st.length ? `<small class="bad">${st.slice(0, 4).join(', ')}</small>` : ''}` : ''}${f?.fired ? `<small>${hitsText(f)}</small>` : ''}${k ? `<small class="${k.pen ? 'ok' : 'no'}">${tell(k)}</small>` : ''}`);
  put(tvn, name); const inAir = world.shells.filter((q) => q.from === s.id && q.tgt === o.id && q.gun.cal > 60), eta = inAir.length ? Math.max(0, Math.min(...inAir.map((q) => q.t1)) - world.t) : 0, ms = world.missiles.filter((m) => m.from === s.id && !m.air && m.tgt === o.id).length, ts = world.torps.filter((q) => q.from === s.id && q.aliveT > 0).length;
  put(tvf, !o.target && !c.live ? 'Contact lost' : [inAir.length ? `Shells land in ${Math.ceil(eta)} s` : '', ms ? `${ms} missile${ms > 1 ? 's' : ''} on the way` : '', ts ? `${ts} torpedo${ts > 1 ? 'es' : ''} running` : '', fall && world.t - fallT < 25 ? fall : ''].filter(Boolean).slice(0, 2).join('. ') || (st[0] ?? 'No damage to be seen'));
}
let goneT = 0, last = performance.now(), fps = 60, warm = false;
function frame(now: number) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, (now - last) / 1000); last = now; fps += (1 / Math.max(dt, 0.001) - fps) * 0.05; (window as unknown as { fps: number }).fps = fps;
  if (mode === 'ency') { hud.g.clearRect(0, 0, innerWidth, innerHeight); ency.frame(dt); return; }
  if (!view.ready) return; if (!warm && mode === 'menu' && now > 1500) { warm = true; setTimeout(() => { if (mode === 'menu') room.warm('iowa'); }, 600); }
  let sim = 0; if (!paused) { acc += dt * SPEEDS[speed]; const t0 = performance.now(); while (acc >= DT) { world.step(); acc -= DT; sim += DT; if (performance.now() - t0 > 14) { acc = 0; break; } } }
  drain(paused ? 0 : dt);
  let f: Ship | null = me;
  if (mode !== 'play') { focusT += dt; const s = world.ships[focus]; if ((mode === 'watch' && focusT < 1e8 && focusT > 22) || s.sunk && s.sinkT > 25) { if (mode === 'watch') aim(pickScene(), 0); else { const live = world.ships.filter((q) => !q.sunk && !q.out && q.depth < 2); if (live.length) focus = live[Math.floor(Math.random() * live.length)].id; } focusT = 0; } if (mode === 'watch' && subj.k !== 'ship' && !spotOf(world, subj)) { goneT += dt; if (goneT > 2.5) { goneT = 0; aim(step(world, subj, 1), focusT > 1e8 ? undefined : 0); } } else goneT = 0; f = world.ships[focus]; if (mode === 'watch' && world.over >= 0) { endedAt += dt; if (endedAt > 25) { endedAt = 0; watch(); } } else endedAt = 0; if (mode === 'menu' && world.over >= 0 && world.t > 60) load(menuBattle()); }
  const ch = chase >= 0 && mode !== 'menu' ? world.air(chase) : undefined; if (ch) { const lag = acc * ch.v; view.x = ch.x + Math.sin(ch.hdg) * lag; view.y = ch.y + Math.cos(ch.hdg) * lag; } else if (chase >= 0) { chase = -1; follow = false; }
  const sb = mode === 'watch' && subj.k !== 'ship' ? spotOf(world, subj) : null, spot = mode === 'watch' && subj.k !== 'ship' ? sb && { x: sb.x, y: sb.y, hdg: sb.hdg, spd: sb.v } : f;
  if (spot && f && follow && !ch) { const f = spot, lag = acc * f.spd, tx = f.x + Math.sin(f.hdg) * lag - (mode === 'menu' ? view.w * view.mpp * 0.22 : 0), ty = f.y + Math.cos(f.hdg) * lag, gap = Math.hypot(tx - view.x, ty - view.y), k = gap > 3000 || mode === 'play' || (!!sb && sb.v > 20 && gap < 60 + sb.v * dt * 8) ? 1 : 1 - Math.exp(-dt * (sb && sb.v > 20 ? 7 : 4)); view.x += (tx - view.x) * k; view.y += (ty - view.y) * k; view.mpp += (targetMpp - view.mpp) * (1 - Math.exp(-dt * 2.5)); }
  if (!hud.rings && mode !== 'menu') targetMpp = Math.min(targetMpp, widest()); sight(dt); aimWindow(); view.lag = acc; const own = me; view.land.side = own ? own.side : -1; view.render(world, (s) => { if (!own || s.side === own.side || world.over >= 0) return true; if (s.sunk) return true; const c = world.contact(own.side, s.id); return !!c && c.live && c.src === 'visual'; }, dt, paused ? 0 : dt * Math.min(SPEEDS[speed], 6), (o) => { if (!own || o.side === own.side) return true; const c = world.airTracks[own.side].get(o.uid); return !!c && c.live && (c.src === 'visual' || o.kind === 'msl'); });
  if (mode === 'menu') hud.g.clearRect(0, 0, innerWidth, innerHeight); else { if (view.eye) hud3(hud.g, world, view, me, mode === 'watch', rig.mode === 'shot' && shot ? landT > 0 ? `${shot.name}: end of run` : shot.name : ''); else hud.draw(world, view, me, sel, mode === 'watch'); if (me) hud.window(world, view, me); refresh(dt); if (me) { snd.setEngine(Math.abs(me.spd) / (me.cls.speed * KTS), clamp(1.4 - view.mpp, 0, 1)); if (!ended && !tut && (world.over >= 0 || me.sunk || me.out)) { ended = true; setTimeout(() => { if (mode === 'play') endCard(); }, 3500); } } }
}
if ((import.meta as unknown as { env?: { DEV: boolean } }).env?.DEV) install(() => world);
menu(); requestAnimationFrame(frame);
