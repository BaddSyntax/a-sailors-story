import type { Ship, World } from '../sim/world.ts';
import { wrap } from '../sim/math.ts';
import { PLANES } from '../sim/planedefs.ts';
import type { Role } from '../sim/planedefs.ts';
import { air, deckState, flights, launchStrike, recall, submerge } from '../sim/air.ts';
import { canArm } from '../sim/stores.ts';

/** Launch orders: pick aircraft, load and number, then a target ship or a patch of sea. */
export class AirPanel {
  el: HTMLElement; type = ''; load = ''; n = 4; escort = true; area: { x: number; y: number } | null = null; picking = false; /** show the flight deck (0), the hangar (1) or nothing special */ look: (hangar: boolean) => void = () => {}; map: () => void = () => {}; hangar = false; w: World; s: Ship; log: (t: string, l: number) => void; private t = 0;
  constructor(w: World, s: Ship, log: (t: string, l: number) => void) { this.w = w; this.s = s; this.log = log; this.el = document.createElement('div'); this.el.className = 'airp panel'; this.el.hidden = true; const g = s.air[0]; if (g) this.pick(g.type); this.el.addEventListener('click', (e) => this.click(e)); this.el.addEventListener('change', (e) => { const q = e.target as HTMLSelectElement; if (q.dataset.k === 'load') { this.load = q.value; } this.draw(); }); }
  private pick(t: string) { this.type = t; this.load = PLANES[t].loads[0].id; this.n = PLANES[t].kind === 'helo' ? 1 : this.s.cls.year > 1950 ? 2 : 6; }
  private canEscort() { return PLANES[this.type].loads.find((l) => l.id === this.load)?.role === 'strike' && PLANES[this.type].kind !== 'helo' && this.s.air.some((g) => PLANES[g.type].loads.some((l) => l.role === 'cap')); }
  /** Opened from the map: a job to do somewhere, with the aircraft best placed to do it. */
  order(role: Role, at: { id?: number; x: number; y: number }) {
    const s = this.s, jets = s.cls.year > 1950, worth = (t: string, n: number) => n - (role === 'strike' && PLANES[t].job.includes('ighter') ? 200 : 0), g = s.air.filter((q) => PLANES[q.type].loads.some((l) => l.role === role)).sort((a, b) => worth(b.type, b.ready) - worth(a.type, a.ready))[0]; if (!g) return;
    this.type = g.type; this.load = PLANES[g.type].loads.find((l) => l.role === role)!.id; this.n = Math.max(1, Math.min(g.ready || 1, role === 'strike' ? (jets ? 4 : 9) : role === 'asw' ? (jets ? 1 : 4) : jets ? 1 : 2)); if (at.id !== undefined) { s.targetId = at.id; this.area = null; } else this.area = { x: at.x, y: at.y }; this.picking = false; this.el.hidden = false; this.draw();
  }
  toggle() { this.el.hidden = !this.el.hidden; this.picking = false; this.draw(); }
  tapSea(x: number, y: number) { if (!this.picking) return false; this.area = { x, y }; this.picking = false; this.draw(); return true; }
  private click(e: Event) {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return; const k = b.dataset.k, v = b.dataset.v ?? '', s0 = this.s;
    if (k === 'type') this.pick(v); else if (k === 'n') this.n = Math.max(1, Math.min(18, this.n + +v)); else if (k === 'close') this.el.hidden = true; else if (k === 'area') { this.picking = !this.picking; } else if (k === 'ship') this.area = null; else if (k === 'esc') this.escort = !this.escort; else if (k === 'wind') { const s = this.s; s.waypoint = null; s.helm = null; s.orderHdg = wrap(this.w.weather.dir + Math.PI); s.throttle = 1; const th = document.querySelector('#th') as HTMLInputElement | null; if (th) th.value = '1'; } else if (k === 'auto') this.s.airAuto = !this.s.airAuto;
    else if (k === 'std') { const q = s0.std, jet = s0.cls.year > 1950, step = jet ? 2 : 4; if (v === 'cap') q.cap = (q.cap + step) % (step * 4); else if (v === 'alert') q.alert = (q.alert + step) % (step * 3); else { const z = v as 'aew' | 'asw' | 'scout' | 'tank'; q[z] = !q[z]; } q.next = 0; s0.airAuto = false; } else if (k === 'awind') { s0.std.wind = !s0.std.wind; } else if (k === 'look') { this.hangar = v === '1'; this.look(this.hangar); } else if (k === 'map') this.map();
    else if (k === 'wet') { const f = this.w.flights.find((q) => q.id === +v); if (f) submerge(this.w, f); }
    else if (k === 'recall') { const f = this.w.flights.find((q) => q.id === +v); if (f) recall(this.w, f); }
    else if (k === 'go') { const err = launchStrike(this.w, this.s, this.type, this.load, this.n, this.area ?? (this.s.targetId >= 0 ? { id: this.s.targetId } : {}), this.canEscort() && this.escort ? (this.s.cls.year > 1950 ? 2 : 6) : 0); this.log(err ?? 'Launch order given', err ? 2 : 1); }
    this.draw();
  }
  tick(dt: number) { this.t += dt; if (this.t > 0.5 && !this.el.hidden && !this.el.contains(document.activeElement?.tagName === 'SELECT' ? document.activeElement : null)) { this.t = 0; this.draw(); } }
  /** Standing orders, kept until changed. */
  private standing() {
    const s = this.s, q = s.std, has = (f: (t: (typeof PLANES)[string]) => boolean) => s.air.some((g) => f(PLANES[g.type])), role = (r: Role) => has((t) => t.loads.some((l) => l.role === r)), b = (v: string, n: string, on: boolean) => `<button data-k="std" data-v="${v}" class="${on ? 'on' : ''}">${n}</button>`;
    const o = [role('cap') ? b('cap', `CAP: ${q.cap || 'off'}`, q.cap > 0) : '', role('cap') && s.deck && !s.deck.spec.small ? b('alert', `Ready 5: ${q.alert || 'off'}`, q.alert > 0) : '', has((t) => t.job === 'Airborne early warning') ? b('aew', 'AEW', q.aew) : '', has((t) => t.job !== 'Airborne early warning' && t.loads.some((l) => l.role === 'scout')) ? b('scout', 'Search', q.scout) : '', role('tanker') ? b('tank', 'Tanker', q.tank) : '', role('asw') ? b('asw', 'Anti-submarine', q.asw) : ''].filter(Boolean);
    return `<div class="row wrap"><span>Keep up</span>${o.join('')}</div><div class="row wrap">${s.deck && !s.deck.spec.small ? `<button data-k="awind" class="${q.wind ? 'on' : ''}" title="Turn into the wind by itself for launches and landings">Auto wind</button>` + '<button data-k="look" data-v="0">Flight deck</button><button data-k="look" data-v="1">Hangar</button>' : ''}<button data-k="map">Air map</button></div>`;
  }
  draw() {
    if (this.el.hidden) return; const { w, s } = this, t = PLANES[this.type], hold = deckState(w, s, t), c = s.targetId >= 0 ? w.contact(s.side, s.targetId) : undefined, tgt = this.area ? `Area ${(Math.hypot(this.area.x - s.x, this.area.y - s.y) / 1000).toFixed(0)} km away` : c ? `${c.src === 'visual' ? w.ships[c.id].name : 'Contact'}, ${(Math.hypot(c.x - s.x, c.y - s.y) / 1000).toFixed(0)} km` : 'No target chosen';
    this.el.innerHTML = `<div class="hd"><b>Air operations</b><button data-k="auto" class="${s.airAuto ? 'on' : ''}">${s.airAuto ? 'Air officer: auto' : 'Air officer: manual'}</button><button data-k="close" aria-label="Close">×</button></div>
      <div class="types">${s.air.map((g) => `<button data-k="type" data-v="${g.type}" class="${g.type === this.type ? 'on' : ''}">${PLANES[g.type].name.replace(/^\S+ /, '')}<small>${g.ready} ready${g.turn.length ? `, ${g.turn.length} rearming` : ''}</small></button>`).join('')}</div>
      <div class="row"><span>${t.job}</span><select data-k="load" aria-label="Load">${t.loads.map((l) => { const a = canArm(s, t, l); return `<option value="${l.id}"${l.id === this.load ? ' selected' : ''}>${l.label}${a.n < 1 ? ' (none left)' : a.n < 40 && l.stores.length ? ` (for ${a.n})` : ''}</option>`; }).join('')}</select></div>
      <div class="row"><button data-k="n" data-v="-1" aria-label="Fewer">−</button><b>${this.n}</b><button data-k="n" data-v="1" aria-label="More">+</button><button data-k="ship" class="${this.area || this.picking ? '' : 'on'}">Target ship</button><button data-k="area" class="${this.area || this.picking ? 'on' : ''}">${this.picking ? 'Tap the sea…' : 'Pick area'}</button></div>
      <div class="row"><span>${tgt}</span>${this.canEscort() ? `<button data-k="esc" class="${this.escort ? 'on' : ''}" aria-pressed="${this.escort}">Escort</button>` : ''}<button data-k="go" class="go" ${air(s, this.type)?.ready ? '' : 'disabled'}>Launch</button></div>${hold ? `<div class="row"><span class="hold">${hold}</span>${hold.startsWith('Needs') ? '<button data-k="wind">Into the wind</button>' : ''}</div>` : ''}
      ${this.standing()}
      <div class="fl">${flights(w, s).map((f) => { const n = w.planes.filter((p) => p.flight === f).length; return `<div>${n + f.left} × ${PLANES[f.type].name.replace(/^\S+ /, '')}<small>${f.left ? (w.t < f.t0 + (f.prep ?? 0) ? 'briefing and arming' : `${f.left} on deck`) : f.phase === 'form' ? 'forming up' : f.phase === 'out' ? 'outbound' : f.phase === 'attack' ? 'attacking' : f.phase === 'station' ? 'on station' : 'returning'}</small>${f.phase === 'home' ? '' : `<button data-k="recall" data-v="${f.id}">Recall</button>${PLANES[f.type].dives && n ? `<button data-k="wet" data-v="${f.id}">${f.deep === undefined ? 'Go under water' : 'Come up'}</button>` : ''}`}</div>`; }).join('') || '<small>No aircraft up</small>'}</div>`;
  }
}
