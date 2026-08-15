Squared oxblood/brass button with an uppercase, wide-tracked label — use for every commit action, filter apply, and call to action.

```jsx
<Button variant="primary" size="md">Смотреть коллекцию</Button>
<Button variant="gilded" iconLeft={<Icon name="bookmark" size={14} />}>Save</Button>
```

Variants: `primary` (oxblood fill — one per view), `gilded` (brass outline, for secondary gallery actions), `quiet` (parchment hairline), `ghost` (toolbar/inline). Sizes `sm | md | lg`. Never set a border radius; press state is a 1px downward nudge, not a scale.
