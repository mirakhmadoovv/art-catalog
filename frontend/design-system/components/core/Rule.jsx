import React from 'react';

/** Horizontal rule. `gilded` draws the brass hairline used between gallery sections;
 *  `ornament` centres a small brass lozenge on the line. */
export function Rule({ gilded = false, ornament = false, style }) {
  if (!ornament) {
    return <hr style={{ border: 0, borderTop: `1px solid ${gilded ? 'var(--gild-line)' : 'var(--line-hairline)'}`, margin: 0, ...style }} />;
  }
  const line = { flex: 1, height: 1, background: gilded ? 'var(--gild-line)' : 'var(--line-hairline)' };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)', ...style }}>
      <span style={line} />
      <span style={{ width: 5, height: 5, transform: 'rotate(45deg)', background: 'var(--brass-500)' }} />
      <span style={line} />
    </div>
  );
}
