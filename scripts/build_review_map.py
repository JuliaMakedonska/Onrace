"""ui/review-map.html: the map follow-ups (2026-12-14), the live map at every width as the build's live check leaves it.
The shots come from scripts/check_live_map.mjs --shots ui/review-map (headless Chrome, the network on, dark), taken after
the check measured them: every marker whole, under nothing that floats over the map, and tappable. The viewer's phone and
tablet frames (viewer-*.webp) show the status bar and the home strip in the page's own ground.
Usage:  node scripts/check_live_map.mjs --shots ui/review-map   then   python3 scripts/build_review_map.py
"""
import os, json, html as H
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from review_scale import img, webp_size, CSS as SCALE_CSS, LABEL as SCALE_LABEL
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UI = os.path.join(ROOT, 'ui')
D = os.path.join(UI, 'review-map')
shots = json.load(open(os.path.join(D, 'shots.json')))
LIVE = 'https://onrace-five.vercel.app/wireframes/'


def fig(f, w, cap):
    return f'<figure>{img("review-map/" + f, w, H.escape(cap), UI)}<figcaption>{H.escape(cap)} · 1:2</figcaption></figure>'


rows = ''.join(fig(s['file'], s['w'], s['title']) for s in shots)
PAIRS = [('viewer-phone', 'The viewer, Phone 390, Map view'), ('viewer-tablet', 'The viewer, Tablet 820, Map view'), ('w390', 'The page at 390, Map view'), ('w820', 'The page at 820, Map view')]
bars = ''.join(f'<div class="rv-shots">{fig("before-" + k + ".webp", webp_size(os.path.join(D, "before-" + k + ".webp"))[0], "Before: " + cap)}{fig(k + ".webp", webp_size(os.path.join(D, k + ".webp"))[0], "After: " + cap)}</div>'
               for k, cap in PAIRS if os.path.exists(os.path.join(D, 'before-' + k + '.webp')))
viewer = ''.join(fig(f, webp_size(os.path.join(D, f))[0], cap) for f, cap in [('viewer-phone.webp', 'The viewer, Phone, Map view'), ('viewer-tablet.webp', 'The viewer, Tablet, Map view')] if os.path.exists(os.path.join(D, f)))
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The map, at every width</title>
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
    <h1>The map, at every width</h1>
    <p>2026-12-14, the map follow-ups: the phone and the tablet brought up to the desktop's look. Race browse's live map (MapLibre GL over OpenFreeMap) as <code>scripts/check_live_map.mjs</code> leaves it, after it measured every marker. Dark. <a href="{LIVE}race-browse.html?view=map">Live ↗</a></p>
    <p class="rv-scale">{SCALE_LABEL}</p>
    <ul>
      <li><b>Phone and tablet, full bleed:</b> the map fills the screen edge to edge under the controls bar and runs on behind the floating tab bar, with no frame or corner; the count is a small glass label over the map; Zoom in and Zoom out at the right edge, clear of the tab bar; the credit just above it.</li>
      <li><b>Framed clear of what floats over it:</b> the races fit with a padding measured from the count's label, the zoom, the tab bar, the Filters capsule and a desktop's cards, plus each marker's own reach (the label above the dot, half its width to each side). On a desktop with a race chosen nothing is recentred, so no race goes under the race card.</li>
      <li><b>The desktop map takes the pointer:</b> drag, the wheel and a trackpad's two-finger scroll or pinch, double-click, and a click on a marker. Until now the screen lay over the map (it was a layer below the screen's own ground), and only the keyboard reached it.</li>
      <li><b>A person's pointer</b> (second round): a trackpad's pinch and two-finger scroll zoom around the pointer at 1/40 (MapLibre's 1/100 felt sluggish); a click on a pin selects its race and scrolls its card into view; the map follows the pins when a filter changes them. Checked with Chrome's real input only, on the page and inside the viewer's scaled Desktop frame: clicks on Zoom in and out, the wheel, a pinch, a double-click, a cluster, a pin, and a filter applied through the Filters card.</li>
      <li><b>The check:</b> at 390, 820 and 1440, and 1440 with a race chosen, every marker and cluster is drawn whole inside the map, under nothing that floats over it, and a tap at its label lands on it; the zoom buttons take a tap; a click on open map reaches the canvas and the wheel zooms it; below a desktop the map spans the window; Log result keeps inside the top bar's margin. Proven by putting the old layer back: the check fails at 1440.</li>
    </ul>
  </header>
  <section class="rv-row"><h2>Bars over content (2026-12-15)</h2>
    <p>HIG Layout: extend content to fill the screen, with the controls and the bars on top of it rather than on the same plane, and a scroll edge effect instead of a background; iOS 26's Liquid Glass bars float over content. The map now runs edge to edge under the status bar, the header, the floating tab bar and the home indicator. The header is one floating glass panel: the desktop card's corners, glass, rim and shadow, with no band and no divider. Under the status bar a scroll edge effect fades out. The count sits as glass below the panel; Zoom in and out and the credit sit above the tab bar. The live map's fit allows for all of them, and the static fallback, which can't pan, starts below the panel. In the viewer, the phone and tablet pages fill the device's screen, clipped to its corners, with the status bar and the home indicator laid over them; the page gets the device's insets as <code>--safe-top</code> and <code>--safe-bottom</code>.</p>
    {bars}
  </section>
  <section class="rv-row"><h2>The live map, on load</h2><div class="rv-shots">{rows}</div></section>
  <section class="rv-row"><h2>The viewer: the status bar and the home strip in the page's ground</h2><p>They took a fixed white whenever the edge they sample had no ground of its own (the live map's canvas, a page still loading); they now take the page's own <code>--page</code>, and are sampled again after a tap or a scroll in the frame.</p><div class="rv-shots">{viewer}</div></section>
</main>
</body>
</html>
'''
open(os.path.join(UI, 'review-map.html'), 'w').write(page)
print(f'review-map: {len(shots)} shots, {viewer.count("<figure>")} viewer frames')
