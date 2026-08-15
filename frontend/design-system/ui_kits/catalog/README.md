# Katalog (web)

Click-through recreation of the public catalogue. Open `index.html`. Locale **uz**; ru / en are
stubbed — switching them shows a banner instead of half-translated content.

**Content:** 6 works, 4 authors, 4 museums, from the Strapi model. Fields per card: image, title,
author, year. Fields per work page: + description (190–290 chars), museum, city, genre, technique,
size in cm.

| File | Screen |
| --- | --- |
| `App.jsx` | Shell: sticky `NavBar`, routing, locale banner, `Footer` |
| `Catalog.jsx` | Grid with facets — genre / country / museum / technique, live counts, removable chips, search, sort, empty state |
| `Work.jsx` | Framed work, description, `WallPlate` (genre, technique, size, museum, city, country), other works by the author |
| `Author.jsx` | Author header, dates, span of years, museums, all their works |
| `data.js` | The 6 records, authors, museums, facet definitions |

## Mixed aspect ratios

The set runs 0.79 : 1 (vertical) to 1.70 : 1. Every frame in a grid is the **same** shape
(`ratio="4 / 3"`) and each work is letterboxed inside it with `contain={w.ratio}` — the mat absorbs
the difference, so rows align regardless of proportion. Grid columns use `minmax(0, 1fr)` so a long
mono size string can never stretch a column.

## Room for ru / en

Russian runs 20–30% longer than Uzbek. Two allowances are built in:

- `ArtworkCard` holds **two lines of title** open (`reserveTitleLines`) and pushes the metadata row
  to the bottom of the card, so a 1-line and a 3-line title still align across a row.
- The card metadata row truncates the genre with an ellipsis and never wraps the size.

If ru titles routinely reach three lines at 3-up, raise `reserveTitleLines` to 3 for that locale
rather than truncating — titles are never cut.

## Not real yet

No images are supplied, so `ImageFrame` renders its empty-mat state with the title as a plate, at
each work's true proportions. Descriptions are placeholders of the right length pending Strapi.
