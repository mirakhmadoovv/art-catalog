import React from 'react';

export function Breadcrumb({ items = [], style }) {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', ...style }}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            <span
              onClick={it.onClick}
              style={{
                font: 'var(--type-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase',
                color: last ? 'var(--text-body)' : 'var(--text-faint)',
                cursor: it.onClick ? 'pointer' : 'default', borderBottom: 'none',
              }}>{it.label}</span>
            {!last && <span style={{ color: 'var(--brass-700)', fontSize: 10 }}>◆</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
