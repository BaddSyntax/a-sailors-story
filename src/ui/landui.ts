import type { Ship, World } from '../sim/world.ts';
import { fromShore, landTroops, recallCraft, shoreAt } from '../sim/landing.ts';

/** The order to land troops: one button, then a tap on the shore or on open sea. */
export class LandOrder {
  picking = false; private w: World; private s: Ship; private log: (t: string, l: number) => void; private b: HTMLButtonElement;
  constructor(w: World, s: Ship, log: (t: string, l: number) => void, bar: HTMLElement) {
    this.w = w; this.s = s; this.log = log; const b = (this.b = document.createElement('button')); b.id = 'lnd'; bar.prepend(b); this.tick();
    b.addEventListener('click', () => { const l = s.landing!; if (l.st === 'work' || l.st === 'open') recallCraft(w, s); else { this.picking = !this.picking; if (this.picking) log(w.zones.length ? `Tap the beach where they are to land: ${w.zones.map((z) => z.name).join(', ')}` : 'Tap the sea where the landing zone is to be, at least 2.5 km off', 1); } this.tick(); });
  }
  tick() { const l = this.s.landing!, t = this.picking ? 'Pick the beach' : l.st === 'idle' ? 'Land troops' : l.st === 'close' ? 'Securing' : l.home ? 'Craft returning' : 'Recall craft'; if (this.b.textContent !== t) this.b.textContent = t; this.b.classList.toggle('on', this.picking); }
  /** Takes the tap when a beach is being picked. */
  tap(x: number, y: number) { if (!this.picking) return false; const no = landTroops(this.w, this.s, x, y); if (no) this.log(no, 2); else { this.picking = false; if (this.s.throttle > 0.15) this.log('Slow to 3 knots to work the landing craft', 1); } this.tick(); return true; }
}

/** One line about the ship's landing force. */
export function landText(w: World, s: Ship) { const l = s.landing; if (!l) return ''; const out = w.craft.filter((c) => c.home === s.id), afloat = out.reduce((a, c) => a + c.troops, 0); return l.st === 'idle' && !out.length ? `Troops aboard ${l.hold}` : l.st === 'open' && l.gate < 0.01 && s.spd > 2.6 ? 'Slowing to open the dock' : `Troops: ${l.hold} aboard, ${afloat} in ${out.length} craft, ${w.landed[s.side]} ashore`; }

/** Shores, their names, the count ashore, and landing craft too small to see. */
export function drawLanding(g: CanvasRenderingContext2D, w: World, sx: (x: number) => number, sy: (y: number) => number, mpp: number, side: number, all: boolean, land = false) {
  for (const z of w.zones) {
    if (land || mpp > 14) { g.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i / 40 - 0.5) * z.w * 0.98, p = fromShore(z, a, Math.max(-1500, shoreAt(z, a))); g.lineTo(sx(p.x), sy(p.y)); } for (const a of [0.5, -0.5]) { const p = fromShore(z, a * z.w * 0.98, -1500); g.lineTo(sx(p.x), sy(p.y)); } g.closePath(); g.fillStyle = 'rgba(178,156,104,.55)'; g.fill(); g.strokeStyle = 'rgba(226,206,150,.9)'; g.lineWidth = 1.5; g.stroke(); }
    const p = fromShore(z, 0, -90), X = sx(p.x), Y = sy(p.y), goal = w.landGoal, have = w.landed[z.side], t = `${z.name}${goal && goal.side === z.side ? `: ${have} of ${goal.need} ashore` : have ? `: ${have} ashore` : ''}`; g.save(); g.translate(X, Y); g.rotate(z.hdg); g.beginPath(); g.moveTo(0, -9); g.lineTo(8, 5); g.lineTo(-8, 5); g.closePath(); g.fillStyle = z.side === side ? 'rgba(143,208,255,.85)' : 'rgba(255,123,102,.85)'; g.strokeStyle = 'rgba(4,14,20,.8)'; g.lineWidth = 2; g.stroke(); g.fill(); g.restore();
    g.font = '600 12px "Segoe UI",Roboto,sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(4,14,20,.75)'; g.fillStyle = '#f0e6c8'; g.strokeText(t, X, Y + 24); g.fillText(t, X, Y + 24);
  }
  for (const s of w.ships) { const q = s.landing?.goal; if (!q || s.landing!.st === 'idle' || (!all && s.side !== side)) continue; g.strokeStyle = 'rgba(143,208,255,.45)'; g.lineWidth = 1.2; g.setLineDash([4, 7]); g.beginPath(); g.moveTo(sx(s.x), sy(s.y)); g.lineTo(sx(q.x), sy(q.y)); g.stroke(); g.setLineDash([]); }
  for (const c of w.craft) { if ((!all && !c.seen[side]) || c.def.len / mpp > 9) continue; const X = sx(c.x), Y = sy(c.y), k = mpp > 60 ? 2 : 3.4; g.save(); g.translate(X, Y); g.rotate(c.hdg); g.beginPath(); g.moveTo(-k, k * 1.3); g.lineTo(-k, -k * 0.6); g.lineTo(0, -k * 1.5); g.lineTo(k, -k * 0.6); g.lineTo(k, k * 1.3); g.closePath(); g.fillStyle = c.side === side ? (c.troops ? '#bfe6ff' : 'rgba(143,208,255,.55)') : '#ff7b66'; g.strokeStyle = 'rgba(4,14,20,.8)'; g.lineWidth = 1.5; g.stroke(); g.fill(); g.restore(); }
}
