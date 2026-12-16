"""Write handoff/map.md, the correspondence map (Lesson 12 step 3, 2026-12-16): what each screen is built from.

Run from anywhere:  python3 scripts/build_handoff_map.py           writes handoff/map.md
                    python3 scripts/build_handoff_map.py --check   exit 1 if handoff/map.md isn't what the code gives
scripts/concept/build_stand.py runs --check on every build, so the map can't drift from the screens: after a change to a
screen, a component, a token or a microcopy row, run this script and ship the new map with the change.

Everything is read from the code, nothing is written by hand:
- the screens: every page in wireframes/ (not index.html, not the frozen _wireframe/), grouped by screen, the state
  pages (-empty, -error, -loading, -check-inbox) as its states;
- the zone: the nearest <!-- ZONE: name — … --> comment before the element;
- the component: ui/inventory.md → Showcase map, each component's classes; an element carrying one is one row
  (a <select> is a Pop-up select);
- the tokens it reads: every var(--…) in the component's own file in design-system/components/ (for a component with no
  file, the rules whose selector names its class), split by design-system/tokens/tokens.css into semantic roles
  (sections 2 and 2b) and primitives (section 1);
- the microcopy key: microcopy.md, the rows of that screen whose current line is a text, an aria-label, a placeholder,
  an alt or a title inside the element (inside a component nested in it, the inner one's);
- phone, tablet and desktop: whether the component's CSS changes at --bp-desktop (a min-width query) or by its own
  width (a container query); the presentation per screen is in handoff/spec/.
"""
import os, re, sys, glob, html
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'handoff', 'map.md')
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()

SCREENS = [   # file stem → screen name as microcopy.md names it; the order is sitemap.md's
    ('race-browse', 'Race browse', 'discover.md'), ('race-detail', 'Race detail', 'discover.md'),
    ('results-list', 'Results list', 'results.md'), ('log-result', 'Log result', 'log-result.md'),
    ('race-picker', 'Race picker', 'log-result.md'), ('result-detail', 'Result detail', 'results.md'),
    ('sign-in-sign-up', 'Sign in / Sign up', 'auth.md'), ('reset-password', 'Reset password', 'auth.md'),
    ('new-password', 'New password', 'auth.md'), ('profile', 'Profile', 'profile.md'),
]
STATES = ('empty', 'error', 'loading', 'check-inbox')
# where two inventory entries share a class, the more specific one names the element
PREFER = {'sheet': 'Modal sheet', 'forgot': 'Forgot password? link', 'filters-trigger': 'Filters trigger with count',
          'race': 'Detail section', 'state-msg': 'Full-screen gate error'}

# ---------------------------------------------------------------- the inventory: component → classes
INV = rd('ui/inventory.md')
sec = INV[INV.index('## Showcase map'):]; sec = sec[:sec.index('\n## ', 5)]
COMPONENTS, BY_CLASS = [], {}
for l in sec.split('\n'):
    if not l.startswith('| ') or l.startswith('| Role') or l.startswith('|---'): continue
    c = [x.strip() for x in l.strip().strip('|').split(' | ')]
    if len(c) != 6: continue
    name = re.sub(r'\*\*', '', c[1]); classes = re.findall(r'`([^`]+)`', c[3])
    COMPONENTS.append(name)
    for k in classes: BY_CLASS.setdefault(k, []).append(name)
for k, v in PREFER.items():
    assert k in BY_CLASS and v in BY_CLASS[k], f'PREFER: {k} → {v} is not in the Showcase map'
    BY_CLASS[k] = [v]
slug = lambda n: re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')

PAGE = 'Page text'   # not an inventory component: headings and running text styled by base.css and screen.css
# ---------------------------------------------------------------- tokens: roles and primitives
TOK = rd('design-system/tokens/tokens.css')
cut = re.search(r'(?m)^\s+2\. SEMANTIC: color roles\s*$', TOK).start()   # the section, not the header comment
LEVEL = {}
for m in re.finditer(r'(?m)^\s*(--[\w-]+)\s*:', TOK):
    LEVEL.setdefault(m.group(1), 'primitive' if m.start() < cut else 'role')

USES = {}   # token → the tokens its definitions name (every :root, both themes, the overrides): a role's primitives
for m in re.finditer(r'(?m)^\s*(--[\w-]+)\s*:([^;]*);', re.sub(r'/\*.*?\*/', '', TOK, flags=re.S)):
    USES.setdefault(m.group(1), set()).update(re.findall(r'var\((--[\w-]+)', m.group(2)))
def under(t, seen=None):   # every token t is built from, through any depth
    seen = set() if seen is None else seen
    for u in USES.get(t, ()):
        if u not in seen: seen.add(u); under(u, seen)
    return seen
# ---------------------------------------------------------------- components: the tokens each reads, how it adapts
def css_rules(css):   # (selector, body) for every rule, at any depth
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S); out = []; stack = []; buf = ''
    for ch in css:
        if ch == '{': stack.append(buf.strip()); buf = ''
        elif ch == '}':
            sel = stack.pop() if stack else ''
            out.append((sel, buf)); buf = ''
        else: buf += ch
    return out
ALL_RULES = []
for f in sorted(glob.glob(os.path.join(ROOT, 'design-system/components/*.css'))):
    if not f.endswith('index.css'): ALL_RULES += css_rules(open(f).read())
READS, ADAPTS = {}, {}
for name in COMPONENTS + [PAGE]:
    f = os.path.join(ROOT, 'design-system/components', slug(name) + '.css')
    if name == PAGE:
        src = '\n'.join(re.sub(r'/\*.*?\*/', '', rd(f'design-system/components/{x}.css'), flags=re.S) for x in ('base', 'screen'))
    elif os.path.exists(f):
        src = re.sub(r'/\*.*?\*/', '', open(f).read(), flags=re.S)
    else:   # no file of its own: the rules that name its class
        cls = [k for k, v in BY_CLASS.items() if name in v]
        src = '\n'.join(b for s, b in ALL_RULES if any(re.search(r'\.' + re.escape(k) + r'(?![\w-])', s) for k in cls))
    READS[name] = sorted(set(re.findall(r'var\((--[\w-]+)', src)))
    ADAPTS[name] = [w for w, pat in (('desktop', r'@media[^{]*min-width'), ('own width', r'@container')) if re.search(pat, src)]

# ---------------------------------------------------------------- microcopy: the lines per screen, and their keys
MC = rd('microcopy.md')
def norm(t):
    t = html.unescape(t); t = re.sub(r'\*\*|`', '', t).replace('’', "'").replace('“', '"').replace('”', '"')
    return re.sub(r'\s+', ' ', t).strip().strip('"').strip()
LINES = {}   # screen → [(regex, key, type, zone words)]
OURS = []    # (key, screen) of every line of ours, to list those no element carries
for l in MC.split('\n'):
    m = re.match(r'^\| (\d+) \|(.*)\| `([a-z0-9.-]+)` \|$', l)
    if not m: continue
    c = [x.strip() for x in re.split(r'(?<!\\)\|', m.group(2))]
    scr, mzone, before, after, source = c[0], c[1], c[2], c[3], c[-2]
    if '(removed' in after or not source.startswith('UI copy'): continue   # our words: not catalog, reference or user data
    OURS.append((m.group(3), scr))
    src = before if after in ('unchanged', '') else after
    parts = re.findall(r'\*\*(.+?)\*\*', src) or [src]   # a row may hold two lines: the visible label and its name
    screens = [x.strip() for x in re.split(r'[,;]\s*', scr)] + re.findall(r'also on ([A-Z][\w /]+?)\)', mzone)
    for line in parts:
      line = re.sub(r'\s*\(accessible name .*?\)$', '', norm(line))
      if not line or line in ('—', '-', '(none)'): continue
      pat = re.compile('^' + re.sub(r'\\<[^>]*\\>', '.+', re.escape(line)) + '$')   # case counts: "results" in "5 results" isn't the title
      for s in screens:
        LINES.setdefault(s, []).append((pat, m.group(3), m.group(3).split('.')[2], set(re.findall(r'[a-z]+', mzone.lower()))))
FITS = {   # where a text sits → the key types it can be
    'aria-label': {'a11y'}, 'placeholder': {'placeholder'}, 'alt': {'a11y', 'text'}, 'title': {'a11y', 'text', 'label'},
    'h': {'heading'}, 'button': {'button', 'a11y', 'nav', 'tab', 'link', 'option', 'row'},
    'a': {'link', 'nav', 'tab', 'button', 'row', 'text'}, 'label': {'label', 'row', 'option'}, 'option': {'option', 'value'},
}
def keys_for(screen, texts, zone):
    """The key of each text: the lines of that screen with these words, of a type that fits where the text sits;
    where several still fit, those whose microcopy.md zone shares a word with the element's zone."""
    found, zw = [], set(re.findall(r'[a-z]+', zone.lower()))
    for where, t in texts:
        t = norm(t)
        cand = [(k, typ, mz) for pat, k, typ, mz in LINES.get(screen, []) if pat.match(t)]
        if where in FITS: cand = [c for c in cand if c[1] in FITS[where]]
        near = [c for c in cand if c[2] & zw]
        for k, _, _ in (near or cand):
            if k not in found: found.append(k)
    return found

# ---------------------------------------------------------------- the pages: every element that carries a component
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
class Page(HTMLParser):
    """Each element that carries a component, with its zone and the texts inside it.
    The zone: a <!-- ZONE: name — … --> comment names the next element at its level (and all inside it), and the
    siblings after it that repeat its tag and class (the sample copies, one per race or result); an element
    no ZONE comment names takes its nearest ancestor's: its zone, or else its aria-label or id (list-view → list view)."""
    def __init__(self):
        super().__init__(convert_charrefs=True); self.stack = []; self.items = []; self.skip = 0; self.pending = None; self.glue = False
    def loose(self, zone):   # text outside every component: the page's own type (base.css, screen.css), one row per zone
        for it in self.items:
            if it['components'] == [PAGE] and it['zone'] == zone: return it
        it = {'zone': zone, 'components': [PAGE], 'texts': [], 'classes': {PAGE: ''}}; self.items.append(it); return it
    def owner(self):
        for e in reversed(self.stack):
            if e['item'] is not None: return e['item']
    def handle_comment(self, d):
        m = re.match(r'\s*ZONE:\s*(.*)', d, re.S)
        if m:
            z = re.split(r'\s+—\s+|\s*\(|:\s|\.\s|\n', m.group(1).strip())[0].strip().rstrip('.:')
            self.pending = [len(self.stack), z.replace('|', '/'), None]
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ('script', 'style', 'template'): self.skip += 1
        parent = self.stack[-1]['zone'] if self.stack else '—'
        sig = (tag, a.get('class'))
        if self.pending and self.pending[0] == len(self.stack) and self.pending[2] in (None, sig):
            zone = self.pending[1]; self.pending[2] = sig
        elif self.pending and self.pending[0] == len(self.stack): self.pending = None; zone = None
        else: zone = None
        if zone: pass
        elif parent != '—': zone = parent
        else:
            lab = a.get('aria-label') or (a.get('id') or '').replace('-', ' ')
            zone = lab if tag in ('main', 'nav', 'section', 'aside', 'header', 'footer', 'div', 'form', 'dialog', 'ul', 'ol') and lab else '—'
        names = []
        for k in (a.get('class') or '').split():
            names += [n for n in BY_CLASS.get(k, []) if n not in names]
        if tag == 'select': names += [n for n in BY_CLASS.get('<select', []) if n not in names]
        item = None
        if names and not self.skip:
            cls = (a.get('class') or '').split() + (['<select'] if tag == 'select' else [])
            item = {'zone': zone, 'components': names, 'texts': [],
                    'classes': {n: ' '.join(sorted(k for k in cls if n in BY_CLASS.get(k, []))) for n in names}}
            self.items.append(item)
        texts = [(k, a[k]) for k in ('aria-label', 'placeholder', 'alt', 'title') if a.get(k)]
        if item is None and not self.skip and texts and not self.owner(): self.loose(zone)['texts'] += texts
        self.glue = tag == 'wbr' and self.glue
        own = item or self.owner()
        if own and not self.skip: own['texts'] += texts
        where = 'h' if re.fullmatch(r'h[1-6]', tag) else tag if tag in ('button', 'a', 'label', 'option', 'dt', 'legend') else None
        where = {'dt': 'label', 'legend': 'label'}.get(where, where) or (self.stack[-1]['where'] if self.stack else 'text')
        if tag not in VOID: self.stack.append({'item': item, 'zone': zone, 'where': where})
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.stack: self.stack.pop()
    def handle_endtag(self, tag):
        if tag in ('script', 'style', 'template'): self.skip = max(0, self.skip - 1)
        if tag not in VOID and self.stack: self.stack.pop()
        self.glue = False
        if self.pending and self.pending[0] > len(self.stack): self.pending = None
    def handle_data(self, d):
        if self.skip or not d.strip(): return
        own = self.owner()
        if not own: own = self.loose(self.stack[-1]['zone'] if self.stack else '—')
        where = self.stack[-1]['where'] if self.stack else 'text'
        if self.glue and own['texts']: own['texts'][-1] = (own['texts'][-1][0], own['texts'][-1][1] + d)   # one text across <wbr>
        else: own['texts'].append((where, d))
        self.glue = True

def pages(stem):
    out = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'wireframes', stem + '*.html'))):
        b = os.path.basename(f)[:-5]; st = b[len(stem):].lstrip('-') or 'base'
        if st == 'base' or st in STATES: out.append((st, f))
    return out

# ---------------------------------------------------------------- the map
rows_by_screen, used_by = {}, {}
for stem, screen, spec in SCREENS:
    rows = {}
    for st, f in pages(stem):
        p = Page(); p.feed(open(f, encoding='utf-8').read())
        for it in p.items:
            ks = keys_for(screen, it['texts'], it['zone'])
            if it['components'] == [PAGE] and not ks: continue   # loose text with no line of ours: data, a sample
            for comp in it['components']:   # one element: its zone, component and classes; sample copies of it merge
                r = rows.setdefault((it['zone'], comp, it['classes'][comp]), {'keys': [], 'states': []})
                r['keys'] += [k for k in ks if k not in r['keys']]; r['states'].append(st)
                used_by.setdefault(comp, set()).add(screen)
    for (zone, comp, cls) in [k for k in rows if k[0] == '—']:   # an element a state page doesn't zone: its twin's zone
        twins = [k for k in rows if k[1:] == (comp, cls) and k[0] != '—']
        if len(twins) == 1:
            r, t = rows.pop((zone, comp, cls)), rows[twins[0]]
            t['keys'] += [k for k in r['keys'] if k not in t['keys']]; t['states'] += r['states']
    rows_by_screen[screen] = rows
MISSING = [f for f in glob.glob(os.path.join(ROOT, 'wireframes', '*.html')) if not f.endswith('index.html')
           and not any(os.path.basename(f) == s + '.html' or os.path.basename(f).startswith(s + '-') for s, _, _ in SCREENS)]
assert not MISSING, 'screens not in the map (add them to SCREENS): ' + ', '.join(MISSING)

def roles(comp): return [t for t in READS[comp] if LEVEL.get(t) == 'role']
def prims(comp): return [t for t in READS[comp] if LEVEL.get(t) == 'primitive']
def other(comp): return [t for t in READS[comp] if t not in LEVEL]
anchor = lambda n: 'c-' + slug(n)
code = lambda xs: ' '.join(f'`{x}`' for x in xs) if xs else '—'

out = []
w = out.append
w('# Correspondence map')
w('')
w('What every screen is built from, element by element: the zone, the design-system component, the tokens that component reads and the `microcopy.md` key of every line it carries. At the end, the reverse index: for every token, the components and screens where it stands, so that "if I change this token, what moves" has an answer.')
w('')
w('**Generated, never edited by hand:** `python3 scripts/build_handoff_map.py` writes this file from the code. The screens come from `wireframes/`, the components from `ui/inventory.md` → Showcase map, the tokens from `design-system/components/` and `design-system/tokens/tokens.css`, and the keys from `microcopy.md`. Every build runs it with `--check` and stops if this file is out of date. After a change to a screen, a component, a token or a line, run it and ship the new map with the change.')
w('')
w('**The rest of the handoff package:**')
w('- [`../voice.md`](../voice.md): how Onrace speaks: Forbidden, Dictionary, the Microcopy rules, the Principles.')
w('- [`../microcopy.md`](../microcopy.md): every product line, each with a stable key (the Keys column). Rendered and searchable in [`voice.html`](https://juliamakedonska.github.io/Onrace/voice.html).')
w('- [`spec/`](spec/README.md): the behavior of every flow.')
w('- [`onboarding-gaps.md`](onboarding-gaps.md): what isn\'t clear yet.')
w('')
w('**A new line for a screen not yet in the map:** write it in `microcopy.md` first, as a new row at the end with its screen, zone, type, source and a new key `<screen>.<zone>.<type>.<words>`, following `voice.md`. Then put it on the screen, run `python3 scripts/build_voice_html.py` and this script, and the line appears here under its screen.')
w('')
w('Rows cover the 10 screens in `wireframes/`. The Saved races example in `design-system/examples/` tests the system and isn\'t a screen, so it isn\'t mapped.')
w('')
w('**How to read a row:**')
w('- **Zone:** the screen region, from the page\'s `ZONE` comments.')
w('- **Component:** its name in `ui/inventory.md`. The link goes to its entry under Components below, with every token it reads.')
w('- **Roles read:** the semantic roles that component reads. Every component also reads primitives (spacing, radii, sizes); those are listed per component below.')
w("- **Keys:** the `microcopy.md` keys of Onrace's own lines the element carries (Source \"UI copy\"), in the order they appear. Catalog data, reference data and user-written text aren't ours to write, and a line a script writes isn't in the markup, so a row may have none. Sample copies of one element (one per sample race or result) are one row, with every key they carry.")
w('- **States:** the state pages the element appears on (`base`, `empty`, `error`, `loading`, `check-inbox`).')
w('- **Width:** "desktop" means the component\'s CSS changes at `--bp-desktop`; "own width" means it reflows by its own width (a container query at `--stack-w`). Below `--bp-desktop`, a tablet is the phone at the window\'s width. Each flow\'s spec describes what changes per screen, under Phone, tablet and desktop.')
w('')
w('## Screens')
w('')
w('| Screen | Pages | Rows | Spec |')
w('|---|---|---|---|')
for stem, screen, spec in SCREENS:
    w(f'| [{screen}](#{slug(screen)}) | {", ".join(st for st, _ in pages(stem))} | {len(rows_by_screen[screen])} | [`spec/{spec}`](spec/{spec}) |')
w('')
for stem, screen, spec in SCREENS:
    w(f'## {screen}')
    w('')
    w(f'Pages: {", ".join(f"`wireframes/{os.path.basename(f)}`" for _, f in pages(stem))}. Phone, tablet and desktop: [`spec/{spec}`](spec/{spec}) → Phone, tablet and desktop.')
    w('')
    w('| Zone | Component | Roles read | Keys | States | Width |')
    w('|---|---|---|---|---|---|')
    order = ['base'] + list(STATES)
    for (zone, comp, _), r in rows_by_screen[screen].items():
        ks = r['keys']; st = ', '.join(sorted(set(r['states']), key=order.index))
        w(f'| {zone} | [{comp}](#{anchor(comp)}) | {code(roles(comp))} | {code(ks)} | {st} | {", ".join(ADAPTS[comp]) or "—"} |')
    w('')
placed = {k for rows in rows_by_screen.values() for r in rows.values() for k in r['keys']}
names = [s for _, s, _ in SCREENS]
PREFIX = dict(zip(('browse', 'race', 'results', 'log', 'picker', 'result', 'signin', 'reset', 'newpass', 'profile'), names))
loose = [(k, PREFIX[k.split('.')[0]]) for k, _ in OURS if k not in placed and k.split('.')[0] in PREFIX]
w('## Lines no element carries')
w('')
w(f'{len(loose)} of Onrace\'s own lines on these screens aren\'t in any page\'s markup as written, so no row above carries them. A script writes them or fills in their slot (a search text, an email, a race name, a count), or they\'re a state\'s variant of a line. Find where each one stands from its row in `microcopy.md` (its zone and states) and from the flow\'s spec.')
w('')
w('| Screen | Keys |')
w('|---|---|')
for n in names:
    ks = [k for k, sc in loose if sc == n]
    if ks: w(f'| {n} | {code(ks)} |')
w('')
w('## Components')
w('')
w('Every component that stands on a screen, with every token it reads (from its file in `design-system/components/`).')
w('')
for comp in sorted(used_by):
    f = slug(comp) + '.css'
    src = f'`design-system/components/{f}`' if os.path.exists(os.path.join(ROOT, 'design-system/components', f)) else 'no file of its own: the rules that name its class'
    w(f'<a id="{anchor(comp)}"></a>**{comp}** ({src}). On: {", ".join(s for _, s, _ in SCREENS if s in used_by[comp])}.')
    w(f'- Roles: {code(roles(comp))}')
    w(f'- Primitives: {code(prims(comp))}')
    if other(comp): w(f'- Not in `tokens.css` (the map data or set by the component itself): {code(other(comp))}')
    if ADAPTS[comp]: w(f'- Changes with width: {", ".join(ADAPTS[comp])}')
    w('')
w('## Reverse index: token → what moves')
w('')
w('Every token that reaches a screen, with the components it moves and the screens they stand on. Roles first, then primitives. A component reads a token directly, or through a token built on it: a role is a `var()` of a primitive, so changing `--amber-78` moves every component that reads `--accent-fill`. "Through" names those tokens, in either theme. Change a token and every component in its row moves, on every screen in its row.')
w('')
idx, via = {}, {}
for comp in used_by:
    for t in READS[comp]:
        idx.setdefault(t, set()).add(comp)
        for u in under(t):
            idx.setdefault(u, set()).add(comp); via.setdefault(u, set()).add(t)
for level, title in (('role', 'Semantic roles'), ('primitive', 'Primitives'), (None, 'Not in tokens.css')):
    ts = sorted(t for t in idx if LEVEL.get(t) == level)
    if not ts: continue
    w(f'### {title}')
    w('')
    w('| Token | Through | Components | Screens |')
    w('|---|---|---|---|')
    for t in ts:
        comps = sorted(idx[t]); scr = [s for _, s, _ in SCREENS if any(s in used_by[c] for c in comps)]
        scr = 'all 10' if len(scr) == len(SCREENS) else ', '.join(scr)
        thr = sorted(v for v in via.get(t, ()) if LEVEL.get(v) == 'role') or sorted(via.get(t, ()))
        direct = any(t in READS[c] for c in used_by)
        thr = ('directly' + (', ' if thr else '') if direct else '') + (code(thr) if thr else '')
        w(f'| `{t}` | {thr} | {", ".join(f"[{c}](#{anchor(c)})" for c in comps)} | {scr} |')
    w('')
text = '\n'.join(out).rstrip() + '\n'

n_rows = sum(len(r) for r in rows_by_screen.values())
summary = f'{n_rows} rows on {len(SCREENS)} screens, {len(used_by)} components, {len(idx)} tokens in the reverse index'
if '--check' in sys.argv:
    have = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
    if have != text:
        print('check_handoff_map: FAIL, handoff/map.md is not what the screens, components, tokens and microcopy.md give now. '
              'Run python3 scripts/build_handoff_map.py and ship the new map with the change.')
        sys.exit(1)
    print(f'check_handoff_map: pass ({summary}; handoff/map.md matches the code)')
else:
    open(OUT, 'w', encoding='utf-8').write(text)
    print(f'handoff map: {summary}')
