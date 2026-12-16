#!/usr/bin/env node
/* Horizontal overflow check (2026-10-24): every wireframe page and state, at 390×844 and 320×568 (iPhone SE), and at
   390×844 with 200% text (Dynamic Type's top of the range, step 7), fails
   on any horizontal overflow. Dependency-free: it starts the installed Google Chrome headless and drives it over the
   DevTools protocol (Node 18+: fetch and WebSocket built in). The pages are served over a local HTTP server, as on
   GitHub Pages, and measured only after document.fonts.ready: the real fonts, not fallbacks (2026-10-25).

   Fails when, in any state:
   - a rendered element reaches past the screen's left or right edge (outside a container built to scroll sideways);
   - any element scrolls sideways (scrollWidth > clientWidth) that isn't built to: the one sideways scroller by design
     is the active filter chips row (.chips-row), and its own box must still fit the screen;
   - a one-line control wraps (ONE_LINE: Sort, Filters, List/Map, the chips, Clear all filters: the controls bar);
   - (Lesson 10 step 4) a top bar's title runs under one of its buttons, or a piece of text is cut by a box that clips
     it without its "…" (a row's label: "ew password" on New password at 320 with 200% text);
   - a page script throws, or a deferred stylesheet never applies (step 7);
   - a local file the page requests (a stylesheet, script, image, font or frame) answers 404 (Lesson 8 step 4: a page
     still linking ui/kit.css or ui/map.css after their removal fails here as well as in check_links.py);
   - a font the page uses didn't load (a family and weight from the kit with no loaded face: the measure would be a
     fallback's).

   Race browse is also checked with 0, 1, 2, 3 and 5 active filters, using the longest chip texts in microcopy.md
   (the region "North America", the sport type "DEKA / functional fitness", a date range across two years) and a
   search chip, in List view, Map view and with the Filters sheet open.

   Usage: node scripts/check_overflow.mjs [--quiet] [--block-fonts]   exit code 1 on any failure, 2 if Chrome can't start,
   3 if the only failures are fonts that didn't load (Google Fonts unreachable; scripts/ship.sh retries the build once).
   --block-fonts blocks the font files, to prove the font check fails without them.
   build_stand.py runs it on every build. */
import { guardChrome, guardSocket } from './chrome_guard.mjs';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, normalize, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { screenStates } from './screen_states.mjs';
import { MAP_HOSTS } from './map_offline.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = join(ROOT, 'wireframes');
const QUIET = process.argv.includes('--quiet');
const CHROME = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
if (!CHROME) { console.error('check_overflow: Google Chrome not found'); process.exit(2); }

// ---------------------------------------------------------------- the states (scripts/screen_states.mjs, shared with check_focus.mjs)
const states = screenStates(ROOT);   // the screens, their states and the patterns; the docs pages follow
// the pages about the kit (2026-10-26): the showcase and the lesson overviews, also at 1440 (desk); not phone screens
const DOCS = ['../design-system/docs/index', '../design-system/docs/why', '../design-system/docs/specimens', '../public/concept-overview', '../public/ui-overview', '../public/tokens-overview', '../concept/first-screen'];   // + the shell and the first screen (Lesson 8 step 4: they moved to tokens + components too). Not the stand: a desk page whose 320px columns and 24px padding overflow a phone, as before the switch
DOCS.forEach(d => states.push({ name: d, q: '', act: '', label: d.split('/').pop(), doc: true }));
states.push({ name: '../public/tokens-overview', q: '', act: 'open', label: 'tokens-overview, every fold open (the token reference)', doc: true });   // 2026-11-01: the reference's tables and ladders are measured open
// every other page of design-system/docs/ (Lesson 9; a page per component in components/ since 2026-11-08), also at
// 1440; a redirect (an old family page, an entry's old address) is skipped: it only sends the reader on
{ const D = join(ROOT, 'design-system/docs');
  for (const f of [...readdirSync(D).filter(f => f.endsWith('.html') && !['index.html', 'why.html', 'specimens.html'].includes(f)), ...readdirSync(join(D, 'components')).filter(f => f.endsWith('.html')).map(f => 'components/' + f)].sort())
    if (!readFileSync(join(D, f), 'utf8').includes('http-equiv="refresh"')) states.push({ name: '../design-system/docs/' + f.replace('.html', ''), q: '', act: '', label: 'docs/' + f.replace('.html', ''), doc: true }); }
const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1].split(',') : null;   // a quick run on some states: --only docs/,race-browse
if (ONLY) states.splice(0, states.length, ...states.filter(s => ONLY.some(o => s.label.includes(o))));

// ---------------------------------------------------------------- the check, in the page
const ONE_LINE = '.sort-toggle, .filters-trigger, .controls .view-btn, .chips-row .chip, .clear-all';   // the controls bar's; a segment in content (Sign in | Create account) may wrap at 200% text rather than truncate (step 7)
const FONTS = ['Schibsted Grotesk', 'Hanken Grotesk'];   // the kit's two families (fonts load from each page's <head>)
const CHECK = `(async () => {
  await document.fonts.ready;
  // visually hidden by a component's CSS, not by the class (Race browse's title and count in a Map view, 2026-12-16): the
  // same clipped box, kept for assistive tech, so skipped as .visually-hidden is
  document.querySelectorAll('body *').forEach(e => { if (getComputedStyle(e).clipPath === 'inset(50%)') e.setAttribute('data-vh', ''); });
  const W = innerWidth, bad = [];
  const name = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList.length ? '.' + [...el.classList].join('.') : '');
  // fonts: every (family, weight) the page renders text in needs a loaded face
  const used = new Map();
  for (const el of document.querySelectorAll('body *')) {
    if (!el.getClientRects().length || el.closest('.visually-hidden, [data-vh]') || ![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const cs = getComputedStyle(el), fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    if (${JSON.stringify(FONTS)}.includes(fam) && !used.has(fam + ' ' + cs.fontWeight)) used.set(fam + ' ' + cs.fontWeight, el);
  }
  const loaded = new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/["']/g, '') + ' ' + f.weight));
  // "no font loaded" (none of the page's faces arrived: Google Fonts unreachable) is told apart from a weight no face
  // provides while the others loaded (a page bug): only the first lets scripts/ship.sh retry the build (2026-11-05)
  const none = ![...document.fonts].some(f => f.status === 'loaded' && ${JSON.stringify(FONTS)}.includes(f.family.replace(/["']/g, '')));
  for (const [u, el] of used) if (!loaded.has(u)) bad.push('font not loaded' + (none ? ' (no font loaded at all)' : '') + ': ' + u + ' (first on ' + name(el) + ')');
  // one-line controls: their text sits on a single line
  for (const el of document.querySelectorAll(${JSON.stringify(ONE_LINE)})) {
    if (!el.getClientRects().length || el.closest('.sheet:not(.open)') || el.closest('[hidden]')) continue;
    const rects = [];   // the line boxes of its visible text (a font-size 0 mark, like the chips' "×", isn't text on screen)
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let t; (t = walk.nextNode());) {
      if (!t.textContent.trim() || parseFloat(getComputedStyle(t.parentElement).fontSize) === 0 || t.parentElement.closest('.visually-hidden, [data-vh]')) continue;
      const r = document.createRange(); r.selectNodeContents(t); rects.push(...[...r.getClientRects()].filter(x => x.width > 0));
    }
    const firstBottom = Math.min(...rects.map(x => x.bottom));
    if (rects.some(x => x.top >= firstBottom - 1)) bad.push(name(el) + ' wraps ("' + el.textContent.trim().replace(/\\s+/g, ' ') + '")');
  }
  const scrollerX = el => el.matches('.chips-row, .tbl-wrap, .spec-wrap, .lessonbar-inner, .navlinks');   // sideways scrollers by design: the chips row; on the docs pages, wide tables and the nav rows
  for (const el of document.querySelectorAll('body, body *')) {
    if (!el.getClientRects().length) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 1 && r.height <= 1) continue;                     // visually hidden text
    if (el.closest('.visually-hidden, [data-vh]')) continue;                     // clipped to 1px with it (a busy button's hidden label)
    if (el.closest('.sheet:not(.open)') || el.closest('dialog:not([open])')) continue;   // off-screen until opened
    if (el.closest('.an-window.is-cropped')) continue;   // the docs' crop window hides the rest of a stage on purpose (its own whole stage is measured on specimens.html)
    if (el.parentElement && el.parentElement.closest('.bar-title')) continue;   // a top bar's title truncates with its "…" (Lesson 10 step 4): the words past it are cut on purpose
    const inScroller = el.parentElement && el.parentElement.closest('.chips-row, .tbl-wrap, .spec-wrap, .lessonbar-inner, .navlinks');
    if (!inScroller && (r.right > W + 0.5 || r.left < -0.5)) bad.push(name(el) + ' spans ' + Math.round(r.left) + '–' + Math.round(r.right) + ' on a ' + W + 'px screen');
    if (el.scrollWidth > el.clientWidth + 1 && /(auto|scroll)/.test(cs.overflowX) && !scrollerX(el)) bad.push(name(el) + ' scrolls sideways (' + el.scrollWidth + ' > ' + el.clientWidth + ')');
  }
  // the top bar's title never runs under its buttons (Lesson 10 step 4): its text, where it shows, against each button
  for (const bar of document.querySelectorAll('.top-bar')) {
    if (!bar.getClientRects().length || bar.closest('.sheet:not(.open)')) continue;
    const t = bar.querySelector(':scope > .bar-title');
    if (!t || !t.textContent.trim()) continue;
    const r = document.createRange(), tb = t.getBoundingClientRect(); r.selectNodeContents(t);
    const tr = [...r.getClientRects()].filter(x => x.width > 0).map(x => ({ left: Math.max(x.left, tb.left), right: Math.min(x.right, tb.right), top: x.top, bottom: x.bottom })).filter(x => x.right > x.left);   // a truncated title shows only up to its "…": its text box is cut to the title's
    for (const b of bar.querySelectorAll(':scope > :is(a, button)')) {
      if (!b.getClientRects().length || getComputedStyle(b).visibility === 'hidden') continue;
      const words = [];   // the button's visible words (its screen-reader-only part is 1px, off to the side)
      for (const w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); w.nextNode();) {
        if (!w.currentNode.textContent.trim() || w.currentNode.parentElement.closest('.visually-hidden, [data-vh]')) continue;
        const br = document.createRange(); br.selectNodeContents(w.currentNode); words.push(...[...br.getClientRects()].filter(x => x.width > 0));
      }
      if (tr.some(x => words.some(y => x.left < y.right - 0.5 && y.left < x.right - 0.5 && x.top < y.bottom - 0.5 && y.top < x.bottom - 0.5))) bad.push('the top bar title "' + t.textContent.trim() + '" runs under "' + b.textContent.trim().replace(/\\s+/g, ' ') + '"');
    }
  }
  // text cut by a box that clips it (overflow hidden or clip), without an ellipsis: each text node's line boxes inside
  // every clipping ancestor's padding box (a scroller's content can scroll into view, so a scroller doesn't count)
  for (const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), _ = 0; ;) {
    const tn = walk.nextNode(); if (!tn) break;
    const p = tn.parentElement;
    if (!tn.textContent.trim() || !p || !p.getClientRects().length || p.closest('.visually-hidden, [data-vh], .sheet:not(.open), dialog:not([open]), [hidden], .an-window.is-cropped, script, style, noscript') || getComputedStyle(p).visibility === 'hidden') continue;
    if (parseFloat(getComputedStyle(p).fontSize) === 0) continue;
    const rr = document.createRange(); rr.selectNodeContents(tn);
    const lines = [...rr.getClientRects()].filter(x => x.width > 0);
    if (!lines.length) continue;
    for (let a = p; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (cs.textOverflow === 'ellipsis') break;   // cut on purpose, with its "…"
      if (/(auto|scroll)/.test(cs.overflowX + cs.overflowY)) break;   // a scroller: the rest scrolls into view
      if (!/(hidden|clip)/.test(cs.overflowX + cs.overflowY)) continue;
      const b = a.getBoundingClientRect();
      if (b.width <= 1 || b.height <= 1) break;
      if (lines.some(x => x.left < b.left - 1 || x.right > b.right + 1)) { bad.push('text cut by ' + name(a) + ': "' + tn.textContent.trim().slice(0, 40) + '"'); break; }
    }
  }
  document.querySelectorAll('link[rel="preload"][as="style"]').forEach(l => bad.push('stylesheet never applied: ' + l.getAttribute('href')));   // a deferred sheet must switch to rel=stylesheet on load
  if (document.documentElement.scrollWidth > W + 1) bad.push('the page scrolls sideways (' + document.documentElement.scrollWidth + ' > ' + W + ')');
  return [...new Set(bad)].slice(0, 6);
})()`;

// ---------------------------------------------------------------- the pages, over HTTP (as GitHub Pages serves them)
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = createServer((req, res) => {
  const path = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!path.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  try { const body = readFileSync(path); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }).end(body); }
  catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/wireframes/`;

// ---------------------------------------------------------------- Chrome over the DevTools protocol
const profile = mkdtempSync(join(tmpdir(), 'onrace-overflow-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' }); guardChrome(chrome, profile);   // closed on any exit (scripts/chrome_guard.mjs)
const cleanup = () => { server.close(); try { chrome.kill(); } catch {} try { rmSync(profile, { recursive: true, force: true }); } catch {} };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let port = null;
for (let i = 0; i < 100 && !port; i++) {
  await sleep(100);
  try { port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {}
}
if (!port) { console.error('check_overflow: Chrome did not start'); cleanup(); process.exit(2); }
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl); guardSocket(ws, 'check_overflow');   // every command answered in 30 s (scripts/chrome_guard.mjs)
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let seq = 0; const pending = new Map(); const waiters = []; const pageErrors = [];
ws.addEventListener('message', ev => {
  const m = JSON.parse(ev.data);
  if (m.method === 'Network.responseReceived' && m.params.response.url.startsWith('http://127.0.0.1') && m.params.response.status >= 400 && !/\/favicon\.ico$/.test(m.params.response.url)) pageErrors.push('missing file (' + m.params.response.status + '): ' + new URL(m.params.response.url).pathname);
  if (m.method === 'Runtime.exceptionThrown' && (m.params.exceptionDetails.url || '').startsWith('http://127.0.0.1')) pageErrors.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text || '').split('\n')[0]);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  else if (m.method) waiters.filter(w => w.method === m.method).forEach(w => { w.resolve(m); waiters.splice(waiters.indexOf(w), 1); });
});
const send = (method, params = {}) => new Promise(r => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const once = method => new Promise(resolve => waiters.push({ method, resolve }));
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
// the live map's library and tiles are blocked: the static map, the fallback, is what's measured (scripts/map_offline.mjs);
// --block-fonts (self-test): with the font files blocked too, the check must fail
await send('Network.setBlockedURLs', { urls: MAP_HOSTS.concat(process.argv.includes('--block-fonts') ? ['*fonts.gstatic.com*'] : []) });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

const failures = [];
let checked = 0;
// Lesson 10 step 3 (2026-11-15): the shell's three forms. Each tab screen must show the form its width asks for, at the
// breakpoints read from design-system/tokens/tokens.css: the tab bar at the bottom (a phone, a tablet), or the top bar (a desktop).
const TOKS = readFileSync(join(ROOT, 'design-system/tokens/tokens.css'), 'utf8');
const BP = Object.fromEntries([...TOKS.matchAll(/^\s*--(bp-[a-z]+):\s*([^;]+);/gm)].map(m => [m[1], m[2].trim()]));
const FORM = `(() => {
  const nav = document.querySelector('body > .bottom-nav'); if (!nav || !nav.getClientRects().length) return null;
  const W = innerWidth, H = innerHeight, r = nav.getBoundingClientRect();
  const want = matchMedia('(min-width: ${BP['bp-desktop']})').matches ? 'top bar' : 'bottom';   // 2026-11-19: a tablet keeps the phone's bottom bar; a desktop is a web app's top bar (was: top on a tablet, a sidebar on a desktop)
  const got = r.top < 2 && r.left < 2 && r.width > W - 2 ? 'top bar' : r.bottom > H - 80 && Math.abs(r.left + r.width / 2 - W / 2) < 2 ? 'bottom' : 'nowhere';
  return got === want ? null : 'the tab bar shows as ' + got + ', the width asks for ' + want;
})()`;
for (const [w, h, text, only] of [[390, 844, 16], [320, 568, 16], [390, 844, 32], [320, 568, 32, 'screens'], [820, 1180, 16, 'screens'], [1440, 900, 16], [1148, 800, 16, 'screens'], [820, 1180, 32, 'screens'], [1440, 900, 32, 'screens']]) {   // 1148: the desktop at its narrowest, --bp-desktop itself (Lesson 10 step 7: the two floating cards and the map at --map-min)
     // the third pass: 200% text (step 7, #2); the fourth, 320 with 200% text (Lesson 10 step 4: the backlog's defects, fixed, stay fixed); the fourth and fifth: a tablet and a desktop (Lesson 10 step 3: the screens at the viewer's widths, the docs pages at desk width since step 2); the last two, 820 and 1440 with 200% text (Lesson 10 step 6, 2026-11-18: the breakpoints are in rem, so at 200% text a tablet gets the phone form and a desktop the tablet's)
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await send('Page.setFontSizes', { fontSizes: { standard: text, fixed: Math.round(text * 13 / 16) } });   // the root size: the kit's type unit is 1rem ÷ 16, so every size doubles
  for (const s of states) {
    if (only === 'screens' && s.doc) continue;
    const url = BASE + s.name + '.html' + (s.q ? '?' + s.q : '');
    pageErrors.length = 0;
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url });
    await Promise.race([loaded, sleep(5000)]);
    await sleep(150);
    if (s.act === 'map') await evaluate(`document.querySelector('.view-btn[data-view="map"]')?.click()`);
    if (s.act === 'open') await evaluate(`document.querySelectorAll('details').forEach(d => { d.open = true; })`);
    if (s.act === 'sheet') await evaluate(`document.querySelector('.filters-trigger')?.click()`);
    if (s.act.startsWith('click:')) await evaluate(`document.querySelector(${JSON.stringify(s.act.slice(6))})?.click()`);
    if (s.act) await sleep(350);
    const bad = (await evaluate(CHECK)) || [];
    if (!s.doc) { const f = await evaluate(FORM); if (f) bad.push(f); }
    pageErrors.forEach(e => bad.push(e.startsWith('missing file') ? e : 'script error: ' + e));   // a page whose script breaks isn't measured as designed (step 7)
    checked++;
    if (bad && bad.length) failures.push(`${w}px${text !== 16 ? ' · ' + text / 16 * 100 + '% text' : ''} · ${s.label}\n    ${bad.join('\n    ')}`);
  }
}
ws.close(); cleanup();
const fontFails = failures.filter(f => f.includes('font not loaded')).length;
if (fontFails) console.log(`check_overflow: ${fontFails} states measured without their real fonts (offline, or Google Fonts unreachable)`);
if (failures.length) {
  console.log(`check_overflow: FAIL in ${failures.length} of ${checked} states (overflow, a wrapped one-line control, or a font not loaded)\n` + failures.join('\n'));
  // exit 3 when every failing state is one where no font loaded at all (Google Fonts unreachable): such a state was laid
  // out in a fallback face, so anything else it shows (a chip a few px wider, a wrap) may be that face's doing, not the page's.
  // Those pages weren't really measured: scripts/ship.sh retries the build once, with the fonts. A state that loaded its
  // fonts and still fails is a real failure, exit 1 (2026-11-05).
  const fontsOnly = failures.every(f => f.includes('(no font loaded at all)'));
  process.exit(fontsOnly ? 3 : 1);
}
if (!QUIET) console.log(`check_overflow: pass, no overflow, no wrapped control, every font loaded in ${checked} states (390, 320, 390 at 200% text; the screens also at 320 with 200% text, at 820, 1148 (--bp-desktop) and 1440, and at 820 and 1440 with 200% text, each tab screen in the form its width asks for; the kit and lesson pages also at 1440)`);
else console.log(`check_overflow: pass (${checked} states)`);
