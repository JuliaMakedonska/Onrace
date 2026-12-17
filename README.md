# Onrace

An interactive map of races for hybrid athletes, plus a personal archive of official race results with links to source. The product brief, the scope and every rule: [`CLAUDE.md`](./CLAUDE.md).

This page is an index: one section per question, each pointing to where the answer lives. Keep it short; update a link when a file moves.

## The live product

The product is still a prototype: 10 screens and 35 states as static pages in [`wireframes/`](./wireframes/). [`src/`](./src/) is the untouched Vite scaffold, so the site's root page isn't the product. Open the product in the **[screen viewer](https://juliamakedonska.github.io/Onrace/wireframes/)**, with Phone / Tablet / Desktop and its states. The design system's docs, a page per component, are at **[`design-system/docs/`](https://juliamakedonska.github.io/Onrace/design-system/docs/)**.

**GitHub Pages is canonical** (`juliamakedonska.github.io/Onrace/`): `.github/workflows/deploy.yml` builds `public/` with Vite on every push to `main`, and `scripts/ship.sh` waits for that run. **Vercel is a mirror** (`onrace-five.vercel.app`): its GitHub integration deploys the same build on the same push. Nothing in the repo configures it, and `ship.sh` doesn't wait for it ([`handoff/onboarding-gaps.md`](./handoff/onboarding-gaps.md) → 2).

## Run it and its checks

1. **Install:**
   - Python 3.9 or later, standard library only.
   - Node 18 or later.
   - Google Chrome, at `/Applications/Google Chrome.app` on a Mac or `/usr/bin/google-chrome` or `chromium` on Linux. The checks drive it headless; there's no Playwright.
   - `gh`, signed in (`gh auth login`); only `ship.sh` needs it.
   - The checks need no `npm install`. `npm ci` is only for the Vite build the deploy runs.
2. **Clone, then set the hooks once:** `git clone https://github.com/JuliaMakedonska/Onrace.git && cd Onrace && git config core.hooksPath scripts/hooks`.
3. **View the product:** `python3 -m http.server 8000` in the repo root, then open http://localhost:8000/wireframes/. Any static server at the root works; `npm run dev` serves the scaffold, not the product.
4. **The fast checks, each on its own, while you work** (seconds each):
   - `python3 scripts/check_kit.py`: screens, docs and examples on the components, every word in `microcopy.md`.
   - `python3 scripts/check_names.py`: names that exist.
   - `python3 scripts/check_links.py`: no missing file.
   - `python3 scripts/build_voice_html.py`: after a `microcopy.md` change.
   - `python3 scripts/build_handoff_map.py --check`: the map matches the code.
   The browser checks (overflow, focus, the docs' stages, the live map, motion) run only in the full build.
5. **Run the build and every check without shipping:** `python3 scripts/concept/build_stand.py`. It needs network access (Google Fonts, the map's library and tiles) and takes about 25 minutes. It ends with `build: every check passed`, and on a clean clone it changes one file: `.impeccable/design.json`, whose `generatedAt` time it rewrites on every run. That's expected; `ship.sh` commits it with your change. A check that can't find Chrome is reported "SKIPPED", and then nothing can be committed.

Changes leave the machine only through `scripts/ship.sh "message"`: it builds, commits, pushes and waits for the deploy. A commit is refused when its tree isn't the one the last passing build stamped in `.build-ok`. So a failed build, a skipped check or an edit made after the build means no commit; the hooks enforce this, with no `--no-verify`. Setup details and exit codes: [`handoff/onboarding-gaps.md`](./handoff/onboarding-gaps.md) → 3 and 11, and [`CLAUDE.md`](./CLAUDE.md) → Shipping.

## The design system

Everything a screen shows comes from [`design-system/`](./design-system/README.md):
- [`tokens/`](./design-system/tokens/README.md): the values, as primitives and semantic roles.
- [`components/`](./design-system/components/README.md): one CSS file per component, built into `index.css`, the one file a page links.
- [`patterns/`](./design-system/patterns/README.md): compositions that stand on three or more screens.
- [`examples/`](./design-system/examples/README.md): screens the product doesn't have, built to test the system.

Anything new goes into the system first, then onto a screen: [`CONTRIBUTING.md`](./design-system/CONTRIBUTING.md). It also covers building a new example: files, words and keys, widths, and which flow to follow. What the system is, documented from the code: [`DESIGN.md`](./DESIGN.md). The decisions behind it, dated: [`concept/concept.md`](./concept/concept.md).

## Building it: the handoff

Start at [`handoff/README.md`](./handoff/README.md):
- [`handoff/spec/`](./handoff/spec/README.md): what each flow does, step by step, including what a static screen can't show.
- [`handoff/map.md`](./handoff/map.md): what each screen is built from, element by element, and which screens and components move when a token changes. It's generated, and the build stops if it drifts.
- [`handoff/a11y.md`](./handoff/a11y.md): the accessibility already built, and how to check it.

## The words

[`voice.md`](./voice.md) is how Onrace speaks: what's forbidden, the Dictionary, the rules per element type, the principles. [`microcopy.md`](./microcopy.md) holds every product line with a stable key, and the key is what specs and code cite. Both are rendered, searchable, in [`voice.html`](https://juliamakedonska.github.io/Onrace/voice.html). Change `microcopy.md` first, then run `scripts/build_voice_html.py`.

## Responsive and motion

[`DESIGN.md`](./DESIGN.md) → Width and → Motion are the spec. Width: one breakpoint, `--bp-desktop`; below it every width is the phone's, and from it the product is a web app. Motion: animation only where it has a job, under reduced motion too. The per-screen decisions behind them: [`responsive/width-audit.md`](./responsive/width-audit.md) and [`animations/motion-inventory.md`](./animations/motion-inventory.md).

## The research trail

Why the product is what it is, in the order it was worked out:
1. [`research/research.md`](./research/research.md): competitors and findings.
2. [`research/personas.md`](./research/personas.md) and [`research/jtbd.md`](./research/jtbd.md): who it's for and their jobs. Much of this is still a `[?]` hypothesis.
3. [`sitemap.md`](./sitemap.md) and [`flows.md`](./flows.md): the IA, rendered in [`ia.html`](https://juliamakedonska.github.io/Onrace/ia.html).
4. [`wireframes/`](./wireframes/README.md): the screens, with their rules in `_conventions.md` and `_screens.md`.

## History, not product

These record how the work was done; don't build from them:
- The [workspace](https://juliamakedonska.github.io/Onrace/workspace.html), with one overview page per lesson (`public/*-overview.html`, built by `scripts/build_*_overview.py`).
- The before/after review pages (`ui/review-*.html`).
- The concept stand (`concept/concept.html`).
- The frozen Lesson 5 wireframes ([`wireframes/_wireframe/`](./wireframes/_wireframe/README.md)), never edited.
- `design-system/tokens/tokens-audit.md`.

When one of these disagrees with the files above, the files win.

## Open debt

What isn't clear yet, the behavior the prototype doesn't define, and the known debt (flaky checks, accessibility never tried on a device, the backlog): [`handoff/onboarding-gaps.md`](./handoff/onboarding-gaps.md). The design system's own open items: [`design-system/backlog.md`](./design-system/backlog.md). Where a new gap goes: what the system lacks goes to the backlog; what the product doesn't define goes to `onboarding-gaps.md`.
