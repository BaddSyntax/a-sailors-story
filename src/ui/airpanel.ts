import type { Ship, World } from '../sim/world.ts';
import { wrap } from '../sim/math.ts';
import { PLANES } from '../sim/planedefs.ts';
import { air, deckState, flights, launchStrike, recall } from '../sim/air.ts';

/** Launch orders: pick aircraft, load and number, then a target ship or a patch of sea. */
export class AirPanel {
  el: HTMLElement; type = ''; load = ''; n = 4; escort = true; area: { x: number; y: number } | null = null; picking = false; w: World; s: Ship; log: (t: string, l: number) => void; private t = 0;
  constructor(w: World, s: Ship, log: (t: string, l: number) => void) { this.w = w; this.s = s; this.log = log; this.el = document.createElement('div'); this.el.className = 'airp panel'; this.el.hidden = true; const g = s.air[0]; if (g) this.pick(g.type); this.el.addEventListener('click', (e) => this.click(e)); this.el.addEventListener('change', (e) => { const q = e.target as HTMLSelectElement; if (q.dataset.k === 'load') { this.load = q.value; } this.draw(); }); }
  private pick(t: string) { this.type = t; this.load = PLANES[t].loads[0].id; this.n = PLANES[t].kind === 'helo' ? 1 : this.s.cls.year > 1950 ? 2 : 6; }
  private canEscort() { return PLANES[this.type].loads.find((l) => l.id === this.load)?.role === 'strike' && PLANES[this.type].kind !== 'helo' && this.s.air.some((g) => PLANES[g.type].loads.some((l) => l.role === 'cap')); }
  toggle() { this.el.hidden = !this.el.hidden; this.picking = false; this.draw(); }
  tapSea(x: number, y: number) { if (!this.picking) return false; this.area = { x, y }; this.picking = false; this.draw(); return true; }
  private click(e: Event) {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return; const k = b.dataset.k, v = b.dataset.v ?? '';
    if (k === 'type') this.pick(v); else if (k === 'n') this.n = Math.max(1, Math.min(18, this.n + +v)); else if (k === 'close') this.el.hidden = true; else if (k === 'area') { this.picking = !this.picking; } else if (k === 'ship') this.area = null; else if (k === 'esc') this.escort = !this.escort; else if (k === 'wind') { const s = this.s; s.waypoint = null; s.helm = null; s.orderHdg = wrap(this.w.weather.dir + Math.PI); s.throttle = 1; const th = document.querySelector('#th') as HTMLInputElement | null; if (th) th.value = '1'; } else if (k === 'auto') this.s.airAuto = !this.s.airAuto;
    else if (k === 'recall') { const f = this.w.flights.find((q) => q.id === +v); if (f) recall(this.w, f); }
    else if (k === 'go') { const err = launchStrike(this.w, this.s, this.type, this.load, this.n, this.area ?? (this.s.targetId >= 0 ? { id: this.s.targetId } : {}), this.canEscort() && this.escort ? (this.s.cls.year > 1950 ? 2 : 6) : 0); this.log(err ?? 'Launch order given', err ? 2 : 1); }
    this.draw();
  }
  tick(dt: number) { this.t += dt; if (this.t > 0.5 && !this.el.hidden && !this.el.contains(document.activeElement?.tagName === 'SELECT' ? document.activeElement : null)) { this.t = 0; this.draw(); } }
  draw() {
    if (this.el.hidden) return; const { w, s } = this, t = PLANES[this.type], hold = deckState(w, s, t), c = s.targetId >= 0 ? w.contact(s.side, s.targetId) : undefined, tgt = this.area ? `Area ${(Math.hypot(this.area.x - s.x, this.area.y - s.y) / 1000).toFixed(0)} km away` : c ? `${c.src === 'visual' ? w.ships[c.id].name : 'Contact'}, ${(Math.hypot(c.x - s.x, c.y - s.y) / 1000).toFixed(0)} km` : 'No target chosen';
    this.el.innerHTML = `<div class="hd"><b>Air operations</b><button data-k="auto" class="${s.airAuto ? 'on' : ''}">${s.airAuto ? 'Air officer: auto' : 'Air officer: manual'}</button><button data-k="close" aria-label="Close">×</button></div>
      <div class="types">${s.air.map((g) => `<button data-k="type" data-v="${g.type}" class="${g.type === this.type ? 'on' : ''}">${PLANES[g.type].name.replace(/^\S+ /, '')}<small>${g.ready} ready${g.turn.length ? `, ${g.turn.length} rearming` : ''}</small></button>`).join('')}</div>
      <div class="row"><span>${t.job}</span><select data-k="load" aria-label="Load">${t.loads.map((l) => `<option value="${l.id}"${l.id === this.load ? ' selected' : ''}>${l.label}</option>`).join('')}</select></div>
      <div class="row"><button data-k="n" data-v="-1" aria-label="Fewer">−</button><b>${this.n}</b><button data-k="n" data-v="1" aria-label="More">+</button><button data-k="ship" class="${this.area || this.picking ? '' : 'on'}">Target ship</button><button data-k="area" class="${this.area || this.picking ? 'on' : ''}">${this.picking ? 'Tap the sea…' : 'Pick area'}</button></div>
      <div class="row"><span>${tgt}</span>${this.canEscort() ? `<button data-k="esc" class="${this.escort ? 'on' : ''}" aria-pressed="${this.escort}">Escort</button>` : ''}<button data-k="go" class="go" ${air(s, this.type)?.ready ? '' : 'disabled'}>Launch</button></div>${hold ? `<div class="row"><span class="hold">${hold}</span>${hold.startsWith('Needs') ? '<button data-k="wind">Into the wind</button>' : ''}</div>` : ''}
      <div class="fl">${flights(w, s).map((f) => { const n = w.planes.filter((p) => p.flight === f).length; return `<div>${n + f.left} × ${PLANES[f.type].name.replace(/^\S+ /, '')}<small>${f.left ? `${f.left} on deck` : f.phase === 'form' ? 'forming up' : f.phase === 'out' ? 'outbound' : f.phase === 'attack' ? 'attacking' : f.phase === 'station' ? 'on station' : 'returning'}</small>${f.phase === 'home' ? '' : `<button data-k="recall" data-v="${f.id}">Recall</button>`}</div>`; }).join('') || '<small>No aircraft up</small>'}</div>`;
  }
}
