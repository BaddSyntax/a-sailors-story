import type { Ship, World } from '../sim/world.ts';
import type { View } from '../render/view.ts';
import { LESSONS, say } from '../sim/lessons.ts';
import type { Lesson, Look } from '../sim/lessons.ts';
import { SHIPS } from '../sim/ships.ts';
import { Hud } from './hud.ts';

/** What a lesson needs from the rest of the game. */
export interface Host { screen: () => Pick<Look, 'mpp' | 'sel' | 'paused' | 'follow' | 'panel'>; /** clock back to real time */ slow: () => void; click: () => void; start: (l: Lesson) => void; leave: () => void }

const KEY = 'sailor.lessons';
export function finished(): string[] { try { const l = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(l) ? l.filter((q) => typeof q === 'string') : []; } catch { return []; } }
function remember(id: string) { try { localStorage.setItem(KEY, JSON.stringify([...new Set([...finished(), id])])); } catch { /* private mode: not kept */ } }
/** Finger or mouse: whatever was used last, and until then a guess from the device. */
let finger: boolean | null = null; addEventListener('pointerdown', (e) => { if (e.isTrusted) finger = e.pointerType !== 'mouse'; }, true);
const touch = () => finger ?? (/Android|iPhone|iPad|Mobile/.test(navigator.userAgent) || innerWidth < 640);
const el = (html: string) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild as HTMLElement; };

/** The page of lessons. */
export function lessonList(start: (l: Lesson) => void, back: () => void) {
  const done = finished(), n = LESSONS.filter((l) => done.includes(l.id)).length, p = el(`<div class="page"><div class="bar"><h2>Tutorials</h2><button id="back">Back</button></div><div class="scroll"><p class="lnote">Short lessons in the real game. A card tells you what to do and why, and goes on when you have done it. Nobody shoots at you unless the card says so.${n ? ` Finished: ${n} of ${LESSONS.length}.` : ''}</p><div class="cards"></div></div></div>`);
  LESSONS.forEach((l, i) => { const c = el(`<button class="card${done.includes(l.id) ? ' ok' : ''}"><b>${i + 1}. ${l.title}</b><i>${l.minutes} minutes, in ${SHIPS[l.ship].name}${done.includes(l.id) ? '. Finished' : ''}</i><span>${l.about}</span></button>`); c.addEventListener('click', () => start(l)); p.querySelector('.cards')!.append(c); });
  p.querySelector('#back')!.addEventListener('click', back); return p;
}

/** The card with one step at a time. It outlines the control that is meant and watches the battle to see when the step is done. */
export class Tutor {
  el: HTMLElement; private ring = el('<div class="lring" hidden></div>'); private i = -1; private c: Look; private t0 = 0; private ok = 0; private seen: Element | null = null; private shown = false; private end = false; private moved = 0;
  private l: Lesson; private w: World; private s: Ship; private v: View; private h: Host;
  constructor(l: Lesson, ui: HTMLElement, w: World, s: Ship, v: View, h: Host) {
    this.l = l; this.w = w; this.s = s; this.v = v; this.h = h; this.c = { w, s, t: 0, mem: {}, ...h.screen() };
    this.el = el('<div class="les panel" role="status"><div class="hd"><b></b><small></small><button data-k="min" aria-label="Fold the card">–</button></div><p class="tx"></p><p class="wy"></p><p class="nw"></p><div class="row"><button data-k="next" class="on">Next</button><button data-k="again">Restart</button><button data-k="leave">Leave</button></div></div>'); this.q('b').textContent = l.title;
    this.el.addEventListener('click', (e) => { const k = (e.target as HTMLElement).closest('button')?.dataset.k; if (!k) return; h.click(); if (k === 'min') this.el.classList.toggle('min'); else if (k === 'again') h.start(l); else if (k === 'leave') h.leave(); else if (this.end) { const n = LESSONS[LESSONS.indexOf(l) + 1]; if (n) h.start(n); else h.leave(); } else this.go(this.i + 1); });
    ui.append(this.ring, this.el); l.start?.(w, s); this.go(0);
  }
  private q(k: string) { return this.el.querySelector(k) as HTMLElement; }
  /** Number of the step on show, for tests in the browser. */
  get step() { return this.i; }
  go(i: number) {
    this.i = i; this.ok = 0; this.shown = false; this.c.mem = {}; this.t0 = this.w.t; this.c.t = 0; this.point(null); this.ring.hidden = true; const st = this.l.steps[i], n = this.q('[data-k=next]'), phone = touch(); this.el.classList.remove('done', 'min', 'alt'); this.el.classList.toggle('guns', !!st?.at?.some((k) => /^\.bat|#fire/.test(k)));
    if (!st) { this.end = true; remember(this.l.id); const k = LESSONS.indexOf(this.l); this.el.classList.add('done'); this.q('small').textContent = ''; this.q('.tx').textContent = 'Lesson finished.'; this.q('.wy').textContent = LESSONS[k + 1] ? `Next: ${LESSONS[k + 1].title}. ${LESSONS[k + 1].about}` : 'That was the last one. Try a battle.'; this.q('.nw').textContent = ''; n.textContent = LESSONS[k + 1] ? 'Next lesson' : 'All lessons'; n.className = 'on'; return; }
    if (st.slow) this.h.slow(); Object.assign(this.c, this.h.screen()); st.begin?.(this.c);
    this.q('small').textContent = `${i + 1} of ${this.l.steps.length}`; this.q('.tx').textContent = say(st.text, phone); this.q('.wy').textContent = say(st.why ?? '', phone); this.q('.nw').textContent = ''; n.textContent = st.done ? 'Skip step' : i === this.l.steps.length - 1 ? 'Finish' : 'Next'; n.className = st.done ? '' : 'on';
  }
  /** Outline a control, and bring it into view the first time. */
  private point(e: Element | null) { if (e !== this.seen) { this.seen?.classList.remove('lpt'); this.seen = e; } if (!e) return; e.classList.add('lpt'); if (!this.shown) { this.shown = true; e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } }
  /** Every frame. */
  tick() {
    if (this.end) return; const c = this.c, st = this.l.steps[this.i]; Object.assign(c, this.h.screen()); c.t = this.w.t - this.t0; this.el.classList.toggle('low', !!document.querySelector('.airp:not([hidden]),.sens:not([hidden])'));
    if (this.s.sunk || this.s.out) { this.q('.tx').textContent = 'Your ship is lost. Restart the lesson to try again.'; this.q('.wy').textContent = ''; this.point(null); this.ring.hidden = true; return; }
    if (this.ok) { if (performance.now() - this.ok > 1300) this.go(this.i + 1); return; }
    let on: Element | null = null; for (const k of st.at ?? []) { const e = document.querySelector(k); if (e && e.getClientRects().length) { on = e; break; } } this.point(on);
    const m = st.mark?.(c); this.ring.hidden = !m; if (m) { const p = Hud.pin(this.v, m.x, m.y); this.ring.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; const b = this.el.getBoundingClientRect(), g = 26; /* get out of the way of what is being pointed at */ if (p.x > b.left - g && p.x < b.right + g && p.y > b.top - g && p.y < b.bottom + g && performance.now() - this.moved > 2500) { this.moved = performance.now(); this.el.classList.toggle('alt'); } }
    const now = st.now?.(c) ?? '', nw = this.q('.nw'); if (nw.textContent !== now) nw.textContent = now;
    if (st.done?.(c)) { this.ok = performance.now(); this.el.classList.add('done'); nw.textContent = 'Done'; this.point(null); this.ring.hidden = true; }
  }
}
