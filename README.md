# Rookspell — website

> *Chess, but every capture is a spell.*

The marketing site for **Rookspell**, a complete chess game with a deck of rule-breaking
spells shuffled in. Static HTML, CSS and vanilla JS: **no build step, no dependencies, no
server**. Open `index.html` and it works.

Live at **<https://8bitblock.github.io/Rookspell/>** · Game on **[Steam](https://store.steampowered.com/app/4886540/Rookspell/)**

## Pages

| File | What it is |
|------|------------|
| `index.html` | Landing page — animated capture-to-cast board, the real draw-odds ladder, filterable deck preview, AI strength slider, rules variants, FAQ. |
| `cards.html` | **The Spellbook** — all 41 cards with the game's own rules text. Filter by family and rarity, search, and a spoiler toggle for people who would rather meet a Legendary at the table. |
| `press.html` | Press kit — fact sheet, description copy, feature list, rarity breakdown, downloadable art. |
| `privacy.html` | Privacy policy. |
| `terms.html` | Terms of service. |

## Run it

```bash
python -m http.server 8000     # or: npx serve .
```

Then open <http://localhost:8000>. It also works straight from `file://`.

## Structure

```
├─ index.html · cards.html · press.html · privacy.html · terms.html
├─ assets/
│  ├─ css/styles.css      # the whole design system
│  ├─ js/
│  │  ├─ cards-data.js    # GENERATED — the 41 cards (see below)
│  │  ├─ icons.js         # 41 card icons + chess pieces, injected as an SVG sprite
│  │  ├─ main.js          # nav, boards, odds ladder, deck preview, reveals
│  │  └─ cards.js         # spellbook filtering, search, spoiler toggle
│  └─ img/                # favicon + key art (SVG)
└─ tools/gen-cards.ps1    # regenerates cards-data.js from the game
```

## The card data is generated, not written

`assets/js/cards-data.js` is produced from the game's own `card_data.gd`, so the site can
never describe a card differently from how it plays. **Do not hand-edit it.** After changing
the deck in the game, regenerate:

```powershell
powershell -File tools/gen-cards.ps1 -Source ..\card_data.gd
```

The generator fails loudly if a card has no category/icon mapping — that is the reminder to
add an icon to `assets/js/icons.js` and a mapping in `tools/gen-cards.ps1`.

The rarity colours and draw weights in that file are also copied from `card_data.gd`, which
is why the odds ladder on the site shows the odds the game actually rolls (50 / 30 / 12.5 /
5 / 2.5 % in Standard) rather than numbers someone typed in.

Deck counts, per-rarity counts and every percentage on the site are computed from this data
at runtime, so no page has a hardcoded "41" to fall out of date.

## Design

- **Look:** "midnight grimoire" — a candlelit wooden board in an ink-violet study. Warm
  objects (board, gold, parchment) against cool night air.
- **Type:** Jacquard 12 for display (bitmap blackletter — pixel game *and* spellbook),
  Pixelify Sans for card names, Alegreya for body, IBM Plex Mono for data and UI.
- **Rarity colours** are the game's, straight from `card_data.gd`.
- **Accessible:** keyboard navigable, visible focus, ARIA on the interactive widgets,
  `prefers-reduced-motion` respected throughout, skip link, semantic landmarks.
- **Responsive** from 320px up. Legal pages have a print stylesheet.

## Before launch

A couple of things are deliberately left for a human:

- **Contact email.** `privacy.html`, `terms.html` and `press.html` currently point at the
  Steam discussions and GitHub issues, which work but are public. Each has an HTML comment
  marking where to add a monitored address.
- **Governing law.** `terms.html` §14 refers to "the country in which the developer is
  established" rather than naming one. Worth stating explicitly.
- **Screenshots and a trailer** for the press kit, once the build is closer to release.

## Accuracy

Copy describes the game as it actually is today, verified against the source:

- 41 cards across five rarities (5 Common, 8 Uncommon, 15 Rare, 9 Epic, 4 Legendary).
- Online multiplayer via Steam **does** exist, alongside local hot-seat.
- Four rules variants: Standard, Classic Chess, Arcane, Chaos.
- Windows is the lead platform; macOS and Linux exports are configured and in testing.
- System requirements are estimates pending validation on real low-end hardware.

---

© Rookspell. In development — features and specs may change.
