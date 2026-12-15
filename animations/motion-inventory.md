# Motion inventory

Lesson 11 step 2 (2026-12-07). A table of moments, no animation yet. A moment is a screen plus a person's action or a change of state. Read from `flows.md`, `voice.md`, `microcopy.md`, `DESIGN.md` → Motion and → Width, the 35 pages in `wireframes/` with their scripts, `design-system/components/` and `design-system/patterns/split-view.js`, `design-system/tokens/desktop.js`.

Only moments whose job can be named, only states the prototype already has; no new state or component. The designer keeps the moments worth animating.

## Decided (designer, 2026-12-07) and built (Lesson 11 steps 3–4)

- **§ 1: every moment kept** (#1–7, #9–28), **except #8**: the chosen card and its map pin turn Selected at once, like the card (Selected is a color). Each is built in its component; how, in `DESIGN.md` → Motion → The moments.
- **#37, #38: kept.** List → detail as an iOS push on a phone and a tablet, through cross-document View Transitions, a progressive enhancement: a browser without them changes the page at once, with no script needed for that. The back links (‹ Discover, ‹ Results, ‹ Sign in) push the other way. A full-width distance token, `--move-screen` (with `--move-screen-under` for the screen beneath). The loading page lands with the push; the detail then crossfades in place. ‹ Log result is left out of #38: its way in, Log result → Race picker (#36), isn't a push.
- **§ 2: only loading → content animates** (#29), a quiet crossfade at `--dur-base` (status). #30–36 and #39–40 (empty, error, check inbox, Log result's sheet as a page, Race picker) stay instant: `design-system/tokens/motion.js` skips their transition.
- **§ 5, fixed:** (a) hover and pressed fills change at once, as iOS highlights at once: the color transitions on the primary, secondary and Sign out buttons and the active filter chips are gone; (b) the collapsing large title bar's glass and rim are a layer that fades by opacity; (c, g) sheets enter at `--dur-slow`, `--ease-enter`, and leave at `--dur-base`, `--ease-exit`, and the tone table and `tokens.css`'s comments say so; (d) Race browse's sheet is hidden when its leave has ended, read from the CSS (so `--dur-base`, and at once under reduced motion), not after a fixed 220ms; (e) the desktop Filters card fades in and settles `--move-sm` under its button; (f) the desktop form sheet fades in with `--move-md`, not a rise from the window's bottom; (h) gone with (e): a transparent scrim's fade is harmless and stays.
- **Correction to § 5 e:** the desktop Filters card didn't slide 8px. Since Lesson 10 step 7 (`aee2d49`) the form sheet's rule, stronger by its `:not(:has())`, beat the popover's, so on a desktop Filters opened as a centred form sheet rising from the window's bottom, not as the card under its button that `DESIGN.md` → Width describes. Found while building (e); fixed in `modal-sheet.css` (`body > .sheet.sheet--popover`), so the card is back under its button. The same weight made the desktop Add official result link sheet take the full form-sheet height instead of fitting its content (`.sheet--fit`); fixed the same way (`body > .sheet.sheet--fit`).
- **The check** (`scripts/build_components.py`, blocking): a transition or an animation not reading the motion roles, a property other than transform or opacity, a scale, a move not read from a `--move-*` role, a role missing from the one reduced-motion block, or a page script that animates by itself stops the build.
- **The frames:** `ui/review-motion.html`, every kept moment before, during and after, with live links.

**Columns.** *Width*: **phone and tablet** (below `--bp-desktop`, where the tablet behaves like the phone) or **desktop** (from `--bp-desktop`), or **both**. *Job*: relationship / status / response (`DESIGN.md` → Motion). *Duration*: the role the tone table gives. *Tone*: the row of `DESIGN.md`'s tone table. *Today*: **animates** or **instant**.

**Marks.** **[decide]** a candidate the designer asked to have set out for a decision. **[misfit]** something that already animates and doesn't fit the rules (detailed in § 5). **[?]** not settled by the sources.

**Two kinds of moment.** Most state changes in the prototype are a new page (`race-browse-loading.html` → `race-browse.html`, `log-result.html` → `log-result-error.html`, a card → `race-detail-loading.html`). A page change can't animate with CSS transitions; it would need the same cross-document View Transitions as the push in § 3. So § 1 is the moments inside one page, § 2 the moments between pages.

## 1. Inside one page

| # | Moment | Width | Job | Duration | Tone | Component | Today |
|---|---|---|---|---|---|---|---|
| 1 | Race browse — open Filters (the sheet rises, the scrim fades in) | phone and tablet | relationship | `--dur-base` today; the tone table reads `--dur-slow` for "onto the screen" **[?]** | Something arriving: the sheet's own height | Modal sheet (`.sheet`, `.sheet-backdrop`) | animates: `translateY(100%)` → 0, scrim opacity |
| 2 | Race browse — close Filters (Cancel, a tap on the scrim, Escape) | phone and tablet | relationship | `--dur-fast` or `--dur-base`, `--ease-exit` | Something leaving: the way it came, faster | Modal sheet | animates **[misfit]**: same curve and duration as opening; a fixed 220ms in the page script |
| 3 | Race browse — open the Filters popover card (Filters) | desktop | relationship | `--dur-base`, `--ease-enter` | Something arriving inside a component: `--move-md` | Modal sheet (`.sheet--popover`) | animates **[misfit]**: slides 8px from `--space-2`, no fade, so it appears at once and then moves |
| 4 | Race browse — close the popover card (Done, Escape, a click outside) | desktop | relationship | `--dur-fast`, `--ease-exit` | Something leaving | Modal sheet (`.sheet--popover`) | animates **[misfit]**: as #2 |
| 5 | Race browse — List ↔ Map | phone and tablet | relationship | `--dur-base` | Something arriving inside a component: a crossfade, no move | Segmented control; `.list-area`, `.map-area` | instant (`hidden` swap) |
| 6 | Race browse — Sort: Soonest first ↔ Latest first (the list reverses) | both (desktop: the list card) | relationship | `--dur-base` | Something arriving inside a component | Sort button; race card list | instant. Moving the cards to their new places by transform needs same-document View Transitions, a `view-transition-name` per card **[?]** |
| 7 | Race browse, Results list — choose a race card or pin / a result row; the detail fills its pane | desktop | relationship | `--dur-base`, `--ease-enter` | Something arriving (a card): `--move-md` | Split view (`split-view.js`), race card / result card | instant |
| 8 | The same — the chosen card or row turns Selected | desktop | response | — | Response: nothing moves | Race card, result row (`aria-current="page"`) | instant: a fill and an edge, both color, so they stay instant under the rules |
| 9 | Race browse, Results list — the pane loads its detail (skeleton) | desktop | status | `--loop-skeleton-pulse` | Loading | Skeleton (in `.split-detail[aria-busy]`) | animates (fits) |
| 10 | Race detail — Register, and the link can't open: the alert | both | relationship (an error) | `--dur-fast`, `--ease-standard` | An error: a fade, no move, no shake | Confirm alert (`dialog.alert`, `#reg-alert`) | instant |
| 11 | Result detail — the official result can't open: the alert | both | relationship (an error) | `--dur-fast` | An error | Confirm alert (`#link-alert`) | instant |
| 12 | Race detail, Result detail — Dismiss the alert | both | relationship | `--dur-fast`, `--ease-exit` | Something leaving | Confirm alert | instant |
| 13 | Results list, Result detail — Add official result link: the sheet rises | phone and tablet: the sheet; desktop: the form sheet | relationship | as #1 **[?]** | Something arriving: the sheet's own height | Modal sheet (`.sheet--fit`) | animates, but on a reload with `&add=`: the screen under it loads first. Cancel and Save leave by a new page, so it never animates out. On a desktop it rises from `100vh` **[misfit]**, see § 5 |
| 14 | Add official result link — Save with something that isn't a link: the field error | both | relationship (an error) | `--dur-fast` | An error: a fade, `--move-sm` at most | Field error (`.field-error`) | instant |
| 15 | Results list — "Saved …" after Log result's Save | both | relationship (a success) | `--dur-base`, `--ease-enter` | A success: `--move-sm` | Status line | instant (shown 150ms after load so a screen reader announces it) |
| 16 | Result detail — Copy link → "Link copied" for 2s, then back | both | response | `--dur-base` | A success: state the fact | Proof line's button | instant (a label swap) |
| 17 | Log result — Cancel with something entered: the discard action sheet | phone and tablet: rises from the bottom; desktop: over the form sheet | relationship | `--dur-base`, `--ease-enter` | Something arriving: its own height | Action sheet (`dialog.action-sheet`) | instant |
| 18 | Log result — Keep editing in the action sheet | both | relationship | `--dur-fast`, `--ease-exit` | Something leaving | Action sheet | instant |
| 19 | Profile — change a field: "Saving…" with the spinner | both | status | `--loop-spinner-turn` | Loading | Row note (`.row-note [data-saving]`) | animates (fits) |
| 20 | Profile — the save lands: "Saved", gone after 2s | both | relationship (a success) | in: `--dur-base`, `--move-sm`; out: `--dur-fast`, `--ease-exit` | A success; something leaving | Row note | instant |
| 21 | Profile — Sign out: the confirm alert | both | relationship | `--dur-base`, `--ease-enter` | A dangerous action: fades in place, no scale | Confirm alert (`#signout-alert`) | instant |
| 22 | Profile — Cancel in the alert | both | relationship | `--dur-fast`, `--ease-exit` | Something leaving | Confirm alert | instant |
| 23 | Sign in / Sign up — Sign in ↔ Create account | both | relationship | `--dur-base` | Something arriving inside a component: a crossfade of the fields that change | Segmented control; text fields | instant. The fields that come and go change the form's height, which can't animate; only the fade would |
| 24 | Sign in — "Password changed" on arrival from New password | both | relationship (a success) | `--dur-base`, `--ease-enter` | A success: `--move-sm` | Status line | instant (shown 150ms after load, as #15) |
| 25 | Sign in, Reset password, New password, Log result, Add official result link — the bar's Save/confirm enables once the fields are filled | both | response | `--dur-fast` | Response | Top bar button (`aria-disabled`, `--opacity-disabled`) | instant. It is an opacity, so it may ease |
| 26 | Every tab screen and detail screen — scroll: the large title collapses into the bar | phone and tablet (desktop has the top bar) | relationship | `--dur-fast` | Something arriving inside a component (the title in the bar fades in) | Large title header, top bar (`.is-collapsed`, `.bar-title`) | animates: the title's opacity fits; the bar's ground and edge **[misfit]** |
| 27 | Every button, chip, card, row and pin — hover and pressed | both (hover where there's a pointer) | response | `--dur-fast` | Response: nothing moves | Primary, secondary, Sign out buttons, active filter chips; every other component | animates on four components **[misfit]** (color); instant on the rest |
| 28 | A busy button: Signing in…, Creating account…, Sending…, Saving… | both | status | `--loop-spinner-turn` | Loading | Primary button (`[aria-busy="true"]`) | animates (fits; keeps turning under reduced motion) |

## 2. Between pages

Each is a new page today, so each is **instant**, and each would need cross-document View Transitions (support and fallback in § 3). Listed so the designer can see what that one decision would open.

| # | Moment | Width | Job | Duration | Tone | Component | Today |
|---|---|---|---|---|---|---|---|
| 29 | Every screen with a loading page — loaded: the skeleton gives way to the content (Race browse, Race detail, Results list, Result detail, Race picker, Profile) | both | relationship | `--dur-base` | Something arriving: a crossfade in place, no move | Skeleton → the screen's own components | instant |
| 30 | The same — nothing matches / nothing logged: the empty state | both | relationship | `--dur-base` | Something arriving | Empty or error state pattern | instant |
| 31 | The same — the connection fails: the error state | both | relationship (an error) | `--dur-fast` | An error: a fade, no move | Empty or error state pattern | instant |
| 32 | Race browse — Apply filters, a search, a chip's ×, Clear all filters → the loading page | both | relationship | `--dur-fast` | Something leaving (the sheet, if open) | Modal sheet; skeleton | instant: the sheet doesn't close, the page is replaced |
| 33 | Results list — Log result: the sheet rises over Results | phone and tablet: the sheet; desktop: the form sheet over the dimmed Results list (`.sheet-presenter`) | relationship | `--dur-slow` **[?]** | Something arriving: the sheet's own height | Modal sheet (`body > .sheet > .phone-screen`, `transition: none`) | instant |
| 34 | Log result — Cancel (nothing entered) or Save: the sheet goes down to Results | both | relationship | `--dur-base`, `--ease-exit` | Something leaving | Modal sheet | instant |
| 35 | Log result — Save with a link that isn't one, or a field missing: the error | both | relationship (an error) | `--dur-fast` | An error | Form alert, field error | instant (`log-result-error.html`) |
| 36 | Log result ↔ Race picker (Find in race catalog, a race picked, ‹ Log result) | phone and tablet: a push; desktop: a form sheet replaced in place | relationship | as #37 | as #37 | Race picker page; linked race card | instant |
| 37 | **[decide]** List → detail, as an iOS push: Race browse → Race detail, Results list → Result detail; inside the gate, Sign in → Reset password | phone and tablet | relationship | `--dur-slow`, `--ease-standard` (iOS's push settles with the non-bouncy spring, `--curve-smooth`) | Something arriving onto the screen: the new screen from the right edge, the old one a third of the way left, dimmed | The two pages (`::view-transition-old/new(root)`) | instant. See § 3 |
| 38 | **[decide]** Back: ‹ Discover, ‹ Results, ‹ Log result, ‹ Sign in | phone and tablet | relationship | `--dur-slow`, `--ease-exit` **[?]** | Something leaving: the way it came | as #37 | instant. See § 3 (direction) |
| 39 | Sign in / Sign up — Create account, Reset password — Send: "Check your inbox" | both | relationship (a success) | `--dur-base`, `--ease-enter` | A success: `--move-sm` | Check inbox block | instant (`-check-inbox.html`) |
| 40 | Profile — a save fails: the field shows its previous value and says so | both | relationship (an error) | `--dur-fast` | An error | Inline error | instant (`profile-error.html`) |

## 3. Candidates for a decision

### List → detail as an iOS push (#37, #38)

Phone and tablet only: on a desktop the detail opens in its pane (#7), with no push.

- **How:** cross-document View Transitions. Both pages opt in with `@view-transition { navigation: auto; }`; the old and new page are the pseudo-elements `::view-transition-old(root)` and `::view-transition-new(root)`, and the push is a `translateX` on each plus an opacity on the old one. Transform and opacity only, so it fits `DESIGN.md` → Motion. Same-origin only, which GitHub Pages is.
- **Browsers:** Chrome and Edge from 126 (and the Chromium browsers, Samsung Internet among them); Safari from 18.2 on macOS, iOS and iPadOS. Firefox shipped same-document View Transitions in 144; caniuse lists its cross-document support as partial and the `pageswap` / `pagereveal` events as unsupported **[?]**: check again before building.
- **Where it isn't supported:** the rule is ignored and the page changes as it does today, instantly. Nothing breaks and no script is needed for the fallback.
- **Direction:** the back buttons are links (‹ Discover carries `?back=` to rebuild Race browse), not the browser's Back, so every navigation looks forward to the browser. Back has to be told apart per link and given its own slide, through view transition types set in `pageswap` / `pagereveal` (Chrome 125+, Safari 18.2+). Where types aren't supported, Back would slide the same way as a push, so it should fall back to a crossfade or to nothing **[?]**.
- **The loading page in between:** a card goes to `race-detail-loading.html`, then to `race-detail.html`. The push lands on the skeleton, and the second step is #29, a crossfade in place, not a second push.
- **Reduced motion:** the opt-in sits inside `@media (prefers-reduced-motion: no-preference)`, or the pseudo-elements read `--dur-slow`, which is 0 there. iOS replaces a slide with a dissolve under Reduce Motion; that would need a fade that keeps its duration (`design-system/backlog.md` → Lesson 11, second item).
- **Distance:** a push moves the screen's own width. The tone table names `--move-sm`, `--move-md` and "the sheet's own height", not a screen's width; this is a new distance to name if kept **[?]**.
- **Safari's swipe back:** when a person swipes back from the edge, Safari already draws its own slide; a view transition on top would play twice **[?]** (the event's `hasUAVisualTransition` says when to skip it).

### The selected map pin on a desktop

Choosing a race (a card or a pin) marks its pin Selected, as its card: `--selected` fill and a `--text-secondary` edge (`static-map.css`, `aria-current="page"`). Job: a relationship (this pin is the race in the card) and a response (the click landed). Today: instant.

- Under the rules it can't ease as it is: the fill and the edge are color.
- An eased version would be an opacity layer holding the Selected fill on the label, fading in at `--dur-fast`. The pin has no free part for it (`::before` is the dot, `::after` the leader line), so it would need a child in the pin's markup, a change to the component.
- A scale or a lift draws the eye to the pin without saying more than the fill does. (Since 2026-12-07 the map is interactive: the move toward a chosen race is the camera's flyTo, § 6, not the pin's.)
- Options: keep it instant, as the card (#8); or the opacity layer, with the card given the same so the two stay one state.

## 4. Left out

- **Elements appearing one by one on page load:** no job.
- **The tab bar switching tabs:** instant in iOS.
- **The segmented control's thumb sliding** (#5, #23): the control has no thumb, only a pressed segment's fill; a sliding thumb is a new part.
- **The focus ring:** instant by rule.
- **The wordmark, photos, the gate's photo half on a desktop, the date tile, the format chip:** nothing changes state, so nothing to relate.
- **The frozen Wireframe snapshot** (`wireframes/_wireframe/`): history, out of every step.

## 5. Already animates and doesn't fit

| # | What | Where | Why it doesn't fit |
|---|---|---|---|
| a | Hover and pressed fills ease `background-color` at `--dur-fast` | `primary-button.css` (two rules), `secondary-button.css`, `sign-out-button.css`, `active-filter-chips-row.css` | A color transition. Its job (a response) is real; the rule allows only transform and opacity. Already in `design-system/backlog.md` → Lesson 11 |
| b | The large title bar's ground and edge ease `background-color` and `border-color` as it collapses | `large-title-header.css` | A color transition (the same backlog item). The title's own fade (`top-bar.css`, opacity) fits |
| c | The sheet leaves on the same `--ease-enter` and duration it arrives with | `modal-sheet.css` (`.sheet`, `.sheet-backdrop`: the transition is on the base rule, not on `.open`) | Something leaving should take `--ease-exit` and may be faster (tone table) |
| d | `closeSheet()` hides the Filters sheet after a fixed 220ms | `wireframes/race-browse.html` (and its three state pages) | A duration written in a page script, not read from `--dur-base` (200ms); it stays 220ms under reduced motion, when the sheet has already gone in 0ms |
| e | The Filters popover card slides `calc(var(--space-2) * -1)` with no fade | `modal-sheet.css` (order 1180) | The distance reads a spacing primitive, not the motion role `--move-md` (both 8px today, so it won't go to 0 under reduced motion; only the duration does); with no opacity, the card appears at once and then moves 8px, which reads as a jump, not an arrival |
| f | The form sheet on a desktop rises from `translateY(100vh)` | `modal-sheet.css` (from `--bp-desktop`) | The tone table's distance is the sheet's own height; `100vh` is more, so in `--dur-base` it travels faster than a phone's sheet |
| g | Sheets read `--dur-base`, the role for a change inside a component | `modal-sheet.css` | The tone table puts something arriving *onto the screen* at `--dur-slow`; `tokens.css`'s own comment names "a sheet appearing" under `--dur-base`. The two sources disagree **[?]** |
| h | The scrim's opacity transition runs under the popover card, where the scrim is transparent | `modal-sheet.css` | No visible effect, no job; harmless |

Sources for § 3's browser support: [caniuse — View Transitions (cross-document)](https://caniuse.com/cross-document-view-transitions), [Chrome for Developers — Cross-document view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document), [web.dev — Same-document view transitions are Baseline](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available).

## 6. The interactive map (2026-12-07)

The map became MapLibre GL over OpenFreeMap's tiles (`concept/concept.md` → Follow-ups and the interactive map), so the camera has moments of its own. Built in `design-system/components/interactive-map.js`, through `camera()` only (the motion check's one named exception).

| # | Moment | Width | Job | Duration | Tone | Component | Today |
|---|---|---|---|---|---|---|---|
| 41 | Race browse — the map loads: it fits the filtered races with a margin clear of what floats over it (and again after a filter change, which reloads the page, and on a resize until a person has moved the map; 2026-12-14) | both | relationship | none: no animation | — | Interactive map | instant, by design: a first frame, not a move |
| 42 | Race browse — a race chosen (its card or its marker): the map flies to it | desktop (on a phone and a tablet a marker opens Race detail, with the push) | relationship | `--dur-slow` | Something arriving; under reduced motion it jumps | Interactive map (`flyTo`) | animates |
| 43 | Race browse — a cluster tapped: the map fits its races | all | relationship | `--dur-slow` | Something arriving; under reduced motion it jumps | Interactive map (`fitBounds`) | animates |
| 44 | Race browse — Zoom in, Zoom out | all | response | `--dur-base` | Response; under reduced motion it jumps | Interactive map (`zoomIn`, `zoomOut`) | animates |
| 45 | Race browse — pan and zoom by touch, mouse, wheel and keyboard | all | response | the gesture's own (MapLibre's; its keyboard ease drops under reduced motion) | Response | Interactive map | follows the hand |
| 46 | Race browse — the race card leaves (Close, Escape) | desktop | relationship | `--dur-base`, `--ease-exit` | Something leaving: the way it came, faster; under reduced motion a dissolve | Split view (`.split-detail[data-leaving]`, `onrace-leave`; `split-view.js` clears the choice when it ends, Escape puts the focus back on the race in the list) | animates (2026-12-15) |
| 47 | Race browse — the Filters capsule and chips follow the race card as it opens and closes | desktop | relationship | `--dur-base`; in `--ease-enter`, back `--ease-exit` (with the card) | Something arriving inside the screen: `--move-pane`, by transform; under reduced motion a dissolve | Split view (`.split-view[data-follow]`, `onrace-follow-in`, `onrace-follow-out`) | animates (2026-12-15; until then a 406px jump) |

Left out: no camera move for show (no fly-in on load, no drift, no rotation or pitch: both are off).

## 7. Follow-ups (2026-12-07)

- **Reduced motion keeps short fades:** the moves go to 0 and what moved out of sight dissolves in place (`--opacity-away`, `--opacity-push-under`); `--dur-slow` comes down to 200ms. Every row above keeps its job under reduced motion, as a dissolve instead of a slide.
- **The push dims the screen under it** (`--opacity-push-under`).
- **History traversals skip the page transition** (#37, #38): the browser may have drawn its own slide (Safari's swipe back), and a page can't detect that on a cross-document navigation, so none is drawn on top.


## 8. The final check (2026-12-15)

Every moment above measured in headless Chrome at 390, 820 and 1440, normally and under reduced motion (animations, layout shifts, the camera, taps during a leave); the defects and the designer's priorities in `concept/concept.md` → Lesson 11 final check. What changed here:

- **#46, #47 added:** the race card leaves as it came, and the controls beside it follow it by transform, never jump.
- **#41:** the map fits the filtered races at load and only there. The animated refit in place (2026-12-14) is gone: every filter change reloads Race browse through Loading, so it could never run.
- **Accepted (designer):** Sign in ↔ Create account (#23) changes the form's height at once as its fields fade: the person changed the form, so the move is theirs.
- **Kept, with its reason:** `will-change: transform` on the live map's markers (`interactive-map.css`): MapLibre moves every marker on each frame of a pan or a zoom, which is what the hint is for.
- **Nothing shifts without input:** Saved, Password changed, a Profile row's Saving… and Saved, and Add official result link's footnote keep their line from the first paint (`data-reserve`).
- **A leaving element takes no taps** (`base.css`): a second tap during a leave does nothing.
- **The page transitions:** `::view-transition-group(root)` is `animation: none`, so the browser's own 250ms ease never runs.
