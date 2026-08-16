---
name: zhivoy-muzey-design
description: Use this skill to generate well-branded interfaces and assets for Живой музей (Zhivoy Muzey), the dark-academia online art catalogue, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for protoyping.
user-invocable: true
---

Read the readme.md file within this skill, and explore the other available files.
Foundations live in `styles.css` + `tokens/`, components in `components/<group>/` (each with a `.d.ts` props contract and a `.prompt.md` on when to use it), full screens in `ui_kits/catalog/` (desktop) and `ui_kits/catalog-mobile/` (390px).
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
