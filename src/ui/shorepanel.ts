import type { Ship, World } from '../sim/world.ts';
import type { Means, Site, Work } from '../sim/ashore.ts';
import { POSTS, WORKS, callAir, callFire, callMissile, coming, garrison, groundText, helpAt, meansOf, sendTroops, stopFire, strength } from '../sim/ashore.ts';
import { clearOf } from '../sim/landing.ts';

const nm = (d: number) => `${(d / 1852).toFixed(1)} nm`;
/** The fight for the island: how it goes, what can be sent, and what can be called down on the place last tapped. */
export class ShorePanel {
  el: HTMLElement; at: { x: number; y: number } | null = null; private w: World; private s: Ship; private log: (t: string, l: number) => void; /** move the view there */ look: (x: number, y: number) => void = () => {}; private html = ''; private t = 0; private n = 4; private means: Means[] = [];
  constructor(w: World, s: Ship, log: (t: string, l: number) => void) { this.w = w; this.s = s; this.log = log; this.el = document.createElement('div'); this.el.className = 'airp shore panel'; this.el.hidden = true; this.el.addEventListener('click', (e) => this.click(e)); }
  toggle() { this.el.hidden = !this.el.hidden; this.draw(); }
  tick(dt: number) { this.t += dt; if (this.t > 0.5 && !this.el.hidden) { this.t = 0; this.draw(); } }
  /** The enemy position at a place, if there is one. */
  private site(): Site | null { const g = this.w.ground!, p = this.at; if (!p) return null; let b: Site | null = null, d = 60; for (const s of g.sites) { const e = Math.hypot(s.x - p.x, s.y - p.y); if (e < d) { d = e; b = s; } } return b; }
  /** Or a fuel tank, a hangar and so on. */
  private work(x: number, y: number, d: number): Work | null { let b: Work | null = null; for (const k of this.w.ground!.works ?? []) { const e = Math.hypot(k.x - x, k.y - y) - WORKS[k.kind].r + (k.hp > 0 ? 0 : 15); if (e < d) { d = e; b = k; } } return b; }
  /** A tap on the island. `mpp` sets how near counts as on it. */
  tap(x: number, y: number, mpp: number) {
    const g = this.w.ground!, reach = Math.max(45, mpp * 26); let b: Site | null = null, d = reach; for (const s of g.sites) { const e = Math.hypot(s.x - x, s.y - y) + (s.men > 0 ? 0 : reach * 0.5); if (e < d) { d = e; b = s; } } const k = this.work(x, y, Math.min(d, reach * 0.6)); if (!b && !k && clearOf(g.zone, x, y) > 0) return false; this.at = k ? { x: k.x, y: k.y } : b ? { x: b.x, y: b.y } : { x, y }; this.html = ''; return true;
  }
  private click(e: Event) {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return; const { w, s } = this, g = w.ground!, k = b.dataset.k, v = +(b.dataset.v ?? 0), p = this.at; let no: string | null = null;
    if (k === 'close') this.el.hidden = true; else if (k === 'n') this.n = Math.max(1, Math.min(12, this.n + v)); else if (k === 'halt') { g.halt = !g.halt; this.log(g.halt ? 'To the troops: hold at the assault position' : 'To the troops: attack when ready', 1); } else if (k === 'goal') { const q = g.goals[g.cur]; this.at = { x: q.x, y: q.y }; this.look(q.x, q.y); } else if (k === 'men') { const q = g.squads[0]; if (q) this.look(q.x, q.y); }
    else if (k === 'help' && p) { const h = helpAt(w, s.side, p.x, p.y)[v]; if (h) no = h.kind === 'guns' ? callFire(w, h.ship, p.x, p.y, h.type) : h.kind === 'msl' ? callMissile(w, h.ship, p.x, p.y, h.type) : callAir(w, h.ship, h.type, 2, p.x, p.y); } else if (k === 'stop') stopFire(w, w.ships[v]); else if (k === 'send' && p) { const m = this.means[v]; if (m) no = sendTroops(w, m, this.n, p.x, p.y); }
    if (no) this.log(no, 2); this.html = ''; this.draw();
  }
  draw() {
    if (this.el.hidden) return; const { w, s } = this, g = w.ground!, out: string[] = [], p = this.at, q = this.site(), wk = p ? this.work(p.x, p.y, 12) : null, goal = g.goals[g.cur], dis = (no: string | null) => (no ? ' disabled' : '');
    out.push(`<div class="hd"><b>${g.zone.name}</b><button data-k="close" aria-label="Close">×</button></div><div>${groundText(w, g)}</div><small>${Math.round(strength(g))} ashore, ${Math.round(coming(w, g))} still to come. Lost: ${Math.round(g.lost[0] + w.drowned[g.side])}. Garrison: ${Math.round(garrison(g))} left.</small>`);
    if (g.phase !== 'won') out.push(`<div class="row wrap"><button data-k="goal">Show ${goal.name}</button>${g.squads.length ? '<button data-k="men">Show troops</button>' : ''}<button data-k="halt" class="${g.halt ? 'on' : ''}">${g.halt ? 'Holding: attack' : 'Hold the attack'}</button></div>`);
    for (const m of g.missions) out.push(`<div class="row"><span>${w.ships[m.ship].name}: ${m.fired} of ${m.rounds} rounds</span><button data-k="stop" data-v="${m.ship}">Check fire</button></div>`);
    if (!p) out.push('<small>Tap a place on the island to call fire on it or land troops there.</small>'); else {
      out.push(`<div class="lv">${wk ? `${WORKS[wk.kind].name}, ${wk.hp <= 0 ? 'destroyed' : wk.hp < wk.hp0 ? 'damaged' : 'intact'}` : q ? `${POSTS[q.kind].name}${q.men > 0 ? `, ${Math.round(q.men)} men${q.supp > 0.4 ? ', heads down' : ''}` : ', silenced'}` : clearOf(g.zone, p.x, p.y) < 0 ? 'Open ground' : 'Shore'}, ${nm(Math.hypot(p.x - s.x, p.y - s.y))} away</div>`);
      const help = helpAt(w, s.side, p.x, p.y).slice(0, 10); if (help.length) out.push(`<div class="lv">Fire support here</div><div class="types">${help.map((h, i) => `<button data-k="help" data-v="${i}"${dis(h.no)}>${h.kind === 'guns' ? h.label : `2 × ${h.label.replace(/^\S+ /, '')}`}<small>${h.ship.name}. ${h.no ?? (h.kind === 'guns' ? `${h.ready} rounds` : `${h.ready} ready`)}</small></button>`).join('')}</div>`);
      this.means = meansOf(w, s.side); if (this.means.length && g.phase !== 'won') out.push(`<div class="lv">Land troops here</div>${this.means.some((m) => m.air) ? `<div class="row"><span>Aircraft in a wave</span><button data-k="n" data-v="-1" aria-label="Fewer">−</button><b>${this.n}</b><button data-k="n" data-v="1" aria-label="More">+</button></div>` : ''}<div class="types">${this.means.map((m, i) => `<button data-k="send" data-v="${i}"${dis(m.no)}>${m.label}<small>${m.ship.name}. ${m.no ?? `${m.ready} ready, ${m.men} men each`}</small></button>`).join('')}</div>${this.means.some((m) => !m.air) ? '<small>Craft go to the beach nearest this place.</small>' : ''}`);
    }
    const h = out.join(''); if (h !== this.html) { this.html = h; const y = this.el.scrollTop; this.el.innerHTML = h; this.el.scrollTop = y; }
  }
}
