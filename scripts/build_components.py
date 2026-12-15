"""Bundle design-system/components/*.css into design-system/components/index.css, write design-system/index.css (tokens + components) and check the component rules (Lesson 8, step 3, 2026-10-27).

Run from anywhere:  python3 scripts/build_components.py      (build_stand.py runs it first; exit code 1 on a failure)

1. The bundle. Each component file holds its rules in blocks, and each block starts with a line `/* order NNNN */`.
   The number is the block's place in the cascade: the order ui/kit.css had before the split. One component's rules
   were spread over several places in that file, so a component can have several blocks. The bundle sorts every
   block of every file by its number and writes them into design-system/components/index.css, one file, so a page makes one request
   instead of an @import chain. index.css is generated: edit the component files, then run this.
2. The check. It fails when a component file:
   - reads a color primitive (--graphite-*, --amber-*, --coral-*, --black, --alpha-*; anything design-system/tokens/tokens.css defines
     as a raw color or an alpha) instead of a semantic role;
   - writes a hex color, a px value or a font name in a declaration (everything goes through var());
   - (step 5) writes a named or functional color (black, white, rgb(), hsl()) or a fixed color-scheme: a value the
     theme can't reach;
   - has text outside an order block (other than its header comment), or two blocks share a number.
   - (Lesson 10 step 3, 2026-11-15) has a width media query whose number isn't a breakpoint token's: a media query can't
     read var(), so `@media (min-width: …)` writes --bp-desktop's value from tokens.css, the one breakpoint, and only it;
     a width query is min-width only (the phone is the base, wider forms are added on top).
(Until step 4 it also derived design-system/map-data.css from ui/map.css. Since step 4, design-system/map-data.css is the map's own file,
written by scripts/concept/build_map.py, and ui/map.css is gone.)
"""
import os, re, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DS = os.path.join(ROOT, 'design-system')
C = os.path.join(DS, 'components')
TOK = open(os.path.join(DS, 'tokens/tokens.css')).read()
fails = []

# ---------------------------------------------------------------- the color primitives (read from tokens.css)
prims = re.split(r'^\s+2\. SEMANTIC: color roles\n\s+=+', TOK, maxsplit=1, flags=re.M)[0]   # the PRIMITIVES level, up to the SEMANTIC banner
COLOR_PRIM = {n for n, v in re.findall(r'^\s*--([a-z0-9-]+):\s*([^;]+);', prims, flags=re.M)
              if re.match(r'#[0-9A-Fa-f]{3,8}$', v.strip()) or n.startswith('alpha-')}
FONT_NAMES = set(re.findall(r'"([^"]+)"', ' '.join(v for n, v in re.findall(r'^\s*--(font-[a-z-]+):\s*([^;]+);', TOK, flags=re.M))))
assert COLOR_PRIM and FONT_NAMES, 'design-system/tokens/tokens.css: no color primitives or font names found'

# ---------------------------------------------------------------- read every component file into blocks
MARK = re.compile(r'^/\* order (\d{4}) \*/$', flags=re.M)
blocks = []
files = sorted(f for f in glob.glob(os.path.join(C, '*.css')) if os.path.basename(f) != 'index.css')
for f in files:
    name = os.path.basename(f)
    src = open(f).read()
    parts = MARK.split(src)
    if re.sub(r'/\*.*?\*/', '', parts[0], flags=re.S).strip():
        fails.append(f'{name}: text before its first order block')
    for key, text in zip(parts[1::2], parts[2::2]):
        blocks.append((int(key), name, text.strip('\n')))
    # the check, on declarations only (comments out; selectors such as #map-view are ids, not colors)
    code = re.sub(r'/\*.*?\*/', '', src, flags=re.S)
    for n in sorted(set(re.findall(r'var\(--([a-z0-9-]+)', code)) & COLOR_PRIM):
        fails.append(f'{name}: reads the color primitive --{n} (use a semantic role from design-system/tokens/tokens.css)')
    for decl in re.findall(r'[{;]\s*([a-z-]+\s*:[^;{}]+)', code):
        prop, val = decl.split(':', 1)
        if re.search(r'#[0-9A-Fa-f]{3,8}\b', val): fails.append(f'{name}: a hex color in "{decl.strip()[:80]}"')
        if re.search(r'(?<![\w-])-?\d*\.?\d+px\b', val): fails.append(f'{name}: a px value in "{decl.strip()[:80]}"')
        if any(fn in val for fn in FONT_NAMES) or (prop.strip() == 'font-family' and not re.fullmatch(r'\s*(var\(--[a-z0-9-]+\)|inherit)\s*', val)):
            fails.append(f'{name}: a font name in "{decl.strip()[:80]}"')
        # step 5: a component never fixes the appearance; color-scheme comes from :root (dark, or light under [data-theme])
        if prop.strip() == 'color-scheme' and val.strip() != 'inherit': fails.append(f'{name}: a fixed color-scheme in "{decl.strip()[:80]}" (inherit it)')
        if re.search(r'(?<![\w-])(black|white|rgba?\(|hsla?\()', val) and prop.strip() not in ('mask', '-webkit-mask'): fails.append(f'{name}: a named or functional color in "{decl.strip()[:80]}" (use a role)')
# ---------------------------------------------------------------- motion (Lesson 11 step 1, 2026-11-21; DESIGN.md → Motion)
# Two levels, like color: --duration-* and --curve-* are primitives; a component reads the motion roles only (--dur-*,
# --ease-*, --move-*, --loop-*), never a primitive or a number of its own. No spring, no overshoot, no bounce: every curve
# primitive is a cubic-bezier with both y values between 0 and 1, and no linear() spring. Only status loops: an animation
# runs `infinite` only on a --loop-* duration. Only transform and opacity animate: a transition on anything else is
# reported here, not yet blocking (the four hover fills and the large title bar's ground ease their color, Lesson 11 step 2).
MOTION_PRIM = {n for n in re.findall(r'^\s*--((?:duration|curve|distance)-[a-z0-9-]+):', prims, flags=re.M)}
MOTION_ROLES = re.search(r'2b\. SEMANTIC: motion roles.*?:root\s*\{(.*?)\n\}', TOK, flags=re.S)
assert MOTION_PRIM and MOTION_ROLES, 'design-system/tokens/tokens.css: no motion primitives or no "2b. SEMANTIC: motion roles" block'
MOTION_ROLE_NAMES = set(re.findall(r'^\s*--([a-z0-9-]+):', MOTION_ROLES.group(1), flags=re.M))
for n, v in re.findall(r'^\s*--(curve-[a-z0-9-]+):\s*([^;]+);', prims, flags=re.M):
    m = re.fullmatch(r'cubic-bezier\(\s*([-\d.]+),\s*([-\d.]+),\s*([-\d.]+),\s*([-\d.]+)\s*\)', v.strip())
    if not m: fails.append(f'tokens.css: --{n} is "{v.strip()}" (a curve is a cubic-bezier: no linear() spring, no keyword)')
    elif not all(0 <= float(y) <= 1 for y in (m.group(2), m.group(4))): fails.append(f'tokens.css: --{n} overshoots (a y value outside 0–1: a bounce)')
for n, v in re.findall(r'^\s*--([a-z0-9-]+):\s*([^;]+);', MOTION_ROLES.group(1), flags=re.M):
    if not re.fullmatch(r'var\(--((?:duration|curve|distance)-[a-z0-9-]+|space-\d+|alpha-\d+)\)', v.strip()) or (v.strip().startswith('var(--alpha-') and not n.startswith('opacity-')): fails.append(f'tokens.css: the motion role --{n} is "{v.strip()}" (a var() of a motion primitive or a spacing step)')
# Lesson 11 step 3 (2026-12-07): the motion check stops the build. A transition or an animation that doesn't read its
# duration and curve from the roles, a property other than transform and opacity (a transition, or a keyframe), a scale,
# or a move whose distance isn't a --move-* role (the one thing tokens.css's reduced-motion block turns to zero, so a move
# written any other way would still move under reduced motion) fails. So does a --dur-* or --move-* role missing from that
# block, and a page script that animates or writes a transition, an animation or a transform itself.
motion_seen, off_props, keyframes_seen = 0, [], 0
MOVERS = set()
RM = re.search(r'@media \(prefers-reduced-motion: reduce\) \{\s*:root \{([^}]*)\}', TOK)
RM_SET = dict((n, v.strip()) for n, v in re.findall(r'--([a-z0-9-]+):\s*([^;]+);', RM.group(1))) if RM else {}
if not RM: fails.append('tokens.css: no global reduced-motion block (@media (prefers-reduced-motion: reduce) { :root { … } })')
# Lesson 11 follow-ups (designer, 2026-12-07): under reduced motion every move goes to zero and what moved out of sight
# dissolves instead, so the durations stay, short: none past the base step (200ms)
PRIM_MS = {n: int(v) for n, v in re.findall(r'^\s*--(duration-\d+):\s*(\d+)ms;', prims, flags=re.M)}
ROLE_V = dict((n, v.strip()) for n, v in re.findall(r'^\s*--([a-z0-9-]+):\s*([^;]+);', MOTION_ROLES.group(1), flags=re.M))
def ms_of(v):
    m = re.fullmatch(r'var\(--(duration-\d+)\)', v.strip()); n = re.fullmatch(r'(\d+)ms', v.strip())
    return PRIM_MS.get(m.group(1)) if m else int(n.group(1)) if n else None
for n in sorted(MOTION_ROLE_NAMES):
    if n.startswith('move-') and not re.fullmatch(r'0(px|%)?', RM_SET.get(n, 'x')):
        fails.append(f'tokens.css: the reduced-motion block doesn\'t turn --{n} to zero (every move role goes to 0 there)')
    if n.startswith('opacity-') and RM_SET.get(n) != '0':
        fails.append(f'tokens.css: the reduced-motion block doesn\'t turn --{n} to 0 (what moved out of sight dissolves instead)')
    if n.startswith('dur-'):
        ms = ms_of(RM_SET.get(n, ROLE_V.get(n, '')))
        if ms is None or ms > 200: fails.append(f'tokens.css: under reduced motion --{n} is {ms}ms (a dissolve is short: at most the base step, 200ms)')
STRIP_FN = lambda sel: re.sub(r':(?:not|has|is|where)\((?:[^()]|\([^()]*\))*\)', '', sel)   # a selector without its :not()/:has()/:is(), so its subject is its own last compound
def bad_move(name, where, val):   # a transform that moves: only translations by a --move-* role (a sign allowed), or none
    v = re.sub(r'var\(--move-[a-z0-9-]+\)', 'M', val)
    if re.search(r'scale|skew|matrix|perspective', v): return f'{name} {where}: a scale or distortion in "{val.strip()[:70]}" (nothing scales; DESIGN.md → Motion)'
    if 'var(' in v or re.search(r'(?<![\w-])\d*\.?\d+(px|%|r?em|vh|vw|vmin|vmax|cq[a-z]+|ch)(?![\w%])', v):
        return f'{name} {where}: a move not read from a --move-* role in "{val.strip()[:70]}" (the reduced-motion block can\'t stop it)'
    return None
for f in files:
    name = os.path.basename(f)
    code = re.sub(r'/\*.*?\*/', '', open(f).read(), flags=re.S)
    for n in sorted(set(re.findall(r'var\(--([a-z0-9-]+)', code)) & MOTION_PRIM):
        fails.append(f'{name}: reads the motion primitive --{n} (use a motion role: --dur-*, --ease-*, --move-*, --loop-*)')
    # the keyframes: transform and opacity only; every move a --move-* role; a rotation only for a loop
    for kname, kbody in re.findall(r'@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}', code):
        keyframes_seen += 1
        for decl in re.findall(r'([a-z-]+)\s*:\s*([^;}]+)', kbody):
            prop, val = decl
            if prop not in ('transform', 'opacity'): fails.append(f'{name} @keyframes {kname}: animates {prop} (only transform and opacity)')
            elif prop == 'transform' and not re.fullmatch(r'\s*rotate\([^)]*\)\s*', val):
                e = bad_move(name, f'@keyframes {kname}', val)
                if e: fails.append(e)
        if re.search(r'var\(--move-(own|screen)', kbody) and not re.search(r'opacity\s*:\s*var\(--opacity-', kbody):
            fails.append(f'{name} @keyframes {kname}: moves out of sight without --opacity-away or --opacity-push-under (under reduced motion it must dissolve instead)')
    rules = re.findall(r'([^{};]+)\{([^{}]*)\}', re.sub(r'@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', code))
    subjects = set()
    for sel, body in rules:
        for prop, val in re.findall(r'(?:^|;)\s*((?:transition|animation)[a-z-]*)\s*:\s*([^;]+)', body):
            motion_seen += 1
            v = re.sub(r'var\(--[a-z0-9-]+\)', '', val)
            if re.search(r'(?<![\w-])\d*\.?\d+m?s\b', v): fails.append(f'{name}: a duration written as a number in "{prop}: {val.strip()[:70]}" (use --dur-* or --loop-*)')
            if re.search(r'cubic-bezier|linear\(|steps?\(|(?<![\w-])ease(-in|-out|-in-out)?(?![\w-])', v): fails.append(f'{name}: a curve written in place in "{prop}: {val.strip()[:70]}" (use --ease-*)')
            if re.search(r'(?<![\w-])linear(?![\w-])', v) and 'var(--loop-' not in val: fails.append(f'{name}: a linear curve in "{prop}: {val.strip()[:70]}" (linear only for a --loop-*: the spinner)')
            if 'infinite' in val and 'var(--loop-' not in val: fails.append(f'{name}: a loop that isn\'t status in "{prop}: {val.strip()[:70]}" (only --loop-* repeats)')
            if prop in ('transition', 'animation') and val.strip() != 'none':
                for part in val.split(','):
                    if not re.search(r'var\(--(dur|loop)-', part): fails.append(f'{name}: "{prop}: {part.strip()[:60]}" has no duration role (--dur-* or --loop-*)')
            if prop.startswith('transition') and prop not in ('transition-duration', 'transition-timing-function', 'transition-delay'):
                for part in val.split(','):
                    w = part.split()
                    if w and w[0] not in ('transform', 'opacity', 'none', 'translate'):
                        off_props.append(f'{name} {sel.strip()[:50]}: a transition on {w[0]} (only transform and opacity animate; a hover or pressed fill changes at once)')
                    if w and w[0] in ('transform', 'translate'):
                        for one in sel.split(','):
                            last = re.split(r'\s*[>+~ ]\s*', STRIP_FN(one).strip())[-1]
                            subjects.update(re.findall(r'\.([\w-]+)', last)[:1])   # the element that moves: its first class
    MOVERS.update(subjects)
    # every transform set on an element that transitions its transform is a move: a --move-* role, or none
    for sel, body in rules:
        for part in sel.split(','):
            last = re.split(r'\s*[>+~ ]\s*', STRIP_FN(part).strip())[-1]
            if set(re.findall(r'\.([\w-]+)', last)) & subjects:
                for val in re.findall(r'(?:^|;)\s*transform\s*:\s*([^;]+)', body):
                    e = bad_move(name, part.strip()[:50], val)
                    if e: fails.append(e)
                    if re.search(r'var\(--move-(own|screen)', val) and not re.search(r'opacity\s*:\s*var\(--opacity-', body):
                        fails.append(f'{name} {part.strip()[:50]}: moves out of sight without --opacity-away (under reduced motion it must dissolve instead)')
fails.extend(off_props)
# The page transitions (2026-12-15, Lesson 11 final check): the browser animates every view-transition pseudo-element
# by its own default (the group's 250ms ease of size and place, the old and new images' fade) unless the CSS sets it.
# For every view-transition name in use (root, and any view-transition-name a component gives), the group must be
# animation: none (nothing resizes) and the old and new images must be set, so only our roles move a page.
VT_CSS = '\n'.join(re.sub(r'/\*.*?\*/', '', open(f).read(), flags=re.S) for f in files)
VT_NAMES = {'root'} | set(re.findall(r'view-transition-name\s*:\s*([\w-]+)', VT_CSS)) - {'none', 'auto'}
for vn in sorted(VT_NAMES):
    grp = re.findall(r'([^{};]*::view-transition-group\(' + vn + r'\)[^{]*)\{([^}]*)\}', VT_CSS)
    if not any(re.search(r'animation\s*:\s*none', b) for _, b in grp):
        fails.append(f'::view-transition-group({vn}): not set to animation: none, so the browser\'s own animation (250ms, ease, its size and place) runs on every page change')
    for part in ('old', 'new'):
        if not re.search(r'::view-transition-' + part + r'\(' + vn + r'\)[^{]*\{[^}]*animation', VT_CSS):
            fails.append(f'::view-transition-{part}({vn}): no animation set, so the browser\'s own fade runs (set none, or one that reads the roles)')
print('build_components: motion · moving elements (a transition on transform): ' + ', '.join(sorted(MOVERS)))
# page scripts: motion is the CSS's. A script marks a state (a class, a data attribute) and the components move; it never
# animates or writes a transition, an animation, a transform or an opacity itself
SCRIPTS = [f for f in glob.glob(os.path.join(ROOT, 'wireframes', '*.html')) if not f.endswith('index.html')] + glob.glob(os.path.join(DS, 'tokens', '*.js')) + glob.glob(os.path.join(DS, 'components', '*.js')) + glob.glob(os.path.join(DS, 'patterns', '*.js')) + glob.glob(os.path.join(DS, 'examples', '*.html'))   # the product's screens and scripts (the viewer and the docs layer scale their frames: not product motion)
for f in SCRIPTS:
    for m in re.findall(r'\.animate\(\s*[\[{]|\.style\.(?:transition|animation|transform|opacity)\w*\s*=|setProperty\(\s*[\'"](?:transition|animation|transform|opacity)', open(f).read()):
        fails.append(f'{os.path.relpath(f, ROOT)}: a script that animates by itself ("{m.strip()}"): mark the state, let the component move')
# The MapLibre camera (Lesson 11, 2026-12-07): the one motion a script may run, named here. Every camera move goes
# through camera() in design-system/components/interactive-map.js, which reads its duration and curve from the tokens and
# jumps under reduced motion; no other script and no other place in that file moves the camera, nothing writes a
# duration of its own, and nothing sets MapLibre's essential: true (which would override reduced motion).
CAM = re.compile(r'\.(flyTo|easeTo|jumpTo|zoomIn|zoomOut|zoomTo|panTo|panBy|fitBounds|setZoom|setCenter|rotateTo|setBearing|setPitch|resetNorth)\(|map\[kind\]\(')
camera_calls = 0
for f in SCRIPTS:
    src = re.sub(r'/\*.*?\*/|//[^\n]*', '', open(f).read(), flags=re.S)
    rel = os.path.relpath(f, ROOT)
    body = ''
    if rel == 'design-system/components/interactive-map.js':
        m = re.search(r'function camera\(.*?\n  \}', src, flags=re.S)
        if not m: fails.append(f'{rel}: no camera() function (every camera move goes through it)')
        else: body = m.group(0); src = src.replace(body, '')
        if body and not ("token(role || '--dur-slow')" in body and "token('--ease-standard')" in body and 'reduce.matches' in body):
            fails.append(f'{rel}: camera() must read its duration and curve from the tokens and jump under reduced motion')
        camera_calls += len(CAM.findall(body))
    for m in CAM.finditer(src): fails.append(f'{rel}: a camera move outside camera() (".{m.group(1) or "map[kind]"}("): every move reads its duration and curve from the tokens there')
    if re.search(r'\bessential\b', src + body): fails.append(f'{rel}: names MapLibre\'s essential option (it would override reduced motion): never set it')
    if re.search(r'\bduration\s*:\s*\d', src + body): fails.append(f'{rel}: a duration written as a number (read it from the tokens)')
print(f'build_components: motion · {len(MOTION_PRIM)} primitives, {len(MOTION_ROLE_NAMES)} roles; {motion_seen} transitions and animations and {keyframes_seen} keyframes '
      f'read roles only, transform and opacity only, every move a --move-* role; under reduced motion every move is zero, what moved out of sight dissolves, and no duration passes 200ms; no script animates; the MapLibre camera only in camera() ({camera_calls} calls), from the tokens')

# ---------------------------------------------------------------- the breakpoint (Lesson 10 step 3, 2026-11-15; one since step 7)
# A media query can't read var(--bp-desktop): each width query repeats the number, and it must be the token's, so the two
# can't drift apart. Only min-width: the phone layout is the base and the desktop is added on top of it. One breakpoint
# since 2026-11-20 (Lesson 10 step 7): --bp-tablet changed nothing but caps that max-width does alone, and a breakpoint
# that changes nothing is redundant, so it went (a deliberate deviation from the lesson's two; concept.md → Step 7).
BP = {n: v.strip() for n, v in re.findall(r'^\s*--(bp-[a-z]+):\s*([^;]+);', TOK, flags=re.M)}
assert set(BP) == {'bp-desktop'}, ('tokens.css: one breakpoint, --bp-desktop', sorted(BP))
media_used = {}
for f in files:
    code = re.sub(r'/\*.*?\*/', '', open(f).read(), flags=re.S)
    for q in re.findall(r'@media\s*([^{]+)\{', code):
        for feat, val in re.findall(r'\(\s*((?:min-|max-)?width)\s*:\s*([^)]+)\)', q):
            hit = [n for n, v in BP.items() if v == val.strip()]
            if feat != 'min-width': fails.append(f'{os.path.basename(f)}: a {feat} query "@media {q.strip()}" (width queries are min-width only)')
            elif not hit: fails.append(f'{os.path.basename(f)}: "@media {q.strip()}" isn\'t the breakpoint token (--bp-desktop {BP["bp-desktop"]})')
            else: media_used[hit[0]] = media_used.get(hit[0], 0) + 1
        if re.search(r'\bwidth\s*[<>]', q): fails.append(f'{os.path.basename(f)}: a range query "@media {q.strip()}" (write min-width with the token\'s number)')

# A component adapts to its own width with a container query (Lesson 10 step 4, 2026-11-17), never the window's: below
# --stack-w it stacks its parts. The query can't read var() either, so it repeats --stack-w's number, as `width <` it.
STACK = re.search(r'^\s*--stack-w:\s*([^;]+);', TOK, flags=re.M).group(1).strip()
container_used = 0
for f in files:
    code = re.sub(r'/\*.*?\*/', '', open(f).read(), flags=re.S)
    for q in re.findall(r'@container\s*([^{]+)\{', code):
        m = re.fullmatch(r'\s*\(\s*width\s*<\s*([^)]+?)\s*\)\s*', q)
        if not m: fails.append(f'{os.path.basename(f)}: "@container {q.strip()}" (a container query is (width < --stack-w), the one width a component stacks below)')
        elif m.group(1) != STACK: fails.append(f'{os.path.basename(f)}: "@container {q.strip()}" isn\'t --stack-w ({STACK})')
        else: container_used += 1

# ---------------------------------------------------------------- the state roles (Lesson 9 step 3, 2026-11-05)
# Every state role (the "states" part of the SEMANTIC level) has a value in the dark :root and in the light block: a state
# with a value in one theme only is a defect. Then the dark roles' copy for [data-theme-scope="dark"], so one part of a
# page can show dark inside a light page (the docs' States grids show both themes side by side), is written into
# tokens.css between its markers: generated from the dark :root, so it can't drift.
MAIN = re.search(r'^:root \{(.*?)\n\}', TOK, flags=re.S | re.M).group(1)
SEM = MAIN.split('     2. SEMANTIC: color roles\n')[1]
code_of = lambda t: re.sub(r'/\*.*?\*/', '', t, flags=re.S)
DARK_ROLES = re.findall(r'^\s*(--[a-z0-9-]+):\s*([^;]+);', code_of(SEM), flags=re.M)
STATES = [n for n, _ in re.findall(r'^\s*(--[a-z0-9-]+):\s*([^;]+);', code_of(SEM.split('---------- states')[1]), flags=re.M)] if '---------- states' in SEM else []
LIGHT_BLOCK = re.search(r':root\[data-theme="light"\][^{]*\{(.*?)\n\}', TOK, flags=re.S).group(1)
LIGHT_NAMES = set(re.findall(r'^\s*(--[a-z0-9-]+):', code_of(LIGHT_BLOCK), flags=re.M))
assert STATES, 'design-system/tokens/tokens.css: no "---------- states" part in the SEMANTIC level'
for n in STATES:
    if n not in LIGHT_NAMES: fails.append(f'tokens.css: the state role {n} has a dark value and no light one (a state in one theme only)')
for n in LIGHT_NAMES:
    if n not in dict(DARK_ROLES): fails.append(f'tokens.css: the light block sets {n}, which has no dark value')
RT = re.search(r'@media \(prefers-reduced-transparency: reduce\) \{\n  :root \{(.*?)\n  \}', TOK, flags=re.S).group(1)
RT_ROLES = [l.strip() for l in code_of(RT).split('\n') if l.strip().startswith('--glass-') and 'blur' not in l]
SCOPE = ('/* dark-scope:start (generated by scripts/build_components.py from the dark roles above; do not edit by hand) */\n'
         '[data-theme-scope="dark"] {\n  color-scheme: dark;\n' + ''.join(f'  {n}: {v.strip()};\n' for n, v in DARK_ROLES) + '}\n'
         '@media (prefers-reduced-transparency: reduce) {\n  [data-theme-scope="dark"] {\n' + ''.join(f'    {l}\n' for l in RT_ROLES) + '  }\n}\n'
         '/* dark-scope:end */')
NEW_TOK = re.sub(r'/\* dark-scope:start.*?dark-scope:end \*/', lambda m: SCOPE, TOK, flags=re.S)
if '/* dark-scope:start' not in TOK: fails.append('tokens.css: no dark-scope markers')
elif NEW_TOK != TOK:
    open(os.path.join(DS, 'tokens/tokens.css'), 'w').write(NEW_TOK); TOK = NEW_TOK

keys = [k for k, _, _ in blocks]
for k in sorted({k for k in keys if keys.count(k) > 1}):
    fails.append(f'order {k:04d} is used by more than one block: ' + ', '.join(n for kk, n, _ in blocks if kk == k))

if fails:
    print(f'build_components: FAIL ({len(fails)})\n  ' + '\n  '.join(fails))
    sys.exit(1)

# ---------------------------------------------------------------- the bundle
blocks.sort()
out = ['/* design-system/components/index.css: GENERATED by scripts/build_components.py from design-system/components/*.css. Do not edit.',
       '   Every block of every component file, in its "order" number: the cascade of ui/kit.css before the split (Lesson 8).',
       '   Pages don\'t link it: it is the components half of design-system/index.css (design-system/README.md). */']
for k, name, text in blocks:
    out.append(f'\n/* ---- design-system/components/{name} · order {k:04d} ---- */\n{text}')
COMP = '\n'.join(out) + '\n'
open(os.path.join(C, 'index.css'), 'w').write(COMP)

# ---------------------------------------------------------------- the entry point (Lesson 9, step 1)
# design-system/index.css, the one file the product links: design-system/tokens/tokens.css, then the components bundle, in that order,
# as the two files were linked until step 1. One bundle, so a page makes one request, not an @import chain.
open(os.path.join(DS, 'index.css'), 'w').write(
    '/* design-system/index.css: GENERATED by scripts/build_components.py. Do not edit. The one file the product links:\n'
    '   design-system/tokens/tokens.css, then design-system/components/index.css, in that order (design-system/README.md). */\n\n'
    + TOK.rstrip('\n') + '\n\n' + COMP)

print(f'build_components: {len(STATES)} state roles, each in both themes; the dark scope written ({len(DARK_ROLES)} roles)')
print(f'build_components: pass · {len(files)} component files, {len(blocks)} blocks bundled into design-system/components/index.css in order, design-system/index.css written; '
      f'no color primitive ({len(COLOR_PRIM)} checked), hex, px or font name in design-system/components/; '
      f'width queries at the breakpoint tokens only (' + ', '.join(f'--{n} {BP[n]} ×{c}' for n, c in sorted(media_used.items())) + f'), container queries at --stack-w {STACK} only (×{container_used})')
