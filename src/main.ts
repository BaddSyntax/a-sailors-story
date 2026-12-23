import { filterBar } from './ui/filters.ts';
import { View, QUALITY } from './render/view.ts';
import type { Quality } from './render/view.ts';
import { World, DT } from './sim/world.ts';
import type { Setup, Ship } from './sim/world.ts';
import { BRIEFS, watchBattle } from './sim/scenarios.ts';
import type { Brief } from './sim/scenarios.ts';
import { SHIPS, TYPE_NAME } from './sim/ships.ts';
import { WEAPONS } from './sim/weapons.ts';
import { clamp, DEG, KTS, TAU } from './sim/math.ts';
import { makeWeather, WEATHER_KINDS } from './sim/weather.ts';
import type { WeatherKind } from './sim/weather.ts';
import { Hud } from './ui/hud.ts';
import { ICONS } from './ui/icons.ts';
import { Sound } from './ui/audio.ts';
import { Showroom } from './ui/showroom.ts';
import { SensorPanel, openScope, scopesOf } from './ui/sensors.ts';
import { AirPanel } from './ui/airpanel.ts';
import { AirMap } from './ui/airmap.ts';
import { install } from './ui/debug.ts';
import { Editor, removeSaved, saved, toSetup } from './ui/editor.ts';
import type { Mission } from './ui/editor.ts';
import { DamagePanel } from './ui/dcpanel.ts';
import { StoresPanel } from './ui/storespanel.ts';
import { FleetPanel } from './ui/fleetpanel.ts';
import { orderText } from './sim/command.ts';
import { starGun, starShell } from './sim/undersea.ts';
import { fireChaff, how, jamming, knows } from './sim/ew.ts';
import { PLANES } from './sim/planedefs.ts';
import { LIMIT } from './sim/damage.ts';
import { className } from './sim/classnames.ts';
import type { ShipClass } from './sim/shipdef.ts';

declare const __BUILT__: string, __VERSION__: string, __BUILD__: number;

const $ = <T extends HTMLElement>(q: string, r: ParentNode = document) => r.querySelector(q) as T;
const ui = $('#ui');
interface Opts { preset: string; brightness: number; weatherFx: boolean; wakes: boolean; volume: number; scale: number }
const opts: Opts = { preset: /Android|iPhone|iPad/.test(navigator.userAgent) ? 'medium' : 'high', brightness: 1, weatherFx: true, wakes: true, volume: 0.6, scale: 1 };
try { Object.assign(opts, JSON.parse(localStorage.getItem('sailor.opts') ?? '{}')); } catch { /* private mode: defaults are fine */ }
const quality = (): Quality => ({ ...QUALITY[opts.preset] ?? QUALITY.high, brightness: opts.brightness, weatherFx: opts.weatherFx, wakes: opts.wakes && QUALITY[opts.preset]?.wakes !== false });
document.documentElement.style.setProperty('--s', String(opts.scale));

const view = new View($('#gl') as HTMLCanvasElement, quality()), hud = new Hud($('#hud') as HTMLCanvasElement), snd = new Sound(), room = new Showroom(view.r);
snd.vol = opts.volume;
const SPEEDS = [1, 2, 4, 8, 15, 30, 60, 120, 300];
let panel: AirPanel | null = null, amap: AirMap | null = null, dcp: DamagePanel | null = null, stp: StoresPanel | null = null, flt: FleetPanel | null = null;
let world: World = new World(watchBattle(4)), me: Ship | null = null, mode: 'menu' | 'play' | 'watch' | 'ency' = 'menu', paused = false, speed = 0, follow = true, sel = -1, scope: 'radar' | 'sonar' = 'radar', acc = 0, focus = 0, focusT = 0, ended = false, lastSetup: { make: (seed: number) => Setup } | null = null, targetMpp = 0.6, endedAt = 0, nukes = 0, chase = -1;

const h = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };
const show = (...e: HTMLElement[]) => ui.replaceChildren(...e);
const fmt = (x: number) => String(Math.round(((x / DEG) % 360 + 360) % 360) % 360).padStart(3, '0');
const click = (el: ParentNode, q: string, f: (e: Event) => void) => $(q, el).addEventListener('click', (e) => { snd.start(); snd.click(); f(e); });

/** "Iowa class", but "Kawasaki tanker" as it is. */
const classLine = (c: ShipClass) => className(c) + (/ship|tanker|refit|\(/i.test(className(c)) ? '' : ' class');
let menuShip = '';
/** A different ship steams past the main menu every time. */
const menuBattle = (): Setup => {
  const ids = Object.keys(SHIPS).filter((k) => k !== menuShip && SHIPS[k].type !== 'AK'), c = SHIPS[(menuShip = ids[Math.floor(Math.random() * ids.length)])], n = seedNow();
  return { title: '', seed: n, hour: 7 + Math.random() * 10, moon: 0.6, weather: makeWeather((['clear', 'partly', 'partly', 'overcast'] as WeatherKind[])[n % 4], 2 + (n % 3), n % 6), depth: 3500, ships: [{ cls: c.id, side: 0, x: 0, y: 0, hdg: (50 + (n % 50)) * DEG, ai: true, speed: c.speed * 0.7 }] };
};

// ---- Menus -------------------------------------------------------------------------------
function menu() {
  mode = 'menu'; me = null; sel = -1; paused = false; speed = 0; load(menuBattle()); world.over = 0; view.mpp = targetMpp = clamp((world.ships[0].cls.L * 1.75) / innerWidth, 0.09, 0.8);
  const m = h(`<div class="menu"><h1>A Sailor's Story</h1><p>One ship, true scale, real guns.</p><nav><button id="b">Battle</button><button id="w">Watch</button><button id="ed">Mission editor</button><button id="e">Encyclopedia</button><button id="o">Options</button></nav><small class="ver">Version ${__VERSION__}, build ${__BUILD__} (${__BUILT__})</small><small class="who">${world.ships[0].name}<br>${classLine(world.ships[0].cls)}</small></div>`);
  click(m, '#b', battles); click(m, '#w', watch); click(m, '#ed', () => editor()); click(m, '#e', () => ency('iowa')); click(m, '#o', options); show(m);
}
/** A player-made mission as something the battle screen can start. */
const asBrief = (q: Mission): Brief => ({ id: 'mine', title: q.title, text: q.text, player: q.ships[q.you].cls, make: (n) => toSetup(q, n) });
function editor(q?: Mission, slot = -1) { const e = new Editor(menu, (m) => play(asBrief(m)), q, slot); show(e.el); }
function battles() {
  const p = h(`<div class="page"><div class="bar"><h2>Battle</h2><button id="back">Back</button></div><div class="scroll"><div class="cards"></div><h2 style="margin:1.2em 0 .6em">Custom battle</h2><div class="form"></div><button id="go" class="on" style="margin-top:1.2em;padding:.7em 2em">Start custom battle</button></div></div>`);
  let era = ''; for (const b of BRIEFS) { const e = b.era ?? 'Second World War'; if (e !== era) { era = e; $('.cards', p).append(h(`<h3 class="era">${e}</h3>`)); } const c = h(`<button class="card"><b>${b.title}</b><i>You command: ${SHIPS[b.player].name}</i><span>${b.text}</span></button>`); c.addEventListener('click', () => { snd.start(); play(b); }); $('.cards', p).append(c); }
  const mine = saved(); if (mine.length) $('.cards', p).append(h('<h3 class="era">Your missions</h3>')); mine.forEach((q, i) => { const c = h('<div class="mine"><button class="card"><b></b><i></i><span></span></button><div class="row"><button class="ee">Edit</button><button class="dd">Delete</button></div></div>'); $('b', c).textContent = q.title; $('i', c).textContent = `You command: ${q.ships[q.you].name || SHIPS[q.ships[q.you].cls].name}`; $('span', c).textContent = q.text; click(c, '.card', () => play(asBrief(q))); click(c, '.ee', () => editor(q, i)); click(c, '.dd', () => { const b = $('.dd', c); if (b.textContent === 'Delete') b.textContent = 'Really delete?'; else { removeSaved(i); battles(); } }); $('.cards', p).append(c); });
  const S = Object.values(SHIPS), sl = (id: string, label: string, o: [string, string][], v: string) => `<label>${label}<select id="${id}">${o.map(([a, t]) => `<option value="${a}"${a === v ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`, ships = S.map((s): [string, string] => [s.id, className(s)]).sort((a, b) => a[1].localeCompare(b[1]));
  $('.form', p).innerHTML = sl('me', 'Your ship', ships, 'iowa') + sl('foe', 'Enemy ship', ships, 'bismarck') + sl('n', 'Number of enemies', ['1', '2', '3', '4'].map((n) => [n, n]), '1') + sl('rng', 'Starting range', [['3000', '3 km'], ['8000', '8 km'], ['15000', '15 km'], ['25000', '25 km'], ['35000', '35 km']], '15000') + sl('wx', 'Weather', WEATHER_KINDS.map((k) => [k, k[0].toUpperCase() + k.slice(1)]), 'partly') + sl('bf', 'Wind (Beaufort)', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => [String(n), String(n)]), '4') + sl('hr', 'Time of day', [['5.8', 'Dawn'], ['10', 'Morning'], ['14', 'Afternoon'], ['18.2', 'Dusk'], ['23.5', 'Night']], '14') + sl('dp', 'Sea depth', [['40', 'Coastal, 40 m'], ['200', 'Shelf, 200 m'], ['3000', 'Deep ocean']], '3000');
  const val = (i: string) => ($('#' + i, p) as HTMLSelectElement).value;
  click(p, '#go', () => { const v = { me: val('me'), foe: val('foe'), n: +val('n'), rng: +val('rng'), wx: val('wx') as WeatherKind, bf: +val('bf'), hr: +val('hr'), dp: +val('dp') }; play({ id: 'custom', title: 'Custom battle', text: '', player: v.me, make: (seed) => { const a = (seed % 360) * DEG; return { title: 'Custom battle', seed, hour: v.hr, moon: 0.6, weather: makeWeather(v.wx, v.bf, (seed % 97) / 15), depth: v.dp, ships: [{ cls: v.me, side: 0, x: 0, y: 0, hdg: a + 0.6, ai: false }, ...Array.from({ length: v.n }, (_, i) => ({ cls: v.foe, name: v.n > 1 ? `${SHIPS[v.foe].name} ${i + 1}` : undefined, side: 1, x: Math.sin(a) * v.rng + i * 1200, y: Math.cos(a) * v.rng + i * 700, hdg: a + Math.PI - 0.5, depth: SHIPS[v.foe].type === 'SS' ? 12 : 0, speed: SHIPS[v.foe].type === 'SS' ? 4 : undefined }))] }; } }); });
  click(p, '#back', menu); show(p);
}
function options() {
  const p = h(`<div class="page"><div class="bar"><h2>Options</h2><button id="back">Done</button></div><div class="scroll"><div class="form">
    <label>Graphics quality<select id="preset">${Object.keys(QUALITY).map((k) => `<option${k === opts.preset ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
    <label>Wakes<select id="wakes"><option value="1">On</option><option value="0"${opts.wakes ? '' : ' selected'}>Off</option></select></label>
    <label>Rain and snow effects<select id="fx"><option value="1">On</option><option value="0"${opts.weatherFx ? '' : ' selected'}>Off</option></select></label>
    <label>Brightness<input id="br" type="range" min="0.7" max="1.8" step="0.05" value="${opts.brightness}"></label>
    <label>Sound volume<input id="vol" type="range" min="0" max="1" step="0.05" value="${opts.volume}"></label>
    <label>Interface size<input id="sc" type="range" min="0.8" max="1.4" step="0.05" value="${opts.scale}"></label></div></div></div>`);
  p.addEventListener('input', () => { opts.preset = ($('#preset', p) as HTMLSelectElement).value; opts.wakes = ($('#wakes', p) as HTMLSelectElement).value === '1'; opts.weatherFx = ($('#fx', p) as HTMLSelectElement).value === '1'; opts.brightness = +($('#br', p) as HTMLInputElement).value; opts.volume = +($('#vol', p) as HTMLInputElement).value; opts.scale = +($('#sc', p) as HTMLInputElement).value; snd.setVol(opts.volume); document.documentElement.style.setProperty('--s', String(opts.scale)); view.setQuality(quality()); try { localStorage.setItem('sailor.opts', JSON.stringify(opts)); } catch { /* not persisted */ } });
  click(p, '#back', menu); show(p);
}
const encyList = (p: HTMLElement, id: string) => filterBar($('.list', p), id, (i) => { snd.start(); snd.click(); i.startsWith('p:') ? encyPlane(i.slice(2)) : ency(i); });
const viewButtons = (p: HTMLElement) => { click(p, '#v3', () => room.view('orbit')); click(p, '#vt', () => room.view('top')); click(p, '#vs', () => room.view('side')); click(p, '#vi', () => room.zoomBy(1.5)); click(p, '#vo', () => room.zoomBy(1 / 1.5)); };
const encyShell = () => h(`<div class="page clear"><div class="bar"><h2>Encyclopedia</h2><button id="back">Back</button></div><div class="ency"><div class="list"></div><div class="info"></div></div><div class="views"><button id="v3">Orbit</button><button id="vt">Top</button><button id="vs">Side</button><button id="vo" aria-label="Zoom out">−</button><button id="vi" aria-label="Zoom in">+</button><small>Drag to turn. Right-drag or two fingers to move. Wheel, pinch, or + and − to zoom.</small></div></div>`);
function encyPlane(id: string) {
  mode = 'ency'; room.showPlane(id); room.view('orbit'); const c = PLANES[id], p = encyShell(); encyList(p, 'p:' + id); const row = (a: string, b: string) => `<tr><th>${a}</th><td>${b}</td></tr>`, k = (v: number) => `${Math.round(v / KTS)} kts`;
  $('.info', p).innerHTML = `<h2>${c.name}</h2><div style="color:var(--dim)">${c.job}, ${c.nation}</div><p>${c.blurb}</p><table>${row('Length', c.len + ' m')}${row(c.kind === 'helo' ? 'Rotor' : 'Span', c.span + ' m')}${row('Crew', String(c.crew))}${row('Cruise', k(c.cruise))}${row('Maximum speed', k(c.max))}${row('Ceiling', c.ceil.toLocaleString() + ' m')}${row('Endurance', (c.endurance / 3600).toFixed(1) + ' h')}${c.radar ? row('Radar', Math.round(c.radar / 1000) + ' km') : ''}${c.sonar ? row('Sonar', Math.round(c.sonar / 1000) + ' km') : ''}</table><h3>Loads</h3><table>${c.loads.map((l) => `<tr><td>${l.label}</td></tr>`).join('')}</table><h3>Carried by</h3><table>${Object.values(SHIPS).filter((s) => s.air?.some((a) => a[0] === id)).map((s) => row(className(s), '× ' + s.air!.find((a) => a[0] === id)![1])).join('')}</table>`;
  click(p, '#back', menu); viewButtons(p); show(p);
}
function ency(id: string) {
  mode = 'ency'; room.show(id); room.view('orbit'); const c = SHIPS[id], count = new Map<string, number>(); for (const m of c.mounts) count.set(m.w, (count.get(m.w) ?? 0) + 1);
  const p = encyShell(); encyList(p, id);
  const row = (a: string, b: string) => `<tr><th>${a}</th><td>${b}</td></tr>`;
  $('.info', p).innerHTML = `<h2>${className(c)}${/ship|tanker|refit|\(/i.test(className(c)) ? '' : ' class'}</h2><div style="color:var(--dim)">${c.role ?? TYPE_NAME[c.type]}, ${c.nation}${/^(Project|Type)/.test(c.cls) && !c.cls.startsWith(className(c)) ? ', ' + c.cls.replace(/ \(.*/, '') : ''}. Shown: ${c.name}, ${c.year}</div><p>${c.blurb}</p><table>${row('Length', c.L.toFixed(1) + ' m')}${row('Beam', c.B.toFixed(1) + ' m')}${row('Draft', c.T.toFixed(1) + ' m')}${row('Displacement', `${c.std.toLocaleString()} t standard, ${c.full.toLocaleString()} t ${c.type === 'SS' ? 'submerged' : 'full load'}`)}${row('Speed', c.speed + ' kts' + (c.subSpeed ? `, ${c.subSpeed} kts submerged` : ''))}${row('Machinery', c.power)}${row('Range', c.range)}${row('Crew', c.crew.toLocaleString())}${c.belt ? row('Armor', `Belt ${c.belt} mm, deck ${c.deck} mm, turrets ${c.turret} mm`) : ''}${c.maxDepth ? row('Diving depth', c.maxDepth + ' m') : ''}</table><h3>Weapons</h3><table>${[...count].map(([w, n]) => { const q = WEAPONS[w]; return row(`${n} ×`, `${q.name}<br><span style="color:var(--dim)">${q.kind === 'gun' ? `${(q.maxRange / 1000).toFixed(1)} km, ${q.v0} m/s, ${q.mass} kg shell, ${q.rof} rpm` : q.kind === 'torp' ? `${(q.range / 1000).toFixed(1)} km at ${q.speed} kts, ${q.warhead} kg warhead` : q.kind === 'msl' ? `${(q.range / 1000).toFixed(0)} km, ${Math.round(q.speed)} m/s, ${q.warhead} kg warhead${q.nuke ? `, or ${q.nuke} kt nuclear` : ''}` : `${q.charge} kg charge${q.fwd ? `, ${(q.fwd / 1000).toFixed(1)} km` : ''}`}</span>`); }).join('')}</table>${c.air ? '<h3>Aircraft</h3><table>' + c.air.map(([a, n]) => row(`${n} ×`, `${PLANES[a].name}, ${PLANES[a].job.toLowerCase()}`)).join('') + '</table>' : ''}${c.radar.length || c.sonar ? '<h3>Sensors</h3><table>' + c.radar.map((r) => row('Radar', `${r.name}, ${r.range} km on a large ship`)).join('') + (c.sonar ? row('Sonar', `${c.sonar.active ? `Active ${(c.sonar.active / 1000).toFixed(1)} km, p` : 'P'}assive up to ${(c.sonar.passive / 1000).toFixed(0)} km`) : '') + '</table>' : ''}`;
  click(p, '#back', menu); viewButtons(p); show(p);
}

// ---- Battles -----------------------------------------------------------------------------
function load(s: Setup) { view.clear(); view.hangarOf = -1; amap = null; world = new World(s); (window as unknown as { game: unknown }).game = { get world() { return world; }, view, get me() { return me; }, room, chase: (id: number) => { chase = id; } }; chase = -1; acc = 0; ended = false; focus = 0; focusT = 0; follow = true; log.length = 0; const f = world.ships[0]; view.x = f.x; view.y = f.y; view.preload(world); }
const seedNow = () => (Date.now() % 1e6) | 0;
function play(b: Pick<Brief, 'id' | 'title' | 'text' | 'player' | 'make'>) {
  lastSetup = b; load(b.make(seedNow())); mode = 'play'; paused = false; speed = 0; sel = -1; me = world.ships.find((s) => !s.ai) ?? world.ships[0]; view.x = me.x; view.y = me.y; targetMpp = view.mpp = Math.max(0.035, (me.cls.L * 2.2) / innerWidth);
  nukes = 0; hud.zoom.radar = hud.zoom.sonar = 0; scope = openScope(me.cls) ?? 'radar'; scoped = -1; me.bats.forEach((q, i) => { q.auto = ['aa', 'sam'].includes(WEAPONS[me!.cls.mounts[me!.cls.batteries[i].mounts[0]].w].icon); }); gameUi(); addLog(b.title, 1);
}
function watch() { mode = 'watch'; me = null; sel = -1; paused = false; speed = 1; load(watchBattle(seedNow())); targetMpp = view.mpp = 0.5; watchUi(); }

const log: { t: number; text: string; level: number }[] = [];
const addLog = (text: string, level: number) => { log.push({ t: performance.now(), text, level }); if (log.length > (innerHeight < 520 ? 5 : 7)) log.shift(); };
const timeBar = () => `<div class="tc panel"><button id="slow" aria-label="Slower">−</button><button id="pause" aria-label="Pause">❚❚</button><button id="fast" aria-label="Faster">+</button><div class="clock"><span id="clk"></span><small id="wxl"></small></div></div>`;
function bindTime() { click(ui, '#slow', () => (speed = Math.max(0, speed - 1))); click(ui, '#fast', () => (speed = Math.min(SPEEDS.length - 1, speed + 1))); click(ui, '#pause', () => (paused = !paused)); }

const isMine = (id: string) => { const q = WEAPONS[id]; return q.kind === 'dc' && !!q.mine; };
let senp: SensorPanel | null = null;
const viewer = () => me ?? world.ships[focus] ?? null;
/** Radar and sonar screens, for the player's ship or whichever ship is being watched. */
function addSensors() { senp = new SensorPanel(world, viewer, (id) => { chase = id; }); ui.append(senp.el); click(ui, '#snb', () => only(senp!)); }
const flying = () => { const s = viewer(); return s && senp ? senp.aircraft(s.side).length : 0; };
function gameUi() {
  const s = me!, sub = !!s.cls.maxDepth, tmp = document.createElement('div');
  tmp.innerHTML = `<div class="tl panel"><b>${s.name}</b><div class="n"><div><em>Heading</em><span id="hd"></span></div><div><em>Speed</em><span id="sp"></span></div>${sub ? '<div><em>Depth</em><span id="dpt"></span></div>' : ''}${sub && s.cls.battery! < 1e9 ? '<div><em>Battery</em><span id="en"></span></div>' : ''}</div><div class="hp" title="Upper works"><i id="hp"></i></div><div class="hp bu" title="Buoyancy"><i id="hpb"></i></div><div class="stat" id="stat"></div><div class="ord" id="ord"></div></div>${timeBar()}
  <div class="tr panel">${scopesOf(s.cls).length ? '<canvas id="scope" width="340" height="340"></canvas>' : ''}<div class="tabs">${s.cls.radar.length ? '<button id="rad">Radar</button>' : ''}${s.cls.sonar ? '<button id="son">Sonar</button>' : ''}<button id="mapb">Map</button><button id="quit">Menu</button></div><button class="tgt" id="tgt" title="Tap for the next target"></button></div>
  <div class="log" id="log"></div>
  <div class="bl panel"><div class="col"><span id="thl">Engine</span><input id="th" class="v" type="range" min="-0.3" max="1" step="0.05" aria-label="Engine throttle"></div>${sub ? '<div class="col"><span id="dl">Depth</span><input id="dep" class="v" type="range" min="-200" max="0" step="1" aria-label="Ordered depth"></div>' : ''}<div class="col helm"><span id="rl">Rudder</span><input id="ru" type="range" min="-1" max="1" step="0.1" value="0" aria-label="Rudder"><div><button id="mid" title="Hold this heading">Steady</button><button id="ctr" title="Centre the view on your ship">Centre</button></div></div></div>
  <div class="bats" id="bats"></div><div class="hint panel" id="hint" hidden></div>
  <div class="br">${s.cls.belt > 60 ? '<button id="ammo">AP</button>' : ''}<button id="auto">All auto</button>${s.air.length ? '<button id="airb">Air ops</button>' : ''}<button id="dcb">Damage</button><button id="stb">Stores</button><button id="flb">Fleet</button><button id="snb">Sensors</button>${s.cls.year > 1950 && s.cls.radar.length && !sub ? '<button id="emc">Radar: on</button>' : ''}${s.cls.ecm && s.cls.year > 1950 ? '<button id="chf">Chaff</button><button id="jam">Jammer: auto</button>' : ''}${s.cls.tow ? '<button id="tow">Array: in</button>' : ''}${s.cls.mounts.some((m) => { const q = WEAPONS[m.w]; return (q.kind === 'msl' || q.kind === 'torp') && q.nuke; }) ? '<button id="nuk">Nuclear: locked</button>' : ''}${starGun(s) >= 0 ? '<button id="star">Star shell</button>' : ''}${s.cls.sweep ? '<button id="swp">Sweep: in</button>' : ''}${s.cls.mounts.some((m) => isMine(m.w)) ? '<button id="lay">Lay mines</button>' : ''}${s.cls.searchlights ? '<button id="lite">Searchlight</button>' : ''}${s.cls.smoke ? '<button id="smk">Smoke</button>' : ''}<button id="fire" class="fire">FIRE</button></div>`;
  show(...([...tmp.children] as HTMLElement[])); bindTime();
  const br = $('.br'); new ResizeObserver(() => { if (br.isConnected) ui.style.setProperty('--br', `${br.offsetHeight}px`); }).observe(br); // phone portrait stacks the batteries above the action buttons
  panel = s.air.length ? new AirPanel(world, s, addLog) : null; if (panel) { ui.append(panel.el); click(ui, '#airb', () => { only(panel!); }); }
  amap = new AirMap(world, s, s.side, panel, addLog); ui.append(amap.el); click(ui, '#mapb', () => amap!.toggle()); if (panel) { panel.map = () => amap!.toggle(); panel.look = (hangar) => { view.hangarOf = hangar ? s.id : -1; amap!.el.hidden = true; follow = true; chase = -1; targetMpp = Math.max((s.cls.L * 1.15) / innerWidth, (s.cls.L * 1.25) / innerHeight); }; }
  dcp = new DamagePanel(world, s); ui.append(dcp.el); click(ui, '#dcb', () => only(dcp!)); flt = new FleetPanel(world, s, addLog); ui.append(flt.el); amap.fleet = flt; click(ui, '#flb', () => only(flt!)); stp = new StoresPanel(s); ui.append(stp.el); click(ui, '#stb', () => only(stp!)); if ($('#emc')) click(ui, '#emc', () => { s.radarOn = !s.radarOn; addLog(s.radarOn ? 'Radars transmitting' : 'Radar silence: harder to find, but SAMs are blind', 1); });
  addSensors();
  if ($('#chf')) { click(ui, '#chf', () => { if (!fireChaff(world, s)) addLog('No chaff left', 2); }); click(ui, '#jam', () => { s.jamOn = !s.jamOn; addLog(s.jamOn ? 'Jamming: enemy radars see less, but know where you are' : 'Jammers will start when missiles are coming', 1); }); }
  if ($('#tow')) click(ui, '#tow', () => { s.towOut = !s.towOut; addLog(s.towOut ? `Streaming the ${s.cls.tow!.name}: four minutes. Listen below ${s.cls.tow!.max} kts` : 'Recovering the array', 1); });
  if ($('#nuk')) click(ui, '#nuk', () => { nukes = (nukes + 1) % 3; s.bats.forEach((b, i) => { const q = WEAPONS[s.cls.mounts[s.cls.batteries[i].mounts[0]].w]; if ((q.kind === 'msl' || q.kind === 'torp') && q.nuke) b.ammo = nukes === 2 ? 'N' : 'AP'; }); if (nukes === 1) addLog('Nuclear release requested. Tap again to arm.', 2); else if (nukes === 2) addLog('Nuclear weapons armed.', 2); });
  if ($('#star')) click(ui, '#star', () => { const o = world.contact(s.side, s.targetId), a = s.bats.find((b) => b.aim)?.aim ?? o ?? { x: s.x + Math.sin(s.hdg) * 6000, y: s.y + Math.cos(s.hdg) * 6000 }, no = starShell(world, s, a.x, a.y); addLog(no ?? (o ? 'Star shell away' : 'Star shell away, 6 km ahead'), no ? 1 : 0); });
  if ($('#swp')) click(ui, '#swp', () => { s.sweepOut = !s.sweepOut; addLog(s.sweepOut ? `Streaming the sweep: ninety seconds. Keep below ${s.cls.sweep!.max} kts` : 'Recovering the sweep', 1); });
  if ($('#lay')) click(ui, '#lay', () => { s.laying = !s.laying; addLog(s.laying ? 'Laying mines. Keep a steady course' : 'Minelaying stopped', 1); });
  bindScope();
  s.cls.batteries.forEach((b, i) => {
    const w = WEAPONS[s.cls.mounts[b.mounts[0]].w], e = h(`<div class="bat"><button class="top" title="Select ${b.label}">${ICONS[w.icon]}<span class="nm">${b.label}</span><span class="side">${b.side === 'P' ? 'PORT' : b.side === 'S' ? 'STARBOARD' : '&nbsp;'}</span><span class="st"></span></button><button class="mode"></button></div>`);
    click(e, '.top', () => { sel = sel === i ? -1 : i; }); click(e, '.mode', () => { const q = s.bats[i]; q.auto = !q.auto; q.salvo = 0; }); $('#bats').append(e);
  });
  const th = $('#th') as HTMLInputElement; th.value = String(s.throttle); th.addEventListener('input', () => (s.throttle = +th.value));
  const ru = $('#ru') as HTMLInputElement; ru.addEventListener('input', () => { s.waypoint = null; s.orderHdg = null; s.helm = +ru.value; });
  const dp = $('#dep') as HTMLInputElement | null; if (dp) { dp.min = String(-(s.cls.maxDepth ?? 200)); dp.value = String(-s.orderDepth); dp.addEventListener('input', () => (s.orderDepth = -dp.value)); }
  click(ui, '#mid', steady); click(ui, '#ctr', () => { follow = true; chase = -1; }); click(ui, '#tgt', () => { const l = [...world.contacts[s.side].values()].filter((c) => !world.ships[c.id].sunk && knows(s, c)).map((c) => c.id); if (l.length) setTarget(l[(l.indexOf(s.targetId) + 1) % l.length]); }); click(ui, '#fire', fire); click(ui, '#quit', menu);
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
function only(p: { el: HTMLElement; toggle(): void }) { for (const q of [panel, dcp, stp, flt, senp]) if (q && q !== p) q.el.hidden = true; p.toggle(); }
function setTarget(id: number) { if (!me) return; me.targetId = id; me.bats.forEach((b) => { if (!b.auto) { b.targetId = id; b.aim = null; } }); }
function steady() { if (!me) return; me.helm = null; me.waypoint = null; me.orderHdg = me.hdg; const r = $('#ru') as HTMLInputElement | null; if (r) r.value = '0'; }
function watchUi() {
  const tmp = document.createElement('div'); tmp.innerHTML = `${timeBar()}<div class="tr panel"><canvas id="scope" width="340" height="340"></canvas><div class="tabs"><button id="rad">Radar</button><button id="son">Sonar</button><button id="snb">Sensors</button></div></div><div class="log" id="log" style="top:12px"></div><div class="watch panel"><button id="pv" aria-label="Previous ship">‹</button><span id="who"></span><button id="nx" aria-label="Next ship">›</button><button id="nb">New battle</button><button id="quit">Menu</button></div>`;
  show(...([...tmp.children] as HTMLElement[])); bindTime(); const go = (d: number) => { const n = world.ships.length; for (let i = 0; i < n; i++) { focus = (focus + d + n) % n; if (!world.ships[focus].sunk) break; } focusT = 1e9; follow = true; };
  click(ui, '#pv', () => go(-1)); click(ui, '#nx', () => go(1)); click(ui, '#nb', watch); click(ui, '#quit', menu); panel = null; dcp = null; stp = null; flt = null; scope = 'radar'; scoped = -1; addSensors(); bindScope();
}
/** Fire the selected battery, or every manual battery if none is selected. */
function fire() {
  const s = me; if (!s || s.sunk || s.out) return; let any = false;
  s.cls.batteries.forEach((d, i) => { const w = WEAPONS[s.cls.mounts[d.mounts[0]].w], b = s.bats[i]; if (sel >= 0 ? i !== sel : b.auto || w.kind === 'dc') return; if (w.kind === 'dc' && w.fwd) { if (s.targetId >= 0) b.targetId = s.targetId; const o = world.ships[b.targetId]; b.dcDepth = o ? clamp(o.depth + world.rng.gauss() * 12, 15, 400) : 60; if (o || b.aim) { world.fire(s, i); any = true; } return; } if (w.kind === 'dc') { const c = [...world.contacts[s.side].values()].filter((q) => world.ships[q.id].cls.maxDepth).sort((a, q) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(q.x - s.x, q.y - s.y))[0]; b.dcDepth = c ? clamp(world.ships[c.id].depth + world.rng.gauss() * 14, 15, 200) : 60; world.fire(s, i); any = true; return; } if (w.kind === 'msl' && w.role === 'sam') { b.airId = s.airPick; if (b.airId >= 0) { b.salvo++; any = true; } return; } if (b.targetId < 0 && !b.aim) b.targetId = s.targetId; if (b.targetId >= 0 || b.aim) { if (w.kind === 'msl') { if (sel < 0 && w.role === 'asw' && !(b.targetId >= 0 && world.ships[b.targetId].depth > 2)) return; b.salvo = Math.min(b.salvo + 1, 20); } else world.fire(s, i); any = true; } });
  if (!any) addLog(s.targetId < 0 ? 'No target. Tap an enemy first.' : 'No manual battery to fire.', 1);
}
function tap(px: number, py: number) {
  if (mode !== 'play' || !me || me.sunk) return; const s = me; let best = -1, bd = 34;
  for (const c of world.contacts[s.side].values()) { const o = world.ships[c.id]; if (o.sunk || !knows(s, c)) continue; const vis = c.src === 'visual' && c.live, q = Hud.pin(view, vis ? o.x : c.x, vis ? o.y : c.y), d = Math.hypot(q.x - px, q.y - py) - (q.off ? 6 : Math.min(120, (o.cls.L * 0.4) / view.mpp)); if (d < bd) { bd = d; best = c.id; } }
  const p = view.worldAt(px, py); if ((panel?.picking && panel.tapSea(p.x, p.y)) || (flt?.picking && flt.tapSea(p.x, p.y))) { snd.click(); return; }
  // Aircraft and missiles, if nothing else is under the finger.
  if (best < 0 && sel < 0) { let ob = -1, od = 20; for (const o of [...world.planes, ...world.missiles]) if (o.side === s.side) { const d = Math.hypot(view.sx(o.x) - px, view.sy(o.y) - py); if (d < od) { od = d; ob = o.uid; } } if (ob >= 0) { chase = ob; follow = false; snd.click(); return; } }
  if (best < 0) { let ab = -1, ad = 22; for (const c of world.airTracks[s.side].values()) { const o = world.air(c.uid); if (!o || !c.live) continue; const d = Math.hypot(view.sx(o.x) - px, view.sy(o.y) - py); if (d < ad) { ad = d; ab = c.uid; } } if (ab >= 0) { s.airPick = ab; s.cls.batteries.forEach((d, i) => { const w = WEAPONS[s.cls.mounts[d.mounts[0]].w]; if (w.kind === 'msl' && w.role === 'sam') { s.bats[i].airId = ab; if (sel === i && !s.bats[i].auto) s.bats[i].salvo++; } }); snd.click(); return; } }
  if (best >= 0) { if (sel >= 0) { const b = s.bats[sel]; b.targetId = best; b.aim = null; s.targetId = best; if (!b.auto) { if (WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w].kind === 'msl') b.salvo++; else world.fire(s, sel); } } else setTarget(best); snd.click(); }
  else if (sel >= 0) { const b = s.bats[sel]; if (!b.auto) { b.aim = p; b.targetId = -1; } }
  else { s.waypoint = p; s.helm = null; s.orderHdg = null; const r = $('#ru') as HTMLInputElement | null; if (r) r.value = '0'; if (s.throttle < 0.1) { s.throttle = 0.5; ($('#th') as HTMLInputElement).value = '0.5'; } }
}

// ---- Input -------------------------------------------------------------------------------
const gl = $('#gl') as HTMLCanvasElement, ptr = new Map<number, { x: number; y: number }>(); let moved = 0, pinch = 0, slide = false, midX = 0, midY = 0;
gl.addEventListener('contextmenu', (e) => e.preventDefault());
const zoomAt = (f: number, px: number, py: number) => { const a = view.worldAt(px, py); targetMpp = view.mpp = clamp(view.mpp * f, 0.035, 160); if (!follow) { const b = view.worldAt(px, py); view.x += a.x - b.x; view.y += a.y - b.y; } };
gl.addEventListener('pointerdown', (e) => { snd.start(); gl.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); slide = e.button > 0 || e.shiftKey; if (ptr.size === 1) moved = 0; else { moved = 99; const [a, b] = [...ptr.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); midX = (a.x + b.x) / 2; midY = (a.y + b.y) / 2; } });
gl.addEventListener('pointermove', (e) => {
  const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (mode === 'ency') { const X = (a.x + b.x) / 2, Y = (a.y + b.y) / 2; room.pan(X - midX, Y - midY); room.zoomBy(d / (pinch || d), X, Y); midX = X; midY = Y; } else zoomAt((pinch || d) / d, (a.x + b.x) / 2, (a.y + b.y) / 2); pinch = d; }
  else if (moved > 8) { if (mode === 'ency') { if (slide) room.pan(dx, dy); else room.swipe(dx, dy); } else if (mode !== 'menu') { follow = false; chase = -1; view.x -= dx * view.mpp; view.y += dy * view.mpp; } }
});
const up = (e: PointerEvent) => { if (ptr.delete(e.pointerId) && !ptr.size && moved <= 8 && e.type === 'pointerup') tap(e.clientX, e.clientY); };
gl.addEventListener('pointerup', up); gl.addEventListener('pointercancel', up);
gl.addEventListener('wheel', (e) => { e.preventDefault(); if (mode === 'ency') room.zoomBy(Math.exp(-e.deltaY * 0.0014), e.clientX, e.clientY); else zoomAt(Math.exp(e.deltaY * 0.0012), e.clientX, e.clientY); }, { passive: false });
// Over the panels the wheel still zooms, unless there is a list to scroll under it.
addEventListener('wheel', (e) => { if (mode !== 'ency' || e.target === gl) return; const q = (e.target as HTMLElement).closest?.('.list,.info,select') as HTMLElement | null; if (q && (q.scrollHeight > q.clientHeight + 2 || q.tagName === 'SELECT')) return; e.preventDefault(); room.zoomBy(Math.exp(-e.deltaY * 0.0014), e.clientX, e.clientY); }, { passive: false });
addEventListener('keydown', (e) => {
  if (mode === 'ency' && !/INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement).tagName)) {
    const k = e.key, s = 60; if (k === '+' || k === '=') room.zoomBy(1.25); else if (k === '-') room.zoomBy(0.8); else if (k === 'ArrowLeft') room.pan(s, 0); else if (k === 'ArrowRight') room.pan(-s, 0); else if (k === 'ArrowUp') room.pan(0, s); else if (k === 'ArrowDown') room.pan(0, -s); else if (k === '0') room.view('orbit'); else return; e.preventDefault(); return;
  }
  if (mode !== 'play' && mode !== 'watch') return; const k = e.key.toLowerCase(), s = me;
  if (k === ' ') { paused = !paused; e.preventDefault(); } else if (k === '+' || k === '=') speed = Math.min(SPEEDS.length - 1, speed + 1); else if (k === '-') speed = Math.max(0, speed - 1); else if (k === 'c') { follow = true; chase = -1; } else if (k === 'm' && amap && mode === 'play') amap.toggle();
  if (!s) return; const th = $('#th') as HTMLInputElement, ru = $('#ru') as HTMLInputElement;
  if (k === 'w' || k === 's') { s.throttle = clamp(s.throttle + (k === 'w' ? 0.1 : -0.1), -0.3, 1); th.value = String(s.throttle); } else if (k === 'a' || k === 'd') { s.waypoint = null; s.orderHdg = null; s.helm = clamp((s.helm ?? 0) + (k === 'd' ? 0.25 : -0.25), -1, 1); ru.value = String(s.helm); } else if (k === 'x') steady(); else if (k === 'f') fire(); else if (k >= '1' && k <= '9' && +k <= s.bats.length) sel = sel === +k - 1 ? -1 : +k - 1; else if (k === 'escape') sel = -1;
});
addEventListener('resize', () => { view.resize(); hud.resize(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') paused = true; });

// ---- Frame -------------------------------------------------------------------------------
function endCard() {
  const won = me ? world.over === me.side : false, s = me!, pct = s.shots ? ((100 * s.hits) / s.shots).toFixed(1) : '0';
  const e = h(`<div class="end panel"><h2>${(me!.sunk || me!.out) && !won ? 'Ship lost' : won ? 'Victory' : 'Defeat'}</h2><div>${s.name}: ${s.kills} sunk, ${s.shots} rounds fired, ${s.hits} hits (${pct}%)</div><div>Action lasted ${Math.round(world.t / 60)} minutes</div>${world.why ? `<div>${world.why}</div>` : ''}${world.duty.done + world.duty.failed ? `<div>Orders carried out: ${world.duty.done}. Disregarded: ${world.duty.failed}</div>` : ''}<div class="row"><button id="ag" class="on">Fight again</button><button id="mn">Menu</button></div></div>`);
  ui.append(e); click(e, '#ag', () => play(lastSetup as Brief)); click(e, '#mn', menu);
}
function drain(simDt: number) {
  const near = (x: number, y: number) => Math.hypot(x - view.x, y - view.y) + view.mpp * 250, fast = SPEEDS[speed] > 2, audible = mode !== 'menu';
  for (const e of world.events) {
    view.effect(e, world); if (e.k === 'msg') { if (mode === 'watch' ? e.level > 0 && (e.level === 2 || /sinking|blown/.test(e.text)) && e.side === 0 || (mode === 'watch' && /lost$/.test(e.text) && e.side === 1) : me && e.side === me.side) { addLog(e.text, e.level); if (e.level === 2 && me && e.text.startsWith(me.name)) snd.alarm(); } continue; }
    if (!audible) continue;
    if (e.k === 'muzzle') snd.gun(e.gun.cal, near(e.x, e.y), fast); else if (e.k === 'splash') { if (e.cal > 60) snd.splash(e.cal, near(e.x, e.y)); } else if (e.k === 'hit') { if (e.cal > 60) snd.boom(e.cal / 200, near(e.x, e.y), fast); } else if (e.k === 'explode') snd.boom(e.size, near(e.x, e.y), fast); else if (e.k === 'under') snd.under(near(e.x, e.y), e.depth); else if (e.k === 'mlaunch') snd.missile(e.len, near(e.x, e.y), fast); else if (e.k === 'flak') snd.flak(near(e.x, e.y) + e.z, e.size); else if (e.k === 'airkill') snd.boom(1, near(e.x, e.y) + e.z, fast); else if (e.k === 'takeoff') { if (e.jet) snd.jet(near(e.x, e.y)); } else if (e.k === 'nuke') snd.nuke(near(e.x, e.y), fast);
  }
  world.events.length = 0; if (simDt > 0) for (const p of world.torps) if (p.aliveT > 0 && (mode !== 'play' || p.w.wake || world.ships[p.from].side === me?.side) && Math.random() < simDt * 5) view.torpedoTrack(p.x, p.y, p.w.wake);
}
let uiT = 0, scoped = -1;
function refresh(dt: number) {
  uiT += dt; const lg = $('#log'); if (lg) { const now = performance.now(), l = log.filter((q) => now - q.t < 9000); lg.replaceChildren(...l.map((q) => { const d = document.createElement('div'); d.className = 'l' + q.level; d.textContent = q.text; return d; })); }
  panel?.tick(dt); dcp?.tick(dt); stp?.tick(dt); flt?.tick(dt); if (mode === 'play') amap?.tick(dt); { const s = viewer(); senp?.tick(paused ? 0 : dt); if (s && scoped !== s.id) fitScope(s); if (s && $('#scope') && scopesOf(s.cls).length) { hud.scope($('#scope') as HTMLCanvasElement, world, s, scope, paused ? 0 : dt, () => { if (me) snd.ping(); }); } }
  if (uiT < 0.15) return; uiT = 0; const hh = Math.floor(world.hour), mm = Math.floor((world.hour % 1) * 60);
  $('#clk').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}  ${paused ? 'Paused' : SPEEDS[speed] + '×'}`; $('#wxl').textContent = `${world.weather.kind}, force ${world.weather.wind}`; $('#pause').classList.toggle('on', paused);
  { const n = flying(), b = $('#snb'), t = n ? `Sensors: ${n} up` : 'Sensors'; if (b) { if (b.textContent !== t) b.textContent = t; b.classList.toggle('on', !!senp && !senp.el.hidden); const any = !!senp?.any; b.style.display = any ? '' : 'none'; if (mode === 'watch') $('.tr').style.display = any ? '' : 'none'; } $('#rad')?.classList.toggle('on', scope === 'radar'); $('#son')?.classList.toggle('on', scope === 'sonar'); }
  if (mode === 'watch') { const s = world.ships[focus]; $('#who').textContent = `${s.name}, ${s.sunk ? 'sinking' : s.out ? 'burning wreck' : Math.round((100 * s.hp) / s.maxHp) + '%'}`; return; }
  if (!me) return; const s = me, set = (q: string, t: string) => { const e = $(q); if (e && e.textContent !== t) e.textContent = t; };
  set('#hd', fmt(s.hdg) + '°'); set('#sp', (s.spd / KTS).toFixed(0) + ' kts'); set('#dpt', s.depth.toFixed(0) + ' m'); set('#en', Math.round(s.energy * 100) + '%'); const hp = clamp(s.hp / s.maxHp, 0, 1); $('#hp').style.width = hp * 100 + '%'; $('#hpb').style.width = clamp(1 - s.flood.reduce((a, b) => a + b, 0) / 10 / LIMIT(s), 0, 1) * 100 + '%'; $('#hp').style.background = hp > 0.6 ? 'var(--green)' : hp > 0.3 ? 'var(--gold)' : 'var(--red)';
  const fl = s.flood.reduce((a, b) => a + b, 0) * 10, li = Math.abs(s.list * 57.3), st = [s.out ? 'Abandon ship' : '', li > 3 ? `Listing ${li.toFixed(0)}° ${s.list > 0 ? 'port' : 'starboard'}` : '', s.fire > 0.1 ? (s.fire > 3 ? 'Major fire' : 'Fire') : '', fl > 1 ? `Flooding ${fl.toFixed(0)}%` : '', s.steering < 0.7 ? 'Steering damaged' : '', s.engine < 0.7 ? 'Engines damaged' : '', s.cls.radar.length && !s.radarOk ? 'Radar out' : ''].filter(Boolean); set('#stat', st.join(', '));
  set('#ord', world.boss >= 0 && s.order ? `Orders: ${orderText(world, s.side, s.order)}` : ''); $('#flb').classList.toggle('on', !!flt && !flt.el.hidden);
  { const th = $('#th') as HTMLInputElement; if (document.activeElement !== th && Math.abs(+th.value - s.throttle) > 0.03) th.value = String(s.throttle); }
  set('#thl', s.throttle <= -0.05 ? 'Astern' : s.throttle < 0.05 ? 'Stop' : Math.round(s.throttle * 100) + '%'); set('#dl', Math.round(s.orderDepth) + ' m'); const rd = s.helm ?? (s.orderHdg !== null ? null : 0); set('#rl', rd === null ? (s.waypoint ? 'To waypoint' : `Hold ${fmt(s.orderHdg!)}°`) : rd === 0 ? 'Midships' : `${rd < 0 ? 'Port' : 'Stbd'} ${Math.abs(Math.round(rd * 35))}°`);
  [...$('#bats').children].forEach((e, i) => { const b = s.bats[i], d = s.cls.batteries[i], ms = d.mounts.map((m) => s.mounts[m]), alive = ms.filter((m) => m.hp > 0), w = WEAPONS[s.cls.mounts[d.mounts[0]].w], rdy = w.kind === 'dc' ? alive.filter((m) => m.load <= 0 && m.ammo > 0).length : alive.filter((m) => m.onTarget && m.load <= 0 && m.ammo > 0).length, am = alive.reduce((a, m) => a + m.ammo, 0), ld = Math.min(999, ...alive.map((m) => m.load)); e.classList.toggle('sel', sel === i); e.classList.toggle('dead', !alive.length || !am); const q = $('.st', e); q.className = 'st' + (rdy ? ' rdy' : ''); q.textContent = !alive.length ? 'Destroyed' : !am ? 'Empty' : `${rdy ? (w.kind === 'msl' ? 'Ready' : rdy + '/' + d.mounts.length + ' ready') : ld > 1 && ld < 998 ? 'Load ' + Math.ceil(ld) + 's' : (w.kind === 'msl' && w.role === 'sam' ? b.airId < 0 : b.targetId < 0 && !b.aim) ? 'No target' : 'No bearing'} · ${am > 9999 ? Math.round(am / 1000) + 'k' : am}`; const m = $('.mode', e); m.textContent = b.auto ? 'Auto' : 'Manual'; m.classList.toggle('on', b.auto); });
  $('#airb')?.classList.toggle('on', !!panel && !panel.el.hidden); if ($('#nuk')) { set('#nuk', nukes === 0 ? 'Nuclear: locked' : nukes === 1 ? 'Confirm release' : 'NUCLEAR ARMED'); $('#nuk').classList.toggle('on', nukes === 2); }
  $('#ammo') && set('#ammo', `Shell: ${s.bats[0].ammo}`); $('#lite')?.classList.toggle('on', s.lightOn); $('#smk')?.classList.toggle('on', s.smokeOn); if ($('#chf')) { set('#chf', `Chaff: ${s.chaff}`); const j = jamming(world, s); set('#jam', s.jamOn ? 'Jammer: on' : j ? 'Jamming' : 'Jammer: auto'); $('#jam').classList.toggle('on', j); } if ($('#tow')) { set('#tow', s.tow === 0 && !s.towOut ? 'Array: in' : s.tow === 1 && s.towOut ? 'Array: out' : `Array: ${Math.round(s.tow * 100)}%`); $('#tow').classList.toggle('on', s.towOut); } if ($('#emc')) { set('#emc', s.radarOn ? 'Radar: on' : 'Radar: silent'); $('#emc').classList.toggle('on', s.radarOn); } if ($('#swp')) { set('#swp', s.swept === 0 && !s.sweepOut ? 'Sweep: in' : s.swept === 1 && s.sweepOut ? `Sweep: ${s.cleared} cut` : `Sweep: ${Math.round(s.swept * 100)}%`); $('#swp').classList.toggle('on', s.sweepOut); } if ($('#lay')) { set('#lay', `${s.laying ? 'Laying' : 'Lay mines'}: ${s.cls.mounts.reduce((n, m, i) => n + (isMine(m.w) ? s.mounts[i].ammo : 0), 0)}`); $('#lay').classList.toggle('on', s.laying); } $('#auto').classList.toggle('on', s.bats.every((b) => b.auto)); $('#rad')?.classList.toggle('on', scope === 'radar'); $('#son')?.classList.toggle('on', scope === 'sonar');
  const c = s.targetId >= 0 ? world.contact(s.side, s.targetId) : undefined, tg = $('#tgt'); if (c && !world.ships[c.id].sunk && knows(s, c)) { const o = world.ships[c.id], known = c.src === 'visual', d = Math.hypot(c.x - s.x, c.y - s.y), br = (Math.atan2(c.x - s.x, c.y - s.y) + TAU) % TAU; tg.innerHTML = `<b>${known ? o.name : c.src === 'radar' ? 'Radar contact' : 'Sonar contact'}</b><br>${(d / 1000).toFixed(1)} km, bearing ${fmt(br)}°<br>${(Math.hypot(c.vx, c.vy) / KTS).toFixed(0)} kts${c.live ? (how(s, c) ? ', ' + how(s, c) : '') : ', contact lost'}`; } else { s.targetId = -1; const l = [...world.contacts[s.side].values()].filter((q) => !world.ships[q.id].sunk && knows(s, q)).sort((a, q) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(q.x - s.x, q.y - s.y)); if (l.length) setTarget(l[0].id); else tg.textContent = 'No contacts'; }
  const hint = $('#hint'); if (sel >= 0) { hint.hidden = false; hint.textContent = WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w].kind === 'dc' && !s.bats[sel].auto && !(WEAPONS[s.cls.mounts[s.cls.batteries[sel].mounts[0]].w] as { fwd?: number }).fwd ? 'Depth charges: steer over the contact, then press FIRE to drop a pattern.' : s.bats[sel].auto ? `${s.cls.batteries[sel].label}: automatic. Tap an enemy to prioritise it.` : `${s.cls.batteries[sel].label}: tap an enemy to fire, or tap the sea to set an aim point.`; } else hint.hidden = true;
}
let last = performance.now(), fps = 60;
function frame(now: number) {
  requestAnimationFrame(frame); const dt = Math.min(0.1, (now - last) / 1000); last = now; fps += (1 / Math.max(dt, 0.001) - fps) * 0.05; (window as unknown as { fps: number }).fps = fps;
  if (mode === 'ency') { hud.g.clearRect(0, 0, innerWidth, innerHeight); const por = innerWidth <= 640 && innerHeight > innerWidth, L = $('.ency .list')?.offsetWidth ?? 0, R = $('.ency .info')?.offsetWidth ?? 0; room.render(dt, por ? 0 : L, por ? 0 : R, por ? innerHeight * 0.42 : 0, por ? $('.ency .list')?.getBoundingClientRect().bottom ?? 0 : 0); return; }
  let sim = 0; if (!paused) { acc += dt * SPEEDS[speed]; const t0 = performance.now(); while (acc >= DT) { world.step(); acc -= DT; sim += DT; if (performance.now() - t0 > 14) { acc = 0; break; } } }
  drain(paused ? 0 : dt);
  let f: Ship | null = me;
  if (mode !== 'play') { focusT += dt; const s = world.ships[focus]; if ((mode === 'watch' && focusT < 1e8 && focusT > 22) || s.sunk && s.sinkT > 25) { const live = world.ships.filter((q) => !q.sunk && !q.out && q.depth < 2), hot = live.filter((q) => world.t - q.lastFired < 30); const pool = hot.length ? hot : live; if (pool.length) { focus = pool[Math.floor(Math.random() * pool.length)].id; if (focusT < 1e8) targetMpp = 0.18 + Math.random() * 0.7; } focusT = 0; } f = world.ships[focus]; if (mode === 'watch' && world.over >= 0) { endedAt += dt; if (endedAt > 25) { endedAt = 0; watch(); } } else endedAt = 0; if (mode === 'menu' && world.over >= 0 && world.t > 60) load(menuBattle()); }
  const ch = chase >= 0 && mode !== 'menu' ? world.air(chase) : undefined; if (ch) { const lag = acc * ch.v; view.x = ch.x + Math.sin(ch.hdg) * lag; view.y = ch.y + Math.cos(ch.hdg) * lag; } else if (chase >= 0) { chase = -1; follow = false; }
  if (f && follow && !ch) { const lag = acc * f.spd, tx = f.x + Math.sin(f.hdg) * lag - (mode === 'menu' ? view.w * view.mpp * 0.22 : 0), ty = f.y + Math.cos(f.hdg) * lag, k = Math.hypot(tx - view.x, ty - view.y) > 3000 || mode === 'play' ? 1 : 1 - Math.exp(-dt * 4); view.x += (tx - view.x) * k; view.y += (ty - view.y) * k; view.mpp += (targetMpp - view.mpp) * (1 - Math.exp(-dt * 2.5)); }
  view.lag = acc; const own = me; view.render(world, (s) => { if (!own || s.side === own.side || world.over >= 0) return true; if (s.sunk) return true; const c = world.contact(own.side, s.id); return !!c && c.live && c.src === 'visual'; }, dt, paused ? 0 : dt * Math.min(SPEEDS[speed], 6), (o) => { if (!own || o.side === own.side) return true; const c = world.airTracks[own.side].get(o.uid); return !!c && c.live && (c.src === 'visual' || o.kind === 'msl'); });
  if (mode === 'menu') hud.g.clearRect(0, 0, innerWidth, innerHeight); else { hud.draw(world, view, me, sel, mode === 'watch'); refresh(dt); if (me) { snd.setEngine(Math.abs(me.spd) / (me.cls.speed * KTS), clamp(1.4 - view.mpp, 0, 1)); if (!ended && (world.over >= 0 || me.sunk || me.out)) { ended = true; setTimeout(() => { if (mode === 'play') endCard(); }, 3500); } } }
}
if ((import.meta as unknown as { env?: { DEV: boolean } }).env?.DEV) install(() => world);
menu(); requestAnimationFrame(frame);
