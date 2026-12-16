# Log a result

Closes **Related Job 3: log a result, add the proof (its official result link) now or later** (`research/jtbd.md` → MVP-core pick #2; a clean fit for the Qualifying-Time Archivist, only a caveated fit for the primary persona). The flow starts on **Results list** (signed in) with the Log result action and ends back on Results list with a saved-result status line (`flows.md` → Related Job 3, `FindsAction` → `LogForm` → `Success2`). Its screens are **Log result**, a modal sheet whose page is the sheet, and **Race picker**, an optional screen pushed from it to link a past catalog race. Signing in comes before this flow: [`auth.md`](auth.md). Adding the link later: [`add-official-link.md`](add-official-link.md).

Sources: `wireframes/log-result.html`, `log-result-error.html` (`?cause=link|fields|submit`), `log-result-loading.html`, `race-picker.html`, `race-picker-empty.html`, `race-picker-error.html`, `race-picker-loading.html`, `results-list*.html` (entry and `?saved=`), plus each page's inline scripts; `flows.md` → Related Job 3; `wireframes/_screens.md` → Log result, Race picker; `DESIGN.md` → Width (Form sheets, Forms on a tablet), Navigation (Log result, Race picker), Motion; `animations/motion-inventory.md`; `design-system/tokens/motion.js`, `desktop.js`.

## Steps

1. **The person taps Log result on Results list.** It appears in three places: the Results list header bar action (`results.header.button.log-result`), the empty state's primary button (`results.empty-state.button.log-first-result`), and on a desktop the top bar's one primary (`shared.topnav.button.log-result`, which is also on Race browse and Profile). Log result opens as a blank form with nothing fetched (`_screens.md`: the blank form is the base page). The action must keep working while Results list is loading or has failed (`flows.md`, 2026-09-24 revision note).
2. **The person fills the form.** The fields are the race name, the race date (date pill), the sport type (pop-up select), the finish time, and the official result link, which is optional. The finish time accepts digits only, at most 6, and the colons are inserted while typing (`log-result.html` script, `finish_time` input handler). The date picker's maximum is today, read from the device clock.
   - **Optional: link a catalog race.** The person taps the catalog row (`log.catalog-link.row.find-race-catalog`). Every current value goes into the URL and the person lands on **Race picker's loading page** (`race-picker-loading.html?run=1&…`), then on Race picker, which lists the eight past sample races, newest first.
     - **Search.** The person types in the search field (`picker.search.placeholder.race-name-city`) and submits with Enter or the keyboard's Search key. The search runs on submit only, never per keystroke. The loading page runs again with `q=`. A match is a case-insensitive substring of the race name or the city (`matches()`).
     - **Choose a race.** Tapping a race card goes back to `log-result.html?catalog=<slug>`, carrying only the finish time and the link. Any typed race name, date and sport type are dropped. The linked race card replaces the three race fields, and the catalog row is hidden. Those three fields are disabled, so they aren't sent.
     - **‹ Log result** (`picker.bar.nav.log-result-back-button`) returns to the form with every carried value, `catalog=` included. The form is unchanged.
     - **Nothing matches.** The person lands on the empty state. They can edit the search, or tap the empty state's button (`picker.empty-state.button.type-instead`) to go back to the form with its values kept.
     - **The catalog fails to load.** The person lands on the error state. Try again (`picker.error-state.button.try-again`, accessible name `picker.error-state.a11y.try-again-loading-race`) reruns the same query. `picker.error-state.button.type-instead` goes back to the form. A failed catalog is not a dead end (`flows.md`, PickerRetry → no).
   - **Unlink** (`log.linked-race.button.unlink-race`) reloads the same page without `catalog=`. The race's name, date and sport type are filled into the three fields, which are editable again.
3. **The person taps Save** (`log.bar.button.save`, accessible name `log.bar.a11y.save-result`). The checks run in `flows.md`'s order (`log-result.html` submit handler):
   1. If the link is filled in and isn't an http(s) URL, the person lands on `log-result-error.html?cause=link`.
   2. Otherwise, if a required field is empty, they land on `?cause=fields`. The required fields are race name, date, sport type and finish time; with a race linked, only the finish time.
   3. Otherwise they land on `log-result-loading.html?run=1&…`. The form is locked, and Save shows that it's busy.
4. **The save resolves after a short delay** (`log-result-loading.html` script, `location.replace`):
   - **Failure:** `log-result-error.html?cause=submit`, with every value and `catalog=` kept. The person taps Save again to retry.
   - **Success:** `results-list.html?saved=<race name>` (plus `&catalog=<slug>` when a race was linked). Results list shows the status line `results.saved-confirmation.status.saved-x`.
5. **The person leaves with Cancel** (`log.bar.nav.cancel`).
   - **Nothing entered and no race linked:** they go straight to Results list.
   - **Anything entered, or `catalog=` in the URL:** the discard action sheet opens (`log.discard-confirm.message.result-isn-t-saved`).
     - `log.discard-confirm.button.discard-result` goes to Results list. Nothing is saved: `flows.md` DeadEnd3.
     - `log.discard-confirm.button.keep-editing`, or Escape, closes the sheet and keeps the form.

## States

| State | Trigger (real condition; prototype switch) | What shows (component + state, keys) | Motion (moment) |
|---|---|---|---|
| Log result, blank (base) | Opened from Results list | **Modal sheet** with a **Top bar**: Cancel (`log.bar.nav.cancel`), title (`log.bar.heading.log-result`), **Bar action** Save, enabled. **Form intro** (`log.intro.helper.every-field-but-official`). **Catalog row** with **Field hint** (`log.catalog-link.row.optional-fills-race-name`). **Text field** race name, **Date field** pill (empty: `log.race-date.placeholder.choose-date`), **Pop-up select** sport type (`log.race-facts.option.choose-sport-type`). Finish time with hint `log.finish-time.helper.hours-minutes-seconds-exactly`. Link with hint `log.proof.helper.optional-you-can-add` | #33, instant: a page change `motion.js` skips |
| Log result, race linked | `?catalog=<slug>` (Race picker's selection) | **Linked race card** (`log.linked-race.text.from-race-catalog`, name, date, sport type and place as catalog data, Unlink) in place of the three race fields. The catalog row is hidden | #36, instant |
| Log result, prefilled | Returned from Race picker or Unlink, with values in the URL | Same as base, with the values filled in | #36, instant |
| Validation error, link | Link not empty and not http(s); `?cause=link` | The link field is `aria-invalid`. Its **Field error** `log.proof.message.that-isn-t-link` replaces its hint (helper hidden, `aria-describedby` pointed at the error). The rest of the form is unchanged | #35, instant: a new page |
| Validation error, fields | A required visible field is empty; `?cause=fields` | A **Field error** under each empty field, replacing that field's own hint: `log.race-facts.message.add-race-name`, `log.race-facts.message.add-date-you-raced`, `log.race-facts.message.choose-sport-type`, `log.finish-time.message.add-finish-time-e`. A linked race's facts count as filled | #35 |
| Saving (loading) | All checks passed; `log-result-loading.html?run=1` | The form is filled in and locked (**Locked form**: `fieldset disabled`, `aria-busy`). The catalog row is inert. Save becomes a busy **Bar action** (spinner, visually hidden `log.bar.button.saving-visually-hidden-spinner`). Cancel is `aria-disabled`. A visually hidden status line is announced (`log.bar.status.saving-result`). No discard sheet | #28: the busy button's spinner, `--loop-spinner-turn` (it keeps turning under reduced motion) |
| Save error | Device offline (`navigator.onLine` false) or `&fail=1` on the form, passed on to the loading page; `?cause=submit` | A **Form alert** at the top of the form, `role="alert"` (`log.save-error.heading.couldn-t-save-result`, `log.save-error.message.connection-may-have-dropped`). Every value is kept. Save is still enabled | #35, instant: a new page |
| Success | Save resolves without failure | Results list (`?saved=`), with the **Status line** `results.saved-confirmation.status.saved-x` revealed a moment after load, inside an existing `role="status"` region. Its line is reserved from the first paint (`data-reserve`) | #34, instant: a new page. #15: the status line settles with `--move-sm`, `--dur-base`, `--ease-enter` |
| Discard confirm | Cancel with anything entered or a race linked (base and error pages) | **Action sheet** (`dialog.action-sheet`, modal) with the message, a destructive Discard, and Keep editing (autofocused) | #17: it rises its own height. #18: Keep editing or Escape, it leaves at `--ease-exit` |
| Picker loading | Opening the picker, every search, and Try again (`?run=1`) | **Top bar** (back, `picker.bar.heading.find-race`), **Search field** (still usable), **List intro** (`picker.loading.helper.past-races-race-catalog`), **Skeleton** cards (`aria-hidden`), `main[aria-busy]`, visually hidden status line (`picker.loading.status.loading-past-races`) | Skeleton pulse `--loop-skeleton-pulse`. #29: loading → list is a crossfade at `--dur-base` (`motion.js` "fade") |
| Picker list (success) | Load done and a match exists, or no query | **List intro** (`picker.past-races.helper.past-races-race-catalog-1`, or `-2` with a query), race list (`picker.past-races.a11y.past-races-race-catalog`), **Race card** rows as one link each, holding catalog data (name, **Format chip**, date, place). The already-linked race carries the neutral checkmark and `aria-current="true"` (`picker.race-list.a11y.no-label-its-own`) | #29 |
| Picker empty | A query with no past race matching | **State message** `role="status"` (`picker.empty-state.heading.no-past-races-match`, which carries the person's search text; `picker.empty-state.message.only-past-races-race`), with **Primary button** `picker.empty-state.button.type-instead`. The search keeps the query | #30, instant |
| Picker error | Offline, or `&fail=1` on the loading page (the switch isn't carried on) | **State message** `role="alert"` (`picker.error-state.heading.couldn-t-load-race`, `picker.error-state.message.connection-may-have-dropped`), with **Primary button** Try again and **Secondary button** `picker.error-state.button.type-instead` | #31, instant |

The state pages opened on their own, for example from the viewer, show sample data and stay put: the error page's sample values per cause, and the empty page's sample search, `picker.search-field.user.kona-sample-search-text`. They move on only when they're reached through the flow (`?run=1`).

## Edge cases

- **No network.** The prototype checks connectivity only on the two loading pages (`navigator.onLine`). Saving offline goes to the `cause=submit` error, and opening the picker offline goes to the picker error. Neither sets a timeout or retries automatically. What happens when the connection drops in the middle of a real request is not defined → Open question.
- **Nothing matches (Race picker).** The picker shows its empty state, with the exits described in Steps. An empty query lists every past race.
- **Invalid link.** A link is valid when, trimmed, it parses as a URL with an `http:` or `https:` protocol. A link without `https://` fails. An empty link is valid (optional since 2026-11-06). Onrace never fetches or checks the target (`flows.md`, 2026-09-25 note 4).
- **Empty link.** Saving works, and the result is self-reported with no evidence until a link is added ([`add-official-link.md`](add-official-link.md)).
- **Duplicate result.** Not defined: no check, no state, no copy. Duplicate detection is listed only as an untraced `[?]` proposal (`sitemap.md` line 118) → Open question.
- **Double submit or Back after save.** The loading page locks the form, and both loading pages use `location.replace`, so they never stay in history. Back from Results list after a save still returns to the Log result form → Open question.
- **Unknown `catalog=` slug.** The form shows the plain fields, but Cancel still treats the form as changed and asks before discarding (`entered()` checks for `catalog` in the URL) → Open question.
- **Past races only.** The picker's eight sample races are hard-coded. The rule "`event_date` before today" (`_screens.md`) isn't computed anywhere → Open question.
- **The map can't load.** Not applicable: this flow has no map.
- **Long text.** The top bar title truncates between its buttons (`DESIGN.md` → Top bar title). The overflow and focus checks cover every Log result and Race picker state, including each `?cause=`. Nothing defines a limit for a long race name or link, or how it truncates on the linked race card → Open question.
- **200% text.** Every state is measured at 390 and 320 with 200% text, and at 820 and 1440 (`check_overflow.mjs`, `check_focus.mjs`). Nothing may overflow, and every focus halo must stay whole. The link row stacks its label above the field.

## Validation

The checks run only when the person taps Save (or presses Enter in a field, which submits the form). The form is `novalidate`, so the browser's own bubbles never show. Nothing validates on blur or on input. Only one cause shows at a time, and the link is checked first: if the link is invalid and a field is missing, the person sees the link error, and the fields error appears on the next Save.

| Field | Valid | Error appears | Error clears |
|---|---|---|---|
| Race name | Not empty after trimming. Not required when a race is linked. The requirement is assumed `[?]` (`flows.md` HasOtherRequired) | On Save, `cause=fields` | Only on the next Save, when that run passes or shows another cause. Editing the field doesn't clear it |
| Race date | A date is set. The picker caps it at today, but Save doesn't check for a future date | Same | Same |
| Sport type | One of the seven options, not the placeholder | Same | Same |
| Finish time | Not empty. The format isn't checked: the hint asks for h:mm:ss, and the input handler only inserts colons | Same | Same |
| Official result link | Empty, or an http(s) URL | On Save, `cause=link`. It is checked before the other fields | Same |

- **Disabled while busy:** on the loading page the whole form, the catalog row, Save and Cancel. Save is never disabled for an incomplete form: it is always enabled and validation runs on submit. Motion moment #25 lists Log result among the screens whose Save enables once the fields are filled, which the page doesn't do → Open question.
- **Focus after an error:** not moved. The error page loads with the document's default focus, and no field is focused → Open question.
- **Announcement:** the save error's form alert is `role="alert"`. A field error is tied to its control by `aria-invalid` and `aria-describedby`, and the date pill copies both to its button. Field errors are in the page on load and aren't in a live region, so they're read when the field is reached, not announced.

## Phone, tablet and desktop

- **Below `--bp-desktop` (the phone; the tablet is the same at the window's width):** Log result is a modal sheet that fills the page. On a tablet, the top bar spans the screen and the form stays at `--container-max` (`DESIGN.md` → Forms on a tablet). Race picker is a full page pushed inside the sheet's navigation, with no tab bar. The discard action sheet is the phone's, at the bottom.
- **From `--bp-desktop`:** Log result and Race picker are both **form sheets** (`--form-sheet-w`, centred) over a dimmed Results list. That screen underneath is an inert iframe, out of the focus order, loaded only at this width (`desktop.js`, `.sheet-presenter`). The person can open Log result from the top bar on Race browse and Profile too, but the screen under the sheet and the place Cancel, Discard and Save land are always Results list. Picking a race replaces the form sheet's content in place (#36). The discard action sheet sits over the form sheet (#17).
- **The URL** holds the whole form state at every width: every field, `catalog=`, `q=` and `cause=`. On a desktop, the success landing on Results list shows the status line in its list pane. `catalog=` is passed to Results list, but nothing there reads it.
- **Transitions** between Log result and Race picker are instant at every width. #36 is not part of the push (#37), and #38 leaves out ‹ Log result.

## What a static screen can't show

- **The order of events.** Save runs the link check, then the required-fields check, then the loading page, then about a second's wait, then the error page or Results list. The picker opens on its loading page and moves on only when it's reached through the flow (`?run=1`).
- **History.** The loading pages replace themselves, so they never stay in history. The error page, the picker, the prefilled form and Results list do: each is a real navigation.
- **Nothing typed is lost** across the round trip to the picker, Unlink, or an error: every value travels in the URL, not in storage. After a reload, the URL restores the form.
- **Choosing a race drops typed race facts.** Picking a race discards any race name, date or sport type that was typed. Unlink fills those fields with the race's own values, not the typed ones.
- **On the error page**, Unlink stays on the error page and the cause is recomputed. Going to the picker and back returns to the base page, so the errors are gone.
- **Keyboard.** Enter in a field submits the form. Enter in the picker's search runs the search. Escape on the discard action sheet means Keep editing (`motion.js` cancel handler). Escape on the Log result sheet itself does nothing that is defined. Keep editing gets focus when the action sheet opens. The date pill is one Tab stop and opens the system calendar.
- **Screen readers.** These are announced: the saving status, the picker's loading status, its empty state (status) and its error (alert), the save error (alert), and the saved status line on Results list. The status line is revealed after load so that it's announced. In the picker, the linked race reads as current.
- **While the loading page runs**, Cancel is `aria-disabled`, so the person has no exit except the browser's Back.
- **Reduced motion.** The moves go to zero. The action sheet and the status line dissolve instead of moving, and the spinner and skeletons stay visible.
- **Results list after a save** names the saved race (`?saved=`), but the prototype's sample list doesn't gain the new row. On reload, the status line shows again, because it is driven by the URL.

## Open questions

- **Offline mid-submit, timeouts and retries:** what does the real app do when the request hangs or the connection drops while saving or while loading the catalog? Is there a timeout? Is retry only manual (Save, Try again)? The prototype only reads `navigator.onLine` once, on the loading pages. (`log-result-loading.html`, `race-picker-loading.html` scripts; `flows.md` SubmitError and PickerError)
- **Duplicate results:** if a person saves the same race and finish time twice (or the same catalog race twice), should the app warn, block or allow it? Nothing defines this. The only mention is the untraced `[?]` "duplicate detection" proposal (`sitemap.md` line 118). Back from Results list after a save returns to the form, which makes a resubmit easy. (`flows.md` Related Job 3, `_screens.md` → Log result)
- **Server-side validation and errors:** which checks does Supabase enforce (required columns, URL format, the date not in the future, the finish-time format), and how does a server rejection that isn't a connection failure show? Only "couldn't save" exists. (`flows.md` SubmitOK, the `CLAUDE.md` data model)
- **Required fields are `[?]`:** are race name, date, sport type and finish time really required? `flows.md` HasOtherRequired flags this as assumed. The form intro line `log.intro.helper.every-field-but-official` depends on the answer.
- **The finish-time format:** what counts as a valid finish time (h:mm:ss only? mm:ss? an upper bound)? Today only "not empty" is checked, and the input keeps up to 6 digits. (`log-result.html` submit and input handlers, `log.finish-time.helper.hours-minutes-seconds-exactly`)
- **A future race date:** should Save reject it? Only the picker's maximum prevents one, and Save doesn't check. (`log-result.html` date script)
- **`http:` links:** a link with `http:` passes, yet `log.proof.message.that-isn-t-link` tells the person to start with https. Which rule is intended? (`log-result.html` submit handler)
- **When an error clears:** should a field error clear as the person edits the field, or on blur? The prototype clears it only on the next Save. (`log-result-error.html` script, `flag()`)
- **Focus after a validation or save error:** should focus move to the first invalid field or to the form alert? The prototype doesn't move it. (`log-result-error.html`)
- **Save's enabled state:** motion moment #25 lists Log result among the screens whose Save "enables once the fields are filled", but `log-result.html` keeps Save always enabled and validates on submit. Which is right? (`animations/motion-inventory.md` #25, `log-result.html`)
- **Cancel while saving:** the loading page's top-bar comment says "Back stays usable — leaving mid-save is the same give-up", but the markup makes Cancel `aria-disabled`. Can a person leave mid-save, and what happens to a save already in flight? (`log-result-loading.html` header)
- **Escape and the dimmed screen on the Log result sheet:** should Escape (or, on a desktop, a click on the dimmed Results list) dismiss the sheet, and does that go through the discard confirm? Nothing is defined. (`log-result.html`, `motion.js`, `desktop.js`)
- **Past races only:** how does the real catalog query decide which races are "past": `event_date` before today in whose time zone, and does today's race count? The prototype's eight past races are hard-coded. (`_screens.md` → Race picker → What it lists)
- **Picker search scope:** the prototype matches the race name or the city only, as a substring. Should the country, the format or a fuzzy match count? How many results, and is there paging? (`race-picker-loading.html`, `matches()`)
- **A stale or unknown `catalog=` slug** (a race removed from the catalog, or a bad link): what should the form show? The prototype shows the empty fields but still asks before discarding. (`log-result.html` scripts, `entered()`)
- **What the saved result looks like on Results list:** where does the new row appear, is it Selected or scrolled into view (especially on a desktop's split view), and should `catalog=` be used there? The prototype shows only the status line and doesn't add the row. (`results-list.html` script)
- **Session expiry while the form is open:** Log result itself has no auth check (`_conventions.md` § 2: it isn't gated). What happens if the session has expired when the person taps Save, and is the typed data kept through a re-sign-in? (`log-result.html`)
- **Long text limits:** is there a maximum length for the race name and the link, and how does a long name or link truncate on the linked race card and in the picker's cards? (`log-result.html` linked race card, `DESIGN.md` → Top bar title)
- **Stale annotations:** the top-bar comments in `log-result.html` and `log-result-loading.html` still describe a "‹ My Results" back button, which the markup replaced with Cancel (a modal sheet since round 2, G40). Should these be corrected before handoff, so a developer doesn't build the old navigation? Every UI line on these pages has a `microcopy.md` row. (`log-result*.html` header comments)
