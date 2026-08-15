The signature component: a framed work with its tombstone beneath. Use it for every grid of works.

```jsx
<ArtworkCard
  title="Портрет неизвестной"
  artist="И. Крамской" year={1883}
  medium="Холст, масло" inventory="ГЭ-2451"
  badge={<Badge tone="brass">В экспозиции</Badge>}
  actions={<IconButton icon="bookmark" label="Сохранить" size="sm" />}
/>
```

In a grid of mixed-ratio works pass a uniform `ratio` plus each work's own `contain`;
`reserveTitleLines` holds two lines of title open so short and long titles align (raise it to 3
for locales that run longer, e.g. RU).

Hover is a slow (420ms) warm-light wash over the canvas plus a brass hairline and a 2px lift — never a scale-up or a colour flash.
