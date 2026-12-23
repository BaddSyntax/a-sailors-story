import type { Setup } from '../sim/world.ts';
import type { ShipClass } from '../sim/ships.ts';
import { TYPE_NAME, SHIPS } from '../sim/ships.ts';
import { className } from '../sim/classnames.ts';
import { makeWeather, WEATHER_KINDS } from '../sim/weather.ts';
import type { WeatherKind } from '../sim/weather.ts';
import { DEG, clamp } from '../sim/math.ts';

export interface EdShip { cls: string; name: string; side: 0 | 1; x: number; y: number; hdg: number; speed: number; depth: number }
/** A mission as saved and shared. Distances in metres, angles in degrees. */
export interface Mission { v: 1; title: string; text: string; hour: number; moon: number; wx: WeatherKind; wind: number; windDir: number; depth: number; nukes: boolean; minutes: number; keep: number; you: number; ships: EdShip[] }

const KEY = 'sailor.missions', COL = ['#8fd0ff', '#ff7b66'];
export const blank = (): Mission => ({ v: 1, title: 'New mission', text: '', hour: 10, moon: 0.5, wx: 'partly', wind: 4, windDir: 45, depth: 2500, nukes: false, minutes: 0, keep: -1, you: 0, ships: [{ cls: 'fletcher', name: '', side: 0, x: 0, y: 0, hdg: 0, speed: 20, depth: 0 }] });
const num = (v: unknown, lo: number, hi: number, d: number) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : d);
/** Read a mission from outside, dropping anything that is not valid. Returns null if nothing usable is left. */
export function parseMission(raw: unknown): Mission | null {
  if (!raw || typeof raw !== 'object') return null; const o = raw as Record<string, unknown>, b = blank(), list = Array.isArray(o.ships) ? o.ships : [];
  const src = list.slice(0, 40).map((q, i) => [q as Record<string, unknown>, i] as const).filter(([q]) => q && typeof q.cls === 'string' && Object.hasOwn(SHIPS, q.cls)); if (!src.length) return null;
  const ships = src.map(([q]): EdShip => { const c = SHIPS[q.cls as string]; return { cls: c.id, name: typeof q.name === 'string' ? q.name.slice(0, 40) : '', side: q.side === 1 ? 1 : 0, x: num(q.x, -6e5, 6e5, 0), y: num(q.y, -6e5, 6e5, 0), hdg: num(q.hdg, 0, 360, 0), speed: num(q.speed, 0, Math.max(c.speed, c.subSpeed ?? 0), c.speed * 0.6), depth: num(q.depth, 0, c.maxDepth ?? 0, 0) }; }), at = (n: unknown) => src.findIndex(([, i]) => i === n);
  return { v: 1, title: typeof o.title === 'string' ? o.title.slice(0, 60) : b.title, text: typeof o.text === 'string' ? o.text.slice(0, 400) : '', hour: num(o.hour, 0, 24, 10), moon: num(o.moon, 0, 1, 0.5), wx: WEATHER_KINDS.includes(o.wx as WeatherKind) ? (o.wx as WeatherKind) : 'partly', wind: num(o.wind, 0, 11, 4), windDir: num(o.windDir, 0, 360, 45), depth: num(o.depth, 20, 8000, 2500), nukes: o.nukes === true, minutes: num(o.minutes, 0, 600, 0), keep: at(o.keep), you: Math.max(0, at(o.you)), ships };
}
export function problems(m: Mission): string | null { if (!m.ships.some((s) => s.side === m.ships[m.you].side)) return 'Pick your ship'; return m.ships.some((s) => s.side !== m.ships[m.you].side) ? null : 'Add at least one enemy ship'; }
/** Mission to battle. The player's side is always side 0 in the simulation. */
export function toSetup(m: Mission, seed: number): Setup {
  const mine = m.ships[m.you].side; return { title: m.title, seed, hour: m.hour % 24, moon: m.moon, weather: makeWeather(m.wx, Math.round(m.wind), m.windDir * DEG), depth: m.depth, nukes: m.nukes, survive: m.minutes > 0 && m.keep >= 0 ? { id: m.keep, minutes: m.minutes } : undefined,
    ships: m.ships.map((s, i) => ({ cls: s.cls, name: s.name || undefined, side: s.side === mine ? 0 : 1, x: s.x, y: s.y, hdg: s.hdg * DEG, speed: s.speed, depth: s.depth, ai: i !== m.you })) };
}
export const saved = (): Mission[] => { try { const a = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(a) ? a.map(parseMission).filter((q): q is Mission => !!q) : []; } catch { return []; } };
const store = (a: Mission[]) => { try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch { return false; } };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export class Editor {
  el: HTMLElement; m: Mission; sel = 0; scale = 0; cx = 0; cy = 0; add: { cls: string; side: 0 | 1 } | null = null; private cv: HTMLCanvasElement; private slot: number; private note = ''; private ptr = new Map<number, { x: number; y: number }>(); private drag: 'pan' | 'ship' | 'turn' | null = null; private moved = 0; private pinch = 0; private ro: ResizeObserver;
  private back: () => void; private play: (m: Mission) => void;
  constructor(back: () => void, play: (m: Mission) => void, m?: Mission, slot = -1) {
    this.back = back; this.play = play; this.m = m ? structuredClone(m) : blank(); this.slot = slot; this.sel = this.m.you; this.el = document.createElement('div'); this.el.className = 'page ed';
    this.el.innerHTML = '<div class="bar"><h2>Mission editor</h2><span class="note" role="status"></span><button data-k="fit">Show all</button><button data-k="save">Save</button><button data-k="play" class="on">Play</button><button data-k="back">Back</button></div><div class="edb"><div class="side left"></div><div class="map"><canvas></canvas></div><div class="side right"></div></div>';
    this.cv = this.el.querySelector('canvas')!; this.el.addEventListener('click', (e) => this.click(e)); this.el.addEventListener('change', (e) => this.change(e.target as HTMLInputElement));
    const c = this.cv, at = (e: PointerEvent | WheelEvent) => { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    c.addEventListener('pointerdown', (e) => { const p = at(e); c.setPointerCapture(e.pointerId); this.ptr.set(e.pointerId, p); this.moved = 0; if (this.ptr.size > 1) { this.drag = 'pan'; this.pinch = 0; return; } this.drag = 'pan'; if (this.add) return; const s = this.m.ships[this.sel]; if (s) { const h = this.handle(s); if (Math.hypot(h.x - p.x, h.y - p.y) < 16) { this.drag = 'turn'; return; } } const i = this.hit(p); if (i >= 0) { this.sel = i; this.drag = 'ship'; this.panels(); this.draw(); } });
    c.addEventListener('pointermove', (e) => { const o = this.ptr.get(e.pointerId); if (!o) return; const p = at(e), dx = p.x - o.x, dy = p.y - o.y; this.ptr.set(e.pointerId, p); this.moved += Math.hypot(dx, dy); if (this.ptr.size > 1) { const [a, b] = [...this.ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (this.pinch) this.zoom(this.pinch / d, (a.x + b.x) / 2, (a.y + b.y) / 2); this.pinch = d; return; } const s = this.m.ships[this.sel]; if (this.drag === 'turn' && s) { s.hdg = Math.round(((Math.atan2(p.x - this.px(s.x), this.py(s.y) - p.y) / DEG) + 360) % 360); } else if (this.moved > 5) { if (this.drag === 'ship' && s) { s.x += dx * this.scale; s.y -= dy * this.scale; } else { this.cx -= dx * this.scale; this.cy += dy * this.scale; } } this.draw(); });
    const up = (e: PointerEvent) => { const p = this.ptr.get(e.pointerId); this.ptr.delete(e.pointerId); if (p && this.add && this.moved <= 6 && e.type === 'pointerup') { const k = SHIPS[this.add.cls], near = this.m.ships.filter((s) => s.side === this.add!.side).at(-1); this.m.ships.push({ cls: k.id, name: '', side: this.add.side, x: this.wx(p.x), y: this.wy(p.y), hdg: near?.hdg ?? (this.add.side ? 180 : 0), speed: Math.round(k.speed * 0.6), depth: k.type === 'SS' ? (k.year > 1950 ? 80 : 12) : 0 }); this.sel = this.m.ships.length - 1; } if (this.drag !== 'pan' || this.add) this.panels(); this.drag = null; this.draw(); };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('wheel', (e) => { e.preventDefault(); const p = at(e); this.zoom(Math.exp(e.deltaY * 0.0012), p.x, p.y); this.draw(); }, { passive: false });
    this.ro = new ResizeObserver(() => { if (!this.el.isConnected) { this.ro.disconnect(); return; } if (!this.scale) this.fit(); this.draw(); }); this.ro.observe(c.parentElement!); this.panels();
  }
  private get W() { return this.cv.clientWidth; } private get H() { return this.cv.clientHeight; }
  private px(x: number) { return this.W / 2 + (x - this.cx) / this.scale; } private py(y: number) { return this.H / 2 - (y - this.cy) / this.scale; }
  private wx(p: number) { return Math.round(this.cx + (p - this.W / 2) * this.scale); } private wy(p: number) { return Math.round(this.cy - (p - this.H / 2) * this.scale); }
  private zoom(f: number, x: number, y: number) { const a = this.cx + (x - this.W / 2) * this.scale, b = this.cy - (y - this.H / 2) * this.scale; this.scale = clamp(this.scale * f, 2, 1500); this.cx = a - (x - this.W / 2) * this.scale; this.cy = b + (y - this.H / 2) * this.scale; }
  private hit(p: { x: number; y: number }) { let b = -1, d = 22; this.m.ships.forEach((s, i) => { const q = Math.hypot(this.px(s.x) - p.x, this.py(s.y) - p.y); if (q < d) { d = q; b = i; } }); return b; }
  private handle(s: EdShip) { return { x: this.px(s.x) + Math.sin(s.hdg * DEG) * 46, y: this.py(s.y) - Math.cos(s.hdg * DEG) * 46 }; }
  fit() { const xs = this.m.ships.map((s) => s.x), ys = this.m.ships.map((s) => s.y), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys); this.cx = (a + b) / 2; this.cy = (c + d) / 2; this.scale = clamp(Math.max((b - a) / Math.max(80, this.W - 160), (d - c) / Math.max(80, this.H - 160), 20), 2, 1500); }
  draw() {
    const c = this.cv, W = this.W, H = this.H, r = Math.min(2, devicePixelRatio || 1); if (!W || !H || !this.scale) return; if (c.width !== Math.round(W * r) || c.height !== Math.round(H * r)) { c.width = Math.round(W * r); c.height = Math.round(H * r); } const g = c.getContext('2d')!; g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = '#0d2734'; g.fillRect(0, 0, W, H);
    const st = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000].find((q) => q / this.scale > 70) ?? 200000; g.strokeStyle = 'rgba(160,200,215,.13)'; g.fillStyle = 'rgba(200,220,225,.6)'; g.font = '11px "Segoe UI",sans-serif'; g.lineWidth = 1; g.textAlign = 'left';
    for (let x = Math.ceil((this.cx - (W / 2) * this.scale) / st) * st; this.px(x) < W; x += st) { g.beginPath(); g.moveTo(this.px(x), 0); g.lineTo(this.px(x), H); g.stroke(); } for (let y = Math.ceil((this.cy - (H / 2) * this.scale) / st) * st; this.py(y) > 0; y += st) { g.beginPath(); g.moveTo(0, this.py(y)); g.lineTo(W, this.py(y)); g.stroke(); }
    g.fillText(`Grid ${st >= 1000 ? st / 1000 + ' km' : st + ' m'}. ${this.add ? 'Tap the sea to place the ship.' : 'Drag a ship to move it, drag its round handle to turn it.'}`, 10, H - 10);
    const sel = this.m.ships[this.sel]; if (sel) { g.strokeStyle = 'rgba(217,182,106,.5)'; g.setLineDash([4, 5]); for (const o of this.m.ships) if (o !== sel && o.side !== sel.side) { const d = Math.hypot(o.x - sel.x, o.y - sel.y), mx = (this.px(o.x) + this.px(sel.x)) / 2, my = (this.py(o.y) + this.py(sel.y)) / 2; g.beginPath(); g.moveTo(this.px(sel.x), this.py(sel.y)); g.lineTo(this.px(o.x), this.py(o.y)); g.stroke(); g.fillStyle = 'rgba(217,182,106,.9)'; g.textAlign = 'center'; g.fillText(`${(d / 1000).toFixed(1)} km`, mx, my - 4); } g.setLineDash([]); }
    this.m.ships.forEach((s, i) => {
      const k = SHIPS[s.cls], X = this.px(s.x), Y = this.py(s.y), L = Math.max(30, k.L / this.scale), B = Math.max(9, k.B / this.scale); g.save(); g.translate(X, Y); g.rotate(s.hdg * DEG); g.beginPath(); g.moveTo(0, -L / 2); g.quadraticCurveTo(B * 0.65, -L * 0.2, B / 2, L * 0.2); g.lineTo(B * 0.34, L / 2); g.lineTo(-B * 0.34, L / 2); g.lineTo(-B / 2, L * 0.2); g.quadraticCurveTo(-B * 0.65, -L * 0.2, 0, -L / 2); g.closePath(); g.fillStyle = COL[s.side]; g.globalAlpha = s.depth > 2 ? 0.45 : 0.9; g.fill(); g.globalAlpha = 1; g.strokeStyle = i === this.sel ? '#fff' : 'rgba(4,14,20,.8)'; g.lineWidth = i === this.sel ? 2 : 1; g.stroke(); g.restore();
      if (i === this.sel) { const h = this.handle(s); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(X, Y); g.lineTo(h.x, h.y); g.stroke(); g.beginPath(); g.arc(h.x, h.y, 7, 0, 7); g.fillStyle = '#d9b66a'; g.fill(); }
      g.textAlign = 'center'; g.font = '600 12px "Segoe UI",sans-serif'; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.85)'; const t = (s.name || k.name) + (i === this.m.you ? ' (you)' : ''); g.strokeText(t, X, Y + L / 2 + 16); g.fillStyle = COL[s.side]; g.fillText(t, X, Y + L / 2 + 16);
    });
  }
  private sel_(id: string, label: string, o: [string, string][], v: string) { return `<label>${label}<select data-f="${id}">${o.map(([a, t]) => `<option value="${a}"${a === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`; }
  private num_(id: string, label: string, v: number, lo: number, hi: number, st = 1) { return `<label>${label}<input data-f="${id}" type="number" min="${lo}" max="${hi}" step="${st}" value="${v}"></label>`; }
  panels() {
    const m = this.m, L = this.el.querySelector('.left')!, R = this.el.querySelector('.right')!, s = m.ships[this.sel], k = s && SHIPS[s.cls], y = R.scrollTop, x = L.scrollTop; this.el.querySelector('.note')!.textContent = this.note;
    const by = (f: (c: ShipClass) => boolean) => Object.values(SHIPS).filter(f).map((c) => `<button data-k="cls" data-v="${c.id}" class="${this.add?.cls === c.id ? 'on' : ''}">${esc(className(c))}<small>${esc(c.role ?? TYPE_NAME[c.type])}</small></button>`).join(''), sd = this.add?.side ?? 1;
    L.innerHTML = `<h3>Add a ship</h3><div class="row"><button data-k="side" data-v="0" class="${sd === 0 ? 'on' : ''}">Blue side</button><button data-k="side" data-v="1" class="${sd === 1 ? 'on' : ''}">Red side</button></div><h4>First World War</h4>${by((c) => c.year < 1920)}<h4>Second World War</h4>${by((c) => c.year >= 1920 && c.year < 1950)}<h4>Cold War</h4>${by((c) => c.year >= 1950)}`;
    R.innerHTML = `${s ? `<h3>${esc(s.name || k.name)}</h3><div style="color:var(--dim)">${esc(className(k))} class</div><div class="form1"><label>Name<input data-f="name" maxlength="40" value="${esc(s.name)}" placeholder="${esc(k.name)}"></label>${this.sel_('side', 'Side', [['0', 'Blue'], ['1', 'Red']], String(s.side))}${this.num_('hdg', 'Heading, degrees', Math.round(s.hdg), 0, 360)}${this.num_('speed', 'Speed, knots', Math.round(s.speed), 0, Math.max(k.speed, k.subSpeed ?? 0))}${k.maxDepth ? this.num_('depth', 'Depth, metres', Math.round(s.depth), 0, k.maxDepth) : ''}</div><div class="row"><button data-k="you" class="${m.you === this.sel ? 'on' : ''}">${m.you === this.sel ? 'You command her' : 'Command this ship'}</button><button data-k="del" ${m.ships.length < 2 ? 'disabled' : ''}>Remove</button></div>` : ''}
      <h3>Mission</h3><div class="form1"><label>Title<input data-f="title" maxlength="60" value="${esc(m.title)}"></label><label>Briefing<textarea data-f="text" maxlength="400" rows="3">${esc(m.text)}</textarea></label>${this.num_('hour', 'Hour of the day', m.hour, 0, 24, 0.5)}${this.sel_('wx', 'Weather', WEATHER_KINDS.map((w) => [w, w[0].toUpperCase() + w.slice(1)]), m.wx)}${this.num_('wind', 'Wind, Beaufort', m.wind, 0, 11)}${this.num_('windDir', 'Wind blows toward, degrees', m.windDir, 0, 360)}${this.num_('depth_', 'Sea depth, metres', m.depth, 20, 8000, 10)}${this.sel_('moon', 'Moon', [['0', 'None'], ['0.5', 'Half'], ['1', 'Full']], String(m.moon < 0.25 ? 0 : m.moon < 0.75 ? 0.5 : 1))}${this.sel_('nukes', 'Enemy nuclear release', [['0', 'No'], ['1', 'Yes']], m.nukes ? '1' : '0')}${this.sel_('keep', 'Win by keeping afloat', [['-1', 'Nobody: sink them all'], ...m.ships.map((q, i): [string, string] => [String(i), q.name || SHIPS[q.cls].name])], String(m.keep))}${m.keep >= 0 ? this.num_('minutes', 'For how many minutes', m.minutes || 30, 1, 600) : ''}</div>
      <h3>Share</h3><div class="row"><button data-k="copy">Copy as text</button><button data-k="paste">Load from text</button></div><textarea class="code" rows="4" aria-label="Mission text" placeholder="Mission text goes here"></textarea>`; R.scrollTop = y; L.scrollTop = x;
  }
  private say(t: string) { this.note = t; this.el.querySelector('.note')!.textContent = t; }
  private change(t: HTMLInputElement) {
    const f = t.dataset.f; if (!f) return; const m = this.m, s = m.ships[this.sel], n = t.value === '' ? NaN : +t.value, lim = (d: number) => (Number.isFinite(n) ? clamp(n, +(t.min || -1e9), +(t.max || 1e9)) : d);
    if (f === 'name' && s) s.name = t.value.trim(); else if (f === 'side' && s) s.side = n === 1 ? 1 : 0; else if (f === 'hdg' && s) s.hdg = lim(s.hdg); else if (f === 'speed' && s) s.speed = lim(s.speed); else if (f === 'depth' && s) s.depth = lim(s.depth);
    else if (f === 'title') m.title = t.value.trim() || 'New mission'; else if (f === 'text') m.text = t.value; else if (f === 'hour') m.hour = lim(m.hour); else if (f === 'wx') m.wx = t.value as WeatherKind; else if (f === 'wind') m.wind = lim(m.wind); else if (f === 'windDir') m.windDir = lim(m.windDir); else if (f === 'depth_') m.depth = lim(m.depth); else if (f === 'moon') m.moon = n; else if (f === 'nukes') m.nukes = n === 1; else if (f === 'keep') { m.keep = n; m.minutes = n >= 0 ? m.minutes || 30 : 0; } else if (f === 'minutes') m.minutes = lim(m.minutes);
    this.say(''); this.panels(); this.draw();
  }
  private click(e: Event) {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return; const k = b.dataset.k, v = b.dataset.v ?? '', m = this.m, side = this.add?.side ?? 1; this.say('');
    if (k === 'back') return this.back();
    if (k === 'fit') this.fit(); else if (k === 'cls') this.add = this.add?.cls === v ? null : { cls: v, side }; else if (k === 'side') this.add = { cls: this.add?.cls ?? 'bismarck', side: v === '1' ? 1 : 0 };
    else if (k === 'you') m.you = this.sel; else if (k === 'del') { m.ships.splice(this.sel, 1); if (m.keep === this.sel) { m.keep = -1; m.minutes = 0; } else if (m.keep > this.sel) m.keep--; if (m.you === this.sel) m.you = 0; else if (m.you > this.sel) m.you--; this.sel = Math.min(this.sel, m.ships.length - 1); }
    else if (k === 'save') { const a = saved(); if (this.slot >= 0 && this.slot < a.length) a[this.slot] = structuredClone(m); else { a.push(structuredClone(m)); this.slot = a.length - 1; } this.say(store(a) ? 'Saved' : 'Could not save on this device'); }
    else if (k === 'play') { const p = problems(m); if (p) this.say(p); else return this.play(structuredClone(m)); }
    else if (k === 'copy') { const c = this.el.querySelector('.code') as HTMLTextAreaElement; c.value = JSON.stringify(m); c.select(); navigator.clipboard?.writeText(c.value).then(() => this.say('Copied'), () => this.say('Select the text and copy it')); return; }
    else if (k === 'paste') { let q: Mission | null = null; try { q = parseMission(JSON.parse((this.el.querySelector('.code') as HTMLTextAreaElement).value)); } catch { /* not a mission */ } if (!q) { this.say('That is not a mission'); return; } this.m = q; this.sel = q.you; this.slot = -1; this.say('Mission loaded'); this.fit(); }
    this.panels(); this.draw();
  }
}
/** Take a saved mission off this device. */
export function removeSaved(i: number) { const a = saved(); a.splice(i, 1); store(a); }
