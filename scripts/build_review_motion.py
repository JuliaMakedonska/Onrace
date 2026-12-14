"""ui/review-motion.html: the moments kept in animations/motion-inventory.md, built (Lesson 11 steps 3–4, 2026-12-07).
Every moment before, during and after, from scripts/review_motion.mjs (headless Chrome; every duration ×10 in the shot
pages only, so a frame lands mid-move), with what ran (the animations and transitions the page started, the page
transition motion.js named) and a live link. Six moments again under reduced motion (the map's cluster fit and fly among them).
Usage:  node scripts/review_motion.mjs   then   python3 scripts/build_review_motion.py
"""
import os, json, html as H
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from review_scale import img, CSS as SCALE_CSS, LABEL as SCALE_LABEL
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'ui')
D = os.path.join(UI, 'review-motion')
shots = json.load(open(os.path.join(D, 'shots.json')))
LIVE = 'https://onrace-five.vercel.app/wireframes/'
ROLE = {120: '--dur-fast, 120ms', 200: '--dur-base, 200ms', 320: '--dur-slow, 320ms', 0: 'none: instant'}


def label(f, s):
    if f.endswith('-0.webp'): return 'before' if not s['url'].endswith('run=1') and 'loading' not in s['key'] else 'the loading page'
    if f.endswith('-end.webp'): return 'after'
    pct = f.rsplit('-', 1)[1].split('.')[0]
    return f'{pct}% of the way' if s['dur'] and not s['reduce'] else 'during'


def ran(s):
    names = sorted({r.replace('::view-transition-', 'view transition ').replace('(root)', ' ') for r in s['ran'] if not r.endswith('ua-view-transition-group-anim-root')})
    if s['key'].replace('reduced-', '') in ('map-cluster', 'map-zoom', 'desk-fly'): names.append('the MapLibre camera, through camera() (jumpTo under reduced motion)')
    return ', '.join(H.escape(n) for n in names) or 'nothing'


def row(s):
    figs = ''.join(f'<figure>{img("review-motion/" + f, s["w"], H.escape(s["title"]) + ", " + label(f, s), UI)}<figcaption>{label(f, s)} · 1:2</figcaption></figure>' for f in s['frames'])
    vt = f' · page transition: <b>{H.escape(s["vt"] or "skipped")}</b>' if s['nav'] else ''
    err = ''.join(f'<p class="rv-bad">script error: {H.escape(e)}</p>' for e in s['errors'])
    return (f'<section class="rv-row"><h2>{H.escape(s["inv"])} · {H.escape(s["title"])} <a href="{H.escape(LIVE + s["url"])}">live ↗</a></h2>'
            f'<p class="rv-note">{s["w"]} wide · {ROLE.get(s["dur"], s["dur"])}{"" if not s["reduce"] else " (reduced motion: 0)"}{vt} · ran: {ran(s)}</p>{err}'
            f'<div class="rv-shots">{figs}</div></section>')


main = [s for s in shots if not s['reduce']]
reduced = [s for s in shots if s['reduce']]
nerr = sum(1 for s in shots if s['errors'])
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Motion, built</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@800&family=Hanken+Grotesk:wght@400;600&display=swap">
<link rel="stylesheet" href="../design-system/index.css">
<link rel="stylesheet" href="../concept/stand.css">
<style>
  /* review page only: tokens from design-system/tokens/tokens.css and the docs layer (concept/stand.css), no values of its own */
  .rv {{ max-width: var(--stand-max); margin: 0 auto; padding: var(--space-8) var(--space-4) var(--space-9); display: grid; gap: var(--space-6); }}
  .rv p, .rv li {{ max-width: var(--measure); color: var(--text-secondary); }}
  .rv h2 {{ margin: 0; font-family: var(--font-text); font-size: var(--size-body); font-weight: var(--weight-strong); }}
  .rv h2 a {{ font-weight: var(--weight-regular); color: var(--text-secondary); }}
  .rv-row {{ display: grid; gap: var(--space-3); padding-top: var(--space-5); border-top: var(--border) solid var(--hairline); }}
  .rv-row .rv-note {{ margin: 0; font-size: var(--size-proof); }}
  .rv-shots {{ display: flex; flex-wrap: nowrap; gap: var(--space-4); align-items: flex-start; }}
  .rv-shots figure {{ margin: 0; display: grid; gap: var(--space-1); }}
  .rv-shots img {{ display: block; border-radius: var(--radius-2); box-shadow: 0 0 0 var(--border) var(--hairline); }}
{SCALE_CSS}
  .rv-shots figcaption {{ font-size: var(--size-proof); color: var(--text-secondary); }}
  .rv-bad {{ display: block; color: var(--error); }}
</style>
</head>
<body class="onrace">
<main class="rv">
  <header>
    <h1>Motion, built</h1>
    <p>2026-12-07, Lesson 11 steps 3–4. Every moment kept in <code>animations/motion-inventory.md</code>, built in its component: {len(main)} moments, each before, during and after, and {len(reduced)} again under reduced motion. Dark. {"No page threw." if not nerr else f"{nerr} with a script error."}</p>
    <p>The frames are taken with every duration ×10, set in the shot pages only (the product's values are unchanged), so a frame lands mid-move: “45% of the way” is 45% of the moment's real duration. Under each title: the duration role, what the page ran (its animations and transitions, read from the page), and for a page transition the kind <code>design-system/tokens/motion.js</code> named. The live links open the page as it is now; a page transition needs Chrome or Edge 126+ or Safari 18.2+, and a phone or tablet width for the push.</p>
    <p class="rv-scale">{SCALE_LABEL}</p>
    <ul>
      <li><b>Only transform and opacity move;</b> every distance a move role and every duration a duration role, so under reduced motion nothing moves (the last rows): the frames jump from before to after.</li>
      <li><b>Hover and pressed</b> change at once (not shown: there is nothing between).</li>
      <li><b>#8, the selected card and pin</b> turn Selected at once, by the designer's decision: its row shows nothing ran.</li>
      <li><b>The desktop Filters card</b> opens under its button again. Since Lesson 10 step 7 it had opened as a centred form sheet (a selector's weight); fixed with its motion. So does Add official result link's form sheet: it fits its content again.</li>
    </ul>
  </header>
  {"".join(row(s) for s in main)}
  <h2>Under reduced motion</h2>
  {"".join(row(s) for s in reduced)}
</main>
</body>
</html>
'''
open(os.path.join(UI, 'review-motion.html'), 'w').write(page)
print(f'review-motion: {len(main)} moments, {len(reduced)} under reduced motion, {nerr} with a script error')
