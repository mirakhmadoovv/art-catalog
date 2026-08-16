# Katalog — mobil (390px)

Adaptive mobile version of `../catalog/`. Same records (`../catalog/data.js`), same design-system
components. **The desktop kit is untouched** — this is a separate set of screens, not a rewrite.

Open `index.html`. Flow: grid → work → author, with a back arrow replacing the burger on inner pages.

| File | Screen |
| --- | --- |
| `MobileApp.jsx` | 56px sticky header (burger / back, wordmark, locale menu), drawer nav, footer |
| `MobileCatalog.jsx` | Sticky search + filter button, horizontally scrolling applied chips, one-column grid |
| `FilterSheet.jsx` | Full-height filter sheet with a sticky "NN ta asar" apply bar |
| `MobileWork.jsx` | Full-width frame, description, dense wall plate, author's other works as a horizontal rail, fixed bottom action bar |
| `MobileAuthor.jsx` | Stacked author header, then all works one-column |

## What changes from desktop

- **Filters move into a sheet.** The 264px rail has nowhere to go at 390px, so it becomes a
  full-height overlay reached from the toolbar; the button carries the active-filter count and the
  apply bar carries the live result count.
- **One column, no card padding.** Frames run edge to edge of the 16px page margin. `ArtworkCard`
  gets `reserveTitleLines={0}` — with one card per row there is nothing to align to, so titles take
  exactly the height they need.
- **Frames still hold one shape.** `ratio="4 / 3"` with each work's own `contain`, exactly as on
  desktop, so the 0.79 → 1.70 spread reads as a consistent column of framed works.
- **Wall plate stacks.** `WallPlate dense` puts each label above its value instead of holding a
  112px column — that is the only component change this version needed, and it is additive.
- **Primary action is fixed to the bottom** on the work page (48px tall, thumb reach) with save and
  share beside it. Content reserves 84px so the bar never covers the plate.
- **Related works become a horizontal rail** at 62% viewport width, which keeps a 3-line Uzbek or
  Russian title legible instead of squeezing three cards into 390px.

Tap targets are 38px (icon buttons) to 46px (primary actions); facet rows in the sheet are 11px
vertical padding, ~40px total.

## Fixed layers stay inside the column

The bottom action bar, the filter sheet and the menu overlay are `position: fixed` — correct for
viewport-pinned chrome — and are centred into the 390px column with
`left: 50%; transform: translateX(-50%); width: 100%; max-width: 390px` rather than `inset: 0`.
That keeps them the width of the phone column in a wider preview while still sizing vertically
against the viewport. Do not put a `transform` on the shell to achieve this: it makes the shell the
containing block, and the layers then take the document's height instead of the viewport's.

## Room for ru / en

Titles wrap freely and are never truncated. The chip row scrolls rather than wrapping, so a longer
Russian facet name pushes sideways instead of growing the sticky toolbar. Header is fixed at 56px
regardless of locale.
