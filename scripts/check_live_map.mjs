#!/usr/bin/env node
/* The live map (Lesson 11, 2026-12-07): the one check that loads it, with the network (MapLibre from jsdelivr, the tiles
   from OpenFreeMap). Every other browser check blocks both and measures the static map, the fallback
   (scripts/map_offline.mjs). Race browse at 390 and 820 (Map chosen) and at 1440, dark, in headless Chrome over local HTTP:
   - the map loads: the frame is marked data-live, the static pins step aside;
   - every race the filters keep is on the map, as a marker or in a cluster, and every marker and cluster is a button
     whose name starts with its visible label (WCAG 2.5.3); the zoom buttons are named;
   - MapLibre's classes and inline styles sit inside .map-live, the map's container, and nowhere else on the page;
   - the keyboard reaches them: Tab from the map goes to a marker;
   - a cluster, tapped, parts into its races (as many single markers as it held);
   - choosing a race on a desktop marks its marker Selected.
   A load that fails for the network (the map never went live and the static pins are back, as designed) is retried
   once; a second failure exits 3, as the fonts do (scripts/ship.sh runs the build once more on 3). Any other failure
   exits 1. Exit 2: Chrome isn't there.
   Usage: node scripts/check_live_map.mjs [--quiet] */
import { spawn } from 'node:child_process'; import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os';
import { join, normalize, extname, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const QUIET = process.argv.includes('--quiet');
const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
if (!CHROME) { console.error('check_live_map: Google Chrome not found'); process.exit(2); }
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png' };
const srv = createServer((q, res) => { const p = normalize(join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname))); try { const b = readFileSync(p); res.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }).end(b); } catch { res.writeHead(404).end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${srv.address().port}/wireframes/`;
const prof = mkdtempSync(join(tmpdir(), 'onrace-livemap-'));
const ch = spawn(CHROME, ['--headless=new', '--hide-scrollbars', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' });
const sl = ms => new Promise(r => setTimeout(r, ms));
const done = code => { try { ws.close(); } catch {} srv.close(); try { ch.kill(); } catch {} try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(code); };
let port; for (let i = 0; i < 100 && !port; i++) { await sl(100); try { port = readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
if (!port) { console.error('check_live_map: Chrome did not start'); srv.close(); process.exit(2); }
const tg = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const ws = new WebSocket(tg.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pend = new Map(); const errors = [];
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown' && (m.params.exceptionDetails.url || '').startsWith('http://127.0.0.1')) errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true, timeout: 30000 })).result?.result?.value;
await send('Page.enable'); await send('Runtime.enable');
const tab = async () => { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); };

async function run(w, h, q) {
  const f = [];
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  errors.length = 0;
  await send('Page.navigate', { url: BASE + 'race-browse.html' + q });
  let live = false;
  for (let i = 0; i < 80 && !live; i++) { await sl(250); live = await ev(`!!document.querySelector('.map-placeholder[data-live]')`); }
  if (!live) {
    const back = await ev(`!document.querySelector('.map-live') && [...document.querySelectorAll('.map-pin')].some(p => p.getClientRects().length)`);
    return { network: back, f: back ? [] : ['the live map neither loaded nor gave way to the static map'] };
  }
  await sl(800);
  const s = await ev(`(() => {
    const races = [...document.querySelectorAll('.map-pin')].filter(p => !p.hidden).map(p => p.getAttribute('data-pin'));
    const ms = [...document.querySelectorAll('.map-live .map-marker')];
    const named = ms.filter(m => m.tagName === 'BUTTON' && (m.getAttribute('aria-label') || '').startsWith(m.textContent.trim()));
    const singles = ms.filter(m => m.hasAttribute('data-race')).map(m => m.getAttribute('data-race'));
    const inClusters = ms.filter(m => m.classList.contains('map-marker--cluster')).reduce((n, m) => n + parseInt(m.textContent, 10), 0);
    const zoom = [...document.querySelectorAll('.map-live .map-zoom button')].map(b => b.getAttribute('aria-label'));
    const credit = (document.querySelector('.map-live .map-credit') || {}).textContent || '';
    return { races: races.length, markers: ms.length, named: named.length, singles, inClusters, zoom, credit };
  })()`);
  if (s.markers === 0) f.push('no marker on the map');
  if (s.named !== s.markers) f.push(`${s.markers - s.named} of ${s.markers} markers aren't buttons named by their label`);
  if (s.singles.length + s.inClusters !== s.races) f.push(`${s.races} races, but ${s.singles.length} markers and ${s.inClusters} in clusters`);
  if (s.zoom.join() !== 'Zoom in,Zoom out') f.push('the zoom buttons aren\'t named Zoom in and Zoom out: ' + s.zoom.join());
  if (!/OpenStreetMap/.test(s.credit)) f.push('no OpenStreetMap credit');
  // the scoped exception, at run time: MapLibre's classes and inline styles live inside the live map's container only
  const stray = await ev(`[...document.querySelectorAll('[style], [class*="maplibregl-"]')].filter(e => !e.closest('.map-live')).map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ').join('.')).slice(0, 5)`);
  if (stray.length) f.push('an inline style or a MapLibre class outside .map-live: ' + stray.join(', '));
  // the keyboard: focus the map, then Tab reaches a marker
  await ev(`document.querySelector('.map-live canvas').focus()`);
  await tab();
  const at = await ev(`document.activeElement && document.activeElement.className`);
  if (!/map-marker/.test(at || '')) f.push('Tab from the map doesn\'t reach a marker (focus on "' + at + '")');
  // a cluster, tapped, parts into its races: at least as many single markers as it held
  const n = await ev(`(() => { const c = document.querySelector('.map-live .map-marker--cluster'); if (!c) return 0; c.click(); return parseInt(c.textContent, 10); })()`);
  if (n) {
    let singles = 0;
    for (let i = 0; i < 16 && singles < n; i++) { await sl(250); singles = await ev(`document.querySelectorAll('.map-live .map-marker[data-race]').length`); }
    if (singles < n) f.push(`a cluster of ${n}, tapped, didn't part into its races (${singles} single markers after)`);
  }
  if (w >= 1148) {   // a desktop: choosing a race marks its marker
    await ev(`document.querySelector('.card-link').click()`); await sl(1500);
    const sel = await ev(`(() => { const p = document.querySelector('.map-pin[aria-current="page"]'); const m = document.querySelector('.map-live .map-marker[aria-current="page"]'); return [p && p.getAttribute('data-pin'), m && m.getAttribute('data-race')]; })()`);
    if (!sel[0] || sel[0] !== sel[1]) f.push(`the chosen race (${sel[0]}) isn't the Selected marker (${sel[1]})`);
  }
  errors.forEach(e => f.push('script error: ' + e));
  return { network: false, f, s };
}

const out = [];
let net = false;
for (const [w, h, q] of [[390, 844, '?view=map'], [820, 1180, '?view=map'], [1440, 900, '']]) {
  let r = await run(w, h, q);
  if (r.network) { if (!QUIET) console.log(`check_live_map: ${w}: the map didn't load (network?), retrying once`); r = await run(w, h, q); }
  if (r.network) { net = true; out.push(`${w}: the live map didn't load twice; the static map stood in, as designed`); continue; }
  if (r.f.length) out.push(`${w}:\n    ` + r.f.join('\n    '));
  else if (!QUIET) console.log(`check_live_map: ${w} ok · ${r.s.markers} markers (${r.s.singles.length} races, ${r.s.inClusters} in clusters), named buttons, Tab reaches them`);
}
if (out.length && !out.every(o => o.includes('static map stood in'))) { console.log('check_live_map: FAIL\n  ' + out.join('\n  ')); done(1); }
else if (net) { console.log('check_live_map: the live map couldn\'t load (network): ' + out.join('; ')); done(3); }
else { console.log('check_live_map: pass (390, 820 and 1440: the map loads, every race a named button or in a cluster, Tab reaches the markers, a cluster parts into its races, the chosen race Selected)'); done(0); }
