/** Helpers for trying things out from the browser console in development. */
import type { World } from '../sim/world.ts';
export function install(get: () => World) {
  const W = window as unknown as Record<string, unknown>, B = (t: string) => [...document.querySelectorAll('button')].find((b) => b.textContent!.trim() === t), wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  W.go = async (name: string) => { B('Menu')?.click(); await wait(200); B('Battle')!.click(); await wait(200); ([...document.querySelectorAll('.card')] as HTMLElement[]).find((b) => b.textContent!.includes(name))!.click(); await wait(1000); };
  W.run = (s: number, f?: (w: World) => boolean) => { const w = get(); for (let i = 0; i < s * 10; i++) { w.step(); if (f?.(w)) break; } };
  // Contact sheet of models: [id, 'p:plane', 'w:mount', 'm:missile' or 'g:gear', azimuth, elevation, metres across, look-at x, z, y] per cell.
  // 'g:mk37^60' tips a director up 60 degrees; 'kidd^90/40' turns every director of a ship to bearing 90, elevation 40, and raises her guns as far; a third number trains them, 'zumwalt^0/40/70'.
  // The water is thin and clear here, to show the hull; '~iowa' has the real sea of the encyclopedia.
  W.sheet = (shots: [string, number, number, number, number?, number?, number?][], cols: number) => {
    const R = (W.game as { room: import('./showroom.ts').Showroom }).room, gl = document.querySelector('#gl') as HTMLCanvasElement, rows = Math.ceil(shots.length / cols), w = 1600 / cols, h = 900 / rows, D = Math.PI / 180; B('Encyclopedia')?.click();
    let c = document.querySelector('#sh') as HTMLCanvasElement | null; if (!c) { c = document.createElement('canvas'); c.id = 'sh'; c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:9999'; document.body.append(c); } c.width = 1600; c.height = 900; const g = c.getContext('2d')!;
    shots.forEach(([id, az, el, span, tx = 0, tz = 0, ty = 0], i) => {
      const real = id.startsWith('~'), [im, up] = id.split('^'), [nm, secs] = im.startsWith('p:') ? [im] : im.replace('~', '').split('@'); if (nm.startsWith('p:')) R.showPlane(...(nm.slice(2).split('/') as [string, 'parked'])); else if (nm.startsWith('w:')) R.showMount(nm.slice(2)); else if (nm.startsWith('m:')) R.showMissile(...(nm.slice(2).split('/') as [string, 'whole'])); else if (nm.startsWith('g:')) R.showGear(nm.slice(2), undefined, (+up || 0) * D); else R.show(nm); if (R.m) { const q = up?.split('/').map(Number); R.m.point = q ? { brg: q[0] * D, elev: (q[1] ?? 0) * D } : null; if (q) for (let t = 0; t < 60; t++) R.m.turn(1, false, [], 0.05); if (q?.[1] && R.range) for (const p of (R.range as unknown as { ps: { elev: number; brg: number }[] }).ps) { p.elev = q[1]; if (q[2] !== undefined) p.brg = q[2] * D; } } if (secs) for (let t = 0; t < +secs; t += 0.2) R.render(0.2, 0, 0, 0); R.view('orbit'); R.idle = 0; R.fine = span / w; R.render(0, 0, 0, 0); R.fine = null; const a = w / h, cam = R.cam, k = span / a / 2 / Math.tan(6 * D) / Math.min(1, 16 / 9 / a), E = el * D, A = az * D;
      cam.clearViewOffset(); cam.aspect = 16 / 9; cam.position.set(tx + Math.cos(A) * Math.cos(E) * k, ty + Math.sin(A) * Math.cos(E) * k, tz + Math.sin(E) * k); if (el > 85) cam.up.set(0, 1, 0); else cam.up.set(0, 0, 1); cam.near = k * 0.3; cam.far = k * 3; cam.lookAt(tx, ty, tz); if (R.m) { cam.near = k * 0.02; cam.far = k * 60; } cam.updateProjectionMatrix(); cam.updateMatrixWorld(); R.tint(!real); R.r.render(R.scene, cam);
      const cw = Math.min(gl.width, gl.height * a), ch = cw / a; g.drawImage(gl, (gl.width - cw) / 2, (gl.height - ch) / 2, cw, ch, (i % cols) * w, Math.floor(i / cols) * h, w - 3, h - 3);
    });
  };
}
