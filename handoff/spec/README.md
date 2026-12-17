# Behavior spec

Lesson 12, step 2 (2026-12-16). What the prototype in `wireframes/` does, flow by flow, written for the developer who builds it. It covers what a static screen can't show: the order of events, the states and what triggers each, validation, focus, announcements, the URL, and how phone, tablet and desktop differ. It describes only what the prototype, `flows.md`, `wireframes/_screens.md`, `DESIGN.md` and `concept/concept.md` define. Where they define nothing, the spec says so, and the question goes to [`../onboarding-gaps.md`](../onboarding-gaps.md) → 14.

| Flow | File | Screens | `flows.md` |
|---|---|---|---|
| Discover | [`discover.md`](discover.md) | Race browse, Race detail | Main Job 1 |
| Log a result | [`log-result.md`](log-result.md) | Log result, Race picker | Related Job 3 |
| Add official result link | [`add-official-link.md`](add-official-link.md) | the add-link sheet over Results list or Result detail | Flow 3, the no-link branch |
| Results and result detail | [`results.md`](results.md) | Results list, Result detail | Related Job 4 |
| Sign in, Sign up, Reset password, New password | [`auth.md`](auth.md) | Sign in / Sign up, Reset password, New password | Flows 2–6 (the gate), 4, 6 |
| Profile | [`profile.md`](profile.md) | Profile | Flow 5 |

What each screen is built from, element by element, and which token moves what: [`../map.md`](../map.md). The words: [`../../voice.md`](../../voice.md) and [`../../microcopy.md`](../../microcopy.md).

## How to read a spec

Every file has the same sections, in this order: Steps, States, Edge cases, Validation, Phone, tablet and desktop, What a static screen can't show, Open questions.

- **References, not copies.** Each spec names things and never copies them, so it can't drift from its source:
  - **Words:** a `microcopy.md` key, such as `browse.error-state.button.try-again`. A key ending in `*` stands for every key that begins that way, such as the sample instances of one line (`result.actions.button.open-official-result-*`). Catalog data, reference data and user-written text have no keys; the specs name them as such.
  - **Components:** the names in `ui/inventory.md`, such as Field error, Form alert, Inline error, State message, Status line, Confirm alert, Action sheet, Modal sheet, Bar action and Text link.
  - **Values:** semantic token roles from `design-system/tokens/tokens.css`, such as `--error` and `--dur-slow`.
  - **Motion:** a moment's number in `animations/motion-inventory.md`, such as #15. The inventory's "Today" column records how things stood before Lesson 11; what was decided and built is in its "Decided" section.
- **Trigger** names the real condition first, then the prototype's stand-in: a state page, a URL switch (`?cause=`, `&fail=1`, `&empty=1`) or `navigator.onLine`. The prototype can't fail for real, so every "connection fails" is one of these switches (`wireframes/_conventions.md` § 2).
- **Phone and tablet are one layout.** Below `--bp-desktop`, a tablet is the phone's layout at the window's width. From `--bp-desktop`, the product is a desktop web app (`DESIGN.md` → Width).
- **Every state change is a page load in the prototype.** Loading pages replace themselves, so they never stay in history. A real single-page app will need to decide what that means for focus and announcements (see the Open questions in each file).

## Where the flows differ

These are the places where one rule a developer might expect to be shared behaves differently from flow to flow. Each is a fact from the specs, not a proposal. Which one is intended is an open question (`../onboarding-gaps.md` → 14). Until the designer decides, new work (an example, a new form) follows the flow nearest to it and says which one (`design-system/CONTRIBUTING.md` → A new example).

- **Validity of the official result link is the same in both flows that take one.** Trimmed, the link must parse as a URL whose protocol is `http:` or `https:`. Nothing else is checked: not the domain, not whether it opens, not whether it duplicates another result's link. In both flows the error's words ask for `https://` while `http:` passes. The error keys differ by screen: `log.proof.message.that-isn-t-link` on Log result, `results.add-link.message.that-isn-t-link` on the add-link sheet.
- **An empty link is never an error in either flow, but it is presented differently.** On Log result an empty link saves the result as self-reported, with no evidence. On the add-link sheet, Save is disabled while the field is empty, and an empty submit does nothing.
- **When a field error clears:**
  - Log result and New password: only on the next Save.
  - The add-link sheet: on the first keystroke after it shows.
  - Profile: when that field changes again, or on Try again.
- **Whether the bar's Save or confirm is disabled until the form is filled:**
  - Sign in / Sign up, Reset password and the add-link sheet: disabled (`aria-disabled`) until every visible required field has text.
  - Log result and New password: always enabled, with validation on submit.
  - Motion moment #25 lists all five as enabling once filled.
- **Focus after an error:** only the add-link sheet puts focus back in its field. Every other flow loads the error as a new page and leaves focus where the browser puts it.
- **Opening an external link:** Race detail's Register and Result detail's Open official result both check the link (http(s), and that the browser opened a tab) and show a Confirm alert when it fails. On a desktop, the same buttons in the race card and the result card are plain new-tab links with no check and no alert.
- **Escape:**
  - It closes the Filters sheet, the race card on a desktop, the add-link sheet (while focus is inside it), the discard action sheet (as Keep editing) and the Confirm alerts (as Cancel or Dismiss).
  - On most gate pages it does what the bar's leading button does, but not on the two Check inbox pages, and not on the expired-confirmation error.
  - On the Log result sheet it does nothing that is defined.
- **The sign-in gate:** a link marked `data-requires-auth` checks the session on click: the Results and Profile tabs, and Log result in the desktop top bar. The same links in the desktop top bar of Race detail and Result detail aren't marked. No page redirects itself.
