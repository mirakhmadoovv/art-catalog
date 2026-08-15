import React from 'react';

/** Wide tile for a collection, hall or exhibition. Text sits over a scrim, not the raw image. */
export function CollectionTile({ title, subtitle, count, image, height = 220, onClick, style }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative', height, overflow: 'hidden', cursor: onClick ? 'pointer' : 'default',
        border: `1px solid ${hover ? 'var(--gild-line)' : 'var(--line-hairline)'}`,
        background: 'var(--surface-inset)', backgroundImage: image ? undefined : 'var(--texture-marble)',
        transition: 'border-color var(--dur-slow) var(--ease-gallery)', ...style,
      }}
    >
      {image && <img src={image} alt="" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
        filter: hover ? 'saturate(.95) brightness(.82)' : 'saturate(.8) brightness(.62)',
        transform: hover ? 'scale(1.03)' : 'none',
        transition: 'all var(--dur-reveal) var(--ease-gallery)',
      }} />}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--surface-scrim)' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 'var(--sp-5)' }}>
        {subtitle && <div style={{ font: 'var(--type-label)', textTransform: 'uppercase', letterSpacing: 'var(--ls-eyebrow)', color: 'var(--brass-400)', marginBottom: 8 }}>{subtitle}</div>}
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-light)', fontSize: 'var(--fs-title-1)', color: 'var(--text-display)', lineHeight: 1.1 }}>{title}</div>
        {count != null && <div style={{ marginTop: 8, font: 'var(--type-plate)', color: 'var(--text-muted)' }}>{count}</div>}
      </div>
    </div>
  );
}
