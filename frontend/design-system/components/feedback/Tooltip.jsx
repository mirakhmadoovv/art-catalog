import React from 'react';

/** Small brass-hairline tooltip on hover. Wraps its child. */
export function Tooltip({ label, side = 'top', children, style }) {
  const [show, setShow] = React.useState(false);
  const pos = side === 'bottom'
    ? { top: '100%', marginTop: 8, left: '50%', transform: 'translateX(-50%)' }
    : { bottom: '100%', marginBottom: 8, left: '50%', transform: 'translateX(-50%)' };
  return (
    <span style={{ position: 'relative', display: 'inline-flex', ...style }}
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <span style={{
          position: 'absolute', ...pos, zIndex: 'var(--z-overlay)', whiteSpace: 'nowrap',
          padding: '6px 10px', background: 'var(--ink-1000)', border: '1px solid var(--gild-line)',
          color: 'var(--parchment-100)', font: 'var(--type-plate)', boxShadow: 'var(--shadow-frame)',
        }}>{label}</span>
      )}
    </span>
  );
}
