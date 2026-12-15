"""ui/review-card.html: the desktop race card's Register and Close (2026-12-14), before and after.
The shots are the race card at 1440 (Race browse, ?race=berlin-marathon), taken 1:1 in headless Chrome, dark; the
Results card is shown for comparison: it already had a content button's corners and has no Close.
Usage:  python3 scripts/build_review_card.py   (the shots in ui/review-card/)
"""
import os, html as H
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from review_scale import img, CSS as SCALE_CSS, LABEL as SCALE_LABEL
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'ui')
LIVE = 'https://onrace-five.vercel.app/wireframes/'


def fig(f, w, cap):
    return f'<figure>{img("review-card/" + f, w, H.escape(cap), UI)}<figcaption>{H.escape(cap)} · 1:2</figcaption></figure>'


before = fig('before-race-card.webp', 390, 'Before: the race card at 1440')
after = ''.join(fig(f, 390, c) for f, c in [('after-race-card.webp', 'After: at rest'), ('after-close-hover.webp', 'After: Close under the pointer'), ('after-close-focus.webp', 'After: Close with keyboard focus')])
results = fig('before-result-card.webp', 820, 'The Results card at 1440, unchanged')
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The race card: Register and Close</title>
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
  .rv-row {{ display: grid; gap: var(--space-3); padding-top: var(--space-5); border-top: var(--border) solid var(--hairline); }}
  .rv-shots {{ display: flex; flex-wrap: nowrap; gap: var(--space-4); align-items: flex-start; }}
  .rv-shots figure {{ margin: 0; display: grid; gap: var(--space-1); }}
  .rv-shots img {{ display: block; border-radius: var(--radius-2); box-shadow: 0 0 0 var(--border) var(--hairline); }}
{SCALE_CSS}
  .rv-shots figcaption {{ font-size: var(--size-proof); color: var(--text-secondary); }}
</style>
</head>
<body class="onrace">
<main class="rv">
  <header>
    <h1>The race card: Register and Close</h1>
    <p>2026-12-14. Race browse on a desktop, a race chosen. Dark. <a href="{LIVE}race-browse.html?race=berlin-marathon">Live ↗</a></p>
    <p class="rv-scale">{SCALE_LABEL}</p>
    <ul>
      <li><b>Register on …</b> spans the card's content (16px gutters, as the photo), 44px tall like every primary, with a content button's 6px corners (<code>--radius-2</code>, C7: a button in content). It was a centred capsule, the phone's sticky-bar shape. Its caption sits under it on the same left edge, balanced over two lines so no word stands alone.</li>
      <li><b>Close</b> is Solar's Linear close glyph from the icon set at 18px on a 30px glass disc (the bars' glass, its rim and the float shadow), 8px inside the photo's top-right corner, in a 44pt target. Hover and pressed fill the disc; the focus ring sits on the disc's edge. Its name is "Close". Escape closes the card too and puts the focus back on the chosen race in the list. It was the bold close-circle on faint glass, which read as a small grey dot on the photo's edge.</li>
      <li><b>Shapes:</b> Register in the race card and Open official result in the Results card take the content button's 6px corners; Log result in the desktop top bar keeps 6px too, a deliberate exception to C7 (designer, 2026-12-14): the desktop is a web app and its top bar follows web convention, like Strava and Komoot, matching Register. On a phone, Register and Open official result stay capsules in their sticky bar (C7).</li>
    </ul>
  </header>
  <section class="rv-row"><h2>Before</h2><div class="rv-shots">{before}</div></section>
  <section class="rv-row"><h2>After</h2><div class="rv-shots">{after}</div></section>
  <section class="rv-row"><h2>The Results card</h2><p>It shares the action bar but not the change: its button already had the content corners and stands beside its caption in a wide card, and it has no Close.</p><div class="rv-shots">{results}</div></section>
</main>
</body>
</html>
'''
open(os.path.join(UI, 'review-card.html'), 'w').write(page)
print('review-card: 5 shots')
