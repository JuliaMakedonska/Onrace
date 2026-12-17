# Contributing to the system

**One rule: anything new appears first in `design-system/`, then on a screen. Never the other way round.**

A screen (`wireframes/*.html`) only assembles what the system already has. If a screen needs something the system doesn't have, stop, add it to the system with its docs, then use it on the screen. This file is the checklist. Read it at the start of any change, whoever you are: a developer, a designer, or Claude in a new session. The rules live here and in `DESIGN.md` → Contributing to the system and `CLAUDE.md` → Contributing to the system, not in a chat.

## Before you start

- **Read the sources of truth** (`CLAUDE.md` → Sources of truth): the look is `design-system/`, the words are `microcopy.md`, the structure is `wireframes/`, the decisions are `concept/concept.md`.
- **A decision is recorded before it's built:** a dated entry in `concept/concept.md` with what was decided, by whom and why. If a question is still open there, answer it there first.
- **Words first:** every product line goes into `microcopy.md` first, then `python3 scripts/build_voice_html.py`. No word reaches a screen, a specimen or a pattern without a row there (build checks 11 and 20). A new row gets a new stable key in its last column, and from now on a line is cited by its key, not its row number (`microcopy.md` → Keys; `build_voice_html.py` stops on a row without a key or a key used twice).

## Which kind of change is it?

### A new value: `tokens/tokens.css`

- [ ] **A raw value** (a color, a size, a duration) is a **primitive**, named by what it is: a color by hue and L* (`--amber-69`), anything else by its scale or part (`--space-4`, `--target`).
- [ ] **What a value is for** is a **semantic role** (`--accent-pressed`, `--surface-hover`): a `var()` of a primitive, with a comment naming where it's used. Components read roles, never color primitives.
- [ ] **A role has a value in both themes:** in the dark `:root` block and, if light needs a different one, in the light block (`:root[data-theme="light"]`). A state role (hover, pressed, focus, disabled) must have both.
- [ ] **A count of a primitive** (three targets) is a named primitive defined as `calc(var(--x) * n)` with its reason on the same line.
- [ ] **Sign it:** every token has a row on the stand (`scripts/concept/build_stand.py`) with its reason.
- Checked by: 4 (contrast, both themes), 5 (signed tokens), 14 (no raw value in a component), 15 (both themes), 16 (counts are named), 19 (state roles in both themes, state ladders).

### A new component, variant or state: `components/` and its docs section

- [ ] **The CSS:** one file per component in `components/`, with an `order` block (`components/README.md`). Values only through tokens: no hex, px, font name or color primitive.
- [ ] **The inventory:** a row in `ui/inventory.md` (its screens, states, HIG link), a Showcase map row (its specimen and states), a Docs map row (what it's for, its parts, when to use it, when not to, with real screens), and its group in Docs navigation (or, if it is only an instance or a variant of another component, the component whose page shows it).
- [ ] **The specimen:** every variant on its own stage in `docs/specimens.html`, with the screens' own words. Its page in `docs/components/` is generated from it. **A variant differs in look or structure** (width, size, an icon, a busy state, a layout); an instance that differs only in its words is not a variant: list it in `ui/inventory.md` → Instances map (Used as), not as a stage.
- [ ] **States, if you act on it:** a States map row in `ui/inventory.md`: At rest, Hover, Pressed, Focus and Disabled (and Invalid if it has one) come from state roles, shown side by side in the docs' theme (Dark or Light, by the switch), each built and checked in both. Hover sits under `@media (hover: hover)`; a state changes only fill, color or border; disabled is `--opacity-disabled`.
- [ ] **Native iOS:** if it has a native counterpart, it follows Apple's HIG for anatomy, metrics and behavior; Podium supplies the look (`DESIGN.md` → Native iOS).
- [ ] **Then** use it on the screens, the same markup everywhere it stands.
- Checked by: 10 (every inventory component has a specimen and every state), 12 (a screen uses no class the components don't define), 17 (a docs section per component, its anatomy found on the stage), 18 (the docs stage computes as the specimen), 21 (every class a component defines is on a specimen or a pattern).

### A new composition: `patterns/`

- [ ] **Only when it already stands on three or more screens**, and you can name them. Two screens is not a pattern: it stays its components.
- [ ] **One page** in `patterns/`, composed only of existing components: it links `../index.css` only, no style block, no inline style, no new class. Draw it from a real screen's content.
- [ ] **Its row** in `ui/inventory.md` → Patterns map: the classes a screen must carry, the screens, the components, when to use the pattern and when the components. Its words in `DESIGN.md` → Patterns.
- Checked by: 20 (the screens carrying its classes are exactly the listed ones, at least three; no style of its own; its words in `microcopy.md`; its stage on `docs/patterns.html` as on `specimens.html`).

### A change to something that exists: the "keep it" rule

- **A value change** goes into the token of the right level in `tokens/tokens.css` (a primitive or a role), never into a component.
- **A component change** goes into its file in `components/` and its docs section (the specimen in `docs/specimens.html`, its rows in `ui/inventory.md`), then to every screen where it stands.
- **A new composition** goes into `patterns/` (above).
- **Sign the reason** in `DESIGN.md` either way, and record the decision in `concept/concept.md`.

### A screen change: `wireframes/`

- [ ] Only components and patterns that exist. No style block, no inline style.
- [ ] Every state the screen has is a page or a URL state (`wireframes/_conventions.md`), listed in `wireframes/_screens.md`, in the viewer's notes (`wireframes/index.html`) and, if it's a new cause, in `scripts/screen_states.mjs`'s `CAUSES` (read by the overflow and focus checks).
- [ ] Flows in `flows.md`, entities and states in `sitemap.md`.
- Checked by: 6–9 (overflow, one line, fonts, scripts and styles), 12, 13 (links), 22 (every focus halo whole and every sheet bar apart, at 320 and at 390 with 200% text).

### A new example: `examples/`

An example is a screen or a feature the product doesn't have, built only from the system to test it. It's a demonstration, not the product: Saved races is the model. Written after the Lesson 12 step 7 fresh-eyes test (2026-12-17), from what a new developer had to guess.

- [ ] **Files:** flat pages in `design-system/examples/`, `<name>.html` for the base state and `<name>-<state>.html` for each other state. An example with several pages may have a folder of its own (`design-system/examples/report-race/`, `design-system/examples/one-shot/`). Since 2026-12-17 the build reads subfolders as it reads flat pages: `check_kit.py` (a pattern's rules, every word in `microcopy.md`), `scripts/screen_states.mjs` (the overflow and focus checks), `build_stand.py` (the `?v=` stamp) and `check_links.py`. In a subfolder:
  - link `index.css` two folders up, not one;
  - copy the `?v=` value from a flat example; the build restamps it.
- [ ] **Each page:** link `../index.css` (with the build's `?v=`), `../tokens/theme.js` and `../tokens/motion.js`, as `saved-races.html` does. No style block, no inline style, no class the components don't define.
- [ ] **Built on a product screen:** an example never edits `wireframes/`. Copy the screen's markup into the example's pages, with its microcopy keys unchanged. One sample is enough (one race, say). Copy a page script only where the example needs that behavior, and name in the README entry what you left out (the collapsing title, the race switch, Register's link check).
  - A detail page (`race-detail.html`, `result-detail.html`) loads `../design-system/tokens/desktop.js` and carries `data-desktop-home`. On a desktop, those send it to its home in Race browse or Results list, so leave both out of an example's copy.
  - A copied photo keeps the screen's `sizes`, which `scripts/build_sizes.py` writes for the screen's own slot. An example page's `sizes` aren't checked.
- [ ] **Finding the class for a job:** the docs' Components index (`docs/components.html`) and `ui/inventory.md` → Showcase map name every component with its classes and the screens that use it. Search those before the CSS.
- [ ] **Widths:** an example follows `DESIGN.md` → Width like a screen. Where the product shows the screen inside another one on a desktop (Race detail is the race card over Race browse's map), the example can't reach that place. It shows the screen as its own page under the desktop top bar, and its README entry says so.
- [ ] **States and switches:** one page per state. Reviewer switches (`&fail=1`, `?run=1`, …) work as `wireframes/_conventions.md` describes for the screens.
- [ ] **Words:** every new line is a new row after the last row of `microcopy.md` (above the closing count line). Its Screen column reads `<Example name> (example)`, and its Why starts with the date and the example, as Saved races' rows do. Its Type column uses the table's own words (`button`, `heading`, `state message`…). Keys start with `example-` and the example's name in a word or two, such as `example-saved.bar.heading.saved-races`, then follow `microcopy.md` → Keys:
  - **zone:** where the line stands, in a word or two (`bar`, `sheet`, `form`, `error-state`).
  - **type:** one of `heading`, `button`, `link`, `nav`, `tab`, `text`, `row`, `label`, `option`, `value`, `helper`, `message`, `status`, `placeholder` or `a11y`.
  - **words:** the line's first three or four words, lower case and hyphenated, with articles, prepositions and punctuation dropped, a slot written `x` and a repeat ending `-2`. A row that holds a visible label and its accessible name takes the words of both, as `results.add-link.button.save-visible-save-official` does.
  - Lines copied from a screen keep that screen's keys; a line the example adds gets its own row, even when the same words exist elsewhere (Saved races' "Discover").
  - A slot is written `\<race name\>`, as in the existing rows.
  - Placeholders follow `voice.md` → Microcopy → Field: "e.g. …", with "https://…" as the one exception.
  - The table's closing count line is from 2026-09-30 and isn't kept up to date; leave it.
  - Then run `python3 scripts/build_voice_html.py`.
- [ ] **Behavior the flows don't agree on** (when an error clears, whether Send is disabled, focus on open and after an error, Escape, a tap on the dim): no rule is canonical yet (`handoff/spec/README.md` → Where the flows differ; `handoff/onboarding-gaps.md` → 14). Follow the flow nearest to the example and name it in the example's README entry. For a short form in a sheet:
  - the add-link sheet (`handoff/spec/add-official-link.md`) is the model for the sheet: a fit sheet (`.sheet--fit`), sized to its content;
  - it has no sending or failure state, so a form that sends takes them from Log result: `log-result-loading.html` (the locked form, the spinner, its timing and how it moves on) and `log-result-error.html` (a Form alert, everything entered kept);
  - name both flows in the README entry, and say where the example departs from them.
- [ ] **Linked from the docs' Overview:** add the example's pages to the Examples list in `scripts/build_kit_showcase.py` (search for `g-examples`); a path into a subfolder works (`report-race/report-race`). Running that script on its own rewrites every generated docs page, and `public/` is updated only by the full build, so let the build do it.
- [ ] **What the example found missing:** what the system lacks (a component, a variant, a word in the Dictionary) goes to `backlog.md` → Examples, the system's own list. What the product doesn't define (data, sign-in, where something is sent) goes to `handoff/onboarding-gaps.md`.
- [ ] **Checks:** run the fast ones while you work (root `README.md` → Run it and its checks). Every check reads subfolders. The overflow and focus checks measure each page at rest; a state that needs a switch (a sheet open, a chosen race) is one line in `scripts/screen_states.mjs`, next to the examples'. They can't be pointed at one page and run only in the full build, so look at an example by hand at 390, at 320 with 200% text, and at 1440 while you work.
- [ ] **The map:** `handoff/map.md` covers the 10 product screens, not examples. Still run the map's drift check after you add rows (the fast checks in the root `README.md`); it should pass unchanged.

## Shipping

- [ ] **Everything ships through `scripts/ship.sh "message"`:** the build (`python3 scripts/concept/build_stand.py`, every check), then commit, push to `main`, and wait for the Pages deploy. Each step runs only if the one before it passed.
- [ ] **A failed build never commits.** The hooks (`scripts/hooks/`) refuse a commit or push whose tree isn't the one the build stamped. No `--no-verify`.
- [ ] **Before/after:** a visual change gets a review page in `ui/` with the changed states before and after, in both themes.

## What the build can't check

- **Order in time:** the build sees the result, not whether the system came first. The checks above make the wrong order fail (a screen can't use an undefined class; a component can't skip its specimen), but the rule is yours to follow.
- **Judgement:** whether a docs section's "when to use" is right, whether a pattern is worth naming, whether a state reads well. Look at it, in both themes, at 390 and at 200% text.
