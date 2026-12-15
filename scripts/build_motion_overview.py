"""Build public/motion-overview.html, the Lesson 11 overview (Animation & micro-interactions), on the lessons' template
(scripts/lesson_page.py), as the 08–10 pages are.

Run from anywhere:  python3 scripts/build_motion_overview.py      (build_stand.py runs it with the 08–10 pages)
Re-run after editing CLAUDE.md (→ Motion, → The interactive map), concept/concept.md (→ Lesson 11),
concept/key-decisions.md, design-system/tokens/tokens.css, animations/motion-inventory.md, or the frames in
ui/review-motion/ and ui/review-map/; the page is generated, never hand-edited, and every number is read from the files.

Visible: the hero (a short summary, a few numbers), the tokens (both levels, both modes, from tokens.css), the inventory
(every moment, from motion-inventory.md), the interactive map with its references, frames from the review pages, the key
decisions (Lesson 11 cards from concept/key-decisions.md), the deliberate decisions. Folded under "More": the final
check's table (from concept/concept.md), the review pages, the record step by step.
"""
import os, re
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_concept_overview as CO
import lesson_page as LP
ROOT, GH = CO.ROOT, CO.GH
md, inline, sections, esc = CO.md, CO.inline, CO.sections, CO.esc
read = lambda p: open(os.path.join(ROOT, p)).read()

CLAUDE = read('CLAUDE.md')
MOTION = sections(CLAUDE)['Motion']
CONCEPT = read('concept/concept.md')
TOK = read('design-system/tokens/tokens.css')
INV = read('animations/motion-inventory.md')
ST = LP.repo_stats()
LESSON = CONCEPT.split('## Lesson 11: animation and micro-interactions', 1)[1].split('\n## ', 1)[0]
anchor = lambda h: re.sub(r'\s', '-', re.sub(r'[^\w\s-]', '', h.lower()))

# ---------------------------------------------------------------- the tokens, read from tokens.css
roles_block = re.search(r'2b\. SEMANTIC: motion roles.*?:root\s*\{(.*?)\n\}', TOK, flags=re.S).group(1)
ROLES = re.findall(r'^\s*--([a-z0-9-]+):\s*([^;]+);\s*(?:/\*\s*(.*?)\s*\*/)?', roles_block, flags=re.M)
RM = dict(re.findall(r'--([a-z0-9-]+):\s*([^;]+);', re.search(r'@media \(prefers-reduced-motion: reduce\) \{\s*:root \{([^}]*)\}', TOK).group(1)))
PRIMS = re.findall(r'^\s*--((?:duration|curve|distance)-[a-z0-9-]+):\s*([^;]+);', TOK, flags=re.M)
prim_v = dict(PRIMS)
def resolve(v):
    m = re.fullmatch(r'var\(--([a-z0-9-]+)\)', v.strip())
    return prim_v.get(m.group(1), v) if m else v
first = lambda c: (c or '').split('. ')[0].split(' (')[0]
tok_rows = ''.join(f'<tr><td><code>--{n}</code></td><td><code>{esc(v.strip())}</code><br><span class="dim">{esc(resolve(v))}</span></td>'
                   f'<td>{esc(RM.get(n, "the same"))}</td><td>{inline(esc(first(c)))}</td></tr>' for n, v, c in ROLES)
tokens_body = (f'<p>Two levels, as color: {len(PRIMS)} primitives (raw durations, curves and distances) and {len(ROLES)} roles, the only '
               'motion a component reads. One block in <code>tokens.css</code> turns every move to zero under reduced motion and shortens '
               '<code>--dur-slow</code>, so what would slide dissolves in place.</p>'
               f'<div class="tbl-wrap"><table><thead><tr><th>Role</th><th>Value</th><th>Reduced motion</th><th>What it is for</th></tr></thead><tbody>{tok_rows}</tbody></table></div>')

# ---------------------------------------------------------------- the inventory, read from motion-inventory.md
INV_ROWS = [[c.strip() for c in l.strip().strip('|').split(' | ')] for l in INV.split('\n') if re.match(r'\| \d+ \|', l)]
inv_tr = ''.join(f'<tr><td>{r[0]}</td><td>{inline(esc(r[1]))}</td><td>{inline(esc(r[2]))}</td><td>{inline(esc(r[3]))}</td><td>{inline(esc(r[4]))}</td></tr>' for r in INV_ROWS)
inventory_body = (f'<p>{len(INV_ROWS)} moments, each a screen plus an action or a change of state, each with its job. Most animate; the rest stay '
                  'instant by decision (a page change to an error, the Selected state). Full table with the tone, the component and the decisions: '
                  f'<a href="{GH}animations/motion-inventory.md">animations/motion-inventory.md</a>.</p>'
                  f'<div class="tbl-wrap tbl-tall"><table><thead><tr><th>#</th><th>Moment</th><th>Width</th><th>Job</th><th>Duration</th></tr></thead><tbody>{inv_tr}</tbody></table></div>')

# ---------------------------------------------------------------- the interactive map
REFS = [('https://maplibre.org/maplibre-gl-js/docs/', 'MapLibre GL JS', 'the library: vector tiles drawn with WebGL, loaded only on Race browse\'s map'),
        ('https://openfreemap.org/', 'OpenFreeMap', 'the tiles: OpenMapTiles schema, no key, no cookies; free and as-is, attributed'),
        ('https://maplibre.org/maplibre-gl-js/docs/examples/fly-to-a-location/', 'Fly to a location', 'a chosen race: flyTo at --dur-slow'),
        ('https://maplibre.org/maplibre-gl-js/docs/examples/customize-camera-animations/', 'Customize camera animations', 'the duration and curve from our tokens'),
        ('https://maplibre.org/maplibre-gl-js/docs/examples/fit-a-map-to-a-bounding-box/', 'Fit a map to a bounding box', 'the filtered races at load, a cluster\'s races on a tap'),
        ('https://maplibre.org/maplibre-gl-js/docs/examples/create-and-style-clusters/', 'Create and style clusters', 'races close together, parted by a tap')]
MAP = sections(CLAUDE)['The interactive map']
map_pick = lambda k: md(next(b for b in re.split(r'\n(?=- \*\*)', MAP) if b.startswith('- **' + k)))
map_body = (LP.embed('wireframes/index.html#race-browse?width=desktop', 'Race browse on a desktop, live', 'tall',
                     '<p class="note">The viewer at Desktop 1440. Choose a race: the map flies to it, the race card arrives and the Filters capsule follows it.</p>')
            + map_pick('The behaviour') + map_pick('Fallback')
            + '<h3>References</h3><ul class="refs">' + ''.join(f'<li><a href="{u}">{esc(t)}</a> · {esc(d)}</li>' for u, t, d in REFS) + '</ul>')

# ---------------------------------------------------------------- frames from the review pages
def strip_frames(folder, files, title, note):
    imgs = ''.join(f'<a href="ui/{folder}/{f}"><img src="ui/{folder}/{f}" alt="{esc(title)}, {esc(lbl)}" loading="lazy"><span>{esc(lbl)}</span></a>'
                   for f, lbl in files if os.path.exists(os.path.join(ROOT, 'ui', folder, f)))
    return f'<figure class="fr"><figcaption><strong>{esc(title)}</strong> · {esc(note)}</figcaption><div class="fr-row">{imgs}</div></figure>'
frames_body = (strip_frames('review-motion', [('push-0.webp', 'before'), ('push-45.webp', 'during'), ('push-end.webp', 'after')],
                            'Race browse → Race detail, phone', 'the iOS push: the detail from the right, the list a third of the way left, dimmed')
               + strip_frames('review-motion', [('reduced-push-0.webp', 'before'), ('reduced-push-50.webp', 'during'), ('reduced-push-end.webp', 'after')],
                              'The same under reduced motion', 'no slide: a short dissolve in place')
               + strip_frames('review-motion', [('filters-open-0.webp', 'before'), ('filters-open-45.webp', 'during'), ('filters-open-end.webp', 'after')],
                              'Filters, phone', 'the sheet rises its own height, the scrim fades in, at --dur-slow')
               + strip_frames('review-motion', [('desk-fly-0.webp', 'before'), ('desk-fly-45.webp', 'during'), ('desk-fly-end.webp', 'after')],
                              'A race chosen, desktop', 'the map flies to it at --dur-slow, the race card arrives')
               + strip_frames('review-map', [('w390.webp', '390'), ('w820.webp', '820'), ('w1440.webp', '1440')],
                              'The live map at three widths', 'full bleed below a desktop, the races framed clear of everything that floats over the map')
               + '<p class="note">Every moment before, during and after: <a href="ui/review-motion.html">ui/review-motion.html</a> (durations ×10 in the shots only); '
                 'the map at every width: <a href="ui/review-map.html">ui/review-map.html</a>.</p>')

# ---------------------------------------------------------------- the deliberate decisions
DELIB = ['**Hover and pressed fills are instant**, as iOS highlights a control at once: a response, but not a move.',
         '**The MapLibre camera is the one exception** to transform and opacity: it runs only through `camera()`, reads its duration and curve from the tokens, and jumps under reduced motion.',
         '**Reduced motion keeps short dissolves** (at most 200ms) instead of cutting to instant, as iOS\'s Reduce Motion does.',
         '**Firefox gets instant page changes:** cross-document View Transitions are a progressive enhancement, and nothing breaks without them.',
         '**Log result keeps its 6px corners** in the desktop top bar, a recorded exception to C7: the desktop is a web app and its top bar follows web convention.',
         '**Sign in ↔ Create account changes the form\'s height at once** as its fields fade: the person changed the form, so the move is theirs.',
         '**`will-change: transform` stays on the map\'s markers:** MapLibre moves every marker on each frame of a pan or a zoom.']
delib_body = '<ul class="devs">' + ''.join(f'<li>{inline(d)}</li>' for d in DELIB) + '</ul>'

# ---------------------------------------------------------------- More: the final check, the review pages, the record
fc = re.search(r'^### The final check[^\n]*\n(.*?)(?=^### |\Z)', LESSON, flags=re.M | re.S)
assert fc, 'concept/concept.md: no "The final check" entry under Lesson 11'
fc_title = re.search(r'^### (The final check[^\n]*)', LESSON, flags=re.M).group(1)
fc_table = '\n'.join(l for l in fc.group(1).split('\n') if l.startswith('|'))
N_DEFECTS = len([l for l in fc_table.split('\n')[2:] if re.match(r'\| \d+ ', l)])
REVIEWS = [('ui/review-motion.html', 'Every moment, before, during and after'), ('ui/review-map.html', 'The live map at every width'),
           ('ui/review-card.html', 'The race card\'s Register and Close')]
REVIEWS = [r for r in REVIEWS if os.path.exists(os.path.join(ROOT, r[0]))]
reviews_body = '<div class="card-grid">' + ''.join(
    f'<a class="card-link" href="{h}"><span class="si-tag" style="color:var(--accent)">Review</span><span class="si-title">{esc(t)}</span><span class="si-desc">{h} →</span></a>' for h, t in REVIEWS) + '</div>'
heads = re.findall(r'^### (.+)$', LESSON, flags=re.M)
RECORD = [(h, GH + 'concept/concept.md#' + anchor(h), '') for h in heads]
MORE = (LP.fold(f'The final check: {N_DEFECTS} findings and what was done', md(fc_table) + f'<p class="note">From <a href="{GH}concept/concept.md#{anchor(fc_title)}">concept/concept.md → {esc(fc_title)}</a>.</p>', 'every finding, its fix or decision')
        + LP.fold(f'{len(REVIEWS)} review pages', reviews_body, 'frames and shots')
        + LP.fold('The record, step by step', LP.strip(RECORD), f'{len(RECORD)} entries in concept/concept.md → Lesson 11'))
decisions, n_dec = LP.key_decisions(11, inline)
summary = ('Motion only where it does a job: relating two states, showing a process, answering an action. Transform and opacity only, '
           'every value a token role, short dissolves under reduced motion; the live map\'s camera the one named exception.')
SECTIONS = ''.join([
    LP.section('tokens', 'Tokens', 'tag-d', 'The motion tokens, two levels', tokens_body),
    LP.section('inventory', 'Inventory', 'tag-t', 'Every moment and its job', inventory_body),
    LP.section('map', 'Live', 'tag-p', 'The interactive map', map_body),
    LP.section('frames', 'Frames', 'tag-f', 'Before, during and after', frames_body),
    LP.section('decisions', 'Decided', 'tag-t', 'Key decisions', decisions),
    LP.section('deliberate', 'Deliberate', 'tag-m', 'Deliberate decisions, not defects', delib_body),
    LP.section('more', 'More', 'tag-m', 'The rest of the record', MORE)])
STAGES = [('tokens', 'Tokens', 'The tokens'), ('inventory', 'Inventory', 'The inventory'), ('map', 'Live', 'The map'),
          ('frames', 'Frames', 'Frames'), ('decisions', 'Decided', 'Key decisions'), ('deliberate', 'Deliberate', 'Deliberate'), ('more', 'More', 'The record')]
STATS = [(len(ROLES), 'motion roles', 'the only motion a component reads'), (len(INV_ROWS), 'moments', 'in the inventory, each with its job'),
         (3, 'jobs', 'relationship, status, response'), (N_DEFECTS, 'findings', 'in the final check'),
         (len(ST['checks']), 'build checks', 'each stops the build')]
EXTRA_CSS = '''
  .dim{color:var(--text-faint); font-size:12.5px}
  .tbl-tall{max-height:520px; overflow:auto}
  .refs li{margin-bottom:6px}
  .fr{margin:0 0 26px}
  .fr figcaption{margin:0 0 8px; max-width:none; text-align:left; color:var(--text-dim)}
  .fr-row{display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:12px}
  .fr-row a{display:grid; gap:6px; color:var(--text-faint); font-size:12.5px; font-weight:700; text-decoration:none}
  .fr-row img{display:block; width:100%; height:auto; border:1px solid var(--border); border-radius:6px; background:#131518}
  .devs li{margin-bottom:8px}
  @media (max-width:640px){ .fr-row{grid-template-columns:1fr} }
'''
PAGE = LP.render(11, 'Animation & micro-interactions', 'motion-overview.html', '21 Nov – 15 Dec 2026', 'Motion with a job, and a live map', inline(summary),
    STATS, STAGES, None, None, SECTIONS, None, None, ['scripts/build_motion_overview.py', 'scripts/lesson_page.py'], extra_css=EXTRA_CSS)
open(os.path.join(ROOT, 'public/motion-overview.html'), 'w').write(PAGE)
print('motion overview: roles', len(ROLES), 'moments', len(INV_ROWS), 'decisions', n_dec, 'findings', N_DEFECTS, 'reviews', len(REVIEWS), 'bytes', len(PAGE))
