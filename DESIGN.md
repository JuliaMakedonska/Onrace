---
name: Onrace
description: A race calendar and personal results archive for hybrid athletes. Direction A, "Podium".
colors:
  frame: "#0F1114"
  page: "#131518"
  surface: "#1D2024"
  raised: "#272B30"
  selected: "#2C3035"
  group: "#2C3035"
  glass-bar: "color-mix(in srgb, #0F1114 85%, transparent)"
  glass-ground: "color-mix(in srgb, #131518 85%, transparent)"
  glass-sheet: "color-mix(in srgb, #272B30 90%, transparent)"
  glass-rim: "color-mix(in srgb, #F4F5F6 8%, transparent)"
  scrim: "color-mix(in srgb, #000000 60%, transparent)"
  text-primary: "#F4F5F6"
  text-secondary: "#A3A9B0"
  chip-text: "#BFC4CA"
  hairline: "#31363C"
  boundary: "#686E75"
  accent-fill: "#F5B649"
  focus-on-accent: "#131518"
  on-photo: "#FFFFFF"
  on-accent-fill: "#131518"
  accent-ink: "#F5B649"
  accent-hover: "#FFC46A"
  accent-ink-hover: "#FFC46A"
  error: "#EE8B84"
  error-surface: "#3A2F31"
  map-water: "#0F1114"
  map-land: "#1D2024"
  map-lines: "#2C3035"
  surface-hover: "#272B30"
  surface-pressed: "#2C3035"
  raised-hover: "#2C3035"
  raised-pressed: "#33383E"
  group-hover: "#33383E"
  group-pressed: "#383D43"
  sheet-hover: "#2C3035"
  sheet-pressed: "#33383E"
  bar-hover: "#1D2024"
  bar-pressed: "#272B30"
  accent-pressed: "#DF9A46"
  accent-ink-pressed: "#DF9A46"
  text-hover: "#BFC4CA"
  text-pressed: "#A3A9B0"
  boundary-hover: "#A3A9B0"
  boundary-pressed: "#BFC4CA"
  focus: "#F5B649"
typography:
  title:
    fontFamily: "Schibsted Grotesk, Hanken Grotesk, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  finish-time:
    fontFamily: "Schibsted Grotesk, Hanken Grotesk, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  date-day:
    fontFamily: "Schibsted Grotesk, Hanken Grotesk, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  item:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  button:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
  meta:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  proof:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.07em"
  tab-label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.45
rounded:
  radius-1: "4px"
  radius-2: "6px"
  radius-sheet: "38px"
  radius-capsule: "999px"
  radius-circle: "50%"
  radius-alert: "34px"
  radius-float: "16px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "20px"
  space-6: "24px"
  space-7: "32px"
  space-8: "48px"
  space-9: "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent-fill}"
    textColor: "{colors.on-accent-fill}"
    typography: "{typography.button}"
    rounded: "{rounded.radius-2}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent-fill}"
  button-primary-pressed:
    backgroundColor: "{colors.accent-pressed}"
    textColor: "{colors.on-accent-fill}"
  button-secondary:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.radius-2}"
    padding: "0 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.raised-hover}"
    textColor: "{colors.text-primary}"
  button-secondary-pressed:
    backgroundColor: "{colors.raised-pressed}"
    textColor: "{colors.text-primary}"
  button-tertiary:
    textColor: "{colors.text-primary}"
    typography: "{typography.meta}"
    padding: "0 4px"
    height: "44px"
  button-tertiary-hover:
    textColor: "{colors.text-hover}"
  button-tertiary-pressed:
    textColor: "{colors.text-pressed}"
  format-chip:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.chip-text}"
    typography: "{typography.label}"
    rounded: "{rounded.radius-1}"
    padding: "0 8px"
    height: "24px"
  filter-chip:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text-primary}"
    typography: "{typography.proof}"
    rounded: "{rounded.radius-capsule}"
    padding: "0 8px 0 12px"
    height: "32px"
  filter-chip-hover:
    backgroundColor: "{colors.raised-hover}"
    textColor: "{colors.text-primary}"
  filter-chip-pressed:
    backgroundColor: "{colors.raised-pressed}"
    textColor: "{colors.text-primary}"
  race-detail-photo:
    rounded: "{rounded.radius-2}"
  action-bar-button:
    backgroundColor: "{colors.accent-fill}"
    textColor: "{colors.on-accent-fill}"
    typography: "{typography.button}"
    rounded: "{rounded.radius-capsule}"
    height: "44px"
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.radius-capsule}"
    padding: "0 12px 0 42px"
    height: "44px"
  sheet-field:
    backgroundColor: "{colors.page}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.radius-2}"
    padding: "0 12px"
    height: "44px"
  segmented-track:
    backgroundColor: "{colors.raised}"
    rounded: "{rounded.radius-capsule}"
    padding: "4px"
  segment:
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.radius-capsule}"
    padding: "0 16px"
    height: "36px"
  segment-selected:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.text-primary}"
  segment-hover:
    backgroundColor: "{colors.raised-hover}"
    textColor: "{colors.text-secondary}"
  race-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.radius-2}"
    padding: "8px"
  race-card-hover:
    backgroundColor: "{colors.surface-hover}"
  race-card-pressed:
    backgroundColor: "{colors.surface-pressed}"
  date-tile:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.proof}"
    rounded: "{rounded.radius-1}"
    padding: "12px 4px"
    width: "68px"
  result-row:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.radius-2}"
    padding: "12px 16px 16px"
  saved-status:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.meta}"
    rounded: "{rounded.radius-2}"
    padding: "12px 16px"
  tab-bar:
    backgroundColor: "{colors.glass-bar}"
    rounded: "{rounded.radius-capsule}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.tab-label}"
    height: "64px"
  tab-current:
    textColor: "{colors.accent-ink}"
  filters-sheet:
    backgroundColor: "{colors.glass-sheet}"
    rounded: "{rounded.radius-sheet}"
    padding: "0"
  sheet-row:
    backgroundColor: "{colors.group}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.radius-2}"
    padding: "0 16px"
    height: "52px"
  sort-button:
    textColor: "{colors.text-primary}"
    typography: "{typography.meta}"
    height: "44px"
  form-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.radius-2}"
    padding: "0 16px"
    height: "52px"
  action-sheet:
    backgroundColor: "{colors.glass-sheet}"
    textColor: "{colors.text-primary}"
    typography: "{typography.item}"
    rounded: "{rounded.radius-alert}"
  bar-action:
    textColor: "{colors.accent-ink}"
    typography: "{typography.button}"
    height: "44px"
  map-pin-label:
    backgroundColor: "{colors.raised}"
    textColor: "{colors.text-primary}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.radius-1}"
    padding: "0 8px"
    height: "22px"
---

# Design System: Onrace

Documented on 2026-10-18 (Lesson 7, step 1) from the two painted screens and all their states:
- `wireframes/race-browse.html`, `-empty`, `-error`, `-loading`; the filtered state (`?sport=hyrox&sport=marathon`); the Filters sheet open; the Map view
- `wireframes/results-list.html`, `-empty`, `-error`, `-loading`; the saved state (`?saved=`)
- `wireframes/race-detail.html`, `-error` (both causes), `-loading`: added 2026-10-22 (Lesson 7 step 5, Discovery)
- Archive and Infrastructure, added 2026-10-22 (step 5): `log-result`, `race-picker`, `result-detail`, `sign-in-sign-up`, `reset-password`, `new-password`, `profile`, each with all its state pages. Every screen is now on the kit.

Every value comes from `design-system/tokens/tokens.css` (two levels: primitives named by hue and L*, and semantic color roles) and `design-system/map-data.css`, every component from `design-system/components/`, and a page links them as one file, `design-system/index.css` (Lesson 9 step 1; from Lesson 8 step 4 `tokens/`, `components/` and `ui/map-data.css` at the repo root; before that `ui/kit.css` and `ui/map.css`, and until Lesson 7 step 3a `concept/tokens.css`, `concept/map.css` and `concept/components.css`), and was checked against the computed styles of the rendered screens at 390×844. The screens are the source of truth. The artifact pages (`concept.html`, `directions*.html`, `voice.html`, `ia.html`, the workspace shell) are not the product, and nothing here describes them.

All ten screens use this system since Lesson 7 step 5 (2026-10-22).

**Updated 2026-10-23 (markup pass, round 2):** Log result is a modal sheet with a grouped form and a discard confirm; the sign-in screens are grouped forms with the confirm in the bar; Result detail's link error is an alert; every accessible name starts with its visible label. **Updated 2026-10-23 (markup pass):** Sort is one button, the Filters sheet has a top bar and grouped rows, the large title collapses into the bar, Log result is a bar action, the tab is "Results", Race detail's link error is an alert. **Updated 2026-10-22 (Lesson 7 step 5, Discovery, and its review).** Race detail is on the kit, with the race’s photo on top (a designer decision). Two kit fixes reach every screen: active filter chips are tonal capsules (C7), and empty and error states are never framed.

**Updated 2026-10-19 (Lesson 7, step 3b), the native iOS pass.** The kit changed on purpose: glass bars and sheet (C1), the HIG type mapping (C3), a neutral control tint (C4), a skeleton pulse (C6), concentric controls in bars (C7), and the Kit (CSS) gaps (G1, G2, G6, G7, G10, G11, G13, G16, G22, G23, G25–G29). The sections below describe the screens after that pass. Values marked **[?]** (glass opacity margins, blur, rim, sheet radius, the sheet's top gap) are provisional: Apple's iOS 26 design kit wasn't read; the one Apple number used is HIG Materials' 35% dimming layer, as a floor.

**Updated 2026-10-25 (Lesson 7, step 6), the critique fixes.** Every defect from the step 6 critique is fixed in the kit and carried to the screens, and the designer's decisions on the rest are signed where they apply: the finish time leads Result detail, editable values in Text 1, "Account" on the sign-in screens, Solar Linear for small UI glyphs, one Clear all filters, one locked-form treatment, Results receded behind the Log result sheet. Record: `concept/concept.md` → Step 6.

## Overview

**Creative North Star: "Podium"**

A graphite stand with one amber light on it. The ground is dark but never black, and it gets lighter in small, even steps from the tab bar up to the raised controls. Type and contrast carry the energy, not color: the screen title and the key numbers (finish time, date day) sit in a heavy display face, and everything else is a quiet text face in sentence case. The amber accent appears once or twice per screen, only where you can act or where you are.

The product is an iPhone-shaped app (390px wide) in Operate mode: athletes scan a calendar of races and pull up their own results as proof. So hierarchy beats decoration. On a race card the date and the place lead and the photo is a black-and-white band, not a poster. On a result row the finish time is the loudest thing. The proof line under it says where the result comes from ("Self-reported · via results.hyrox.com"). It never stamps the result as verified.

What the screens refuse: aggressive "energy" red, pure black with one hot accent, one heavy condensed face for everything, no radius at all, per-format colors, success-green on results, and the artifact pages' values (`#0b0c0e`, the `#ff4d2e` family).

**Key Characteristics:**
- Dark with depth: five background levels between L* 4.99 and 19.67, all near-neutral (C* ≤ 3.87).
- One scarce accent, sodium amber `#F5B649`: the primary action and the current tab, and nothing else.
- Two faces: Schibsted Grotesk 800 for the title and key numbers, Hanken Grotesk 400/600 for everything else.
- Small radii: 4px inside, 6px outside in content. Bar chrome is native: the floating tab bar is a capsule, controls inside bars are concentric capsules (C7), the Filters sheet takes the sheet radius (38px [?]), and Profile initials are the one circle.
- Flat content, glass chrome: the tab bar, the controls bar, the top bar, the action bar and the Filters sheet are translucent graphite with blur (C1). Cards never are. Shadows belong to what floats: the sheet and the tab bar.
- Neutral metadata: format chips, filter chips (gray capsules), map pins, the saved confirmation and every pressed state stay gray.
- Black-and-white photos, 3:1: inset in the race card, and at full content width on top of Race detail (the same band).
- Solar Bold icons, drawn as CSS masks in the color of their text; the small UI glyphs (back, chevrons, disclosure, the search magnifier) are Solar Linear, a designer exception (step 6, 2026-10-25: iOS thins its symbols at small sizes).

## Colors

A graphite ramp, two text grays, one amber, and a soft coral for errors only.

### Primary
- **Sodium Amber** (`#F5B649`, `--accent-fill`, `--accent-ink`; primitive `--amber-78`): `--accent-fill` is the fill of the screen's one primary button (Log result in the Results list header; Change filters on Race browse `-empty`; Try again on both `-error` pages) and `--accent-ink` the icon and label of the current tab and the bar action (Log result, Save, and Apply in the Filters sheet, whose accessible name is "Apply filters") (two roles on one primitive since Lesson 8: in a light appearance amber text needs a darker amber than the fill). On-accent text `#131518` is 10.16:1 on it. The current tab label is 10.51:1 on the tab bar.
- **Amber, hover** (`#FFC46A`, `--accent-hover`): the primary button under the pointer. Never at rest.
- **Amber ink, hover** (`#FFC46A`, `--accent-ink-hover`): the bar action (Save, Log result) under the pointer. Split from `--accent-hover` in Lesson 8 step 5: the same value in dark, apart in light.
- **On Accent** (`#131518`, `--on-accent-fill`): text and icons on the amber fill. The same primitive as `--page`, `--graphite-7`.

### Neutral
- **Tab-bar Black** (`#0F1114`, `--frame`; primitive `--graphite-5`, L* 4.99): the void behind an open sheet. The tab bar glass (`--glass-bar`) and the water on the static map (`--map-water`) are built on the same primitive.
- **Graphite Ground** (`#131518`, `--page`, L* 6.69): the page, the sticky controls bar, the fields inside the Filters sheet, an unchecked checkbox.
- **Graphite Surface** (`#1D2024`, `--surface`, L* 12.10): race cards, result rows, the search field, the saved confirmation, the Filters sheet, land on the map.
- **Graphite Raised** (`#272B30`, `--raised`, L* 17.33): the secondary button, the format chip, the date tile, the List/Map track, map pin labels, skeleton bars.
- **Graphite Selected** (`#2C3035`, `--selected`; primitive `--graphite-20`, L* 19.67): a control that is on: the selected List/Map segment, Filters while its sheet is open. Never a hover or a press (those are the state roles, Component states below), never a card. It was `--pressed` until Lesson 9 step 3. The same primitive is `--group` (a group of rows one level above its container: the Filters sheet's rows, the linked race on Log result) and `--map-lines` (the coastlines and borders on the map).
- **Hairline** (`#31363C`, `--hairline`): dividers only (above the sheet footer, before "Newest first", between Profile rows). Never a fill. Bars use the glass rim instead (step 3b).
- **Field Line** (`#686E75`, `--boundary`): the 1px boundary of inputs, the selected segment's outline, the map frame. 3:1 against `--page` and `--surface`.
- **Chalk** (`#F4F5F6`, `--text-primary`): titles, race names, finish times, date days, body text, links, the dot on a map pin, a checked checkbox. The focus ring has its own role, `--focus` (Component states). 16.76:1 on `--page`.
- **Ash** (`#A3A9B0`, `--text-secondary`): meta (date month and year, location, counts, proof line), placeholder text, inactive tabs, sheet labels, the active filter chip's remove mark. 6.90:1 on `--surface`.
- **Chip Text** (`#BFC4CA`, `--chip-text`): the format chip's label. 8.11:1 on `--raised`.

### Glass (C1, step 3b)
- **Tab-bar glass** (`--glass-bar`): `--graphite-5` at 85% (`--alpha-85`) with a 20px blur [?] and a faint Chalk rim at 8% [?]. The floating tab bar and the sticky action bar on Race detail and Result detail, a shade darker than the page so they separate.
- **Ground glass** (`--glass-ground`): `--page` at 85% with the same blur. Bars that sit on the page (the controls bar, the top bar, the status-bar edge): at rest they match the page; they show only when content runs under them, as a scroll edge effect.
- **Sheet glass** (`--glass-sheet`): `--raised` at 90% with the blur, over the scrim (C4: the raised level).
- **How the opacities were set:** the build composites each glass over the worst case behind it (Text 1, the brightest thing that can scroll under; for the sheet, Text 1 under the scrim), without counting on the blur, and every text pair on it must pass AA. The lowest passing opacities are 81% (tab bar), 82% (ground), 87% (sheet); the values carry a margin. All are above HIG's 35% dimming layer.
- **Reduce Transparency:** every glass turns into the solid level it's tinted from.

### States
- **Soft Coral** (`#EE8B84`, `--error`): the one error icon before an error heading, the field error's footnote and its small icon (it replaced the invalid ring in Lesson 9 step 3), and the text of a destructive alert action, Sign out (`--invalid` and `--destructive` until Lesson 8, merged into `--error`). Not the banned aggressive red.
- **Coral Wash** (`#3A2F31`, `--error-surface`): the error status surface (defined; not shown on these two screens).
- **Scrim** (`rgba(0, 0, 0, 0.6)`, `--scrim`): behind the open Filters sheet.

`--success` and `--success-bg` exist in `concept/specimens.css` for the stand's specimen only. No product screen uses them.

### Light theme (stress test, Lesson 8 step 5, 2026-10-30): a proof, not a feature
Onrace is dark-only (C5). To prove the roles hold a second appearance, `design-system/tokens/tokens.css` has a `:root[data-theme="light"]` block that overrides semantic roles only, on `?theme=light`. It follows iOS light: the page `--graphite-96`, white surfaces and rows, `--graphite-93` raised and `--graphite-89` pressed fills, secondary text `--graphite-39`. Podium stays: the amber fill is the same `#F5B649` with dark text; the ink is `--amber-40` (`#875206`), darker and about 8° warmer, so amber text holds AA on light bars and passes rule 3b without the override; the coral darkens to `--coral-40` (`#A33A32`); photos stay black and white; chips stay neutral. Glass is light and translucent (90–92%), checked over black, the darkest thing that can scroll under it. **Decided (designer, 2026-10-30):** the product stays dark-only. Light stays only as proof of the semantic layer: it isn't offered to users and won't be polished. The viewer's Light / Dark control stays for the course, and the build keeps checking light (contrast, glass, color rules 1 and 2, the 3b report), so a component that reads a color primitive is caught (`concept/concept.md` → The light theme stays a proof, not a feature). Every state in both themes: `ui/review-theme.html`.

### Named Rules
**The Two Lights Rule.** The amber appears at most twice on a screen: the current tab, plus the one primary action if the screen has one. In a split view it counts per pane (designer, 2026-11-18): the list's bar action and the detail pane's own primary (its action bar's button, or its Try again) are each their pane's one primary. Race browse at rest has only the tab. Log result has no tab bar and no other amber, so its Save, in the top bar, is the screen's one primary and takes amber text, like a native bar button. Every other active state stays neutral: the active filter chip is a gray capsule, the selected segment is `--selected`, a checked checkbox is `--text-primary` (Text 1, C4). The keyboard focus ring is amber (`--focus`, since 2026-11-07): it marks where you are (Color rule 1) and shows only while a keyboard moves focus, so it is transient and doesn't count toward the two.

**The Stated, Not Stamped Rule.** No green, no check icon and no "verified" mark on any result or anywhere on Results list. The saved confirmation is `--surface` with a gray save glyph.

**The Depth of Dark Rule.** Every background level has L* between 4.5 and 20 and C* ≤ 6, and each level is at least 1.5 L* above the one below it. `#000` and `#0B0C0E` are out.

## Typography

**Display Font:** Schibsted Grotesk 800 (fallback Hanken Grotesk, sans-serif)
**Body Font:** Hanken Grotesk 400 and 600 (fallback sans-serif)

**Character:** A bold, tight display grotesque for the three things worth shouting (the screen title, the finish time, the date day) against a clean, technical text grotesque for everything else. Each page loads the fonts from its `<head>` (preconnect plus the Google Fonts stylesheet), not from CSS.

### Hierarchy
- **Title** (Schibsted 800, 34px = HIG Large Title, line-height 1, -0.03em): the screen's `h1` ("Discover", "Results").
- **Finish time** (Schibsted 800, 32px, line-height 1, -0.03em): the finish time on a result row. Proportional figures, `--text-primary`, never the accent.
- **Finish time, leading** (Schibsted 800, 56px, `--size-time-hero`): the finish time on Result detail, the largest thing on that screen (designer, step 6, 2026-10-25; attribute a). The race name above it steps down to Item.
- **Date day** (Schibsted 800, 30px, line-height 1, -0.03em): the day on a race card's date tile, its own `span.day` since the markup pass (2026-10-23; it was the tile's `::first-line`).
- **Item** (Hanken 600, 17px, line-height 1.2): race names on cards and rows, empty and error headings, the sheet's heading.
- **Body** (Hanken 400, 15px, line-height 1.45): base text, the search field, sheet checkbox labels and fields.
- **Button** (Hanken 600, 15px, line-height 1): primary and secondary buttons. Bar text buttons (back, Cancel, Save, the bar action) and alert buttons are 17px, HIG Body (step 6, 2026-10-25).
- **Meta** (Hanken 400, 15px = HIG Subheadline, line-height 1.45): location, counts ("**7** upcoming races", the number in 600), the sort label, result dates, state body text, the tertiary "Clear all filters". The List/Map segments and the sort value use 15px at 600. Meta shares body's size and stays apart from it by color (`--text-secondary`).
- **Proof** (Hanken 400, 13px, line-height 1.45): the proof line; the month and year under the date day (line-height 1.2 there).
- **Label** (Hanken 600, 11px, 0.07em, UPPERCASE by CSS only): format chips. (Active filter chips are 13px / 600 in sentence case, since 2026-10-22.) The markup keeps the format's own name ("Half marathon").
- **Tab label** (Hanken 600, 11px, line-height 1.45, sentence case): tab labels and map pin labels.

There is no 700. `strong` and `b` render at 600, because Hanken loads only 400 and 600.

The sizes above are the HIG mapping (C3, approved 2026-10-18, applied in step 3b): the title went 38 → 34 and meta 14 → 15; finish time (32px) and date day (30px) stay as display figures (attribute a). They're the sizes at the default text size: every size is a number of type units (`--type-unit`, 1rem ÷ 16 in browsers, 1rem ÷ 17 on iOS, where the root follows Dynamic Type), so text grows with the system setting (G28). The 68px date column grows with it. At 200% (the top of the range) every screen still fits 390 wide: the finish time wraps under a result's name, List/Map drops under Filters, a date pill under its label, and Result detail's leading time stops at `--size-time-hero-cap` (24cqi: a share of the result's own column, 22vw of the window until Lesson 10 step 6); `scripts/check_overflow.mjs` checks every state at 200% (step 7).

### Named Rules
**The Three Shouts Rule.** The display face is used for the screen title, the finish time and the date day, and nowhere else. Race names, chips, buttons, tabs and meta are the text face.

**The Name Stays Rule.** Uppercase is `text-transform` only. The format name in the markup never changes.

## Layout

- **Screen:** 390px wide (`--screen-w`), one column, scrolling inside `.phone-screen`. Content runs under the floating tab bar; 72px of bottom padding (bar + gap + safe area) lets the last item scroll clear of it.
- **The phone screen** (`.phone-screen`, `components/screen.css`; a frame, not a component): the screen's one scroll area, full height, one column; under a tab bar it pads its end by the bar's clearance (`--tabbar-clear`), a drill-down stacks its top bar and main and lets the page stop at the action bar. A screen with nothing to focus (a loading state) takes the focus itself, so the keyboard can scroll it, and its ring sits inside its edge (`outline-offset` the ring's width inward), since outside it would be cut by the screen.
- **List area and map area** (`.list-area`, `.map-area`; designer, 2026-11-10): the 16px side gutter of a list of cards or rows (Race browse's List view, Results list) and of the map's panel (Race browse's Map view). The layout is on these classes; the ids `#list-view`, `#map-view` and `#log-form` stay for the page scripts only. A form in a sheet (`.sheet-form`, Log result) has its own top and bottom room under the sheet's bar.
- **Visually hidden** (`.visually-hidden`): words a screen reader hears that nothing shows: a search field's label, a loading status ("Loading saved races…"), a busy button's label; clipped to nothing (`--hidden-size`), never `display: none`.
- **Gutter:** 16px (`--space-4`) on every side of the content.
- **Header:** `8px 16px 4px` below the top safe area, gap 12px. A top bar floats over it on every tab screen (44px, transparent and empty at rest, see Navigation); on Results list it carries Log result at its trailing edge, level with the title.
- **Controls (Race browse):** sticky below the top safe area on ground glass, padding `12px 16px`, the glass rim under it. The List/Map track (a capsule, equal segments) sits at the row's end at its full size and never shrinks; the Filters button takes the remaining width and shrinks down to its label, never below it. The bar is never wider than the screen (its grid column is `minmax(0, 1fr)`). Active filter chips scroll in one row, 12px apart, which fades out over its last 24px; chips never shrink or truncate, only the scroll edge cuts them. "Clear all filters" is pinned 12px after the row, always whole. Checked at 390 and 320 wide with 0–5 filters by `scripts/check_overflow.mjs` (2026-10-24).
- **Count row:** padding `12px 16px`, count on the left, sort control (Race browse) or nothing (Results list) on the right.
- **Lists:** cards and rows stacked with a 12px gap.
- **Race card:** an 8px inset; the photo band (3:1, 114px tall at 342px); below it a grid of a 68px date column and the text column, 12px apart. 216px tall.
- **First screen (step 3b):** in the viewer (757px), 2 full race cards clear of the tab bar with 1.7px to spare, and part of a third showing through the glass (2 full + 29% on screen); with two filters on, 1 full + 75% clear. At 390×844: 2 full + 35% clear, 2 full + 10% with two filters on.
- **Tab bar:** floats 16px in from the sides and 8px above the bottom safe area; a 64px glass capsule, three equal columns, 44px targets. Its labels stop growing at `--size-tab-max` (13px [?]; designer, 2026-11-08), so at 200% text each tab stays inside the 64px bar and its focus ring isn't cut by the screen's bottom edge: iOS tab bar labels don't grow with text size.
- **Filters sheet:** slides up over a scrim and rests at the large detent only (the full height less the top safe area and a 12px gap [?]), with a sticky footer (Cancel and Apply filters, 12px apart) above a hairline.
- **Map view:** a frame that fills the space below the controls, with 16px gutters. Pins sit on each race's real latitude and longitude; labels that would collide move above or below on a leader line.
- **Targets:** 44px minimum (`--target`). The 32px filter chips and the tertiary link extend to 44px with an invisible tap area.
- **Running text:** 65ch maximum (`--measure`).

Spacing scale: 4, 8, 12, 16, 20, 24, 32, 48, 64.

## Width (Lesson 10)

Onrace is drawn for the phone; a wider window adds panes, never more card columns (designer, 2026-11-15). The decisions and their reasons per screen are in `responsive/width-audit.md`; the values are primitives in `design-system/tokens/tokens.css`. The shell reads the breakpoint (step 3); the components read only their own width (step 4).

- **One breakpoint, `--bp-desktop`** (71.75rem, 1148px at the default text size; Lesson 10 step 7, designer, 2026-11-20): set by the web app's own behavior, not by a device. It is where Race browse's floating list card and race card fit beside the map at its narrowest: `--float-gap` + `--pane-w` + `--float-gap` + `--pane-w` + `--float-gap` + `--map-min` (16 + 390 + 16 + 390 + 16 + 320). So a 1280 or 1366 laptop window gets the desktop (at 1280 it got a phone's column and a bottom tab bar until step 7), and so does an iPad in landscape at 1180 (HIG Layout: "Determine layout based on size classes, not device type"). From it: the web app's top bar on every page, pushed screens included; Race browse the full-bleed map with floating cards; Results list the centred container with the result card; Race detail and Result detail opened in those homes (`design-system/tokens/desktop.js`); form sheets over the dimmed screen they came from. Below it every width is the phone's, a tablet included: the screen fills the window, its column stops at `--container-max` and centres by `max-width` alone, with no query, and running text stops at `--measure` (65ch) inside it.
- **A deliberate deviation from the lesson's two breakpoints:** the lesson asks for exactly two, and also says that a breakpoint which changes nothing is redundant. Since the tablet became the phone's (2026-11-19) the tablet breakpoint, `--bp-tablet` (48.8125rem, 781px, retired 2026-11-20), changed nothing but caps that `max-width` does at any width, and a Filters form sheet that disagreed with Log result's phone sheet. By the lesson's own rule it was redundant, so it went: one breakpoint, where the layout really changes (`concept/concept.md` → Lesson 10 step 7).

- **Why panes and not a card grid:** HIG Split views: "selecting an item in the view's primary pane displays the item's contents in the secondary pane", and "Prefer using a split view in a regular — not a compact — environment." Beside a phone-width list, the room is worth more as the map or the race than as a second column of cards (audit → What the verdicts add up to). A deliberate deviation from the lesson's card grid. Two tokens counted the panes until step 7, `--col-count-tablet` and `--col-count-desktop`; they were retired unread (2026-11-20).
- **A pane** (`--pane-w`, 24.375rem): 390px at the default text size, the width every screen is drawn at, so the list in a split view is the list on the phone. Panes meet at the thin divider (`--grid-gap`, one `--border`): HIG Split views, "Prefer the thin divider style."
- **Breakpoint 1, tablet, until step 7** (`--bp-tablet`, 48.8125rem, 781px, retired 2026-11-20; the record of what it was): where a second pane fits beside a phone-width list, two panes and a divider. The audit's rows that change there: Race browse (list and map side by side, the List / Map switch gone; a chosen race's detail in the map's place, with a way back to the map), Results list (list and Result detail side by side, "No result selected" until one is chosen), Race detail and Result detail (they become those panes), and every top-level screen's tab bar, which moves to the top with icons beside labels (HIG Tab bars, iPadOS: "The system displays a tab bar near the top of the screen"; "in regular views, the icons and labels appear side by side"). Sheets present as form sheets (HIG Sheets: "Prefer using the page or form sheet presentation styles in an iPadOS app").
- **Breakpoint 2, desktop, until step 7** (`--bp-desktop` was 83.9375rem, 1343px, and 88.3125rem, 1413px, until the designer's revision of 2026-11-15; the record of what it was): where the sidebar and three panes fit, with only the list and the detail at a phone's width and the map flexible: it was the sidebar (`--sidebar-w`, retired 2026-11-20) + 2 × `--pane-w` + the map at its narrowest (`--map-min`, 20rem [?], the narrowest screen the map is checked at, 320) + three dividers. With three fixed panes it was 1413, which left 13–14-inch laptops on the tablet form; at 1343 a 1440-wide window (a 13-inch MacBook Air's default, a 1440 screen) and a 1366 one reach it, a 1280-wide one (a 1920 screen at 150%) still doesn't. The audit rows that change there: Race browse (list, detail and map side by side, so the map stays while races are compared) and navigation, a macOS sidebar in place of the tab bar (designer, 2026-11-15; HIG Layout: "Consider taking advantage of larger spaces to switch from a tab bar to a sidebar"; HIG Sidebars: a sidebar "lets people navigate between areas of your app" and "requires a large amount of vertical and horizontal space"). One consequence to know: an iPad Pro 13-inch in landscape, full screen, is 1376 wide, above 1343, so it gets the sidebar: HIG Layout decides by space ("Determine layout based on size classes, not device type"), and that window has the room. Every other iPad, and the 13-inch in portrait, stays on the tab bar at the top.
- **Every other screen** (Log result, Race picker, Sign in / Sign up, Reset password, New password, Profile) changes at neither point: a sheet stays a sheet, a column stops growing at `--container-max` (42rem [?], UIKit's readable width) and centres. Since step 4 (2026-11-17) every single-column screen does so (from `--bp-tablet` until it was retired in step 7; at every width since, by `max-width` alone): the drill-downs (Race detail, Result detail, Race picker) and the sign-in screens fill the window, their column stops at `--container-max` and centres, and their bars keep the window's width with their buttons at the column's edges. Log result is a sheet and kept the phone's width until the form sheets came (step 6, below).
- **The wide layout** (layout pass, designer brief, 2026-11-18; the record: the tablet and the sidebar it describes were replaced on 2026-11-19): one spec for every screen from `--bp-tablet` (retired in step 7), applied once in the split view (`split-view.css`), the tab bar / sidebar (`tab-bar.css`) and the screen layout (`screen.css`), never in a screen. Modelled on Apple's own iPad apps, Maps for a list beside a map and Mail for a list beside a detail, and on HIG Layout, Split views and Sidebars.
  - **Panes meet edge to edge at the thin divider** (HIG Split views: "Prefer the thin divider style. The thin divider measures one point"): `--grid-gap`, one `--border` of `--hairline`. No outer margin round the panes and no gutter between them: the window's edge is a pane's edge, as in Mail and Maps.
  - **The sidebar is on the same grid** (HIG Sidebars: a sidebar "appears on the leading side of a view and lets people navigate between areas of your app"): from `--bp-desktop` it was a column `--sidebar-w` wide (retired 2026-11-20), the window's full height, edge to edge, meeting the first pane at the same thin divider. One grid for the sidebar and the panes; until this pass it floated, inset 8px with 20px corners, and touched the list pane on one side only.
  - **The tab bar on a tablet** (HIG Tab bars, iPadOS: "The system displays a tab bar near the top of the screen"): a capsule centred in its own row at the top, `--tabbar-gap` below the top safe area. Content clears it by starting below that row; nothing scrolls under it.
  - **One top line:** every pane's top edge is the same line: under the tablet's tab bar row, or the window's top (under the top safe area) beside the sidebar. A pane's first content (the large title; the sidebar's first row) starts `--pane-top` (16px) below it. A pane that is a surface (the map, the detail's photo band) starts on the edge itself.
  - **Gutters:** a pane's content keeps the phone's gutter, `--space-4`, from the pane's own edges, so the list in its pane is the list on the phone. A detail wider than `--container-max` keeps a single-column screen's column, centred in its pane; nothing stretches past `--container-max`.
  - **Height:** every pane fills its height, from the top line to the window's bottom (under the bottom safe area). The list scrolls with the screen; the panes beside it stay put at the screen's height and scroll on their own (the detail) or not at all (the map).
  - **The map** fills its pane edge to edge, no frame of its own: the pane's divider is its edge, as in Maps. It frames the area that holds the races, the pins' box widened so the continents that hold them show whole (`--map-fit-fw`, `--map-fit-fh`, `--map-fit-cx`, `--map-fit-cy` in `map-data.css`, from `scripts/concept/build_map.py`), scaled to fit at the pane's own shape; the rest of the pane is more map, never the phone's crop stretched. While the races load it is the loading pulse (the skeleton's `--raised`, breathing), not a finished map. On a phone the map keeps the crop it always had (`--map-phone-fw`, `--map-phone-cx`, `--map-phone-cy`).
  - **No empty pane without a reason:** Race browse on a desktop is two panes, the list and a wide map, until a race is chosen; choosing one opens the detail pane between them (Maps' place card beside the map). Results list keeps "No result selected", having no map to fill the space; a list with nothing to choose (empty, failed) is one column, centred, with no pane asking for a choice; while the list loads, the pane beside it waits without words.
  - **Each pane its own bar** (HIG Split views): a pushed screen's bar keeps its back button, title and action over the list pane; over the detail it is that pane's empty bar.
  - **Sheets** are form sheets over the window (below).
- **A new direction: the tablet is the phone's, the desktop is a web app** (designer, 2026-11-19; references: Strava Maps and Komoot, a routes list and a route's detail as floating cards over a full-bleed map). Built on Race browse first; the other screens wait. It replaces, for Race browse and the navigation, the wide layout above (the tablet's tab bar row, the sidebar, Race browse's panes).
  - **Tablet** (below `--bp-desktop`; from `--bp-tablet` until it was retired in step 7): behaves like the phone, navigation included. The tab bar stays at the bottom (a phone's width, centred), the List / Map switch stays, the list's column stops at `--container-max` and centres so the cards don't stretch, and the Map view fills the screen's width edge to edge, framed to the races. No split view on a tablet, on any screen (Results list too since the follow-ups of 2026-11-19: one column, capped). **The tablet breakpoint then only capped the column:** a deliberate deviation from the width audit's decisions of 2026-11-15 (list and map side by side, the tab bar at the top). Since step 7 there is no tablet breakpoint: the caps are `max-width` alone, and the tablet's Map view is the phone's.
  - **Desktop** (from `--bp-desktop`): a web app, not macOS, a deliberate break from the macOS sidebar. The navigation is a top horizontal bar, `--topnav-h` tall, the bars' glass with a hairline under it: Onrace's wordmark (a link home), Discover, Results and Profile, icon beside label, and **Log result**, the app's one primary action, in the amber fill at the trailing edge (on Results list it takes the place of the large title's own; a state's own primary steps it down to plain text).
  - **The map is interactive (Lesson 11, 2026-12-07; designer):** on a phone, a tablet and a desktop the map is MapLibre GL over OpenFreeMap's vector tiles (Interactive map, below): it pans and zooms by touch, mouse, wheel and keyboard, fits the filtered races with a margin when it loads (in the room the cards leave on a desktop), and a chosen race brings the map to it. This ends the static-map deviation (until then: no pan or zoom, the map framed to the races at each shape). The static map stays as the fallback, framed as before, when WebGL or the tiles aren't there.
  - **The Map view on a phone and a tablet is full bleed** (designer, 2026-12-14, as Apple Maps; the desktop's look brought down): the map fills the screen edge to edge under the controls bar and runs on behind the floating tab bar, with no frame, corner or border; the count ("7 races") is a small glass label over the map's top left (`--glass-bar`, `--radius-capsule`), not a line above a box; Zoom in and Zoom out at the right edge, clear of the tab bar; the credit just above the tab bar. On a tablet the map takes the window's width while the title, the search and the controls stay on the List view's column (`--container-max`). The static fallback lies full bleed too. Built in `static-map.css` (the Map view's layout, through `:where()` so the desktop's cards still win) and `interactive-map.css` (the credit). **Revised 2026-12-15 (bars over content, below), and 2026-12-16 (the Map view rework, below): the count label is gone.**
  - **Bars over content** (designer, 2026-12-15; HIG [Layout](https://developer.apple.com/design/human-interface-guidelines/layout): "Extend content to fill the screen… controls and navigation components like sidebars and tab bars appear on top of content rather than on the same plane", and "instead of a background, use a scroll edge effect"; iOS 26 [Liquid Glass](https://developer.apple.com/documentation/technologyoverviews/liquid-glass): tab bars and toolbars float over content). The Map view's map runs edge to edge under everything: the status bar, the header, the floating tab bar and the home indicator. There is no opaque band, no divider and no straight edge where it starts or ends; the screen's own corners are its corners. The header was one floating glass panel over it (the large title, the search, Filters, List/Map, drawn by `main::before`) and the count a glass label below it, until the Map view rework of 2026-12-16 (below). Zoom in and Zoom out are rounded glass over the map, just above the tab bar. The live map's fit allows for each of them (`interactive-map.js` `covers()`: everything that floats over the map, in its top half or its bottom half). The static fallback, which can't pan, draws its picture below the controls (`.map-area` a subgrid), so no pin can lie under glass at any text size; the sea's ground runs on above it. On every screen, the status bar's scroll edge effect (`screen.css`, `body::before`) is the glass's blur fading out over the inset's lower half, not a band with a hard edge. In the viewer, a phone or tablet page fills the device's screen, clipped to its corners; the status bar and the home indicator lie over it, transparent. The page gets the device's insets as `--safe-top` and `--safe-bottom` (`:root[data-device]`, set by `theme.js` from the frame; `--safe-top-phone` 47, `--safe-bottom-phone` 34, `--safe-top-tablet` 24, `--safe-bottom-tablet` 20), as `env()` gives them on the device.
  - **The Map view rework** (designer, 2026-12-16, as Apple Maps): no big card over the map. The large title **collapses into the top bar** as soon as the Map view shows (the bar's collapsed state: glass, the small title "Discover"; nothing scrolls in a Map view, so it starts collapsed; the h1 stays for assistive tech, clipped as `.visually-hidden` clips). Under the bar **each control floats on its own glass capsule**, with the map between them: the search, Filters, List/Map, each active chip and Clear all filters (`--glass-bar`, its rim, `--float-shadow`, `--radius-capsule`; hover and pressed the bar's own levels, `--bar-hover`, `--bar-pressed`; the selected segment `--bar-pressed`; Filters open `--selected`), on the List view's column on a tablet; a drag in the gaps between them moves the map. **No count over the map:** "7 races" is the List view's line; in the Map view its live region stays, visually hidden, so a filter change is still announced. **The credit behind an "i"** (`.map-info`, a 44pt glass disc at the map's lower left above the tab bar, Solar's info-circle Linear, `--icon-info`; named "Map data credits", `aria-expanded`): a tap opens OpenFreeMap's credit above it, on glass; the "i" again, Escape or a tap on the map closes it, as MapLibre's compact attribution and Apple Maps keep the map clear (the credit is still one tap away, in OpenFreeMap's wording). On a desktop the "i" isn't drawn and the credit stays in the corner. **Framing on the region with the most races:** on load the live map fits the races of the region that holds the most of them (races chained within 2000 km (designer confirmed, 2026-12-16) are one region, so an ocean parts them; on a tie the one with the soonest race), not every race: at a phone's width the whole world was two clusters and no name; one region shows its races by name, the rest a pinch away. A desktop's map, beside the list card, still fits every race. **Named pins and count capsules:** a race is its pin with its name (the city) over a leader and a dot; races too close to tell apart are a **count capsule**, the number alone in a `--raised` capsule ringed in water and centred on them ("2"; its name "2 races, zoom in"), no longer a pin saying "2 races" on a leader, which read as one race's place. A desktop opened with `?view=map` shows none of this (`split-view.css` undoes it: the list and the map show at once).
  - **Race browse on a desktop:** the map fills the whole screen under the top bar, edge to edge, no panes and no frames, framed to the area with the races in the room the cards leave (the map is moved right by half of what the cards cover, `split-view.css`). Over it, floating cards (the page's ground, the float shadow, `--radius-float` corners, `--float-gap` from the window's edges and from each other): the **list card** on the left (the large title, search, the count and Sort, the race list scrolling inside the card) and, once a race is chosen, the **race card** beside it (the race's own page, as Split view brings it: the photo, the title, the format chip as on the list card (its facts then drop their Sport type row), date and location, about, the official website, and Register with its caption as the card's primary, spanning the card's content at the primary's height with a content button's corners (`--radius-2`, C7: a button in content; the phone's sticky bar keeps its capsule), the caption under it on the same edges, balanced; Close, Solar's Linear close glyph from the icon set (`--icon-close-linear`, `--icon-m`; C2) on a 30px glass disc (`--close-disc`: the bars' glass, its rim and the float shadow, legible over any photo) `--space-2` inside the photo's corner, in a 44pt target, hover and pressed filling the disc as the bars' glass does, the focus ring on the disc's edge, named "Close"; Escape closes the card too and returns the focus to the chosen card in the list (2026-12-14; until then a bold close-circle on faint glass read as a grey dot)). The list stays, the chosen card is Selected and its pin is Selected too (the `--selected` fill, a `--text-secondary` edge); choosing another race swaps the race card; Close and Back clear it. The Filters button and the active filter chips float over the map to the right of the cards; the filters open in a card under them (`.sheet--popover`), Clear all and Done in place of Cancel and Apply, the screen not dimmed. Zoom in and Zoom out at the window's right edge, under the top bar; the map takes the pointer (drag, the wheel and a trackpad's two-finger scroll or pinch, double-click, a click on a marker; 2026-12-14: until then the screen lay over the map, a layer below its own ground, and only the keyboard reached it). The races are framed in what the list card, the race card and the Filters capsule leave open; a race chosen on load is not recentred, so no race goes under the race card.
  - **States on a desktop:** loading is the skeleton in the list card and the map's pulse; empty and error sit inside the list card, the map beside them the map without pins; a race that fails to load shows its error inside the race card. The map stays.
  - **Seen in the docs:** the Tab bar at Tablet: at the bottom, as on a phone, and Desktop: a top bar; Split view's Race browse at Tablet, 820: the phone's list, its column capped; Desktop, 1440: the list card and the race card over the map; Desktop, nothing chosen: the list card over the map.
- **Results list on a desktop** (designer, 2026-11-20; references: Strava's activity feed, a card with the title, a row of stats and a big photo, and Komoot, a list with thumbnails and the detail as a card with its photo on top and its actions at the bottom). Under the top bar, a centred container at `--container-max-wide` (75rem, 1200px [?]) in place of panes stretched across the window: the list on the left, its rows with a photo thumbnail (`--thumb-w`, 64px [?]), and the result as a card on the right at the screen's height, filling its column. The card: the race's photo band on top (3:1, the Podium treatment), the race name, a stats row (the finish time the biggest figure, then the race date and the sport type), the official result link with Copy link, the proof line and its note, and the actions at its foot, sized to their text, the caption beside them. "No result selected" is the card's empty state. **Photos:** a result linked to a catalog race takes that race's photo (Berlin Marathon, HYROX London, DEKA STRONG Chicago, Spartan Race Beast — Killington); a result entered by hand takes its format's (Valencia Half Marathon: the marathon photo, marathon-city-2); no grey placeholders. Phone and tablet unchanged (one column). The selected row is the quiet `--selected` fill alone, no edge: amber is keyboard focus only. **Buttons on a desktop** are sized to their text at the standard control height (`--target`), never stretched, everywhere (`primary-button.css`); the top bar's Log result is a normal button, the primary button's corners, not a pill; on a desktop a tab screen's collapsing title bar goes (the top bar names the tab).
- **The sign-in screens by width** (designer, 2026-11-20; references: Microsoft Copilot, Dribbble and Midday sign-in on a desktop, Pandora on a tablet): Sign in / Sign up, Reset password and New password are full pages at every width, no longer a form sheet over the app. **Tablet** (revised the same day, following iPad): the phone's page at the window's width, as every form on a tablet (Forms on a tablet below). **Desktop:** a split page. The form half on the left: the bar, then the screen's own content (intro, the mode switch, the grouped fields, the links, every state and step: errors, check your inbox, reset sent, the expired link, New password's errors) at `--form-w`, centred both ways. The photo half on the right: a race photo full height (`hyrox-sled-hall-1-tall`, a 4:5 crop, `visuals/README.md`) in the Podium treatment (`--photo-filter`), the Onrace wordmark over a scrim at its top in `--on-photo` (white in both themes, as the photo stays dark in both); no new copy. Below a desktop, and at 200% text (the breakpoint is in rem), the photo half isn't drawn or loaded. Built once in `gate-layout.css`.
- **Forms on a tablet** (designer, 2026-11-20, following iPad): a form is never squeezed to a phone's width in the middle of the screen. On every form screen (Sign in / Sign up, Reset password, New password, Profile, Log result and the Race picker it pushes) the top bar spans the screen: back or Cancel at its leading edge, the action (Save) at its trailing edge, the title centred, as on a phone. The content (the intro, the grouped rows, field errors, links) takes the readable width, `--container-max`, centred, and the grouped rows fill it. Type stays the phone's: iPad gives more room, not bigger text. Log result is the phone's sheet at the window's width and Race picker the phone's page, no longer a form sheet on a tablet; Race picker's search lines up with its list. Built once: the column in `screen.css` (and `gate-layout.css`, which narrows to `--form-w` only on a desktop), the bar's full width in `screen.css` (the bar's buttons end at the column's edges on a desktop only), the sheet in `modal-sheet.css`, the discard action sheet in `action-sheet.css`. The desktop is unchanged: the sign-in split page keeps its narrow form, and Log result and Race picker stay form sheets. Every drill-down's top bar (Race detail, Result detail) spans a tablet's screen too, one rule for every bar. Review: `ui/review-forms.html`.
- **Form sheets** (Lesson 10 step 6, 2026-11-18; from `--bp-desktop` only since step 7, 2026-11-20): from `--bp-desktop` every sheet is a form sheet (HIG Sheets: "Prefer using the page or form sheet presentation styles in an iPadOS app"): `--form-sheet-w` wide (33.75rem, 540px [?], UIKit's form sheet on iPad), `--form-sheet-h` tall at most (38.75rem, 620px [?]), centred on the screen with all four corners at `--radius-sheet`, at least `--form-sheet-inset` from the window's edges, over the dimmed screen it came from. Below it a sheet is the phone's at the window's width, its form at `--container-max` (Filters too since step 7; it was a form sheet on a tablet until then, cutting its last sport type). Built once in `modal-sheet.css` for the three ways a sheet stands in the product: a sheet over its screen (`body > .sheet`: Add official result link, over its own dimmed Results list; Filters is a popover card on a desktop), a sheet that is the whole page (`body > .sheet > .phone-screen`: Log result), and a page that is a full-screen modal on a phone (`body.form-sheet`: Race picker), whose screen becomes the form sheet on its own ground. **The presenting screen** (step 7): Log result and Race picker are pages of their own, so the screen under them is drawn by `.sheet-presenter`, an inert iframe of Results list (Log result's home in `flows.md`), out of the focus order, loaded from `--bp-desktop` only by `design-system/tokens/desktop.js` and dimmed by the scrim, as the add sheet sits over its own dimmed list; until step 7 they floated on a black void. A sheet inside a specimen's phone frame isn't the body's child, so the docs keep it as a phone draws it, and show the form sheet in a frame as wide as a desktop.
- **The desktop on every page** (Lesson 10 step 7, 2026-11-20): the top bar is on every desktop page. A tab screen has it as its tab bar; a pushed screen (Race detail and Result detail on their own, their loading and error pages, Saved races) carries the same bar as `.bottom-nav--pushed`, which a phone doesn't draw (a pushed screen has no tab bar there), its section marked `aria-current="true"`. Race detail and Result detail have homes on a desktop: `race-detail.html?race=` opens Race browse with that race's card, `result-detail.html?result=` opens Results list with that result (`design-system/tokens/desktop.js`, reading `--bp-desktop`; the split view fetches the detail page, which runs no script, so its pane is never sent away). The only pages without it are the sign-in screens: on a desktop they are a split page, a task with its own way out (Cancel), as the references draw it.
- **What a media query can't do** (`design-system/tokens/desktop.js`, step 7): a page's desktop home, the presenting screen under a form sheet, and the Filters popover's modality (`aria-modal` true below a desktop, false on it, where the screen stays live round the card and Tab moves on to it). It reads `--bp-desktop` from the tokens, so no page writes a width of its own.
- **Photos' `sizes` from the tokens** (step 7): every `<picture>` names its slot (`data-slot`: the race card, the Saved races list card, Race detail's photo, a result's photo, a row's thumbnail, the sign-in photo half), and `scripts/build_sizes.py` writes its `sizes` from `--bp-desktop`, `--pane-w`, `--container-max`, `--container-max-wide` and the gutters; `scripts/check_kit.py` stops the build when a page's differs. Until step 7 a race card said `calc(100vw - 32px)` and loaded the 1026 file for a 342px slot.
- **Running text at a readable width** (step 7): inside the `--container-max` column (672px, UIKit's readable width for 17pt text) Onrace's 13–15px running text reached 84–116 characters a line on a tablet, so every running-text component (the group footer, the field error, the gate's intro, the about text, the form alert, the inbox lines, the notes) stops at `--measure` (65ch); rows and controls keep the column's 672.
- **They move with the text size:** both points and the pane are in rem, so with the browser's text size at 200% a pane is 780px and the breakpoint switches at 2296 (1148 at the default size): the desktop comes later rather than squeezing large text. Checked in headless Chrome with `Page.setFontSizes` 16 and 32 (2026-11-15). A root font-size the page sets itself doesn't move them (media queries read the browser's size, not the root's).
- **A media query can't read a token:** `@media (min-width: var(--bp-desktop))` never matches (checked). A component's `@media` repeats the value written in `tokens.css`, which stays its source, and `scripts/build_components.py` stops the build when a width query in `design-system/components/` isn't `min-width` with exactly `--bp-desktop`'s value (Lesson 10 step 3; `--bp-tablet`'s too until it was retired in step 7). Width queries live only in the component files; a pattern has no style of its own, so it adapts through its components.
- **The shell by width** (Lesson 10 step 3, 2026-11-15): on a tab screen (Race browse, Results list, Profile, the Tab screen pattern) the tab bar and the screen adapt; no screen's markup changed. Phone: the tab bar floats at the bottom, as before. The record of what it was until 2026-11-19 (the web app replaced it): from `--bp-tablet` (retired in step 7) the screen filled the window, the tab bar is a glass capsule at the top centre in its own row (iPad), and the screen's column stops at `--container-max` and centres, its large title header and the bar's action (Log result) with it. From `--bp-desktop` it was a glass sidebar on the left, `--sidebar-w` wide (retired; macOS; edge to edge with a divider since the layout pass, 2026-11-18, inset with rounded corners until then), and the screen's column centred beside it, so the large title header narrows to its pane and never runs under the sidebar. Until the panes come, a drill-down, a sheet and the sign-in screens keep the phone screen, centred. Seen in the viewer with Phone / Tablet / Desktop (390, 820, 1440).
- **Components adapt to their pane, not to more columns** (Lesson 10 step 4, 2026-11-17): no component reads the window. A component that has to change does it with a container query on its own width, below one width, `--stack-w` (18rem [?]: 288px at the default text size, a 320 screen less its gutters, so nothing stacks at the default size on any phone; 576px at 200% text, so a phone-width pane stacks and a tablet's column doesn't). So the race card, the result row, the large title header and the list area look the same in a phone-width pane on a 1440 window as on a phone, and a single-column screen stops at `--container-max` and centres. What stacks below it: a field row's label goes above its field (New password at 320 with 200% text read "ew password"), the race card's date tile goes above the name, the facts list's label goes above its value. The result row's meta line and the results row (Sort under the count) wrap at word ends; the top bar's title truncates between its buttons. A container query can't read var() either: `scripts/build_components.py` stops the build when a `@container` isn't `(width < 18rem)`, `--stack-w`'s number.
- **Seen at three widths in the docs:** the Race card, Result row and Large title header pages show each in a frame as wide as a phone, a tablet and a desktop window: "Phone, 390: a phone-width pane", "Tablet, 820: the column stops at 672 and centres", "Desktop, 1440: the same column, beside the sidebar".
- **Kept as they are (designer, 2026-11-17):** a full-screen iPad Pro 13-inch in landscape (1376 wide) is above `--bp-desktop`, so it gets the desktop (the macOS sidebar until 2026-11-19, the web app's top bar since; since step 7 every iPad in landscape from 1148 wide does too): HIG Layout decides by space, and that window has the room. At tablet width the small title that appears on scroll stays centred in the bar, under the tab bar's own row; it doesn't move to the leading edge.

## Elevation & Depth

Flat by default. Depth comes from tonal layering: the tab bar (`--graphite-5`) under the page (`--page`) under cards (`--surface`) under raised controls (`--raised`) under selected fills (`--selected`). Cards have no shadow and no border at rest, and none in any state: hover takes them one level up, a press two (Component states).

### Shadow Vocabulary
- **Float** (`box-shadow: 0 12px 32px -12px`, black at 60%, `--float-shadow`): what floats over content, the Filters sheet and (since step 3b) the floating tab bar. A scrim of black at 60% (`--scrim`) dims the page behind the sheet.

### Named Rules
**The Float Rule.** Only what floats casts a shadow: the sheet and the floating tab bar. Everything else is a tone step.

**The Glass Rule (C1, step 3b).** Bars and the sheet are glass (see Colors → Glass); content never is. A card, a row, a chip or a field stays a flat tone.

## Shapes

Slightly rounded in content, never sharp. Pills only in bar chrome (C7), on the phone and tablet; the desktop's top bar keeps Log result at `--radius-2`, a deliberate exception (Native iOS → C7).
- **4px** (`--radius-1`), inner shapes: the photo inside a card, the date tile, format chips, List/Map segments, skeleton bars, map pin labels.
- **6px** (`--radius-2`), outer shapes: cards, result rows, the Race detail photo (it sits on the page), buttons outside bars, the date pills, the Sign in segmented track, the saved confirmation, the map frame.
- **Bar chrome (step 3b; designer decision 2026-10-19, C7):** bar controls are all full capsules, iOS 26 style: radius = half the height. Since the Step 3 follow-ups (2026-11-06) every one of them takes the one full-capsule rule, `--radius-capsule` (999px, clamped by the browser to half the box's own height), so each stays a capsule at 200% text: the floating tab bar and its tabs' state fill, the search field, the Filters button, the List/Map track, the action bar's Register / Open button and the active filter chips. The three half-height radii (`--radius-tabbar`, `--radius-bar-control`, `--radius-filter-chip`) are retired. Content (cards, format chips, tiles, buttons outside bars) keeps 4/6px.
- **The segmented control (Lesson 9 step 3; designer, 2026-10-30):** a capsule everywhere, in a bar or in content, at any text size: the track and each segment take `--radius-capsule` (999px, clamped by the browser to half the box's own height), so the List/Map track stays a full capsule at 200% text (47px tall, 23.5px corners) and Sign in / Create account is a capsule too. The other bar capsules followed in the Step 3 follow-ups (above).
- **Sheet** (`--radius-sheet`, 38px [?]): the top corners of the Filters sheet and the Log result sheet, the native sheet radius (Race picker is a pushed screen with square corners since 2026-10-24); also the receded edge of Results behind the Log result sheet. Replaces the 12px they had until step 3b. `--radius-3` (12px) is now stand panels only. **At its own height** (`.sheet--fit`, 2026-11-06): the Add official result link sheet, one field with Cancel and Save, rests as tall as its content (at most the large detent), as iOS sizes a sheet to what it holds; its title names the field, so the field shows only its placeholder "https://…" (its label stays, visually hidden, as its name). **Spacing, every sheet** (designer, 2026-11-06; iOS inset grouped lists): 24px between the bar and the first group (`--sheet-content-top`), 32px between groups (`--sheet-group-gap`), every row 52px (`--grouped-row-min`, the 44pt target plus 8; a field or menu fills its row, a stacked field keeps 8px above and below, `--grouped-row-pad`; since 2026-11-07 the height of every grouped row, not only a sheet's: Form rows), and 32px below the last group plus the bottom safe area (`--sheet-content-bottom`). The last group drops its gap, so a short sheet has no empty band. **The sheet's bar (designer, 2026-11-07; text only since 2026-11-08; HIG Sheets):** Cancel on the leading edge, the confirming action (Save, Apply) on the trailing edge, text only, as a native sheet header, each an invisible 44pt target at least 44pt wide (`--sheet-bar-h`); Cancel in Text 1, the action in the amber ink (Color rule 1). Hover and pressed change only the text color: Cancel dims (`--text-hover`, `--text-pressed`), the action lightens under the pointer and dims pressed (`--accent-ink-hover`, `--accent-ink-pressed`). The bar is inset 12px from the top edge and 16px from the sides (`--sheet-bar-top`, `--sheet-bar-side`), so no button enters the 38px corner curve; the title is centred between the two and truncates rather than colliding. Disabled (Save waiting for its field) and busy (the spinner alone, Cancel locked) as before. Apple publishes no numbers for these, so all three values are provisional [?].
- **Confirm alert** (`--radius-alert`, 34px [?]): as iOS 26 alerts (G67, designer 2026-10-23), provisional like the sheet radius. Its last row of buttons follows the corners, so the inset focus ring and the hover fill do too (step 6).
- **Tab bar** (`--radius-capsule`, 32px at its 64px height): the floating capsule.
- **Circles:** the map pin dot, the busy spinner, and **Profile initials** (`--radius-circle`, 50%; `--radius-avatar` until 2026-10-30): the one exception to "no circles in content", because iOS avatars are circular (designer, 2026-10-19).
- **Borders** are drawn as 1px inset box-shadows (`--border`), so they never change a box's size.

## Motion

Decided 2026-11-21 (Lesson 11 step 1). Onrace moves only when the motion does a job, and the same tone as its words: plain, quiet, never celebrating. Motion is allowed only under these rules.

**Three jobs. No job, no animation.**
1. **A relationship between states:** where something came from and where it went. A sheet rises from the edge it belongs to, a card appears where it will stay, the title fades as the large header collapses into the bar.
2. **The status of a process:** something is still happening. The busy spinner turns, the skeletons pulse. These are the only loops.
3. **A response to an action:** the tap landed and something answered: the bar's Save enables, "Link copied" fades in. A hover or pressed fill is not animated: it changes at once, as iOS highlights a control at once (designer, Lesson 11 step 3).

Decoration, a welcome, a reward, drawing the eye to a number: none of these is a job.

**The tone, from `voice.md`.** Each kind of moment moves the way its words read.

| Moment | What `voice.md` asks of the words | Duration | Curve | Distance |
|---|---|---|---|---|
| A response (the bar's Save enabling, Link copied) | Button: the verb is the label; nothing extra | `--dur-fast`, 120ms (Link copied `--dur-base`) | `--ease-standard` | none: nothing moves. Hover and pressed: instant |
| An error | Error: what happened, why, what next; never blame, no Oops | `--dur-fast`, 120ms | `--ease-standard`, no spring | almost none: `--move-sm` (4px) at most, never a shake |
| A success | Success: state the fact; no celebration, the result is the confirmation | `--dur-base`, 200ms | `--ease-enter` | a small move: `--move-sm` (4px) |
| Loading | Loading: say nothing or name what's loading; no invented progress | `--loop-skeleton-pulse`, 1.6s; `--loop-spinner-turn`, 800ms | an even repeat: `--ease-standard` for the pulse, linear for the spinner | none |
| Something arriving (a sheet, a card, a message) | Principle 3: plain words; the look carries the energy | `--dur-slow`, 320ms onto the screen (a sheet, an action sheet, the desktop form sheet and filters card); `--dur-base`, 200ms inside a component (a detail in its pane, the fields of the other sign-in mode) | `--ease-enter` | the sheet's own height (`--move-own`) on a phone or a tablet; on a desktop a fade and `--move-md` (8px; the filters card `--move-sm`, under its button) |
| Something leaving | the same, and faster: what leaves doesn't linger | `--dur-base` for a sheet or an action sheet; `--dur-fast` for an alert or a note | `--ease-exit` | the way it came |
| A page: loading → content | Loading: say nothing; no invented progress | `--dur-base`, 200ms | `--ease-standard` | none: a crossfade in place (also List ↔ Map and Sort on Race browse) |
| A page: list → detail, phone and tablet | Principle 3 | `--dur-slow`, 320ms | `--ease-standard` | the iOS push: the detail its full width from the right (`--move-screen`), the list a third of the way left (`--move-screen-under`), dimmed to `--opacity-push-under`; back, the reverse |
| The map's camera (a chosen race, a cluster, a zoom step) | Principle 1: claim only what Onrace can know; nothing for show | `--dur-slow` to a race or a cluster, `--dur-base` a zoom step | `--ease-standard`, no bounce | the map's own: flyTo a race, fit to a cluster's races, one zoom level; under reduced motion it jumps |
| A dangerous action (the confirm alert) | Dangerous action: say what will happen; Cancel is the safe default | `--dur-base`, 200ms | `--ease-enter` | none: it fades in place, no scale |

**What moves.**
- **Only transform and opacity animate.** Nothing animates size, position by layout, color or a shadow. Where a state has a color (the large title bar's glass and rim once it collapses), the color sits on a layer that fades by opacity. Hover and pressed fills change at once (Lesson 11 step 3; until then they eased their color).
- **The focus ring appears instantly,** with no transition, on `:focus-visible` only: a keyboard user must see where they are at once.
- **No spring, no overshoot, no bounce.** Every curve stays between 0 and 1 (the build checks each one). This follows the platform: iOS's default springs are non-bouncy (SwiftUI's default animation is the smooth spring, bounce 0, critically damped), so the system's own motion settles without passing its mark. `--curve-smooth` is that spring from rest, fitted as a cubic within 1.4%; `--curve-decelerate` is the same spring arriving with speed.
- **Loops are status only.** The spinner's turn and the skeleton's pulse are the only animations that repeat, each on its own loop token (`--loop-spinner-turn`, `--loop-skeleton-pulse`); anything else that runs `infinite` stops the build.

**Reduced motion is required.** One global block in `design-system/tokens/tokens.css`: under `prefers-reduced-motion: reduce` every move (`--move-sm`, `--move-md`, `--move-own`, `--move-screen`, `--move-screen-under`) is 0, so nothing slides or scales; what would have moved out of sight dissolves in place instead, a short fade, as iOS's Reduce Motion does (designer, Lesson 11 follow-ups, 2026-12-07; until then every duration went to 0ms and every change was immediate). So the durations stay short (`--dur-slow` comes down to 200ms; none is longer) and `--opacity-away` and `--opacity-push-under` turn to 0: a sheet, an action sheet and a pushed screen fade in place. The page transitions and the crossfades run as dissolves. The map's camera jumps instead of flying. Status stays visible: the busy spinner keeps turning (HIG: a still indicator reads as stalled), the skeletons stay in place, still (C6), and the screen reader line ("Loading races…") is unchanged. Every move a component makes reads one of those five move roles, so the block reaches all of them.

**The tokens** (`design-system/tokens/tokens.css`, two levels, as color): the primitives are raw durations (`--duration-120`, `--duration-200`, `--duration-320`, `--duration-800`, `--duration-1600`), curves (`--curve-smooth`, `--curve-decelerate`, `--curve-accelerate`) and distances (`--distance-100`, `--distance-30`; Lesson 11 step 3); the roles are what a component reads, and the only motion values it may read: durations `--dur-fast`, `--dur-base`, `--dur-slow`; curves `--ease-standard`, `--ease-enter`, `--ease-exit`; distances `--move-sm` (4px), `--move-md` (8px), `--move-own` (the moving thing's own size: a sheet's height), `--move-screen` (the push, full width) and `--move-screen-under` (the screen under a push, a third of the way); loops `--loop-spinner-turn` and `--loop-skeleton-pulse`. They replaced `--dur-sheet`, `--ease-out`, `--ease-in-out`, `--dur-spin` and `--dur-pulse`, which were retired.


**The moments** (Lesson 11 steps 2–4, 2026-12-07; the table and the designer's decisions: `animations/motion-inventory.md`). What moves, and where it is built:

- **Sheets** (`modal-sheet.css`): the Filters sheet and Add official result link rise their own height and the scrim fades in at `--dur-slow`, `--ease-enter`; they go down at `--dur-base`, `--ease-exit`. On a desktop the form sheet fades in with `--move-md`, and the Filters card fades in and settles `--move-sm` under its button. A page script hides a sheet when its leave has ended (`motion.js`), never after a number of its own.
- **Alerts and the action sheet** (`confirm-alert.css`, `action-sheet.css`): an alert fades in place, `--dur-fast` when it reports an error, `--dur-base` for the dangerous action's confirm (Sign out), and fades out at `--dur-fast`; the discard action sheet rises its own height and goes down faster (on a desktop, over the form sheet, it fades in with `--move-md`). Cancel, Dismiss, Keep editing and Escape all leave this way.
- **Statuses** (`status-line.css`, `field-error.css`, `text-link.css`): Saved, Password changed and a Profile row's Saved settle in with `--move-sm` at `--dur-base`; a Profile note fades out at `--dur-fast`; an error under its field (Add official result link) fades in at `--dur-fast`, no move; Link copied fades in. The busy spinner and the skeleton pulse are unchanged.
- **The bars** (`large-title-header.css`, `top-bar.css`): the collapsing large title's glass and rim fade in as a layer, with the small title; the bar's Save or confirm eases to enabled.
- **Inside a screen** (`split-view.css`, `gate-layout.css`): on a desktop, the chosen race or result arrives in its pane (a fade and `--move-md`); Sign in ↔ Create account, the fields that come in fade in. The chosen card and its map pin turn Selected at once: Selected is a color.
- **The map** (`design-system/components/interactive-map.js`): when it loads it fits the filtered races with a margin, with no animation (a new filter reloads the page and fits again); choosing a race flies the map to it at `--dur-slow` on `--ease-standard` (MapLibre: Fly to a location, Customize camera animations); a tap on a cluster fits the map to its races (Fit a map to a bounding box, Create and style clusters); Zoom in and Zoom out step one level at `--dur-base`. Under reduced motion each jumps (`jumpTo`, or the same call with no animation); nothing sets MapLibre's `essential: true`, so its own reduced-motion rule holds too. The arrow keys and + / − on the focused map pan and zoom with MapLibre's own short ease, which it drops under reduced motion. No camera move is for show.
- **Pages** (`base.css`, `design-system/tokens/motion.js`): cross-document View Transitions, a progressive enhancement. Loading → content is a crossfade in place; on a phone and a tablet, Race browse → Race detail, Results list → Result detail and Sign in → Reset password push, the loading page landing with the push and the detail then crossfading in place, and their back links (‹ Discover, ‹ Results, ‹ Sign in) push the other way. Every other navigation, error, empty and check inbox included, stays instant (`motion.js` skips it). So does a history traversal (Back, Forward, a swipe): the browser may have drawn its own slide (Safari's swipe back), and a page can't tell on a cross-document navigation, so none is drawn on top (Lesson 11 follow-ups). Supported in Chrome and Edge from 126 and Safari from 18.2; Firefox's cross-document support is partial [?]. Where a browser doesn't support it the page changes at once, as before, with no script needed for that.
- **The race card on a desktop** (`split-view.css`, `split-view.js`; Lesson 11 final check, 2026-12-15): Close and Escape send it away the way it came, `onrace-leave` at `--dur-base` on `--ease-exit` (a dissolve under reduced motion), and the choice clears when the leave ends; the Filters capsule and chips beside it follow it by transform (`--move-pane`, the card's width and its gap): in on `--ease-enter` as it opens, back with it on `--ease-exit`. Until then they jumped 406px.
- **A leaving element takes no taps** (`base.css`, 2026-12-15): a sheet that has lost `.open`, and an alert, an action sheet, a note or a card marked `data-leaving`, has `pointer-events: none` for its leave; the scrim keeps catching taps and a modal dialog keeps the page under it inert, so a second tap during a leave does nothing (Keep editing, then Discard, can't throw the entry away).
- **Nothing shifts without input** (2026-12-15): a status that shows a moment after load or after an action keeps its line from the first paint, hidden (`data-reserve`: Saved on Results list, Password changed on Sign in, Profile's Saving… and Saved), so the live region still announces it when it shows. Profile's note is one footnote under the Account group (2026-12-15), not one inside each editable row: every grouped row stays at `--grouped-row-min`, Email's height, and only the group's one footnote line is kept; Add official result link's footnote shares one cell with the hint it replaces. Accepted (designer): Sign in ↔ Create account changes the form's height as its fields fade, the person's own change.
- **The page transitions' group** is `animation: none` (`base.css`): the browser's own 250ms ease of the group's size and place never runs; only our roles move a page.
- **`will-change: transform` on the live map's markers** (`interactive-map.css`) stays: MapLibre moves every marker on each frame of a pan or a zoom, the case the hint is for.

**The live motion check** (`scripts/check_motion_live.mjs`, in the build since 2026-12-15): at 390, 820 and 1440, normally and under reduced motion, with a person's input: no layout shift without input when a status, a footnote or a loading page's content arrives; a second tap during a leave does nothing (Keep editing then Discard, Cancel then Sign out, Filters Cancel then a card, the race card's Close then Register); the race card leaves by `onrace-leave` and its controls follow by transform; Escape the same, the focus back on the race; no page transition runs the browser's own animation (`-ua-`). `build_components.py` also fails a view-transition name whose group isn't `animation: none` or whose old and new images aren't set.

**The motion check** (`scripts/build_components.py`, blocking since Lesson 11 step 3): a transition or an animation without a duration role (`--dur-fast`, `--dur-base`, `--dur-slow`) or a loop role, with a number of milliseconds or a curve of its own, on a property other than transform and opacity, a keyframe animating anything else, a scale, a move whose distance isn't a move role, a duration or move role missing from the reduced-motion block, or a page script that animates or writes a transition, an animation, a transform or an opacity itself, stops the build; so does a move out of sight without an opacity role (it couldn't dissolve under reduced motion) and a reduced-motion duration past 200ms. **The MapLibre camera is the one named exception:** a script may move the map's camera only inside `camera()` in `design-system/components/interactive-map.js`, which reads the duration and the curve from the tokens and jumps under reduced motion; a camera call anywhere else, a duration written as a number, or MapLibre's `essential` option stops the build.
## Components

### Buttons
Exactly one filled button per screen.
- **Shape:** 6px radius, 44px minimum height, `0 20px` padding, 15px / 600, 8px gap to an 18px icon.
- **Primary:** `--accent-fill` fill, `--on-accent-fill` text. Hover `--accent-hover`, pressed `--accent-pressed`; nothing moves (the 1px press went in Lesson 9 step 3). The background eases over `--dur-fast` (120ms) on `--ease-standard`; 0ms under reduced motion (Motion; it was 160ms on `--ease-out`, retired).
- **Secondary:** `--raised` fill, `--text-primary` text, hover `--raised-hover`, pressed `--raised-pressed`. Filters on Race browse (with the Solar filters icon, `--selected` while its sheet is open), "Type it in instead" on Race picker `-error`. (Race browse `-empty` has one "Clear all filters" since step 6: the pinned link in the chips row; its state's own action is "Change filters".)
- **Tertiary:** a text link, 15px / 400, `--text-primary`, 1px underline 4px below, hover `--text-hover`, pressed `--text-pressed`, a 44pt target. "Clear all filters" in the chips row; "Copy link" under the official result link (Result detail, step 6); "Unlink race" on the linked race card (on the sheet's `--group`, a tonal fill would vanish; step 6); the check-inbox links, left-aligned with their text.
- **Stepping down:** when a state block brings its own primary (Try again on Results list `-error`), the bar's Log result turns Text 1, so the screen keeps two lights; on `-empty` it's hidden and "Log your first result" is the one way in (markup pass, 2026-10-23).
- **Disabled:** the whole button at `--opacity-disabled`, no pointer events (Component states). **Busy** (`aria-busy="true"`): same fill, a 15px CSS spinner (a 2px ring in the label's color, one turn per `--loop-spinner-turn`, 800ms, still turning under reduced motion, as HIG asks) before the present-tense verb ("Saving…") (G26).
- **Cards and rows in their states:** a race card or a result row takes `--surface-hover` under the pointer and `--surface-pressed` while pressed (G23): the same rule as every fill (Component states).

### Chips
- **Format chip** (metadata): `--raised` fill, `--chip-text`, 4px radius, 24px tall, `0 8px`, 11px / 600 uppercase, 0.07em. The same for every format: no per-format color.
- **Active filter chip** (a removable state, in the controls bar): an iOS capsule (16px radius, C7) in a quiet `--raised` fill with no outline; the format's own name in sentence case, 13px / 600 `--text-primary` (13.05:1); 32px tall (44px tap area), `0 8px 0 12px`; the 15px Solar close-circle inside, 4px after the name, in `--text-secondary` (6.01:1). Hover `--raised-hover`, pressed `--raised-pressed`. Designer, 2026-10-22.

### Cards / Containers
- **Race card:** `--surface`, 6px radius, 8px padding, flat. The whole card is one link, photo included. Inside it: a black-and-white photo (`grayscale(1) contrast(1.12) brightness(0.85)`) at 3:1 with a 4px radius, the file itself pre-cropped to its 3:1 band (684 and 1026 px wide, AVIF / WebP / JPEG, `srcset`; step 7, `visuals/README.md` → Export); then the date tile (68px wide, `--raised`, 4px radius, `12px 4px` padding, the day in Schibsted 30px `--text-primary` over the month and year in 13px `--text-secondary`); then the race name (17px / 600), the format chip, and the location (15px, `--size-meta`, `--text-secondary` with a 15px Solar map-point icon).
- **Result row:** `--surface`, 6px radius, `12px 16px 16px` padding, 8px gaps. A 15px Solar alt-arrow-right in `--text-secondary` ends the meta row, under the finish time's right edge: the row drills into Result detail (G22). The finish time and the proof line keep the row's full width, so the time sits where it always did and no proof line wraps. Race cards are a collection, so they have none. The race name on the left and the finish time (Schibsted 32px) on the right, sharing a baseline; then the format chip and the date (15px `--text-secondary`, C3); then the proof line (13px `--text-secondary`, one 15px Solar link icon, wraps anywhere). **With no official result link yet** (2026-11-06): the proof line says "Self-reported · no official result link yet" (a caption, so it wraps to two lines if it must), and "Add official result link", a text link, sits under the row's link on the same surface (the row's link takes square bottom corners above it): a link can't hold another.
- **Race detail** (step 5, 2026-10-22): a drill-down with no tab bar. Under the ground-glass top bar ("‹ Discover", a Solar back chevron): the race's photo, the same file, 3:1 band and focus class as its card (so exactly the band retouched in round 3), at full content width (358 × 119 at 390), 6px radius, black and white (a designer decision, 2026-10-22: a structural exception to the wireframe); the race name as the 34px title; the facts as a two-column list (labels 15px `--text-secondary`, values `--text-primary`); "About this race" and "Official race website" as 17px / 600 headings over 15px body; the official site an underlined `--text-primary` link with a 44pt target (G36). The page scrolls above the action bar and stops at its top edge (G35, markup pass). Loading: the same zones as `--raised` bars, the photo band included.
- **Saved confirmation:** `--surface`, 6px radius, `12px 16px`, 14px `--text-primary` with the race name in 600, and an 18px Solar save glyph in `--text-secondary`. Never green, never a check.
- **Skeletons (loading):** `--raised` bars with a 4px radius, in the exact shape of the card or row they stand for. The finish-time bar is 32px tall, so nothing shifts. A subtle pulse (opacity to 0.55 and back over 1.6s), still under reduced motion (C6). No spinner, no shimmer.

### Inputs / Fields
- **Search field:** `--surface`, a full capsule (C7), 44px tall, a 1px `--boundary` inset boundary, an 18px Solar magnifier (Linear, step 6) in `--text-secondary` 16px in from the start, placeholder in `--text-secondary`. Hover: the boundary turns `--boundary-hover`, pressed `--boundary-pressed`. Focus: a 2px `--focus` outline replaces it. Filled and focused, it shows the browser's own Clear button (system-drawn, C2; G10).
- **Form rows (round 2, 2026-10-23):** Log result and the sign-in screens are grouped forms, as iOS: a label (15px Text 1) and its field in a row on the rows' level (`--surface` on the page, `--group` on a sheet), the value in Text 1, left-aligned; a long value (the official result link) stacks under its label. **One row height everywhere (designer, 2026-11-07):** every grouped row is 52px (`--grouped-row-min`, the 44pt target plus 8), in a sheet (Filters, Log result, Add official result link) and outside one (Sign in / Sign up, Reset password, New password, Profile): text, a menu, a date pill, a read-only value, a checkmark row and a navigation row all one height; a field or menu fills its row, so a tap anywhere on it reaches the field; a stacked field keeps 8px above and below (`--grouped-row-pad`). The same field anatomy everywhere: one line, the label and its field, or, where the title names the field, the field alone with its label as its accessible name. Pickers sit at the row's trailing edge: a menu value with its chevron, a date on a `--raised` pill. Editable text values are Text 1; read-only values (Profile's Email) and menu values are Text 2, as iOS Settings (designer, step 6). Hints are the group's footer (13px Text 2). **The field error (Lesson 9 step 3; designer, 2026-10-30, iOS style):** no ring and no line on the field; a coral footnote line (13px / 400 `--error`) after the 15px error icon, under its group, outside the group's surface, never inside a row (designer, 2026-11-06): 8px below the group, at the body's line height (1.45), in the hint's place, which it replaces while it shows; in a group of several fields each field's error is its own footnote, in the fields' order. Profile's save error is the same footnote, with its Try again link. The field carries `aria-invalid` and `aria-describedby` (the error, not the hidden hint). Log result, New password and Profile's row error are the same. Focus is the 2px ring outside the field, so an error and a focus never look alike. A navigation row (Find in race catalog) ends in a Text 2 disclosure chevron; it goes while a race is linked (the card's Unlink changes it; step 6). The finish time takes the numeric keypad. Empty required fields hold the bar's confirm disabled until they're filled (Sign in, Create, Send; step 6, HIG Sheets), so an empty submit never reaches the browser's bubble; password rows say "Required". While saving, the whole form is locked in one treatment, the disabled one: every control and its label at `--opacity-disabled`, the bar's Cancel with it; the help text stays Text 2 (step 6; Lesson 9 step 3).
- **Date pill** (step 6, 2026-10-25; one button since step 7): the date written as the chips and cards write it ("23 Sep 2026"), 15px Text 1 on a `--raised` pill (6px radius). The pill is one button (one Tab stop, one focus ring; its name "23 Sep 2026, race date") that opens the system's calendar (`showPicker()`); the native date input beside it holds the value, out of the tab order. At large text sizes the pill goes under its label. No glyph and no browser locale mask: empty, it says "Choose a date" in Text 2. Filters sheet (From, To), Log result (Race date).
- **Checkmark row:** a sport type is a row; checked, a 26px Solar check in `--text-primary` (the control tint, C4) at its trailing edge (the glyph about 17px wide, as HIG's list checkmark; step 6), nothing when off. Race picker's linked race carries the same checkmark. Never the accent. Every system-drawn control takes the same tint (`accent-color`, C4).
- **Sort button:** one button that flips the order, showing the current one: "Soonest first" in `--text-primary` 15px / 600, then the 15px Solar sort icon (G21; markup pass, 2026-10-23). Its name starts with its label: "Soonest first, sort order". Disabled while loading (`--opacity-disabled`); a 44pt target inside the row's text height. It never shrinks and never wraps: the count beside it takes the remaining width and wraps there instead (2026-10-25; checked at 320 by `scripts/check_overflow.mjs`).
- **Focus (everything):** the amber ring (`--focus`), 2px, directly on the element's edge, following its shape (Component states).

### Navigation
- **Tab bar:** a floating 64px capsule of tab-bar glass with a faint rim and the float shadow, three tabs (Discover, Results, Profile). Each has a 26px Solar icon (compass, stopwatch, user) over an 11px / 600 label. Inactive: `--text-secondary`. Current: `--accent-ink`, icon and label. A tab under the pointer takes `--bar-hover` behind it, pressed `--bar-pressed`, a capsule inside the bar.
- **Top bar title (Lesson 10 step 4, 2026-11-17):** the bar is three columns, the leading button, the title, the trailing action; the side columns are at least their button and share the rest equally, so the title is centred whenever it fits, moves off centre when it doesn't, and then truncates with "…" (HIG: a navigation bar's title truncates). It never runs under a button: until then it lay over the whole bar inset by three targets, which wasn't enough at large text (New password, Race picker and Results list's small title at 320 with 200% text). A sheet's bar keeps its own flex layout.
- **Tab bar by width (Lesson 10 step 3, 2026-11-15; the record, replaced on 2026-11-19 by the bottom bar on a tablet and the web app's top bar on a desktop):** it was, from `--bp-tablet` (retired in step 7), iPad's form: the same glass capsule at the top centre, each tab an 18px icon beside a 15px label (HIG Tab bars, iPadOS: "near the top of the screen"; "in regular views, the icons and labels appear side by side"). From `--bp-desktop`, macOS's form: a glass sidebar on the left, inset from the window's edges, one row per destination, icon then label, from the top (HIG Sidebars: it "appears on the leading side of a view and lets people navigate between areas of your app"). The same three destinations, and the same states from the same roles on the same `--glass-bar`: current `--accent-ink`, hover `--bar-hover`, pressed `--bar-pressed`, keyboard focus the `--focus` ring, so every contrast pair the build checks for the bar holds for all three forms, in both themes.
- **List / Map segmented control:** a `--raised` track with 4px padding, a capsule with capsule segments everywhere (C7, `--radius-capsule`); the selected segment `--selected` with a `--boundary` outline; an unselected one `--raised-hover` under the pointer, `--raised-pressed` pressed. Segments are of equal width (G11), 36px (44px tap area), 15px / 600, `--text-secondary`.
- **Action bar (Race detail, Result detail):** tab-bar glass with a rim instead of the hairline, above the bottom safe area (C1, designer 2026-10-19). Its caption passes AA over the worst case behind it. Its one button (Register on \<domain\>, Open official result) is the screen's amber primary and a 22px capsule, as every control inside a bar (C7, step 5). On a drill-down the top bar and the action bar are transparent, with no rim, while nothing runs under them (iOS 26 scroll edge; step 6): glass once content scrolls under. A link that won't open is the confirm alert (markup pass).
- **Top bar:** one element on every screen, `header.top-bar` (step 7); ground glass with a rim, below the top safe area; its text buttons 17px. The back link is `a.back`, its Solar Linear chevron drawn by the kit (no glyph in the markup). Back (a Solar Linear chevron and the parent's name) and Cancel in `--text-primary`; Save on Log result in `--accent-ink` (that screen's one primary); saving, the spinner alone, Cancel locked. The sign-in screens' title is "Account" in both modes (step 6): the segmented switch carries the mode, the bar action does it.
- **Collapsing title (G4, G34, G53; markup pass, 2026-10-23):** on Race browse, Results and Profile a top bar floats over the large title, transparent and empty at rest; once the h1 has mostly scrolled away it turns to ground glass with its rim and shows the small title (17px / 600), fading over 160ms. Race browse's controls stick under it. Race detail and Result detail show the race name in their bar the same way, truncated between the back button and the edge.
- **Bar action:** the screen's one primary in a bar, amber text 17px / 600 like a native bar button (15px until step 6): Save on Log result, Log result on Results (G5), Apply filters on the Filters sheet (G12). "Saving…" is the Save button with `aria-busy`: Text 2 and the spinner. On the sign-in screens it is the confirm action ("Sign in", "Create", "Send", "Save", short so it never meets the title; the accessible name starts with it). While it works, the spinner alone (round 2).
- **Confirm alert:** the sheet's glass over the scrim, with its blur and rim, 34px corners [?] (G67, designer 2026-10-23: as iOS 26 alerts). Sign out, the destructive action, is `--error` (coral) text, in the alert and in its Profile row (G68); Cancel stays `--text-primary` (HIG Alerts). The selected segment is `--selected`, `--text-primary`, with a 1px `--boundary` outline. Race detail uses the same alert for "Couldn’t open the race website", with one action, Dismiss, bold as the default (markup pass, 2026-10-23); its body says "Tap Register again" (step 6). Alert buttons are 17px (step 6). Result detail uses it too for "Couldn’t open the official result", with Dismiss and Try again (round 2); its body points to Copy link (step 6).

### The other screens (step 5, 2026-10-22)
- **Log result:** a modal sheet over Results (round 2, G40): the sheet glass at the large detent, Results receded under the scrim; Cancel (Text 1) on the leading edge of its bar, "Log result", **Save in amber text** (the one primary). Saving: the spinner alone in Save's place. A grouped form (see Form rows): the catalog row, the race facts (or the linked race's card), the finish time, the official result link, each with its footer. Cancel with anything entered opens the **action sheet**: two glass blocks at the bottom, 34px corners [?], a 13px Text 2 message ("This result isn’t saved yet."), **Discard result** in coral, and **Keep editing** apart below it, 600.
- **Race picker:** a screen pushed inside Log result's navigation, as picking a value in iOS Settings (designer, 2026-10-24; a sheet before): full-screen on the page ground, the ground-glass top bar with "‹ Log result" and "Find a race", no Cancel. Under it the search capsule (the page gutter, `--boundary`), the list intro, race cards on `--surface` without photos; the linked race carries the neutral checkmark (G47). Tapping a race goes back to Log result with it filled in. Its empty and error states sit on the page; "Type it in instead" is the amber primary on `-empty` (the state's one action) and the tonal secondary on `-error`, after Try again.
- **Result detail:** as Race detail, without a photo: the race name (Item, 17px / 600; step 6), then the finish time leading the screen (Schibsted 56px, `--size-time-hero`, the largest element; designer, step 6, attribute a) 4px under its label, the facts, the proof section (the full link, breaking only after / . -, then Copy link, the proof line, the note "Onrace doesn't verify results."), and the action bar's capsule "Open official result on \<domain\>". Round 2: the Open button reads "Open official result" (its name carries the domain), the caption "Opens the official timing site.", and a link that won't open is the confirm alert, so the action bar keeps one height. **With no official result link yet** (2026-11-06): no link and no Copy link; the proof line says so and the note is "Without the official result link, this result has no evidence."; the action bar's primary is "Add official result link", in Open official result's place.
- **Sign in / Sign up, Reset password, New password (the gates):** modals with a ground-glass top bar (Cancel or "‹ Sign in", the centered title) that floats over the page, which scrolls under it. A gate intro in `--text-secondary`, the Sign in / Create account segmented control (6px in content), fields, one full-width amber submit; busy: the spinner and the present-tense label, the form locked. Small text links (Forgot password?, Reset password again) have 44pt targets. Check your inbox: the address in 600, Send a new link (secondary, a spinner while sending). Full-screen errors (an expired reset or confirmation link) are the empty/error component on the page, not a box. Round 2 (G60, G61): the fields are a grouped form and the confirm action is the bar's trailing button, not a full-width button at the form's end.
- **Profile:** a top-level tab with the large title and the floating tab bar (the current tab its one amber). The initials in an 80px circle on `--raised`; the name and email; the grouped Account rows on `--surface` (52px, `--grouped-row-min`, since 2026-11-07; the editable Name in `--text-primary`, the read-only Email and the menu values (Country, Language) in `--text-secondary`, as iOS Settings: designer decisions, step 6 and step 7; a Solar chevron after Country and Language), the group footer; Sign out as a grouped row in its own group, as iOS Settings (designer, 2026-11-07; a full-width button until then): the rows' `--surface`, 52px (`--grouped-row-min`, `--grouped-row-pad`), the text centred in coral at the rows' regular weight (`--error`, a destructive action; G68, 2026-10-23: the color marks it), the rows' hover and pressed; its group is not a list, so a screen reader hears one button, not a list of one; its confirm alert with Cancel and Sign out in coral (`--destructive`).

### Empty and error states
One component, the iOS ContentUnavailableView pattern (designer, 2026-10-19). Centered horizontally and vertically in the free area below the header and above the floating tab bar: a 48px Solar icon on top (`--icon-state`), then a 17px / 600 heading, 15px `--text-secondary` body (65ch max), then actions in the button hierarchy, centered, 12px apart.
- **Empty:** a muted `--text-secondary` icon that names what's missing: magnifier on Race browse (nothing matches), archive on Results list (the results archive is empty).
- **Error:** Solar danger-circle in `--error`. Coral means error, and since 2026-10-23 also destructive (Sign out); nothing else turns red.
- Icons are CSS masks chosen by context; the markup is the wireframes'.
- **On the page, never framed** (designer, 2026-10-22): no outline, frame or surface around the state, on any screen. In Race browse's Map view, while the map holds an empty or error state, the map frame drops its outline, water and land, and the state has no panel: it looks as it does in List view. On a drill-down (Race detail) it is centered in the area under the top bar, with the 16px gutter.

### Filters sheet (signature)
Sheet glass (`--graphite-17` at 90%, blurred), 38px top corners [?] with a rim along the top edge, the float shadow, over the scrim. It rests at the large detent only. It rises over `--dur-slow` (320ms) on `--ease-enter` and goes down over `--dur-base` on `--ease-exit`; under reduced motion it dissolves in place, a short fade (Motion; until Lesson 11 it slid over 250ms on `--dur-sheet`, retired).

### Static map (signature)
A frame in `--map-water` with a 1px `--boundary` boundary and a 6px radius. Natural Earth land is masked in `--map-land`, coastlines and borders in `--map-lines`. Pins: a 10px `--text-primary` dot ringed in water color on the real coordinate, and a 22px `--raised` label (11px / 600, `--text-primary`, 4px radius) joined by a 1px `--text-secondary` leader line. Each pin is a 44pt target centred on its label; the dot and the leader take no taps, so where dots nearly touch (Boston, Killington) each label is its own target (step 6). Hover lifts the label to `--raised-hover`. Each pin's place is map data in `design-system/map-data.css`, keyed on its `data-pin`. No accent anywhere on the map. The map has no caption: the wireframe note in its place ("[ static map … ]") is hidden on the working pages (2026-10-23), as are the bracketed notes in its empty, error and loading states. While the map holds an empty or error state, the frame gives way (see Empty and error states). While it loads (`aria-busy`), the whole map surface pulses with the skeletons (C6: to 0.55 and back over 1.6s; still under reduced motion; designer 2026-10-23).
- **Pins at large text (Lesson 10 step 4, 2026-11-17):** a pin's label is centred on its dot unless that would put it past the map's side; then it slides along and stops `--space-2` inside the edge, while the dot and the leader stay on the coordinate (Dallas, Chamonix and Berlin ran past the frame at 200% text). Each pin's x is a fraction of the map (`--pin-…-xf`, was a percentage) so the label's room can be worked out. A map with pins is never shorter than `--map-min-h` (240px [?]): the highest label, Berlin's, reaches 97px above the map's middle, so on a short screen at large text the screen scrolls instead of cutting it.

### Interactive map (Lesson 11, 2026-12-07)
The static map's frame, live: MapLibre GL draws OpenFreeMap's vector tiles in the map roles (`--map-water` for water, `--map-land` for land, `--map-lines` for borders and the few main roads, `--text-secondary` for the quiet country and city labels, haloed in water), in both themes. The markers are the static pins made buttons: the same `--raised` label over a leader and a dot on the race's place, a 44pt target, its name the pin's; Selected and Focus as the pin's, the halo on the label. Races too close to tell apart join a cluster, a count capsule centred on them saying how many ("3", named "3 races, zoom in"; until 2026-12-16 a pin saying "3 races"); a tap on it fits the map to its races. Zoom in and Zoom out sit at the map's edge in a glass capsule (`--glass-bar`, `--radius-capsule`), each a 44pt target; the credit, in OpenFreeMap's wording, in the corner on bar glass on a desktop, and behind the "i" on a phone and a tablet (2026-12-16). The map takes the keyboard (arrows pan, + and − zoom), touch, the mouse and the wheel. **Framing** (2026-12-14): on load, and again on a resize until a person moves the map, the filtered races (on a phone and a tablet, since 2026-12-16, those of the region with the most races) fit with a padding measured from what floats over the map (the collapsed bar, the search and the controls' capsules, the zoom capsule, the "i", the tab bar on a phone and a tablet; the cards and the Filters capsule on a desktop) plus each marker's own reach (its label above the dot, half its width to each side), so no pin or cluster is cut or hidden; the same padding frames a flyTo and a cluster's fit. **A person's pointer** (2026-12-14): a trackpad's pinch and two-finger scroll zoom around the pointer at 1/40 (MapLibre's 1/100 felt sluggish on a laptop), the mouse wheel at its own rate, a double-click zooms in, Zoom in and Zoom out a step each at `--dur-base`; a click on a pin selects its race (on a desktop the race card opens, its card in the list card turns Selected and scrolls into view, the map flies to it; on a phone and a tablet Race detail opens), a click on a cluster fits its races; when the pins change (a filter), the map shows only the matching races and frames them again, keeping its view when none match. Hover (a pointer only) and pressed come from the pin's tokens (`--raised-hover`, `--raised-pressed`). Without WebGL, or when the library or the first tiles don't come within 12 seconds, the static map and its pins stay, as before.
- **The tiles are a public service, as-is:** OpenFreeMap's public instance is free, with no API key, no registration and no cookies, and its terms say it is provided "as-is", with no warranties and no guarantee of availability (openfreemap.org → Terms of Service, read 2026-12-07). Attribution is required: "OpenFreeMap © OpenMapTiles Data from OpenStreetMap" (openfreemap.org → Attribution). The static map is the fallback for the day it isn't there.
- **The labels are not the page's fonts:** MapLibre draws them on the GPU from glyph files, OpenFreeMap's Noto Sans, so Hanken Grotesk can't be used there; they are small and quiet, and the race names stay on the markers, in the page's font.

## Component states

Lesson 9 step 3 (2026-11-05). Every component you act on has four states besides rest: **Hover**, **Pressed**, **Focus** and **Disabled**, and a field has **Invalid**. Each comes from a semantic role in `design-system/tokens/tokens.css` with a value in the dark `:root` and in the light block; a state role with a value in one theme only stops the build.

- **One rule for fills:** hover goes one level up, pressed two levels up, for every component, cards included. A fill's levels start where it rests, so each resting level has its pair: `--surface-hover` / `--surface-pressed` (the race card, the result row, rows on the page, Sign out), `--raised-hover` / `--raised-pressed` (secondary buttons, Filters, the filter chip, the date pill, an unselected segment, a map pin's label), `--group-hover` / `--group-pressed` (rows on a sheet), `--sheet-hover` / `--sheet-pressed` (the alert's and the action sheet's buttons), `--bar-hover` / `--bar-pressed` (a tab). Up is lighter in dark; in light a state goes darker, as iOS. A fill inside a card that rests one level above it, the date tile and the format chip, moves up with the card (`--raised-hover` / `--raised-pressed` while the card is hovered or pressed), so it never merges into the card's state (Step 3 follow-ups, 2026-11-06). This resolves the Lesson 8 hover drift, where a row went one level up and a card two (`design-system/tokens/tokens-audit.md` → Drift 1).
- **Text and borders, the same rule:** a text control in Text primary (links, Clear all filters, Copy link, Sort, Unlink, the bar's back and Cancel) goes one step dimmer under the pointer (`--text-hover`) and two pressed (`--text-pressed`), still at AA; the bar action's amber ink goes `--accent-ink-hover`, then `--accent-ink-pressed`; an input's boundary goes `--boundary-hover`, then `--boundary-pressed`. The build checks that every ladder moves one way, each step at least 1.5 L*, in both themes.
- **Hover only where there's a pointer:** every hover sits under `@media (hover: hover)`. On touch, pressed is the state that matters (iOS).
- **A state never moves an element or changes its size:** only fill, color or border. The 1px press is gone, and so is the card's hover ring.
- **Focus (redesigned 2026-11-07, iOS Full Keyboard Access):** a ring in the accent, `--focus` (amber `#F5B649` in dark; in light the accent ink `#875206`, since the fill's amber doesn't reach 3:1 on light grounds), 2px wide (`--focus-ring`), directly on the element's edge with no gap (`--focus-gap` 0; designer, 2026-11-08, iOS-style; a 2px gap until then), the same on every component, and following the element's own shape: a capsule stays a capsule, a card keeps its radius. A grouped row's ring sits inside it (the group clips anything outside), and the first and last rows take the group's corners, so the ring keeps them; a field or menu in a row rings the whole row; alert and action-sheet buttons likewise. A text control (Text link, Forgot password?, Sort button, Copy link, Clear all filters, a link in a line, and since 2026-11-08 the top bar's back link, Cancel and bar action) gets a rounded ring round its words with a little room (`--focus-text-pad`, 4px), never the 44pt target's box; a top bar's ring stays inside the button when large text makes the line taller than the target, so it never crosses the screen's top edge. The sheet bar's Cancel and confirming action are text (2026-11-08) and take the text control's ring. A map pin's ring rings its label, the shape you see, and the map lets it paint past its edge while the pin has focus. A screen with nothing to focus, which takes the focus itself to scroll by keyboard (a loading state), has its ring inside its edge. Active filter chips have room for their ring at both ends of their scrolling row. Only on `:focus-visible`: keyboard focus (an iPad keyboard, Full Keyboard Access), never after a tap; the docs show it in its own row, Keyboard focus, apart from the tap states. **On an amber fill** (the primary button: Try again, Change filters, Log your first result, the action bar's Register and Open, Send reset link and the other full-width primaries; designer, 2026-11-10) a thin line (`--focus-on-accent`, `--focus-line` 1px: the page color in dark, black in light, where a light line would sit at 1.4–2.2:1 on the amber) sits between the fill and the ring, and the ring moves out by it, so it reads as a ring, not as the button grown 2px; every other control keeps the ring directly on its edge. At least 3:1 on every background it sits on, in both themes, hover fills and glass included (build check 4). Color rule 1 allows it ("where you are"); it doesn't count toward the two-amber limit, because it's transient. A pinned map clips `--focus-reach` (2px, the ring and the gap written out: `overflow-clip-margin` takes no `calc()` in Chrome) out from its frame while a pin has focus, and an action in the empty map scrolls in with that margin (2026-11-08). Checked on every screen state at 320 and at 390 with 200% text (build check 22, `scripts/check_focus.mjs`).
- **Disabled:** the whole control at `--opacity-disabled` (40% in dark, 38% in light: each keeps the contrast the retired Text disabled had, 3.6:1 and 2.4:1, which WCAG 1.4.3 exempts) and no pointer events. Never recolored by hand. A busy control isn't disabled.
- **The amber dims when pressed (Step 3 follow-ups, designer 2026-11-06):** the amber fill and the bar action's ink go one step lighter on hover (`--accent-hover`, `--accent-ink-hover`; in light the ink goes darker) and, pressed, darker than rest, as iOS dims a pressed control: `--accent-pressed` and the dark `--accent-ink-pressed` are `--amber-69` (`#DF9A46`, L* 69, its hue 7° warmer than the amber), which clears HYROX yellow under rule 3b on its own (hue 26.6°, ΔE 25.8). The build stops if it doesn't: the designer's 3b override covers `#F5B649` only. The light ink pressed stays `--amber-26`.
- **Invalid:** a field's error is the coral footnote under its group, outside the group's surface, never inside a row (Inputs / Fields above; designer, 2026-11-06), never a ring. It replaces only its own field's helper (the hint that field is described by), and a group note no one field owns stays: Profile's "Changes save as you make them…" shows beside a save error (Step 3 follow-ups).
- **Selected** (Lesson 10 step 4, 2026-11-17; for the panes): the race card or the result row whose detail shows in the pane beside the list keeps a highlight (HIG Split views: "persistently highlight the current selection"). Its link carries `aria-current="page"` (its page is the one showing beside the list), so a screen reader says "current page"; `aria-current="true"` stays Race picker's chosen race, marked by its checkmark with no fill (G47); the card takes `--selected`, the selected segment's fill, and a hairline `--text-secondary` edge (`--boundary` was only 2.6:1 on it, below the 3:1 a state needs), so it reads by the edge as well as the fill (the result row since 2026-11-20 the fill alone, the designer's call: the edge read as a focus ring); its date tile and chip sit on `--raised-pressed`. Hover and press leave it as it is: it is where you are. No new role: `--selected` now covers a selected card too, and its pairs (meta on it, its edge, the tile on it) are checked in both themes. The docs show it as a Selected cell after Pressed (`ui/inventory.md` → States map, the Selected column).
- **In the docs:** each component's States shows At rest, Hover, Pressed, Focus and Disabled side by side, and Invalid where it has one, in the docs' theme: Dark shows the dark states, Light the light ones (designer, 2026-11-07; both rows side by side until then). Both are built and checked in both themes. `.is-hover`, `.is-pressed` and `.is-focus` are the docs' still stand-ins, written into the same selectors as `:hover`, `:active` and `:focus-visible`; no screen uses them.

## Patterns

Lesson 9 step 4 (2026-11-06). A pattern is a composition of existing components that already stands on three or more screens; each is one file in `design-system/patterns/`, a page that links `design-system/index.css` and nothing else, with no style of its own and no class the components don't define. The build finds the screens that carry each pattern's classes and stops unless they are exactly the ones listed here (`ui/inventory.md` → Patterns map). Each is live on `design-system/docs/patterns.html`.

- **Tab screen** (Race browse, Results list, Profile): a top-level screen: its large title over its own content, the tab bar floating at the bottom. Large title header + Tab bar + the screen's content (Results row and the list on Results list). For a destination you reach from the tab bar: Discover, Results, Profile. The title names the tab, and the bar action, if there is one, is the screen's one primary action. A screen below the top level has no large title and no tab bar: it takes the Top bar on its own, as a pushed screen.
- **Empty or error state** (Race browse, Results list, Race picker, Race detail, Result detail, Profile): what a list or a screen shows when it has nothing to show or couldn't load: a heading, one line, one action. State message + Primary button. When the whole content area is empty or failed to load: no results, no match, the connection dropped. The action is the one way on: Try again, or the task that fills it. An error about one field or one save stays where it happened: a Field error under the field, a Form alert at the top of the form, a Status line on the row.
- **Grouped form** (Log result, Sign in / Sign up, New password, Profile; and since 2026-11-06 Results list and Result detail, in the Add official result link sheet): fields a person fills in, grouped as iOS: labelled rows, every one 52px (`--grouped-row-min`, 2026-11-07), the hint under the group, an error under the group, outside its surface, one footnote per field in the fields' order. Text field + Field hint + Field error (Grouped settings rows on Profile; Gate layout on the sign-in screens). For a form of more than one field, and for settings that save as you make them. An error replaces only its own field's helper; a group note stays. One field on its own, such as the search, is a Search field, not a group.
- **Pushed screen** (Race detail, Result detail, Race picker, Reset password, New password): a screen one level down: the top bar with back, named for the screen it returns to, over the screen's content, with no tab bar. Top bar + the screen's content. For a detail, or a step inside a task. Back always names the parent. A task you leave with Cancel, such as Log result or Sign in, is a sheet or a gate: its Top bar takes Cancel, not back.
- **Split view** (Race browse, Results list; Lesson 10 step 5, 2026-11-17): on a desktop, a list and, beside it, what the list leads to (until 2026-11-19 a list in a phone-width pane, a tablet too). The page is `design-system/patterns/split-view.html`, its layout `design-system/components/split-view.css` (its media queries at `--bp-desktop`, the one breakpoint; at `--bp-tablet` too until it was retired in step 7), its behaviour `design-system/patterns/split-view.js`. It stands on two screens, not three: a designer's exception (2026-11-17), because the panes are the structure the width audit decided for, not a repeat found after the fact. Composed of the Tab screen's list, the Selected state on the chosen card or row, the detail screen's own content, and a State message for nothing chosen.
  - **When a screen becomes a split view:** when its list leads to something worth seeing while the list stays in view, and the window is wider than a phone. HIG Split views: "selecting an item in the view's primary pane displays the item's contents in the secondary pane"; "Prefer using a split view in a regular — not a compact — environment"; "persistently highlight the current selection". The room goes to a second pane, never to more card columns (`responsive/width-audit.md` → Decisions, 5).
  - **When it stays single-column:** a screen with one thing to read or fill in: a detail opened on its own, a form, Profile, a gate. Its column stops at `--container-max` and centres. A sheet stays a sheet. On a phone every screen is single-column.
  - **By width:** Since 2026-11-19, Phone, 390, and Tablet, 820: the list, its column capped on a tablet; a card or a row opens its own screen. Desktop, 1440: Results list is a centred container under the top bar at `--container-max-wide` (since 2026-11-20; Strava, Komoot), the list with thumbnails on the left and, beside it with `--space-6` between, the chosen result as a card (`--surface`, `--radius-2`, the race photo, the finish time and a stats row, its action bar at the foot), "No result selected" until one is chosen; Race browse is the map with floating cards (Width → A new direction). Until 2026-11-19 a tablet split too (list and map, or list and result), and the desktop had a sidebar; until 2026-11-20 Results list's panes met at the thin divider (`--grid-gap`) across the window. The list scrolls with the screen, the card beside it stays at the screen's height and scrolls on its own. The card's inset is its blocks' own (the result `--space-4` / `--space-5`, the action bar `--space-4` / `--space-5`, its top line edge to edge), not the card's padding. The pattern page draws the desktop's top bar as the screens do: the wordmark and Log result as its one primary (2026-12-14).
  - **The choice in the URL:** choosing a card puts it in the address (`?race=…`, `?result=…`), so a choice can be linked and Back undoes it; the chosen card or row is Selected (`aria-current="page"`). Clicking a map pin chooses its race too.
  - **One source for the detail:** the pane shows the detail screen's own article and action bar, taken from its page (`race-detail.html`, `result-detail.html`), so the phone's screen and the pane can't drift apart.
  - **States:** the list pane shows the screen's own state (empty, the loading skeleton, error) and the pane beside it keeps "nothing selected"; the map beside an empty or failed list stays a map, without its own message. While a detail loads, the pane shows the detail's skeleton; if it fails, the detail's error shows inside the pane, and Try again retries there.
  - **Nothing chosen** (step 5 follow-ups, 2026-11-18): "No race selected", "No result selected" is an iOS split view's placeholder, the quiet line alone in `--text-secondary` at the regular weight, no icon: nothing is wrong and nothing is missing (the search glass meant "nothing matched").
  - **One `h1`** (step 5 follow-ups): the screen keeps one first-level heading, the list's large title; the detail's title comes into its pane as an `h2` (`split-view.js` turns it as it brings it in) and keeps the `h1`'s look.
  - **One primary per pane** (step 5 follow-ups, designer, 2026-11-18): in a split view the Two Lights Rule counts per pane. A state that brings its own primary steps the bar action down only in its own pane: the detail pane's Try again doesn't demote the list's Log result (`top-bar.css`), while the list's own error (its Try again) still does.
  - **Add official result link from the result pane** (step 6, 2026-11-18): Results list's own one-field sheet opens over the split view as a form sheet (`?result=…&add=…`); Cancel and Save come back to the same result, and the pane shows the link just added.
  - **Seen in the docs** (`design-system/docs/split-view.html`): Results list at Phone, 390: the list; a row opens Result detail; Tablet, 820: the phone's list, its column capped (since 2026-11-19; until then the list and the chosen result); Desktop, 1440: beside the sidebar. Race browse (since 2026-11-19) at Tablet, 820: the phone's list, its column capped; Desktop, 1440: the list card and the race card over the map; Desktop, nothing chosen: the list card over the map.
  - **Under a pushed screen's bar** (Lesson 10 step 6, 2026-11-18; Saved races): the bar spans the window with its back button over the list pane, and the pane beside the list starts under the bar and ends at the screen's foot.
  - **Saved races** (`design-system/examples/`, step 6) is a split view too, list and Race detail, by the rule above; it has no map, so it is two panes at both widths, as Results list.
- **Not patterns:** the detail screen with a bottom action bar stands on two screens only (Race detail, Result detail), so it stays two components, the Top bar and the Sticky action bar. The top bar over a page of grouped rows stands on three (Sign in / Sign up, Reset password, New password) but is already one component, Gate layout. Each pattern is drawn from one screen's real content: Results list (the tab screen, and empty), New password with the passwords not matching (the grouped form), Race picker (the pushed screen).

## Contributing to the system

Lesson 9 step 5 (designer, 2026-11-06). **One rule: anything new appears first in `design-system/`, then on a screen, never the other way round.** The checklist is `design-system/CONTRIBUTING.md`.

- **A new value** goes into `design-system/tokens/tokens.css` at the right level: a primitive (a raw value, named by hue and L* or by its scale) or a semantic role (what it's for, a `var()` of a primitive, with a value in both themes).
- **A new component** goes into `design-system/components/` with its docs section: when to use it and when not to, its anatomy, its variants, and, if you act on it, its states (At rest, Hover, Pressed, Focus, Disabled, and Invalid where it has one) in both themes.
- **A new composition** goes into `design-system/patterns/`, only when it already stands on three or more screens (Patterns above).
- **A change** follows the "keep it" rule: a value change goes into a token, a component change into `components/` and its docs section, a new composition into `patterns/`. Sign the reason here.
- **Everything ships through `scripts/ship.sh`;** the build checks enforce the rule, and a failed build never commits.

## Do's and Don'ts

### Do:
- **Do** keep the amber to the one primary button and the current tab: at most two uses per screen.
- **Do** make the finish time the loudest thing on a result row, through Schibsted 800 at 32px in `--text-primary`, not through color.
- **Do** lead a race card with the date tile (day 30px over month and year 13px) beside the name, chip and place.
- **Do** show every photo in black and white (`--photo-filter`), inset at 3:1 with a 4px radius.
- **Do** state proof as its own 13px `--text-secondary` line with one link icon: "Self-reported · via \<domain\>".
- **Do** step a secondary action up or down so the screen keeps exactly one filled button.
- **Do** take every value from `design-system/tokens/tokens.css`, and give components semantic roles, never color primitives. Pages and the components hold no raw values.
- **Do** draw icons as Solar Bold masks in the color of their text: 15px in meta, 18px in buttons and fields, 26px in the tab bar. The small UI glyphs (back, chevrons, disclosure, the search magnifier) are Solar Linear (designer exception, step 6).
- **Do** keep 44px targets, the 2px amber `--focus` ring directly on the element's edge, with a thin line between ring and fill on an amber button (only on `:focus-visible`), and motion only for one of its three jobs, on the motion roles, with no move and 0ms durations under `prefers-reduced-motion` (skeletons still; only the busy spinner keeps turning; see Motion).
- **Do** check text on glass against the worst case behind it, not against the glass's own tint.

### Don't:
- **Don't** put the amber on a finish time, a chip, a filter chip, a count, a link, an icon in content, a status, or the map. The keyboard focus ring is the one transient exception.
- **Don't** use green, a check icon or the word "verified" on a result or on Results list.
- **Don't** give formats their own colors. Every format chip is the same neutral chip.
- **Don't** use pure `#000`, `#0B0C0E`, the `#ff4d2e` family, `src/style.css` or the wireframe grays.
- **Don't** use aggressive "energy" red. Errors are soft coral `#EE8B84`, on the icon only.
- **Don't** set race names, chips, buttons or tabs in the display face, or use one heavy condensed face for everything.
- **Don't** drop the radius to 0, or round content into pills (pills belong to bar chrome only).
- **Don't** give cards a shadow, a border at rest, or glass.
- **Don't** use `--hairline` or `--boundary` as a fill.
- **Don't** let an error and a focus look alike: a coral footnote under the group for an error, the amber ring for focus. Never a ring or a line on an invalid field.
- **Don't** use tabular figures on finish times: Schibsted spaces the colons wide ("24 : 36").

## Native iOS

**The rule (designer, 2026-10-18).** Every element with a native iOS counterpart follows Apple's Human Interface Guidelines for anatomy, metrics and behavior: sizes, placement, grabber, large title, safe areas, 44pt targets, sheet detents, and search and segmented-control behavior. Podium keeps the visual language: colors, fonts, Solar icons and photos. Where the two conflict, the designer decides: the seven conflicts (**C1–C7**) were decided on 2026-10-18, below. `concept/concept.md` → Native iOS holds the 33 gaps (G1–G33) between today's screens and HIG and their triage (15 kit, 13 markup pass, 5 out of scope). The screens change through the kit in steps 3 and 5.

HIG read on 2026-10-18; every link returned HTTP 200. "System" means HIG publishes no number and the system draws it.

| Component on the screens | HIG page | What native means for it | What Podium keeps |
|---|---|---|---|
| Tab bar (Discover, Results, Profile) | [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) | For navigation, not actions. Visible in every section; only a modal may cover it. Labels under icons, single words where possible. Prefer filled icons. On iOS it floats above content at the bottom on a Liquid Glass background, and content shows through beneath it. It may include a search tab at the trailing end. | Solar bold icons (filled, as HIG prefers), Hanken labels, amber on the current tab. Material: translucent graphite with blur in Podium tones (**C1**). Icons: Solar (**C2**). |
| Screen title ("Discover", "Results") and top bar | [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) | A large title that turns into a standard inline title in the top bar as people scroll, and back to large at the top. Titles under 15 characters. Actions sit in the toolbar; the key action uses the `.prominent` style, only one, on the trailing side. Prefer symbols to text for toolbar items. Fewer custom toolbar backgrounds: a scroll edge effect separates bar and content. | The title's text in Schibsted Grotesk 800 at Large Title size, 34 (**C3**). Top bar: translucent graphite with blur (**C1**). The amber on the one primary action. |
| Search field (Race browse) | [Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields), [Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields) | A search icon, placeholder text, and a Clear button at the trailing end. Search starts as people type. An inline field sits above the list it filters and can pin to the top toolbar on scroll. Bottom-toolbar search or a search tab are the other native placements. | `--surface` field, `--boundary` boundary, Solar magnifier (**C2**), the placeholder "Race name or city". Inside a bar, its corners are concentric with the bar (**C7**). |
| List / Map segmented control | [Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) | For closely related subviews (List and Map qualify). Segments of equal width, text only, nouns, at most about five on iPhone. | `--raised` track, `--selected` selected segment, Hanken 15/600. A capsule everywhere, the segments concentric (**C7**). |
| Buttons (Filters, Log result, state actions, sheet actions) | [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) | Hit region at least 44×44pt. A press state on every custom button. One or two prominent buttons per view. Style, not size, separates the preferred choice. The primary role takes the accent. A delayed action shows an activity indicator inside the button, with an alternative label ("Checking out…"). | Amber primary, tonal secondary, underlined tertiary, Hanken 15/600, a press state on each (fill or color, nothing moves). Buttons in content keep 6px (**C7**); a button inside a bar is concentric with it. |
| Filters sheet | [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) | See *Native sheet anatomy* below. | Our raised graphite level as its background (**C4**), translucent with blur (**C1**), the scrim, Hanken type, Solar icons inside. |
| Region select (sheet) | [Pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons), [Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers) | A short list of choices (6 regions) is a menu from a button, not a picker. Mutually exclusive choices that aren't commands belong in a pop-up button, which shows the current value. | The button: Hanken 15, `--text-primary` value, Solar chevron (**C2**). The menu it opens is the system's (**C2**). |
| Race date from / to (sheet) | [Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers) | A compact date picker: a button showing the current value in the app's accent color, which opens a calendar editor in a modal view. Values and their order follow the device's locale. | The date picker is drawn by the system (**C2**). Its tint is neutral text color, not amber (**C4**). Hanken type on our button. |
| Sport-type choices (sheet) | [Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles), [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) | iOS has no checkbox. In a list row, use a switch (default green, or the app's accent), or a selectable row that adds a checkmark when chosen. Outside a list, use a button that behaves like a toggle. | Hanken 15 labels, `--text-primary`. Checkmark or switch tinted in neutral text color, never amber or green (**C4**). |
| Sort ("Sort: Soonest first") | [Pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons) | A button that opens a menu; sorting is HIG's own example. A menu should list at least three items; for one or two, consider other controls. For mutually exclusive choices, use a pop-up button. | Hanken 15/600, "Sort:" in `--text-secondary`, Solar chevron on our button (**C2**). The menu is the system's (**C2**). |
| Result rows; race cards | [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) | A row that drills into a detail view shows a disclosure indicator. Selection gives feedback (a highlight). Items that vary in size or carry many images suit a collection rather than a list, so the photo-led race cards are a collection. | Cards, photos, the date tile, the finish time, the proof line, 4/6px radii (content keeps 4/6, **C7**). Disclosure chevron in Solar (**C2**). Never glass (**C1**). |
| Error states | [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) | Don't use an alert only to inform, or for a connection problem: show it in context with a non-intrusive label. An alert is for something people must act on. | The inline state message, the coral icon. No gap: the screens already do this. |
| Loading | [Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) | Indeterminate loading uses an activity indicator, and indicators keep moving ("people associate a stationary indicator with a stalled process"). Lists support pull-to-refresh, and content also refreshes on its own. | Skeleton shapes in `--raised` with a subtle pulse, still under Reduce Motion (**C6**). |
| Status bar | [Status bars](https://developer.apple.com/design/human-interface-guidelines/status-bars) | Transparent, never permanently hidden. Content under it is obscured, preferably with a scroll edge effect. | Light content on the graphite ground (as the viewer already samples). A scroll edge effect in Podium tones (**C1**). |
| Safe areas and margins | [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) | Respect the safe areas (Dynamic Island at the top, home indicator at the bottom) and system margins. Layouts adapt to text-size changes. Controls are set off from content by Liquid Glass and a scroll edge effect, not a solid background. | 16px gutter and the spacing scale, where HIG doesn't set the margin. Bars in translucent graphite (**C1**). |
| Type | [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) | SF Pro and the text styles. At the default size: Large Title 34pt Regular (Bold when emphasized), Headline 17 Semibold, Body 17, Subhead 15, Footnote 13, Caption 2 11. Minimum 11pt. Support Dynamic Type; custom fonts must implement Dynamic Type and Bold Text themselves. | Schibsted Grotesk 800 and Hanken Grotesk 400/600, mapped onto the HIG text styles (**C3**; see the mapping below). |
| Appearance | [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) | Respect the system appearance; don't offer an in-app setting. Dark-only only "in rare cases", such as immersive media. Prefer system background colors, base and elevated (a modal sheet takes the elevated one). Contrast at least 4.5:1; aim for 7:1 for custom colors in small text. | Dark only, a designer decision (**C5**). Our graphite levels, not system backgrounds (**C4**). |
| Accessibility | [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | Controls 44×44pt (28×28 minimum). About 12pt of space around elements with a bezel, 24pt around those without. Contrast 4.5:1 up to 17pt; 3:1 at 18pt or in bold. Text can grow to 200%. Respect Reduce Motion. Don't convey meaning with color alone. Label everything for VoiceOver. Give every swipe an on-screen alternative. | AA contrast on all 99 checked pairs (11 of them over glass, against the worst case), 44px targets, reduced motion at 0ms, Reduce Transparency turns glass solid, icon plus text in state messages. |

### Native sheet anatomy

The Filters sheet follows the native iOS sheet, not a one-off radius (designer decision 2026-10-18):
- **Corners:** the system's sheet radius, `--radius-sheet` (38px), replacing the 12px (step 3b). **[?] Provisional:** Apple's iOS 26 kit wasn't read; HIG publishes no number.
- **Grabber:** at the top edge of a resizable sheet. Drag to resize, tap to cycle detents, operable with VoiceOver.
- **Detents:** large only (designer, 2026-10-19; step 3b). Medium isn't used.
- **Buttons:** Cancel on the leading edge of a top toolbar, Apply (prominent; accessible name "Apply filters") on the trailing edge, both text only with 44pt targets (2026-11-08).
- **Dismissal:** swipe down; confirm with an action sheet if changes weren't applied.
- **Background:** sheet glass, `--raised` at 90% with blur (C1, C4), since step 3b.

### HIG vs Podium: decided (designer, 2026-10-18)

- **C1 Liquid Glass:** adopted for bars (tab bar, top bar, controls bar, and the action bar, added 2026-10-19) and the Filters sheet: translucent graphite with blur, in Podium's tones. Never on cards; content stays flat. Applied in step 3b (see Colors → Glass).
- **C2 Icons:** Solar stays for our icons. Controls the system draws (the date picker, system menus) stay system.
- **C3 Fonts:** Schibsted Grotesk and Hanken Grotesk stay, with Podium's scale mapped onto the HIG text styles. Approved 2026-10-18: title 38 → Large Title 34; item 17 = Headline; body and buttons 15 = Subheadline; meta 14 → Subheadline 15; proof 13 = Footnote; labels 11 = Caption 2; finish time 32 and date day 30 stay as display figures (attribute a). Measured before C1: the first screen kept two full race cards (9.7px to spare in the viewer, was 8.6px). After C1 (step 3b), with content under the floating glass tab bar: two full cards clear of the bar, 1.7px to spare (see Layout).
- **C4 Control tint:** neutral (text color) for checkmarks and switches. Amber stays only per Color rule 1. The sheet's background is the raised graphite level, `--raised` (confirmed 2026-10-18).
- **C5 Dark only:** kept, as a designer decision. Dark is Onrace's identity from the brand tone and the attributes, and every color rule and contrast check is built for it.
- **C6 Loading:** a subtle pulse on skeletons, still under reduced motion.
- **C7 Corners:** capsules for every system control (segmented controls, search fields, bar buttons); cards, chips and content buttons keep Podium corners. (Designer, 2026-10-30, applied in Lesson 9 step 3; it was "concentric only for elements inside bars", 2026-10-19, with the Sign in segmented control at 6/4px.) **Exception, the desktop's top bar (designer, 2026-12-14):** Log result in the top bar keeps a content button's 6px corners (`--radius-2`), not a capsule. The desktop is a web app, and its top bar follows web convention (Strava, Komoot: a rectangular primary in the header), matching the race card's Register button. C7 stays for the phone's and tablet's bars.

## Sources

- [`concept/concept.md`](concept/concept.md): the rules and every decision behind these values (Designer's taste, Hierarchy rules, Color rules, race card anatomy, Results list details, Map, Deferred to Lesson 7).
- [`concept/references.md`](concept/references.md): the references, the techniques taken and the anti-references, and the photo log.
- Values: [`design-system/tokens/tokens.css`](design-system/tokens/tokens.css) (and the map data [`design-system/map-data.css`](design-system/map-data.css)); components: [`design-system/components/`](design-system/components/README.md); both bundled into the one file a page links, [`design-system/index.css`](design-system/index.css) ([`design-system/README.md`](design-system/README.md)); the showcase [`ui/kit.html`](ui/kit.html) and the shell [`ui/shell.html`](ui/shell.html); the inventory [`ui/inventory.md`](ui/inventory.md). Signed reasons for each token: the stand, [`concept/concept.html`](concept/concept.html).
