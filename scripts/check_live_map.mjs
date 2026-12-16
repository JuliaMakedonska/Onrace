#!/usr/bin/env node
/* The live map (Lesson 11, 2026-12-07): the one check that loads it, with the network (MapLibre from jsdelivr, the tiles
   from OpenFreeMap). Every other browser check blocks both and measures the static map, the fallback
   (scripts/map_offline.mjs). Race browse at 390 and 820 (Map chosen) and at 1440, dark, in headless Chrome over local HTTP:
   - the map loads: the frame is marked data-live, the static pins step aside;
   - every race the filters keep is on the map, as a marker or in a cluster, and every marker and cluster is a button
     whose name starts with its visible label (WCAG 2.5.3); the zoom buttons are named; on a phone and a tablet
     (2026-12-16) the races framed on load are those of the region with the most races (chained within REGION_KM, as
     interactive-map.js), all of them in view, and the credit is behind the "i" (Map data credits), which opens it in view;
   - MapLibre's classes and inline styles sit inside .map-live, the map's container, and nowhere else on the page;
   - the keyboard reaches them: Tab from the map goes to a marker;
   - a cluster, tapped, parts into its races (as many single markers as it held);
   - choosing a race on a desktop marks its marker Selected;
   - (2026-12-14) every marker and cluster is drawn whole inside the map and under nothing that floats over it (the
     count's label, the Filters capsule, the zoom capsule, the credit, the tab bar on a phone and a tablet; the list card
     and the race card on a desktop), and a tap at its label lands on it, so no pin is cut, hidden or covered by the
     tab bar; the zoom buttons take a tap where they stand; the map itself takes the pointer (a click lands on its
     canvas, and the wheel, a trackpad's two-finger scroll, zooms it); on a phone and a tablet the map runs edge to edge,
     the full width of the window; on a desktop Log result keeps inside the top bar's margin.
   - (2026-12-14, a person's pointer) the desktop map driven only by real input (Chrome's input events, never a
     script's click), on the page itself and inside the viewer's scaled Desktop frame: a mouse click on Zoom in and on
     Zoom out changes the zoom by a step each way; the wheel (a two-finger scroll) and a ctrl+wheel (a trackpad's pinch)
     zoom in; a double-click zooms in; a click on a cluster parts it; a click on a pin opens its race card, marks its card
     and its marker Selected and scrolls the card into view in the list card; applying a filter through the Filters card
     (real clicks) leaves only the matching races' markers, every one of them in view; Escape (a real key press) closes
     the race card and puts the focus back on that race in the list. On a phone a tap on a pin opens
     Race detail.
   With --shots <dir>, each width's map is saved there (shots.json and a WebP per shot) for ui/review-map.html
   (scripts/build_review_map.py).
   A load that fails for the network (the map never went live and the static pins are back, as designed) is retried
   once; a second failure exits 3, as the fonts do (scripts/ship.sh runs the build once more on 3). Any other failure
   exits 1. Exit 2: Chrome isn't there.
   Usage: node scripts/check_live_map.mjs [--quiet] */
import { guardChrome, guardSocket } from './chrome_guard.mjs';
import { spawn } from 'node:child_process'; import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync, mkdirSync } from 'node:fs'; import { tmpdir } from 'node:os';
import { join, normalize, extname, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const QUIET = process.argv.includes('--quiet');
const SHOTS = process.argv.includes('--shots') ? join(ROOT, process.argv[process.argv.indexOf('--shots') + 1]) : null;
const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
if (!CHROME) { console.error('check_live_map: Google Chrome not found'); process.exit(2); }
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png' };
const srv = createServer((q, res) => { const p = normalize(join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname))); try { const b = readFileSync(p); res.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }).end(b); } catch { res.writeHead(404).end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${srv.address().port}/wireframes/`;
const prof = mkdtempSync(join(tmpdir(), 'onrace-livemap-'));
const ch = spawn(CHROME, ['--headless=new', '--hide-scrollbars', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' }); guardChrome(ch, prof);   // closed on any exit (scripts/chrome_guard.mjs)
const sl = ms => new Promise(r => setTimeout(r, ms));
const done = code => { try { ws.close(); } catch {} srv.close(); try { ch.kill(); } catch {} try { rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(code); };
let port; for (let i = 0; i < 100 && !port; i++) { await sl(100); try { port = readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
if (!port) { console.error('check_live_map: Chrome did not start'); srv.close(); process.exit(2); }
const tg = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const ws = new WebSocket(tg.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r, { once: true })); guardSocket(ws, 'check_live_map');   // every command answered in 30 s (scripts/chrome_guard.mjs)
let id = 0; const pend = new Map(); const errors = [];
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown' && (m.params.exceptionDetails.url || '').startsWith('http://127.0.0.1')) errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true, timeout: 30000 })).result?.result?.value;
await send('Page.enable'); await send('Runtime.enable');
// a page below the breakpoint is measured as on the device, with its insets: the viewer's phone and tablet frames set
// data-device (theme.js); here a page on its own gets it from its width (2026-12-15, bars over content)
await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (window.top === window && innerWidth < 1148) document.documentElement.setAttribute('data-device', innerWidth < 600 ? 'phone' : 'tablet');` });
const tab = async () => { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 }); };

const shots = [];
const shoot = async (key, w, h, title) => {
  if (!SHOTS) return; mkdirSync(SHOTS, { recursive: true });
  const r = await send('Page.captureScreenshot', { format: 'webp', quality: 80, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
  writeFileSync(join(SHOTS, key + '.webp'), Buffer.from(r.result.data, 'base64')); shots.push({ key, w, h, title, file: key + '.webp' });
};
// every marker whole, inside the map, under nothing that floats over it, and hit where its label stands
const PLACE = `(() => {
  const m = document.querySelector('.map-live').getBoundingClientRect(), f = [];
  const over = [...document.querySelectorAll('body > .bottom-nav, body > .phone-screen > .top-bar--large, body > .phone-screen > main > header:not(.top-bar), .controls, .controls .filters-trigger, .controls .chips-bar:not([hidden]), .map-live .map-zoom, .map-live .map-info, .map-live .map-credit, .split-view:has(.map-area) > main > header, .split-view:has(.map-area) .list-area, .split-detail')]
    .map(e => [e, e.getBoundingClientRect()]).filter(([e, r]) => r.width && r.height && getComputedStyle(e).visibility !== 'hidden');
  // the device's bars, which the map runs under on a phone and a tablet (2026-12-15): the status bar and the home indicator
  const css = n => { const p = document.createElement('div'); p.style.height = 'var(' + n + ')'; document.body.appendChild(p); const v = p.getBoundingClientRect().height; p.remove(); return v; };
  const st = css('--safe-top'), sb = css('--safe-bottom');
  if (st) over.push([{ className: 'the status bar' }, { left: 0, right: innerWidth, top: 0, bottom: st }]);
  if (sb) over.push([{ className: 'the home indicator' }, { left: 0, right: innerWidth, top: innerHeight - sb, bottom: innerHeight }]);
  for (const k of document.querySelectorAll('.map-live .map-marker')) {
    const s = k.querySelector('span').getBoundingClientRect(), b = k.getBoundingClientRect();
    const r = { left: s.left, right: s.right, top: s.top, bottom: b.bottom }, name = k.textContent.trim();
    if (r.right < m.left || r.left > m.right || r.bottom < m.top || r.top > m.bottom) continue;   // wholly off the map: another region, a pan away (a phone and a tablet frame one region, 2026-12-16)
    if (r.left < m.left - 0.5 || r.right > m.right + 0.5 || r.top < m.top - 0.5 || r.bottom > m.bottom + 0.5) { f.push(name + ' is cut by the map\\'s edge'); continue; }
    const hit = over.find(([e, o]) => r.left < o.right - 0.5 && r.right > o.left + 0.5 && r.top < o.bottom - 0.5 && r.bottom > o.top + 0.5);
    if (hit) { f.push(name + ' lies under ' + (hit[0].className || hit[0].tagName).toString().split(' ')[0]); continue; }
    const at = document.elementFromPoint((s.left + s.right) / 2, (s.top + s.bottom) / 2);
    if (!at || !k.contains(at)) f.push(name + ': a tap on its label lands on ' + (at ? at.tagName.toLowerCase() + '.' + String(at.className).split(' ')[0] : 'nothing'));
  }
  for (const z of document.querySelectorAll('.map-live .map-zoom button, .map-live .map-info')) {
    const r = z.getBoundingClientRect(); if (!r.width) continue;
    const at = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2);
    if (!at || !z.contains(at)) f.push(z.getAttribute('aria-label') + ' doesn\\'t take a tap where it stands');
  }
  return { f, m: [m.left, m.top, m.right, m.bottom] };
})()`;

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
  // where the markers stand, on load: whole, uncovered, tappable; the zoom tappable
  const pl = await ev(PLACE);
  pl.f.forEach(x => f.push('on load: ' + x));
  if (w < 1148 && (pl.m[0] > 0.5 || pl.m[2] < w - 0.5)) f.push(`the map isn't edge to edge (${Math.round(pl.m[0])} to ${Math.round(pl.m[2])} of ${w})`);
  if (w < 1148 && (pl.m[1] > 0.5 || pl.m[3] < h - 0.5)) f.push(`the map doesn't run under the status bar and the home indicator (${Math.round(pl.m[1])} to ${Math.round(pl.m[3])} of ${h}): HIG Layout, bars over content`);
  if (w >= 1148) {
    const nav = await ev(`(() => { const a = document.querySelector('body > .bottom-nav .nav-action').getBoundingClientRect(); const g = parseFloat(getComputedStyle(document.querySelector('body > .bottom-nav')).paddingRight); return [a.left, a.right, innerWidth, g]; })()`);
    if (nav[1] > nav[2] - nav[3] + 0.5 || nav[0] < 0) f.push(`Log result isn't inside the top bar's margin (${Math.round(nav[0])}–${Math.round(nav[1])} of ${nav[2]}, margin ${nav[3]})`);
  }
  await shoot('w' + w + (q.includes('race=') ? '-chosen' : ''), w, h, w + (w < 1148 ? ', Map view' : '') + (q.includes('race=') ? ', a race chosen' : '') + ': the races framed on load');
  // the map takes the pointer: a click on open map lands on its canvas, and the wheel zooms it
  const open = await ev(`(() => { const m = document.querySelector('.map-live').getBoundingClientRect(); const x = m.left + m.width * 0.72, y = m.top + m.height * 0.55; const at = document.elementFromPoint(x, y); return [x, y, at && at.tagName === 'CANVAS' && !!at.closest('.map-live')]; })()`);
  if (!open[2]) f.push('a click on the open map doesn\'t reach it (something lies over the map)');
  else {
    const before = await ev(`[...document.querySelectorAll('.map-live .map-marker')].map(k => k.getBoundingClientRect().left).join()`);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: open[0], y: open[1] });
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: open[0], y: open[1], deltaX: 0, deltaY: -400 });
    await sl(1200);
    const after = await ev(`[...document.querySelectorAll('.map-live .map-marker')].map(k => k.getBoundingClientRect().left).join()`);
    if (before === after) f.push('the wheel (a trackpad\'s two-finger scroll) doesn\'t zoom the map');
    await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: open[0], y: open[1], deltaX: 0, deltaY: 400 }); await sl(1200);
  }
  if (q.includes('race=')) { errors.forEach(e => f.push('script error: ' + e)); return { network: false, f, s: await ev(`({ markers: document.querySelectorAll('.map-live .map-marker').length, singles: [...document.querySelectorAll('.map-live .map-marker[data-race]')], inClusters: 0 })`) }; }
  const s = await ev(`(() => {
    const races = [...document.querySelectorAll('.map-pin')].filter(p => !p.hidden).map(p => p.getAttribute('data-pin'));
    const ms = [...document.querySelectorAll('.map-live .map-marker')];
    const named = ms.filter(m => m.tagName === 'BUTTON' && (m.getAttribute('aria-label') || '').startsWith(m.textContent.trim()));
    const singles = ms.filter(m => m.hasAttribute('data-race')).map(m => m.getAttribute('data-race'));
    const inClusters = ms.filter(m => m.classList.contains('map-marker--cluster')).reduce((n, m) => n + parseInt(m.textContent, 10), 0);
    const zoom = [...document.querySelectorAll('.map-live .map-zoom button')].map(b => b.getAttribute('aria-label'));
    const credit = (document.querySelector('.map-live .map-credit') || {}).textContent || '';
    // the races in view: the region with the most races on a phone and a tablet (interactive-map.js region(), 2026-12-16), every race on a desktop
    const m = document.querySelector('.map-live').getBoundingClientRect();
    const inside = k => { const r = k.getBoundingClientRect(); return r.right > m.left && r.left < m.right && r.bottom > m.top && r.top < m.bottom; };
    const seen = ms.filter(inside).reduce((n, k) => n + (k.hasAttribute('data-race') ? 1 : parseInt(k.textContent, 10)), 0);
    const ll = [...document.querySelectorAll('.map-pin')].filter(p => !p.hidden).map(p => { const v = p.getAttribute('data-lnglat').split(',').map(parseFloat); return { lng: v[0], lat: v[1] }; });
    const km = (a, b) => { const r = Math.PI / 180, dl = (b.lat - a.lat) * r, dn = (b.lng - a.lng) * r, h = Math.sin(dl / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dn / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(h))); };
    const g = ll.map((_, i) => i), root = i => { while (g[i] !== i) i = g[i]; return i; };
    ll.forEach((a, i) => ll.forEach((b, j) => { if (j > i && km(a, b) < 2000) g[root(j)] = root(i); }));
    const size = {}; ll.forEach((_, i) => { size[root(i)] = (size[root(i)] || 0) + 1; });
    const region = Math.max(0, ...Object.values(size));
    const info = document.querySelector('.map-live .map-info');
    return { races: races.length, markers: ms.length, named: named.length, singles, inClusters, zoom, credit, seen, region, info: info && [info.getAttribute('aria-label'), !!info.getClientRects().length] };
  })()`);
  if (s.markers === 0) f.push('no marker on the map');
  if (s.named !== s.markers) f.push(`${s.markers - s.named} of ${s.markers} markers aren't buttons named by their label`);
  if (w >= 1148 && s.singles.length + s.inClusters !== s.races) f.push(`${s.races} races, but ${s.singles.length} markers and ${s.inClusters} in clusters`);
  if (w >= 1148 && s.seen !== s.races) f.push(`${s.races} races, but ${s.seen} in view on load`);
  if (w < 1148 && s.seen !== s.region) f.push(`the region with the most races holds ${s.region}, but ${s.seen} are in view on load`);
  if (w < 1148) {   // the credit behind the "i": closed on load, a tap opens it in view, a second closes it
    if (!s.info || s.info[0] !== 'Map data credits' || !s.info[1]) f.push('no "i" named Map data credits on the map');
    else {
      const c = await ev(`(() => { const i = document.querySelector('.map-live .map-info'), c = document.querySelector('.map-live .map-credit'), m = document.querySelector('.map-live').getBoundingClientRect(); const closed = !c.getClientRects().length; i.click(); const r = c.getBoundingClientRect(), open = !!c.getClientRects().length && r.left >= m.left && r.right <= m.right && r.top >= m.top && r.bottom <= m.bottom && i.getAttribute('aria-expanded') === 'true'; i.click(); return [closed, open, !c.getClientRects().length]; })()`);
      if (!c[0]) f.push('the credit shows before the "i" is tapped');
      if (!c[1]) f.push('a tap on the "i" doesn\'t open the credit in view');
      if (!c[2]) f.push('a second tap on the "i" doesn\'t close the credit');
    }
  }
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

// ------------------------------------------------------------------ a person's pointer
const mouse = async (type, x, y, extra = {}) => send('Input.dispatchMouseEvent', Object.assign({ type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 }, extra));
const click = async (x, y) => { await mouse('mouseMoved', x, y); await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y); };
const dbl = async (x, y) => { await click(x, y); await mouse('mousePressed', x, y, { clickCount: 2 }); await mouse('mouseReleased', x, y, { clickCount: 2 }); };
const wheel = async (x, y, dy, ctrl) => {
  await mouse('mouseMoved', x, y);
  if (!ctrl) return send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY: dy, modifiers: 0 });
  // a trackpad pinch, as Chrome sends one: a quick run of small ctrl+wheel deltas (under 4 each), so MapLibre reads it as a trackpad
  for (let i = 0, n = Math.ceil(Math.abs(dy) / 3); i < n; i++) { await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY: Math.sign(dy) * 3, modifiers: 2 }); await sl(16); }
};
// the page's document, on its own or in the viewer's frame; points from it to the window Chrome takes input in
const IN = viewer => viewer ? `const F = document.querySelector('#device-screen iframe'), D = F.contentDocument, W = F.contentWindow, FR = F.getBoundingClientRect(), K = FR.width / W.innerWidth, P = (x, y) => [FR.left + x * K, FR.top + y * K];`
  : `const D = document, W = window, P = (x, y) => [x, y];`;
const at = async (viewer, sel, nth = 0) => ev(`(() => { ${IN(viewer)} const ml = D.querySelector('.map-live'), mr = ml && ml.getBoundingClientRect();
  const all = [...D.querySelectorAll(${JSON.stringify(sel)})].filter(e => { if (!e.classList.contains('map-marker') || !mr) return true; const r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; const h = D.elementFromPoint(x, y); return x > mr.left && x < mr.right && y > mr.top && y < mr.bottom && h && e.contains(h); });   // a marker a person can see and tap: inside the map, under nothing that floats over it (the phone's header panel since 2026-12-15)
  const e = all[${nth}]; if (!e) return null; const s = (e.classList.contains('map-marker') && e.querySelector('span')) || e, r = s.getBoundingClientRect(); return P(r.left + r.width / 2, r.top + r.height / 2); })()`);
const zoom = async viewer => parseFloat(await ev(`(() => { ${IN(viewer)} return (D.querySelector('.map-placeholder[data-live]') || {}).getAttribute ? D.querySelector('.map-placeholder').getAttribute('data-zoom') : 'NaN'; })()`));
const isLive = async viewer => ev(`(() => { try { ${IN(viewer)} return !!D.querySelector('.map-placeholder[data-live]') && D.readyState === 'complete'; } catch (e) { return false; } })()`);
async function waitLive(viewer) { for (let i = 0; i < 100; i++) { await sl(250); if (await isLive(viewer)) { await sl(1500); return true; } } return false; }

async function drive(viewer) {
  const f = [], where = viewer ? 'the viewer, Desktop' : '1440';
  await send('Emulation.setDeviceMetricsOverride', { width: viewer ? 1600 : 1440, height: viewer ? 1000 : 900, deviceScaleFactor: 1, mobile: false });
  errors.length = 0;
  await send('Page.navigate', { url: viewer ? BASE + 'index.html#race-browse?width=desktop' : BASE + 'race-browse.html' });
  if (!await waitLive(viewer)) return { network: true, f };
  const open = await ev(`(() => { ${IN(viewer)} const m = D.querySelector('.map-live').getBoundingClientRect(); return P(m.left + m.width * 0.72, m.top + m.height * 0.6); })()`);
  const step = async (what, act, want) => { const z0 = await zoom(viewer); await act(); await sl(1100); const z1 = await zoom(viewer); if (!(want(z1 - z0))) f.push(`${what}: the zoom went ${z0} → ${z1}`); };
  // the zoom buttons, a step each way (--dur-base)
  await step('a mouse click on Zoom in', async () => click(...await at(viewer, '.map-zoom button', 0)), d => d > 0.9 && d < 1.1);
  await step('a mouse click on Zoom out', async () => click(...await at(viewer, '.map-zoom button', 1)), d => d < -0.9 && d > -1.1);
  // the wheel (a two-finger scroll) and ctrl+wheel (a trackpad's pinch), around the pointer
  await step('the wheel (a two-finger scroll)', async () => wheel(...open, -240), d => d > 0.1);
  await step('a ctrl+wheel (a trackpad pinch)', async () => wheel(...open, -60, true), d => d > 0.25);
  await step('a double-click', async () => dbl(...open), d => d > 0.5);
  // back to the races framed: reload, then a cluster and a pin by mouse
  await send('Page.reload'); if (!await waitLive(viewer)) return { network: true, f };
  const cl = await at(viewer, '.map-live .map-marker--cluster');
  if (cl) {
    const n0 = await ev(`(() => { ${IN(viewer)} return D.querySelectorAll('.map-live .map-marker--cluster').length; })()`);
    await click(...cl); await sl(1500);
    const n1 = await ev(`(() => { ${IN(viewer)} return D.querySelectorAll('.map-live .map-marker--cluster').length; })()`);
    const z = await zoom(viewer);
    if (!(n1 < n0) && !(z > 6)) f.push(`a mouse click on a cluster didn't part it (${n0} clusters before, ${n1} after, zoom ${z})`);
  } else f.push('no cluster to click on load');
  const pin = await at(viewer, '.map-live .map-marker[data-race]');
  if (!pin) f.push('no single marker to click');
  else {
    const slug = await ev(`(() => { ${IN(viewer)} return D.querySelector('.map-live .map-marker[data-race]').getAttribute('data-race'); })()`);
    await click(...pin); await sl(1800);
    const r = await ev(`(() => { ${IN(viewer)} const card = D.querySelector('.card-link[aria-current="page"]'), mk = D.querySelector('.map-live .map-marker[aria-current="page"]'), det = D.querySelector('.split-detail');
      const sc = D.querySelector('.list-area'), c = card && (card.closest('.race-card') || card).getBoundingClientRect(), b = sc.getBoundingClientRect();
      return { card: card && new URLSearchParams(card.search).get('race'), marker: mk && mk.getAttribute('data-race'), detail: !!det && getComputedStyle(det).display !== 'none', inView: !!c && c.top >= b.top - 1 && c.bottom <= b.bottom + 1, url: W.location.search }; })()`);
    if (r.card !== slug) f.push(`a mouse click on ${slug}'s pin didn't mark its card Selected (${r.card})`);
    if (r.marker !== slug) f.push(`a mouse click on ${slug}'s pin didn't leave its marker Selected (${r.marker})`);
    if (!r.detail) f.push(`a mouse click on ${slug}'s pin didn't open the race card`);
    if (!r.inView) f.push(`the chosen card (${slug}) isn't scrolled into view in the list card`);
    const pl = await ev(`(() => { ${IN(viewer)} const m = D.querySelector('.map-live .map-marker[aria-current="page"]'); if (!m) return null; const a = m.getBoundingClientRect(), o = D.querySelector('.split-detail').getBoundingClientRect(); return a.left >= o.right; })()`);
    if (pl === false) f.push(`after the fly the chosen marker (${slug}) lies under the race card`);
    // Escape, a real key press: the race card closes and the focus goes back to that race in the list (2026-12-14)
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 }); await sl(900);
    const es = await ev(`(() => { ${IN(viewer)} const det = D.querySelector('.split-detail'), a = D.activeElement;
      return { open: !!det && getComputedStyle(det).display !== 'none', chosen: !!D.querySelector('.card-link[aria-current="page"]'), url: W.location.search, focus: a && a.classList.contains('card-link') ? new URLSearchParams(a.search).get('race') : (a && a.tagName.toLowerCase() + '.' + a.className) }; })()`);
    if (es.open || es.chosen || /[?&]race=/.test(es.url)) f.push(`Escape didn't close ${slug}'s race card (open ${es.open}, chosen ${es.chosen}, ${es.url || 'no query'})`);
    if (es.focus !== slug) f.push(`after Escape the focus is on ${es.focus}, not on ${slug} in the list`);
  }
  // a filter, applied by a person: Filters, a sport, Done; only the matching races' markers remain, all in view
  await click(...await at(viewer, '.filters-trigger')); await sl(900);
  const box = await ev(`(() => { ${IN(viewer)} const i = D.querySelector('#filters-sheet input[name="sport"][value="hyrox"]'); const r = i.closest('label').getBoundingClientRect(); return P(r.left + 24, r.top + r.height / 2); })()`);
  await click(...box); await sl(300);
  await click(...await at(viewer, '#filters-apply'));
  await sl(800); if (!await waitLive(viewer)) return { network: true, f };
  const fl = await ev(`(() => { ${IN(viewer)} const want = [...D.querySelectorAll('.map-pin')].filter(p => !p.hidden).map(p => p.getAttribute('data-pin')).sort();
    const ms = [...D.querySelectorAll('.map-live .map-marker')], singles = ms.filter(m => m.hasAttribute('data-race')).map(m => m.getAttribute('data-race'));
    const inC = ms.filter(m => m.classList.contains('map-marker--cluster')).reduce((n, m) => n + parseInt(m.textContent, 10), 0);
    return { want, singles, inC, search: W.location.search }; })()`);
  if (!/sport=hyrox/.test(fl.search)) f.push('the Filters card, by mouse, didn\'t apply HYROX (' + fl.search + ')');
  if (fl.singles.some(x => !fl.want.includes(x))) f.push('after the filter a marker for a race that doesn\'t match stays: ' + fl.singles.filter(x => !fl.want.includes(x)).join(', '));
  if (fl.singles.length + fl.inC !== fl.want.length) f.push(`after the filter ${fl.want.length} races match, the map shows ${fl.singles.length} markers and ${fl.inC} in clusters`);
  if (!viewer) { const pl = await ev(PLACE); pl.f.forEach(x => f.push('after the filter: ' + x)); }
  errors.forEach(e => f.push('script error: ' + e));
  return { network: false, f, where };
}

const out = [];
let net = false;
for (const [w, h, q] of [[390, 844, '?view=map'], [820, 1180, '?view=map'], [1440, 900, ''], [1440, 900, '?race=berlin-marathon']]) {
  let r = await run(w, h, q);
  if (r.network) { if (!QUIET) console.log(`check_live_map: ${w}: the map didn't load (network?), retrying once`); r = await run(w, h, q); }
  if (r.network) { net = true; out.push(`${w}: the live map didn't load twice; the static map stood in, as designed`); continue; }
  if (r.f.length) out.push(`${w}:\n    ` + r.f.join('\n    '));
  else if (!QUIET) console.log(`check_live_map: ${w}${q.includes('race=') ? ' (a race chosen)' : ''} ok · ${r.s.markers} markers, each whole, uncovered and tappable; the map takes the pointer and the wheel`);
}
for (const viewer of [false, true]) {
  let r = await drive(viewer);
  if (r.network) { if (!QUIET) console.log(`check_live_map: pointer (${viewer ? 'viewer' : 'page'}): the map didn't load (network?), retrying once`); r = await drive(viewer); }
  if (r.network) { net = true; out.push(`pointer (${viewer ? 'the viewer' : 'the page'}): the live map didn't load twice; the static map stood in, as designed`); continue; }
  if (r.f.length) out.push(`pointer, ${r.where}:\n    ` + r.f.join('\n    '));
  else if (!QUIET) console.log(`check_live_map: pointer, ${r.where} ok · real clicks on Zoom in and out, the wheel, ctrl+wheel and a double-click zoom; a cluster parts; a pin selects its race, Escape closes its card; a filter leaves only its races`);
}
// a phone: a real tap on a pin opens Race detail
{
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: BASE + 'race-browse.html?view=map' });
  if (await waitLive(false)) {
    const z0 = await zoom(false); await click(...await at(false, '.map-zoom button', 0)); await sl(1100); const z1 = await zoom(false);
    if (!(z1 - z0 > 0.9)) out.push(`390: a tap on Zoom in: the zoom went ${z0} → ${z1}`);
    // the pin from the fitted view, as a person finds it on opening the map (Zoom in can carry the races out from under
    // the header panel's edge, as any zoom does near an edge)
    await send('Page.navigate', { url: BASE + 'race-browse.html?view=map' }); await waitLive(false); await sl(800);
    let p = await at(false, '.map-live .map-marker[data-race]');
    for (let i = 0; i < 3 && !p; i++) { await click(...await at(false, '.map-live .map-marker--cluster')); await sl(1500); p = await at(false, '.map-live .map-marker[data-race]'); }
    if (p) { await click(...p); await sl(2500); const u = await ev('location.pathname'); if (!/race-detail/.test(u)) out.push('390: a tap on a pin didn\'t open Race detail (' + u + ')'); }
    else out.push('390: no single pin to tap after parting the clusters');
  }
}
if (SHOTS) writeFileSync(join(SHOTS, 'shots.json'), JSON.stringify(shots, null, 1));
if (out.length && !out.every(o => o.includes('static map stood in'))) { console.log('check_live_map: FAIL\n  ' + out.join('\n  ')); done(1); }
else if (net) { console.log('check_live_map: the live map couldn\'t load (network): ' + out.join('; ')); done(3); }
else { console.log('check_live_map: pass (390, 820 and 1440, and 1440 with a race chosen: the map loads, edge to edge below a desktop; every race a named button or in a cluster, on a phone and a tablet the region with the most races in view and the credit behind the "i", each drawn whole, under nothing that floats over the map and tappable; the zoom tappable; the map takes the pointer and the wheel; Tab reaches the markers, a cluster parts into its races, the chosen race Selected; Log result inside the top bar)'); done(0); }
