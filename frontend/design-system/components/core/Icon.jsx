import React from 'react';

/** Lucide icon rendered as a CSS mask so it inherits currentColor. */
export function Icon({ name, size = 18, strokeless = false, style, ...rest }) {
  const url = `https://unpkg.com/lucide-static@0.462.0/icons/${name}.svg`;
  return (
    <span
      role="img" aria-label={name}
      style={{
        display: 'inline-block', width: size, height: size, flex: '0 0 auto',
        background: 'currentColor', opacity: strokeless ? 0.7 : 1,
        WebkitMask: `url("${url}") center / contain no-repeat`,
        mask: `url("${url}") center / contain no-repeat`,
        ...style,
      }}
      {...rest}
    />
  );
}
