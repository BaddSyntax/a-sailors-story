import { KTS, wrap } from '../sim/math.ts';
import type { Plane } from '../sim/air.ts';
import type { Ship, World } from '../sim/world.ts';
import type { ShipClass } from '../sim/ships.ts';
import { dipRange, planeRadar, radarRange, sonarRange } from '../sim/sensors.ts';

const GREEN = '120,255,150', AMBER = '255,190,90', TAU = Math.PI * 2;
const stepsR = [5000, 10000, 20000, 50000, 100000, 200000, 400000], stepsS = [2000, 5000, 10000, 20000, 50000, 100000];
interface Blip { t: number; b: number; d: number; col: string; w: number }
const has = (p: Plane) => !p.dead && !!(p.type.radar || p.type.sonar || p.type.buoys);

export type Scope = 'radar' | 'sonar';
/** The sets a ship carries. A screen is only offered for one she has. */
export const scopesOf = (c: Pick<ShipClass, 'radar' | 'sonar'>): Scope[] => [...(c.radar.length ? ['radar' as const] : []), ...(c.sonar ? ['sonar' as const] : [])];
/** The screen to open with: radar, but sonar for a modern submarine. `was` is kept if she has it. */
export function openScope(c: Pick<ShipClass, 'radar' | 'sonar' | 'maxDepth' | 'year'>, was?: Scope): Scope | null { const l = scopesOf(c); return was && l.includes(was) ? was : l.length > 1 && c.maxDepth && c.year > 1950 ? 'sonar' : (l[0] ?? null); }
/** What the large sensor panel shows for a ship, or for an aircraft she is linked to. */
export function screensOf(c: Pick<ShipClass, 'radar' | 'sonar' | 'year'>, p?: { radar?: unknown; sonar?: unknown; buoys?: unknown }, buoys = 0) {
  return p ? { radar: !!p.radar, sonar: !!(p.sonar || p.buoys), trace: !!p.buoys } : { radar: c.radar.length > 0, sonar: !!c.sonar || (c.year > 1950 && buoys > 0), trace: !!c.sonar };
}

/** The operators' screens for your ship or any of her side's aircraft: radar, sonar plot, and the paper trace of what is heard. */
export class SensorPanel {
  el: HTMLElement; pick = -1; private w: World; private ship: () => Ship | null; private follow: (uid: number) => void; private a = 0; private pa = 0; private blips = new Map<number, Blip>(); private rr = 0; private sr = 0; private fit = true; private key = ''; private roll = 0; private list = ''; private clock = 0;
  constructor(w: World, ship: () => Ship | null, follow: (uid: number) => void) {
    this.w = w; this.ship = ship; this.follow = follow; const e = (this.el = document.createElement('div')); e.className = 'sens panel'; e.hidden = true;
    e.innerHTML = `<div class="hd"><b>Sensors</b><select aria-label="Whose sensors"></select><button class="fo">Follow</button><button class="x" aria-label="Close">✕</button></div><div class="two"><figure><canvas class="r" width="420" height="420"></canvas><figcaption class="rc"></figcaption></figure><figure><canvas class="s" width="420" height="420"></canvas><figcaption class="sc"></figcaption></figure></div><canvas class="g" width="720" height="150"></canvas><small class="gc"></small>`;
    this.q('.x').addEventListener('click', () => { e.hidden = true; }); this.q('.fo').addEventListener('click', () => { if (this.pick >= 0) this.follow(this.pick); });
    this.q('select').addEventListener('change', () => { this.pick = +(this.q('select') as HTMLSelectElement).value; });
    this.q('.r').addEventListener('click', () => { this.rr = this.next(stepsR, this.rr); this.blips.clear(); }); this.q('.s').addEventListener('click', () => { this.fit = false; this.sr = this.next(stepsS, this.sr); });
  }
  private q(s: string) { return this.el.querySelector(s) as HTMLElement; }
  private next(l: number[], v: number) { const i = l.findIndex((x) => x > v + 1); return i < 0 ? l[0] : l[i]; }
  /** anything to look at for this ship or her side's aircraft */
  get any() { const s = this.ship(); return !!s && (scopesOf(s.cls).length > 0 || this.aircraft(s.side).length > 0); }
  toggle() { this.el.hidden = !this.el.hidden; }
  aircraft(side: number) { return this.w.planes.filter((p) => p.side === side && has(p)); }

  tick(dt: number) {
    if (this.el.hidden) return; const w = this.w, me = this.ship(); if (!me) return; const air = this.aircraft(me.side); let p = air.find((q) => q.uid === this.pick); const own = scopesOf(me.cls).length > 0; if (!p && !own) p = air[0]; this.pick = p ? p.uid : -1; if (!p && !own) { this.el.hidden = true; return; }
    this.clock += dt; const opts = (own ? `<option value="-1">${me.name}</option>` : '') + air.map((q, i) => `<option value="${q.uid}">${q.type.name.replace(/^\S+ /, '')} ${1 + air.slice(0, i).filter((o) => o.type === q.type).length}, ${w.ships[q.flight.home]?.name ?? 'shore'}</option>`).join('');
    const sel = this.q('select') as HTMLSelectElement; if (opts !== this.list && document.activeElement !== sel) { this.list = opts; sel.innerHTML = opts; } if (sel.value !== String(this.pick) && document.activeElement !== sel) sel.value = String(this.pick);
    (this.q('.fo') as HTMLButtonElement).hidden = !p; const key = p ? 'p' + p.uid : 's' + me.id;
    if (key !== this.key) { this.key = key; this.blips.clear(); const g = (this.q('.g') as HTMLCanvasElement).getContext('2d')!; g.fillStyle = '#04100c'; g.fillRect(0, 0, 720, 150); this.rr = p ? (p.type.kind === 'helo' ? 50000 : 100000) : Math.max(20000, ...me.cls.radar.map((r) => r.range * 1000)); this.fit = true; this.sr = p ? 5000 : me.cls.year > 1950 ? 20000 : 5000; }
    const on = screensOf(me.cls, p?.type, w.buoys.filter((b) => b.side === me.side).length), figs = this.el.querySelectorAll('figure'); figs[0].hidden = !on.radar; figs[1].hidden = !on.sonar; this.q('.two').classList.toggle('one', on.radar !== on.sonar); this.q('.g').hidden = this.q('.gc').hidden = !on.trace;
    if (on.radar) this.radar(me, p, dt); if (on.sonar) this.sonar(me, p, dt); if (on.trace) this.trace(me, p, dt);
  }

  private face(c: HTMLCanvasElement, rgb: string, range: number) {
    const g = c.getContext('2d')!, S = c.width, m = S / 2, R = m - 6; g.clearRect(0, 0, S, S); g.fillStyle = '#04100c'; g.beginPath(); g.arc(m, m, R + 4, 0, TAU); g.fill(); g.strokeStyle = `rgba(${rgb},.22)`; g.lineWidth = 1.2;
    for (const k of [0.25, 0.5, 0.75, 1]) { g.beginPath(); g.arc(m, m, R * k, 0, TAU); g.stroke(); } for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12, k = i % 3 ? 0.94 : 0.06; g.beginPath(); g.moveTo(m + Math.sin(a) * R * k, m - Math.cos(a) * R * k); g.lineTo(m + Math.sin(a) * R, m - Math.cos(a) * R); g.stroke(); }
    g.fillStyle = `rgba(${rgb},.85)`; g.font = '600 17px "Segoe UI",sans-serif'; g.textAlign = 'center'; g.fillText('N', m, 26); g.textAlign = 'left'; g.fillText(`${range / 1000} km`, m + 7, m + R - 9); return { g, m, R };
  }
  private off(g: CanvasRenderingContext2D, m: number, rgb: string, t: string) { g.textAlign = 'center'; g.fillStyle = `rgba(${rgb},.9)`; g.font = '600 24px "Segoe UI",sans-serif'; g.fillText(t, m, m - 14); }

  private radar(me: Ship, p: Plane | undefined, dt: number) {
    const w = this.w, x = p ?? me, { g, m, R } = this.face(this.q('.r') as HTMLCanvasElement, GREEN, this.rr), cap = this.q('.rc'), set = (t: string) => { if (cap.textContent !== t) cap.textContent = t; };
    const why = p ? '' : me.depth >= 1 ? 'SUBMERGED' : !me.radarOk ? 'OUT OF ACTION' : !me.radarOn ? 'SILENT' : ''; if (why) { this.off(g, m, GREEN, why); set(p ? `${p.type.name}` : me.name); return; }
    this.a = (this.a + dt * 1.6) % TAU; const a = this.a; for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(${GREEN},${0.3 * (1 - i / 40)})`; g.lineWidth = 4; g.beginPath(); g.moveTo(m, m); g.lineTo(m + Math.sin(a - i * 0.018) * R, m - Math.cos(a - i * 0.018) * R); g.stroke(); }
    const put = (id: number, ox: number, oy: number, side: number, wd: number) => { const d = Math.hypot(ox - x.x, oy - x.y), b = Math.atan2(ox - x.x, oy - x.y); if (d < this.rr && Math.abs(wrap(a - b)) < 0.1) this.blips.set(id, { t: this.clock, b, d, col: side === me.side ? '143,208,255' : '255,150,110', w: wd }); };
    for (const o of w.ships) { if (o === x || o.sunk) continue; if (p ? planeRadar(w, p, o) : Math.hypot(o.x - me.x, o.y - me.y) < radarRange(w, me, o)) put(o.id, o.x, o.y, o.side, 8); }
    for (const c of w.airTracks[me.side].values()) { const o = c.live ? w.air(c.uid) : undefined; if (o && o !== x) put(1e6 + o.uid, o.x, o.y, o.side, 4); }
    let n = 0; for (const [id, q] of this.blips) { const age = (this.clock - q.t) / 6; if (age > 1 || age < 0) { this.blips.delete(id); continue; } n++; const r = (q.d / this.rr) * R; g.strokeStyle = `rgba(${q.col},${1 - age})`; g.lineWidth = q.w; g.lineCap = 'round'; g.beginPath(); g.arc(m, m, r, q.b - Math.PI / 2 - 0.045, q.b - Math.PI / 2 + 0.045); g.stroke(); }
    this.own(g, m, R, x.hdg, GREEN); set(`${p ? 'Aircraft radar' : me.cls.radar[0].name}. ${n} echo${n === 1 ? '' : 'es'}`);
  }
  private own(g: CanvasRenderingContext2D, m: number, R: number, h: number, rgb: string) { g.fillStyle = `rgb(${rgb})`; g.beginPath(); g.arc(m, m, 4, 0, TAU); g.fill(); g.strokeStyle = `rgba(${rgb},.7)`; g.lineWidth = 2; g.beginPath(); g.moveTo(m, m); g.lineTo(m + Math.sin(h) * R * 0.12, m - Math.cos(h) * R * 0.12); g.stroke(); }

  private sonar(me: Ship, p: Plane | undefined, dt: number) {
    // Until the operator picks a scale, use the one that holds the buoy field.
    if (p && this.fit) { const far = this.w.buoys.filter((b) => b.side === me.side).map((b) => Math.hypot(b.x - p.x, b.y - p.y)).sort((a, b) => a - b), d = p.dip ? 0 : (far[Math.min(far.length - 1, 5)] ?? 0) * 1.1; this.sr = stepsS.find((r) => r >= 5000 && r >= d) ?? stepsS[stepsS.length - 1]; }
    const w = this.w, x = p ?? me, { g, m, R } = this.face(this.q('.s') as HTMLCanvasElement, AMBER, this.sr), cap = this.q('.sc'), set = (t: string) => { if (cap.textContent !== t) cap.textContent = t; }, k = R / this.sr;
    const at = (a: number, b: number) => [m + (a - x.x) * k, m - (b - x.y) * k] as const, inside = (X: number, Y: number) => Math.hypot(X - m, Y - m) < R - 4; g.save(); g.beginPath(); g.arc(m, m, R + 2, 0, TAU); g.clip();
    // Buoys in the water, for ships too: the pattern is data-linked.
    let hot = 0, n = 0; if (p || me.cls.year > 1950) for (const b of w.buoys) { if (b.side !== me.side) continue; n++; const on = b.heard && w.t - b.heard.t < 6, [X, Y] = at(b.x, b.y); if (on) { hot++; g.strokeStyle = 'rgba(255,120,80,.6)'; g.fillStyle = 'rgba(255,120,80,.07)'; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, b.heard!.d * k, 0, TAU); g.fill(); g.stroke(); } if (!inside(X, Y)) continue; g.fillStyle = on ? 'rgb(255,120,80)' : `rgba(${AMBER},.9)`; g.beginPath(); g.arc(X, Y, 6, 0, TAU); g.fill(); g.font = '600 15px "Segoe UI",sans-serif'; g.textAlign = 'left'; g.fillText(String(b.n), X + 9, Y - 6); }
    // Boats that are held now, as the plotter marks them.
    for (const c of w.contacts[me.side].values()) { const o = w.ships[c.id]; if (!o.cls.maxDepth || o.sunk || w.t - c.t > 300) continue; const [X, Y] = at(c.x, c.y); if (!inside(X, Y)) continue; g.globalAlpha = Math.max(0.3, 1 - (w.t - c.t) / 300); g.strokeStyle = 'rgb(255,120,80)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(X - 9, Y); g.lineTo(X, Y + 9); g.lineTo(X + 9, Y); g.stroke(); g.beginPath(); g.moveTo(X, Y); g.lineTo(X + c.vx * 120 * k, Y - c.vy * 120 * k); g.stroke(); g.globalAlpha = 1; }
    const active = p ? p.dip : !!me.cls.sonar?.active && me.spd / KTS < 26; if (active) { this.pa = (this.pa + dt * 0.45) % 1; g.strokeStyle = `rgba(${AMBER},${0.8 * (1 - this.pa)})`; g.lineWidth = 3; g.beginPath(); g.arc(m, m, this.pa * R, 0, TAU); g.stroke();
      for (const o of w.ships) { if (o.side === me.side || o.sunk || o === x) continue; const d = Math.hypot(o.x - x.x, o.y - x.y); if (d > this.sr || (p ? o.depth < 2 || d > dipRange(p, o) : d > sonarRange(w, me, o))) continue; const age = (this.pa - d / this.sr + 1) % 1, b = Math.atan2(o.x - x.x, o.y - x.y); g.strokeStyle = `rgba(${AMBER},${1 - age})`; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.arc(m, m, d * k, b - Math.PI / 2 - 0.05, b - Math.PI / 2 + 0.05); g.stroke(); } }
    g.restore(); this.own(g, m, R, x.hdg, AMBER);
    if (p) set(p.dip ? 'Dipping sonar in the water, pinging' : `${n ? `${n} buoy${n === 1 ? '' : 's'} working${hot ? `, ${hot} hot` : ', all quiet'}` : 'No buoys down'}. ${p.buoys} left aboard`); else if (!me.cls.sonar) set(`${n} buoy${n === 1 ? '' : 's'} on the data link${hot ? `, ${hot} hot` : ''}`); else set(`${me.cls.sonar.active ? (active ? 'Active' : 'Too fast to ping') : 'Listening'}${me.tow === 1 ? ', array streamed' : ''}${n ? `. ${n} buoys linked${hot ? `, ${hot} hot` : ''}` : ''}`);
  }

  /** What is heard, newest at the top. Ships: bearing across, a bright line is a noise source. Aircraft: one lane for each buoy. */
  private trace(me: Ship, p: Plane | undefined, dt: number) {
    const c = this.q('.g') as HTMLCanvasElement, g = c.getContext('2d')!, w = this.w, cap = this.q('.gc'), set = (t: string) => { if (cap.textContent !== t) cap.textContent = t; }; this.roll += dt; if (this.roll < 0.12 || !dt) return; this.roll = 0;
    const W = c.width, H = c.height, top = 20, row = g.createImageData(W, 2), lv = new Float32Array(W), bs = p ? w.buoys.filter((b) => b.side === me.side).slice(-12) : [];
    if (p) { const L = W / Math.max(1, bs.length); for (let i = 0; i < W; i++) lv[i] = bs.length ? 0.12 : 0.03; bs.forEach((b, i) => { if (!b.heard || w.t - b.heard.t > 4) return; const s = Math.max(0.25, 1 - b.heard.d / (b.range * 1.5)); for (const f of [0.22, 0.38, 0.71]) { const q = Math.round((i + f + ((b.heard.id * 0.037) % 0.08)) * L); for (let d = -2; d <= 2; d++) if (lv[q + d] !== undefined) lv[q + d] += s * (1 - Math.abs(d) * 0.3); } }); }
    else if (me.cls.sonar) { const own = Math.min(0.5, 0.1 + (Math.abs(me.spd) / KTS / 60)); lv.fill(own); for (const o of w.ships) { if (o === me || o.sunk) continue; const d = Math.hypot(o.x - me.x, o.y - me.y), r = Math.max(sonarRange(w, me, o), o.depth < 2 ? me.cls.sonar.passive * 0.6 : 0) * 1.15; if (d > r) continue; const q = (((Math.atan2(o.x - me.x, o.y - me.y) + TAU) % TAU) / TAU) * W, s = 1.1 - d / r, wd = 3 + 5 * s; for (let i = -14; i <= 14; i++) { const j = (Math.round(q) + i + W) % W; lv[j] += s * Math.exp(-(i * i) / (wd * 2)); } } }
    for (let i = 0; i < W; i++) for (let y = 0; y < 2; y++) { const v = Math.min(1, lv[i] * (0.55 + Math.random() * 0.9)), k = (y * W + i) * 4; row.data[k] = 40 + 215 * v * v; row.data[k + 1] = 20 + 215 * v; row.data[k + 2] = 14 + 70 * v * v; row.data[k + 3] = 255; }
    g.drawImage(c, 0, top, W, H - top - 2, 0, top + 2, W, H - top - 2); g.putImageData(row, 0, top); g.fillStyle = '#0b1f1a'; g.fillRect(0, 0, W, top); g.fillStyle = `rgba(${AMBER},.95)`; g.font = '600 13px "Segoe UI",sans-serif'; g.textAlign = 'center';
    if (p) { const L = W / Math.max(1, bs.length); bs.forEach((b, i) => { const on = b.heard && w.t - b.heard.t < 6; g.fillStyle = on ? 'rgb(255,120,80)' : `rgba(${AMBER},.8)`; g.fillText(on ? `${b.n}: ${(b.heard!.d / 1000).toFixed(1)} km` : String(b.n), (i + 0.5) * L, 14); }); set(bs.length ? 'Buoy recorder, one lane for each buoy. Steady lines are machinery.' : 'Buoy recorder. Nothing in the water yet.'); }
    else { for (let i = 0; i <= 12; i++) g.fillText(String(i * 30).padStart(3, '0'), Math.max(14, Math.min(W - 14, (i * W) / 12)), 14); set('Listening trace, by bearing. A bright line is a noise source.'); }
  }
}
