# Correspondence map

What every screen is built from, element by element: the zone, the design-system component, the tokens that component reads and the `microcopy.md` key of every line it carries. At the end, the reverse index: for every token, the components and screens where it stands, so that "if I change this token, what moves" has an answer.

**Generated, never edited by hand:** `python3 scripts/build_handoff_map.py` writes this file from the code. The screens come from `wireframes/`, the components from `ui/inventory.md` → Showcase map, the tokens from `design-system/components/` and `design-system/tokens/tokens.css`, and the keys from `microcopy.md`. Every build runs it with `--check` and stops if this file is out of date. After a change to a screen, a component, a token or a line, run it and ship the new map with the change.

**The rest of the handoff package:**
- [`../voice.md`](../voice.md): how Onrace speaks: Forbidden, Dictionary, the Microcopy rules, the Principles.
- [`../microcopy.md`](../microcopy.md): every product line, each with a stable key (the Keys column). Rendered and searchable in [`voice.html`](https://juliamakedonska.github.io/Onrace/voice.html).
- [`spec/`](spec/README.md): the behavior of every flow.
- [`onboarding-gaps.md`](onboarding-gaps.md): what isn't clear yet.

**A new line for a screen not yet in the map:** write it in `microcopy.md` first, as a new row at the end with its screen, zone, type, source and a new key `<screen>.<zone>.<type>.<words>`, following `voice.md`. Then put it on the screen, run `python3 scripts/build_voice_html.py` and this script, and the line appears here under its screen.

Rows cover the 10 screens in `wireframes/`. The Saved races example in `design-system/examples/` tests the system and isn't a screen, so it isn't mapped.

**How to read a row:**
- **Zone:** the screen region, from the page's `ZONE` comments.
- **Component:** its name in `ui/inventory.md`. The link goes to its entry under Components below, with every token it reads.
- **Roles read:** the semantic roles that component reads. Every component also reads primitives (spacing, radii, sizes); those are listed per component below.
- **Keys:** the `microcopy.md` keys of Onrace's own lines the element carries (Source "UI copy"), in the order they appear. Catalog data, reference data and user-written text aren't ours to write, and a line a script writes isn't in the markup, so a row may have none. Sample copies of one element (one per sample race or result) are one row, with every key they carry.
- **States:** the state pages the element appears on (`base`, `empty`, `error`, `loading`, `check-inbox`).
- **Width:** "desktop" means the component's CSS changes at `--bp-desktop`; "own width" means it reflows by its own width (a container query at `--stack-w`). Below `--bp-desktop`, a tablet is the phone at the window's width. Each flow's spec describes what changes per screen, under Phone, tablet and desktop.

## Screens

| Screen | Pages | Rows | Spec |
|---|---|---|---|
| [Race browse](#race-browse) | empty, error, loading, base | 37 | [`spec/discover.md`](spec/discover.md) |
| [Race detail](#race-detail) | error, loading, base | 14 | [`spec/discover.md`](spec/discover.md) |
| [Results list](#results-list) | empty, error, loading, base | 33 | [`spec/results.md`](spec/results.md) |
| [Log result](#log-result) | error, loading, base | 19 | [`spec/log-result.md`](spec/log-result.md) |
| [Race picker](#race-picker) | empty, error, loading, base | 14 | [`spec/log-result.md`](spec/log-result.md) |
| [Result detail](#result-detail) | error, loading, base | 23 | [`spec/results.md`](spec/results.md) |
| [Sign in / Sign up](#sign-in-sign-up) | check-inbox, error, loading, base | 18 | [`spec/auth.md`](spec/auth.md) |
| [Reset password](#reset-password) | check-inbox, error, loading, base | 11 | [`spec/auth.md`](spec/auth.md) |
| [New password](#new-password) | error, loading, base | 15 | [`spec/auth.md`](spec/auth.md) |
| [Profile](#profile) | error, loading, base | 19 | [`spec/profile.md`](spec/profile.md) |

## Race browse

Pages: `wireframes/race-browse-empty.html`, `wireframes/race-browse-error.html`, `wireframes/race-browse-loading.html`, `wireframes/race-browse.html`. Phone, tablet and desktop: [`spec/discover.md`](spec/discover.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| — | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `browse.title.heading.discover` `browse.bar.heading.discover` | base, empty, error, loading | desktop |
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `browse.bar.heading.discover` | base, empty, error, loading | — |
| top bar | [Large title header](#c-large-title-header) | `--dur-fast` `--ease-standard` `--glass-ground` `--glass-rim` | `browse.bar.heading.discover` | base, empty, error, loading | — |
| search | [Search field](#c-search-field) | `--boundary` `--boundary-hover` `--boundary-pressed` `--focus` `--surface` `--text-primary` `--text-secondary` | `browse.search.label.search-races-name-city` `browse.search.placeholder.race-name-city` | base, empty, error, loading | — |
| shared controls | [Controls bar](#c-controls-bar) | `--glass-ground` `--glass-rim` `--hairline` | — | base, empty, error, loading | — |
| shared controls | [Filters trigger with count](#c-filters-trigger-with-count) | `--selected` | `browse.controls.button.filters-3` `browse.controls.button.filters` | base, empty, error, loading | — |
| shared controls | [Segmented control](#c-segmented-control) | `--boundary` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--text-primary` `--text-secondary` | `browse.controls.a11y.choose-view` `browse.controls.button.list` `browse.controls.button.map` | base, empty, error, loading | — |
| active filter chips | [Active filter chips row](#c-active-filter-chips-row) | `--raised` `--raised-hover` `--raised-pressed` `--text-primary` `--text-secondary` | `browse.chips.a11y.active-filters` `browse.chips.a11y.middle-east-remove-filter` `browse.chips.a11y.triathlon-remove-filter` `browse.chips.a11y.1-oct-30-nov` | base, empty, error, loading | — |
| active filter chips | [Text link](#c-text-link) | `--dur-base` `--ease-standard` `--focus` `--text-hover` `--text-pressed` `--text-primary` | `browse.chips.button.clear-all-filters` | base, empty, error, loading | — |
| results row | [Results row](#c-results-row) | `--text-primary` `--text-secondary` | `browse.card.text.loading-races` | base, empty, error, loading | — |
| Map or list view | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `browse.card.a11y.map-list-view` | base, empty, error, loading | desktop |
| empty state | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `browse.empty-state.heading.no-races-match-current` `browse.empty-state.message.remove-filter-try-wider` `browse.empty-state.message.only-races-race-catalog` | empty | — |
| empty state | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `browse.empty-state.button.change-filters` | empty | desktop |
| Map or list view | [Static map](#c-static-map) | `--bar-hover` `--bar-pressed` `--boundary` `--boundary-hover` `--boundary-pressed` `--float-shadow` `--focus` `--glass-bar` `--glass-rim` `--map-land` `--map-lines` `--map-water` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--text-primary` `--text-secondary` | `browse.loading-state.a11y.loading-races-map` `browse.card.a11y.map-filtered-races` | base, empty, error, loading | — |
| Map or list view | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `browse.empty-state.heading.no-races-match-current` `browse.empty-state.message.remove-filter-try-wider` `browse.empty-state.message.only-races-race-catalog` `browse.error-state.heading.couldn-t-load-races` `browse.error-state.message.connection-may-have-dropped` | empty, error | — |
| Map or list view | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `browse.empty-state.button.change-filters` `browse.error-state.a11y.try-again-loading-races` `browse.error-state.button.try-again` | empty, error | desktop |
| detail pane | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `shared.pane.a11y.race-detail-result-detail` | base, empty, error, loading | desktop |
| detail pane | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | — | base, empty, error, loading | — |
| detail pane | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `browse.pane.heading.no-race-selected` | base, empty, error, loading | — |
| global nav | [Tab bar](#c-tab-bar) | `--accent-fill` `--accent-hover` `--accent-ink` `--accent-pressed` `--bar-hover` `--bar-pressed` `--float-shadow` `--focus-on-accent` `--glass-bar` `--glass-rim` `--hairline` `--on-accent-fill` `--text-primary` `--text-secondary` | `browse.tabbar.a11y.global-navigation` `shared.topnav.link.onrace` `browse.tabbar.tab.discover` `browse.tabbar.tab.results` `browse.tabbar.tab.profile` `shared.topnav.button.log-result` | base, empty, error, loading | desktop |
| filters sheet | [Modal sheet](#c-modal-sheet) | `--boundary` `--dur-base` `--dur-slow` `--ease-enter` `--ease-exit` `--float-shadow` `--frame` `--glass-rim` `--glass-sheet` `--group` `--group-hover` `--group-pressed` `--move-md` `--move-own` `--move-sm` `--opacity-away` `--page` `--scrim` `--surface` `--text-secondary` | `browse.filters-sheet.label.region` `browse.filters-sheet.label.race-date-from` `browse.filters-sheet.label.race-date` | base, empty, error, loading | desktop |
| sheet bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `browse.filters-sheet.button.cancel` `browse.filters-card.button.clear-all` `browse.filters-sheet.heading.filters` | base, empty, error, loading | — |
| sheet bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `browse.filters-sheet.button.apply` `browse.filters-card.button.done` | base, empty, error, loading | desktop |
| filters sheet | [Pop-up select](#c-pop-up-select) | `--text-primary` `--text-secondary` | `browse.filters-sheet.option.all-regions` | base, empty, error, loading | own width |
| filters sheet | [Date field](#c-date-field) | `--focus` `--raised` `--raised-hover` `--raised-pressed` `--text-primary` `--text-secondary` | — | base, empty, error, loading | — |
| filters sheet | [Grouped settings rows](#c-grouped-settings-rows) | `--focus` `--hairline` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary` | `browse.filters-sheet.label.sport-type` | base, empty, error, loading | own width |
| filters sheet | [Sport-type rows](#c-sport-type-rows) | `--focus` `--text-primary` | — | base, empty, error, loading | — |
| error state | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `browse.error-state.heading.couldn-t-load-races` `browse.error-state.message.connection-may-have-dropped` | error | — |
| error state | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `browse.error-state.a11y.try-again-loading-races` `browse.error-state.button.try-again` | error | desktop |
| results row | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| results row | [Sort button](#c-sort-button) | `--focus` `--text-hover` `--text-pressed` `--text-primary` | `browse.card.a11y.soonest-first-sort-order` `browse.card.option.soonest-first-sort-button` | base, loading | — |
| loading state | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| loading state | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| loading state | [Race photo](#c-race-photo) | — | — | loading | — |
| Map or list view | [Race card](#c-race-card) | `--focus` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary` | — | base | own width |
| Map or list view | [Race photo](#c-race-photo) | — | — | base | — |
| Map or list view | [Format chip](#c-format-chip) | `--chip-text` `--raised` | — | base | — |

## Race detail

Pages: `wireframes/race-detail-error.html`, `wireframes/race-detail-loading.html`, `wireframes/race-detail.html`. Phone, tablet and desktop: [`spec/discover.md`](spec/discover.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `race.bar.a11y.back` `race.bar.nav.discover` | base, error, loading | — |
| race | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `race.race.heading.couldn-t-load-race` `race.race.message.connection-may-have-dropped` | error | — |
| race | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `race.race.a11y.try-again-loading-race` `race.race.button.try-again` | error | desktop |
| sticky action bar | [Sticky action bar](#c-sticky-action-bar) | `--glass-bar` `--glass-rim` `--text-secondary` | `race.actions.helper.opens-race-website-registration` | base, error, loading | — |
| sticky action bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `race.actions.button.register-bmw-berlin-marathon` `race.actions.button.register-hyrox-com` `race.actions.button.register-spartan-com` `race.actions.button.register-baa-org` `race.actions.button.register-utmb-world` | base, error | desktop |
| RegLinkError as a native alert | [Confirm alert](#c-confirm-alert) | `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--ease-standard` `--error` `--float-shadow` `--glass-rim` `--glass-sheet` `--hairline` `--scrim` `--sheet-hover` `--sheet-pressed` `--text-primary` `--text-secondary` | `race.actions.heading.couldn-t-open-race` `race.actions.message.race-website-didn-t` `race.register-alert.a11y.dismiss-message` `race.actions.button.dismiss` | error | — |
| Global navigation | [Tab bar](#c-tab-bar) | `--accent-fill` `--accent-hover` `--accent-ink` `--accent-pressed` `--bar-hover` `--bar-pressed` `--float-shadow` `--focus-on-accent` `--glass-bar` `--glass-rim` `--hairline` `--on-accent-fill` `--text-primary` `--text-secondary` | `race.bar.nav.discover` | base, error, loading | desktop |
| race | [Detail section](#c-detail-section) | `--text-primary` | `race.loading-state.heading.race-details-visually-hidden` `race.race.status.loading-race-details` `race.race.heading.about-race` | base, error, loading | — |
| race | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| race | [Race photo](#c-race-photo) | — | — | base, error, loading | — |
| sticky action bar | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| race | [Format chip](#c-format-chip) | `--chip-text` `--raised` | — | base, error | — |
| race | [Detail header and facts](#c-detail-header-and-facts) | `--text-primary` `--text-secondary` | `race.race.label.sport-type` `race.race.label.race-date` `race.race.label.location` | base, error | own width |
| race | [Official race website link](#c-official-race-website-link) | — | `race.race.heading.official-race-website` | base, error | — |

## Results list

Pages: `wireframes/results-list-empty.html`, `wireframes/results-list-error.html`, `wireframes/results-list-loading.html`, `wireframes/results-list.html`. Phone, tablet and desktop: [`spec/results.md`](spec/results.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `results.bar.heading.results` | base, empty, error, loading | — |
| top bar | [Large title header](#c-large-title-header) | `--dur-fast` `--ease-standard` `--glass-ground` `--glass-rim` | `results.bar.heading.results` | base, empty, error, loading | — |
| top bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `shared.topnav.button.log-result` | base, empty, error, loading | desktop |
| header | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `results.header.heading.results` | base, empty, error, loading | desktop |
| results row | [Results row](#c-results-row) | `--text-primary` `--text-secondary` | `results.card.text.loading-results` | base, empty, error, loading | — |
| empty state | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `results.empty-state.a11y.results-archive` `results.error-state.a11y.results-archive` `results.loading-state.a11y.results-archive` | empty | desktop |
| empty state | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `results.empty-state.heading.no-results-logged-yet` `results.empty-state.message.keep-official-race-results` | empty | — |
| empty state | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `results.empty-state.button.log-first-result` | empty | desktop |
| detail pane | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `shared.pane.a11y.race-detail-result-detail` | base, empty, error, loading | desktop |
| detail pane | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `results.pane.heading.no-result-selected` | base, empty, error, loading | — |
| global nav | [Tab bar](#c-tab-bar) | `--accent-fill` `--accent-hover` `--accent-ink` `--accent-pressed` `--bar-hover` `--bar-pressed` `--float-shadow` `--focus-on-accent` `--glass-bar` `--glass-rim` `--hairline` `--on-accent-fill` `--text-primary` `--text-secondary` | `results.tabbar.a11y.global-navigation` `shared.topnav.link.onrace` `results.tabbar.tab.discover` `results.tabbar.tab.results` `results.tabbar.tab.profile` `results.header.button.log-result` `shared.topnav.button.log-result` | base, empty, error, loading | desktop |
| error state | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `results.empty-state.a11y.results-archive` `results.error-state.a11y.results-archive` `results.loading-state.a11y.results-archive` | error | desktop |
| error state | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `results.error-state.heading.couldn-t-load-results` `results.error-state.message.connection-may-have-dropped` | error | — |
| error state | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `results.error-state.a11y.try-again-loading-results` `results.error-state.button.try-again` | error | desktop |
| results row | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| loading state | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `results.empty-state.a11y.results-archive` `results.error-state.a11y.results-archive` `results.loading-state.a11y.results-archive` | loading | desktop |
| loading state | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| loading state | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| saved confirmation | [Status line](#c-status-line) | `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--surface` `--text-primary` `--text-secondary` | — | base | — |
| results row | [Order label](#c-order-label) | `--hairline` `--text-secondary` | — | base | — |
| logged results | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `results.list.a11y.results-archive` | base | desktop |
| logged results | [Result row](#c-result-row) | `--raised-hover` `--raised-pressed` `--selected` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary` | — | base | desktop |
| logged results | [Race photo](#c-race-photo) | — | — | base | — |
| logged results | [Finish time](#c-finish-time) | `--text-primary` `--text-secondary` | — | base | — |
| logged results | [Format chip](#c-format-chip) | `--chip-text` `--raised` | — | base | — |
| logged results | [Proof line](#c-proof-line) | `--text-secondary` | `results.list.row.self-reported-via-athlinks` `results.list.row.self-reported-via-results` `results.list.row.self-reported-via-valenciaciudaddelrunning` `results.list.row.self-reported-via-berlin` `results.list.row.self-reported-no-official` | base | — |
| logged results | [Text link](#c-text-link) | `--dur-base` `--ease-standard` `--focus` `--text-hover` `--text-pressed` `--text-primary` | `results.list.link.add-official-result-link` | base | — |
| add link sheet | [Modal sheet](#c-modal-sheet) | `--boundary` `--dur-base` `--dur-slow` `--ease-enter` `--ease-exit` `--float-shadow` `--frame` `--glass-rim` `--glass-sheet` `--group` `--group-hover` `--group-pressed` `--move-md` `--move-own` `--move-sm` `--opacity-away` `--page` `--scrim` `--surface` `--text-secondary` | — | base | desktop |
| add link sheet | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `results.add-link.nav.cancel` `results.add-link.heading.official-result-link` | base | — |
| add link sheet | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `results.add-link.button.save-visible-save-official` | base | desktop |
| add link sheet | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `results.add-link.placeholder.https-placeholder-official-result` | base | — |
| add link sheet | [Field error](#c-field-error) | `--dur-fast` `--ease-standard` `--error` | `results.add-link.message.that-isn-t-link` | base | — |
| add link sheet | [Field hint](#c-field-hint) | `--text-secondary` | `results.add-link.helper.paste-link-result-from` | base | — |

## Log result

Pages: `wireframes/log-result-error.html`, `wireframes/log-result-loading.html`, `wireframes/log-result.html`. Phone, tablet and desktop: [`spec/log-result.md`](spec/log-result.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| — | [Modal sheet](#c-modal-sheet) | `--boundary` `--dur-base` `--dur-slow` `--ease-enter` `--ease-exit` `--float-shadow` `--frame` `--glass-rim` `--glass-sheet` `--group` `--group-hover` `--group-pressed` `--move-md` `--move-own` `--move-sm` `--opacity-away` `--page` `--scrim` `--surface` `--text-secondary` | — | base, error, loading | desktop |
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `log.bar.nav.cancel` `log.bar.heading.log-result` | base, error, loading | — |
| top bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `log.bar.a11y.save-result` `log.bar.button.save` | base, error, loading | desktop |
| log form | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `log.form.heading.result-details` `log.race-facts.label.race-name` `log.race-facts.placeholder.e-g-berlin-marathon` `log.race-facts.label.race-date` `log.race-facts.label.sport-type` `log.finish-time.label.finish-time` `log.finish-time.placeholder.e-g-3-12` `log.proof.label.official-result-link` `log.proof.placeholder.e-g-https-berlin` `log.bar.status.saving-result` | base, error, loading | — |
| save error | [Form alert](#c-form-alert) | — | `log.save-error.heading.couldn-t-save-result` `log.save-error.message.connection-may-have-dropped` | error | — |
| intro | [Form intro](#c-form-intro) | `--text-secondary` | `log.intro.helper.every-field-but-official` | base, error, loading | — |
| catalog link | [Catalog row](#c-catalog-row) | `--text-primary` `--text-secondary` | `log.catalog-link.row.find-race-catalog` | base, error, loading | — |
| catalog link | [Field hint](#c-field-hint) | `--text-secondary` | `log.catalog-link.row.optional-fills-race-name` | base, error, loading | — |
| linked race | [Linked race card](#c-linked-race-card) | `--group` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `log.linked-race.text.from-race-catalog` | base, error, loading | — |
| linked race | [Secondary button](#c-secondary-button) | `--raised` `--raised-hover` `--raised-pressed` `--text-primary` | `log.linked-race.button.unlink-race` | base, error, loading | — |
| race facts | [Date field](#c-date-field) | `--focus` `--raised` `--raised-hover` `--raised-pressed` `--text-primary` `--text-secondary` | — | base, error, loading | — |
| race facts | [Pop-up select](#c-pop-up-select) | `--text-primary` `--text-secondary` | `log.race-facts.option.choose-sport-type` | base, error, loading | own width |
| race facts | [Field error](#c-field-error) | `--dur-fast` `--ease-standard` `--error` | `log.race-facts.message.add-race-name` `log.race-facts.message.add-date-you-raced` `log.race-facts.message.choose-sport-type` | error | — |
| finish time | [Field hint](#c-field-hint) | `--text-secondary` | `log.finish-time.helper.hours-minutes-seconds-exactly` | base, error, loading | — |
| finish time | [Field error](#c-field-error) | `--dur-fast` `--ease-standard` `--error` | `log.finish-time.message.add-finish-time-e` | error | — |
| proof | [Field hint](#c-field-hint) | `--text-secondary` | `log.proof.helper.optional-you-can-add` | base, error, loading | — |
| proof | [Field error](#c-field-error) | `--dur-fast` `--ease-standard` `--error` | `log.proof.message.that-isn-t-link` | error | — |
| discard confirm | [Action sheet](#c-action-sheet) | `--dur-base` `--dur-slow` `--ease-enter` `--ease-exit` `--error` `--float-shadow` `--glass-rim` `--glass-sheet` `--hairline` `--scrim` `--sheet-hover` `--sheet-pressed` `--text-primary` `--text-secondary` | `log.discard-confirm.message.result-isn-t-saved` `log.discard-confirm.button.discard-result` `log.discard-confirm.button.keep-editing` | base, error | desktop |
| log form | [Locked form](#c-locked-form) | `--opacity-disabled` | `log.race-facts.label.race-name` `log.race-facts.placeholder.e-g-berlin-marathon` `log.race-facts.label.race-date` `log.race-facts.label.sport-type` `log.finish-time.label.finish-time` `log.finish-time.placeholder.e-g-3-12` `log.proof.label.official-result-link` `log.proof.placeholder.e-g-https-berlin` | loading | — |

## Race picker

Pages: `wireframes/race-picker-empty.html`, `wireframes/race-picker-error.html`, `wireframes/race-picker-loading.html`, `wireframes/race-picker.html`. Phone, tablet and desktop: [`spec/log-result.md`](spec/log-result.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `picker.bar.nav.log-result-back-button` `picker.bar.heading.find-race` | base, empty, error, loading | — |
| search | [Search field](#c-search-field) | `--boundary` `--boundary-hover` `--boundary-pressed` `--focus` `--surface` `--text-primary` `--text-secondary` | `picker.search.label.search-races-name-city` `picker.search.placeholder.race-name-city` | base, empty, error, loading | — |
| empty state | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `picker.empty-state.message.only-past-races-race` | empty | — |
| empty state | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `picker.empty-state.button.type-instead` `picker.error-state.button.type-instead` | empty | desktop |
| error state | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `picker.error-state.heading.couldn-t-load-race` `picker.error-state.message.connection-may-have-dropped` | error | — |
| error state | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `picker.error-state.a11y.try-again-loading-race` `picker.error-state.button.try-again` `picker.empty-state.button.type-instead` `picker.error-state.button.type-instead` | error | desktop |
| loading | [List intro](#c-list-intro) | `--text-secondary` | `picker.loading.helper.past-races-race-catalog` | loading | — |
| loading | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `picker.loading.status.loading-past-races` | loading | desktop |
| loading | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| loading | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| past races | [List intro](#c-list-intro) | `--text-secondary` | `picker.past-races.helper.past-races-race-catalog-1` `picker.past-races.a11y.past-races-race-catalog` | base | — |
| past races | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `picker.past-races.a11y.past-races-race-catalog` | base | desktop |
| past races | [Race card](#c-race-card) | `--focus` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary` | — | base | own width |
| past races | [Format chip](#c-format-chip) | `--chip-text` `--raised` | — | base | — |

## Result detail

Pages: `wireframes/result-detail-error.html`, `wireframes/result-detail-loading.html`, `wireframes/result-detail.html`. Phone, tablet and desktop: [`spec/results.md`](spec/results.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `result.bar.a11y.back` `result.bar.nav.results` | base, error, loading | — |
| result | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `result.result.heading.couldn-t-load-result` `result.result.message.connection-may-have-dropped` | error | — |
| result | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `result.result.a11y.try-again-loading-result` `result.result.button.try-again` | error | desktop |
| sticky action bar | [Sticky action bar](#c-sticky-action-bar) | `--glass-bar` `--glass-rim` `--text-secondary` | `result.actions.helper.opens-official-timing-site` `result.actions.helper.paste-from-official-timing` | base, error, loading | — |
| sticky action bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `result.actions.button.open-official-result-1` `result.actions.button.open-official-result-2` `result.actions.button.open-official-result-3` `result.actions.button.open-official-result-4` `result.actions.button.add-official-result-link` | base, error | desktop |
| LinkError as a native alert | [Confirm alert](#c-confirm-alert) | `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--ease-standard` `--error` `--float-shadow` `--glass-rim` `--glass-sheet` `--hairline` `--scrim` `--sheet-hover` `--sheet-pressed` `--text-primary` `--text-secondary` | `result.actions.heading.couldn-t-open-official` `result.actions.message.official-result-athlinks-com` `result.actions.message.official-result-results-hyrox` `result.actions.message.official-result-valenciaciudaddelrunning-com` `result.actions.message.official-result-berlin-r` `result.actions.a11y.dismiss-message` `result.actions.button.dismiss` `result.actions.a11y.try-again-opening-official` `result.result.button.try-again` `result.actions.button.try-again` | error | — |
| Global navigation | [Tab bar](#c-tab-bar) | `--accent-fill` `--accent-hover` `--accent-ink` `--accent-pressed` `--bar-hover` `--bar-pressed` `--float-shadow` `--focus-on-accent` `--glass-bar` `--glass-rim` `--hairline` `--on-accent-fill` `--text-primary` `--text-secondary` | `result.bar.nav.results` | base, error, loading | desktop |
| result | [Detail section](#c-detail-section) | `--text-primary` | `result.loading-state.heading.result-details-visually-hidden` `result.result.status.loading-result-details` `result.result.heading.official-result-link` `results.add-link.heading.official-result-link` | base, error, loading | — |
| result | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| sticky action bar | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |
| result | [Race photo](#c-race-photo) | — | — | base, error | — |
| result | [Finish time](#c-finish-time) | `--text-primary` `--text-secondary` | `result.result.label.finish-time` | base, error | — |
| result | [Detail header and facts](#c-detail-header-and-facts) | `--text-primary` `--text-secondary` | `result.result.label.race-date` `result.result.label.sport-type` | base, error | own width |
| result | [Proof URL and note](#c-proof-url-and-note) | `--text-primary` `--text-secondary` | — | base, error | — |
| result | [Text link](#c-text-link) | `--dur-base` `--ease-standard` `--focus` `--text-hover` `--text-pressed` `--text-primary` | `result.link.button.copy-link-visible-changes` | base, error | — |
| result | [Proof line](#c-proof-line) | `--text-secondary` | `result.result.text.self-reported-via-athlinks` `result.result.text.self-reported-via-results` `result.result.text.self-reported-via-valenciaciudaddelrunning` `result.result.text.self-reported-via-berlin` `result.result.text.self-reported-no-official` | base, error | — |
| result | [Proof URL and note](#c-proof-url-and-note) | `--text-primary` `--text-secondary` | `result.result.helper.onrace-doesn-t-verify` `result.result.helper.without-official-result-link` | base, error | — |
| add link sheet | [Modal sheet](#c-modal-sheet) | `--boundary` `--dur-base` `--dur-slow` `--ease-enter` `--ease-exit` `--float-shadow` `--frame` `--glass-rim` `--glass-sheet` `--group` `--group-hover` `--group-pressed` `--move-md` `--move-own` `--move-sm` `--opacity-away` `--page` `--scrim` `--surface` `--text-secondary` | — | base | desktop |
| add link sheet | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `results.add-link.nav.cancel` `results.add-link.heading.official-result-link` | base | — |
| add link sheet | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `results.add-link.button.save-visible-save-official` | base | desktop |
| add link sheet | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `results.add-link.placeholder.https-placeholder-official-result` | base | — |
| add link sheet | [Field error](#c-field-error) | `--dur-fast` `--ease-standard` `--error` | `results.add-link.message.that-isn-t-link` | base | — |
| add link sheet | [Field hint](#c-field-hint) | `--text-secondary` | `results.add-link.helper.paste-link-result-from` | base | — |

## Sign in / Sign up

Pages: `wireframes/sign-in-sign-up-check-inbox.html`, `wireframes/sign-in-sign-up-error.html`, `wireframes/sign-in-sign-up-loading.html`, `wireframes/sign-in-sign-up.html`. Phone, tablet and desktop: [`spec/auth.md`](spec/auth.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| — | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `shared.topnav.link.onrace` | base, error, loading, check-inbox | desktop |
| modal top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `signin.bar.nav.cancel` `signin.bar.heading.check-inbox-1` `signin.bar.heading.check-inbox-2` `signin.bar.heading.account-1` `signin.bar.heading.account-2` | base, error, loading, check-inbox | — |
| — | [Gate layout](#c-gate-layout) | `--dur-base` `--ease-standard` `--error` `--on-photo` `--scrim` `--text-secondary` | `signin.resend.a11y.send-new-confirmation-link` `signin.resend.status.sending-new-confirmation-link` `signin.resend.helper.sent-check-inbox-again` `signin.resend.status.sent-check-inbox-again` `signin.expiry-note.helper.each-link-works-once` | base, error, loading, check-inbox | desktop |
| what to do | [Check-inbox block](#c-check-inbox-block) | `--text-primary` `--text-secondary` | `signin.what-to-do.heading.confirm-email` | check-inbox | — |
| resend | [Secondary button](#c-secondary-button) | `--raised` `--raised-hover` `--raised-pressed` `--text-primary` | `signin.resend.button.send-new-link` `signin.resend.button.sending` | check-inbox | — |
| resend | [Status line](#c-status-line) | `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--surface` `--text-primary` `--text-secondary` | `signin.resend.helper.sent-check-inbox-again` `signin.resend.status.sent-check-inbox-again` | check-inbox | — |
| use a different email | [Text link](#c-text-link) | `--dur-base` `--ease-standard` `--focus` `--text-hover` `--text-pressed` `--text-primary` | `signin.other-email.button.use-different-email` | check-inbox | — |
| modal top bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `signin.mode.button.sign` `signin.below-password.button.sign-top-bar-s` `signin.below-password.button.create-visible-name-create` | base, error, loading | desktop |
| why you're signing in | [Gate intro](#c-gate-intro) | `--text-secondary` | `signin.why.helper.sign-see-results-archive-1` `signin.why.helper.create-account-start-results-1` `signin.why.helper.sign-see-account` `signin.why.helper.sign-see-results-archive-2` `signin.why.helper.create-account-start-results-3` | base, error, loading | — |
| expired or used confirmation link | [Inline error](#c-inline-error) | `--error` `--error-surface` `--text-primary` | `signin.confirm-expired.heading.confirmation-link-has-expired` `signin.confirm-expired.message.may-also-have-been` | error | — |
| expired or used confirmation link | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `signin.confirm-expired.button.send-new-link` | error | desktop |
| Sign in / Create account | [Segmented control](#c-segmented-control) | `--boundary` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--text-primary` `--text-secondary` | `signin.mode.a11y.sign-create-account` `signin.mode.button.sign` `signin.mode.button.create-account` | base, error, loading | — |
| credentials form | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `signin.form.label.email-1` `signin.form.label.email-2` `signin.form.placeholder.e-g-you-example-1` `signin.form.placeholder.e-g-you-example-2` `signin.form.label.password-1` `signin.form.label.password-2` `signin.password.placeholder.required` `signin.form.a11y.password-hidden-while-signing` `signin.form.placeholder` `signin.status.status.signing` `signin.status.status.creating-account` | base, error, loading | — |
| inline alert | [Inline error](#c-inline-error) | `--error` `--error-surface` `--text-primary` | `signin.inline-alert.heading.couldn-t-sign-you` `signin.inline-alert.message.email-password-didn-t` `signin.inline-alert.heading.couldn-t-create-account` `signin.inline-alert.message.email-may-already-have` | error | — |
| under the password field | [Field hint](#c-field-hint) | `--text-secondary` | `signin.below-password.helper.least-8-characters` | base, error, loading | — |
| under the password field | [Forgot password? link](#c-forgot-password-link) | — | `signin.below-password.link.forgot-password` | base, error, loading | — |
| credentials form | [Form note](#c-form-note) | `--text-secondary` | `signin.below-password.helper.we-ll-send-link` | base, error, loading | — |
| password changed | [Status line](#c-status-line) | `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--surface` `--text-primary` `--text-secondary` | `signin.password-changed.status.password-changed-sign-new` | base | — |

## Reset password

Pages: `wireframes/reset-password-check-inbox.html`, `wireframes/reset-password-error.html`, `wireframes/reset-password-loading.html`, `wireframes/reset-password.html`. Phone, tablet and desktop: [`spec/auth.md`](spec/auth.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| — | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `shared.topnav.link.onrace` | base, error, loading, check-inbox | desktop |
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `reset.bar.nav.sign` `reset.bar.heading.check-inbox` `reset.bar.heading.reset-password` | base, error, loading, check-inbox | — |
| — | [Gate layout](#c-gate-layout) | `--dur-base` `--ease-standard` `--error` `--on-photo` `--scrim` `--text-secondary` | `reset.expiry-note.helper.each-link-works-once` | base, error, loading, check-inbox | desktop |
| what to do | [Check-inbox block](#c-check-inbox-block) | `--text-primary` `--text-secondary` | `reset.what-to-do.heading.reset-password` | check-inbox | — |
| resend | [Secondary button](#c-secondary-button) | `--raised` `--raised-hover` `--raised-pressed` `--text-primary` | `reset.resend.button.send-new-link` | check-inbox | — |
| use a different email | [Text link](#c-text-link) | `--dur-base` `--ease-standard` `--focus` `--text-hover` `--text-pressed` `--text-primary` | `reset.other-email.button.use-different-email` | check-inbox | — |
| top bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `reset.form.button.send-visible-name-send-1` `reset.form.button.send-visible-name-send-2` | base, error, loading | desktop |
| what this does | [Gate intro](#c-gate-intro) | `--text-secondary` | `reset.what-this-does.helper.enter-email-you-signed` | base, error, loading | — |
| request form | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `reset.form.label.email-1` `reset.form-sent.label.email` `reset.form.label.email-2` `reset.form.placeholder.e-g-you-example-1` `reset.form-sent.placeholder.e-g-you-example` `reset.form.placeholder.e-g-you-example-2` | base, error | — |
| inline alert | [Inline error](#c-inline-error) | `--error` `--error-surface` `--text-primary` | `reset.inline-alert.heading.couldn-t-send-reset` `reset.inline-alert.message.connection-may-have-dropped` `reset.inline-alert.heading.too-many-requests` `reset.inline-alert.message.onrace-limits-how-often` | error | — |
| request form, submitted | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `reset.form.label.email-1` `reset.form-sent.label.email` `reset.form.label.email-2` `reset.form.placeholder.e-g-you-example-1` `reset.form-sent.placeholder.e-g-you-example` `reset.form.placeholder.e-g-you-example-2` `reset.status.status.sending-reset-link` | loading | — |

## New password

Pages: `wireframes/new-password-error.html`, `wireframes/new-password-loading.html`, `wireframes/new-password.html`. Phone, tablet and desktop: [`spec/auth.md`](spec/auth.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| — | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `shared.topnav.link.onrace` | base, error, loading | desktop |
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `newpass.bar.nav.sign` `newpass.bar.heading.new-password` | base, error, loading | — |
| top bar | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `newpass.form.button.save-visible-name-save-1` `newpass.form.button.save-visible-name-save-2` | base, error, loading | desktop |
| — | [Gate layout](#c-gate-layout) | `--dur-base` `--ease-standard` `--error` `--on-photo` `--scrim` `--text-secondary` | — | base, error, loading | desktop |
| expired link | [Full-screen gate error](#c-full-screen-gate-error) | `--error` `--text-primary` `--text-secondary` | `newpass.expired-link.heading.reset-link-has-expired` `newpass.expired-link.text.each-link-works-once` | error | — |
| expired link | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `newpass.expired-link.button.reset-password-again` | error | desktop |
| what this is | [Gate intro](#c-gate-intro) | `--text-secondary` | `newpass.what-this-is.helper.choose-new-password-onrace` | base, error, loading | — |
| new password form | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `newpass.form.label.new-password-1` `newpass.form-locked.label.new-password` `newpass.form.label.new-password-2` `newpass.rows.placeholder.required-both-rows` `newpass.form.label.confirm-new-password-1` `newpass.form-locked.label.confirm-new-password` `newpass.form.label.confirm-new-password-2` | base, error | — |
| save error | [Form alert](#c-form-alert) | — | `newpass.save-error.heading.couldn-t-save-new` `newpass.save-error.message.password-wasn-t-changed` | error | — |
| save error | [Text link](#c-text-link) | `--dur-base` `--ease-standard` `--focus` `--text-hover` `--text-pressed` `--text-primary` | `newpass.save-error.button.reset-password-again` | error | — |
| Confirm new password field | [Field error](#c-field-error) | `--dur-fast` `--ease-standard` `--error` | `newpass.form.message.use-least-8-characters` `newpass.form.message.that-s-current-password` `newpass.form.message.passwords-don-t-match` | error | — |
| Confirm new password field | [Field hint](#c-field-hint) | `--text-secondary` | `newpass.form.helper.least-8-characters-1` `newpass.form-locked.helper.least-8-characters` `newpass.form.helper.least-8-characters-2` | error | — |
| new password form, locked | [Text field](#c-text-field) | `--text-primary` `--text-secondary` | `newpass.form.label.new-password-1` `newpass.form-locked.label.new-password` `newpass.form.label.new-password-2` `newpass.form-locked.placeholder` `newpass.form.label.confirm-new-password-1` `newpass.form-locked.label.confirm-new-password` `newpass.form.label.confirm-new-password-2` `newpass.status.status.saving-new-password` | loading | — |
| new password form, locked | [Field hint](#c-field-hint) | `--text-secondary` | `newpass.form.helper.least-8-characters-1` `newpass.form-locked.helper.least-8-characters` `newpass.form.helper.least-8-characters-2` | loading | — |
| new password form | [Field hint](#c-field-hint) | `--text-secondary` | `newpass.form.helper.least-8-characters-1` `newpass.form-locked.helper.least-8-characters` `newpass.form.helper.least-8-characters-2` | base | — |

## Profile

Pages: `wireframes/profile-error.html`, `wireframes/profile-loading.html`, `wireframes/profile.html`. Phone, tablet and desktop: [`spec/profile.md`](spec/profile.md) → Phone, tablet and desktop.

| Zone | Component | Roles read | Keys | States | Width |
|---|---|---|---|---|---|
| — | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `profile.title.heading.profile` `profile.bar.heading.profile` | base, error, loading | desktop |
| top bar | [Top bar](#c-top-bar) | `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary` | `profile.bar.heading.profile` | base, error, loading | — |
| top bar | [Large title header](#c-large-title-header) | `--dur-fast` `--ease-standard` `--glass-ground` `--glass-rim` | `profile.bar.heading.profile` | base, error, loading | — |
| load error | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `profile.load-error.a11y.profile` | error | desktop |
| load error | [State message](#c-state-message) | `--error` `--text-primary` `--text-secondary` | `profile.load-error.heading.couldn-t-load-account` `profile.load-error.message.connection-may-have-dropped` | error | — |
| load error | [Primary button](#c-primary-button) | `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill` | `profile.load-error.a11y.try-again-loading-account` `profile.load-error.button.try-again` | error | desktop |
| identity | [Identity block](#c-identity-block) | `--raised` `--text-primary` `--text-secondary` | — | base, error | — |
| account fields | [Grouped settings rows](#c-grouped-settings-rows) | `--focus` `--hairline` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary` | `profile.account-fields.heading.account` | base, error | own width |
| account fields | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `profile.account-fields.label.name` `profile.account-fields.label.country` `profile.account-fields.label.language` `profile.account-fields.label.email` | base, error | desktop |
| account fields | [Pop-up select](#c-pop-up-select) | `--text-primary` `--text-secondary` | — | base, error | own width |
| account fields | [Field error](#c-field-error) | `--dur-fast` `--ease-standard` `--error` | `profile.account-fields.a11y.try-again-saving-change` `profile.account-fields.link.try-again` | error | — |
| account fields | [Status line](#c-status-line) | `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--surface` `--text-primary` `--text-secondary` | `profile.account-fields.helper.saving` `profile.account-fields.helper.saved` | base, error | — |
| account fields | [Field hint](#c-field-hint) | `--text-secondary` | `profile.account-fields.helper.changes-save-as-you` | base, error | — |
| sign out | [Sign out button](#c-sign-out-button) | `--error` | `profile.sign-out.a11y.sign-out` `profile.sign-out.button.sign-out` `profile.signout-confirm.button.sign-out` | base, error | — |
| sign-out confirm | [Confirm alert](#c-confirm-alert) | `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--ease-standard` `--error` `--float-shadow` `--glass-rim` `--glass-sheet` `--hairline` `--scrim` `--sheet-hover` `--sheet-pressed` `--text-primary` `--text-secondary` | `profile.signout-confirm.heading.sign-out-onrace` `profile.signout-confirm.message.results-stay-saved-sign` `profile.signout-confirm.button.cancel` `profile.sign-out.a11y.sign-out` `profile.sign-out.button.sign-out` `profile.signout-confirm.button.sign-out` | base, error | — |
| global nav | [Tab bar](#c-tab-bar) | `--accent-fill` `--accent-hover` `--accent-ink` `--accent-pressed` `--bar-hover` `--bar-pressed` `--float-shadow` `--focus-on-accent` `--glass-bar` `--glass-rim` `--hairline` `--on-accent-fill` `--text-primary` `--text-secondary` | `profile.tabbar.a11y.global-navigation` `shared.topnav.link.onrace` `profile.tabbar.tab.discover` `profile.tabbar.tab.results` `profile.tabbar.tab.profile` `shared.topnav.button.log-result` | base, error, loading | desktop |
| loading state | [Page text](#c-page-text) | `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary` | `profile.loading-state.status.loading-account` | loading | desktop |
| loading state | [Identity block](#c-identity-block) | `--raised` `--text-primary` `--text-secondary` | — | loading | — |
| loading state | [Skeleton](#c-skeleton) | `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface` | — | loading | — |

## Lines no element carries

42 of Onrace's own lines on these screens aren't in any page's markup as written, so no row above carries them. A script writes them or fills in their slot (a search text, an email, a race name, a count), or they're a state's variant of a line. Find where each one stands from its row in `microcopy.md` (its zone and states) and from the flow's spec.

| Screen | Keys |
|---|---|
| Race browse | `browse.chips.button.x` `browse.chips.a11y.x-clear-search` `browse.card.text.n-races-match-x` `browse.empty-state.heading.no-races-match-x` `browse.card.option.latest-first-sort-button` `browse.card.text.7-upcoming-races` `browse.controls.button.filters-2` `browse.card.text.3-races-match-filters` `browse.card.text.1-race-matches-filters` `browse.map.a11y.x-x-x-e` `browse.filters-sheet.a11y.apply-filters` `browse.pane-bar.button.map` `browse.card-detail.a11y.close` `browse.map-live.a11y.zoom-1` `browse.map-live.a11y.zoom-out` `browse.map-live.a11y.zoom-2` `browse.map-live.button.3` `browse.map-live.a11y.map-data-credits` |
| Race detail | `race.bar.heading.x` |
| Results list | `results.saved-confirmation.status.saved-x` `results.card.text.4-results-newest-first` |
| Log result | `log.bar.button.saving-visually-hidden-spinner` `log.race-date.placeholder.choose-date` `log.date-pill.a11y.x-x-e-g` |
| Race picker | `picker.empty-state.heading.no-past-races-match` `picker.past-races.helper.past-races-race-catalog-2` `picker.race-list.a11y.no-label-its-own` |
| Result detail | `result.bar.heading.x` |
| Sign in / Sign up | `signin.what-to-do.text.we-sent-confirmation-link` `signin.what-to-do.text.account-isn-t-confirmed` `signin.why.helper.create-account-start-results-2` `signin.confirm-expired.message.we-ll-send-new` `signin.below-password.button.signing-visually-hidden-spinner` `signin.below-password.button.creating-account-visually-hidden` `signin.form.message.enter-password` |
| Reset password | `reset.what-to-do.text.if-account-exists-maya` `reset.form-sent.button.sending-visually-hidden-spinner` |
| New password | `newpass.form-locked.a11y.new-password-hidden-while` `newpass.form-locked.button.saving-visually-hidden-spinner` |
| Profile | `profile.account-fields.message.couldn-t-save-back-1` `profile.account-fields.message.couldn-t-save-back-2` `profile.account-fields.message.couldn-t-save-back-3` |

## Components

Every component that stands on a screen, with every token it reads (from its file in `design-system/components/`).

<a id="c-action-sheet"></a>**Action sheet** (`design-system/components/action-sheet.css`). On: Log result.
- Roles: `--dur-base` `--dur-slow` `--ease-enter` `--ease-exit` `--error` `--float-shadow` `--glass-rim` `--glass-sheet` `--hairline` `--scrim` `--sheet-hover` `--sheet-pressed` `--text-primary` `--text-secondary`
- Primitives: `--border` `--focus-ring` `--font-text` `--form-sheet-h` `--form-sheet-inset` `--form-sheet-w` `--glass-blur` `--radius-alert` `--safe-bottom` `--screen-w` `--size-item` `--size-proof` `--space-2` `--space-3` `--space-4` `--target` `--weight-strong`
- Changes with width: desktop

<a id="c-active-filter-chips-row"></a>**Active filter chips row** (`design-system/components/active-filter-chips-row.css`). On: Race browse.
- Roles: `--raised` `--raised-hover` `--raised-pressed` `--text-primary` `--text-secondary`
- Primitives: `--fade-end` `--filter-chip-height` `--focus-gap` `--focus-ring` `--font-text` `--icon-close` `--icon-s` `--leading-tight` `--radius-capsule` `--size-proof` `--space-1` `--space-2` `--space-3` `--tap-pad` `--weight-strong`

<a id="c-catalog-row"></a>**Catalog row** (`design-system/components/catalog-row.css`). On: Log result.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--icon-disclosure` `--icon-s` `--size-body`

<a id="c-check-inbox-block"></a>**Check-inbox block** (`design-system/components/check-inbox-block.css`). On: Sign in / Sign up, Reset password.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--font-text` `--leading-item` `--measure` `--size-body` `--size-item` `--size-proof` `--space-2` `--space-6` `--space-7` `--weight-strong`

<a id="c-confirm-alert"></a>**Confirm alert** (`design-system/components/confirm-alert.css`). On: Race detail, Result detail, Profile.
- Roles: `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--ease-standard` `--error` `--float-shadow` `--glass-rim` `--glass-sheet` `--hairline` `--scrim` `--sheet-hover` `--sheet-pressed` `--text-primary` `--text-secondary`
- Primitives: `--alert-width` `--border` `--focus-ring` `--font-text` `--glass-blur` `--leading-item` `--radius-alert` `--size-item` `--size-meta` `--space-1` `--space-4` `--space-5` `--space-8` `--target` `--weight-strong`

<a id="c-controls-bar"></a>**Controls bar** (`design-system/components/controls-bar.css`). On: Race browse.
- Roles: `--glass-ground` `--glass-rim` `--hairline`
- Primitives: `--border` `--glass-blur` `--safe-top` `--space-3` `--space-4` `--target` `--z-float`

<a id="c-date-field"></a>**Date field** (`design-system/components/date-field.css`). On: Race browse, Log result.
- Roles: `--focus` `--raised` `--raised-hover` `--raised-pressed` `--text-primary` `--text-secondary`
- Primitives: `--focus-gap` `--focus-ring` `--radius-2` `--size-body` `--space-1` `--space-3` `--target`

<a id="c-detail-header-and-facts"></a>**Detail header and facts** (`design-system/components/detail-header-and-facts.css`). On: Race detail, Result detail.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--size-meta` `--space-2` `--space-4` `--space-6`
- Changes with width: own width

<a id="c-detail-section"></a>**Detail section** (`design-system/components/detail-section.css`). On: Race detail, Result detail.
- Roles: `--text-primary`
- Primitives: `--font-text` `--leading-item` `--measure` `--size-body` `--size-item` `--space-2` `--space-4` `--space-5` `--space-6` `--space-7` `--weight-strong`

<a id="c-field-error"></a>**Field error** (`design-system/components/field-error.css`). On: Results list, Log result, Result detail, New password, Profile.
- Roles: `--dur-fast` `--ease-standard` `--error`
- Primitives: `--icon-s` `--leading-body` `--measure` `--size-proof` `--space-1` `--space-2` `--space-4` `--weight-regular` `--weight-strong`

<a id="c-field-hint"></a>**Field hint** (`design-system/components/field-hint.css`). On: Results list, Log result, Result detail, Sign in / Sign up, New password, Profile.
- Roles: `--text-secondary`
- Primitives: `--measure` `--size-proof` `--space-2` `--space-4`

<a id="c-filters-trigger-with-count"></a>**Filters trigger with count** (`design-system/components/filters-trigger-with-count.css`). On: Race browse.
- Roles: `--selected`
- Primitives: `--icon-filters` `--icon-m` `--radius-capsule`

<a id="c-finish-time"></a>**Finish time** (`design-system/components/finish-time.css`). On: Results list, Result detail.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--font-display` `--leading-tight` `--size-meta` `--size-time` `--size-time-hero` `--size-time-hero-cap` `--space-1` `--space-4` `--tracking-display` `--weight-display`

<a id="c-forgot-password-link"></a>**Forgot password? link** (`design-system/components/forgot-password-link.css`). On: Sign in / Sign up.
- Roles: —
- Primitives: `--size-meta` `--space-2` `--target`

<a id="c-form-alert"></a>**Form alert** (`design-system/components/form-alert.css`). On: Log result, New password.
- Roles: —
- Primitives: `--leading-box` `--size-meta` `--space-2` `--target` `--weight-strong`

<a id="c-form-intro"></a>**Form intro** (`design-system/components/form-intro.css`). On: Log result.
- Roles: `--text-secondary`
- Primitives: `--measure` `--size-meta` `--space-4` `--space-7`

<a id="c-form-note"></a>**Form note** (`design-system/components/form-note.css`). On: Sign in / Sign up.
- Roles: `--text-secondary`
- Primitives: `--measure` `--size-meta` `--space-3`

<a id="c-format-chip"></a>**Format chip** (`design-system/components/format-chip.css`). On: Race browse, Race detail, Results list, Race picker.
- Roles: `--chip-text` `--raised`
- Primitives: `--chip-height` `--font-text` `--leading-tight` `--radius-1` `--size-label` `--space-2` `--tracking-label` `--weight-strong`

<a id="c-full-screen-gate-error"></a>**Full-screen gate error** (no file of its own: the rules that name its class). On: New password.
- Roles: `--error` `--text-primary` `--text-secondary`
- Primitives: `--font-text` `--icon-error` `--icon-search` `--icon-state` `--leading-item` `--measure` `--size-item` `--size-meta` `--space-2` `--space-6` `--weight-strong`
- Not in `tokens.css` (the map data or set by the component itself): `--state-icon` `--state-icon-color`

<a id="c-gate-intro"></a>**Gate intro** (`design-system/components/gate-intro.css`). On: Sign in / Sign up, Reset password, New password.
- Roles: `--text-secondary`
- Primitives: `--measure` `--size-body` `--space-5`

<a id="c-gate-layout"></a>**Gate layout** (`design-system/components/gate-layout.css`). On: Sign in / Sign up, Reset password, New password.
- Roles: `--dur-base` `--ease-standard` `--error` `--on-photo` `--scrim` `--text-secondary`
- Primitives: `--font-display` `--form-w` `--icon-error` `--icon-state` `--leading-tight` `--measure` `--photo-filter` `--size-item` `--size-title` `--space-2` `--space-4` `--space-5` `--space-6` `--space-7` `--tracking-display` `--weight-display` `--z-float` `--z-lift`
- Changes with width: desktop

<a id="c-grouped-settings-rows"></a>**Grouped settings rows** (`design-system/components/grouped-settings-rows.css`). On: Race browse, Profile.
- Roles: `--focus` `--hairline` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary`
- Primitives: `--border` `--focus-ring` `--font-text` `--grouped-row-min` `--grouped-row-pad` `--radius-2` `--size-body` `--size-label` `--space-1` `--space-2` `--space-3` `--space-4` `--space-7` `--target` `--tracking-label` `--weight-strong`
- Not in `tokens.css` (the map data or set by the component itself): `--row-hover` `--row-pressed`
- Changes with width: own width

<a id="c-identity-block"></a>**Identity block** (`design-system/components/identity-block.css`). On: Profile.
- Roles: `--raised` `--text-primary` `--text-secondary`
- Primitives: `--avatar-size` `--font-text` `--leading-item` `--radius-circle` `--size-initials` `--size-item` `--size-meta` `--space-1` `--space-3` `--space-4` `--space-6` `--weight-strong`

<a id="c-inline-error"></a>**Inline error** (`design-system/components/inline-error.css`). On: Sign in / Sign up, Reset password.
- Roles: `--error` `--error-surface` `--text-primary`
- Primitives: `--font-text` `--icon-error` `--icon-m` `--leading-item` `--measure` `--radius-2` `--size-body` `--size-meta` `--space-1` `--space-2` `--space-3` `--space-4` `--weight-strong`

<a id="c-large-title-header"></a>**Large title header** (`design-system/components/large-title-header.css`). On: Race browse, Results list, Profile.
- Roles: `--dur-fast` `--ease-standard` `--glass-ground` `--glass-rim`
- Primitives: `--border` `--glass-blur` `--safe-top` `--target` `--z-bar` `--z-under`

<a id="c-linked-race-card"></a>**Linked race card** (`design-system/components/linked-race-card.css`). On: Log result.
- Roles: `--group` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary`
- Primitives: `--border` `--font-text` `--leading-item` `--radius-2` `--size-item` `--size-meta` `--size-proof` `--space-1` `--space-2` `--space-4` `--space-5` `--weight-regular` `--weight-strong`

<a id="c-list-intro"></a>**List intro** (`design-system/components/list-intro.css`). On: Race picker.
- Roles: `--text-secondary`
- Primitives: `--measure` `--size-meta` `--space-3`

<a id="c-locked-form"></a>**Locked form** (`design-system/components/locked-form.css`). On: Log result.
- Roles: `--opacity-disabled`
- Primitives: —

<a id="c-modal-sheet"></a>**Modal sheet** (`design-system/components/modal-sheet.css`). On: Race browse, Results list, Log result, Result detail.
- Roles: `--boundary` `--dur-base` `--dur-slow` `--ease-enter` `--ease-exit` `--float-shadow` `--frame` `--glass-rim` `--glass-sheet` `--group` `--group-hover` `--group-pressed` `--move-md` `--move-own` `--move-sm` `--opacity-away` `--page` `--scrim` `--surface` `--text-secondary`
- Primitives: `--border` `--container-max` `--float-gap` `--form-sheet-h` `--form-sheet-inset` `--form-sheet-w` `--glass-blur` `--pane-w` `--radius-float` `--radius-sheet` `--safe-bottom` `--safe-top` `--sheet-bar-h` `--sheet-bar-side` `--sheet-bar-top` `--sheet-content-bottom` `--sheet-content-top` `--sheet-gap-top` `--sheet-group-gap` `--sheet-large` `--size-bar-max` `--size-item` `--space-2` `--space-4` `--target` `--topnav-h` `--z-scrim` `--z-sheet` `--z-under`
- Changes with width: desktop

<a id="c-official-race-website-link"></a>**Official race website link** (`design-system/components/official-race-website-link.css`). On: Race detail.
- Roles: —
- Primitives: `--leading-box` `--size-body` `--space-6` `--target`

<a id="c-order-label"></a>**Order label** (`design-system/components/order-label.css`). On: Results list.
- Roles: `--hairline` `--text-secondary`
- Primitives: `--border` `--space-2`

<a id="c-page-text"></a>**Page text** (no file of its own: the rules that name its class). On: Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile.
- Roles: `--dur-base` `--dur-slow` `--ease-standard` `--focus` `--glass-ground` `--move-md` `--move-own` `--move-pane` `--move-screen` `--move-screen-under` `--move-sm` `--opacity-away` `--opacity-disabled` `--opacity-push-under` `--page` `--text-primary`
- Primitives: `--container-max` `--focus-gap` `--focus-ring` `--font-display` `--font-text` `--glass-blur` `--hidden-size` `--leading-body` `--leading-tight` `--pane-top` `--safe-top` `--size-body` `--size-title` `--space-1` `--space-2` `--space-3` `--space-4` `--tabbar-clear` `--tracking-display` `--weight-display` `--weight-strong` `--z-bar` `--z-edge` `--z-lift`
- Changes with width: desktop

<a id="c-pop-up-select"></a>**Pop-up select** (`design-system/components/pop-up-select.css`). On: Race browse, Log result, Profile.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--icon-chevron` `--icon-s` `--space-1` `--space-3` `--target`
- Changes with width: own width

<a id="c-primary-button"></a>**Primary button** (`design-system/components/primary-button.css`). On: Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile.
- Roles: `--accent-fill` `--accent-hover` `--accent-pressed` `--focus-on-accent` `--loop-spinner-turn` `--on-accent-fill`
- Primitives: `--focus-line` `--font-text` `--leading-tight` `--radius-2` `--radius-circle` `--size-body` `--space-2` `--space-5` `--spinner-size` `--spinner-stroke` `--target` `--weight-strong`
- Changes with width: desktop

<a id="c-proof-url-and-note"></a>**Proof URL and note** (`design-system/components/proof-url-and-note.css`). On: Result detail.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--measure` `--size-body` `--size-proof` `--space-2`

<a id="c-proof-line"></a>**Proof line** (`design-system/components/proof-line.css`). On: Results list, Result detail.
- Roles: `--text-secondary`
- Primitives: `--icon-link` `--size-proof` `--space-2`

<a id="c-race-card"></a>**Race card** (`design-system/components/race-card.css`). On: Race browse, Race picker.
- Roles: `--focus` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary`
- Primitives: `--border` `--date-col` `--focus-gap` `--focus-ring` `--font-display` `--font-text` `--icon-check` `--icon-l` `--icon-pin` `--icon-s` `--leading-item` `--leading-tight` `--radius-1` `--radius-2` `--size-day` `--size-item` `--size-meta` `--size-proof` `--space-1` `--space-2` `--space-3` `--space-4` `--tracking-display` `--weight-display` `--weight-strong`
- Changes with width: own width

<a id="c-race-photo"></a>**Race photo** (`design-system/components/race-photo.css`). On: Race browse, Race detail, Results list, Result detail.
- Roles: —
- Primitives: `--photo-filter` `--photo-ratio` `--radius-1`

<a id="c-result-row"></a>**Result row** (`design-system/components/result-row.css`). On: Results list.
- Roles: `--raised-hover` `--raised-pressed` `--selected` `--surface` `--surface-hover` `--surface-pressed` `--text-primary` `--text-secondary`
- Primitives: `--font-text` `--icon-disclosure` `--icon-s` `--leading-item` `--photo-filter` `--radius-1` `--radius-2` `--size-item` `--size-meta` `--space-1` `--space-2` `--space-3` `--space-4` `--thumb-w` `--weight-strong`
- Changes with width: desktop

<a id="c-results-row"></a>**Results row** (`design-system/components/results-row.css`). On: Race browse, Results list.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--size-meta` `--space-3` `--space-4` `--weight-strong`

<a id="c-search-field"></a>**Search field** (`design-system/components/search-field.css`). On: Race browse, Race picker.
- Roles: `--boundary` `--boundary-hover` `--boundary-pressed` `--focus` `--surface` `--text-primary` `--text-secondary`
- Primitives: `--border` `--focus-gap` `--focus-ring` `--font-text` `--icon-m` `--icon-search-field` `--picker-search-icon-x` `--radius-capsule` `--size-body` `--space-2` `--space-3` `--space-4` `--target`

<a id="c-secondary-button"></a>**Secondary button** (`design-system/components/secondary-button.css`). On: Log result, Sign in / Sign up, Reset password.
- Roles: `--raised` `--raised-hover` `--raised-pressed` `--text-primary`
- Primitives: `--font-text` `--radius-2` `--size-body` `--size-meta` `--space-4` `--target` `--weight-strong`

<a id="c-segmented-control"></a>**Segmented control** (`design-system/components/segmented-control.css`). On: Race browse, Sign in / Sign up.
- Roles: `--boundary` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--text-primary` `--text-secondary`
- Primitives: `--border` `--font-text` `--radius-capsule` `--size-meta` `--space-1` `--space-2` `--space-4` `--space-6` `--target` `--weight-strong`

<a id="c-sign-out-button"></a>**Sign out button** (`design-system/components/sign-out-button.css`). On: Profile.
- Roles: `--error`
- Primitives: `--focus-ring` `--font-text` `--size-body` `--weight-regular`
- Not in `tokens.css` (the map data or set by the component itself): `--row-hover` `--row-pressed`

<a id="c-skeleton"></a>**Skeleton** (`design-system/components/skeleton.css`). On: Race browse, Race detail, Results list, Race picker, Result detail, Profile.
- Roles: `--ease-standard` `--loop-skeleton-pulse` `--raised` `--surface`
- Primitives: `--chip-height` `--date-col` `--grouped-row-min` `--leading-box` `--leading-item` `--photo-ratio` `--radius-1` `--radius-2` `--radius-capsule` `--size-item` `--size-proof` `--size-time-hero` `--size-title` `--skel-count-w` `--skel-date-w` `--skel-line` `--skel-loc-w` `--skel-proof-w` `--skel-pulse-dim` `--skel-row-title-w` `--skel-tag-w` `--skel-time-h` `--skel-time-w` `--skel-title` `--skel-title-w` `--space-1` `--space-2` `--space-3` `--space-4` `--space-5` `--space-6` `--target`

<a id="c-sort-button"></a>**Sort button** (`design-system/components/sort-button.css`). On: Race browse.
- Roles: `--focus` `--text-hover` `--text-pressed` `--text-primary`
- Primitives: `--focus-ring` `--focus-text-pad` `--font-text` `--icon-s` `--icon-sort` `--leading-box` `--radius-1` `--size-meta` `--space-1` `--target` `--weight-strong`

<a id="c-sport-type-rows"></a>**Sport-type rows** (`design-system/components/sport-type-rows.css`). On: Race browse.
- Roles: `--focus` `--text-primary`
- Primitives: `--focus-ring` `--icon-check` `--icon-l` `--size-body`

<a id="c-state-message"></a>**State message** (`design-system/components/state-message.css`). On: Race browse, Race detail, Results list, Race picker, Result detail, Profile.
- Roles: `--error` `--text-primary` `--text-secondary`
- Primitives: `--font-text` `--icon-archive` `--icon-error` `--icon-search` `--icon-state` `--leading-item` `--measure` `--safe-bottom` `--size-item` `--size-meta` `--space-2` `--space-3` `--space-4` `--space-6` `--weight-strong`
- Not in `tokens.css` (the map data or set by the component itself): `--state-icon` `--state-icon-color`

<a id="c-static-map"></a>**Static map** (`design-system/components/static-map.css`). On: Race browse.
- Roles: `--bar-hover` `--bar-pressed` `--boundary` `--boundary-hover` `--boundary-pressed` `--float-shadow` `--focus` `--glass-bar` `--glass-rim` `--map-land` `--map-lines` `--map-water` `--raised` `--raised-hover` `--raised-pressed` `--selected` `--text-primary` `--text-secondary`
- Primitives: `--border` `--container-max` `--focus-gap` `--focus-line` `--focus-reach` `--focus-ring` `--glass-blur` `--hidden-size` `--map-min-h` `--map-pad-inline-total` `--map-pin-dot` `--map-pin-ring` `--pin-gap` `--pin-h` `--radius-1` `--radius-2` `--radius-capsule` `--radius-circle` `--safe-top` `--size-label` `--size-proof` `--space-2` `--space-3` `--space-4` `--target` `--weight-strong` `--z-float` `--z-lift` `--z-under`
- Not in `tokens.css` (the map data or set by the component itself): `--dy` `--dy-abs` `--map-box-w` `--map-cx` `--map-cy` `--map-land-mask` `--map-lines-mask` `--map-phone-cx` `--map-phone-cy` `--map-phone-fw` `--map-pins-ready` `--map-ratio` `--map-s` `--map-shift` `--pin-at` `--pin-shift` `--xf` `--yf`

<a id="c-status-line"></a>**Status line** (`design-system/components/status-line.css`). On: Results list, Sign in / Sign up, Profile.
- Roles: `--dur-base` `--dur-fast` `--ease-enter` `--ease-exit` `--surface` `--text-primary` `--text-secondary`
- Primitives: `--icon-m` `--icon-saved` `--radius-2` `--size-meta` `--size-proof` `--space-2` `--space-3` `--space-4` `--space-5` `--target`

<a id="c-sticky-action-bar"></a>**Sticky action bar** (`design-system/components/sticky-action-bar.css`). On: Race detail, Result detail.
- Roles: `--glass-bar` `--glass-rim` `--text-secondary`
- Primitives: `--border` `--glass-blur` `--radius-capsule` `--safe-bottom` `--size-proof` `--space-2` `--space-3` `--space-4`

<a id="c-tab-bar"></a>**Tab bar** (`design-system/components/tab-bar.css`). On: Race browse, Race detail, Results list, Result detail, Profile.
- Roles: `--accent-fill` `--accent-hover` `--accent-ink` `--accent-pressed` `--bar-hover` `--bar-pressed` `--float-shadow` `--focus-on-accent` `--glass-bar` `--glass-rim` `--hairline` `--on-accent-fill` `--text-primary` `--text-secondary`
- Primitives: `--border` `--float-gap` `--focus-line` `--font-display` `--font-text` `--glass-blur` `--grid-gap` `--icon-compass` `--icon-l` `--icon-m` `--icon-stopwatch` `--icon-user` `--pane-w` `--radius-2` `--radius-capsule` `--safe-bottom` `--safe-top` `--size-bar-max` `--size-body` `--size-item` `--size-label` `--size-tab-max` `--space-1` `--space-2` `--space-4` `--space-5` `--tabbar-gap` `--tabbar-h` `--tabbar-inset` `--target` `--topnav-h` `--tracking-display` `--weight-display` `--weight-strong` `--z-bar`
- Not in `tokens.css` (the map data or set by the component itself): `--tab-icon`
- Changes with width: desktop

<a id="c-text-field"></a>**Text field** (`design-system/components/text-field.css`). On: Results list, Log result, Result detail, Sign in / Sign up, Reset password, New password.
- Roles: `--text-primary` `--text-secondary`
- Primitives: `--grouped-row-pad` `--space-1`

<a id="c-text-link"></a>**Text link** (`design-system/components/text-link.css`). On: Race browse, Results list, Result detail, Sign in / Sign up, Reset password, New password.
- Roles: `--dur-base` `--ease-standard` `--focus` `--text-hover` `--text-pressed` `--text-primary`
- Primitives: `--border` `--focus-ring` `--focus-text-pad` `--font-text` `--leading-box` `--radius-1` `--size-meta` `--space-1` `--space-5` `--target` `--weight-regular`

<a id="c-top-bar"></a>**Top bar** (`design-system/components/top-bar.css`). On: Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile.
- Roles: `--accent-ink` `--accent-ink-hover` `--accent-ink-pressed` `--dur-fast` `--ease-standard` `--focus` `--glass-ground` `--glass-rim` `--text-hover` `--text-pressed` `--text-primary` `--text-secondary`
- Primitives: `--border` `--focus-ring` `--focus-text-pad` `--font-text` `--glass-blur` `--icon-back` `--icon-m` `--leading-item` `--radius-1` `--safe-top` `--size-item` `--space-1` `--space-2` `--target` `--weight-strong` `--z-bar` `--z-float` `--z-lift`

## Reverse index: token → what moves

Every token that reaches a screen, with the components it moves and the screens they stand on. Roles first, then primitives. A component reads a token directly, or through a token built on it: a role is a `var()` of a primitive, so changing `--amber-78` moves every component that reads `--accent-fill`. "Through" names those tokens, in either theme. Change a token and every component in its row moves, on every screen in its row.

### Semantic roles

| Token | Through | Components | Screens |
|---|---|---|---|
| `--accent-fill` | directly | [Primary button](#c-primary-button), [Tab bar](#c-tab-bar) | all 10 |
| `--accent-hover` | directly | [Primary button](#c-primary-button), [Tab bar](#c-tab-bar) | all 10 |
| `--accent-ink` | directly | [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--accent-ink-hover` | directly | [Top bar](#c-top-bar) | all 10 |
| `--accent-ink-pressed` | directly | [Top bar](#c-top-bar) | all 10 |
| `--accent-pressed` | directly | [Primary button](#c-primary-button), [Tab bar](#c-tab-bar) | all 10 |
| `--bar-hover` | directly | [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--bar-pressed` | directly | [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--boundary` | directly | [Modal sheet](#c-modal-sheet), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up |
| `--boundary-hover` | directly | [Search field](#c-search-field), [Static map](#c-static-map) | Race browse, Race picker |
| `--boundary-pressed` | directly | [Search field](#c-search-field), [Static map](#c-static-map) | Race browse, Race picker |
| `--chip-text` | directly | [Format chip](#c-format-chip) | Race browse, Race detail, Results list, Race picker |
| `--dur-base` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Gate layout](#c-gate-layout), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Status line](#c-status-line), [Text link](#c-text-link) | all 10 |
| `--dur-fast` | directly | [Confirm alert](#c-confirm-alert), [Field error](#c-field-error), [Large title header](#c-large-title-header), [Status line](#c-status-line), [Top bar](#c-top-bar) | all 10 |
| `--dur-slow` | directly | [Action sheet](#c-action-sheet), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--ease-enter` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Status line](#c-status-line) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Profile |
| `--ease-exit` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Status line](#c-status-line) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Profile |
| `--ease-standard` | directly | [Confirm alert](#c-confirm-alert), [Field error](#c-field-error), [Gate layout](#c-gate-layout), [Large title header](#c-large-title-header), [Page text](#c-page-text), [Skeleton](#c-skeleton), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--error` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Field error](#c-field-error), [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [Inline error](#c-inline-error), [Sign out button](#c-sign-out-button), [State message](#c-state-message) | all 10 |
| `--error-surface` | directly | [Inline error](#c-inline-error) | Sign in / Sign up, Reset password |
| `--float-shadow` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--focus` | directly | [Date field](#c-date-field), [Grouped settings rows](#c-grouped-settings-rows), [Page text](#c-page-text), [Race card](#c-race-card), [Search field](#c-search-field), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [Static map](#c-static-map), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--focus-on-accent` | directly | [Primary button](#c-primary-button), [Tab bar](#c-tab-bar) | all 10 |
| `--frame` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--glass-bar` | directly | [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--glass-ground` | directly | [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Page text](#c-page-text), [Top bar](#c-top-bar) | all 10 |
| `--glass-rim` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--glass-sheet` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--group` | directly | [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--group-hover` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--group-pressed` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--hairline` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Grouped settings rows](#c-grouped-settings-rows), [Order label](#c-order-label), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--loop-skeleton-pulse` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--loop-spinner-turn` | directly | [Primary button](#c-primary-button) | all 10 |
| `--map-land` | directly | [Static map](#c-static-map) | Race browse |
| `--map-lines` | directly | [Static map](#c-static-map) | Race browse |
| `--map-water` | directly | [Static map](#c-static-map) | Race browse |
| `--move-md` | directly | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--move-own` | directly | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--move-pane` | directly | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--move-screen` | directly | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--move-screen-under` | directly | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--move-sm` | directly | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--on-accent-fill` | directly | [Primary button](#c-primary-button), [Tab bar](#c-tab-bar) | all 10 |
| `--on-photo` | directly | [Gate layout](#c-gate-layout) | Sign in / Sign up, Reset password, New password |
| `--opacity-away` | directly | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--opacity-disabled` | directly | [Locked form](#c-locked-form), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--opacity-push-under` | directly | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--page` | directly | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--raised` | directly | [Active filter chips row](#c-active-filter-chips-row), [Date field](#c-date-field), [Format chip](#c-format-chip), [Identity block](#c-identity-block), [Race card](#c-race-card), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [Static map](#c-static-map) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, Profile |
| `--raised-hover` | directly | [Active filter chips row](#c-active-filter-chips-row), [Date field](#c-date-field), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Sign in / Sign up, Reset password |
| `--raised-pressed` | directly | [Active filter chips row](#c-active-filter-chips-row), [Date field](#c-date-field), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Sign in / Sign up, Reset password |
| `--scrim` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Gate layout](#c-gate-layout), [Modal sheet](#c-modal-sheet) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--selected` | directly | [Filters trigger with count](#c-filters-trigger-with-count), [Race card](#c-race-card), [Result row](#c-result-row), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Results list, Race picker, Sign in / Sign up |
| `--sheet-hover` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert) | Race detail, Log result, Result detail, Profile |
| `--sheet-pressed` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert) | Race detail, Log result, Result detail, Profile |
| `--surface` | directly | [Grouped settings rows](#c-grouped-settings-rows), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Search field](#c-search-field), [Skeleton](#c-skeleton), [Status line](#c-status-line) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Profile |
| `--surface-hover` | directly | [Grouped settings rows](#c-grouped-settings-rows), [Race card](#c-race-card), [Result row](#c-result-row) | Race browse, Results list, Race picker, Profile |
| `--surface-pressed` | directly | [Grouped settings rows](#c-grouped-settings-rows), [Race card](#c-race-card), [Result row](#c-result-row) | Race browse, Results list, Race picker, Profile |
| `--text-hover` | directly | [Linked race card](#c-linked-race-card), [Sort button](#c-sort-button), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--text-pressed` | directly | [Linked race card](#c-linked-race-card), [Sort button](#c-sort-button), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--text-primary` | directly | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Finish time](#c-finish-time), [Full-screen gate error](#c-full-screen-gate-error), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Page text](#c-page-text), [Pop-up select](#c-pop-up-select), [Proof URL and note](#c-proof-url-and-note), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--text-secondary` | directly | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Field hint](#c-field-hint), [Finish time](#c-finish-time), [Form intro](#c-form-intro), [Form note](#c-form-note), [Full-screen gate error](#c-full-screen-gate-error), [Gate intro](#c-gate-intro), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Linked race card](#c-linked-race-card), [List intro](#c-list-intro), [Modal sheet](#c-modal-sheet), [Order label](#c-order-label), [Pop-up select](#c-pop-up-select), [Proof URL and note](#c-proof-url-and-note), [Proof line](#c-proof-line), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Top bar](#c-top-bar) | all 10 |

### Primitives

| Token | Through | Components | Screens |
|---|---|---|---|
| `--alert-width` | directly | [Confirm alert](#c-confirm-alert) | Race detail, Result detail, Profile |
| `--alpha-100` | `--glass-bar` `--glass-ground` `--glass-sheet` `--opacity-away` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--alpha-18` | `--float-shadow` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--alpha-30` | `--scrim` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Gate layout](#c-gate-layout), [Modal sheet](#c-modal-sheet) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--alpha-38` | `--opacity-disabled` | [Locked form](#c-locked-form), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--alpha-40` | `--opacity-disabled` | [Locked form](#c-locked-form), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--alpha-60` | `--float-shadow` `--scrim` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Gate layout](#c-gate-layout), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--alpha-8` | `--glass-rim` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--alpha-85` | `--glass-bar` `--glass-ground` `--opacity-push-under` | [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Page text](#c-page-text), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--alpha-90` | `--glass-bar` `--glass-sheet` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--alpha-92` | `--glass-ground` `--glass-sheet` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Top bar](#c-top-bar) | all 10 |
| `--amber-26` | `--accent-ink-pressed` | [Top bar](#c-top-bar) | all 10 |
| `--amber-33` | `--accent-ink-hover` | [Top bar](#c-top-bar) | all 10 |
| `--amber-40` | `--accent-ink` `--focus` | [Date field](#c-date-field), [Grouped settings rows](#c-grouped-settings-rows), [Page text](#c-page-text), [Race card](#c-race-card), [Search field](#c-search-field), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [Static map](#c-static-map), [Tab bar](#c-tab-bar), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--amber-69` | `--accent-ink-pressed` `--accent-pressed` | [Primary button](#c-primary-button), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--amber-78` | `--accent-fill` `--accent-ink` `--focus` | [Date field](#c-date-field), [Grouped settings rows](#c-grouped-settings-rows), [Page text](#c-page-text), [Primary button](#c-primary-button), [Race card](#c-race-card), [Search field](#c-search-field), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [Static map](#c-static-map), [Tab bar](#c-tab-bar), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--amber-83` | `--accent-hover` `--accent-ink-hover` | [Primary button](#c-primary-button), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--avatar-size` | directly | [Identity block](#c-identity-block) | Profile |
| `--black` | `--float-shadow` `--focus-on-accent` `--scrim` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Gate layout](#c-gate-layout), [Modal sheet](#c-modal-sheet), [Primary button](#c-primary-button), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | all 10 |
| `--border` | directly, `--grid-gap` `--map-pin-ring` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Grouped settings rows](#c-grouped-settings-rows), [Large title header](#c-large-title-header), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Order label](#c-order-label), [Race card](#c-race-card), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--chip-height` | directly | [Format chip](#c-format-chip), [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--container-max` | directly | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--coral-21` | `--error-surface` | [Inline error](#c-inline-error) | Sign in / Sign up, Reset password |
| `--coral-40` | `--error` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Field error](#c-field-error), [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [Inline error](#c-inline-error), [Sign out button](#c-sign-out-button), [State message](#c-state-message) | all 10 |
| `--coral-68` | `--error` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Field error](#c-field-error), [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [Inline error](#c-inline-error), [Sign out button](#c-sign-out-button), [State message](#c-state-message) | all 10 |
| `--coral-94` | `--error-surface` | [Inline error](#c-inline-error) | Sign in / Sign up, Reset password |
| `--curve-accelerate` | `--ease-exit` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Status line](#c-status-line) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Profile |
| `--curve-decelerate` | `--ease-enter` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Status line](#c-status-line) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Profile |
| `--curve-smooth` | `--ease-standard` | [Confirm alert](#c-confirm-alert), [Field error](#c-field-error), [Gate layout](#c-gate-layout), [Large title header](#c-large-title-header), [Page text](#c-page-text), [Skeleton](#c-skeleton), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--date-col` | directly | [Race card](#c-race-card), [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--distance-100` | `--move-own` `--move-screen` | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--distance-30` | `--move-screen-under` | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--distance-pane` | `--move-pane` | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--duration-120` | `--dur-fast` | [Confirm alert](#c-confirm-alert), [Field error](#c-field-error), [Large title header](#c-large-title-header), [Status line](#c-status-line), [Top bar](#c-top-bar) | all 10 |
| `--duration-1600` | `--loop-skeleton-pulse` | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--duration-200` | `--dur-base` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Gate layout](#c-gate-layout), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Status line](#c-status-line), [Text link](#c-text-link) | all 10 |
| `--duration-320` | `--dur-slow` | [Action sheet](#c-action-sheet), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--duration-800` | `--loop-spinner-turn` | [Primary button](#c-primary-button) | all 10 |
| `--fade-end` | directly | [Active filter chips row](#c-active-filter-chips-row) | Race browse |
| `--filter-chip-height` | directly, `--tap-pad` | [Active filter chips row](#c-active-filter-chips-row) | Race browse |
| `--float-gap` | directly, `--move-pane` | [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Tab bar](#c-tab-bar) | all 10 |
| `--focus-gap` | directly | [Active filter chips row](#c-active-filter-chips-row), [Date field](#c-date-field), [Page text](#c-page-text), [Race card](#c-race-card), [Search field](#c-search-field), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--focus-line` | directly | [Primary button](#c-primary-button), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | all 10 |
| `--focus-reach` | directly | [Static map](#c-static-map) | Race browse |
| `--focus-ring` | directly | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Grouped settings rows](#c-grouped-settings-rows), [Page text](#c-page-text), [Race card](#c-race-card), [Search field](#c-search-field), [Sign out button](#c-sign-out-button), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [Static map](#c-static-map), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--focus-text-pad` | directly | [Sort button](#c-sort-button), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--font-display` | directly | [Finish time](#c-finish-time), [Gate layout](#c-gate-layout), [Page text](#c-page-text), [Race card](#c-race-card), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--font-text` | directly | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Detail section](#c-detail-section), [Format chip](#c-format-chip), [Full-screen gate error](#c-full-screen-gate-error), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Page text](#c-page-text), [Primary button](#c-primary-button), [Race card](#c-race-card), [Result row](#c-result-row), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sign out button](#c-sign-out-button), [Sort button](#c-sort-button), [State message](#c-state-message), [Tab bar](#c-tab-bar), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--form-sheet-h` | directly | [Action sheet](#c-action-sheet), [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--form-sheet-inset` | directly | [Action sheet](#c-action-sheet), [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--form-sheet-w` | directly | [Action sheet](#c-action-sheet), [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--form-w` | directly | [Gate layout](#c-gate-layout) | Sign in / Sign up, Reset password, New password |
| `--glass-blur` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--graphite-12` | `--bar-hover` `--map-land` `--surface` | [Grouped settings rows](#c-grouped-settings-rows), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Search field](#c-search-field), [Skeleton](#c-skeleton), [Static map](#c-static-map), [Status line](#c-status-line), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Profile |
| `--graphite-17` | `--bar-pressed` `--glass-sheet` `--raised` `--surface-hover` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Format chip](#c-format-chip), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, Profile |
| `--graphite-20` | `--group` `--map-lines` `--raised-hover` `--selected` `--sheet-hover` `--surface-pressed` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Filters trigger with count](#c-filters-trigger-with-count), [Grouped settings rows](#c-grouped-settings-rows), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, Profile |
| `--graphite-22` | `--hairline` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Grouped settings rows](#c-grouped-settings-rows), [Order label](#c-order-label), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--graphite-23` | `--group-hover` `--raised-pressed` `--sheet-pressed` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, Profile |
| `--graphite-26` | `--group-pressed` | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--graphite-27` | `--boundary-pressed` `--chip-text` `--text-hover` | [Format chip](#c-format-chip), [Linked race card](#c-linked-race-card), [Search field](#c-search-field), [Sort button](#c-sort-button), [Static map](#c-static-map), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--graphite-39` | `--boundary-hover` `--text-pressed` `--text-secondary` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Field hint](#c-field-hint), [Finish time](#c-finish-time), [Form intro](#c-form-intro), [Form note](#c-form-note), [Full-screen gate error](#c-full-screen-gate-error), [Gate intro](#c-gate-intro), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Linked race card](#c-linked-race-card), [List intro](#c-list-intro), [Modal sheet](#c-modal-sheet), [Order label](#c-order-label), [Pop-up select](#c-pop-up-select), [Proof URL and note](#c-proof-url-and-note), [Proof line](#c-proof-line), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Sort button](#c-sort-button), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--graphite-46` | `--boundary` | [Modal sheet](#c-modal-sheet), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up |
| `--graphite-5` | `--frame` `--glass-bar` `--map-water` | [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--graphite-56` | `--boundary` | [Modal sheet](#c-modal-sheet), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Result detail, Sign in / Sign up |
| `--graphite-69` | `--boundary-hover` `--text-pressed` `--text-secondary` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Field hint](#c-field-hint), [Finish time](#c-finish-time), [Form intro](#c-form-intro), [Form note](#c-form-note), [Full-screen gate error](#c-full-screen-gate-error), [Gate intro](#c-gate-intro), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Linked race card](#c-linked-race-card), [List intro](#c-list-intro), [Modal sheet](#c-modal-sheet), [Order label](#c-order-label), [Pop-up select](#c-pop-up-select), [Proof URL and note](#c-proof-url-and-note), [Proof line](#c-proof-line), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Sort button](#c-sort-button), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--graphite-7` | `--focus-on-accent` `--glass-ground` `--glass-rim` `--on-accent-fill` `--page` `--text-primary` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Finish time](#c-finish-time), [Full-screen gate error](#c-full-screen-gate-error), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Large title header](#c-large-title-header), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Pop-up select](#c-pop-up-select), [Primary button](#c-primary-button), [Proof URL and note](#c-proof-url-and-note), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--graphite-77` | `--map-lines` | [Static map](#c-static-map) | Race browse |
| `--graphite-79` | `--boundary-pressed` `--chip-text` `--text-hover` | [Format chip](#c-format-chip), [Linked race card](#c-linked-race-card), [Search field](#c-search-field), [Sort button](#c-sort-button), [Static map](#c-static-map), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--graphite-85` | `--map-water` `--raised-pressed` | [Active filter chips row](#c-active-filter-chips-row), [Date field](#c-date-field), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Static map](#c-static-map) | Race browse, Results list, Log result, Race picker, Sign in / Sign up, Reset password |
| `--graphite-87` | `--hairline` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Grouped settings rows](#c-grouped-settings-rows), [Order label](#c-order-label), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--graphite-89` | `--bar-pressed` `--group-pressed` `--raised-hover` `--selected` `--sheet-pressed` `--surface-pressed` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Filters trigger with count](#c-filters-trigger-with-count), [Grouped settings rows](#c-grouped-settings-rows), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, Profile |
| `--graphite-93` | `--bar-hover` `--group-hover` `--raised` `--sheet-hover` `--surface-hover` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Format chip](#c-format-chip), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Race picker, Result detail, Sign in / Sign up, Reset password, Profile |
| `--graphite-96` | `--glass-ground` `--glass-rim` `--map-land` `--page` `--text-primary` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Finish time](#c-finish-time), [Full-screen gate error](#c-full-screen-gate-error), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Large title header](#c-large-title-header), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Pop-up select](#c-pop-up-select), [Proof URL and note](#c-proof-url-and-note), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--graphite-98` | `--glass-bar` | [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--grid-gap` | directly | [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--grouped-row-min` | directly | [Grouped settings rows](#c-grouped-settings-rows), [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--grouped-row-pad` | directly | [Grouped settings rows](#c-grouped-settings-rows), [Text field](#c-text-field) | Race browse, Results list, Log result, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--hidden-size` | directly | [Page text](#c-page-text), [Static map](#c-static-map) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--icon-archive` | directly | [State message](#c-state-message) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--icon-back` | directly | [Top bar](#c-top-bar) | all 10 |
| `--icon-check` | directly | [Race card](#c-race-card), [Sport-type rows](#c-sport-type-rows) | Race browse, Race picker |
| `--icon-chevron` | directly | [Pop-up select](#c-pop-up-select) | Race browse, Log result, Profile |
| `--icon-close` | directly | [Active filter chips row](#c-active-filter-chips-row) | Race browse |
| `--icon-compass` | directly | [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--icon-disclosure` | directly | [Catalog row](#c-catalog-row), [Result row](#c-result-row) | Results list, Log result |
| `--icon-error` | directly | [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [Inline error](#c-inline-error), [State message](#c-state-message) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--icon-filters` | directly | [Filters trigger with count](#c-filters-trigger-with-count) | Race browse |
| `--icon-l` | directly | [Race card](#c-race-card), [Sport-type rows](#c-sport-type-rows), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--icon-link` | directly | [Proof line](#c-proof-line) | Results list, Result detail |
| `--icon-m` | directly | [Filters trigger with count](#c-filters-trigger-with-count), [Inline error](#c-inline-error), [Search field](#c-search-field), [Status line](#c-status-line), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--icon-pin` | directly | [Race card](#c-race-card) | Race browse, Race picker |
| `--icon-s` | directly, `--spinner-size` | [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Field error](#c-field-error), [Pop-up select](#c-pop-up-select), [Primary button](#c-primary-button), [Race card](#c-race-card), [Result row](#c-result-row), [Sort button](#c-sort-button) | all 10 |
| `--icon-saved` | directly | [Status line](#c-status-line) | Results list, Sign in / Sign up, Profile |
| `--icon-search` | directly | [Full-screen gate error](#c-full-screen-gate-error), [State message](#c-state-message) | Race browse, Race detail, Results list, Race picker, Result detail, New password, Profile |
| `--icon-search-field` | directly | [Search field](#c-search-field) | Race browse, Race picker |
| `--icon-sort` | directly | [Sort button](#c-sort-button) | Race browse |
| `--icon-state` | directly | [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [State message](#c-state-message) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--icon-stopwatch` | directly | [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--icon-user` | directly | [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--leading-body` | directly, `--leading-box` | [Field error](#c-field-error), [Form alert](#c-form-alert), [Official race website link](#c-official-race-website-link), [Page text](#c-page-text), [Skeleton](#c-skeleton), [Sort button](#c-sort-button), [Text link](#c-text-link) | all 10 |
| `--leading-box` | directly | [Form alert](#c-form-alert), [Official race website link](#c-official-race-website-link), [Skeleton](#c-skeleton), [Sort button](#c-sort-button), [Text link](#c-text-link) | all 10 |
| `--leading-item` | directly | [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Detail section](#c-detail-section), [Full-screen gate error](#c-full-screen-gate-error), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Race card](#c-race-card), [Result row](#c-result-row), [Skeleton](#c-skeleton), [State message](#c-state-message), [Top bar](#c-top-bar) | all 10 |
| `--leading-tight` | directly | [Active filter chips row](#c-active-filter-chips-row), [Finish time](#c-finish-time), [Format chip](#c-format-chip), [Gate layout](#c-gate-layout), [Page text](#c-page-text), [Primary button](#c-primary-button), [Race card](#c-race-card) | all 10 |
| `--map-min-h` | directly | [Static map](#c-static-map) | Race browse |
| `--map-pad-inline-total` | directly | [Static map](#c-static-map) | Race browse |
| `--map-pin-dot` | directly | [Static map](#c-static-map) | Race browse |
| `--map-pin-ring` | directly | [Static map](#c-static-map) | Race browse |
| `--measure` | directly | [Check-inbox block](#c-check-inbox-block), [Detail section](#c-detail-section), [Field error](#c-field-error), [Field hint](#c-field-hint), [Form intro](#c-form-intro), [Form note](#c-form-note), [Full-screen gate error](#c-full-screen-gate-error), [Gate intro](#c-gate-intro), [Gate layout](#c-gate-layout), [Inline error](#c-inline-error), [List intro](#c-list-intro), [Proof URL and note](#c-proof-url-and-note), [State message](#c-state-message) | all 10 |
| `--pane-top` | directly | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--pane-w` | directly, `--move-pane` | [Gate layout](#c-gate-layout), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Tab bar](#c-tab-bar) | all 10 |
| `--photo-filter` | directly | [Gate layout](#c-gate-layout), [Race photo](#c-race-photo), [Result row](#c-result-row) | Race browse, Race detail, Results list, Result detail, Sign in / Sign up, Reset password, New password |
| `--photo-ratio` | directly | [Race photo](#c-race-photo), [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--picker-search-icon-x` | directly | [Search field](#c-search-field) | Race browse, Race picker |
| `--pin-gap` | directly | [Static map](#c-static-map) | Race browse |
| `--pin-h` | directly | [Static map](#c-static-map) | Race browse |
| `--radius-1` | directly | [Format chip](#c-format-chip), [Race card](#c-race-card), [Race photo](#c-race-photo), [Result row](#c-result-row), [Skeleton](#c-skeleton), [Sort button](#c-sort-button), [Static map](#c-static-map), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--radius-2` | directly | [Date field](#c-date-field), [Grouped settings rows](#c-grouped-settings-rows), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Primary button](#c-primary-button), [Race card](#c-race-card), [Result row](#c-result-row), [Secondary button](#c-secondary-button), [Skeleton](#c-skeleton), [Static map](#c-static-map), [Status line](#c-status-line), [Tab bar](#c-tab-bar) | all 10 |
| `--radius-alert` | directly | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert) | Race detail, Log result, Result detail, Profile |
| `--radius-capsule` | directly | [Active filter chips row](#c-active-filter-chips-row), [Filters trigger with count](#c-filters-trigger-with-count), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [Static map](#c-static-map), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Profile |
| `--radius-circle` | directly | [Identity block](#c-identity-block), [Primary button](#c-primary-button), [Static map](#c-static-map) | all 10 |
| `--radius-float` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--radius-sheet` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--safe-bottom` | directly, `--tabbar-clear` | [Action sheet](#c-action-sheet), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [State message](#c-state-message), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar) | all 10 |
| `--safe-top` | directly, `--sheet-large` | [Controls bar](#c-controls-bar), [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Static map](#c-static-map), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--screen-w` | directly | [Action sheet](#c-action-sheet) | Log result |
| `--shadow-blur` | `--float-shadow` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--shadow-spread` | `--float-shadow` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--shadow-y` | `--float-shadow` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--sheet-bar-h` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--sheet-bar-side` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--sheet-bar-top` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--sheet-content-bottom` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--sheet-content-top` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--sheet-gap-top` | directly, `--sheet-large` | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--sheet-group-gap` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--sheet-large` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--size-bar-max` | directly | [Modal sheet](#c-modal-sheet), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--size-body` | directly | [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Date field](#c-date-field), [Detail section](#c-detail-section), [Gate intro](#c-gate-intro), [Grouped settings rows](#c-grouped-settings-rows), [Inline error](#c-inline-error), [Official race website link](#c-official-race-website-link), [Page text](#c-page-text), [Primary button](#c-primary-button), [Proof URL and note](#c-proof-url-and-note), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Sign out button](#c-sign-out-button), [Sport-type rows](#c-sport-type-rows), [Tab bar](#c-tab-bar) | all 10 |
| `--size-day` | directly | [Race card](#c-race-card) | Race browse, Race picker |
| `--size-initials` | directly | [Identity block](#c-identity-block) | Profile |
| `--size-item` | directly | [Action sheet](#c-action-sheet), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Detail section](#c-detail-section), [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [Identity block](#c-identity-block), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Skeleton](#c-skeleton), [State message](#c-state-message), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--size-label` | directly | [Format chip](#c-format-chip), [Grouped settings rows](#c-grouped-settings-rows), [Static map](#c-static-map), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--size-meta` | directly | [Confirm alert](#c-confirm-alert), [Detail header and facts](#c-detail-header-and-facts), [Finish time](#c-finish-time), [Forgot password? link](#c-forgot-password-link), [Form alert](#c-form-alert), [Form intro](#c-form-intro), [Form note](#c-form-note), [Full-screen gate error](#c-full-screen-gate-error), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [List intro](#c-list-intro), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sort button](#c-sort-button), [State message](#c-state-message), [Status line](#c-status-line), [Text link](#c-text-link) | all 10 |
| `--size-proof` | directly | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Check-inbox block](#c-check-inbox-block), [Field error](#c-field-error), [Field hint](#c-field-hint), [Linked race card](#c-linked-race-card), [Proof URL and note](#c-proof-url-and-note), [Proof line](#c-proof-line), [Race card](#c-race-card), [Skeleton](#c-skeleton), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar) | all 10 |
| `--size-tab-max` | directly | [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--size-time` | directly, `--skel-time-h` | [Finish time](#c-finish-time), [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--size-time-hero` | directly | [Finish time](#c-finish-time), [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--size-time-hero-cap` | directly | [Finish time](#c-finish-time) | Results list, Result detail |
| `--size-title` | directly | [Gate layout](#c-gate-layout), [Page text](#c-page-text), [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--skel-count-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-date-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-line` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-loc-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-proof-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-pulse-dim` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-row-title-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-tag-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-time-h` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-time-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-title` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--skel-title-w` | directly | [Skeleton](#c-skeleton) | Race browse, Race detail, Results list, Race picker, Result detail, Profile |
| `--space-1` | directly, `--move-sm` | [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Field error](#c-field-error), [Finish time](#c-finish-time), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Pop-up select](#c-pop-up-select), [Race card](#c-race-card), [Result row](#c-result-row), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [Sort button](#c-sort-button), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--space-2` | directly, `--move-md` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Check-inbox block](#c-check-inbox-block), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Field error](#c-field-error), [Field hint](#c-field-hint), [Forgot password? link](#c-forgot-password-link), [Form alert](#c-form-alert), [Format chip](#c-format-chip), [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Order label](#c-order-label), [Page text](#c-page-text), [Primary button](#c-primary-button), [Proof URL and note](#c-proof-url-and-note), [Proof line](#c-proof-line), [Race card](#c-race-card), [Result row](#c-result-row), [Search field](#c-search-field), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text field](#c-text-field), [Top bar](#c-top-bar) | all 10 |
| `--space-3` | directly, `--sheet-bar-top` `--sheet-gap-top` `--sheet-large` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Controls bar](#c-controls-bar), [Date field](#c-date-field), [Form note](#c-form-note), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [List intro](#c-list-intro), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Pop-up select](#c-pop-up-select), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Skeleton](#c-skeleton), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar) | all 10 |
| `--space-4` | directly, `--move-pane` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Field error](#c-field-error), [Field hint](#c-field-hint), [Finish time](#c-finish-time), [Form intro](#c-form-intro), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Page text](#c-page-text), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar) | all 10 |
| `--space-5` | directly | [Confirm alert](#c-confirm-alert), [Detail section](#c-detail-section), [Gate intro](#c-gate-intro), [Gate layout](#c-gate-layout), [Linked race card](#c-linked-race-card), [Primary button](#c-primary-button), [Skeleton](#c-skeleton), [Status line](#c-status-line), [Tab bar](#c-tab-bar), [Text link](#c-text-link) | all 10 |
| `--space-6` | directly, `--fade-end` `--sheet-content-top` | [Active filter chips row](#c-active-filter-chips-row), [Check-inbox block](#c-check-inbox-block), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Full-screen gate error](#c-full-screen-gate-error), [Gate layout](#c-gate-layout), [Identity block](#c-identity-block), [Modal sheet](#c-modal-sheet), [Official race website link](#c-official-race-website-link), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [State message](#c-state-message) | all 10 |
| `--space-7` | directly, `--form-sheet-inset` `--sheet-content-bottom` `--sheet-group-gap` | [Action sheet](#c-action-sheet), [Check-inbox block](#c-check-inbox-block), [Detail section](#c-detail-section), [Form intro](#c-form-intro), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Modal sheet](#c-modal-sheet) | Race browse, Race detail, Results list, Log result, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--space-8` | directly | [Confirm alert](#c-confirm-alert) | Race detail, Result detail, Profile |
| `--spinner-size` | directly | [Primary button](#c-primary-button) | all 10 |
| `--spinner-stroke` | directly | [Primary button](#c-primary-button) | all 10 |
| `--tabbar-clear` | directly | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--tabbar-gap` | directly, `--tabbar-clear` | [Page text](#c-page-text), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--tabbar-h` | directly, `--tabbar-clear` | [Page text](#c-page-text), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--tabbar-inset` | directly | [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--tap-pad` | directly | [Active filter chips row](#c-active-filter-chips-row) | Race browse |
| `--target` | directly, `--grouped-row-min` `--sheet-bar-h` `--tap-pad` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Confirm alert](#c-confirm-alert), [Controls bar](#c-controls-bar), [Date field](#c-date-field), [Forgot password? link](#c-forgot-password-link), [Form alert](#c-form-alert), [Grouped settings rows](#c-grouped-settings-rows), [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Official race website link](#c-official-race-website-link), [Pop-up select](#c-pop-up-select), [Primary button](#c-primary-button), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Skeleton](#c-skeleton), [Sort button](#c-sort-button), [Static map](#c-static-map), [Status line](#c-status-line), [Tab bar](#c-tab-bar), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--thumb-w` | directly | [Result row](#c-result-row) | Results list |
| `--topnav-h` | directly | [Modal sheet](#c-modal-sheet), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Log result, Result detail, Profile |
| `--tracking-display` | directly | [Finish time](#c-finish-time), [Gate layout](#c-gate-layout), [Page text](#c-page-text), [Race card](#c-race-card), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--tracking-label` | directly | [Format chip](#c-format-chip), [Grouped settings rows](#c-grouped-settings-rows) | Race browse, Race detail, Results list, Race picker, Profile |
| `--type-root` | `--date-col` `--size-body` `--size-day` `--size-initials` `--size-item` `--size-label` `--size-meta` `--size-proof` `--size-time` `--size-time-hero` `--size-title` `--skel-time-h` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Field error](#c-field-error), [Field hint](#c-field-hint), [Finish time](#c-finish-time), [Forgot password? link](#c-forgot-password-link), [Form alert](#c-form-alert), [Form intro](#c-form-intro), [Form note](#c-form-note), [Format chip](#c-format-chip), [Full-screen gate error](#c-full-screen-gate-error), [Gate intro](#c-gate-intro), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [List intro](#c-list-intro), [Modal sheet](#c-modal-sheet), [Official race website link](#c-official-race-website-link), [Page text](#c-page-text), [Primary button](#c-primary-button), [Proof URL and note](#c-proof-url-and-note), [Proof line](#c-proof-line), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sign out button](#c-sign-out-button), [Skeleton](#c-skeleton), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--type-unit` | `--date-col` `--size-body` `--size-day` `--size-initials` `--size-item` `--size-label` `--size-meta` `--size-proof` `--size-time` `--size-time-hero` `--size-title` `--skel-time-h` | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Catalog row](#c-catalog-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Date field](#c-date-field), [Detail header and facts](#c-detail-header-and-facts), [Detail section](#c-detail-section), [Field error](#c-field-error), [Field hint](#c-field-hint), [Finish time](#c-finish-time), [Forgot password? link](#c-forgot-password-link), [Form alert](#c-form-alert), [Form intro](#c-form-intro), [Form note](#c-form-note), [Format chip](#c-format-chip), [Full-screen gate error](#c-full-screen-gate-error), [Gate intro](#c-gate-intro), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [List intro](#c-list-intro), [Modal sheet](#c-modal-sheet), [Official race website link](#c-official-race-website-link), [Page text](#c-page-text), [Primary button](#c-primary-button), [Proof URL and note](#c-proof-url-and-note), [Proof line](#c-proof-line), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Search field](#c-search-field), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sign out button](#c-sign-out-button), [Skeleton](#c-skeleton), [Sort button](#c-sort-button), [Sport-type rows](#c-sport-type-rows), [State message](#c-state-message), [Static map](#c-static-map), [Status line](#c-status-line), [Sticky action bar](#c-sticky-action-bar), [Tab bar](#c-tab-bar), [Text link](#c-text-link), [Top bar](#c-top-bar) | all 10 |
| `--weight-display` | directly | [Finish time](#c-finish-time), [Gate layout](#c-gate-layout), [Page text](#c-page-text), [Race card](#c-race-card), [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Race picker, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--weight-regular` | directly | [Field error](#c-field-error), [Linked race card](#c-linked-race-card), [Sign out button](#c-sign-out-button), [Text link](#c-text-link) | Race browse, Results list, Log result, Result detail, Sign in / Sign up, Reset password, New password, Profile |
| `--weight-strong` | directly | [Action sheet](#c-action-sheet), [Active filter chips row](#c-active-filter-chips-row), [Check-inbox block](#c-check-inbox-block), [Confirm alert](#c-confirm-alert), [Detail section](#c-detail-section), [Field error](#c-field-error), [Form alert](#c-form-alert), [Format chip](#c-format-chip), [Full-screen gate error](#c-full-screen-gate-error), [Grouped settings rows](#c-grouped-settings-rows), [Identity block](#c-identity-block), [Inline error](#c-inline-error), [Linked race card](#c-linked-race-card), [Page text](#c-page-text), [Primary button](#c-primary-button), [Race card](#c-race-card), [Result row](#c-result-row), [Results row](#c-results-row), [Secondary button](#c-secondary-button), [Segmented control](#c-segmented-control), [Sort button](#c-sort-button), [State message](#c-state-message), [Static map](#c-static-map), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--white` | `--glass-sheet` `--group` `--on-photo` `--surface` | [Action sheet](#c-action-sheet), [Confirm alert](#c-confirm-alert), [Gate layout](#c-gate-layout), [Grouped settings rows](#c-grouped-settings-rows), [Linked race card](#c-linked-race-card), [Modal sheet](#c-modal-sheet), [Race card](#c-race-card), [Result row](#c-result-row), [Search field](#c-search-field), [Skeleton](#c-skeleton), [Status line](#c-status-line) | all 10 |
| `--z-bar` | directly | [Large title header](#c-large-title-header), [Page text](#c-page-text), [Tab bar](#c-tab-bar), [Top bar](#c-top-bar) | all 10 |
| `--z-edge` | directly | [Page text](#c-page-text) | Race browse, Results list, Race picker, Sign in / Sign up, Reset password, New password, Profile |
| `--z-float` | directly | [Controls bar](#c-controls-bar), [Gate layout](#c-gate-layout), [Static map](#c-static-map), [Top bar](#c-top-bar) | all 10 |
| `--z-lift` | directly | [Gate layout](#c-gate-layout), [Page text](#c-page-text), [Static map](#c-static-map), [Top bar](#c-top-bar) | all 10 |
| `--z-scrim` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--z-sheet` | directly | [Modal sheet](#c-modal-sheet) | Race browse, Results list, Log result, Result detail |
| `--z-under` | directly | [Large title header](#c-large-title-header), [Modal sheet](#c-modal-sheet), [Static map](#c-static-map) | Race browse, Results list, Log result, Result detail, Profile |

### Not in tokens.css

| Token | Through | Components | Screens |
|---|---|---|---|
| `--dy` | directly | [Static map](#c-static-map) | Race browse |
| `--dy-abs` | directly | [Static map](#c-static-map) | Race browse |
| `--map-box-w` | directly | [Static map](#c-static-map) | Race browse |
| `--map-cx` | directly | [Static map](#c-static-map) | Race browse |
| `--map-cy` | directly | [Static map](#c-static-map) | Race browse |
| `--map-land-mask` | directly | [Static map](#c-static-map) | Race browse |
| `--map-lines-mask` | directly | [Static map](#c-static-map) | Race browse |
| `--map-phone-cx` | directly | [Static map](#c-static-map) | Race browse |
| `--map-phone-cy` | directly | [Static map](#c-static-map) | Race browse |
| `--map-phone-fw` | directly | [Static map](#c-static-map) | Race browse |
| `--map-pins-ready` | directly | [Static map](#c-static-map) | Race browse |
| `--map-ratio` | directly | [Static map](#c-static-map) | Race browse |
| `--map-s` | directly | [Static map](#c-static-map) | Race browse |
| `--map-shift` | directly | [Static map](#c-static-map) | Race browse |
| `--pin-at` | directly | [Static map](#c-static-map) | Race browse |
| `--pin-shift` | directly | [Static map](#c-static-map) | Race browse |
| `--row-hover` | directly | [Grouped settings rows](#c-grouped-settings-rows), [Sign out button](#c-sign-out-button) | Race browse, Profile |
| `--row-pressed` | directly | [Grouped settings rows](#c-grouped-settings-rows), [Sign out button](#c-sign-out-button) | Race browse, Profile |
| `--state-icon` | directly | [Full-screen gate error](#c-full-screen-gate-error), [State message](#c-state-message) | Race browse, Race detail, Results list, Race picker, Result detail, New password, Profile |
| `--state-icon-color` | directly | [Full-screen gate error](#c-full-screen-gate-error), [State message](#c-state-message) | Race browse, Race detail, Results list, Race picker, Result detail, New password, Profile |
| `--tab-icon` | directly | [Tab bar](#c-tab-bar) | Race browse, Race detail, Results list, Result detail, Profile |
| `--xf` | directly | [Static map](#c-static-map) | Race browse |
| `--yf` | directly | [Static map](#c-static-map) | Race browse |
