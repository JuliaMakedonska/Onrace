# Onboarding gaps

Lesson 12, step 1 (2026-12-16). I read this repository as a new developer who attended none of the lessons: from `README.md` to `CLAUDE.md`, `design-system/`, `wireframes/`, `scripts/` and the deploy. Below is every question I couldn't answer from the repo without someone explaining it out loud. **Nothing here is fixed.** This list sets the order of the handoff: each gap names what I found, what's unclear and where a newcomer goes wrong. The debt carried in from earlier lessons is listed at the end. It is recorded here, not fixed.

The order runs from what blocks the first hour (what is the product, how do I run it) to what blocks the first change (how do I add a screen, a token or a word).

---

## 1. What is the product, and where does it start?

**What I found.** `README.md` says "Live app: https://juliamakedonska.github.io/Onrace/". That URL serves the Vite scaffold (`index.html` → `src/main.js`, `counter.js`, the template's title "onrace"), not Onrace. The screens live in `wireframes/*.html` (10 screens, 35 state pages), with `wireframes/index.html` as their viewer. `CLAUDE.md` → Status says "Pre-implementation … `src/` is still the Vite scaffold". The README calls `workspace.html` "the project's entry point" and links it on `onrace-five.vercel.app`, not on GitHub Pages.

**Unclear:**
- **Which thing is "the product".** The `wireframes/` pages are full HTML/CSS/JS screens with sample data, live flows and a design system. Are they the product, a prototype to port into React (`CLAUDE.md` → Tech stack), or the spec for it? A developer needs to know whether to write React components that read `design-system/index.css`, or to keep extending the static pages.
- **The name "wireframes".** The current, painted screens live in a folder called `wireframes/`, and the viewer's mode for them is "Design". "Wireframe" is the frozen Lesson 5 snapshot in `wireframes/_wireframe/`. Without the history, the folder name says the opposite of what it holds.
- **Which entry point.** There are at least four: the Pages root (scaffold), `workspace.html` (the lessons), `wireframes/index.html` (the screen viewer) and `design-system/docs/` (the system). The README links all four and doesn't rank them.

**Since step 5 (2026-12-16):** the README says where the product starts, the screen viewer, and no longer links the Vite scaffold as the "Live app".

## 2. Which deploy is the product?

**What I found.** Two hosts serve the site:
- **GitHub Pages** (`juliamakedonska.github.io/Onrace/`), deployed by `.github/workflows/deploy.yml` on every push to `main`. It runs `npm ci && npm run build`, and Vite copies `public/` into `dist/` under `base: '/Onrace/'`.
- **Vercel** (`onrace-five.vercel.app`). The README uses it for the workspace and every lesson overview, and `scripts/build_review_*.py` hard-code it (`LIVE = 'https://onrace-five.vercel.app/wireframes/'`). There's no `vercel.json` and no `.vercel/` in the repo, and no document says what deploys it, from which branch or with which settings.

**Unclear:** which host is canonical; who owns the Vercel project; whether `ship.sh`, which waits only for the GitHub Pages run, ever confirms the Vercel deploy; and why the README mixes links to both hosts (the Lesson 10 and 11 overviews point at Vercel, the Lesson 7 to 9 overviews at Pages).

**Since step 5 (2026-12-16, designer):** GitHub Pages is canonical and Vercel is a mirror. Vercel's GitHub integration (`vercel[bot]`) deploys the same Vite build on every push to `main`, visible as a "Production" deployment and a Vercel commit status on GitHub. `ship.sh` still waits only for Pages. The README links Pages only. Still open: the review scripts' hard-coded Vercel URL (`scripts/build_review_*.py`), and who owns the Vercel project.

## 3. How do I run it, and its checks, from a clean clone?

**What I found.** There is no setup section anywhere. What I worked out from the scripts:
- **Python 3**, standard library only (no `requirements.txt`; `colorlib` is local, in `scripts/concept/`). It runs on 3.9.6 here. The minimum version isn't stated.
- **Node 18+** for the `.mjs` checks (they use the built-in `fetch` and `WebSocket`; stated only in a comment in `check_overflow.mjs`). Node 24 here. `package.json` lists only Vite, which none of the checks need.
- **No Playwright.** The checks start the installed **Google Chrome** headless and drive it over the DevTools protocol. Chrome is looked for at four fixed paths (`/Applications/Google Chrome.app/…`, `/usr/bin/google-chrome`, `/usr/bin/chromium`, `/usr/bin/chromium-browser`). If it isn't there, the check exits 2, the build reports "SKIPPED" and writes no `.build-ok`, so nothing can be committed. The `.playwright-mcp/` folder (git-ignored) belongs to an editor tool, not the build. A newcomer who installs Playwright will have installed the wrong thing.
- **Network access** to Google Fonts, jsdelivr (MapLibre) and OpenFreeMap (tiles). Without it the build fails with exit 3. `ship.sh` retries a font-only failure once.
- **`gh`, signed in**, for `ship.sh`'s last step (`gh run list`, `gh run watch`).
- **`git config core.hooksPath scripts/hooks`**, or `ship.sh` exits 5. It's documented in `CLAUDE.md` → Shipping, not in the README.

**Unclear:**
- **The one command to run the checks without shipping.** It is `python3 scripts/concept/build_stand.py`. The name says "stand" (the Lesson 6 concept page), but the script runs the whole build and every check.
- **How long the build takes**, and that it rewrites many generated files (`design-system/index.css`, docs pages, review pages, `public/` mirrors). A clean clone shows a dirty tree after the first build only if something drifted, and nothing says whether that is expected.
- **How to view the pages locally.** The checks serve the repo root over their own HTTP server, `npm run dev` serves the scaffold, and nothing says "open `wireframes/index.html` through a static server at the repo root".
- **Whether the build runs off macOS.** Linux Chrome paths exist, but CI never runs the checks. The GitHub workflow only runs `vite build`, so the checks guard only this one machine.

**Fixed since step 1 (2026-12-16): the browser checks no longer leave Chrome running or hang the build.**
- **What happened:**
  - A headless Chrome from `check_focus.mjs` ran for two days, and one from an old `check_motion_live.mjs` for 19 hours. Each script closed its Chrome only on its normal path, so an error, Ctrl-C, a timeout or a kill left it running.
  - About a hundred throwaway profile folders were left in the temp folder. Each was deleted while its Chrome was still exiting, so it was written again.
  - Then the step 2 build stalled for 3 h 46 min in `check_docs_stages.mjs`: it waited for an answer from Chrome that never came, with no timeout.
- **Chrome is closed on any exit.** `scripts/chrome_guard.mjs` → `guardChrome()` closes the Chrome a script launched on every kind of exit: a normal end, `process.exit`, a thrown error or rejected promise, and SIGINT, SIGTERM or SIGHUP. It waits until no Chrome process still uses the profile, then deletes the profile. A SIGKILL of node can't be caught, so each run first sweeps what an earlier run left: a headless Chrome on an `onrace-…` profile whose parent is gone, and `onrace-…` profile folders that nothing uses and that are older than ten minutes.
- **Every command to Chrome has a timeout.** `guardSocket()` gives every DevTools command 30 s to be answered. `check_docs_stages` allows 75 s for its in-page measurement, which has its own 60 s limit. A command the script has since moved on from is dropped. On a timeout, the script prints the command and the page, then exits 3, which the build passes on and `ship.sh` retries once.
- **Each browser check has a time limit.** `build_stand.py` runs each browser check with a 20-minute limit. One that runs over is sent SIGTERM, so its Chrome closes, and the build stops, naming the check. There is no retry.
- **Every exit code is read.** Until now, an exit 3 from `check_motion_live`, or any unexpected exit code from `check_docs_stages` or `check_live_map` (a signal's 143, say), counted as a pass. Now 3 means retry and any other non-zero code fails the build.
- **Enforced:** `build_stand.py` stops the build if a script calls `spawn(CHROME, …)` without `guardChrome()` on the same line, opens a DevTools socket without `guardSocket()`, or names its profile folder without the `onrace-` prefix. This applies to all 13 scripts that launch Chrome: the five checks and the review-shot scripts.
- **Still open:**
  - What made Chrome stop answering in `check_docs_stages` isn't known. It may be the in-page wait for two animation frames added in `fffc990`, which can stall in a page that isn't being drawn. The timeout turns a recurrence into a named exit 3 and one retry, not a hang.
  - The Python checks have no time limit; none has stalled so far.

## 4. Source and copy: which file do I edit?

**What I found.** Most published pages exist twice: a source folder (`wireframes/`, `ui/`, `concept/`, `design-system/docs/`, `ia.html`, `voice.html`) and a copy in `public/` (what Pages serves). `public/` is 146 MB, the size of `.git`. `build_stand.py` copies most folders: the docs, the examples, each review page listed by hand, `wireframes/*.md`, the viewer and `ia.html`. **It doesn't copy the screens** (`wireframes/*.html` → `public/wireframes/`). `wireframes/README.md` says "keep it in sync", by hand. The overflow, focus and motion checks serve the repo root and test `wireframes/`, not `public/wireframes/`. Today the two are identical, but nothing enforces it.

**Unclear:** which side is the source for each folder (`ia.html`'s comment says "the published copy is always the source", yet the build copies the root file over it); which copies are made by the build and which by hand; and what happens if a newcomer edits `public/` directly. Today a screen edit can ship untested to `public/wireframes/`, or tested and not shipped.

## 5. Where do I start reading?

**What I found.** `CLAUDE.md` is the product brief and also the full lesson record: 346 lines, most of them a dated history (from "until Lesson 8 step 4…" to "since 2026-11-06…"). `concept/concept.md` is 1,853 lines, `DESIGN.md` 746, `microcopy.md` 688. The README's sources-of-truth table still says the look is "shown in `ui/kit.html`", which is now a redirect to `design-system/docs/specimens.html`. `handoff/README.md` says "Empty for now".

**Unclear:** a reading order and the current state, without the history; which rules are in force and which are records (every "revised", "superseded", "retired" is inline); and why the build checks in `CLAUDE.md` are numbered 1–15, 17–23, then 16.

## 6. How do I add a screen?

**What I found.** `design-system/CONTRIBUTING.md` → A screen change gives part of the list. Following the scripts, a new screen touches at least:
1. `wireframes/<screen>.html` plus a page per state (`-empty`, `-error`, `-loading`, `-check-inbox`), linking `design-system/index.css`, `theme.js`, `motion.js` (and `desktop.js`?) in the right order, with no style of its own.
2. `wireframes/_screens.md` (its states and the job it closes), `sitemap.md` (entities and the traceability matrix), `flows.md`.
3. `python3 scripts/build_wireframes_viewer.py`, which reads `_screens.md`, `sitemap.md` and `research/jtbd.md` for the viewer's tree. The viewer's zone notes are hand-written in `wireframes/index.html`.
4. `scripts/screen_states.mjs` → `CAUSES`, for every URL switch the overflow and focus checks should walk.
5. `microcopy.md` for every word, then `scripts/build_voice_html.py`.
6. Its desktop home, if it's a detail or a form sheet (`design-system/tokens/desktop.js`).
7. A hand copy to `public/wireframes/`.
8. If it carries a pattern's classes, `ui/inventory.md` → Patterns map, or check 20 fails.

**Unclear:** whether that list is complete; which `<head>` a screen needs (there's no template, though `design-system/patterns/tab-screen.html` and `pushed-screen` come close); how sample data and the "fetch" work (`window.RACE_CATALOG` in a screen's `<head>`, the reviewer switches `&fail=1`, `&empty=1`) and where they will be replaced by Supabase; and whether a new screen is a new screen or a Lesson-12 "example" (`design-system/examples/`) until the IA takes it.

## 7. Where does a token come from, and where do I change one?

**What I found.** `design-system/tokens/tokens.css` holds two levels: primitives (colors named by hue and CIE L*, such as `--amber-78`, and everything else by scale) and semantic roles (`--accent-fill`, `--dur-base`). Components read roles only. `design-system/index.css` is generated (tokens + `components/index.css`) and must never be edited. `DESIGN.md`'s frontmatter and `.impeccable/design.json` are also generated from `tokens.css`. Every token must be "signed on the stand", which means a reason row inside `scripts/concept/build_stand.py` (the Lesson 6 stand page). Counts must be named primitives (check 16).

**Unclear:**
- How L* names are computed, and what to name a new color (`colorlib.py`, but nothing says "run this").
- Where exactly "signing" happens in `build_stand.py`, a 1,391-line script.
- Which generated files appear in a diff after a token change, and whether to commit them (yes, as far as I can tell, but nothing says so).
- How a token reaches a future React app: imported CSS, or the "common namespaces" for Figma that `CLAUDE.md` leaves undecided for Lesson 12.

## 8. Why two themes, and which is the product?

**What I found.** The product is **dark only** (decision C5). The light block (`:root[data-theme="light"]`, `?theme=light`, `theme.js`) is a **stress test from Lesson 8**: it proves that no component bypasses the roles. The build checks contrast and state ladders in both themes, and the viewer and the docs have a Light / Dark switch. "The light theme is a proof only … won't be polished."

**Unclear without that history:**
- Whether a new role needs a light value. It does (check 15), so every change costs two themes for a theme no user sees.
- Whether light could ever ship.
- Why the docs offer users a theme switch for a dark-only product.
- What `color-scheme` the React app should declare.

## 9. Component, pattern, example: where is the line?

**What I found:**
- A **component** is one CSS file in `design-system/components/`, a specimen in `docs/specimens.html`, rows in `ui/inventory.md` (Showcase map, Docs map, States map, Instances map, Docs navigation) and a generated page in `docs/components/`.
- A **pattern** is an HTML page in `design-system/patterns/`, a composition that already stands on three or more screens, with no style of its own. The **exception** is Split view, which stands on two screens "by the designer's exception" and owns `split-view.css` and `split-view.js`.
- An **example** is a screen the product doesn't have (`design-system/examples/`, Saved races), built only to test the system. It is held to a pattern's rules and kept out of the viewer and the flows.
- Behavior lives in several places: `design-system/components/interactive-map.js`, `design-system/patterns/split-view.js` and `design-system/tokens/desktop.js`, `motion.js` and `theme.js`. Scripts sit inside `tokens/`.

**Unclear:**
- Where a new piece of behavior (JS) belongs.
- Why the page scripts are inline in each screen.
- Whether "pattern" means a composition (HTML) or a layout component (Split view has both).
- What happens to an example when the product takes the screen.
- That a "variant" (different look) and an "instance" (different words) are recorded in different maps. That rule is in `CONTRIBUTING.md` only.

## 10. Product or history: what are all these pages?

**What I found:**
- **Review pages:** `ui/review-*.html`, 35 of them, most with a shot folder, mirrored to `public/ui/`. Before/after records of one change each. Several are **rebuilt on every build** by `scripts/build_review_*.py` (some from live shots), so a record can change after the fact. They're out of the design hook as "records, not product".
- **The frozen wireframes:** `wireframes/_wireframe/`, the 35 pages byte for byte at commit `7347c27`. History: never edit them, never link them to the kit, never check them. The viewer still shows them in the "Wireframe" mode.
- **The lesson overviews:** `public/*-overview.html`, `workspace.html`, `start.html`, `research.html`, `personas.html`, generated by `scripts/build_*_overview.py`, `lesson_page.py` and `lessons_nav.py`. Course material.
- **The stand:** `concept/concept.html` and `concept/specimens.css`, `concept/stand.css`, `concept/first-screen.css`. The Lesson 6 concept page, still built, and the place where tokens are signed.
- **Research:** `research/`, and the screenshots in `public/screens/` (45 competitor screenshots, which aren't screens of Onrace).

**Unclear:**
- Which of these a developer may delete, must keep building, or can ignore.
- Whether the review pages and overviews belong in the product's deploy at all: they make up most of `public/`'s 146 MB and most of the build's work.
- Whether "history" pages that the build regenerates are really history.
- Which pages a handoff should hand off.

## 11. What does `ship.sh` do, and why can a commit be refused?

**What I found.** `scripts/ship.sh "message"` is the only way changes leave the machine:
1. It checks that the hooks are installed (exit 5).
2. It runs the full build. It retries once on a font-only failure (exit 3), stops on any other failure (exit 1), and stops if a check was skipped and so no `.build-ok` was written.
3. It runs `git add -A` (everything in the tree, so stray files ship too) and commits (exit 4 if there's nothing to commit).
4. It pushes to `main`. There are no branches or PRs.
5. It waits for the Pages run (exit 7).

`.build-ok` holds the tree hash of the working copy at the moment of a passing build. The `pre-commit` hook refuses any commit whose staged tree differs, and `pre-push` refuses any push whose HEAD differs.

**Unclear without explanation:**
- **Why a commit is refused.** Editing any file after the build, even a typo or a log, changes the tree, so the commit is refused. A missing Chrome skips a check, so the commit is refused. The message says "Run scripts/ship.sh", not which file changed.
- **That `git commit` by hand never works**, and that `--no-verify` is forbidden but would still be stopped by `pre-push`.
- **How to work on a branch** or open a PR. `ship.sh` pushes straight to `main`, and `main` deploys.
- **That CI doesn't repeat the checks.** A push from another machine with the hooks off deploys unchecked.
- **Where to read a failure:** `.build.log`, and `ship.sh` prints only a filtered summary.

## 12. Where do the words come from, and how do I write new ones?

**What I found:**
- **`voice.md`** is the rulebook, in precedence order: Forbidden > Dictionary > Microcopy > Principles.
- **`microcopy.md`** is a Markdown table of 609 numbered rows: row number, screen, zone, Before, After, Why, type, states, source, flags and, since step 2, a stable key. It is rendered into `voice.html` by `scripts/build_voice_html.py`.
- **The rule** is `microcopy.md` first, then the screen. The build checks that every word on a specimen, pattern, example and docs page is in `microcopy.md` (checks 11, 17, 20).

**Unclear:**
- **How to add a row.** The next number, which columns are required, what "Before" is for a new line, and how a script-only string or an accessible name is recorded. The "How it was built" section describes the 2026-09-26 extraction, not how to add to it.
- **Whether screens are checked against `microcopy.md` at all.** The checks name specimens, patterns, examples and docs pages, and "zero mismatches" was last verified by hand on 2026-09-30.
- **How copy reaches a future React app:** a string table, i18n keys, or copying from the table. Profile stores a language "[?]" with "no localization planned".
- **Who approves a new word.** Decisions are recorded as "designer, date", but the process isn't written down.
- **Lines with a slot.** A line that carries a value (a count, a domain, a race name) has one key per sample instance, not one key for the line with its slot. Examples: `results.list.row.self-reported-via-*`, `result.actions.button.open-official-result-*`, `browse.controls.button.filters-*`. Which key does the code use, and how are plurals written? (Found in step 2: [`spec/README.md`](spec/README.md).)

## 13. Product and data questions a developer will ask on day one

- **Supabase:** "not yet created". There's no schema file, no RLS policies, no seed SQL and no environment variables, and the race catalog is a JS array in a page's `<head>`. Where should the schema live, and who seeds races "via SQL"?
- **Timeline:** `CLAUDE.md` gives the MVP date as 2026-11-01, already past. Status: "Pre-implementation". Is there a new date, and is the handoff for building it?
- **Platform:** the screens follow native iOS (HIG) metrics and conflicts C1–C7, but the stack is a responsive web app. Is a native app ever planned ("web-only for now")? And how literally should a web developer take the HIG rules?
- **External services:** OpenFreeMap is free and as-is ("may be discontinued without notice"), MapLibre loads from jsdelivr at a fixed version (5.24.1), and the fonts come from Google Fonts. Who watches them, and is there a plan to self-host?
- **Many `[?]` values** (glass and sheet radii, the 8-character password minimum, `--stack-w`, the `[?]`-flagged research). Is there one list of what's still unconfirmed?

## 14. Behavior the prototype doesn't define

Found while writing the behavior spec (step 2, [`spec/`](spec/README.md)). The prototype is silent on each of these, so the spec leaves each one open rather than inventing an answer. Each flow's file lists them in full, with where it looked.

**Across every flow:**
- **Real failures.** Every error state stands for "the connection fails" (`navigator.onLine` or `&fail=1`). Which real failures map to which state (a timeout, a server or RLS rejection, a 5xx), and which line does each show? Is there a timeout, and is any retry automatic?
- **Losing the connection after a page has loaded**, or in the middle of a request: nothing is defined.
- **The session.** The prototype keeps one tab-scoped `sessionStorage` flag, checked only when a gated link is clicked. Where does the real session live? What happens when it expires on an owner-only screen or during a save? Should an owner-only page guard itself (a direct URL, Back after Sign out), and should a signed-in person be sent on from the gate?
- **Focus and announcements in a single-page app.** Every state change is a page load in the prototype, and no page moves focus after an error. Where should focus go, and is a `role="alert"` present at page load enough?
- **The rules that differ between flows** ([`spec/README.md`](spec/README.md) → Where the flows differ): when a field error clears, whether Save is disabled until the form is filled (motion moment #25 says yes for Log result and New password, and their pages say no), focus after an error, and Escape. Which is the rule?
- **`http:` links.** Both link fields accept `http:`, while both errors ask for `https://`.
- **The desktop cards don't check external links.** On a desktop, Register in the race card and Open official result in the result card have no link check and no alert (`split-view.js` loads the detail's markup, not its script).
- **The gate on pushed screens.** In the desktop top bar on Race detail and Result detail, the Results and Profile tabs and Log result aren't `data-requires-auth`.
- **Unknown, removed or someone else's race or result** (`?race=`, `?result=`, `?catalog=`): the prototype falls back to a sample, or its loading page never moves on.

**Discover** ([`spec/discover.md`](spec/discover.md)):
- Cancel on the Filters sheet doesn't revert its edits; a later search or chip removal applies them.
- Dates are not checked: "from" after "to", or a cleared date, silently gives the empty state.
- "Upcoming" is a fixed date range, not "from today".
- The live map falls back to the static map with no message.
- Sort isn't kept across reloads or filter changes.
- The real search: matching, diacritics, live or on submit, and the chip's length.
- Focus after Close on the desktop race card.
- Whether a filter change announces its new count.
- The registration alert says "Tap" on a pointer device.
- Rows whose screen no longer shows them: `browse.pane-bar.button.map`, `browse.pane.heading.no-race-selected`.

**Log a result** ([`spec/log-result.md`](spec/log-result.md)):
- Duplicate results: warn, block or allow?
- Required fields `[?]`, the finish time's format, a future race date, server-side validation.
- Cancel while saving: the comment allows it, the markup doesn't. What happens to a save in flight?
- Escape, or a click on the dimmed screen, over the Log result sheet.
- What counts as a past race for Race picker (time zone, today).
- The picker's search scope and paging.
- Where the saved result appears on Results list.
- Length limits for the race name and the link.
- Stale "‹ My Results" comments in `log-result*.html`.

**Add official result link** ([`spec/add-official-link.md`](spec/add-official-link.md)):
- Its save has no busy state and no failure state. Is the typed link kept after a failed save?
- The same link on two results.
- A result that gained a link elsewhere while the sheet was open.
- Focus after Cancel. The script's comment and its code disagree.
- Back after Save reopens the sheet.
- A tap on the scrim, and a focus trap.
- No confirmation on Result detail after Save.
- Refetching so the new link shows on both screens.

**Results and result detail** ([`spec/results.md`](spec/results.md)):
- The order: "newest first" by race date or by date logged, and the tie-break.
- Paging.
- The count line's key records four results where the list shows five (`results.card.text.4-results-newest-first`).
- Copy link shows "copied" even when the copy failed.
- Dismiss on the link error leaves `?cause=link` in the URL.
- No way to deselect a result on a desktop.
- Whether the list refetches on Back.
- How long the Saved line lasts.
- The desktop selects the saved result by its name, not its id.
- ~~`ui/inventory.md` → Inline error still lists the registration and link errors "in the action bar", but both pages use a Confirm alert.~~ Closed in Lesson 12 step 3 (2026-12-16): Inline error lists only the sign-in screens; Sticky action bar and Confirm alert say the link errors are Confirm alerts.

**Sign in, Sign up, Reset password, New password** ([`spec/auth.md`](spec/auth.md)):
- Cancel on the gate always goes to Race browse (also `design-system/backlog.md`).
- New password's Save is never disabled.
- Sign up shows the 8-character hint but doesn't check it on the client; New password does. Is the minimum 8 `[?]`?
- How long confirmation links, reset links and the recovery session last.
- The sign-up resend has no failure, rate-limit or cooldown branch.
- No rate limit on sign-in or sign-up.
- An already-registered email: Supabase may answer as if the sign-up succeeded.
- Cancel during a request.
- A link opened on another device, where there is no `next`.
- No Escape on the Check inbox pages or the expired-confirmation error.
- New password's field errors don't clear on input.
- Wrong credentials and a dropped connection share one message.
- No product error for a malformed email; only the browser's bubble.
- No transition between auth pages besides the push.

**Profile** ([`spec/profile.md`](spec/profile.md)):
- Name rules: empty, whitespace, length.
- The initials rule: one word, three words, non-Latin names.
- A new account's empty profile.
- When one field's save fails, another field's save in flight, and responses arriving out of order.
- Sign out during a save.
- A long name in the Identity block.
- Tab labels in the desktop top bar of Race detail and Result detail have no microcopy rows.
- Changing the email.
- The real country and language lists, and what is stored.
- Account deletion: out of scope, or missing?

---

## Debt: listed, not fixed

### `design-system/backlog.md` → Lesson 12

1. **`public/ia.html`, 102 design-hook findings:** undersized UI text ×30, side-tab accent borders ×14, gray text on a colored ground ×14, colors outside the system ×13, font sizes outside the scale ×8, skipped heading levels ×7, a kicker above a heading ×5, low contrast ×4, cramped padding ×2, radii outside the scale ×2, and one each of a font outside the system, an em-dash run and an aphoristic cadence.
2. **`public/wireframes/index.html` (the viewer), 19 findings:** font sizes outside the scale ×5, cramped padding ×3, colors outside the system ×3, radii outside the scale ×3, fonts outside the system ×2, and one each of a kicker above a heading, low contrast and undersized UI text.
3. **Measure blur under motion on a real iPhone:** the Filters sheet, the action sheet and the alerts carry backdrop blur while they move (`modal-sheet.css`, `action-sheet.css`, `confirm-alert.css`). If frames drop, move the blur onto a layer that doesn't move.
4. **Run `/impeccable audit` on the docs pages:** the 94 hook findings on 20 component pages (cramped padding, the docs' monospace stack), and the cramped-padding finding on `.split-detail` (measured as a false positive) for the designer to ignore or not.

### Known flaky checks (`check_motion_live.mjs`, non-blocking with one retry since 2026-12-16)

1. **Race detail, loading → content at 1440. May be a real layout shift.** In about one full run in two, a sideways shift without input after the page has settled: once the Filters capsule and chips (`div.controls`, 0.0085), once those plus **two static pins moving** (0.0163, `a.map-pin` 467→463 and 400→389). The pins are hidden until `map-data.css` applies, so this isn't a late stylesheet. It is probably the race card's arrival changing the map's or the controls' layout box. If so, a person would see it. It needs a look before it's excused for good. At 390 and 820 the scenario is steady.
2. **Sign in, Password changed at 390.** A 0.0001 shift of `button.bar-action`, seen once in a full build with no late font. It passed in 90 runs alone, so it depends on the order of scenarios or a cold start.
3. **Race browse, the race card at 1440 under reduced motion.** Once, after Close and then Register during the leave, the card was still shown, or `race=` was still in the URL, 900 ms later. The likely cause was a second tap landing after the 200 ms leave, on a pin beneath. The check now taps only while a leave runs, so this may be fixed, but it stays non-blocking until full runs confirm it.

The backlog's other open items (Lesson 11: Safari's swipe back, the map labels in Noto Sans, Firefox View Transitions; Lesson 10 step 6: focus after Filters closes, Race picker's ground, the alert at 200% text, Cancel on the sign-in gate; Examples: the Saved races gaps; `ui/review-layout.html` → Still open) are not part of the Lesson 12 list, but a newcomer will find them in the same file without an owner.

### `microcopy.md` has row numbers, not stable keys (closed in step 2, 2026-12-16)

**Closed:** every row now has a stable key in its last column, and from now on the key is the reference (`microcopy.md` → Keys). The row numbers stay, so the citations below still resolve. Still open: nothing checks that a key cited in a doc or a spec exists, and lines with a slot have per-instance keys (section 12).

As found in step 1:


Every line is addressed by its row number (`| 600 |`). The docs and records cite rows by number: `ui/inventory.md` "rows 99, 203, 370, 459", `CLAUDE.md` "rows 535–545", commit messages "rows 607–609". A number is a position in a table, not an identity:
- A row inserted, deleted or renumbered silently changes what every reference means.
- Nothing checks that a cited row still says what the citation assumes.
- A future React app, a translation file or Figma has no key to bind a string to.

The copy needs stable keys (for example `race-browse.filters.clear-all`) that the docs, the screens and the code can reference, and a check that every key referenced exists.

### Accessibility (from `a11y.md`, Lesson 12 step 4, 2026-12-16)

What the checklist found only partly done, or never tried on a device. Listed, not fixed.
- **Never on a device:** VoiceOver (iPhone and Mac), Full Keyboard Access, Larger Text (Dynamic Type through `-apple-system-body`, and the sizes above 200%), Reduce Transparency and Reduce Motion have each been tried only in headless Chrome, or not at all.
- **Screen readers, no check:** nothing confirms that an accessible name starts with its visible label, that a failed field gets `aria-invalid` and `aria-describedby`, or that a status is announced. The reading order of the desktop's two panes and the map's floating cards was never listened to.
- **Touch targets, no check:** the 44pt minimum is a token (`--target`) and a design rule; no build check measures a control.
- **Reduce Transparency is never rendered:** the solid glass is checked as arithmetic, never drawn in a browser with the preference on.
- **The map under reduced motion:** no check runs the live map with the preference on, so the camera's jump is checked only by reading `camera()`.
- **1148:** the breakpoint's own width has no focus pass and no 200% text pass.
- **Contrast pairs are listed by hand,** so a new ground is unchecked until its pair is added. Two old pairs named "Focus ring against the page" and "against a card" still measure `--text-primary`, from before the ring became amber (C4).

### Found by the clean-clone test (Lesson 12 step 6, 2026-12-17)

- **Every build dirties the tree:** `scripts/build_design_sidecar.py` writes a `generatedAt` time into `.impeccable/design.json`, so a clean clone shows one modified file after `build_stand.py`, and every ship commits a new timestamp. The README says it's expected. Not fixed.

### Found by the fresh-eyes test (Lesson 12 step 7, 2026-12-17)

A developer who saw only `README.md` and `handoff/` built "Report a problem with this race" as an example. The docs now cover what they had to guess (`design-system/CONTRIBUTING.md` → A new example). What follows needs product or tooling work, so it stays here.
- **Closed 2026-12-17 (designer's request): examples in a subfolder were unchecked.** `check_kit.py`, `scripts/screen_states.mjs` and `build_stand.py`'s `?v=` stamp now read subfolders, as `check_links.py` already did; the overflow and focus checks also measure Report a problem's sheet open (with and without its field error) and the one-shot with a race chosen.
- **No way to run the overflow or focus check on one page:** they run only over every state, in the full build.
- **No canonical form rule:** when a field error clears, whether Send is disabled, focus on open and after an error, Escape, a tap on the dim, whether Cancel with something typed asks first (Log result does, the add-link sheet doesn't), and what Cancel and Escape do while sending (`spec/README.md` → Where the flows differ). A new form has to copy one flow, and the add-link sheet has no sending or failure state to copy.
- **A field error's reserved line shows as a gap:** in a group with no hint, the line kept free for the error shows as an empty line under the field at rest.
- **No place for a secondary action on a detail screen,** such as "Report a problem with this race": the example puts a text link in the Official race website section.
- **Words that say "tap" on a pointer device:** Log result's error body says "tap Save", and a form that copies it inherits it (as the registration alert's "Tap", section 14).
- **The system lacks:** a multi-line text field (a note), a single-choice row (pick one of several: the checkmark rows are checkboxes, so the second run used a pop-up select), and a status line for something sent, not saved. `.saved-status` carries the save glyph; `.reset-done` has no glyph, but no side margins on a detail screen either.
- **The Dictionary has no word for reporting a catalog error** ("report", "problem") or for its sending.
- **Reporting a race isn't in the data model or the flows:** whether it needs sign-in, where a report goes, and what happens to it.
- **The examples' Overview list is hard-coded** in `scripts/build_kit_showcase.py`.

### Found by the graduation one-shot (Lesson 12, 2026-12-17)

Saved races rebuilt in one pass in `design-system/examples/one-shot/` and compared with the Lesson 9 version (`design-system/examples/one-shot/README.md`).
- **Lesson 9's Saved races Try again stops on the skeletons:** `saved-races-error.html` links `saved-races-loading.html` without `?run=1`, so the loading page never moves on. The one-shot's links it with `?run=1`.
- **The phone push is keyed to named screens:** `motion.js` pushes only Race browse → Race detail, Results list → Result detail and Sign in → Reset password, in one folder; a card on any other list (both Saved races) opens Race detail with no transition.
- **A grouped list's count and its group labels:** whether each group carries its own count, and whether the catalog's regions are the right grain for "where they are" (`research/jtbd.md` → Related job 2), aren't decided.

