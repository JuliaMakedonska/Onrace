# Profile

Profile closes no job of its own: it is `[INFRASTRUCTURE]`, there because accounts do (`sitemap.md` → Entities → 5; `research/jtbd.md` maps no job to it, and Hypothesis 6, a public profile, stays unbuilt). It shows who is signed in (initials, name, email), lets the person change name, country and language, which save as they change, and is the only place to sign out. It starts at the Profile tab on any top-level screen (`flows.md` Flow 5, Start5 → "Signed in?") and ends either back on Profile after a save, or on Race browse, signed out (Success5). Signed out, the tab opens the Sign in / Sign up gate with Profile as the destination (Gate5; [`auth.md`](auth.md)).

Sources: `wireframes/profile.html`, `profile-error.html` (`?cause=load` default, `?cause=save&field=…&value=…&prev=…`), `profile-loading.html` (`?run=1`), the tab bar on `race-browse*.html`, `results-list*.html`, `race-detail*.html`, `result-detail*.html`; `sign-in-sign-up.html` / `-loading.html` (the `next` whitelist); `flows.md` Flow 5; `wireframes/_screens.md` → Profile; `_conventions.md` § 1–2; `DESIGN.md` → Profile, Inputs / Fields, Width, Motion; `animations/motion-inventory.md` #19–22, #26, #29, #40; `design-system/tokens/motion.js`, `desktop.js`.

## Steps

1. The person taps the Profile tab (Tab bar, `profile.tabbar.tab.profile`, `browse.tabbar.tab.profile`, `results.tabbar.tab.profile`) → the shared auth snippet checks the session (`sessionStorage` `onrace-signed-in` = `1`; `_conventions.md` § 2).
   - Signed out → the link is intercepted and goes to `sign-in-sign-up.html?next=profile-loading.html?run=1` (flows.md Gate5). A successful sign-in, or a confirmed new account, lands on Profile's loading page (the gate whitelists `profile(-loading)?.html` as `next` and shows its account-flavoured copy: `dest = 'account'`). Closing the gate is DeadEnd10.
   - Signed in → `profile-loading.html?run=1` (ProfileLoading). Every visit fetches again; there is no cached profile.
2. Loading → after a short simulated delay the page replaces itself (`location.replace`, so the loading page leaves no history entry) with `profile.html` (loaded) or, when the connection fails, `profile-error.html` (ProfileError, cause load).
   - Load error → Try again (Primary button in the State message, `profile.load-error.button.try-again`) → back to step 2 (ProfileRetry yes). There is no "no" button: the person leaves by a tab (DeadEnd10).
3. The person changes Name (text field; the save fires on the field's `change` event, i.e. when the edit is committed: blur or Enter), Country or Language (Pop-up select; on picking) → the shared row note under the Account group shows Saving… (`profile.account-fields.helper.saving`) with the busy spinner (SavingField).
   - Saved → the note switches to Saved (`profile.account-fields.helper.saved`); a saved Name also updates the Identity block's name and initials (first letter of up to the first two words, upper-cased). The note leaves a moment later, unless another field is still saving.
   - Not saved → the page goes to `profile-error.html?cause=save&field=<name|country|language>&value=<attempted>&prev=<last saved>` (SaveError): the profile as loaded, that field back at its previous value, its Field error under the group with an inline Try again.
     - Try again (Text link, `profile.account-fields.link.try-again`, accessible name `profile.account-fields.a11y.try-again-saving-change`) → `profile.html?retry=<field>&value=<attempted>`: the attempted value is re-applied and saved again (step 3).
     - Leaves it → the person carries on: another edit, a tab, Sign out all still work. A new edit to the same field hides its error first.
4. The person taps Sign out (Sign out button, `profile.sign-out.button.sign-out`) → the Confirm alert opens over Profile (ConfirmOut), focus on Cancel.
   - Cancel, or Escape → the alert leaves and Profile stays.
   - Sign out (destructive) → the session flag is removed (a local sign-out, `signOut({ scope: 'local' })` in the real stack; no network call, so no loading or error) → Race browse, signed out (Success5).

## States

| State | Trigger (real condition; prototype switch) | What shows (component + state, keys) | Motion (moment) |
|---|---|---|---|
| Gate (signed out) | No session; `sessionStorage` flag absent | Sign in / Sign up with `next` = Profile ([`auth.md`](auth.md)) | — |
| Loading | Every Profile tab tap, and Try again after a load error; `profile-loading.html?run=1` (without `run=1` it stays for inspection) | Skeleton in every zone's own place (initials, name, email, the Account group's four rows, the Sign out row), hidden from assistive tech; container `aria-busy`, a visually hidden live status `profile.loading-state.status.loading-account`; large title `profile.title.heading.profile`; Tab bar works; no Sign out, no alert on this page | Skeleton pulse (`--loop-skeleton-pulse`, kept still under reduced motion); loading → content crossfade #29 (motion.js "fade", at any width); loading → error instant |
| Loaded (base) | Fetch succeeded | Identity block (initials, name and email: user data); Grouped settings rows under `profile.account-fields.heading.account`: Name (`…label.name`, value in `--text-primary`), Country (`…label.country`), Language (`…label.language`), Email read-only (`…label.email`, `--text-secondary`); group footer `profile.account-fields.helper.changes-save-as-you`; Sign out button in its own group (`--error` text); the row note's line reserved but hidden | Large title collapses into the top bar on scroll (#26, `profile.bar.heading.profile`) |
| Load error | Connection fails while fetching (`_conventions.md` § 2: browser offline, or reviewer switch `&fail=1` on the loading page) → `profile-error.html` (cause load, the default) | State message (`role="alert"`, section named `profile.load-error.a11y.profile`): `profile.load-error.heading.couldn-t-load-account`, `profile.load-error.message.connection-may-have-dropped`, Primary button `profile.load-error.button.try-again` (accessible name `profile.load-error.a11y.try-again-loading-account`). No fields, no Sign out. Tab bar works | Instant (#29 skips loading → error) |
| Saving | A field's committed change | Row note under the group: `profile.account-fields.helper.saving` with the busy spinner; `aria-live="polite"` announces it. Fields stay editable | #19 (spinner, `--loop-spinner-turn`, keeps turning under reduced motion) |
| Saved (success) | The save succeeded | Row note: `profile.account-fields.helper.saved`; Name also updates the Identity block | #20: settles in (`--dur-base`, `--move-sm`), leaves by opacity (`--dur-fast`, `--ease-exit`) through `onraceLeave`; its line stays reserved so nothing shifts (`data-reserve`) |
| Save error | The save failed (browser offline, or `&fail=1` on `profile.html`) → `profile-error.html?cause=save&field=…` | The loaded profile; the named field back at its previous value, `aria-invalid` and `aria-describedby` → its Field error (`role="alert"`, `--error`): `profile.account-fields.message.couldn-t-save-back-1` (Name), `-2` (Country), `-3` (Language), each naming the restored value (user data), with Text link `profile.account-fields.link.try-again`. The group footer stays (a group note no one field owns) | #40, instant (a page change) |
| Sign-out confirm | Sign out tapped | Confirm alert (modal `<dialog>`): `profile.signout-confirm.heading.sign-out-onrace`, `profile.signout-confirm.message.results-stay-saved-sign`, `profile.signout-confirm.button.cancel` (focused), `profile.signout-confirm.button.sign-out` (`--destructive`) | #21 in (fades in place, no scale), #22 out on Cancel / Escape |
| Signed out | Sign out confirmed | Race browse, no session | Instant (not a push or fade pair) |
| Empty | — | None: a profile always has its fields (`_screens.md` → Profile) | — |

## Edge cases

- **No network on load:** the load error (the prototype reads `navigator.onLine` on the loading page). Retry is manual only.
- **No network on save:** the save error for that field, the field back at its last saved value. No queueing, no automatic retry.
- **No network on sign-out:** not applicable; the sign-out is local and has no failure state (flows.md Flow 5 note).
- **Two fields saved in quick succession:** each field has its own timer; the one note is shared: a new save keeps it on screen (even mid-fade), and it leaves only when no field is saving. If one of them fails, the page goes to the save error and the other's outcome is not shown → Open question.
- **The same field changed again while saving:** its timer restarts; only the last value is saved.
- **Nothing matches, invalid or empty link, duplicate result, map fallback:** not applicable to Profile.
- **Empty Name:** saved as is; the Identity block then shows the sample name and initials (a prototype fallback, not a rule) → Open question.
- **Long text:** a long name in the Identity block and the Name row: not described beyond the general overflow checks (no wrap of one-line controls; text truncated only with its "…") → Open question for the Identity block's name.
- **200% text:** Profile is covered by `check_overflow.mjs` and `check_focus.mjs` at 320 and 390 with 200% text like every screen; every grouped row stays at `--grouped-row-min` and grows with its text.
- **Reload:** nothing is stored; a reload shows the sample values again (stated in the page's own zone note).
- **Back after Sign out:** the confirm navigates with `location.href`, so Back returns to `profile.html`; the prototype's pages never guard themselves, so the profile shows signed out → Open question.
- **Signed out on a pushed screen:** on Race detail and Result detail (desktop top bar, `.bottom-nav--pushed`) the Profile tab and Log result carry no `data-requires-auth`, so a signed-out person reaches Profile without the gate → Open question.

## Validation

- **Name** (text field): no rule defined; any committed value, empty included, is saved. No error state other than the save error.
- **Country, Language** (Pop-up select): valid by construction (one option of a fixed list: reference data). Language is a stored preference only and changes nothing in the UI (`sitemap.md` → Entities → 5; CLAUDE.md, no localization).
- **Email:** read-only, the Supabase Auth sign-in email; the footer says why it can't change here.
- **The only error is the save error:** it appears after the save attempt (on the field's `change`, after the simulated delay), never on input or blur alone; it clears when that field is changed again (the error hidden, `aria-invalid` and `aria-describedby` removed) or on Try again (a new page). Nothing is disabled while saving, and no Save button exists. Focus after the error: not moved by script; the page change puts it at the document start; the error is announced by `role="alert"`.

## Phone, tablet and desktop

- **Below `--bp-desktop` (phone; tablet = phone):** Tab screen pattern: large title header with the collapsing top bar (#26), the floating Tab bar at the bottom, Profile current (`--accent-ink`). On a tablet the column stops at `--container-max` and centres, the bars span the window, type stays the phone's (`DESIGN.md` → Width → Forms on a tablet).
- **From `--bp-desktop`:** the Tab bar becomes the web app's top bar: the wordmark (`shared.topnav.link.onrace`, link home), Discover / Results / Profile, and Log result as the one primary (`shared.topnav.button.log-result`, auth-gated). Profile stays a single centred column at `--container-max`: no panes, no sheet, no popover. The Confirm alert is the same centred modal dialog. The sign-in gate it may lead to is the desktop split page.
- **Navigation and URL at every width:** tab switches are instant (motion.js skips them); the URL holds only the flow's switches (`run`, `cause`, `field`, `value`, `prev`, `retry`, `fail`), never the profile's values. The session lives in `sessionStorage` (per tab).

## What a static screen can't show

- The order: tab → auth check → loading page (replaced, so Back skips it) → profile or error.
- The save is on commit, not per keystroke: a Name edit saves on blur or Enter; a select on choosing.
- Saving… → Saved → the note fading after a pause; one shared note line for all three fields, reserved from the first paint so the rows never move; a second save keeps the note even mid-fade.
- Screen readers: the loading status announced from a polite live region while `aria-busy`; Saving… and Saved announced politely (`#account-status`); the load error and a save error announced as alerts; the errored field described by its error.
- A saved Name updates the identity heading and initials; Country and Language update nothing else.
- The save error puts the field back to the last stored value, so the person never sees a value that isn't stored; Try again carries the attempted value through the URL and re-runs the save on arrival.
- The alert: Cancel takes focus on open; Escape acts as Cancel and leaves with its motion (`motion.js` `cancel` handler, `onraceClose`); focus going back to Sign out on close is the browser's dialog behaviour, not scripted.
- Sign out removes only the session flag and leaves for Race browse; there is no spinner, by design.
- Under reduced motion the note and alert dissolve without moving; the spinner and skeleton stay.

## Open questions

- Name validation: may it be empty or whitespace only, is there a maximum length or a character rule? The prototype saves an empty Name and then shows the sample name and initials as a fallback. Looked: `profile.html` script (`save`, `showIdentity`), `_screens.md` → Profile, `flows.md` Flow 5, `DESIGN.md` → Inputs / Fields.
- Initials: is "the first letter of up to the first two words, upper-cased" the rule (one-word names, three-word names, non-Latin scripts, a name starting with a symbol)? Looked: `profile.html` `showIdentity`, `DESIGN.md` → Profile, `sitemap.md` → Entities → 5.
- What does a new account's Profile show before any name or country is set (the `profiles` row's creation and defaults are not described; `_screens.md` says Profile has no empty state)? Looked: `_screens.md` → Profile, CLAUDE.md → Data model, `flows.md` Flow 4–5.
- Which real failures map to the save error and the load error: only "connection fails" is modelled (browser offline or `&fail=1`, `_conventions.md` § 2). What about a server rejection (RLS, validation), a timeout (how long?), and should anything retry automatically? Looked: `profile.html` `connectionFails`, `flows.md` Flow 5, `_conventions.md` § 2.
- The prototype shows the save error by changing page; in the product, is it in place on the same screen? If so, what happens to another field's save in flight when one fails, and to responses arriving out of order (last write wins?). Looked: `profile.html` / `profile-error.html` scripts, motion-inventory #40.
- Session expiry or a revoked session while on Profile (a save answered "not signed in"): not defined. Looked: `flows.md` Flow 5, `_conventions.md` § 2.
- Sign out while a save is still in flight: wait, cancel, or drop it? Looked: `profile.html` sign-out handler, `flows.md` Flow 5.
- Should Profile (and Results) guard themselves when opened with no session, e.g. Back after Sign out, a bookmark or a reload in a new tab? The prototype's pages never redirect themselves (auth snippet comment), so Back after Sign out shows the profile. Looked: `profile.html` auth snippet, `_conventions.md` § 2.
- On Race detail and Result detail (the desktop top bar, `.bottom-nav--pushed`) the Profile tab, the Results tab and Log result carry no `data-requires-auth`, unlike the three tab screens: is the gate meant to apply there too? Looked: `race-detail*.html`, `result-detail*.html` nav markup.
- The tab labels in the desktop top bar of Race detail and Result detail have no microcopy rows for those screens (only Race browse, Results list and Profile have `*.tabbar.*` rows). Looked: `microcopy.md` keys for Race detail / Result detail.
- How is a long name laid out in the Identity block (wrap, truncate)? Not described in `DESIGN.md` → Profile or `ui/inventory.md` → Identity block.
- Can the email ever be changed, and where? The footer says "not here", and no other screen offers it. Looked: `profile.html`, `sitemap.md` → Entities → 5, `flows.md`.
- Where do the real Country and Language lists come from (the prototype's are a sample subset; reference data), and what is stored (name, code)? Looked: `profile.html` zone note, CLAUDE.md → Data model (language `[?]`).
- Account deletion is not in the prototype or the flows: out of scope, or missing? Looked: `sitemap.md` → Entities → 5, `flows.md` Flow 5, CLAUDE.md.
