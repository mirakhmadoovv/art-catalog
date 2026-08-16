# Живой музей — Design System

A dark-academia design system for an online art catalogue: a digital "living museum" for a
collection catalogued in Uzbek, Russian and English. The mood is a dim gallery after closing —
near-black espresso walls, oxblood accents, brass hairlines, works lit from above.

## Sources

**None were provided.** No codebase, Figma file, brand kit, font binaries, logo, screenshots or
copy were attached to this project. Everything here is authored from the written brief:

> Dark academia aesthetic for an online art catalog, inspired by Hogwarts vibe and the Hermitage.
> "Живой музей" digital experience. Near-black / deep espresso backgrounds, oxblood-burgundy accent,
> brass/gold highlights. Serif display typeface for headings, clean sans-serif for body.
> Gallery/museum mood — framed "artwork card" components with gilded borders, subtle paper/marble
> texture, soft warm lighting on hover. Content is multilingual (Uzbek/Russian/English) —
> leave room for a language switcher in the nav.
> Avoid: generic SaaS look, Inter/DM Sans/Nunito fonts, rounded-corner cards as the primary pattern,
> bright gradients, light theme as default.

Because there is no source of truth, treat every specific value here as a **proposal**, not a
record. Three things in particular need your confirmation — see **Open questions** at the bottom.

## Products

One surface is defined so far:

| Surface | What it is | Where |
| --- | --- | --- |
| **Katalog (web)** | Public catalogue — faceted grid, work page, author page. Strapi-backed, locale uz | `ui_kits/catalog/` |
| **Katalog (mobil)** | The same three screens at 390px — sheet filters, one-column grid, fixed action bar | `ui_kits/catalog-mobile/` |

A curator-facing console (cataloguing, condition reports, image requests) is implied by the data
model but was not described, so it has not been built.

---

# CONTENT FUNDAMENTALS

The catalogue writes like a museum, not like a product. The register is that of a wall label and a
collection database: factual, unhurried, and never selling.

**Voice.** Third person and impersonal. The institution does not say "we", and it does not address
the reader as "you" outside of forms and direct instructions.

- Yes: `Работа поступила в собрание в 1925 году.` / `The work entered the collection in 1925.`
- No: `We acquired this beauty back in 1925!`
- In a form, the second person is allowed because it is an instruction:
  `Файл будет отправлен на вашу почту в течение суток.`

**Length.** Object prose runs two to four sentences. If a fact has a field, it goes in the field
(WallPlate), not in the prose. Never repeat the tombstone data in the description.

**Casing.** Sentence case everywhere in prose and headings — `Недавно описанные предметы`, not
`Недавно Описанные Предметы`. UPPERCASE is reserved for micro-type: eyebrows, labels, buttons, nav,
breadcrumbs. Uppercase is always paired with wide tracking (0.18–0.26em); uppercase at normal
tracking is a bug.

**Numbers and inventory.** Inventory numbers are set in mono and never broken across lines
(`ГЭ-2451`). Dimensions use the local convention with a multiplication sign and a comma decimal in
RU: `75,5 × 99 см`; in EN `29 3/4 × 39 in.` is acceptable if the source uses it. Centuries are Roman
in RU/UZ (`XVII век`, `XVII asr`) and ordinal in EN (`17th c.`). Counts are zero-padded in
pagination and result rows (`01`, `08`, `48`) to echo inventory numbering.

**Uncertainty is stated, not hidden.** `Неизвестный мастер`, `Приписывается`, `Круг…`, `ок. 1660`.
Never invent an attribution to fill a field; leave the field out and the layout closes up.

**Multilingual rules.** Every string exists in UZ / RU / EN. Uzbek uses the Latin alphabet with
proper apostrophes (`o‘`, `g‘`, `’`) — never a straight quote. Titles are translated, artist names
are transliterated, inventory numbers are never translated. Language codes in the switcher are
two-letter uppercase — never flags, never full language names. Design for RU as the longest body
text and UZ/EN as the longest titles; a title may run to three lines and must never be truncated
(truncate the medium line instead).

**Emoji: never.** Not in UI, not in copy, not in empty states. The icon set carries all glyph duty.

**Words the system avoids:** "explore", "discover", "curated", "immersive", "journey", "unlock",
"experience" as a noun. What the interface offers is `Смотреть`, `Каталог`, `Запросить изображение`
— verbs that a registrar would use.

---

# VISUAL FOUNDATIONS

## Colour

Four families, all warm. There is no blue-grey anywhere in the neutral ramp — the greys are browns.

- **Ground** `--ink-1000 → --umber-300`: near-black to espresso. `--surface-page` is `#0B0907`;
  cards sit *darker* or equal to the page (`--surface-card #14100C`), never lighter by much. The
  page is dark first — there is no light theme, and one is not planned.
- **Parchment** `--parchment-50 → 500`: all text. Body text is `--parchment-200`, headings
  `--parchment-100`, metadata `--parchment-400`, plate mono `--parchment-500`.
- **Oxblood** `--oxblood-900 → 400`: the only filled accent. One oxblood button per view, maximum.
- **Brass** `--brass-700 → 200`: hairlines, links, active states, eyebrows, gilding. Brass is a
  *line* colour and a *text* colour; it is almost never a fill. The one exception is
  `--gild-gradient`, used for a decorative rule.
- **Semantic** verdigris / lapis / amber / rust — desaturated to sit in a dim room. Status colour is
  carried by a `Badge`, not by tinting a whole surface.

No gradient is ever used as a decorative background. The three gradients in the system are
functional: a bottom scrim on imagery (`--surface-scrim`), a warm hover wash (`--glow-warm`), and
the brass rule.

## Type

- **Display — Cormorant Garamond**, weight 300 for anything 32px and up, 400 below. Tight leading
  (1.06–1.18), slight negative tracking. Used for titles, work names, section heads, hero search.
  Artist names are the same face in *italic* — that italic line is a system signature.
- **Body — IBM Plex Sans**, 15px / 1.62. Chosen for full Latin + Cyrillic coverage; body text never
  uses the serif.
- **Plate — IBM Plex Mono**, 12px. Inventory numbers, dimensions, dates, counts, pagination.
  Never used for prose.
- **Labels** 11px uppercase, tracking 0.18em (label) or 0.26em (eyebrow), in `--text-faint` or
  `--brass-400`.

The type contrast is the whole design: very large light serif against very small wide-tracked sans.
Mid-sized bold sans headings are off-brand.

## Space and layout

4px base scale (`--sp-1 … --sp-10`, 4→128). Page margin 48px, grid gutter 32px, filter rail 264px,
header 72px, content max-width 1280px, prose measure 66ch. The header is the only fixed element
(sticky, translucent). Nothing else pins.

Grids are 3-up, always `minmax(0, 1fr)` so a long mono string cannot stretch a column. Detail pages
are a 1.5 / 1 split: image left, plate and prose right.

**Mixed aspect ratios.** A collection runs anywhere from 0.79 : 1 to 1.70 : 1. Frames in a grid all
carry the *same* shape and each work is letterboxed inside with `contain` — the mat absorbs the
difference. Cropping a work to fit a grid is not allowed.

**Room for translation.** Russian runs 20–30% longer than Uzbek for the same string. Cards hold two
lines of title open and push metadata to the card's bottom edge, so rows align whatever the locale.
Titles are never truncated; the metadata line truncates instead.

**Mobile.** One breakpoint, 390px. The filter rail becomes a full-height sheet with a sticky apply
bar; the grid drops to one column with edge-to-edge frames and no reserved title height; `WallPlate`
switches to `dense` (label above value); the work page's primary action is fixed to the bottom with
84px of reserved content space; related works become a horizontal rail at 62% viewport width. The
header is 56px and the page margin 16px. Frames keep the same uniform shape as on desktop.

## Corners, borders, cards

**Radius is 0.** `--radius-pill` exists for avatars only. A rounded-corner card is off-brand.

Borders are the primary structural device, always 1px:
- `--line-hairline` (parchment at 12%) — default separation, list rows, section edges.
- `--line-soft` / `--line-strong` — input borders, emphasis.
- `--gild-line` / `--gild-line-strong` — frames, active state, focus, hover.

A card is not a box with a shadow. `ArtworkCard` is transparent at rest — just a framed image and
type on the page. On hover it gains a card: `--surface-card` fill, a brass hairline, a lifted
shadow, and a 2px rise. `WallPlate` is the one always-visible card: paper-textured, hairline box,
2px brass rule on its left edge.

Frames are the motif: 1px brass outer line, a 10px mat, and an inner 1px fillet at 22% brass, with
`--shadow-frame` outside and `--shadow-inset-mat` inside. Every image in the system sits in one.

## Shadow and light

Shadows are deep, warm and black — never grey, never blue, never coloured.
`--shadow-plate` (a 1px top highlight) → `--shadow-frame` → `--shadow-lifted` → `--shadow-overlay`.
Light comes from above and slightly in front, which is why the frame highlight is on the top edge.

`--shadow-gild-glow` is the single glow in the system and is reserved for a focused or featured
frame.

## Texture

Three procedural textures, no image files:
- `--texture-paper` — a barely-visible 1px cross-hatch, applied to `body` and to `WallPlate`.
- `--texture-marble` — two soft radial blooms (parchment and oxblood), used behind empty mats,
  collection tiles and hero sections.
- `--texture-vignette` — darkened corners over full-bleed imagery.

All three are near-threshold: if you can clearly see the texture, it is too strong.

## Imagery

Artwork photography runs warm and slightly under-exposed at rest — collection tiles hold their
images at `brightness(.62) saturate(.8)` and lift to `.82/.95` on hover. Text never sits on a raw
image; it sits on `--surface-scrim`. There are **no** stock photographs, no people-at-work imagery,
no illustration. When an image is missing, `ImageFrame` renders a marble-textured empty mat with the
title as a plate — an empty frame on the wall, which is also the `EmptyState` motif.

## Motion

Gallery pace. `--ease-gallery: cubic-bezier(.22,.61,.36,1)` — a decelerating ease with no overshoot.
No bounce, no spring, no elastic anywhere.

- 140ms: press, icon colour.
- 240ms: hover, focus, border colour — the default.
- 420ms: card lift and the warm-light wash on a frame.
- 720ms: image entrance and image scale.

Controls never scale. Imagery scales at most 3%. Movement is 1–2px on press, 2px on hover lift.

## States

- **Hover** — background lightens by one step, borders go brass, titles go `--brass-200`. On
  frames, a warm radial light washes down from the top of the canvas.
- **Press** — one step darker plus `translateY(1px)`. Never a scale-down.
- **Focus** — always `1px solid var(--focus-ring)` (brass) at 2px offset. Never a glow, never a
  colour change, never removed.
- **Selected** — oxblood fill for chips and checkboxes; brass underline for tabs and nav.
- **Disabled** — opacity 0.38 and `not-allowed`. Colour is not otherwise changed.

## Transparency and blur

Blur appears exactly twice: the sticky header (`blur(14px) saturate(112%)` over 82% espresso) and
the modal scrim (`blur(4px)` over 86% ink). Everything else is opaque. Transparency is otherwise
used only in border and texture colours.

---

# ICONOGRAPHY

**No icon assets were provided.** The system uses **Lucide** (outline, 1.5px stroke, 24px grid),
loaded from `https://unpkg.com/lucide-static@0.462.0/icons/<name>.svg`. **This is a substitution** —
flagged for your confirmation.

The `Icon` component renders each glyph as a CSS mask so it inherits `currentColor` and can be
brass on hover without a second asset. Always use `<Icon name="…" />` rather than pasting SVG.

Rules:
- Outline only. Never mix a filled set in.
- 14px inside `sm` controls, 16–18px default, 20–22px in hero/viewer chrome.
- Icons are `--text-muted` at rest and `--brass-300` when active or hovered.
- Icon-only controls always carry a `label` (tooltip + accessible name).
- **No emoji, ever.** Unicode is used as an icon in exactly two places: the brass lozenge `◆` in
  `Breadcrumb` and the small rotated square in `Rule ornament` — both are shapes, not pictograms.
- Glyphs in use: `search`, `globe`, `bookmark`, `share-2`, `download`, `maximize-2`, `zoom-in`,
  `columns-2`, `layout-grid`, `list`, `chevron-left/right/down`, `x`, `hash`, `quote`, `frame`,
  `arrow-right`.

**Logo: none.** No logo or brand mark was supplied, and none has been invented. Wherever a mark
would go, the system sets the name in type: Cormorant Garamond, 0.16em tracking, uppercase
(`ЖИВОЙ МУЗЕЙ`), in `--parchment-100`. `assets/` is therefore empty apart from this note. Send a
logo and it will be wired into `NavBar`, the footer and `thumbnail.html`.

---

# Index

Root:
- `styles.css` — the single entry point consumers link. `@import` lines only.
- `thumbnail.html` — the design system's tile.
- `SKILL.md` — Agent Skills wrapper for use in Claude Code.
- `readme.md` — this file.

`tokens/` — `fonts.css` (webfont loading), `colors.css`, `typography.css`, `spacing.css`,
`effects.css` (shadow, border, texture, motion, blur, z), `base.css` (element resets and defaults).

`guidelines/` — 20 specimen cards rendering the real tokens: Colors (Ground, Parchment, Oxblood,
Brass, Semantic, Semantic aliases), Type (Display, Body, Labels, Plate, Scale), Spacing (Scale,
Layout tokens, Corner radii), Brand (Shadow & lighting, Texture, Gilding, Motion, Interaction
states, Multilingual).

`ui_kits/catalog/` — the catalogue web product. `index.html` (click-through: grid → work → author),
`App.jsx`, `Catalog.jsx`, `Work.jsx`, `Author.jsx`, `data.js` (6 works, 4 authors, 4 museums from
the Strapi model, locale uz), `README.md`.

`ui_kits/catalog-mobile/` — the same product at 390px, sharing `../catalog/data.js`.
`MobileApp.jsx`, `MobileCatalog.jsx`, `FilterSheet.jsx`, `MobileWork.jsx`, `MobileAuthor.jsx`,
`README.md`.

`assets/` — empty; see the logo note above.

## Components

`components/core/` — **Button**, **IconButton**, **Icon**, **Badge**, **Tag**, **Rule**
`components/forms/` — **SearchField**, **Input**, **Select**, **Checkbox**, **Switch**
`components/gallery/` — **ArtworkCard**, **ImageFrame**, **WallPlate**, **CollectionTile**
`components/navigation/` — **NavBar**, **LanguageSwitcher**, **Tabs**, **Breadcrumb**, **Pagination**
`components/feedback/` — **Dialog**, **EmptyState**, **Tooltip**

Each directory holds `<Name>.jsx`, `<Name>.d.ts` (props contract), `<Name>.prompt.md` (when to use
it, with an example) and one showcase card.

### Intentional additions

No source defined a component inventory, so this is an authored standard set sized to a catalogue.
Two entries are worth calling out:

- **Icon** — a wrapper over the Lucide set, added so glyphs inherit `currentColor` instead of being
  pasted as raw SVG.
- **ImageFrame / WallPlate / ArtworkCard / CollectionTile** — the museum-specific family. These are
  the components that make the system this brand rather than a generic dark theme.

Deliberately **not** built, because nothing in the brief called for them: Toast, Avatar, Accordion,
Drawer, DataTable, DatePicker, Stepper.

---

# Open questions

1. **Fonts are substitutions.** No binaries were supplied. Cormorant Garamond and IBM Plex Sans /
   Mono load from the Google Fonts CDN (`tokens/fonts.css`). Both cover Latin and Cyrillic; neither
   is licensed or self-hosted here. If you own a display serif, send the files and the swap is one
   file.
2. **Icons are a substitution.** Lucide from CDN, per the note above.
3. **No logo, no photography.** Frames render empty mats. Send a mark and any collection imagery
   and both the UI kit and the thumbnail get considerably stronger.
