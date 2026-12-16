# Sign in, Sign up, Reset password, New password

These screens are infrastructure and close no job of their own. They exist because the archive is owner-only. Sign in lets a person reach Related Jobs 3–4 (log a result and add its proof now or later, then retrieve it; `research/jtbd.md`) and their account (Flow 5). The gate is Sign in / Sign up, one screen with two modes. Reset password and New password are pushed inside it. A signed-out person enters through the Results tab, the Profile tab or the desktop top bar's Log result (`flows.md` Flows 2, 3 and 5, "Signed in?" → no). They come out on the screen they were heading to (`next`), or on Race browse if they Cancel. Sign up is `flows.md` Flow 4: Confirm email is on, so Create account ends at Check inbox and the emailed link signs the person in. Password reset is Flow 6: it ends back on Sign in with a confirmation, signed out, and the person signs in with the new password. Supabase facts are in `CLAUDE.md` → Tech stack → Auth method: email + password, Confirm email on, local sign-out, minimum password 8 `[?]`.

Sources: `wireframes/sign-in-sign-up.html`, `-loading`, `-error`, `-check-inbox`; `reset-password.html`, `-loading`, `-error`, `-check-inbox`; `new-password.html`, `-loading`, `-error`, plus their inline scripts. Also the gate snippet in `results-list.html` (same on every tab page); `flows.md` Flows 2–6; `wireframes/_screens.md` → Sign in / Sign up, Reset password, New password; `wireframes/_conventions.md` § 1, § 2, § 4, § 5; `DESIGN.md` → Width (the sign-in screens by width, Forms on a tablet), → Component notes (the gates, Bar action), → Motion; `animations/motion-inventory.md`; `ui/inventory.md`; `design-system/tokens/motion.js`; `design-system/backlog.md`.

## Steps

1. **A signed-out person opens an owner-only area.** They tap the Results tab, the Profile tab or the desktop top bar's Log result. Any link marked `data-requires-auth` checks the session on click. If there is none, it goes to Sign in / Sign up with `next` set to that link's target (`results-list.html` script, "Signed in?"). Pages never redirect themselves: the check runs only on the click. Links between owner-only screens aren't gated (`_conventions.md` § 2).
   - `next` is allowlisted to owner-only screens only: Results list, Log result, Result detail and Profile, in any of their states. Anything else is dropped (every auth page's script, the `next` regex).
   - The gate intro picks its line from `next`: the archive (`signin.why.helper.sign-see-results-archive-1` / `signin.why.helper.create-account-start-results-1`), the account (`signin.why.helper.sign-see-account`), or the generic line when there is no `next` (`signin.why.helper.sign-see-results-archive-2` / `signin.why.helper.create-account-start-results-3`).
2. **Sign in mode** (the default). The person enters email and password and taps the bar action (`signin.below-password.button.sign-top-bar-s`) or presses Enter. The page goes to the loading page, carrying `next`, `mode` and the typed email. It never carries the password.
   - Success: the session is set, and the person lands on `next`, or on Results list's loading page if there is no `next` (`sign-in-sign-up-loading.html` script). Flows 2/3 `AuthResult` yes.
   - Failure (wrong credentials or connection; the prototype can't tell which): the error page in Sign in mode, with the email kept and the password empty (Flows 2/3 `AuthError`).
   - Email not confirmed: Check inbox with the unconfirmed reason (Flows 2/3 → Flow 4 `Unconfirmed`).
3. **Create account mode.** The person taps the segmented control's Create account (`signin.mode.button.create-account`), or arrives with `?mode=signup`. Same two fields. The length hint (`signin.below-password.helper.least-8-characters`) and the confirm-email note (`signin.below-password.helper.we-ll-send-link`) appear. Forgot password? hides. The bar action becomes `signin.below-password.button.create-visible-name-create`. Submit → loading (Flow 4 `CreatingAccount`).
   - Success: Check inbox, new-account reason. **No session is set** (Flow 4 `CheckInbox`).
   - Failure (email already registered, password under the minimum, or connection; one message covers all three): error page `?cause=signup` (Flow 4 `SignUpError`).
4. **Check inbox (sign-up).** The page names the address and the reason (`signin.what-to-do.text.we-sent-confirmation-link` or `signin.what-to-do.text.account-isn-t-confirmed`).
   - Send a new link (`signin.resend.button.send-new-link`): the button locks and shows its busy label (`signin.resend.button.sending`). After a moment it unlocks and the sent line shows (`signin.resend.helper.sent-check-inbox-again`). All of this happens on the page; no failure branch is drawn (Flow 4 `Resending`).
   - Use a different email (`signin.other-email.button.use-different-email`) → the form in Create account mode, `next` kept, email blank.
   - Opening the emailed link (prototype `?confirmed=1`) → the session is set → lands on `next` or Results list (Flow 4 `Success4`). If the link expired or was already used (`&expired=1`) → error `?cause=confirm`.
   - Cancel (`signin.bar.nav.cancel`) → Race browse (Flow 4 `DeadEnd9`, which can be recovered: a later sign-in returns here).
5. **Expired confirmation link** (`?cause=confirm`). The form is hidden. A full-screen gate error with one primary action, Send a new link (`signin.confirm-expired.button.send-new-link`). It leads to Check inbox, which starts the resend on arrival.
6. **Forgot password?** (`signin.below-password.link.forgot-password`, Sign in mode only) → Reset password. The link's target is built at click time from the email typed right now, plus `next` (Flow 6 `Start6`).
7. **Reset password.** The email is pre-filled. The person taps Send (`reset.form.button.send-visible-name-send-1`) → loading (Flow 6 `Requesting`).
   - Accepted → Reset Check inbox. Its line is conditional (`reset.what-to-do.text.if-account-exists-maya`) because Supabase answers the same whether or not an account exists (Flow 6 `RequestOK` yes).
   - Connection failure → error page, default cause (`RequestError`). Rate-limited → error page `?cause=rate` (`RateError`).
   - ‹ Sign in (`reset.bar.nav.sign`) → Sign in, carrying `next` and the email typed now.
8. **Reset Check inbox.**
   - Send a new link (`reset.resend.button.send-new-link`) goes back through the loading page, so it can fail or hit the rate limit. This differs from sign-up's resend, which happens on the page.
   - Use a different email (`reset.other-email.button.use-different-email`) → Reset password, pre-filled.
   - Opening the emailed link (prototype `?opened=1`) → New password (Flow 6 `ResetLinkValid` yes: a recovery session, which isn't a sign-in). If expired (`&expired=1`) → New password error `?cause=expired`.
9. **New password.** The person fills New password and Confirm new password and taps Save (`newpass.form.button.save-visible-name-save-1`). Client checks run in order: length, then match. Then → loading (Flow 6 `SavingPw`).
   - Success: the session flag is cleared (Onrace's local sign-out of the recovery session) → Sign in with `?reset=done`, `next` and the email kept. Sign in mode is forced, and the confirmation (`signin.password-changed.status.password-changed-sign-new`) shows (Flow 6 `Success6`).
   - Same as the current password → error `?cause=same`. Connection failure or recovery session expired → error `?cause=submit`, which offers Reset password again (`newpass.save-error.button.reset-password-again`).
   - ‹ Sign in (`newpass.bar.nav.sign`) abandons the reset (Flow 6 `DeadEnd12`).
10. **Leaving the gate at any point.** On Sign in / Sign up (form, error, check inbox), Cancel → Race browse. Inside the gate, ‹ Sign in → Sign in. Escape does whatever the bar's leading button does, with exceptions listed under What a static screen can't show.

## States

| State | Trigger (real condition; prototype switch) | What shows (component + state, keys) | Motion (moment) |
|---|---|---|---|
| Sign in, at rest | Signed-out tap on a gated link; `sign-in-sign-up.html` | Gate layout; Top bar with Cancel (`signin.bar.nav.cancel`), title (`signin.bar.heading.account-1`), bar action **disabled (`aria-disabled`) until every visible required field has non-blank text**; Gate intro by `next`; Segmented control (`signin.mode.a11y.sign-create-account`); Grouped form with Text fields (`signin.form.label.email-1`, `signin.form.label.password-1`, placeholders `signin.form.placeholder.e-g-you-example-1`, `signin.password.placeholder.required`); Text link Forgot password? | #25 the bar action enables (`--opacity-disabled`) |
| Create account, at rest | Segmented control, or `?mode=signup` | As above, plus the Field hint (`signin.below-password.helper.least-8-characters`) as the password's description and the confirm note (`signin.below-password.helper.we-ll-send-link`); intro `signin.why.helper.create-account-start-results-*`; bar action `signin.below-password.button.create-visible-name-create` | #23 the fields that come in crossfade (`--dur-base`); the form's height changes at once |
| Password changed | Arrival from Flow 6's success; `?reset=done` | Status line (`signin.password-changed.status.password-changed-sign-new`) in a live region, shown a moment after load. Its line is reserved from first paint, so nothing shifts. Hidden in Create account mode | #24 (a success, `--move-sm`) |
| Loading: signing in / creating account | Submit; `sign-in-sign-up-loading.html?run=1` | Locked form (fieldset and segmented control disabled; Forgot password? inactive); bar action busy, spinner only (`signin.below-password.button.signing-visually-hidden-spinner` / `…creating-account-visually-hidden`); password field `signin.form.a11y.password-hidden-while-signing`; status for assistive tech `signin.status.status.signing` / `signin.status.status.creating-account`. Cancel stays live | #28 busy button (`--loop-spinner-turn`, turns under reduced motion) |
| Success: signed in | Credentials accepted; default exit of loading | Lands on `next` (default: Results list loading) | none defined; the page changes at once |
| Error: couldn't sign in | Wrong credentials or connection; offline, or `&fail=1` | Inline error at the top of the form (`signin.inline-alert.heading.couldn-t-sign-you`, `signin.inline-alert.message.email-password-didn-t`), role alert; email kept; password empty. Switching mode hides it | #31 error page (instant) |
| Error: couldn't create account | Already registered, password under the minimum, or connection; `&fail=1` with `?mode=signup` → `?cause=signup` | Inline error (`signin.inline-alert.heading.couldn-t-create-account`, `signin.inline-alert.message.email-may-already-have`), Create account mode | #31, instant |
| Check inbox (new account / unconfirmed) | Sign-up accepted; or sign-in with an unconfirmed email (`&unconfirmed=1` → `?reason=unconfirmed`) | Check-inbox block: `signin.bar.heading.check-inbox-1`, `signin.what-to-do.heading.confirm-email`, the line by reason, the address (the person's email, user-written); Secondary button Send a new link; Text link Use a different email; expiry note `signin.expiry-note.helper.each-link-works-once`. No session | #39, instant: `motion.js` skips it |
| Resending | Send a new link | Secondary button disabled and busy (`signin.resend.button.sending`), spinner; status `signin.resend.status.sending-new-confirmation-link`, then `signin.resend.status.sent-check-inbox-again` and the sent line | #28 |
| Error: confirmation link expired | Link expired or used; `?confirmed=1&expired=1` → `?cause=confirm` | Full-screen gate error: Inline error (`signin.confirm-expired.heading.confirmation-link-has-expired`, `signin.confirm-expired.message.may-also-have-been`, `signin.confirm-expired.message.we-ll-send-new`) and Primary button `signin.confirm-expired.button.send-new-link`; title `signin.bar.heading.check-inbox-2`; no form, no bar action | #31, instant |
| Reset password, at rest | Forgot password? | Pushed screen in the gate: Top bar ‹ Sign in, `reset.bar.heading.reset-password`, bar action Send (disabled until Email has text); Gate intro `reset.what-this-does.helper.enter-email-you-signed`; one Text field (`reset.form.label.email-2`) | #37 push from Sign in (phone and tablet) |
| Loading: sending reset link | Send; `reset-password-loading.html?run=1` | Locked form; bar action busy (`reset.form-sent.button.sending-visually-hidden-spinner`); status `reset.status.status.sending-reset-link`; ‹ Sign in stays live | #28 |
| Error: couldn't send | Connection; offline or `&fail=1` | Inline error `reset.inline-alert.heading.couldn-t-send-reset`, `reset.inline-alert.message.connection-may-have-dropped`; email kept; Send enabled | #31 |
| Error: too many requests | Supabase auth-email rate limit; `&rate=1` → `?cause=rate` | Inline error `reset.inline-alert.heading.too-many-requests`, `reset.inline-alert.message.onrace-limits-how-often`; no countdown; Send stays enabled | #31 |
| Reset Check inbox | Request accepted (default exit) | Check-inbox block: `reset.bar.heading.check-inbox`, `reset.what-to-do.heading.reset-password`, `reset.what-to-do.text.if-account-exists-maya`, Secondary button `reset.resend.button.send-new-link` (a link through loading), `reset.other-email.button.use-different-email`, `reset.expiry-note.helper.each-link-works-once` | #39, instant: `motion.js` skips it |
| New password, at rest | Valid reset link; `?opened=1` | Pushed screen in the gate: ‹ Sign in, `newpass.bar.heading.new-password`, bar action Save **always enabled** (see Open questions); Gate intro `newpass.what-this-is.helper.choose-new-password-onrace`; two Text fields; Field hint `newpass.form.helper.least-8-characters-1` | none (not a push in `motion.js`) |
| Error: too short / mismatch | Client check on Save → `?cause=short` / `?cause=mismatch` | Field error under the group (`newpass.form.message.use-least-8-characters` on New password, replacing its hint; `newpass.form.message.passwords-don-t-match` on Confirm, the hint stays), in `--error`; the field `aria-invalid` and described by the error; both fields empty | Instant: a new page (the field error's fade, #14, is defined for Add official result link only) |
| Error: same as current | Supabase refuses the current password; `&same=1` → `?cause=same` | Field error `newpass.form.message.that-s-current-password` on New password | #31 |
| Error: couldn't save | Connection or recovery session expired; offline or `&fail=1` → `?cause=submit` | Form alert at the top of the form (`newpass.save-error.heading.couldn-t-save-new`, `newpass.save-error.message.password-wasn-t-changed`, Text link `newpass.save-error.button.reset-password-again`), role alert; fields empty | #31 |
| Error: reset link expired | Link expired or used; `?opened=1&expired=1` → `?cause=expired` | Full-screen gate error (State message): `newpass.expired-link.heading.reset-link-has-expired`, `newpass.expired-link.text.each-link-works-once`, Primary button `newpass.expired-link.button.reset-password-again`; form and bar action hidden | #31 |
| Loading: saving new password | Save passes the client checks; `new-password-loading.html?run=1` | Locked form; fields `newpass.form-locked.a11y.new-password-hidden-while`; bar action busy (`newpass.form-locked.button.saving-visually-hidden-spinner`); status `newpass.status.status.saving-new-password`; ‹ Sign in live | #28 |
| Empty | n/a: a blank form is the base state (`_screens.md` table) | — | — |

## Edge cases

- **No network.** Every loading page checks `navigator.onLine` when its delay ends. If offline, it takes its connection-error exit (couldn't sign in or create, couldn't send, couldn't save). The resend on sign-up's Check inbox has no failure branch and always reports sent. Not defined: offline when the gated link is tapped, offline mid-request in a real client, timeouts, and automatic retries.
- **Nothing matches.** Not applicable.
- **Invalid or empty input.**
  - An empty or blank required field holds the bar action and Enter.
  - A password of only spaces is caught on submit with the browser's validity message (`signin.form.message.enter-password`).
  - An email in the wrong format is caught only by the browser's native `type=email` check, and only on Sign in / Sign up and Reset password. That bubble's text is the browser's, not a key.
  - New password is `novalidate`: an empty Save gives the too-short error.
- **Duplicate.** Sign-up with an already-registered email gives the single couldn't-create-account error, which points to Sign in. It can't be told apart from a short password or a connection failure (Flow 4 Decisions). Whether Supabase reveals a duplicate (it may answer as if the sign-up succeeded) is not addressed → Open question.
- **Unconfirmed account.** Sign-in routes to Check inbox with the unconfirmed reason, not to the error.
- **Expired or reused link.** Confirmation link → `?cause=confirm`. Reset link → New password `?cause=expired`. Recovery session expires mid-form → `?cause=submit` with Reset password again. No duration is stated anywhere (a Supabase setting).
- **Rate limit.** Sign-in, sign-up and the sign-up resend have none drawn; only the reset request does → Open question.
- **The map can't load and falls back.** Not applicable.
- **Long text.**
  - A long email in the Check inbox line wraps as running text inside `--measure`.
  - The addresses in the URL are capped (local part 64, domain 190) and filtered by a pattern on every page. New password's pages use a looser pattern.
  - The bar's title truncates between its buttons (Top bar).
- **200% text.** The overflow and focus checks cover every auth state at 390, 320 and 200% (CLAUDE.md checks 6, 22). The desktop photo half isn't drawn at 200% below 2296px, because the breakpoint is in rem.
- **Gate opened with a bad `next`.** It's dropped and the generic intro shows. Success then lands on Results list.

## Validation

- **Email** (Sign in / Sign up, Reset password).
  - Valid: non-blank (holds the bar action) and the browser's `type=email` check on submit. No other client check.
  - The error appears on submit as the browser's validation bubble. No inline field error is defined.
  - It clears when the browser clears it. The bar action is disabled while the field is blank.
  - Focus: the browser's own behavior. Not announced by the page.
- **Password, Sign in mode.**
  - Valid: non-blank after trimming.
  - Error on submit: `setCustomValidity` with `signin.form.message.enter-password`, then `reportValidity`, so the browser bubble shows and the browser moves focus. It clears on the next input.
  - Wrong credentials are known only after the request (the error page).
- **Password, Create account mode.**
  - Valid client-side: non-blank. The minimum of 8 `[?]` is a hint only, the Field hint as the field's description; no client length check (sign-in-sign-up.html ZONE comment, Flow 4). A short password is refused by the server and gives the couldn't-create-account error.
- **New password / Confirm new password.**
  - Checked on Save only, in order: under 8 characters → short; otherwise the two differ → mismatch. Then on the server: same as the current password → same.
  - The error appears on a new page. The field gets `aria-invalid` and is described by its error, which replaces only its own hint. It isn't a live region; the save-error Form alert is role alert.
  - It clears only on the next Save, which reloads the page. Typing doesn't clear it.
  - Both fields come back empty, because passwords never travel in the URL (`_conventions.md` § 2).
  - Save is not disabled at any point except while saving. No focus movement is defined after an error.
- **Bar action disabled meanwhile** (Sign in / Sign up and Reset password, at rest and on errors): `aria-disabled` while any visible required field is blank. A click on it and Enter in a field are ignored. It is re-checked after any click, because a mode switch changes which fields are visible.

## Phone, tablet and desktop

- **Below `--bp-desktop` (phone and tablet alike):**
  - All three screens are full pages, never sheets (`DESIGN.md` → Width, the sign-in screens by width, 2026-11-20).
  - The Gate layout's top bar floats in ground glass (`--glass-bar`) over the page and spans the screen. The content is a column at `--container-max`, centred; the type is the phone's.
  - No tab bar. Sign in → Reset password is a push (#37), and its ‹ Sign in back, as well as Reset Check inbox's, is the reverse (#38) (`motion.js` PUSH). New password ↔ Sign in is not a push.
- **From `--bp-desktop`:**
  - A split page. The form half on the left: the bar and the screen's content at `--form-w`, centred both ways. The photo half on the right: a race photo in `--photo-filter`, the Onrace wordmark (`shared.topnav.link.onrace`) in `--on-photo` over `--scrim`. The photo half is `aria-hidden` and is neither drawn nor loaded below a desktop.
  - No push (`motion.js` `wide()`).
  - The desktop top bar's Log result is one more entry into the gate (`results-list.html`, `data-requires-auth`).
- **The URL holds, at every width:** `next`, `mode` (kept in step by `history.replaceState`, so a reload keeps the mode), `email`, `cause`, `reason`, `reset=done`, `run=1` and the reviewer switches. It never holds a password.
- **Focus:** no page moves focus on load or after an error. It lands at the document start as the browser leaves it. Keyboard focus is the `--focus` ring on `:focus-visible`.

## What a static screen can't show

- **The prototype's session** is one sessionStorage flag, `onrace-signed-in`, scoped to the tab.
  - It is set by sign-in success and by the confirmation link's success. It is removed by New password's success and by Profile's Sign out. A recovery session is not modelled as a sign-in.
  - It is checked only when a gated link is clicked. A page opened directly is never redirected (`_conventions.md` § 2).
  - In the real app this is a Supabase session. Its persistence across tabs and reloads is not decided here → Open question.
- **Order and timing:**
  - Each loading page waits about a second, then replaces itself with `location.replace`. So Back from the result skips the loading page, and loading pages are never history entries. Opened without `run=1`, a loading page stays put for inspection.
  - Check inbox's link switches (`confirmed`, `opened`) also replace.
- **Announcements:**
  - The loading pages have a visually hidden `role=status` line.
  - The bar action's busy label is visually hidden, so only the spinner shows (`aria-busy`).
  - Sign-up resend: the status changes from sending to sent.
  - Password changed is revealed shortly after load inside an existing live region, so it is announced.
  - Errors are role alert in the markup of a freshly loaded page. Whether that is announced on load depends on the screen reader → Open question.
- **What carries over:**
  - The email carries across every gate page in the URL: typed on Sign in → Forgot password? (read at click time) → Reset → Check inbox → New password → back to Sign in pre-filled.
  - `next` carries across the whole of Flow 4 and Flow 6.
  - Use a different email on sign-up's Check inbox deliberately drops the email; on Reset's Check inbox it keeps it.
- **Keyboard:**
  - Escape equals the bar's leading button (Cancel → Race browse, or ‹ Sign in) on the form, error and loading pages. It does not work on the two Check inbox pages unless a link switch is in the URL, or on the expired-confirmation error (`?cause=confirm`). On those pages the listener sits after an early `return` in the script (see Open questions).
  - Enter submits unless a required field is blank.
  - Tab reaches Forgot password? with its 44pt target.
- **Disabled while busy:** the whole form, the segmented control and Forgot password? are disabled. Cancel and ‹ Sign in stay live, so leaving mid-request is allowed. What happens to the in-flight request then is not defined.
- **Mode switch.** The error belongs to the mode it was raised in: switching mode hides it, and switching back shows it again. The password `autocomplete` follows the mode (`current-password` / `new-password`). The page title follows the mode.
- **History traversal** (Back, Forward, swipe) skips the page transitions (CLAUDE.md → Motion follow-ups).

## Open questions

- Cancel on the gate always goes to Race browse, even when the gate was opened from Results or Profile. Should it return to where the person was? (`design-system/backlog.md` → Lesson 10 step 6, "Cancel on the sign-in gate"; flows.md DeadEnd2/4/8/10 as drawn.)
- New password's Save is never disabled for empty fields. Sign in and Reset password do disable theirs, and `animations/motion-inventory.md` #25 lists New password among the bars that enable once filled. Which is right? (`new-password.html` and `-error.html` have no bar-action script; `sign-in-sign-up.html` has it.)
- Create account shows the 8-character hint but has no client-side length check, while New password checks length client-side. Should sign-up check too, and is 8 final? It is `[?]`, a Supabase project setting, default 6 (flows.md Flow 4 and Flow 6 Decisions; CLAUDE.md → Auth method).
- How long do the confirmation link, the reset link and the recovery session last? No duration is named anywhere (`signin.expiry-note.helper.each-link-works-once`, `reset.expiry-note.helper.each-link-works-once`; check-inbox ZONE comments).
- Sign-up resend has no failure, loading-error or rate-limit branch (Flow 4 draws none), but the reset resend does. What should a failed or rate-limited confirmation resend show? Is there a cooldown between resends? (`sign-in-sign-up-check-inbox.html` script `resend()`.)
- Rate limits on sign-in and sign-up attempts (Supabase's "too many requests") aren't modelled. Which error shows? (`sign-in-sign-up-loading.html` exits.)
- With Confirm email on, Supabase may answer a sign-up for an already-registered address the same way as a new one, to avoid revealing accounts. If so, the already-registered case in `signin.inline-alert.message.email-may-already-have` would never occur. What does the real client receive, and which screen follows? (flows.md Flow 4 `SignUpOK`; not addressed.)
- What should happen to an in-flight request when the person Cancels or goes ‹ Sign in during loading? (Loading pages keep the leading button live; nothing defines cancellation.)
- Real session persistence: where does Supabase keep the session (tab, browser, across reloads), and when does it expire? What happens when a signed-in session expires while on an owner-only screen? (The prototype uses one tab-scoped sessionStorage flag; `_conventions.md` § 2.)
- What if a signed-in person opens the gate (a direct URL, or Back into it after success)? Should they be redirected to `next`? Pages never redirect themselves in the prototype.
- The Check inbox lines (`signin.what-to-do.text.we-sent-confirmation-link`, `reset.what-to-do.text.if-account-exists-maya`) ask the person to open the link on this device. What happens when a confirmation or reset link opens on another device or browser, or in a tab without `next`? Where does it land? (Check inbox lines; flows.md Success4 says `next`, but `next` only lives in this tab's URL.)
- Focus after an error page loads, and after a mode switch: should focus move to the alert or to the first invalid field? Is a role alert present at page load reliably announced? (No page moves focus.)
- Escape is meant to equal the leading button on every gate page (the scripts' comment: the gate is a modal task). On `sign-in-sign-up-check-inbox.html` (without `?confirmed=1`), `reset-password-check-inbox.html` (without `?opened=1`) and `sign-in-sign-up-error.html?cause=confirm`, the keydown listener is registered after an early `return`, so Escape does nothing there. Is that intended, or should a real build support Escape on these steps too? (Those pages' inline scripts.)
- Field errors on New password don't clear on input; they stay until the next Save. Should they clear when the field changes? (`new-password-error.html` script, no input listener.)
- The sign-in error (`signin.inline-alert.message.email-password-didn-t`) covers both wrong credentials and a dropped connection. Should the real client tell these apart, since it can, and show a connection-specific message? (`sign-in-sign-up-error.html` ZONE: "a wireframe can't tell them apart".)
- Is `next` meant to persist only in the URL? If the person follows the emailed link in a new tab, the landing falls back to Results list. Is that the intended default? (Loading and Check inbox scripts.)
- Email format: only the browser's native `type=email` check runs, and its bubble text isn't in `microcopy.md`. Is a product-styled inline email error needed? (sign-in-sign-up.html, reset-password.html.)
- No transition is defined between auth pages and their loading or result pages (the loading → content crossfade #29 doesn't match the auth file names in `motion.js` `kind()`). Is "instant" intended for every auth state change other than the Sign in ↔ Reset push?
