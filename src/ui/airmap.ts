import type { Contact, Ship, World } from '../sim/world.ts';
import type { Role } from '../sim/planedefs.ts';
import { PLANES } from '../sim/planedefs.ts';
import { flights, recall, redirect, submerge } from '../sim/air.ts';
import type { Flight } from '../sim/air.ts';
import { DEG, KTS } from '../sim/math.ts';
import type { AirPanel } from './airpanel.ts';
import type { FleetPanel } from './fleetpanel.ts';
import { command } from '../sim/command.ts';
import { knows } from '../sim/ew.ts';
import { drawLanding } from './landui.ts';

/** 20 nautical miles across the flats. */
export const HEX = 37040; const ROW = (HEX * Math.sqrt(3)) / 2, NM = 1852;
export const hexOf = (x: number, y: number) => {
  let b = { c: 0, r: 0 }, bd = 1e18; const r0 = Math.round(y / ROW); for (let r = r0 - 1; r <= r0 + 1; r++) { const o = r & 1 ? 0.5 : 0, c = Math.round(x / HEX - o), dx = (c + o) * HEX - x, dy = r * ROW - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; b = { c, r }; } } return b;
};
export const hexAt = (c: number, r: number) => ({ x: (c + (r & 1 ? 0.5 : 0)) * HEX, y: r * ROW });
const letters = (n: number) => { let s = ''; n = Math.max(0, n); do { s = String.fromCharCode(65 + (n % 26)) + s; n = Math.floor(n / 26) - 1; } while (n >= 0); return s; };
export const hexName = (c: number, r: number) => `${letters(c + 30)}${30 - r}`;
const SHORT = (id: string) => PLANES[id].name.replace(/^\S+ /, ''), brg = (x: number, y: number) => String(Math.round((Math.atan2(x, y) / DEG + 360) % 360) % 360).padStart(3, '0');
const PHASE: Record<Flight['phase'], string> = { form: 'forming up', out: 'outbound', attack: 'attacking', station: 'on station', home: 'returning' };

/** The strategic plot: 20-mile hexes, own ships and flights, every contact with its age, and orders for the air group. */
export class AirMap {
  el: HTMLElement; cv: HTMLCanvasElement; g: CanvasRenderingContext2D; w: World; side: number; me: Ship | null; panel: AirPanel | null; fleet: FleetPanel | null = null; log: (t: string, l: number) => void;
  /** watching: both sides are plain to see and nobody takes orders */ all = false; /** nearer than this the ships themselves are shown again */ floor = 60; near: ((x: number, y: number) => void) | null = null; pick: ((ship: number) => void) | null = null; grid = () => false; x = 0; y = 0; mpp = 900; hex: { c: number; r: number } | null = null; target = -1; flight = -1; seen = new Map<string, number>(); private t = 0; private info: HTMLElement; private html = ''; private ptr = new Map<number, { x: number; y: number }>(); private moved = 0; private pinch = 0;
  constructor(w: World, me: Ship | null, side: number, panel: AirPanel | null, log: (t: string, l: number) => void) {
    this.w = w; this.me = me; this.side = side; this.panel = panel; this.log = log; const e = (this.el = document.createElement('div')); e.className = 'amap'; e.hidden = true;
    e.innerHTML = '<canvas></canvas><div class="info panel"></div><div class="mz"><button data-k="in" aria-label="Zoom in">+</button><button data-k="out" aria-label="Zoom out">−</button><button data-k="own">Own force</button></div>'; this.cv = e.querySelector('canvas')!; this.g = this.cv.getContext('2d')!; this.info = e.querySelector('.info')!;
    e.addEventListener('click', (v) => this.click(v)); const c = this.cv;
    c.addEventListener('pointerdown', (v) => { c.setPointerCapture(v.pointerId); this.ptr.set(v.pointerId, { x: v.clientX, y: v.clientY }); if (this.ptr.size === 1) this.moved = 0; else { this.moved = 99; const [a, b] = [...this.ptr.values()]; this.pinch = Math.hypot(a.x - b.x, a.y - b.y); } });
    c.addEventListener('pointermove', (v) => { const p = this.ptr.get(v.pointerId); if (!p) return; const dx = v.clientX - p.x, dy = v.clientY - p.y; p.x = v.clientX; p.y = v.clientY; this.moved += Math.abs(dx) + Math.abs(dy); if (this.ptr.size === 2) { const [a, b] = [...this.ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y); this.zoom(this.pinch / (d || 1), (a.x + b.x) / 2, (a.y + b.y) / 2); this.pinch = d; } else if (this.moved > 8) { this.x -= dx * this.mpp; this.y += dy * this.mpp; } });
    const up = (v: PointerEvent) => { if (this.ptr.delete(v.pointerId) && !this.ptr.size && this.moved <= 8 && v.type === 'pointerup') this.tap(v.clientX, v.clientY); }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', (v) => { v.preventDefault(); this.zoom(Math.exp(v.deltaY * 0.0012), v.clientX, v.clientY); }, { passive: false });
  }
  private zoom(f: number, px: number, py: number) { const a = this.at(px, py); this.mpp = Math.max(this.floor, Math.min(4000, this.mpp * f)); const b = this.at(px, py); this.x += a.x - b.x; this.y += a.y - b.y; if (f < 1 && this.near && this.mpp <= this.floor * 1.001) { this.el.hidden = true; this.near(a.x, a.y); } }
  /** Taken over from the view of the sea, at the same place and nearly the same scale. */
  from(x: number, y: number) { this.el.hidden = false; this.x = x; this.y = y; this.mpp = this.floor * 1.2; this.draw(); }
  private at(px: number, py: number) { return { x: this.x + (px - innerWidth / 2) * this.mpp, y: this.y - (py - innerHeight / 2) * this.mpp }; }
  private sx(x: number) { return innerWidth / 2 + (x - this.x) / this.mpp; }
  private sy(y: number) { return innerHeight / 2 - (y - this.y) / this.mpp; }
  private base() { return this.me ?? this.w.ships.find((s) => s.side === this.side && !s.sunk) ?? this.w.ships[0]; }
  toggle() { this.el.hidden = !this.el.hidden; if (!this.el.hidden) { const c = [...this.w.contacts[this.side].values()], s = this.base(), far = c.reduce((a, q) => Math.max(a, Math.hypot(q.x - s.x, q.y - s.y)), 4.2 * HEX); this.x = s.x; this.y = s.y; this.mpp = Math.max(this.floor * 1.1, Math.min(3000, (far * 2.3) / Math.min(innerWidth, innerHeight))); this.draw(); } }
  private contacts(): Contact[] { if (this.all) return this.w.ships.filter((s) => s.side !== this.side && !s.sunk).map((s) => ({ id: s.id, x: s.x, y: s.y, vx: Math.sin(s.hdg) * s.spd, vy: Math.cos(s.hdg) * s.spd, err: 0, t: this.w.t, src: 'visual', live: true, firstT: 0, own: [], eyes: {}, linked: true })); return [...this.w.contacts[this.side].values()].filter((c) => !this.w.ships[c.id].sunk && (!this.me || knows(this.me, c))); }
  private spot(c: Contact) { const a = Math.min(this.w.t - c.t, 900); return { x: c.x + c.vx * a, y: c.y + c.vy * a }; }
  private label(c: Contact) { const o = this.w.ships[c.id]; return c.src === 'visual' ? o.name : { radar: 'Radar contact', sonar: 'Sonar contact', esm: 'Radar emitter', visual: '' }[c.src]; }
  private tap(px: number, py: number) {
    let b = -1, bd = 24, f = -1, fd = 20; for (const c of this.contacts()) { const q = this.spot(c), d = Math.hypot(this.sx(q.x) - px, this.sy(q.y) - py); if (d < bd) { bd = d; b = c.id; } }
    if (this.all) for (const s of this.w.ships) if (!s.sunk) { const d = Math.hypot(this.sx(s.x) - px, this.sy(s.y) - py); if (d < bd) { bd = d; b = s.id; } }
    for (const q of this.w.flights) { if (q.side !== this.side) continue; const p = this.w.planes.find((o) => o.flight === q && !o.dead); if (!p) continue; const d = Math.hypot(this.sx(p.x) - px, this.sy(p.y) - py); if (d < fd && d < bd) { fd = d; f = q.id; } }
    const p = this.at(px, py); if (f >= 0) { this.flight = this.flight === f ? -1 : f; this.draw(); return; } this.hex = hexOf(p.x, p.y); this.target = b; if (b >= 0 && this.all) this.pick?.(b); if (b >= 0 && this.me) { this.me.targetId = b; for (const q of this.me.bats) if (!q.auto) { q.targetId = b; q.aim = null; } } this.draw();
  }
  private point() { if (this.target >= 0) { const c = this.w.contact(this.side, this.target); if (c) return { id: this.target, ...this.spot(c) }; } return this.hex ? hexAt(this.hex.c, this.hex.r) : null; }
  private click(e: Event) {
    const b = (e.target as HTMLElement).closest('button'); if (!b || !this.el.contains(b)) return; const k = b.dataset.k, v = b.dataset.v ?? '', p = this.point(), s = this.me; if (!k) return;
    if (k === 'in') this.zoom(0.7, innerWidth / 2, innerHeight / 2); else if (k === 'out') this.zoom(1.43, innerWidth / 2, innerHeight / 2); else if (k === 'own') { const o = this.base(); this.x = o.x; this.y = o.y; }
    else if (k === 'close') this.el.hidden = true; else if (k === 'tgt') { this.target = +v; if (s) s.targetId = +v; } else if (k === 'fl') this.flight = this.flight === +v ? -1 : +v; else if (k === 'ops') this.panel?.toggle();
    else if (k === 'recall') { const f = this.w.flights.find((q) => q.id === this.flight); if (f) recall(this.w, f); }
    else if (k === 'wet') { const f = this.w.flights.find((q) => q.id === this.flight); if (f) submerge(this.w, f); }
    else if (k === 'ships' && p) { this.fleet!.give('move', p); }
    else if (k === 'shore' && p) { this.fleet!.openAt(this.target >= 0 ? { id: this.target, x: p.x, y: p.y } : p); this.el.hidden = true; }
    else if (k === 'send' && p) { const f = this.w.flights.find((q) => q.id === this.flight); if (f) { redirect(this.w, f, p); this.log(`${SHORT(f.type)} flight sent to ${this.hex ? hexName(this.hex.c, this.hex.r) : 'the target'}`, 1); } }
    else if (k === 'cap' && p && s) { s.std.capX = p.x - s.x; s.std.capY = p.y - s.y; if (!s.std.cap) s.std.cap = s.cls.year > 1950 ? 2 : 4; s.std.next = 0; this.log(`Combat air patrol over ${hexName(this.hex!.c, this.hex!.r)}`, 1); }
    else if (k === 'role' && p) this.panel?.order(v as Role, p); this.draw();
  }
  /** Runs whether or not the map is open, to remember where the force has looked. */
  tick(dt: number) {
    this.t += dt; if (this.t < 0.33) { if (!this.el.hidden && this.ptr.size) this.draw(); return; } this.t = 0; const mark = (x: number, y: number, r: number) => { const a = hexOf(x, y); for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const q = hexAt(a.c + i, a.r + j); if (Math.hypot(q.x - x, q.y - y) < r) this.seen.set(`${a.c + i},${a.r + j}`, this.w.t); } };
    for (const s of this.w.ships) if (s.side === this.side && !s.sunk) mark(s.x, s.y, s.radarOn && s.radarOk ? 34000 : 22000); for (const p of this.w.planes) if (p.side === this.side && p.z > 100) mark(p.x, p.y, Math.max(24000, Math.min(75000, (p.type.radar ?? 0) * 0.5))); if (!this.el.hidden) this.draw();
  }
  draw() {
    const { w, g, side } = this, dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight; if (this.cv.width !== Math.round(W * dpr) || this.cv.height !== Math.round(H * dpr)) { this.cv.width = Math.round(W * dpr); this.cv.height = Math.round(H * dpr); } g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#0a1a25'; g.fillRect(0, 0, W, H); const px = HEX / this.mpp, R = px / Math.sqrt(3), a = hexOf(this.x - (W / 2) * this.mpp, this.y - (H / 2) * this.mpp), b = hexOf(this.x + (W / 2) * this.mpp, this.y + (H / 2) * this.mpp), path = (X: number, Y: number, q: number) => { g.beginPath(); for (let i = 0; i < 6; i++) { const k = (i / 6) * 6.2832 + Math.PI / 6; g.lineTo(X + Math.cos(k) * q, Y + Math.sin(k) * q); } g.closePath(); };
    g.textAlign = 'center'; g.font = '10px system-ui, sans-serif'; g.lineWidth = 1;
    for (let r = a.r - 1; r <= b.r + 1; r++) for (let c = a.c - 1; c <= b.c + 1; c++) { const q = hexAt(c, r), X = this.sx(q.x), Y = this.sy(q.y), age = w.t - (this.seen.get(`${c},${r}`) ?? -1e9), k = Math.max(0, 1 - age / 3600); path(X, Y, R - 0.5); g.fillStyle = k > 0 ? `rgba(58,116,142,${0.10 + 0.32 * k})` : 'rgba(18,40,54,.55)'; g.fill(); g.strokeStyle = 'rgba(130,170,185,.20)'; g.stroke(); if (px > 46) { g.fillStyle = 'rgba(170,196,206,.42)'; g.fillText(hexName(c, r), X, Y - R * 0.68); } }
    if (this.hex) { const q = hexAt(this.hex.c, this.hex.r); path(this.sx(q.x), this.sy(q.y), R - 1); g.strokeStyle = '#d9b566'; g.lineWidth = 2.5; g.stroke(); }
    if (this.grid() && NM / this.mpp > 7) { g.strokeStyle = 'rgba(150,200,210,.20)'; g.lineWidth = 1; g.beginPath(); for (let i = Math.ceil((this.x - (W / 2) * this.mpp) / NM); this.sx(i * NM) < W; i++) { g.moveTo(this.sx(i * NM), 0); g.lineTo(this.sx(i * NM), H); } for (let i = Math.ceil((this.y - (H / 2) * this.mpp) / NM); this.sy(i * NM) > 0; i++) { g.moveTo(0, this.sy(i * NM)); g.lineTo(W, this.sy(i * NM)); } g.stroke(); }
    drawLanding(g, w, (x) => this.sx(x), (y) => this.sy(y), this.mpp, side, false, true);
    const own = this.base(), ox = this.sx(own.x), oy = this.sy(own.y);
    // How far the chosen aircraft can strike and get home again.
    if (this.panel && this.me && this.panel.type) { const t = PLANES[this.panel.type], q = (t.cruise * t.endurance * 0.4) / this.mpp; g.setLineDash([7, 7]); g.strokeStyle = 'rgba(217,181,102,.5)'; g.lineWidth = 1.2; g.beginPath(); g.arc(ox, oy, q, 0, 6.3); g.stroke(); g.setLineDash([]); g.fillStyle = 'rgba(217,181,102,.8)'; if (oy - q > 60) g.fillText(`${SHORT(t.id)} radius ${Math.round((q * this.mpp) / NM)} nm`, ox, oy - q - 5); }
    if (this.me?.std.cap) { g.strokeStyle = 'rgba(143,208,232,.7)'; g.setLineDash([3, 4]); g.beginPath(); g.arc(this.sx(own.x + this.me.std.capX), this.sy(own.y + this.me.std.capY), Math.max(7, 9000 / this.mpp), 0, 6.3); g.stroke(); g.setLineDash([]); }
    // Flights and where they are bound.
    for (const f of w.flights) { if (f.side !== side && !this.all) continue; const enemy = f.side !== side, ps = w.planes.filter((p) => p.flight === f && !p.dead), p = ps[0]; if (!p) continue; const X = this.sx(p.x), Y = this.sy(p.y), on = f.id === this.flight; if (f.phase !== 'home') { g.strokeStyle = on ? 'rgba(217,181,102,.9)' : enemy ? 'rgba(255,123,98,.35)' : 'rgba(143,208,232,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(X, Y); g.lineTo(this.sx(f.area.x), this.sy(f.area.y)); g.stroke(); } this.wing(X, Y, p.hdg, on ? '#ffd987' : enemy ? '#ff7b62' : '#8fd0e8', on ? 8 : 6); if (px > 26 && (on || Math.hypot(X - ox, Y - oy) > 34)) { g.fillStyle = on ? '#ffd987' : enemy ? '#ffb7a6' : '#b9dcea'; g.textAlign = 'left'; g.fillText(`${ps.length} ${SHORT(f.type)}`, X + 9, Y + 4); g.textAlign = 'center'; } }
    if (!this.all) for (const c of w.airTracks[side].values()) { const o = w.air(c.uid); if (o && c.live && o.kind === 'plane') this.wing(this.sx(o.x), this.sy(o.y), o.hdg, '#ff7b62', 5); }
    // Ships: own force as one mark each, contacts grouped where they stand close together.
    for (const s of w.ships) if (s.side === side && !s.sunk && s !== own) this.ship(this.sx(s.x), this.sy(s.y), s.hdg, '#7fb2c6', 4); this.ship(ox, oy, own.hdg, '#d8f2ff', 8); g.fillStyle = '#d8f2ff'; g.font = '600 12px system-ui, sans-serif'; g.fillText(own.name, ox, oy + 24);
    const used = new Set<number>(), cs = this.contacts(); g.font = '11px system-ui, sans-serif';
    for (const c of cs) { if (used.has(c.id)) continue; const q = this.spot(c), grp = cs.filter((d) => { const e = this.spot(d); return Math.hypot(this.sx(e.x) - this.sx(q.x), this.sy(e.y) - this.sy(q.y)) < 16; }); grp.forEach((d) => used.add(d.id)); const X = this.sx(q.x), Y = this.sy(q.y), age = (w.t - c.t) / 60, lead = grp.find((d) => d.src === 'visual') ?? c, on = grp.some((d) => d.id === this.target);
      const u = Math.min(HEX * 2, c.err + (age * 60 > 20 ? age * 60 * 8 : 0)) / this.mpp; if (u > 9) { g.fillStyle = 'rgba(255,110,85,.09)'; g.strokeStyle = 'rgba(255,110,85,.35)'; g.lineWidth = 1; g.beginPath(); g.arc(X, Y, u, 0, 6.3); g.fill(); g.stroke(); } g.globalAlpha = age > 5 ? 0.6 : 1; this.ship(X, Y, Math.atan2(c.vx, c.vy), '#ff7b62', 6 + Math.min(4, grp.length)); g.globalAlpha = 1; if (on) { g.strokeStyle = '#d9b566'; g.lineWidth = 2; g.strokeRect(X - 14, Y - 14, 28, 28); }
      g.fillStyle = '#ffb7a6'; g.fillText(this.label(lead) + (grp.length > 1 ? ` +${grp.length - 1}` : ''), X, Y + 27); if (age > 1) g.fillText(`${Math.round(age)} min old`, X, Y + 40); }
    // Wind and scale.
    const wx = W - 40, wy = H - (W < 640 ? 300 : 74), wd = w.weather.dir + Math.PI; g.strokeStyle = '#9fb6bf'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(wx - Math.sin(wd) * 14, wy + Math.cos(wd) * 14); g.lineTo(wx + Math.sin(wd) * 14, wy - Math.cos(wd) * 14); g.stroke(); this.wing(wx - Math.sin(wd) * -14 * -1, wy + Math.cos(wd) * 14, w.weather.dir, '#9fb6bf', 4); g.fillStyle = '#9fb6bf'; g.fillText('Wind', wx, wy + 30);
    this.side2();
  }
  private wing(X: number, Y: number, h: number, col: string, k: number) { const g = this.g; g.save(); g.translate(X, Y); g.rotate(h); g.fillStyle = col; g.beginPath(); g.moveTo(0, -k); g.lineTo(k * 0.8, k * 0.8); g.lineTo(0, k * 0.35); g.lineTo(-k * 0.8, k * 0.8); g.closePath(); g.fill(); g.restore(); }
  private ship(X: number, Y: number, h: number, col: string, k: number) { const g = this.g; g.save(); g.translate(X, Y); g.rotate(h); g.fillStyle = col; g.beginPath(); g.moveTo(0, -k * 1.5); g.quadraticCurveTo(k * 0.6, -k * 0.4, k * 0.5, k * 1.3); g.lineTo(-k * 0.5, k * 1.3); g.quadraticCurveTo(-k * 0.6, -k * 0.4, 0, -k * 1.5); g.fill(); g.restore(); }
  private side2() {
    const { w, side } = this, s = this.base(), p = this.point(), out: string[] = [], can = (r: Role) => !!this.me && this.me.air.some((q) => PLANES[q.type].loads.some((l) => l.role === r)), dist = (x: number, y: number) => `${Math.round(Math.hypot(x - s.x, y - s.y) / NM)} nm, bearing ${brg(x - s.x, y - s.y)}°`;
    out.push(`<div class="hd"><b>${this.hex ? 'Hex ' + hexName(this.hex.c, this.hex.r) : this.all ? 'Strategic map' : 'Air operations map'}</b><button data-k="close" aria-label="Close map">×</button></div>`);
    if (this.hex && p) {
      const z = this.seen.get(`${this.hex.c},${this.hex.r}`), here = this.contacts().filter((c) => { const q = this.spot(c), k = hexOf(q.x, q.y); return c.id === this.target || (k.c === this.hex!.c && k.r === this.hex!.r); }); out.push(`<small>${dist(p.x, p.y)}. ${z === undefined ? 'Never searched.' : w.t - z < 90 ? 'Under observation.' : `Last searched ${Math.round((w.t - z) / 60)} min ago.`}</small>`);
      for (const c of here.slice(0, 6)) { const age = Math.round((w.t - c.t) / 60); out.push(`<button data-k="tgt" data-v="${c.id}" class="${c.id === this.target ? 'on' : ''}">${this.label(c)}<small>${c.src === 'visual' ? w.ships[c.id].cls.cls + ', ' : ''}${Math.round(Math.hypot(c.vx, c.vy) / KTS)} kts${age ? `, ${age} min old` : ''}</small></button>`); }
      const act = ([['strike', 'Strike'], ['scout', 'Search'], ['asw', 'Hunt submarines']] as [Role, string][]).filter(([r]) => can(r)).map(([r, n]) => `<button data-k="role" data-v="${r}">${n}</button>`); if (can('cap')) act.push('<button data-k="cap">CAP station</button>'); if (this.flight >= 0) act.push('<button data-k="send">Send flight here</button>'); if (this.fleet && command(w, this.fleet.s).length) act.push('<button data-k="ships">Send ships here</button>'); if (this.fleet && w.support.some((q) => q.side === side)) act.push('<button data-k="shore">Shore aircraft</button>'); if (act.length) out.push(`<div class="row wrap">${act.join('')}</div>`);
    } else out.push(this.all ? '<small>Tap a ship to watch it. Zoom in to go back to the sea.</small>' : '<small>Tap a hex or a contact to give orders for it. Lighter hexes have been searched in the last hour.</small>');
    const mine = this.me ? [...flights(w, this.me), ...w.flights.filter((f) => f.side === side && f.base)] : w.flights.filter((f) => f.side === side); if (this.me?.air.length) out.push('<button data-k="ops">Flight operations</button>');
    for (const f of mine.slice(0, 9)) { const ps = w.planes.filter((q) => q.flight === f && !q.dead), on = f.id === this.flight, fuel = ps.length ? Math.min(...ps.map((q) => q.fuel)) / 60 : 0; out.push(`<button data-k="fl" data-v="${f.id}" class="${on ? 'on' : ''}">${ps.length + f.left} ${SHORT(f.type)}<small>${f.load.label}, ${f.left && !ps.length ? (w.t < f.t0 + (f.prep ?? 0) ? 'briefing' : 'on deck') : PHASE[f.phase]}${ps.length ? `, ${Math.round(fuel)} min fuel` : ''}</small></button>`); if (on && f.phase !== 'home' && !this.all) out.push('<button data-k="recall">Recall this flight</button>' + (PLANES[f.type].dives && ps.length ? `<button data-k="wet">${f.deep === undefined ? 'Go under water' : 'Come up'}</button>` : '')); }
    const t = out.join(''); if (t !== this.html) { this.html = t; this.info.innerHTML = t; }
  }
}
