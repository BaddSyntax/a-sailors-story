import type { Ship, World } from '../sim/world.ts';
import { clamp, DEG, KTS } from '../sim/math.ts';

/** One position of the engine telegraph: what the bridge calls it, a short label, and the speed it asks for. */
export interface Bell { name: string; short: string; kts: number }
/** American bridges order thirds of a fixed standard speed of about 15 knots, then full and flank; most others dead slow, slow, half, full, and full power. From the fastest ahead to the fastest astern. */
export function bells(nation: string, top: number): Bell[] {
  const std = Math.min(15, top * 0.6), mid = std + (top - std) * 0.5, a = (name: string, short: string, kts: number): Bell => ({ name, short, kts });
  return nation === 'USA' ? [a('Ahead flank', 'Flank', top), a('Ahead full', 'Full', mid), a('Ahead standard', 'Std', std), a('Ahead two-thirds', '2/3', (std * 2) / 3), a('Ahead one-third', '1/3', std / 3), a('All stop', 'Stop', 0), a('Back one-third', 'B 1/3', -top * 0.1), a('Back two-thirds', 'B 2/3', -top * 0.2), a('Back full', 'B full', -top * 0.3), a('Back emergency', 'B emer', -top * 0.35)]
    : [a('Full power ahead', 'Power', top), a('Full ahead', 'Full', mid), a('Half ahead', 'Half', std), a('Slow ahead', 'Slow', std * 0.6), a('Dead slow ahead', 'Dead', std * 0.3), a('Stop', 'Stop', 0), a('Slow astern', 'Slow', -top * 0.12), a('Half astern', 'Half', -top * 0.22), a('Full astern', 'Full', -top * 0.35)];
}
/** The order nearest to a speed; anything but a standstill is never called stop. */
export function bellFor(list: Bell[], kts: number): number { let b = -1; list.forEach((q, i) => { if ((q.kts === 0) !== Math.abs(kts) < 0.2) return; if (b < 0 || Math.abs(q.kts - kts) < Math.abs(list[b].kts - kts)) b = i; }); return b; }

const deg3 = (r: number) => String(Math.round((((r / DEG) % 360) + 360) % 360) % 360).padStart(3, '0');
const rose = () => { let s = ''; for (let i = 0; i < 36; i++) { const a = i * 10 * DEG, r = i % 9 ? (i % 3 ? 52 : 49) : 47; s += `<line x1="${(Math.sin(a) * 55).toFixed(1)}" y1="${(-Math.cos(a) * 55).toFixed(1)}" x2="${(Math.sin(a) * r).toFixed(1)}" y2="${(-Math.cos(a) * r).toFixed(1)}"/>`; } return s; };
export const HELM = (sub: boolean) => `<div class="bl panel">
  <div class="col eng"><span id="thl" title="Engine order"></span><div id="th" role="slider" tabindex="0" aria-label="Engine order" aria-orientation="vertical"></div><div class="rev"><button id="slo" aria-label="One knot slower">−</button><button id="fas" aria-label="One knot faster">+</button></div></div>
  ${sub ? '<div class="col"><span id="dl">Depth</span><input id="dep" class="v" type="range" min="-200" max="0" step="10" aria-label="Ordered depth"></div>' : ''}
  <div class="col helm"><span id="rl">Rudder</span><svg id="cmp" viewBox="-62 -62 124 124" role="slider" tabindex="0" aria-label="Compass: tap a heading to steer it"><circle class="face" r="58"/><g class="tick">${rose()}</g>${(['N', 'E', 'S', 'W'] as const).map((t, i) => `<text x="${[0, 38, 0, -38][i]}" y="${[-36, 4.5, 45, 4.5][i]}" class="${t === 'N' ? 'n' : ''}">${t}</text>`).join('')}<path class="bug" d="M0-46l-5.5-11h11z"/><path class="hull" d="M0-30C5-20 6-10 6 4L5 24H-5L-6 4C-6-10-5-20 0-30Z"/></svg>
  <input id="ru" type="range" min="-1" max="1" step="0.1" value="0" aria-label="Rudder"><div><button id="mid" title="Hold this heading">Steady</button><button id="ctr" title="Centre the view on your ship">Centre</button></div></div></div>`;

/** Engine telegraph, compass and rudder of the ship under command. */
export class HelmPanel {
  private s: Ship; private w: World; private list: Bell[] = []; private top = 0; private el: HTMLElement; private at = -2;
  constructor(root: HTMLElement, w: World, s: Ship) {
    this.w = w; this.s = s; this.el = root; const th = this.q('#th'), cmp = this.q('#cmp'), ru = this.q('#ru') as HTMLInputElement;
    const bell = (e: PointerEvent) => { const r = th.getBoundingClientRect(); this.ring(clamp(Math.floor(((e.clientY - r.top) / r.height) * this.list.length), 0, this.list.length - 1)); };
    const course = (e: PointerEvent) => { const r = cmp.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; if (Math.hypot(x, y) > r.width * 0.06) this.steer(Math.atan2(x, -y)); };
    for (const [el, f] of [[th, bell], [cmp, course]] as [HTMLElement, (e: PointerEvent) => void][]) { el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); f(e); e.preventDefault(); }); el.addEventListener('pointermove', (e) => { if (el.hasPointerCapture(e.pointerId)) f(e); }); }
    th.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { this.notch(e.key === 'ArrowUp' ? 1 : -1); e.preventDefault(); e.stopPropagation(); } });
    cmp.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { this.steer((this.s.orderHdg ?? this.s.hdg) + (e.key === 'ArrowRight' ? 5 : -5) * DEG); e.preventDefault(); e.stopPropagation(); } });
    ru.addEventListener('input', () => { s.waypoint = null; s.orderHdg = null; s.helm = +ru.value; });
    this.q('#slo').addEventListener('click', () => this.knots(-1)); this.q('#fas').addEventListener('click', () => this.knots(1)); this.tick();
  }
  private q(sel: string) { return this.el.querySelector(sel) as HTMLElement; }
  /** Rings the telegraph to position `i`, counted from the fastest ahead. */
  ring(i: number) { this.s.throttle = this.list[i].kts / this.top; this.tick(); }
  /** One order faster (1) or slower (-1). */
  notch(d: number) { const k = this.s.throttle * this.top, l = this.list; const i = d > 0 ? l.filter((b) => b.kts > k + 0.15).length - 1 : l.findIndex((b) => b.kts < k - 0.15); if (i >= 0) this.ring(i); }
  /** Turns for one knot more or less. */
  knots(d: number) { this.s.throttle = clamp(Math.round(this.s.throttle * this.top + d), Math.ceil(-0.35 * this.top), this.top) / this.top; this.tick(); }
  steer(h: number) { const s = this.s; s.waypoint = null; s.helm = null; s.orderHdg = ((h % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); (this.q('#ru') as HTMLInputElement).value = '0'; this.tick(); }
  tick() {
    const s = this.s, top = this.w.maxSpeed(s) / KTS; if (Math.abs(top - this.top) > 0.7) { this.top = top; this.list = bells(s.cls.nation, top); this.at = -2; const stop = this.list.findIndex((b) => b.kts === 0); this.q('#th').replaceChildren(...this.list.map((b, i) => { const d = document.createElement('i'); d.textContent = b.short; d.title = `${b.name}, ${Math.abs(b.kts).toFixed(0)} knots`; d.className = i === stop ? 'stop' : i > stop ? 'back' : ''; return d; })); }
    const k = s.throttle * this.top, i = bellFor(this.list, k), th = this.q('#th'); if (i !== this.at) { this.at = i; [...th.children].forEach((e, j) => e.classList.toggle('on', j === i)); th.setAttribute('aria-valuetext', this.list[i]?.name ?? ''); }
    const set = (id: string, t: string) => { const e = this.q(id); if (e.textContent !== t) e.textContent = t; }; set('#thl', Math.abs(k) < 0.2 ? 'Stop' : `${Math.abs(k).toFixed(0)} kts${k < 0 ? ' astern' : ''}`);
    const rd = s.helm ?? (s.orderHdg !== null ? null : 0); set('#rl', rd === null ? (s.waypoint ? 'To waypoint' : `Steer ${deg3(s.orderHdg!)}°`) : rd === 0 ? 'Midships' : `${rd < 0 ? 'Port' : 'Stbd'} ${Math.abs(Math.round(rd * 35))}°`);
    const o = s.waypoint ? Math.atan2(s.waypoint.x - s.x, s.waypoint.y - s.y) : s.helm === null ? s.orderHdg : null, c = this.q('#cmp'), bug = c.querySelector('.bug') as SVGElement; bug.style.display = o === null ? 'none' : ''; if (o !== null) bug.setAttribute('transform', `rotate(${(o / DEG).toFixed(1)})`);
    c.querySelector('.hull')!.setAttribute('transform', `rotate(${(s.hdg / DEG).toFixed(1)})`); c.setAttribute('aria-valuetext', `Heading ${deg3(s.hdg)}`);
  }
}
