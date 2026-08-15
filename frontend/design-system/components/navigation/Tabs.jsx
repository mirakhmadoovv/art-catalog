import React from 'react';

/** Underlined section tabs. The active tab carries a brass rule, never a filled pill. */
export function Tabs({ items = [], value, onChange, style }) {
  const [hover, setHover] = React.useState(null);
  return (
    <div style={{ display: 'flex', gap: 'var(--sp-6)', borderBottom: '1px solid var(--line-hairline)', ...style }}>
      {items.map((it) => {
        const item = typeof it === 'string' ? { value: it, label: it } : it;
        const on = item.value === value;
        return (
          <button key={item.value} onClick={() => onChange && onChange(item.value)}
            onMouseEnter={() => setHover(item.value)} onMouseLeave={() => setHover(null)}
            style={{
              padding: '0 0 12px', background: 'transparent', border: 0,
              borderBottom: `1px solid ${on ? 'var(--gild-line-strong)' : 'transparent'}`,
              marginBottom: -1, cursor: 'pointer',
              color: on ? 'var(--brass-300)' : hover === item.value ? 'var(--text-display)' : 'var(--text-muted)',
              font: 'var(--type-label)', letterSpacing: 'var(--ls-label)', textTransform: 'uppercase',
              transition: 'color var(--transition-base), border-color var(--transition-base)',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
            {item.label}
            {item.count != null && <span style={{ font: 'var(--type-plate)', color: 'var(--text-faint)' }}>{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
