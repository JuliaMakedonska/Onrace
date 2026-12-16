# Add official result link

Closes the "later" half of Related Job 3, "log a result, add the proof now or later" (`research/jtbd.md`, reworded 2026-11-06). That half is also what makes Related Job 4, retrieving the proof, possible for a result logged without its link. A result saved without an official result link stays self-reported, with no evidence, until the person adds one. This flow is how they add it. It is a one-field modal sheet (Modal sheet, `.sheet--fit`, laid out as the Grouped form pattern). It opens over **Results list**, from the row's text link, or over **Result detail**, from the sticky action bar's primary. It is `flows.md` → Flow 3, the no-link branch: `HasProof → no → AddSheet`, `ResultsList2 → AddSheet`, `AddSheet → AddError → AddSheet`, `AddSheet → saves a link → ResultDetail`, `AddSheet → cancels → DeadEnd8`. The flow ends back on the screen it opened from, with the result shown as any linked result, or on that screen unchanged after Cancel (DeadEnd8: no proof yet). It never ends in Success3 directly. Only a link that already exists can go on to "Official result opens in a new tab?".

Sources: `wireframes/results-list.html` (markup, the add-link script, the Results list script), `wireframes/result-detail.html` (markup, the same add-link script), `design-system/patterns/split-view.js`, `design-system/tokens/desktop.js`, `design-system/tokens/motion.js`, `flows.md` Flow 3, `wireframes/_screens.md` (Results list, Result detail), `wireframes/_conventions.md` § 2, `wireframes/index.html` zone notes, `concept/concept.md` → The official result link becomes optional and → Step 5, `ui/review-optional-link.html`, `animations/motion-inventory.md`, `DESIGN.md` → Sheets, Form rows, Motion, Width, `ui/inventory.md`, `scripts/screen_states.mjs`.

## Steps

1. **Person sees a result with no link.**
   - On Results list, the Result row shows the no-link proof line `results.list.row.self-reported-no-official` and, under the row's link on the same surface, the Text link `results.list.link.add-official-result-link`. The row carries `data-no-link=<slug>`.
   - On Result detail (`?result=<slug>`), the proof section shows `result.result.text.self-reported-no-official` and `result.result.helper.without-official-result-link`. There is no link and no Copy link. The Sticky action bar's primary is `result.actions.button.add-official-result-link` with the caption `result.actions.helper.paste-from-official-timing`, in the place of "Open official result".
2. **Person taps Add official result link.** This is an ordinary navigation, a full page load:
   - from Results list → `results-list.html?add=<slug>`
   - from Result detail → `result-detail.html?result=<slug>&add=<slug>`
   - from a desktop's result pane (Split view) → `split-view.js` intercepts the `[data-add]` link and reloads `results-list.html?result=<slug>&add=<slug>`.
3. **The page loads with `?add=<slug>`.** The add-link script finds the result with `[data-no-link=<slug>]`. If no such result exists, which includes a result that already has a link, the sheet doesn't open and the page shows normally ("a result that has one can't take another"). If it exists, the scrim and the sheet are unhidden and get `.open` on the next frame, and focus moves into the field.
   - Sheet bar: Cancel (`results.add-link.nav.cancel`), the title (`results.add-link.heading.official-result-link`), Save (`results.add-link.button.save-visible-save-official`).
   - Field: placeholder and accessible name `results.add-link.placeholder.https-placeholder-official-result`. The label is visually hidden because the title names the field.
   - Group footer (field hint): `results.add-link.helper.paste-link-result-from`.
4. **Person types or pastes.** Save turns from disabled to enabled as soon as the trimmed field is non-empty, and back to disabled when it is empty (`dim()` on `input`).
5. **Person taps Save, or presses Enter in the field** (form submit):
   - Empty after trimming: nothing happens. Save is only `aria-disabled`, not truly disabled, so the submit fires and returns early.
   - Not an http(s) URL: the field error shows (see Validation). The sheet stays open → `flows.md` AddError → "fixes it" → AddSheet.
   - Valid: the page navigates to the sheet's `data-back` with the result marked linked:
     - Results list → `results-list.html?saved=<race name>&linked=<slug>&url=<link>`. On a desktop split view the URL also has `result=<slug>` first.
     - Result detail → `result-detail.html?result=<slug>&linked=<slug>&url=<link>`.
6. **The screen reloads in its linked state** (`linkAll` / `linkRow`):
   - Results list: the row loses `data-no-link`, its proof line becomes the "via \<domain\>" proof line, and its add text link is removed. The Status line `results.saved-confirmation.status.saved-x` appears with the race name (catalog or user data).
   - Result detail, and a desktop's result pane after `split:shown`: the full link (user data) and Copy link (`result.link.button.copy-link-visible-changes`) are inserted before the proof line. The note becomes `result.result.helper.onrace-doesn-t-verify`. The action bar becomes Open official result, a new tab with an accessible name that carries the domain, with the caption `result.actions.helper.opens-official-timing-site`. Flow 3 then continues to "Official result opens in a new tab?".
   - The domain shown is the URL's hostname with a leading `www.` removed.
7. **Person cancels instead**, with Cancel, or with Escape while focus is in the sheet. The page navigates to `data-back` (on a desktop split view with `?result=<slug>` kept). Nothing is kept. This is `flows.md` DeadEnd8.

## States

| State | Trigger (real condition; prototype switch) | What shows (component + state, keys) | Motion (moment) |
|---|---|---|---|
| No link yet (entry) | A `results` row with empty `official_result_url`; prototype: the fifth sample result, `spartan-beast-killington-2025` | Result row with the no-link proof line and the Text link (the `results.list.*` keys above); Result detail with the no-link proof and Sticky action bar primary (the `result.result.*` and `result.actions.*` keys above) | none |
| Sheet open, empty | `?add=<slug>` for a no-link result | Modal sheet `.sheet--fit` over the dimmed screen (the scrim); Text field empty with placeholder; Field hint shown; Save (sheet bar's confirming action, amber ink) **disabled** (`aria-disabled`, `--opacity-disabled`) | #13, the sheet rises (scrim and sheet in at `--dur-slow` / `--ease-enter`). On a desktop it is a form sheet fading in with `--move-md` (`DESIGN.md` → Motion → Sheets). |
| Sheet, filled | Trimmed field non-empty | Save enabled | #25, Save enables (`--dur-fast`, an opacity) |
| Invalid link (error) | Submitted text not parseable as an http(s) URL; prototype: `&try=<text>`, e.g. `&try=athlinks`, which types the text in and submits | Field error `results.add-link.message.that-isn-t-link` (coral footnote with the error icon, `--error`) **in the hint's place**; the field `aria-invalid="true"`, `aria-describedby` → the error; the sheet doesn't grow (the error keeps its line from the first paint, `data-reserve`) | #14, the field error fades in at `--dur-fast`, no move (`DESIGN.md` → Motion → Statuses) |
| Success, Results list | Valid link saved; prototype: `?saved=<name>&linked=<slug>&url=<link>` | Row's proof line names the domain; add link gone; Status line `results.saved-confirmation.status.saved-x` shown after a short delay in an existing live region | #15, "Saved …" settles with `--move-sm` at `--dur-base` |
| Success, Result detail | prototype: `?result=<slug>&linked=<slug>&url=<link>` | Proof section with link, Copy link, "via domain" line, `result.result.helper.onrace-doesn-t-verify`; Sticky action bar Open official result | page change only; Copy link → #16 afterwards |
| Cancelled | Cancel / Escape | The screen as it was before (a new page load) | none: Cancel and Save leave by a new page, so the sheet never animates out (#13) |
| Saving (busy) | — | Not in the prototype: Save navigates at once. The sheet bar's busy treatment exists in the system (`DESIGN.md`: "busy (the spinner alone, Cancel locked)") but this sheet doesn't use it → Open questions | — |
| Save failed (server/network) | — | Not defined → Open questions | — |

## Edge cases

- **No network.** On open, the page load itself fails like any page; not specific to this flow. On Save, not defined: the prototype navigates with the link in the URL and stores nothing → Open question.
- **Nothing matches.** Not applicable: there is no search. The related case is `?add=` with a slug that isn't a no-link result, which includes an already-linked one. The sheet silently doesn't open (`if (!sheet || !target) return`).
- **Empty link.** Not an error. Save stays disabled. A submit with an empty or whitespace-only value, by Enter or a tap on the aria-disabled Save, does nothing and shows no message. This matches Log result's rule that "an empty link isn't an error" (`flows.md` Flow 2), but here the sheet's only purpose is the link.
- **Invalid link.** Anything that `new URL()` rejects, or whose protocol isn't `http:` or `https:`, gets the field error. Note: `http://` links are accepted, although `results.add-link.message.that-isn-t-link` asks for https → Open question.
- **A link that parses but is wrong** (another person's result, a non-timing site, a dead page): not checked. The trust model is that Onrace doesn't verify (`CLAUDE.md` → Result trust model). Whether it opens is checked later, in Flow 3's LinkWorks.
- **Duplicate result / duplicate link.** Not defined. Adding a link to a result that already has one is prevented only because the entry point isn't drawn and `?add=` finds no `data-no-link`. Replacing a stale link is the accepted MVP gap (`flows.md` DeadEnd5). The same URL on two results: not defined → Open question.
- **The map can't load.** Not applicable.
- **Long text.** A long URL is user data, never rewritten. On Result detail it is shown in full and breaks only after `/ . -` (`DESIGN.md` → Result detail). A long domain can wrap the action bar's button to two lines (`ui/inventory.md`, G56). The no-link proof line wraps to two lines on the row if it must (`DESIGN.md` → Result row). The sheet's title truncates between Cancel and Save (`DESIGN.md` → Sheets).
- **200% text.** Covered by the overflow and focus checks. `scripts/screen_states.mjs` lists `add=…`, `add=…&try=athlinks` and the linked states for both screens, checked at 320, 390, 820 and 1440 with 200% text. No behavior specific to this flow.
- **Reload / shared URL.** `?add=` reopens the sheet. On a reload the screen under it loads first, then the sheet rises (#13). `&linked=&url=` re-applies the linked look on every reload. The prototype keeps nothing between pages, so the link added on Results list isn't on Result detail, and the reverse (`concept.md` → Step 5, Still open).
- **Signed out.** The screens are owner-only. The sheet itself has no auth check, and pages never redirect themselves (`_conventions.md` § 2). Session expiry mid-sheet is not defined → Open question.

## Validation

**Official result link** (one field, `input[type=url]`, `inputmode="url"`, `autocomplete="off"`, form `novalidate`, so the browser's own bubble never shows):
- **Valid:** after trimming, the value parses as a URL whose protocol is `http:` or `https:` (`okUrl`). Nothing else is checked: no domain list, no reachability, no duplicate check.
- **Empty:** not an error. Save is disabled (`aria-disabled`), and a submit returns early without a message.
- **When the error appears:** on submit only (a tap on Save or Enter), never on blur or while typing.
- **What the error does:** it unhides the Field error, which **replaces** the Field hint (the hint is hidden). The field gets `aria-invalid="true"` and `aria-describedby` points at the error. Focus is put back in the field without scrolling.
- **When it clears:** on the first `input` event after it shows: the error is hidden, the hint comes back, `aria-invalid` is removed and `aria-describedby` points at the hint again. Save's enabled state follows the field's text throughout.
- **Disabled meanwhile:** only Save, while the field is empty. Nothing locks while saving (no busy state).
- **Announcement:** the error isn't a live region. A screen reader hears it through the field's description, because focus goes back to the field. Whether that is announced reliably without a live region is an Open question. The Status line after Save on Results list is announced: it is unhidden shortly after load inside a live region that already exists.

## Phone, tablet and desktop

- **Below `--bp-desktop` (phone, and tablet like the phone):** a modal sheet from the bottom at the window's width, at its own height (`.sheet--fit`, at most the large detent), over the dimmed screen. The entry point is the row's text link on Results list, or the action bar on Result detail, which is a pushed screen with "‹ Results".
- **From `--bp-desktop`:** the same sheet is a **form sheet**, centred, all corners at `--radius-sheet`, at its content height (`body > .sheet.sheet--fit`), over the dimmed screen. It fades in with `--move-md`. Result detail has no page of its own on a desktop: `desktop.js` replaces `result-detail.html?result=…&add=…` with `results-list.html?result=…&add=…` and keeps the query. The sheet therefore always stands over Results list's Split view, with the result Selected in the list and its detail in the pane. The pane's Add official result link reloads with `&add=`. Cancel and Save keep `?result=<slug>`, so the same result stays chosen. After Save the pane, filled by fetch, gets the link through `split:shown`. A desktop's top bar stays drawn under the scrim.
- **URL:** at every width the sheet's whole state is in the URL: `add=` opens it, `try=` is the reviewer's error switch, and `linked=` + `url=` (+ `saved=` on Results list, + `result=` on the split view) record the outcome.
- **Focus:** on open, focus goes into the field at every width. On close, a new page loads; see Open questions about returning focus.

## What a static screen can't show

- The order of opening: page load → scrim and sheet unhidden → next frame `.open` (sheet rises, #13) and focus in the field without scrolling the page.
- Save's enabled state tracks the trimmed text on every keystroke. Save is `aria-disabled`, not `disabled`, so it stays focusable and Enter still submits, but nothing happens on an empty submit.
- The error appears only on submit and clears on the next keystroke, not when the text becomes valid. The hint and the error swap in one reserved cell, so the sheet doesn't change height.
- Escape works only while focus is inside the sheet (a `keydown` on the sheet). There is no handler for a tap on the scrim. No focus trap is written in this script, though the dialog has `aria-modal`.
- Cancel and Save both leave by a full page navigation, so the sheet never animates out, and pressing Back after Save returns to the `?add=` URL, which reopens the sheet. On a desktop split view, choosing results inside the list uses `pushState`. The add sheet's open and close do not.
- After Save on Results list, the "Saved" status appears a moment after load in a polite live region, so it is announced. On a desktop the saved result is the one chosen in the pane, and the pane announces what it shows (`split-view.js`).
- The linked look is rebuilt by script from `linked=` and `url=` on each load. It doesn't persist anywhere (no sessionStorage, no data).
- Under reduced motion the sheet's move goes to zero and the durations shorten (`DESIGN.md` → Motion, follow-ups), and the field error is instant.

## Open questions

- **Where the save goes and how long it takes.** What request saves `official_result_url` (a Supabase update on `results`), and is there a busy state while it runs? The system defines a sheet bar busy state (spinner, Cancel locked; `DESIGN.md` → Sheets), but this sheet navigates at once. Looked in: both pages' add-link script, `flows.md` Flow 3 (no Loading node between AddSheet and ResultDetail).
- **What happens if the save fails** (offline mid-submit, server error, RLS refusal, timeout)? Which message, from which microcopy key, and is the typed link kept? Looked in: `flows.md` Flow 3 (AddSheet has only the "isn't a link" error), `_screens.md`, `microcopy.md` (no row).
- **Should `http://` links be accepted?** `okUrl` accepts `http:` and `https:`, while `results.add-link.message.that-isn-t-link` tells people to start with https://. Looked in: the add-link script, `concept.md` → Step 5.
- **Server-side validation.** Is the link checked again on the server (protocol, length, format), and is there a maximum length? Looked in: `CLAUDE.md` → Data model, `flows.md`.
- **Duplicates.** Can the same official result link be attached to two results? And what if the result gained a link in another tab or device while the sheet was open (the row no longer has `data-no-link`)? Looked in: `flows.md`, `concept.md`. Replacing a stale link is the accepted MVP gap (`flows.md` DeadEnd5).
- **Focus after Cancel or Escape.** The script's header comment says focus goes "back to the page's add action on Cancel or Escape", but the code navigates to a new page, and nothing restores focus to the Text link or the action bar's button. Which is intended? Looked in: `results-list.html` and `result-detail.html` add-link script.
- **Back after Save.** Back returns to the `?add=` URL and reopens the sheet for a result that, in the real app, now has a link. Should Save replace the history entry? Looked in: the add-link script (uses `location.href`), `motion-inventory.md` #13.
- **Scrim tap and focus trap.** Should a tap on the scrim cancel the sheet, as for Filters? Should focus be trapped inside while it is open? Neither is implemented here. Looked in: the add-link script, `motion.js` (handles Escape only for `dialog.alert`, `dialog.action-sheet`), `ui/inventory.md` → Modal sheet.
- **Announcing the field error.** The Field error has no live region and is reached only through `aria-describedby` after refocusing the field. Is that enough for VoiceOver and NVDA? Looked in: the add-link script, `DESIGN.md` → Form rows.
- **The domain-templated lines have no template row.** The script writes the "Self-reported · via \<domain\>" proof line, the note, the Open official result button, its caption and its accessible name ("…on \<domain\>"). `microcopy.md` has these only as per-sample rows (e.g. `results.list.row.self-reported-via-berlin`, `result.result.text.self-reported-via-berlin`, `result.actions.button.open-official-result-4`). It has no row for the templated line with a `<domain>` slot, nor for the accessible name "Open official result on \<domain\>". Which key should the code use? Looked in: `microcopy.md` → keys.
- **Whitespace and paste clean-up.** The value is trimmed before validation and before it is saved. Anything else, such as stripping tracking parameters or normalising, isn't defined. Looked in: the add-link script.
- **Signed out or session expired while the sheet is open.** What happens on Save? Looked in: the auth script on Results list (`data-requires-auth` links only), `_conventions.md` § 2.
- **The link across screens.** The prototype keeps no data between pages, so a link added on one screen isn't on the other (`concept.md` → Step 5, Still open). In the real app the new link must show on both Results list and Result detail. Does the Results list need a refetch, or an optimistic update, after the save? Looked in: the add-link script, the Results list script (`?run=1` loading flow), `flows.md` Flow 3.
- **Result detail has no confirmation.** After Save, Results list shows the "Saved" status line, but Result detail (phone and tablet) shows no status; only the content changes. Is that intended, and is anything announced to a screen reader there? Looked in: `result-detail.html` (no `saved=` handling), `concept.md` → Step 5.
