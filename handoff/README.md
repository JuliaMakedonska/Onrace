# Handoff

- **Repository:** https://github.com/JuliaMakedonska/Onrace
- **Live showcase** (the design system's docs): https://juliamakedonska.github.io/Onrace/design-system/docs/
- **Live product** (the screen viewer, every screen and state at phone, tablet and desktop): https://juliamakedonska.github.io/Onrace/wireframes/

What a developer needs to build Onrace from this repo. The handed-off state is the tag `v1.0`. Setup, running the product and the checks: the root [`README.md`](../README.md).

## The package

- [`spec/`](spec/README.md): the behavior of every key flow, one file per flow: steps, states, edge cases, validation, phone/tablet/desktop, and what a static screen can't show.
- [`map.md`](map.md): what each screen is built from, element by element (zone, component, the tokens it reads, the microcopy key), and the reverse index from token to what moves. Generated; the build stops if it drifts.
- [`a11y.md`](a11y.md): the accessibility already built, where each part lives, and the build check or manual step that checks it.
- [`onboarding-gaps.md`](onboarding-gaps.md): what isn't clear from the repo alone, the behavior the prototype doesn't define, and the debt.
- [`../voice.md`](../voice.md): how Onrace speaks: what's forbidden, the Dictionary, the rules per element type, the principles.
- [`../microcopy.md`](../microcopy.md): every product line with its stable key, which specs and code cite instead of the words. Rendered in [`voice.html`](https://juliamakedonska.github.io/Onrace/voice.html).

**A new feature or example:** start at `design-system/CONTRIBUTING.md` → A new example.

**A new line for a screen not yet in the map:** write it in `microcopy.md` first, as a new row with its screen, zone, type and source and a new key (`<screen>.<zone>.<type>.<words>`), following `voice.md`. Then put it on the screen, run `python3 scripts/build_voice_html.py` and `python3 scripts/build_handoff_map.py`, and ship.
