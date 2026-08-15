import React from 'react';

const num = (r) => {
  if (typeof r === 'number') return r;
  const [a, b] = String(r).split('/').map((s) => parseFloat(s));
  return b ? a / b : a;
};

/** Gilded picture frame with a mat. Renders a textured empty mat when no src is given.
 *  `contain` letterboxes a work of a different aspect ratio inside a uniform frame —
 *  the mat absorbs the difference, so a mixed-ratio grid still lines up. */
export function ImageFrame({ src, alt = '', ratio = '4 / 5', contain, mat = true, gild = true, children, style }) {
  const inner = contain ? num(contain) : null;
  const wide = inner != null && inner >= num(ratio);
  const slot = inner != null
    ? { aspectRatio: String(inner), ...(wide ? { width: '100%' } : { height: '100%' }) }
    : { width: '100%', height: '100%' };
  return (
    <div style={{
      position: 'relative', aspectRatio: ratio, width: '100%',
      background: 'var(--surface-inset)',
      backgroundImage: 'var(--texture-marble)',
      padding: mat ? 'var(--frame-mat)' : 0,
      border: gild ? '1px solid var(--gild-line)' : '1px solid var(--line-hairline)',
      boxShadow: 'var(--shadow-frame), var(--shadow-inset-mat)',
      ...style,
    }}>
      <div style={{ position: 'absolute', inset: 4, border: gild ? '1px solid rgba(212,180,87,.22)' : 'none', pointerEvents: 'none' }} />
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ ...slot, position: 'relative', overflow: 'hidden', background: 'rgba(0,0,0,.5)', boxShadow: inner != null ? '0 0 0 1px rgba(226,213,190,.10)' : 'none' }}>
          {src
            ? <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            : <div style={{
                width: '100%', height: '100%', display: 'grid', placeItems: 'center', padding: '8px',
                backgroundImage: 'var(--texture-paper), var(--texture-marble)',
                color: 'var(--text-faint)', font: 'var(--type-plate)', letterSpacing: 'var(--ls-label)',
                textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.4,
              }}>{alt || 'Tasvir'}</div>}
          {children}
        </div>
      </div>
    </div>
  );
}
