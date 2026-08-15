import React from 'react';
import { ImageFrame } from './ImageFrame.jsx';

/** The signature object of the catalogue: a framed work with its wall label beneath.
 *  `contain` keeps a mixed-ratio grid aligned — every frame is the same shape,
 *  the work sits inside it at its own proportions. */
export function ArtworkCard({
  title, artist, year, medium, inventory, image, ratio = '4 / 5', contain,
  badge, actions, onClick, reserveTitleLines = 2, style,
}) {
  const [hover, setHover] = React.useState(false);
  return (
    <article
      onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', flexDirection: 'column', cursor: onClick ? 'pointer' : 'default',
        background: hover ? 'var(--surface-card)' : 'transparent',
        padding: 'var(--sp-4)',
        border: `1px solid ${hover ? 'var(--gild-line)' : 'transparent'}`,
        boxShadow: hover ? 'var(--shadow-lifted)' : 'none',
        transition: 'background var(--dur-slow) var(--ease-gallery), border-color var(--dur-slow) var(--ease-gallery), box-shadow var(--dur-slow) var(--ease-gallery), transform var(--dur-slow) var(--ease-gallery)',
        transform: hover ? 'translateY(-2px)' : 'none',
        ...style,
      }}
    >
      <div style={{ position: 'relative' }}>
        <ImageFrame src={image} alt={title} ratio={ratio} contain={contain}>
          <div style={{
            position: 'absolute', inset: 0, backgroundImage: 'var(--glow-warm)',
            opacity: hover ? 1 : 0, transition: 'opacity var(--dur-slow) var(--ease-gallery)', pointerEvents: 'none',
          }} />
        </ImageFrame>
        {badge && <div style={{ position: 'absolute', top: 18, left: 18 }}>{badge}</div>}
        {actions && (
          <div style={{
            position: 'absolute', right: 18, bottom: 18, display: 'flex', gap: 6,
            opacity: hover ? 1 : 0, transform: hover ? 'none' : 'translateY(4px)',
            transition: 'all var(--dur-base) var(--ease-gallery)',
          }}>{actions}</div>
        )}
      </div>
      <div style={{ paddingTop: 'var(--sp-4)', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          margin: 0, fontFamily: 'var(--font-display)', fontWeight: 'var(--fw-regular)',
          fontSize: 'var(--fs-title-3)', lineHeight: 1.24, textWrap: 'pretty',
          minHeight: reserveTitleLines ? `calc(var(--fs-title-3) * 1.24 * ${reserveTitleLines})` : 0,
          color: hover ? 'var(--brass-200)' : 'var(--text-display)',
          transition: 'color var(--transition-base)',
        }}>{title}</h3>
        {artist && (
          <div style={{ marginTop: 4, fontSize: 'var(--fs-body-sm)', color: 'var(--text-muted)', fontStyle: 'italic', fontFamily: 'var(--font-display)' }}>
            {artist}{year ? `, ${year}` : ''}
          </div>
        )}
        {(medium || inventory) && (
          <div style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', justifyContent: 'space-between', gap: 12, font: 'var(--type-plate)', color: 'var(--text-faint)' }}>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{medium}</span>
            <span style={{ whiteSpace: 'nowrap', flex: '0 0 auto' }}>{inventory}</span>
          </div>
        )}
      </div>
    </article>
  );
}
