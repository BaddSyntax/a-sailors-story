/**
 * Offscreen pictures of the models, for checking artwork.
 *   node tools/shot.mjs out.png [--cols 2] [--size 1600x900] [--dark] shot...
 * A shot is  id,azimuth,elevation,metresAcross[,x,z,y]   e.g.  nimitz,-40,30,340   p:f14,20,25,24   w:us40q,30,25,8   g:sps48,30,20,8
 *   azimuth 0 looks from the bow, 90 from port, -90 from starboard, 180 from astern. Elevation 90 is straight down.
 *   p:f4/parked and p:f4/folded show an aircraft on its wheels; p:sh3@spain/parked one in the markings of another navy (src/render/airmarks.ts).
 *   m:harpoon shows the missile a weapon fires; m:harpoon/boost as launched, m:harpoon/cruise with the booster gone.
 *   nimitz@120 runs the flight deck for 120 s first.
 *   --js "code"  runs code in the page instead of drawing a sheet, then pictures the whole window. `game` is available, and `return x` prints x.
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const args = process.argv.slice(2), out = args.shift(), shots = []; let cols = 0, size = [1600, 900], js = '';
while (args.length) { const a = args.shift(); if (a === '--cols') cols = +args.shift(); else if (a === '--size') size = args.shift().split('x').map(Number); else if (a === '--js') js = args.shift(); else { const [id, ...n] = a.split(','); shots.push([id, ...n.map(Number)]); } }
if (!out || (!js && !shots.length)) { console.error('usage: node tools/shot.mjs out.png [--cols n] [--size WxH] id,az,el,span[,x,z,y] ...'); process.exit(1); }
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const exe = [process.env.BROWSER_EXE, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p));
const server = await createServer({ root: join(root, 'src'), configFile: join(root, 'vite.config.ts'), logLevel: 'error', cacheDir: join(tmpdir(), 'sailor-vite-' + process.pid), server: { port: 0, strictPort: false, hmr: false, watch: null } });
await server.listen(); const port = server.httpServer.address().port, dir = mkdtempSync(join(tmpdir(), 'sailor-shot-'));
const chrome = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--no-first-run', '--mute-audio', '--js-flags=--expose-gc', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', `--window-size=${size.join(',')}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
let code = 0; const kill = setTimeout(() => { console.error('timed out'); chrome.kill(); process.exit(1); }, +(process.env.SHOT_MS ?? 110000));
try {
  const ws = await new Promise((ok, no) => { let t = ''; chrome.stderr.on('data', (d) => { t += d; const m = /ws:\/\/\S+/.exec(t); if (m) ok(m[0]); }); chrome.on('exit', () => no(new Error('browser closed: ' + t))); });
  const list = await (await fetch(`http://127.0.0.1:${new URL(ws).port}/json`)).json(), s = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl); await new Promise((r) => (s.onopen = r));
  let n = 0; const wait = new Map(), errs = []; s.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)(m); wait.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errs.push(m.params.args.map((a) => a.value ?? a.description).join(' ')); };
  const cdp = (method, params = {}) => new Promise((r) => { wait.set(++n, r); s.send(JSON.stringify({ id: n, method, params })); });
  const run = async (expression) => { const r = (await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value; };
  await cdp('Runtime.enable'); await cdp('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: false }); await cdp('Page.navigate', { url: `http://localhost:${port}/` });
  for (let i = 0; i < 500; i++) { if (await run('!!(window.game&&window.sheet)').catch(() => false)) break; if (errs.length) break; await new Promise((r) => setTimeout(r, 150)); }
  if (js) { const v = await run(`(async()=>{${js}})()`); if (v !== undefined) console.log(typeof v === 'string' ? v : JSON.stringify(v)); await new Promise((r) => setTimeout(r, 400)); }
  else await run(`sheet(${JSON.stringify(shots)},${cols || Math.ceil(Math.sqrt(shots.length))})`);
  const pic = js ? (await cdp('Page.captureScreenshot', { format: 'png' })).result.data : (await run(`document.querySelector('#sh').toDataURL('image/png')`)).split(',')[1];
  writeFileSync(out, Buffer.from(pic, 'base64')); console.log('wrote ' + out); if (errs.length) { console.log('page errors:\n' + [...new Set(errs)].slice(0, 8).join('\n')); code = 2; } s.close();
} catch (e) { console.error(String(e.message ?? e)); code = 1; }
clearTimeout(kill); const gone = new Promise((r) => chrome.on('exit', r)); chrome.kill(); await Promise.race([gone, new Promise((r) => setTimeout(r, 3000))]); await server.close();
for (const d of [dir, join(tmpdir(), 'sailor-vite-' + process.pid)]) try { rmSync(d, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* the browser may still hold a file */ }
process.exit(code);
