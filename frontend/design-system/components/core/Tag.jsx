import React from 'react';

/** Filter chip / keyword tag. Removable when onRemove is given. */
export function Tag({ children, selected = false, onRemove, onClick, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span
      onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px',
        fontFamily: 'var(--font-body)', fontSize: 'var(--fs-body-sm)', lineHeight: 1.2,
        color: selected ? 'var(--parchment-50)' : hover ? 'var(--text-display)' : 'var(--text-muted)',
        background: selected ? 'var(--oxblood-700)' : hover ? 'rgba(226,213,190,.05)' : 'transparent',
        border: `1px solid ${selected ? 'var(--oxblood-500)' : 'var(--line-hairline)'}`,
        cursor: onClick ? 'pointer' : 'default', transition: 'all var(--transition-base)', ...style,
      }} {...rest}
    >
      {children}
      {onRemove && (
        <span onClick={(e) => { e.stopPropagation(); onRemove(e); }} style={{ cursor: 'pointer', opacity: .7, fontFamily: 'var(--font-body)' }}>×</span>
      )}
    </span>
  );
}
