import { nukesLeft } from '../sim/nuclear.ts';
import type { Ship } from '../sim/world.ts';
import { burn, plant, reach, storeName } from '../sim/stores.ts';
import { WEAPONS } from '../sim/weapons.ts';
import { KTS, clamp } from '../sim/math.ts';

/** What is left in the bunkers and magazines. */
export class StoresPanel {
  el: HTMLElement; s: Ship; private t = 1; private sig = ''; private body: HTMLElement;
  constructor(s: Ship) { this.s = s; const e = (this.el = document.createElement('div')); e.className = 'airp dcp panel'; e.hidden = true; e.innerHTML = '<div class="hd"><b>Fuel and ammunition</b><button aria-label="Close">×</button></div><div class="dcb"></div>'; this.body = e.querySelector('.dcb')!; e.querySelector('button')!.addEventListener('click', () => (e.hidden = true)); }
  toggle() { this.el.hidden = !this.el.hidden; this.t = 1; this.tick(0); }
  tick(dt: number) {
    this.t += dt; if (this.t < 0.5 || this.el.hidden) return; this.t = 0; const s = this.s, p = plant(s.cls), n0 = (v: number) => (v >= 100 ? Math.round(v).toLocaleString('en-US') : v.toFixed(v < 10 ? 1 : 0)), out: string[] = [];
    const bar = (n: string, v: number, t: string) => `<div class="b"><span>${n}</span><i><u style="width:${clamp(v * 100, 0, 100)}%;background:${v > 0.5 ? '#6fbf7a' : v > 0.2 ? '#dba63f' : '#d9584a'}"></u></i><em>${t}</em></div>`;
    out.push('<div class="lv">Ship\'s fuel</div>'); if (p.kind === 'nuclear') out.push('<small>Reactor plant: no limit from fuel at any speed.</small>');
    else { const b = burn(s), r = reach(s); out.push(bar('Bunkers', s.fuel / p.bunkers, `${n0(s.fuel)} t`), `<small>${p.kind[0].toUpperCase() + p.kind.slice(1)} plant burning ${n0(b)} t an hour at ${Math.abs(s.spd / KTS).toFixed(0)} kts. ${Number.isFinite(r) && r > 1 ? `${n0(r)} nm left at this speed.` : ''}</small>`); }
    out.push('<div class="lv">Magazines</div>'); s.cls.batteries.forEach((d, i) => { const hot = nukesLeft(s, i); const w = WEAPONS[s.cls.mounts[d.mounts[0]].w], full = d.mounts.reduce((a, m) => a + (s.cls.mounts[m].rounds ?? WEAPONS[s.cls.mounts[m].w].rounds), 0), left = d.mounts.reduce((a, m) => a + s.mounts[m].ammo, 0); out.push(bar(`${d.label}${d.side ? (d.side === 'P' ? ' port' : ' stbd') : ''}`, left / full, w.kind === 'gun' && w.rof > 300 ? `${(left / 1000).toFixed(1)}k` : hot && hot < left ? `${n0(left)}, ${hot} nuclear` : `${n0(left)}`)); });
    const v = s.avn; if (v) { out.push('<div class="lv">Aviation</div>', bar(s.cls.year < 1950 ? 'Avgas' : 'Jet fuel', v.gas / v.gasMax, `${n0(v.gas)} t`)); for (const [k, m] of Object.entries(v.ordMax)) out.push(bar(storeName(k), (v.ord[k] ?? 0) / m, `${v.ord[k] ?? 0}`)); }
    const h = out.join(''); if (h !== this.sig) { this.sig = h; this.body.innerHTML = h; }
  }
}
