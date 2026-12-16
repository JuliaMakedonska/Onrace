/* ui/review-motion.html's frames (Lesson 11 step 3, 2026-12-07): every moment kept in animations/motion-inventory.md,
   shot before, during and after, in headless Chrome. Not part of the build.
   To catch a frame mid-move, the shot pages have every duration primitive ×10 (--duration-120 → 1200ms, -200 → 2000ms,
   -320 → 3200ms), set by an adopted stylesheet in the captured page only; the product's values are unchanged. Each moment
   also records what was running: the animations' names, their durations as the page computes them at ×10, and, for a page
   transition, the kind motion.js named (html[data-vt]). A last pass shoots some moments under reduced motion, where no
   frame falls between before and after.
   Usage: node scripts/review_motion.mjs [out-dir, default ui/review-motion]   then   python3 scripts/build_review_motion.py */
import { guardChrome, guardSocket } from './chrome_guard.mjs';
import { spawn } from 'node:child_process'; import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os';
import { join, normalize, extname } from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const OUT = join(ROOT, process.argv[2] || 'ui/review-motion'); mkdirSync(OUT, { recursive: true });
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png' };
const srv = createServer((q, res) => { const p = normalize(join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname))); try { const b = readFileSync(p); res.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }).end(b); } catch { res.writeHead(404).end(); } });
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${srv.address().port}/wireframes/`;
const prof = mkdtempSync(join(tmpdir(), 'onrace-review-motion-'));
const ch = spawn(CHROME, ['--headless=new', '--hide-scrollbars', '--remote-debugging-port=0', '--user-data-dir=' + prof, 'about:blank'], { stdio: 'ignore' }); guardChrome(ch, prof);   // closed on any exit (scripts/chrome_guard.mjs)
const sl = ms => new Promise(r => setTimeout(r, ms));
let port; for (let i = 0; i < 100 && !port; i++) { await sl(100); try { port = readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
const tg = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const ws = new WebSocket(tg.find(t => t.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r, { once: true })); guardSocket(ws, 'review_motion');   // every command answered in 30 s (scripts/chrome_guard.mjs)
let id = 0; const pend = new Map(); const errors = [];
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send('Page.enable'); await send('Runtime.enable');
const SLOW = 10;
await send('Page.addScriptToEvaluateOnNewDocument', { source: `try { sessionStorage.setItem('onrace-signed-in', '1'); } catch (e) {}
  if (!window.__reduce) { const s = new CSSStyleSheet(); s.replaceSync(':root { --duration-120: ${120 * SLOW}ms; --duration-200: ${200 * SLOW}ms; --duration-320: ${320 * SLOW}ms; }'); document.adoptedStyleSheets = [s]; }
  /* &hold=1 (the push's shot): the loading page's own wait is slowed with the rest, so the push isn't cut short by it at ×${SLOW} */
  if (/[?&]hold=1/.test(location.search)) { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) * ${SLOW}, ...a); }
  /* what ran: every animation the page starts, with its name and computed duration */
  window.__ran = []; document.addEventListener('animationstart', e => window.__ran.push((e.pseudoElement || '') + e.animationName), true);
  document.addEventListener('transitionrun', e => window.__ran.push('transition ' + e.propertyName + ' on .' + String(e.target.className).split(' ')[0]), true);
  addEventListener('pagereveal', e => { window.__vt = e.viewTransition ? 'reveal' : 'none'; setTimeout(() => { window.__vtKind = document.documentElement.getAttribute('data-vt'); }, 0); });` });

const LIVE = `await new Promise(r => { const t = setInterval(() => { if (document.querySelector('.map-placeholder[data-live]')) { clearInterval(t); r(); } }, 200); setTimeout(r, 20000); }); await new Promise(r => setTimeout(r, 2500))`;   // the live map drawn (the shots need the network), its tiles in
const D = { fast: 120, base: 200, slow: 320 };
// key, inventory #, title, width, url, before (js), act (js), the duration it should take (ms, real), nav (a page transition)
const M = [
  ['filters-open', '#1', 'Race browse: open Filters, the sheet rises and the scrim fades in', 390, 'race-browse.html', '', `document.querySelector('.filters-trigger').click()`, D.slow],
  ['filters-close', '#2', 'Race browse: Cancel, the sheet goes down faster', 390, 'race-browse.html', `document.querySelector('.filters-trigger').click(); await new Promise(r => setTimeout(r, 4000))`, `document.getElementById('filters-close').click()`, D.base],
  ['list-map', '#5', 'Race browse: List → Map, a quiet crossfade', 390, 'race-browse.html', '', `window.__click('.view-btn[data-view="map"]')`, D.base],
  ['sort', '#6', 'Race browse: Sort, the list reverses in a crossfade', 390, 'race-browse.html', '', `window.__click('#sort')`, D.base],
  ['title-collapse', '#26', 'Results list: scroll, the large title collapses and the bar’s glass fades in', 390, 'results-list.html', '', `document.querySelector('.phone-screen').scrollTop = 200; window.scrollTo(0, 200)`, D.fast],
  ['push', '#37', 'Race browse → Race detail: the push, the loading page landing with it', 390, 'race-browse.html', `document.querySelectorAll('.card-link').forEach(a => a.href += '&hold=1')`, `document.querySelector('.card-link').click()`, D.slow, 'push'],
  ['loading-fade', '§ 2', 'Race detail: loading → content, a crossfade in place', 390, 'race-detail-loading.html?race=berlin-marathon&run=1', '', '', D.base, 'fade'],
  ['pop', '#38', 'Race detail → Race browse: ‹ Discover, the reverse', 390, 'race-detail.html?race=berlin-marathon', '', `document.querySelector('.top-bar a.back').click()`, D.slow, 'pop'],
  ['results-loading', '§ 2', 'Results list: loading → content, and “Saved” settling in', 390, 'results-list-loading.html?run=1&saved=Berlin%20Marathon', '', '', D.base, 'fade'],
  ['add-sheet', '#13', 'Result detail: Add official result link, the sheet rises', 390, 'result-detail.html?result=spartan-beast-killington-2025', '', `location.href = 'result-detail.html?result=spartan-beast-killington-2025&add=spartan-beast-killington-2025'`, D.slow],
  ['field-error', '#14', 'Add official result link: Save with something that isn’t a link, the error fades in', 390, 'result-detail.html?result=spartan-beast-killington-2025&add=spartan-beast-killington-2025', `await new Promise(r => setTimeout(r, 4000)); document.getElementById('add_url').value = 'not a link'; document.getElementById('add_url').dispatchEvent(new Event('input'))`, `document.querySelector('.sheet form').requestSubmit()`, D.fast],
  ['copy-link', '#16', 'Result detail: Copy link → “Link copied”', 390, 'result-detail.html?result=berlin-marathon-2025', '', `document.querySelector('article:not([hidden]) [data-copy]').click()`, D.base],
  ['discard', '#17', 'Log result: Cancel with something entered, the action sheet rises', 390, 'log-result.html?race_name=Berlin%20Marathon', '', `document.querySelector('[data-cancel]').click()`, D.slow],
  ['discard-keep', '#18', 'Log result: Keep editing, the action sheet goes down', 390, 'log-result.html?race_name=Berlin%20Marathon', `document.querySelector('[data-cancel]').click(); await new Promise(r => setTimeout(r, 4500))`, `document.getElementById('discard-keep').click()`, D.base],
  ['profile-saved', '#20', 'Profile: a field saved, “Saved” settles in', 390, 'profile.html', `document.getElementById('name').value = 'Julia M'`, `document.getElementById('name').dispatchEvent(new Event('change', { bubbles: true }))`, D.base, null, 700],
  ['signout-alert', '#21', 'Profile: Sign out, the confirm alert fades in place', 390, 'profile.html', '', `document.getElementById('sign-out').click()`, D.base],
  ['signout-cancel', '#22', 'Profile: Cancel, the alert fades out faster', 390, 'profile.html', `document.getElementById('sign-out').click(); await new Promise(r => setTimeout(r, 3000))`, `document.getElementById('signout-cancel').click()`, D.fast],
  ['reg-alert', '#10', 'Race detail: the registration link can’t open, the alert fades in (an error: short)', 390, 'race-detail-error.html?race=berlin-marathon', '', `location.href = 'race-detail-error.html?race=berlin-marathon&cause=registration'`, D.fast, null, 0, true],
  ['mode-switch', '#23', 'Sign in → Create account: the fields that come in fade in', 390, 'sign-in-sign-up.html', '', `window.__click('[data-set-mode="signup"]')`, D.base],
  ['reset-done', '#24', 'Sign in: “Password changed”, settling in', 390, 'sign-in-sign-up.html', '', `location.href = 'sign-in-sign-up.html?reset=done'`, D.base, null, 150, true],
  ['save-enable', '#25', 'Reset password: the bar’s Send enables as the email is typed', 390, 'reset-password.html', '', `const i = document.querySelector('input[type="email"]'); i.value = 'a@b.co'; i.dispatchEvent(new Event('input', { bubbles: true }))`, D.fast],
  ['desk-filters', '#3', 'Race browse, desktop: Filters, the card fades in and settles under its button', 1440, 'race-browse.html', '', `document.querySelector('.filters-trigger').click()`, D.slow],
  ['desk-filters-close', '#4', 'Race browse, desktop: Done, the card fades out', 1440, 'race-browse.html', `document.querySelector('.filters-trigger').click(); await new Promise(r => setTimeout(r, 4000))`, `document.getElementById('sheet-backdrop').click()`, D.base],
  ['desk-choose', '#7', 'Race browse, desktop: a race chosen, its card arrives in place', 1440, 'race-browse.html', '', `window.__click('.card-link')`, D.base, null, 300],
  ['desk-pin', '#8', 'Race browse, desktop: the chosen card and pin turn Selected at once (no motion)', 1440, 'race-browse.html', '', `window.__click('.map-pin')`, 0, null, 300],
  ['desk-add-sheet', '#13', 'Results list, desktop: Add official result link, the form sheet fades in with --move-md', 1440, 'results-list.html?result=spartan-beast-killington-2025', '', `location.href = 'results-list.html?result=spartan-beast-killington-2025&add=spartan-beast-killington-2025'`, D.slow, null, 300, true],
  ['desk-discard', '#17', 'Log result, desktop: the action sheet arrives over the form sheet', 1440, 'log-result.html?race_name=Berlin%20Marathon', `await new Promise(r => setTimeout(r, 800))`, `document.querySelector('[data-cancel]').click()`, D.slow],
  // the live map (Lesson 11 follow-ups): the camera reads --dur-slow and --ease-standard, so it slows ×10 here too; no CSS animation runs, so `ran` is empty
  ['map-cluster', '#43', 'Race browse, Map: a cluster tapped, the map fits its races', 390, 'race-browse.html', `window.__click('.view-btn[data-view="map"]'); ${LIVE}`, `document.querySelector('.map-live .map-marker--cluster').click()`, D.slow],
  ['map-zoom', '#44', 'Race browse, Map: Zoom in, a response', 390, 'race-browse.html', `window.__click('.view-btn[data-view="map"]'); ${LIVE}`, `document.querySelector('.map-zoom button').click()`, D.base],
  ['desk-fly', '#42', 'Race browse, desktop: a race chosen, the map flies to it', 1440, 'race-browse.html', LIVE, `window.__click('.card-link')`, D.slow],
];
const REDUCE = ['filters-open', 'push', 'signout-alert', 'desk-filters', 'map-cluster', 'desk-fly'];
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;   // retake some moments only, keeping the others' records
const shots = [];
const shoot = async (key, w, h) => { const r = await send('Page.captureScreenshot', { format: 'webp', quality: 72, clip: { x: 0, y: 0, width: w, height: h, scale: 1 } }); writeFileSync(join(OUT, key + '.webp'), Buffer.from(r.result.data, 'base64')); return key + '.webp'; };
for (const reduce of [false, true]) {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }] });
  for (const [key, inv, title, w, url, before, act, dur, nav, settle = 0, actIsNav] of M) {
    if (reduce && !REDUCE.includes(key)) continue;
    if (ONLY && !ONLY.includes((reduce ? 'reduced-' : '') + key)) continue;
    const h = w > 1000 ? 900 : 844, k = (reduce ? 'reduced-' : '') + key;
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    errors.length = 0;
    await send('Page.navigate', { url: 'about:blank' }); await sl(150);
    await ev(`try { sessionStorage.clear() } catch (e) {}`);
    await send('Page.navigate', { url: BASE + url });
    // a loading page moves on by itself: catch its transition from the start
    const auto = !act;
    if (!auto) { await sl(2200); await ev(`document.fonts.ready.then(() => true)`); }
    await ev(`window.__click = s => document.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); true`);   // a dispatched click (isTrusted false) is the page's own: real taps use CDP below
    if (before) { await ev(`(async () => { ${before}; return true })()`); await sl(300); }
    const frames = [];
    const slowDur = dur * (reduce ? 0 : SLOW);
    if (!auto) frames.push(await shoot(k + '-0', w, h));
    else { await sl(700); frames.push(await shoot(k + '-0', w, h)); }   // the loading page, before it moves on
    if (act) {
      // a person's tap where the moment needs one (List/Map, Sort, the mode switch, a card): CDP mouse events, so isTrusted
      const trusted = act.startsWith('window.__click(');
      if (trusted) {
        const sel = act.match(/__click\('(.*)'\)$/)[1].replace(/\\'/g, "'");
        const r = await ev(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); e.scrollIntoView({ block: 'center' }); const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; })()`);
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: r[0], y: r[1], button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: r[0], y: r[1], button: 'left', clickCount: 1 });
      } else await ev(`(() => { ${act}; return true })()`);
    }
    let vt = null;
    if (nav) {   // wait for the new page to name its transition
      for (let i = 0; i < 120 && !vt; i++) { await sl(40); vt = await ev(`document.documentElement.getAttribute('data-vt')`); }
      if (reduce) await sl(400);
    } else if (actIsNav) { await sl(600 + settle); } else if (settle) await sl(settle);
    if (auto && !nav) await sl(1500);
    const at = slowDur ? [0.2, 0.45, 0.7] : [0.5];
    const t0 = Date.now();
    for (const f of at) { const wait = f * slowDur - (Date.now() - t0); if (wait > 0) await sl(wait); frames.push(await shoot(k + '-' + Math.round(f * 100), w, h)); }
    await sl(Math.max(0, slowDur - (Date.now() - t0)) + 900);
    frames.push(await shoot(k + '-end', w, h));
    const ran = await ev(`[...new Set(window.__ran || [])]`) || [];
    const vtKind = nav ? vt : null;
    shots.push({ key: k, inv, title, w, url, dur, reduce, nav: nav || null, vt: vtKind, ran, frames, errors: [...errors] });
    console.log(k, nav ? 'vt=' + vtKind : '', ran.slice(0, 6).join(' · '), errors.length ? 'ERR ' + errors.join(' | ') : '');
  }
}
let all = shots;
if (ONLY) { try { const old = JSON.parse(readFileSync(join(OUT, 'shots.json'), 'utf8')); all = old.map(o => shots.find(n => n.key === o.key) || o); shots.forEach(n => { if (!all.find(o => o.key === n.key)) all.push(n); }); } catch {} }
writeFileSync(join(OUT, 'shots.json'), JSON.stringify(all, null, 1));
ws.close(); srv.close(); try { ch.kill(); } catch {} try { rmSync(prof, { recursive: true, force: true }); } catch {}
process.exit(0);
