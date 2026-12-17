"""Build public/handoff-overview.html, the Lesson 12 overview (Handoff), on the lessons' template
(scripts/lesson_page.py), as the 08–11 pages are. Lesson 12 is the last: the page marks the course done.

Run from anywhere:  python3 scripts/build_handoff_overview.py      (build_stand.py runs it with the 08–11 pages)
Re-run after editing handoff/ (README.md, spec/, a11y.md, onboarding-gaps.md), handoff/map.md (generated),
design-system/CONTRIBUTING.md (→ A new example), design-system/examples/ (report-race/, one-shot/ and its README.md),
concept/key-decisions.md (the Lesson 12 rows) or CLAUDE.md (→ Handoff); the page is generated, never hand-edited, and
every number is read from the files.

Visible: the hero (a short summary, a few numbers, the course done), the handoff package (one card per file, from
handoff/README.md), the fresh-eyes test (its two runs, what closed each stumble, what stayed as debt), the graduation
one-shot (live, the comparison with Lesson 9, what's missing, the retrospective as one chain), the key decisions (the
Lesson 12 cards from concept/key-decisions.md). Folded under "More": the release tags, the steps as commits.
"""
import os, re, glob, subprocess
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_concept_overview as CO
import lesson_page as LP
ROOT, GH = CO.ROOT, CO.GH
md, inline, sections, esc = CO.md, CO.inline, CO.sections, CO.esc
read = lambda p: open(os.path.join(ROOT, p)).read()

ST = LP.repo_stats()
HREADME = read('handoff/README.md')
GAPS = read('handoff/onboarding-gaps.md')
MAP = read('handoff/map.md')
A11Y = read('handoff/a11y.md')
ONESHOT = read('design-system/examples/one-shot/README.md')
CONTRIB = read('design-system/CONTRIBUTING.md')

def h2(text, title):
    m = re.search(r'^## ' + re.escape(title) + r'[^\n]*\n(.*?)(?=^## |\Z)', text, flags=re.M | re.S)
    assert m, f'no "## {title}" section'
    return m.group(1).strip()
def h3(text, title):
    m = re.search(r'^### ' + re.escape(title) + r'[^\n]*\n(.*?)(?=^### |^## |\Z)', text, flags=re.M | re.S)
    assert m, f'no "### {title}" section'
    return m.group(1).strip()
bullets = lambda t: [b for b in re.split(r'\n(?=- )', t) if b.startswith('- ')]

# ---------------------------------------------------------------- the numbers
SPECS = sorted(p for p in glob.glob(os.path.join(ROOT, 'handoff/spec/*.md')) if not p.endswith('README.md'))
MAP_ROWS = int(re.search(r'(\d+) rows', subprocess.run([sys.executable, os.path.join(ROOT, 'scripts/build_handoff_map.py'), '--check'],
                                                     capture_output=True, text=True).stdout).group(1))
A11Y_ITEMS = len(re.findall(r'^## \d+\.', A11Y, flags=re.M)) or len(re.findall(r'^## ', A11Y, flags=re.M))
DEBT = h2(GAPS, 'Debt')
DEBT_N = len([l for l in DEBT.split('\n') if l.startswith('- ')])
KEYS = len(re.findall(r'\| `[a-z0-9-]+(?:\.[a-z0-9-]+)+` \|$', read('microcopy.md'), flags=re.M))
TAGS = subprocess.run(['git', '-C', ROOT, 'tag', '-n1', '--list', 'v1.*'], capture_output=True, text=True).stdout.strip().split('\n')
TAGS = [t for t in TAGS if t.strip()]

# ---------------------------------------------------------------- the package, from handoff/README.md
PKG = [('handoff/spec/', 'Behavior spec', f'{len(SPECS)} key flows, the same seven sections each: what happens, in what order, on what condition.'),
       ('handoff/map.md', 'Correspondence map', f'{MAP_ROWS} rows: each screen element, its component, the token roles it reads and its microcopy keys; the reverse index from token to screens. Generated, checked for drift.'),
       ('handoff/a11y.md', 'Accessibility', f'{A11Y_ITEMS} items built in Lessons 7–11, each with where it lives and the build check or the manual step that proves it.'),
       ('handoff/onboarding-gaps.md', 'Onboarding gaps', f'What the repo doesn\'t make clear, the behavior the prototype doesn\'t define, and {DEBT_N} debt items, listed, not fixed.'),
       ('voice.md', 'Voice', 'The rulebook: Forbidden, Dictionary, Microcopy, Principles, in that precedence.'),
       ('microcopy.md', 'Microcopy', f'Every product line with a stable key ({KEYS} keys); the key is the reference.'),
       ('README.md', 'The root README', 'The living index: one short section per question, from research to handoff, and how to run it from a clean clone.')]
for p, _, _ in PKG:
    assert os.path.exists(os.path.join(ROOT, p)), p
    assert p == 'README.md' or p.split('/')[-1].rstrip('/') in HREADME or p in ('handoff/spec/',), f'handoff/README.md no longer lists {p}'
pkg_body = ('<p>Everything a developer needs to build the product without the designer in the room. Each file cites the others '
            '(a microcopy key, a component, a token role, a motion moment) and copies none of them.</p><div class="card-grid">'
            + ''.join(f'<a class="card-link" href="{GH}{p}"><span class="si-tag" style="color:var(--accent)">{esc(p)}</span>'
                      f'<span class="si-title">{esc(t)}</span><span class="si-desc">{esc(d)}</span></a>' for p, t, d in PKG) + '</div>'
            + '<p class="note">The index of the package: <a href="' + GH + 'handoff/README.md">handoff/README.md</a>. '
              'The live product is the <a href="wireframes/index.html">screen viewer</a>, the live showcase the '
              '<a href="design-system/docs/index.html">design-system docs</a>.</p>')

# ---------------------------------------------------------------- the fresh-eyes test
RUNS = [('Run 1', 25, 'mostly missing docs',
         'Closed in the docs: <code>design-system/CONTRIBUTING.md</code> → A new example (files and the <code>?v=</code> stamp, building on '
         'a product screen, widths, keys and words, the nearest flow, the Overview list, where gaps go, the checks), the fast checks in the root '
         '<code>README.md</code>, pointers in <code>handoff/README.md</code> and <code>handoff/spec/README.md</code>. Its work was discarded.'),
        ('Run 2', 25, 'mostly product questions',
         'On the fixed docs. Docs closed: <code>desktop.js</code> and <code>data-desktop-home</code> on a copied detail page, photo sizes, '
         'finding a class, a key\'s words and type, Log result as the model for sending and error, a subfolder on the Overview list. '
         'The rest became debt (below). Its example was kept: <code>design-system/examples/report-race/</code>.')]
runs_tr = ''.join(f'<tr><td class="nw"><strong>{r}</strong></td><td>{n}</td><td>{esc(k)}</td><td>{c}</td></tr>' for r, n, k, c in RUNS)
FE = h3(GAPS, 'Found by the fresh-eyes test')
fe_debt = [b for b in bullets(FE) if not b.startswith('- **Closed')]   # a gap closed since stays in the file, not in the debt shown here
CHECKS_NOW = [b for b in fe_debt if 'subfolder are unchecked' in b or 'Examples in a subfolder' in b]
fe_body = (f'<p>A subagent that saw only <code>README.md</code> and <code>handoff/</code> built a feature the product doesn\'t have, '
           '"Report a problem with this race", from the system alone, and logged every stumble, guess and invention. A stumble in the docs was '
           'closed in the docs; a question the product never answered became a line of debt, not new work.</p>'
           f'<div class="tbl-wrap"><table><thead><tr><th>Run</th><th>Entries</th><th>What they were</th><th>What closed them</th></tr></thead><tbody>{runs_tr}</tbody></table></div>'
           + LP.embed('design-system/examples/report-race/report-race.html?report=1', 'Report a problem, the example the second run built', 'phone')
           + f'<h3>Left as debt ({len(fe_debt)})</h3>' + md('\n'.join(fe_debt))
           + f'<p class="note">From <a href="{GH}handoff/onboarding-gaps.md">handoff/onboarding-gaps.md</a> → Debt → Found by the fresh-eyes test.</p>')

# ---------------------------------------------------------------- the graduation one-shot
CHAIN = h2(ONESHOT, 'The course as one chain')
COMPARE = h2(ONESHOT, 'Against the Lesson 9 version')
MISSING = h2(ONESHOT, 'Missing (not invented)')
JOB = h2(ONESHOT, 'The job, and why this one')
miss_n = len(re.findall(r'^\d+\. ', MISSING, flags=re.M))
oneshot_body = ('<p>Every job in <code>research/jtbd.md</code> has a product screen but one: Related job 2, choosing races by where they are. '
                'Its only screen was the Lesson 9 example, Saved races, so Saved races was rebuilt from scratch in one pass, from the system alone, '
                'without opening the Lesson 9 pages; they were read only afterwards, for the comparison.</p>'
                + '<div class="two-up">'
                + LP.embed('design-system/examples/one-shot/saved-races.html', 'Saved races, the one-shot', 'phone')
                + LP.embed('design-system/examples/saved-races.html', 'Saved races, Lesson 9', 'phone') + '</div>'
                + '<p class="note">States: <a href="design-system/examples/one-shot/saved-races-loading.html?run=1">loading</a> · '
                  '<a href="design-system/examples/one-shot/saved-races-empty.html">empty</a> · '
                  '<a href="design-system/examples/one-shot/saved-races-error.html">error</a>; on a desktop, '
                  '<a href="design-system/examples/one-shot/saved-races.html?race=hyrox-dallas">a race chosen</a>.</p>'
                + '<h3>Against the Lesson 9 version</h3>' + md(COMPARE)
                + '<h3>The course as one chain</h3>' + md(CHAIN)
                + LP.fold(f'What was missing: {miss_n} items, none invented', md(MISSING), 'components, words and data, each recorded where it belongs'))

# ---------------------------------------------------------------- More: the tags, the steps
LOG = subprocess.run(['git', '-C', ROOT, 'log', '--reverse', '--format=%h\t%ad\t%s', '--date=short', '--since=2026-12-15'],
                     capture_output=True, text=True).stdout.strip().split('\n')
STEPS = [l.split('\t') for l in LOG if '\tLesson 12' in l]
TOOLING = {'8c1ff88': ('Tooling, not a step', 'The Chrome guard: the browser checks close Chrome and never hang (CLAUDE.md → Handoff: its message calls it step 3)')}
steps_tr = ''.join(f'<tr><td><a href="https://github.com/JuliaMakedonska/Onrace/commit/{h}"><code>{h}</code></a></td><td>{d}</td>'
                   f'<td>{esc(TOOLING.get(h, (s.split(": ", 1)[0],))[0])}</td><td>{esc(TOOLING[h][1] if h in TOOLING else (s.split(": ", 1) + [""])[1].split(". ")[0])}</td></tr>' for h, d, s in STEPS)
tags_body = '<ul class="devs">' + ''.join(f'<li><code>{esc(t.split()[0])}</code> · {esc(" ".join(t.split()[1:]))}</li>' for t in TAGS) + '</ul>'
MORE = (LP.fold(f'{len(TAGS)} release tags', tags_body, 'the handed-off state and what came after it')
        + LP.fold(f'The steps: {len(STEPS)} commits', f'<div class="tbl-wrap"><table><thead><tr><th>Commit</th><th>Date</th><th>Step</th><th>What</th></tr></thead><tbody>{steps_tr}</tbody></table></div>', 'each step as it shipped'))

decisions, n_dec = LP.key_decisions(12, inline)
summary = ('The product handed off as files a developer reads without the designer: the behavior spec, the correspondence map, '
           'accessibility, the gaps, the words. Then tested twice: a fresh pair of eyes building from the docs alone, and a whole screen '
           'rebuilt in one pass from the system.')
CARDS = '<p class="course-done"><span class="pill pill--done">Course done</span> Lesson 12 of 12, the last. <code>v1.0</code> is the handed-off state.</p>'
SECTIONS = ''.join([
    LP.section('package', 'Package', 'tag-d', 'The handoff package', pkg_body),
    LP.section('fresh-eyes', 'Tested', 'tag-t', 'The fresh-eyes test', fe_body),
    LP.section('one-shot', 'One-shot', 'tag-p', 'The graduation one-shot', oneshot_body),
    LP.section('decisions', 'Decided', 'tag-t', 'Key decisions', decisions),
    LP.section('more', 'More', 'tag-m', 'The rest of the record', MORE)])
STAGES = [('package', 'Package', 'The package'), ('fresh-eyes', 'Tested', 'Fresh eyes'), ('one-shot', 'One-shot', 'The one-shot'),
          ('decisions', 'Decided', 'Key decisions'), ('more', 'More', 'The record')]
STATS = [(len(SPECS), 'flows specified', 'seven sections each'), (MAP_ROWS, 'map rows', 'element → component → tokens → keys'),
         (sum(n for _, n, _, _ in RUNS), 'stumbles', 'two fresh-eyes runs'), (miss_n, 'gaps listed', 'by the one-shot, none invented'),
         (len(ST['checks']), 'build checks', 'each stops the build')]
EXTRA_CSS = '''
  .devs li{margin-bottom:8px}
  td.nw{white-space:nowrap}
  .two-up{display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 300px), 392px)); gap:16px}
  .two-up .embed{margin:14px 0 0}
  .embed--phone iframe{height:min(82vh, 844px); min-height:560px}
  .course-done{display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin:22px 0 0; color:var(--text-dim)}
  .pill--done{color:var(--accent); border-color:var(--accent)}
'''
PAGE = LP.render(12, 'Handoff', 'handoff-overview.html', '16 – 17 Dec 2026', 'Handed off, then tested', inline(summary),
    STATS, STAGES, None, None, SECTIONS, None, None, ['scripts/build_handoff_overview.py', 'scripts/lesson_page.py'], extra_css=EXTRA_CSS, cards=CARDS)
open(os.path.join(ROOT, 'public/handoff-overview.html'), 'w').write(PAGE)
print('handoff overview: flows', len(SPECS), 'map rows', MAP_ROWS, 'debt', DEBT_N, 'decisions', n_dec, 'steps', len(STEPS), 'tags', len(TAGS), 'bytes', len(PAGE))
