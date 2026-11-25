# Components

Lesson 8, step 3 (2026-10-27): the kit's component classes, one file per component, on the two token levels in `../tokens/tokens.css`. The classes, the markup they style and the states they cover (hover, pressed, focus, disabled) are exactly those of `ui/kit.css`. Nothing new was added then; the states came in Lesson 9 step 3 (below).

## What a page links

No page links this folder directly. Since Lesson 9 step 1 (2026-11-03), a page links `design-system/index.css`, which is `../tokens/tokens.css` followed by this folder's `index.css` in one file (`../README.md`):

```html
<link rel="stylesheet" href="../design-system/index.css">   <!-- tokens, then every component: one file, generated -->
```

`index.css` here is **generated** too: edit the component files, then run `python3 scripts/build_components.py` (`scripts/concept/build_stand.py` runs it on every build). The script writes this bundle, then the entry point.

**Who links the entry point:** every page that shows the product: the 35 screens, the showcase and every page of `design-system/docs/`, `ui/shell.html`, the stand, `concept/first-screen.html`, and the review pages (for the page's base styles). From step 4 (2026-10-28) to Lesson 9 step 1, they linked `tokens/tokens.css` and then this `index.css`. `scripts/check_kit.py` fails if a screen, the showcase or the shell doesn't link `design-system/index.css` once, or links a components file directly. `scripts/check_links.py` fails if any page links a missing file.

## The cascade order

The bundle keeps today's cascade exactly.

- **The order key.** `ui/kit.css` didn't keep each component in one place: a component's hover sits next to a screen's layout, skeletons appear in three places, and so on. So every component file holds its rules in **blocks**, and each block starts with an order line:

  ```css
  /* order 0180 */
  ```

- **The bundle.** It takes every block of every file and sorts by that number. The numbers are the order of `ui/kit.css` before the split: 107 blocks from 401 rules, numbered 0010 to 1070 in steps of 10. A rule added later can take a free number between two blocks without renumbering.
- **How it was checked.** With comments and whitespace stripped, `index.css` has exactly the rule text of `ui/kit.css`, in the same order (2026-10-27). The only differences:
  - every color token goes through a semantic role (the step 2 mapping in `../tokens/tokens-audit.md`);
  - `.kit-tabbar > .bottom-nav` is gone from the tab bar's two rules.
- **One file, several blocks.** A component with several blocks in its file is the cost of keeping the cascade exact. Collapsing them into one block is a cascade change, so it needs the comparison run again.

## The rules (checked by `scripts/build_components.py`; a failure stops the build)

- **Color only through a semantic role** from `tokens.css` (`--surface`, `--text-secondary`, `--accent-fill` …). No component reads a color primitive (`--graphite-*`, `--amber-*`, `--coral-*`, `--black`, `--alpha-*`).
- **Geometry from primitives directly:** radius, spacing, size, type size, z-index (`--radius-2`, `--space-4`, `--size-item`, `--z-sheet`). Non-color tokens have no semantic level, as decided in step 2, except motion.
- **Motion only through a motion role** (Lesson 11 step 1, 2026-11-21; `DESIGN.md` → Motion): a duration `--dur-fast`, `--dur-base`, `--dur-slow`, a curve `--ease-standard`, `--ease-enter`, `--ease-exit`, a distance `--move-sm`, `--move-md`, a loop `--loop-spinner-turn`, `--loop-skeleton-pulse`. Never a motion primitive (`--duration-*`, `--curve-*`), a number of milliseconds or a curve written in place; `infinite` only on a `--loop-*` duration.
- **Everything through `var()`.** No hex, px value or font name in a declaration. Keywords (`none`, `transparent`, `currentColor`, `inherit`) and layout math (`-50%`, `100vw`, `1fr`) are fine.
- **No text outside an order block** except the file's header comment, and no two blocks share a number.

## The files

There are 56 files. Each is named after its component in `ui/inventory.md` (kebab-case), apart from two that aren't inventory components:
- `base.css`: the page root every screen sets (`.onrace`), with box sizing, type, focus, selection and links.
- `screen.css`: the phone screen's frame and scroll areas (`ui/shell.html`), and the list and map panels.

**Where a rule names more than one component,** it went to the file whose look it defines. The shared part of a few looks sits in one file:
- the buttons' common base is in `primary-button.css`;
- the text-link look shared by `.official a`, `.row-note a`, `.alert-link` and `.forgot a` is in `text-link.css`;
- the error icon shared by `.inline-error`, `.form-alert` and `.field-error` (Profile's save error too, since 2026-11-06) is in `inline-error.css`.

**Not here:**
- **The map's data** (Natural Earth masks, the map's ratio, each pin's place) is in `../map-data.css` (`ui/map-data.css` until Lesson 9 step 1), written by `scripts/concept/build_map.py`; the map's six design tokens (dot, label height and gap, water, land, lines) are in `tokens.css`. Only the pages that show the static map link it.
- **The showcase's stages** (`.kit-frame`, `.kit-stage`, `.kit-shell`, `.kit-tabbar`) are documentation: they're in `../docs/doc.css` (`ui/kit-doc.css` until Lesson 9 step 2). The tab bar specimens are small screens in frames, so the bar is the body's child, as on a screen, and no product selector names the showcase.

## The theme test (step 5, 2026-10-30)

A light theme overrides semantic roles in `../tokens/tokens.css`, and nothing here should need to change for it. Two things did, and each is a hole now closed:

1. **`top-bar.css`:** the bar action's hover read `--accent-hover`, the same role as the primary fill's hover. In light, one value can't serve a fill under dark text and text on a light bar. It now reads `--accent-ink-hover` (the same value in dark).
2. **`date-field.css`:** the native date input had `color-scheme: dark` written in, so its picker would stay dark in light. It now inherits the theme's `color-scheme` from `:root`.

No component read a color primitive. `scripts/build_components.py` now also fails on a fixed `color-scheme` or a named or functional color (`black`, `white`, `rgb()`, `hsl()`), the two ways a component can still hold a theme of its own.

## States (Lesson 9 step 3, 2026-11-05)

Every component you act on has Hover, Pressed, Focus and Disabled, from the state roles in `../tokens/tokens.css` (`DESIGN.md` → Component states):

- **Hover** sits in `@media (hover: hover) { … }`, one level up from where the fill rests (`--surface-hover`, `--raised-hover`, `--group-hover`, `--sheet-hover`, `--bar-hover`, `--accent-hover`; text `--text-hover`; a boundary `--boundary-hover`).
- **Pressed** (`:active`) two levels up: the `-pressed` of the same pair.
- **Focus** (`:focus-visible`): the ring in `--focus`, from `base.css` unless a component draws it inside.
- **Disabled:** one rule in `base.css`, the whole control at `--opacity-disabled` with no pointer events. No component recolors a disabled control.
- **Only fill, color or border change.** No `transform`, no size.
- **The stand-ins:** each state is written `:is(:hover, .is-hover)`, `:is(:active, .is-pressed)`, `:is(:focus-visible, .is-focus)`, so the docs show a state with the very rule a pointer triggers. `scripts/check_kit.py` stops the build if a screen uses a stand-in.

