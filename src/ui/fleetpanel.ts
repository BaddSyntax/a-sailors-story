import type { Ship, World } from '../sim/world.ts';
import { command, flagship, order, orderText, spot } from '../sim/command.ts';
import type { OrderKind } from '../sim/command.ts';
import { callSupport } from '../sim/support.ts';
import { recall } from '../sim/air.ts';
import { PLANES } from '../sim/planedefs.ts';
import { clamp, wrap } from '../sim/math.ts';

const SHORT = (id: string) => PLANES[id].name.replace(/^\S+ /, '');
/** Orders to the ships of the group, orders from the flagship, and calls for shore-based aircraft. */
export class FleetPanel {
  el: HTMLElement; w: World; s: Ship; log: (t: string, l: number) => void; /** chosen ship, -1 for all */ pick = -1; plane = ''; load = ''; n = 1; area: { x: number; y: number } | null = null; /** what the next tap on the sea is for */ picking: '' | 'move' | 'hunt' | 'air' = ''; private t = 0; private html = '';
  constructor(w: World, s: Ship, log: (t: string, l: number) => void) {
    this.w = w; this.s = s; this.log = log; this.el = document.createElement('div'); this.el.className = 'airp panel'; this.el.hidden = true; this.el.addEventListener('click', (e) => this.click(e)); this.el.addEventListener('change', (e) => { const q = e.target as HTMLSelectElement; if (q.dataset.k === 'load') this.load = q.value; this.html = ''; this.draw(); });
    const g = w.support.find((q) => q.side === s.side); if (g) this.type(g.type);
  }
  private type(t: string) { this.plane = t; this.load = PLANES[t].loads[0].id; this.n = this.load === 'torp' || this.load === 'bomb' ? 3 : 1; }
  toggle() { this.el.hidden = !this.el.hidden; this.picking = ''; this.html = ''; this.draw(); }
  tick(dt: number) { this.t += dt; if (this.t > 0.5 && !this.el.hidden && !(document.activeElement?.tagName === 'SELECT' && this.el.contains(document.activeElement))) { this.t = 0; this.draw(); } }
  private group() { const g = command(this.w, this.s); return this.pick >= 0 ? g.filter((q) => q.id === this.pick) : g; }
  /** From the air map or a tap on the sea. */
  tapSea(x: number, y: number) { const k = this.picking; if (!k) return false; this.picking = ''; if (k === 'air') this.area = { x, y }; else this.give(k, { x, y }); this.html = ''; this.draw(); return true; }
  openAt(at: { id?: number; x: number; y: number }) { if (at.id !== undefined) { this.s.targetId = at.id; this.area = null; } else this.area = { x: at.x, y: at.y }; this.el.hidden = false; this.html = ''; this.draw(); }
  give(kind: OrderKind, at?: { x: number; y: number }) {
    const g = this.group(), { w, s } = this; if (!g.length) { this.log('No ships under your command', 1); return; }
    g.forEach((q, i) => {
      if (kind === 'station') { const n = g.length, a = n === 1 ? wrap(Math.atan2(q.x - s.x, q.y - s.y) - s.hdg) : ((i + 0.5) / n - 0.5) * 3.8; order(w, q, { kind, ref: s.id, brg: a, dist: (s.cls.year < 1950 ? 1500 : 4000) + (q.cls.full > 9000 ? 400 : 0) }); }
      else if (kind === 'attack') { const c = w.contact(s.side, s.targetId); if (c) order(w, q, { kind, target: s.targetId, x: c.x, y: c.y }); }
      else if (kind === 'hunt' && !at) { const c = w.contact(s.side, s.targetId); if (c) order(w, q, { kind, target: s.targetId, x: c.x, y: c.y }); }
      else order(w, q, { kind, x: (at?.x ?? q.x) + (at ? (i - (g.length - 1) / 2) * 900 : 0), y: at?.y ?? q.y });
    });
    const t = g[0].order; if (t && (kind !== 'attack' || t.kind === 'attack')) this.log(`To ${this.pick >= 0 ? g[0].name : 'the group'}: ${orderText(w, s.side, t)}`, 1); else this.log('Choose a target first: tap an enemy', 1);
  }
  private click(e: Event) {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return; const { w, s } = this, k = b.dataset.k, v = b.dataset.v ?? '';
    if (k === 'close') this.el.hidden = true; else if (k === 'ship') this.pick = +v; else if (k === 'go') { if (this.picking === 'move') this.picking = ''; else this.picking = 'move'; } else if (k === 'hunt') { const c = w.contact(s.side, s.targetId); if (c && w.ships[c.id].cls.maxDepth) this.give('hunt'); else this.picking = this.picking === 'hunt' ? '' : 'hunt'; }
    else if (k === 'ord') this.give(v as OrderKind); else if (k === 'free') { for (const q of this.group()) q.order = null; this.log('Ships may act on their own', 0); } else if (k === 'tight') { const g = this.group(), on = !g.every((q) => q.tight); for (const q of g) q.tight = on; this.log(on ? 'Weapons tight: fire only if attacked' : 'Weapons free', 1); }
    else if (k === 'type') this.type(v); else if (k === 'n') this.n = clamp(this.n + +v, 1, 12); else if (k === 'tgt') { this.area = null; this.picking = ''; } else if (k === 'area') this.picking = this.picking === 'air' ? '' : 'air';
    else if (k === 'send') { const err = callSupport(w, s, this.plane, this.load, this.n, this.area ?? (s.targetId >= 0 ? { id: s.targetId } : {})); if (err) this.log(err, 2); } else if (k === 'recall') { const f = w.flights.find((q) => q.id === +v); if (f) recall(w, f); }
    this.html = ''; this.draw();
  }
  draw() {
    if (this.el.hidden) return; const { w, s } = this, mine = command(w, s), f = flagship(w, s.side), out: string[] = [], km = (x: number, y: number) => `${(Math.hypot(x - s.x, y - s.y) / 1852).toFixed(0)} nm`;
    out.push(`<div class="hd"><b>${w.boss >= 0 ? 'Under orders' : 'Group command'}</b><button data-k="close" aria-label="Close">×</button></div>`);
    if (w.boss >= 0 && f) { const o = s.order; out.push(`<div class="lv">Orders from ${f.name}</div><div>${o ? orderText(w, s.side, o) : 'None yet: act as you think best'}</div>`); if (o) { const p = spot(w, o), left = Math.max(0, o.due - w.t); out.push(`<small>${o.kind === 'withdraw' ? '' : km(p.x, p.y) + ' away. '}${o.done ? 'Being carried out.' : `Expected within ${Math.ceil(left / 60)} min.`} Carried out ${w.duty.done}, disregarded ${w.duty.failed} of 3.</small>`); } }
    else if (!mine.length) out.push('<small>No other ships in your group.</small>');
    if (mine.length) {
      out.push(`<div class="types">${mine.length > 1 ? `<button data-k="ship" data-v="-1" class="${this.pick < 0 ? 'on' : ''}">All ships<small>${mine.length} under your command</small></button>` : ''}${mine.map((q) => `<button data-k="ship" data-v="${q.id}" class="${q.id === this.pick || mine.length === 1 ? 'on' : ''}">${q.name}<small>${q.out ? 'burning wreck' : `${Math.round((100 * q.hp) / q.maxHp)}%, ${km(q.x, q.y)}. ${orderText(w, s.side, q.order)}`}${q.tight ? '. Weapons tight' : ''}</small></button>`).join('')}</div>`);
      const has = s.targetId >= 0; out.push(`<div class="row wrap"><button data-k="ord" data-v="station">Keep station on me</button><button data-k="go" class="${this.picking === 'move' ? 'on' : ''}">${this.picking === 'move' ? 'Tap the sea…' : 'Go to…'}</button><button data-k="ord" data-v="attack" ${has ? '' : 'disabled'}>Attack my target</button><button data-k="hunt" class="${this.picking === 'hunt' ? 'on' : ''}">${this.picking === 'hunt' ? 'Tap the sea…' : 'Hunt submarine'}</button><button data-k="ord" data-v="hold">Hold here</button><button data-k="ord" data-v="withdraw">Withdraw</button><button data-k="free">Act freely</button><button data-k="tight" class="${this.group().length && this.group().every((q) => q.tight) ? 'on' : ''}">Weapons tight</button></div>`);
    }
    const sup = w.support.filter((q) => q.side === s.side); if (sup.length) {
      const t = PLANES[this.plane], g = sup.find((q) => q.type === this.plane)!, c = s.targetId >= 0 ? w.contact(s.side, s.targetId) : undefined, at = this.area ? `Area ${km(this.area.x, this.area.y)} away` : c ? `${c.src === 'visual' ? w.ships[c.id].name : 'Contact'}, ${km(c.x, c.y)}` : 'No target chosen';
      out.push('<div class="lv">Shore-based aircraft</div>', `<div class="types">${sup.map((q) => `<button data-k="type" data-v="${q.type}" class="${q.type === this.plane ? 'on' : ''}">${SHORT(q.type)}<small>${q.ready} ready</small></button>`).join('')}</div>`);
      out.push(`<div class="row"><span>${t.job}</span><select data-k="load" aria-label="Load">${t.loads.map((l) => `<option value="${l.id}"${l.id === this.load ? ' selected' : ''}>${l.label}</option>`).join('')}</select></div><div class="row"><button data-k="n" data-v="-1" aria-label="Fewer">−</button><b>${Math.min(this.n, Math.max(1, g.ready))}</b><button data-k="n" data-v="1" aria-label="More">+</button><button data-k="tgt" class="${this.area || this.picking === 'air' ? '' : 'on'}">Target ship</button><button data-k="area" class="${this.area || this.picking === 'air' ? 'on' : ''}">${this.picking === 'air' ? 'Tap the sea…' : 'Pick area'}</button></div><div class="row"><span>${at}</span><button data-k="send" class="go" ${g.ready ? '' : 'disabled'}>Request</button></div>`);
      const up = w.flights.filter((q) => q.side === s.side && q.base); if (up.length) out.push(`<div class="fl">${up.map((q) => { const ps = w.planes.filter((p) => p.flight === q), eta = ps[0] ? Math.hypot(q.area.x - ps[0].x, q.area.y - ps[0].y) / PLANES[q.type].cruise / 60 : 0; return `<div>${ps.length} × ${SHORT(q.type)}<small>${q.phase === 'out' ? `${Math.max(1, Math.round(eta))} min out` : q.phase === 'attack' ? 'attacking' : q.phase === 'station' ? 'on station' : 'going home'}</small>${q.phase === 'home' ? '' : `<button data-k="recall" data-v="${q.id}">Release</button>`}</div>`; }).join('')}</div>`);
    }
    const h = out.join(''); if (h !== this.html) { this.html = h; const y = this.el.scrollTop; this.el.innerHTML = h; this.el.scrollTop = y; }
  }
}
