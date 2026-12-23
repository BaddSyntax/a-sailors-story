import type { Ship, World } from '../sim/world.ts';
import { counterflood, dcShares } from '../sim/damage.ts';
import { hullAt } from '../sim/shipdef.ts';
import { clamp } from '../sim/math.ts';

const JOBS: [Ship['dc'], string][] = [['auto', 'Auto'], ['fire', 'Fires'], ['flood', 'Flooding'], ['repair', 'Repairs']];
/** Damage-control plot: the ship from above with water, fire and broken mounts, and where the repair parties go. */
export class DamagePanel {
  el: HTMLElement; w: World; s: Ship; private cv: HTMLCanvasElement; private body: HTMLElement; private t = 1; private sig = '';
  constructor(w: World, s: Ship) {
    this.w = w; this.s = s; this.el = document.createElement('div'); this.el.className = 'airp dcp panel'; this.el.hidden = true;
    this.el.innerHTML = '<div class="hd"><b>Damage control</b><button data-k="close" aria-label="Close">×</button></div><canvas width="560" height="150"></canvas><div class="dcb"></div>'; this.cv = this.el.querySelector('canvas')!; this.body = this.el.querySelector('.dcb')!;
    this.el.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest('button'); if (!b) return; const k = b.dataset.k, v = b.dataset.v; if (k === 'close') this.el.hidden = true; else if (k === 'dc') s.dc = v as Ship['dc']; else if (k === 'cf') counterflood(w, s); else if (k === 'mag') s.magFlooded = !s.magFlooded; this.draw(); });
  }
  toggle() { this.el.hidden = !this.el.hidden; this.draw(); }
  tick(dt: number) { this.t += dt; if (this.t > 0.4 && !this.el.hidden) { this.t = 0; this.draw(); } }
  draw() {
    if (this.el.hidden) return; const { s, cv } = this, g = cv.getContext('2d')!, c = s.cls, W = cv.width, H = cv.height, k = Math.min((W - 24) / c.L, (H - 34) / c.B), X = (x: number) => W / 2 + x * k, Y = (y: number) => 62 - y * k; g.clearRect(0, 0, W, H);
    const path = new Path2D(); for (let i = 0; i <= 40; i++) { const x = (i / 40 - 0.5) * c.L, hb = Math.max(hullAt(c, x).hb, c.maxDepth ? c.B * 0.5 * Math.sqrt(1 - Math.pow(Math.abs(x) / (c.L * 0.502), 3)) : 0); i ? path.lineTo(X(x), Y(hb)) : path.moveTo(X(x), Y(hb)); } for (let i = 40; i >= 0; i--) { const x = (i / 40 - 0.5) * c.L, hb = Math.max(hullAt(c, x).hb, c.maxDepth ? c.B * 0.5 * Math.sqrt(1 - Math.pow(Math.abs(x) / (c.L * 0.502), 3)) : 0); path.lineTo(X(x), Y(-hb)); } path.closePath();
    g.fillStyle = '#1c2b33'; g.fill(path); g.save(); g.clip(path); for (let i = 0; i < 10; i++) { const f = s.flood[i]; if (f > 0.005) { g.fillStyle = `rgba(70,150,215,${0.25 + 0.7 * f})`; g.fillRect(X((i / 10 - 0.5) * c.L), 0, (c.L / 10) * k + 1, H); } g.fillStyle = 'rgba(210,225,230,.16)'; g.fillRect(X((i / 10 - 0.5) * c.L), 0, 1, H); }
    if (s.fire > 0.1) { const r = g.createRadialGradient(W / 2, 62, 2, W / 2, 62, 40 + s.fire * 26); r.addColorStop(0, `rgba(240,120,40,${clamp(0.3 + s.fire * 0.1, 0, 0.9)})`); r.addColorStop(1, 'rgba(240,90,30,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); } g.restore(); g.strokeStyle = '#a9bcc4'; g.lineWidth = 1.5; g.stroke(path);
    for (const h of s.holes) { const hb = hullAt(c, h.x).hb; g.fillStyle = '#7cc4f2'; g.beginPath(); g.arc(X(h.x), Y(h.side * hb), 3 + clamp(h.rate * 300, 0, 6), 0, 7); g.fill(); }
    c.mounts.forEach((m, i) => { const st = s.mounts[i]; g.fillStyle = st.hp > 0 ? '#7fd08a' : st.hp > -0.6 ? '#e8b04a' : '#e25b4d'; const r = clamp(c.B * k * 0.07, 2.5, 6); g.beginPath(); g.arc(X(m.x), Y(m.y), r, 0, 7); g.fill(); });
    g.fillStyle = '#c8d6dc'; g.font = '13px system-ui, sans-serif'; g.textAlign = 'left'; g.fillText('Stern', 6, H - 8); g.textAlign = 'right'; g.fillText('Bow', W - 6, H - 8); g.textAlign = 'center'; g.fillText(`List ${Math.abs((s.list * 57.3)).toFixed(0)}° ${s.list > 0.01 ? 'port' : s.list < -0.01 ? 'starboard' : ''}`, W / 2, H - 8);
    const d = dcShares(s), sum = d.fire + d.flood + d.repair || 1, pc = (v: number) => `${Math.round((100 * v) / sum)}%`, bar = (n: string, v: number, t: string) => `<div class="b"><span>${n}</span><i><u style="width:${clamp(v * 100, 0, 100)}%;background:${v > 0.66 ? '#6fbf7a' : v > 0.33 ? '#dba63f' : '#d9584a'}"></u></i><em>${t}</em></div>`, fl = s.flood.reduce((a, b) => a + b, 0) / 10;
    const html = `${bar('Hull', s.hp / s.maxHp, `${Math.max(0, Math.round((100 * s.hp) / s.maxHp))}%`)}${bar('Buoyancy', 1 - fl / (c.type === 'SS' ? 0.3 : 0.5), `${(fl * 100).toFixed(0)}% flooded`)}${bar('Engines', s.engine, `${Math.round(s.engine * 100)}%`)}${bar('Steering', s.steering, `${Math.round(s.steering * 100)}%`)}${bar('Fire control', s.director, `${Math.round(s.director * 100)}%`)}${bar('Fire', 1 - s.fire / 8, s.fire < 0.1 ? 'none' : s.fire > 5 ? 'near magazines' : s.fire > 3 ? 'major' : 'burning')}
      <div class="row"><span>Repair parties</span>${JOBS.map(([id, n]) => `<button data-k="dc" data-v="${id}" class="${s.dc === id ? 'on' : ''}">${n}</button>`).join('')}</div><div class="row"><span>${s.fire > 0 || s.holes.length || d.repair ? `Fires ${pc(d.fire)}, flooding ${pc(d.flood)}, repairs ${pc(d.repair)}` : 'All parties standing by'}</span></div>
      <div class="row"><button data-k="cf" ${Math.abs(s.list) < 0.02 ? 'disabled' : ''}>Counterflood</button><button data-k="mag" class="${s.magFlooded ? 'on' : ''}">${s.magFlooded ? 'Magazines flooded: guns silent' : 'Flood magazines'}</button></div>`;
    if (html !== this.sig) { this.sig = html; this.body.innerHTML = html; }
  }
}
