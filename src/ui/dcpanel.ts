import type { Ship, World } from '../sim/world.ts';
import { LIMIT, counterflood, dcShares } from '../sim/damage.ts';
import { hullAt } from '../sim/shipdef.ts';
import { clamp } from '../sim/math.ts';

const JOBS: [Ship['dc'], string][] = [['auto', 'Auto'], ['fire', 'Fires'], ['flood', 'Flooding'], ['repair', 'Repairs']];
/** Damage-control plot: the ship from above with water, fire and broken mounts, and where the repair parties go. */
export class DamagePanel {
  el: HTMLElement; w: World; s: Ship; private cv: HTMLCanvasElement; private body: HTMLElement; private t = 1; private sig = '';
  constructor(w: World, s: Ship) {
    this.w = w; this.s = s; this.el = document.createElement('div'); this.el.className = 'airp dcp panel'; this.el.hidden = true;
    this.el.innerHTML = '<div class="hd"><b>Damage control</b><button data-k="close" aria-label="Close">×</button></div><canvas width="560" height="236"></canvas><div class="dcb"></div>'; this.cv = this.el.querySelector('canvas')!; this.body = this.el.querySelector('.dcb')!;
    this.el.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; const k = b.dataset.k, v = b.dataset.v; if (k === 'close') this.el.hidden = true; else if (k === 'dc') s.dc = v as Ship['dc']; else if (k === 'cf') counterflood(w, s); else if (k === 'mag') s.magFlooded = !s.magFlooded; else if (k === 'dump') s.dump = !s.dump; this.draw(); });
  }
  toggle() { this.el.hidden = !this.el.hidden; this.draw(); }
  tick(dt: number) { this.t += dt; if (this.t > 0.4 && !this.el.hidden) { this.t = 0; this.draw(); } }
  draw() {
    if (this.el.hidden) return; const { s, cv } = this, g = cv.getContext('2d')!, c = s.cls, W = cv.width, H = cv.height, k = Math.min((W - 24) / c.L, 100 / c.B), X = (x: number) => W / 2 + x * k, Y = (y: number) => 62 - y * k; g.clearRect(0, 0, W, H);
    const path = new Path2D(), half = (x: number) => Math.max(hullAt(c, x).hb, c.maxDepth ? c.B * 0.5 * Math.sqrt(1 - Math.pow(Math.abs(x) / (c.L * 0.502), 3)) : 0); for (let i = 0; i <= 40; i++) { const x = (i / 40 - 0.5) * c.L; i ? path.lineTo(X(x), Y(half(x))) : path.moveTo(X(x), Y(half(x))); } for (let i = 40; i >= 0; i--) { const x = (i / 40 - 0.5) * c.L; path.lineTo(X(x), Y(-half(x))); } path.closePath();
    // From above: upper works, mounts and fires.
    const hurt = 1 - clamp(s.hp / s.maxHp, 0, 1); g.fillStyle = `rgb(${28 + hurt * 70},${43 + hurt * 4},${51 - hurt * 20})`; g.fill(path); g.save(); g.clip(path);
    for (const b of s.scorch) { g.fillStyle = 'rgba(10,8,8,.5)'; g.beginPath(); g.arc(X(b.x), Y(b.y), Math.max(3, b.r * k), 0, 7); g.fill(); } for (const f of s.fires) { const x = X(f.x), y = Y(f.y), q = 7 + f.size * 11, r = g.createRadialGradient(x, y, 1, x, y, q), hot = f.deck === 'open' ? '250,140,45' : '205,60,40'; r.addColorStop(0, `rgba(${hot},.95)`); r.addColorStop(0.45, `rgba(${hot},.55)`); r.addColorStop(1, `rgba(${hot},0)`); g.fillStyle = r; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); } g.restore(); g.strokeStyle = '#a9bcc4'; g.lineWidth = 1.5; g.stroke(path);
    c.mounts.forEach((m, i) => { const st = s.mounts[i]; g.fillStyle = st.hp > 0 ? '#7fd08a' : st.hp > -0.6 ? '#e8b04a' : '#e25b4d'; const r = clamp(c.B * k * 0.07, 2.5, 6); g.beginPath(); g.arc(X(m.x), Y(m.y), r, 0, 7); g.fill(); });
    // From the side: ten watertight sections below the waterline, and how full each one is.
    const y0 = 150, h0 = 58, x0 = X(-c.L / 2), sw = (c.L / 10) * k, keel = new Path2D(); keel.moveTo(x0, y0); keel.lineTo(x0 + sw * 0.35, y0 + h0); keel.lineTo(x0 + sw * 9.3, y0 + h0); keel.quadraticCurveTo(x0 + sw * 9.9, y0 + h0 * 0.8, x0 + sw * 10, y0); keel.closePath(); g.fillStyle = '#16222a'; g.fill(keel); g.save(); g.clip(keel);
    for (let i = 0; i < 10; i++) { const f = s.flood[i]; if (f > 0.004) { g.fillStyle = f > 0.7 ? '#3f93d6' : '#3478ad'; g.fillRect(x0 + i * sw, y0 + h0 * (1 - f), sw + 1, h0 * f); } g.fillStyle = 'rgba(210,225,230,.22)'; g.fillRect(x0 + i * sw, y0, 1.5, h0); } g.restore(); g.stroke(keel); g.strokeStyle = '#5fa6d6'; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(4, y0); g.lineTo(W - 4, y0); g.stroke(); g.setLineDash([]);
    for (const q of s.holes) { g.fillStyle = '#9ad4ff'; g.beginPath(); g.arc(X(q.x), y0 + h0 * 0.55, 3 + clamp(q.left * 3, 0, 7), 0, 7); g.fill(); }
    g.fillStyle = '#c8d6dc'; g.font = '20px system-ui, sans-serif'; g.textAlign = 'left'; g.fillText('Stern', 6, H - 6); g.textAlign = 'right'; g.fillText('Bow', W - 6, H - 6); g.textAlign = 'center'; const li = Math.abs(s.list * 57.3); g.fillText(li < 0.6 ? 'On an even keel' : `Listing ${li.toFixed(0)}° to ${s.list > 0 ? 'port' : 'starboard'}`, W / 2, H - 6);
    const d = dcShares(s), sum = d.fire + d.flood + d.repair || 1, pc = (v: number) => `${Math.round((100 * v) / sum)}%`, bar = (n: string, v: number, t: string) => `<div class="b"><span>${n}</span><i><u style="width:${clamp(v * 100, 0, 100)}%;background:${v > 0.66 ? '#6fbf7a' : v > 0.33 ? '#dba63f' : '#d9584a'}"></u></i><em>${t}</em></div>`, fl = s.flood.reduce((a, b) => a + b, 0) / 10;
    const lim = LIMIT(s), html = `<div class="lv">Above the waterline</div>${bar('Upper works', s.hp / s.maxHp, s.out ? 'wrecked' : `${Math.round((100 * s.hp) / s.maxHp)}%`)}${bar('Fire', 1 - s.fire / 8, s.fire < 0.1 ? 'none' : s.fire > 5 ? 'near magazines' : s.fire > 3 ? 'major' : 'burning')}${bar('Fire control', s.director, `${Math.round(s.director * 100)}%`)}<div class="lv">Below the waterline</div>${bar('Buoyancy', 1 - fl / lim, `${Math.round(Math.max(0, 1 - fl / lim) * 100)}% left`)}${bar('Stability', 1 - Math.abs(s.list) / 0.62, li < 0.6 ? 'steady' : `${li.toFixed(0)}° list`)}${bar('Engines', s.engine, `${Math.round(s.engine * 100)}%`)}${bar('Steering', s.steering, `${Math.round(s.steering * 100)}%`)}
      <div class="row"><span>Repair parties</span>${JOBS.map(([id, n]) => `<button data-k="dc" data-v="${id}" class="${s.dc === id ? 'on' : ''}">${n}</button>`).join('')}</div><div class="row"><span>${s.fire > 0 || s.holes.length || d.repair ? `Fires ${pc(d.fire)}, flooding ${pc(d.flood)}, repairs ${pc(d.repair)}` : 'All parties standing by'}</span></div>
      <div class="row"><button data-k="cf" ${Math.abs(s.list) < 0.02 || this.w.t < s.cfT ? 'disabled' : ''}>Counterflood</button><button data-k="mag" class="${s.magFlooded ? 'on' : ''}">${s.magFlooded ? 'Magazines flooded: guns silent' : 'Flood magazines'}</button><button data-k="dump" ${s.fires.length ? '' : 'disabled'} class="${s.dump ? 'on' : ''}">${s.dump ? 'Dumping ordnance overboard' : 'Dump ordnance'}</button></div>`;
    if (html !== this.sig) { this.sig = html; this.body.innerHTML = html; }
  }
}
