# Rookspell — Marketing Website

> *Chess, but every capture is a spell.*

A complete, self-contained marketing site for **Rookspell** — a faithful chess game with a
deck of rule-breaking cards shuffled in. Built as a static site: **no build step, no
dependencies, no server required.** Just open `index.html` in a browser.

## Pages

| File | What it is |
|------|------------|
| `index.html` | Landing page — animated "capture → cast" board, feature sections, interactive card codex, tunable-AI slider, FAQ, system requirements, wishlist CTAs. |
| `cards.html` | **The Collection** — an interactive codex of all 12 cards. Click an undiscovered card to reveal it; filter by category & rarity; search; progress saved to your browser. |
| `press.html` | Press kit / fact sheet — description copy, feature list, key art, system requirements, downloadable assets, contact. |

## Run it

Double-click `index.html`, or serve the folder:

```bash
# Python
python -m http.server 8000
# Node
npx serve .
```

Then visit `http://localhost:8000`. (A local server isn't required — the site also works
directly from `file://` — but it's the cleaner way to preview.)

## Structure

```
site/
├─ index.html          # landing page
├─ cards.html          # interactive card collection
├─ press.html          # press kit
└─ assets/
   ├─ css/styles.css   # full design system (warm wood · pixel · arcane)
   ├─ js/
   │  ├─ cards-data.js # the 12 cards — single source of truth
   │  ├─ main.js       # nav, board animation, codex, slider, reveals
   │  └─ cards.js      # Collection page (discovery, filters, search)
   └─ img/
      ├─ favicon.svg   # logo mark
      └─ og-image.svg  # social / key-art banner
```

## Design

- **Look:** cozy hand-drawn tabletop — warm wood tones, parchment, gold & arcane violet, pixel-art display type (Pixelify Sans), rounded body (Nunito), accent serif (Fraunces).
- **Boards** are real 8×8 grids built in JS; the hero board loops a capture that draws a spell card.
- **Accessible:** keyboard-navigable, focus styles, ARIA on interactive widgets, full `prefers-reduced-motion` fallbacks, skip link, semantic landmarks.
- **Responsive** from ~320px up; mobile nav, fluid type via `clamp()`.

## Editing the deck

All card data lives in **`assets/js/cards-data.js`**. Add or edit a card there and it updates
the codex on both `index.html` and `cards.html` automatically. Each card has an icon
referenced by id from the inline SVG sprite at the top of each HTML page (`#i-<icon>`).

## Notes & honesty

Reflecting the project's current scope, the copy describes **only shipped features**:
- Multiplayer is **local hot-seat only** — no online play is claimed.
- **Windows** is the lead platform; Linux/macOS are listed as *planned, pending tested builds*.
- System requirements are **estimates** to validate on real hardware before launch.
- Rarity tiers for cards are **representative** of the rarity-weighted deck.
- Press contact (`press@rookspell.example`) and social links are **placeholders** — swap in your own.

---

© Rookspell. A work in progress — features and specs subject to change.
