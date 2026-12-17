# Saved races, the one-shot

The Lesson 12 graduation exercise (2026-12-17): one job with no screen, built in one pass from the system only, then compared with the version built in Lesson 9.

## The job, and why this one

Every job in `research/jtbd.md` → JTBD × Persona matrix has a product screen, except one:

| Job | Screen |
|---|---|
| Main job 1, discovery | Race browse |
| Main job 2, results archiving | Results list |
| Related job 1, by format | Race browse → Filters (sport) |
| Related job 3, log a result | Log result |
| Related job 4, retrieve proof | Result detail |
| **Related job 2, choose races by where they are** (the Multi-Region Season Planner) | only partly: the region filter and the map. Its one dedicated screen is the Lesson 9 example, Saved races. |

So, as the brief says for that case, Saved races was rebuilt from scratch without opening the Lesson 9 pages, which were read only afterwards, for the comparison below.

## What was built

Four pages, each a state: `saved-races.html` (success), `-empty`, `-loading` (`?run=1` moves on after a short wait; `&fail=1` → error, `&empty=1` → empty), `-error` (Try again → loading).

- **Words:** 13 rows in `microcopy.md` (628–640, keys `example-one-shot.*`), written before the pages, then `voice.html` rebuilt.
- **Structure, the patterns only:** Pushed screen (top bar, "‹ Discover"); the Results row with its Order label ("5 saved races · By region, soonest first"); Race cards copied from Race browse with their photos and links; Empty or error state; Skeleton cards with the count's skeleton bar; and on a desktop the Split view, with the chosen race's detail read from `wireframes/race-detail.html` under the pushed top bar (`.bottom-nav--pushed`).
- **The job's axis, by region:** the cards are grouped by region (Europe, North America), each region's list introduced by a List intro line and named for a screen reader ("Saved races in Europe").
- **Values:** no style block, no inline style, no class the components don't define, no new token.
- **Width:** below `--bp-desktop` the phone's column, capped at `--container-max` and centred on a tablet; from it, the web app: the top bar, the list pane and the race beside it, `?race=` in the URL, the chosen card Selected.
- **Motion:** what the components and `motion.js` already do. Loading → list is the page fade (#29); empty and error arrive instantly (#30, #31); the skeleton pulses (a status loop); a desktop pane's detail arrives (#7) and its card turns Selected instantly (#8); hover and pressed are instant (#27). Under `prefers-reduced-motion` the tokens take every move and duration to zero, the skeletons stay still and the page fade becomes a short dissolve. No page script animates.

**Checked by hand** when it was built, because a subfolder was then outside the build's checks. Since the next commit the build reads subfolders (`design-system/CONTRIBUTING.md` → A new example):
- `check_kit.py`, run with its examples glob widened in memory to include `one-shot/`, passes: every class defined, every word in `microcopy.md`, every photo's `sizes` its slot's.
- `check_links.py` passes.
- In Chrome, every state at 320 with 200% text, 390, 390 with 200% text, 820, 1440 and 1440 with 200% text: no sideways scroll, nothing past the screen edge. The four states were also looked at by eye at 390, 820 and 1440, the last with a race chosen.

## Against the Lesson 9 version

| | Lesson 9 (2026-11-10, then Lesson 10) | One-shot (2026-12-17) |
|---|---|---|
| Time | Built over a step, then made responsive a week later (Lesson 10 step 6) | One pass; responsive and motion came free |
| Composition | Pushed screen, Results row, Race cards, Empty or error, Skeleton, Split view | The same six, picked independently |
| Order | One list, soonest first | Grouped by region, each soonest first |
| Region grouping | Left out: no group heading for cards (backlog) | A List intro line per region (see Missing, 3) |
| Cards | 3 races; its own photo slot, `race-card-list` | 5 races; Race browse's slot, `race-card` |
| Empty | "No saved races yet", "Races you save show up here, soonest first, with where each one is.", Find races | "No saved races yet", "Races you save show up here, by region.", Find races |
| Error | "Couldn’t load your saved races", the connection line, "Your saved races haven’t changed.", Try again | The same heading, line and Try again, without the reassurance (Results list keeps its "Nothing in your results archive has changed."; the one-shot should have too) |
| Try again | Links `saved-races-loading.html` without `?run=1`, so the retry stops on the skeletons | Links `saved-races-loading.html?run=1`, which moves on |
| What it found missing | 9 items | Its first five again, plus 3 new (below) |

The two versions are nearly the same screen, down to the words: the empty heading, Find races, the error heading and Try again's accessible name came out identical, a month apart, because `voice.md` decides an element's shape before its words. That is the result: given the same job and the same system, the rules (Pushed screen for a non-tab place, a split view for a list leading to a detail, the Empty or error pattern for the states) decide almost everything, and the system's gaps fall in the same places. The one real difference is a design choice: the one-shot groups by region, because that is the job, and accepts a weaker group label rather than dropping the axis. Lesson 9 dropped it.

## Missing (not invented)

Nothing below was drawn: no new component, token or key.

**Already in `design-system/backlog.md` → Examples: Saved races, met again:**
1. **A save control.** Nothing puts a race on the list, so the empty state's "Races you save show up here" names an action the product doesn't offer.
2. **A way to remove a saved race.** A race card is one link and can't hold another.
3. **A heading over a group of cards** (component). The List intro is a quiet line, not a heading: a sighted reader sees the region, while a screen reader gets it only through each list's name (`aria-label`), not through heading navigation. The right fix is a group heading for cards, a new component.
4. **An empty-state icon for "nothing saved yet"** (an icon mask token): the empty state shows the search glass, which says "nothing matched".
5. **"Saved" means two things** (`voice.md` → Dictionary): "Saved: \<race name\>" already means a result was logged. The words reuse "Saved races" under new keys, which the Dictionary doesn't allow until a word is decided.

Also still true: no `saved_races` table, no place for the screen in `sitemap.md` or `flows.md`, and the static map can't sit inside a scrolling screen.

**New in this pass:**
6. **The push from a list outside Race browse** (motion). On a phone, opening a card's Race detail should be the iOS push (`motion.js`), but the push is keyed to three page pairs (Race browse → Race detail, Results list → Result detail, Sign in → Reset password) in one folder. From Saved races, Race detail arrives with no transition. Lesson 9's version has the same gap; it was never measured.
7. **A count over grouped lists** (words, key). "5 saved races" counts all; whether each region needs its own count ("Europe · 2") has no line and no rule.
8. **Region names as group labels** (data). "Europe" and "North America" are the filter's region values (reference data), used here as labels; whether the catalog's regions are the right grain for "where they are" (country? travel distance?) is the job's open question, `research/jtbd.md` → Related job 2.

## The course as one chain: what each layer gave this one-shot

- **Research** (`research/`) gave the choice and the axis. The matrix showed which job had no screen, and Related job 2's own words ("by where they are") are why the list is grouped by region and not by date.
- **IA** (`sitemap.md`, `flows.md`) gave the place and the way back. A non-tab place is a pushed screen whose back names its parent; a list's states are the flow's Loading → Empty / Error / List with Try again back to Loading. It also told me what it couldn't: Saved races has no node in the sitemap, so where it lives stays open.
- **Wireframes** (`wireframes/`) gave the markup to copy, not to redraw: the race card, the results row, the skeletons, the state messages and the `?run=1&fail=1&empty=1` switches. The loading script is Results list's, three lines changed.
- **Voice** (`voice.md`, `microcopy.md`) gave every line's shape before the line existed: back names the destination, an empty state says what's true and offers one action, an error says what happened and what to do, "Try again" from the Dictionary, the accessible name starting with the visible label. Thirteen keys, written first. It also caught the one wrong word, "Saved".
- **Concept** (`concept/`) gave the look without a single decision: graphite, amber only on what you act on (Find races, Try again), black-and-white photos, Schibsted for the date's day.
- **UI** (Lesson 7, native iOS) gave the anatomy: the top bar, the 44pt targets, the state message's icon, the HIG's rules for a pushed screen.
- **Tokens** (`tokens.css`) gave nothing to choose: every value is a role. The pages carry no colour, size or space of their own, so the light theme and Dynamic Type work without a test written for them.
- **The design system** (`design-system/`) gave the parts and the rule that kept the pass honest: components, the six patterns, the class check, and `CONTRIBUTING.md` → A new example (the `?v=` stamp, the subfolder caveat, where gaps go). When a part was missing, the rule said to list it, not to make it.
- **Responsive** (Lesson 10) gave the desktop for free: one breakpoint, the column capped, and the Split view pattern turning the list into a list-and-race web app with a URL and a Selected card, from one `<section>` and one script.
- **Motion** (Lesson 11) gave the moments for free too: the fade, the pane's arrival, the skeleton loop and reduced motion all live in the tokens, components and `motion.js`. The one moment it couldn't give, the push, is the one that is hard-wired to named screens (Missing, 6).
- **Handoff** (Lesson 12) gave the checklist and the honesty: the correspondence map and the spec showed what to copy, `onboarding-gaps.md` said the subfolder isn't checked, so it was checked by hand, and the gap rule sent every missing piece to a list instead of into the system.

What the chain shows: the late layers (tokens, system, responsive, motion) made a screen cheap. The early ones (research, IA, voice) decided whether it should exist, and their open questions are still the screen's open questions. A one-shot built from a good system can look finished while the product question under it isn't answered yet.
