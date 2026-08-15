Every image in the system sits in an ImageFrame — the frame, mat and inner fillet are what make the catalogue read as a gallery wall.

```jsx
<ImageFrame src={work.image} alt={work.title} ratio="4 / 5" />
```

With no `src` it renders a marble-textured empty mat with the alt text as a plate — use that rather than a grey box or an invented image.

Mixed aspect ratios: keep `ratio` the same for every frame in a grid and pass each work's own
proportion as `contain` — the mat letterboxes it, so rows stay aligned.

```jsx
<ImageFrame ratio="4 / 3" contain={1.59} alt="Urush apofeozi" />
```
