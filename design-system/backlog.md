# Backlog

What is known to be open in the design system, by the lesson that takes it. Each item names where it was found and how to see it. When an item is done, it leaves this file and its decision goes into `concept/concept.md`, dated.

## Lesson 12 (cleanup; listed 2026-11-22)

The design hook's findings on two pages that aren't product screens, left open by the designer (2026-11-22) to clean up here, not fixed in Lesson 11. Counts from a full scan of the published copies (the hook shows a shorter list).

- **`public/ia.html`** (the IA page), 102 findings: undersized UI text ×30, side-tab accent borders ×14, gray text on a colored ground ×14, colors outside the design system ×13, font sizes outside the scale ×8, skipped heading levels ×7, a kicker above a heading ×5, low contrast ×4, cramped padding ×2, radii outside the scale ×2, a font outside the system, an em-dash run and an aphoristic cadence ×1 each.
- **`public/wireframes/index.html`** (the viewer), 19 findings: font sizes outside the scale ×5, cramped padding ×3, colors outside the design system ×3, radii outside the scale ×3, fonts outside the system ×2, a kicker above a heading, low contrast and undersized UI text ×1 each.

The review pages (`ui/review-*.html` and their `public/` copies) are records, not product: the designer approved leaving them out of the hook (2026-11-22, `.impeccable/config.json` → ignoreFiles).

- **Measure blur under motion on a real iPhone** (designer, 2026-12-15, Lesson 11 final check, `/impeccable audit` #17): the Filters sheet, the action sheet and the alerts carry the glass's backdrop blur while they rise or fade (`modal-sheet.css`, `action-sheet.css`, `confirm-alert.css`). If a real iPhone drops frames, move the blur onto a layer that doesn't move.
- **Run `/impeccable audit` on the docs pages** (designer, 2026-12-14). Generated output is out of the hook since 2026-12-14 (`design-system/docs/components/**` and `public/**` in ignoreFiles; rebuilt on every run and covered by the build's own checks), and the docs' monospace stack for class names (`roboto`, `sfmono-regular`) is an ignored value under `design-system/docs/**`. The hook had shown 94 findings on 20 component pages (cramped padding, those two fonts); the audit decides which are real. Still open as well: the hook's cramped-padding on `.split-detail` (`design-system/patterns/split-view.html`), measured as a false positive (the card's blocks carry their own token inset; `concept/concept.md` → The Split view pattern, brought up to date), left for the designer to ignore or not.

### Known flaky checks (2026-12-16)

Debugging stopped by the designer (2026-12-16) to ship. Each scenario below failed in a full run and was not reproduced on demand. In `check_motion_live.mjs` it runs once more, and a second failure prints a warning instead of failing the build (`FLAKY` in the check). Every other scenario still blocks. Already fixed and kept, event-driven instead of fixed delays: every page is read only once it has settled (loaded, the fonts in, `map-data.css` applied, no finite animation running, then idle and two frames), also after the warm-up and before the first scenario. Each second tap now waits until a leave is running (`data-leaving`, or a sheet without `.open` still moving) instead of a fixed 20–40 ms. If the leave had already ended, the run measured nothing and is done again. The wait for a leave's end replaces a fixed sleep. To look further: the check's own options (only a named scenario, repeated, with debug output) print each shift's sources and rects, the font times and the resource timings.

- **race-detail: loading → content at 1440. May be a real shift.** In about one full run in two, the desktop's loading → content for a chosen race reports a sideways shift without input, after the page has settled. Once it was the Filters capsule and chips (`div.controls`, 0.0085, y unchanged 56→56). Once it was the controls and **two static pins moving** (0.0163, `a.map-pin` 467→463 and 400→389). The pins are hidden until `map-data.css` applies (`--map-pins-ready`), so a pin that moves after that is not a late stylesheet. It is likely the race card's arrival changing the map's or the controls' layout box as the content swaps in. If so, it is a real layout shift a person would see, not a measuring artefact. It needs a look in Lesson 12 before it is excused for good. The same scenario at 390 and 820 is steady.
- **Sign in, Password changed at 390.** Seen once in a full build: a 0.0001 shift of Sign in's bar button (`button.bar-action`, y unchanged 0→0) with no font face finishing late. That rules out the late-font explanation the earlier retry assumes. It passed in 90 runs of the scenario alone (fifteen repeats), so it depends on order or a cold start.
- **Race browse, the race card at 1440, reduced motion.** Seen once: after Close, then the tap on Register during the leave, the card was still shown or `race=` was still in the URL 900 ms later. The likely cause is that the second tap landed after the 200 ms leave had ended, on what lies beneath (a static pin, present only once `map-data.css` has applied), which opened a race. The second tap now happens only while the leave runs (above), so this may be fixed. It stays non-blocking until full runs confirm it.

## Lesson 11 (motion; found 2026-11-21, step 1; closed 2026-12-07, steps 3–4)

Found while writing `DESIGN.md` → Motion. Closed in steps 3–4 (`concept/concept.md` → Lesson 11 → Steps 2–4):

- ~~**Seven transitions on a color, not transform or opacity**~~: the fills change at once; the large title bar's glass is a layer that fades by opacity. The check blocks.
- ~~**The sheet leaves on its arrival curve**~~: in at `--dur-slow`, `--ease-enter`; out at `--dur-base`, `--ease-exit`.
- ~~**`--dur-slow`, `--ease-exit`, `--move-sm` and `--move-md` are read by nothing yet**~~: all read now.
- ~~**Under reduced motion every fade is instant too**~~: closed 2026-12-07, the moves go to 0 and what moved dissolves, short fades kept.
- **Still open: Safari's swipe back** can't be detected on a cross-document navigation; page transitions are skipped on every history traversal instead. Check on a real iPhone that a swipe back draws one slide, not two.
- **Still open: the live map's labels** are OpenFreeMap's Noto Sans (GPU glyphs), not Hanken Grotesk; and OpenFreeMap is an as-is public service: the static map is the fallback. Watch it before the handoff.
- **Still open: Firefox's cross-document View Transitions** are partial [?]; where they don't run, pages change at once. Check again before the handoff.

## Lesson 10 (responsive)

Nothing open. The five items found on 2026-11-08 and 2026-11-15 (Results list cards at the edge, New password's clipped labels, top-bar titles over their buttons, the selected state for the race card and the result row, map pin labels past the frame) were fixed in Lesson 10 step 4 (2026-11-17, `concept/concept.md` → Step 4: adaptive components), and 320 with 200% text is now a pass of `scripts/check_overflow.mjs` and `scripts/check_focus.mjs`, so they stay fixed.

## Lesson 10 step 5: the Split view (found 2026-11-17)

Nothing open. The three items found with it (the search glass on "No race selected" and "No result selected", "Add official result link" leaving the pane, two `h1`s on a split screen) were closed on 2026-11-18 (`concept/concept.md` → Step 5 follow-ups): the placeholder is the quiet line alone, the add sheet opens over the split view as a form sheet, and the detail's title comes into its pane as an `h2`.

## Lesson 10 step 6: the rollout (found 2026-11-18)

Found by the group agents while rolling out; not fixed in step 6. The critique's findings are separate (`concept/concept.md` → Step 6).

- **Focus after the Filters sheet closes** returns to whatever had focus when it opened; after a click that didn't focus Filters (Safari), that is the page, so focus is lost. Fall back to the Filters button.
- **Race picker's ground differs from Log result's** inside the same form sheet: Log result is the sheet glass, Race picker its page's ground (`body.form-sheet` keeps the page's own ground). Since `4493f00` only on a desktop (a tablet has the phone's sheet and page).
- **The confirm alert doesn't widen at 200% text:** "Sign out" wraps to two lines in its button (on a phone too); iOS widens alerts at the accessibility sizes.
- **Cancel on the sign-in gate goes to Race browse** even when it was opened from Results. The iPad reason (returning to the split view under the sheet) is gone: the gate is a full page (`d419cf6`) and a tablet has no split view (`7301bda`); the flow question stays (flows.md DeadEnd2/4 as drawn).

Fixed in Lesson 10 step 7 (2026-11-20; `concept/concept.md` → Step 7): the race card photos' `sizes` (now written from the tokens and the slot by `scripts/build_sizes.py`), and the selected row's strip (the row's article is its surface, so the strip is the row's).

Superseded by the current layout (Lesson 10 step 7, 2026-11-20):

- ~~The discard action sheet on a tablet sits at the bottom of Log result's form sheet~~: `4493f00`. On a tablet Log result is the phone's sheet at the window's width and the discard action sheet is the phone's.

## The wide layout pass (2026-11-18)

The full open list, this pass's and the step 6 critique's merged, is `ui/review-layout.html` → Still open (rows the current layout superseded are listed there with their commit). This pass's three items were all superseded on 2026-11-20 (Lesson 10 step 7):

- ~~Tall, narrow map panes (820; 1440 with a race chosen)~~: `7301bda`. No tall pane is left: a tablet's Map view spans the window, and a desktop's map is full bleed under the floating cards, framed to the races in the room they leave.
- ~~The tablet's tab bar has its own row~~: `7301bda`. A tablet's tab bar is the phone's, floating at the bottom at a phone's width.
- ~~The sidebar is edge to edge~~: `7301bda`. The desktop's top bar replaced the sidebar.

## Examples: Saved races (found 2026-11-10)

What the system lacked when Saved races (`design-system/examples/`) was built only from it, for `research/jtbd.md` → Related job 2 (choose races by where they are; the Multi-Region Season Planner). Nothing here was drawn on the screen: each is left out, and the screen says nothing it can't show.

- **A save control (component, states, words).** For: putting a race on the list. Needed on Race detail (and maybe the race card). Nothing in the system saves anything, so the screen has no way in except its own address, and the empty state's line "Races you save show up here" names an action the product doesn't offer yet. It needs a control with saved / not saved, its accessible name, and a word for it.
- **A way to remove a saved race (component or variant).** For: taking a race off the list. Needed on each card. A race card is one link and can't hold another (as the result row found, `DESIGN.md` → Result row), and the system has no swipe action or row action. Left out: the list can't be edited.
- **A heading over a group of cards (component).** For: grouping the list by region or country, the axis this job weighs by. Needed above each run of race cards. The only group heading is the grouped settings rows' (`.group-heading`), made for rows on Profile. Left out: the list is in date order, and each card's place line carries where.
- **The static map at a fixed height inside a scrolling screen (variant).** For: seeing the saved races by place at a glance, the job itself. The map only exists as Race browse's Map view, a panel that fills the screen (`.view-area`, `flex: 1`) behind the List / Map switch, whose behaviour is Race browse's script. Left out.
- **An empty-state icon for "nothing saved yet" (token: an icon mask).** For: the empty state. The state message has two icons: the search glass (nothing matches a search or filter) and the archive (Results list). The empty state shows the default, the search glass, which says "nothing matched" rather than "nothing saved yet". Not drawn by hand; the icon is a known mismatch.
- **"Saved" means two things (word).** `voice.md` → Dictionary is one concept, one word: "Saved: <race name>" already says a result was logged (Results list `?saved=`). A saved race is a second meaning. Needs a decision in `voice.md` before the screen is real ("Saved races", "Shortlist", "Watching"…).
- **Where the screen lives (structure).** For: getting there. It isn't a tab and isn't in `sitemap.md` or `flows.md`; the example's back link goes to Discover only because the pushed screen pattern needs a parent. Placing it (a Profile row, a Discover entry, a fourth tab) is an IA decision.
- **Data (not the system's, recorded so it isn't lost).** No `saved_races` table in the data model (`CLAUDE.md` → Data model); the three races are Race browse's sample data. Distance or travel from the athlete's home (the job's "worth traveling for") has no data and no component.
- **The results row in a pushed screen's loading state.** Used as Race browse's: a skeleton bar for the count, the Sort button left out (the example's order is an order label, as Results list's, which has no loading form of its own). Works; noted because the order label has no loading variant.

## Examples: Saved races, the one-shot (found 2026-12-17)

What the system lacked when Saved races was rebuilt in one pass (`design-system/examples/one-shot/`; the full list, the comparison and the retrospective in its `README.md`). The Lesson 9 section above still holds: the save control, removing a saved race, the empty-state icon and the word "Saved" were met again and left out again. What this pass did differently or found new:
- **A heading over a group of cards** (component; above, met again): the one-shot groups by region anyway, with a List intro line (`.list-intro`) over each region's `ul.race-list` and the region in the list's `aria-label`. A quiet line, not a heading: no heading navigation for a screen reader. Replace it with the component when there is one.
- **The phone push from any list to Race detail** (motion): `motion.js` keys the push to three page pairs in one folder, so a list that isn't Race browse opens Race detail with no transition.
- **A count per group** (words): "5 saved races" counts the whole list; a region's own count has no line or rule.

## Examples: Report a problem (found 2026-12-17)

What the system lacked when Report a problem (`design-system/examples/report-race/`) was built only from it. Each was worked around, not drawn.
- **A single choice among a few options in a form:** the checkmark row (`.row--check`) takes only checkboxes, so one-of-three became a pop-up select.
- **A multi-line text field:** the note is a one-line text field in a stacked row.
- **A status line for something sent, not saved:** `.saved-status` carries the save glyph; `.reset-done` has no glyph but no side margins outside the sign-in form.
- **An entry point for a secondary action on a detail screen:** the report link borrows the Official race website section's link style (`.official a`), at the end of that section.
- **A sheet over a screen that is a card on a desktop:** Race detail has no page of its own on a desktop, so a sheet from it can only stand over the example's own page.

